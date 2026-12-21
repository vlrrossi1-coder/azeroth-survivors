'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { createCanvas } = require('./canvas');

const GAME_SRC = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8');

function makeEl(tag) {
  const listeners = {};
  const children = [];
  const cls = new Set();
  const attrs = {};
  let html = '';
  const el = {
    tagName: String(tag).toUpperCase(),
    children,
    listeners,
    style: {},
    textContent: '',
    clientWidth: 390,
    clientHeight: 780,
    classList: {
      add: (c) => cls.add(c),
      remove: (c) => cls.delete(c),
      toggle: (c, on) => {
        if (on === undefined) { cls.has(c) ? cls.delete(c) : cls.add(c); } else { on ? cls.add(c) : cls.delete(c); }
      },
      contains: (c) => cls.has(c)
    },
    setAttribute(k, v) { attrs[k] = String(v); },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(attrs, k) ? attrs[k] : null; },
    appendChild(c) { children.push(c); return c; },
    removeChild(c) {
      const i = children.indexOf(c);
      if (i >= 0) { children.splice(i, 1); }
      return c;
    },
    addEventListener(t, f) { (listeners[t] = listeners[t] || []).push(f); },
    removeEventListener() {},
    click() { (listeners.click || []).forEach((f) => f({ preventDefault() {}, target: el })); },
    getContext() { return null; },
    focus() {},
    querySelectorAll() { return []; }
  };
  if (tag === 'canvas') {
    const cv = createCanvas(300, 150);
    el.width = 300;
    el.height = 150;
    el.getContext = function (type) { return cv.getContext(type); };
    el.getData = function () { return cv.getData(); };
    el._canvas = cv;
    Object.defineProperty(el, 'width', {
      get() { return cv.width; },
      set(v) { cv.width = Math.max(1, v | 0); }
    });
    Object.defineProperty(el, 'height', {
      get() { return cv.height; },
      set(v) { cv.height = Math.max(1, v | 0); }
    });
  }
  Object.defineProperty(el, 'innerHTML', {
    get() { return html; },
    set(v) { html = String(v); if (html === '') { children.length = 0; } }
  });
  return el;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function bootGame(opts) {
  opts = opts || {};
  const W = opts.width || 390;
  const H = opts.height || 780;
  const ids = {};
  if (opts.seed !== undefined && opts.seed !== null) {
    Math.random = mulberry32(opts.seed);
  }
  const classButtons = ['story', 'endless'].map((m) => {
    const b = makeEl('button');
    b.setAttribute('data-cls', 'illidan');
    b.setAttribute('data-mode', m);
    return b;
  });
  let rafCb = null;

  const document = {
    readyState: 'complete',
    hidden: false,
    getElementById(id) {
      if (!ids[id]) {
        ids[id] = makeEl(id === 'game' ? 'canvas' : 'div');
        if (id === 'game') { ids[id].clientWidth = W; ids[id].clientHeight = H; }
      }
      return ids[id];
    },
    createElement(tag) { return makeEl(tag); },
    querySelectorAll(sel) { return sel === '[data-cls]' ? classButtons : []; },
    addEventListener() {}
  };

  const store = Object.assign(
    {},
    opts.endless ? { 'azeroth.endless': '1' } : {},
    opts.meta ? { 'azeroth.meta.v1': JSON.stringify(opts.meta) } : {},
    opts.storage || {}
  );

  const winListeners = {};
  const win = {
    devicePixelRatio: opts.dpr || 1,
    innerWidth: W,
    innerHeight: H,
    addEventListener(t, f) { (winListeners[t] = winListeners[t] || []).push(f); },
    matchMedia: () => ({ matches: false }),
    requestAnimationFrame(f) { rafCb = f; return 1; },
    localStorage: {
      _d: store,
      getItem(k) { return Object.prototype.hasOwnProperty.call(this._d, k) ? this._d[k] : null; },
      setItem(k, v) { this._d[k] = String(v); },
      removeItem(k) { delete this._d[k]; }
    },
    navigator: { standalone: false, serviceWorker: undefined },
    location: { protocol: 'http:', search: opts.search === undefined ? '?debug' : opts.search, hostname: 'localhost' },
    setTimeout: (f) => 0,
    clearTimeout: () => {}
  };

  if (opts.audio) { win.AudioContext = opts.audio; }

  const sandbox = {
    window: win,
    document,
    navigator: win.navigator,
    location: win.location,
    localStorage: win.localStorage,
    requestAnimationFrame: (f) => win.requestAnimationFrame(f),
    setTimeout: () => 0,
    console
  };

  vm.runInContext(GAME_SRC, vm.createContext(sandbox), { filename: 'game.js' });

  const canvas = ids['game'];
  const fire = (type, ev) => (canvas.listeners[type] || []).forEach((f) => f(ev));
  const pd = (x, y, id) => fire('pointerdown', { pointerId: id || 1, clientX: x, clientY: y, preventDefault() {} });
  const pm = (x, y, id) => fire('pointermove', { pointerId: id || 1, clientX: x, clientY: y, preventDefault() {} });
  const pu = (x, y, id) => fire('pointerup', { pointerId: id || 1, clientX: x, clientY: y, preventDefault() {} });

  let t = 0;
  const step = (dtMs) => {
    t += dtMs;
    if (rafCb) { rafCb(t); }
  };

  return {
    win,
    document,
    ids,
    canvas,
    buttons: classButtons,
    dbg: win.__AZ,
    fire,
    pd,
    pm,
    pu,
    step,
    classOf: (id) => ids[id] && ids[id].classList,
    emit: (type, ev) => {
      const list = winListeners[type] || [];
      const e = Object.assign({ preventDefault() {}, stopPropagation() {} }, ev || {});
      list.forEach((f) => f(e));
      return list.length;
    }
  };
}

module.exports = { bootGame, makeEl, mulberry32 };
