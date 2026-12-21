'use strict';

// Simulates a phone that still has an OLD index.html in the service worker cache
// while game.js arrives fresh from the network. The engine must keep running
// instead of throwing on elements that no longer exist.
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const { createCanvas } = require('./canvas');

const ROOT = path.join(__dirname, '..');
const SRC = fs.readFileSync(path.join(ROOT, 'game.js'), 'utf8');

const OLD_IDS = ['game', 'start', 'hero-art', 'hub-shards', 'shop-rack', 'shop-weapons',
  'shop-armor', 'shop-fountain', 'btn-endless', 'endless-lock', 'install-hint',
  'levelup', 'cards', 'lvl-num', 'over', 'ov-title', 'ov-time', 'ov-kills', 'ov-level',
  'ov-best', 'ov-shards'];

let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const cache = {};
function makeCanvasEl() {
  const cv = createCanvas(390, 780);
  const el = {
    clientWidth: 390, clientHeight: 780, style: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return true; } },
    getContext: () => cv.getContext(), getData: () => cv.getData(), _canvas: cv,
    listeners: {},
    addEventListener(t, f) { (this.listeners[t] = this.listeners[t] || []).push(f); },
    setAttribute() {}, getAttribute() { return null; },
    appendChild(c) { return c; }
  };
  Object.defineProperty(el, 'width', { get: () => cv.width, set: (v) => { cv.width = v; } });
  Object.defineProperty(el, 'height', { get: () => cv.height, set: (v) => { cv.height = v; } });
  Object.defineProperty(el, 'innerHTML', { get: () => '', set() {} });
  el.textContent = '';
  return el;
}
function makeEl() {
  const el = {
    children: [], style: {}, textContent: '', value: '', className: '',
    classList: { add() {}, remove() {}, toggle() {}, contains() { return true; } },
    addEventListener() {}, setAttribute() {}, getAttribute() { return null; },
    appendChild(c) { this.children.push(c); return c; },
    getContext() { return createCanvas(1, 1).getContext(); }, focus() {}, select() {}
  };
  Object.defineProperty(el, 'innerHTML', { get: () => '', set() {} });
  return el;
}

let raf = null;
const document = {
  readyState: 'complete',
  hidden: false,
  getElementById(id) {
    if (OLD_IDS.indexOf(id) < 0) { return null; }
    if (!cache[id]) { cache[id] = id === 'game' ? makeCanvasEl() : makeEl(); }
    return cache[id];
  },
  createElement(tag) { return tag === 'canvas' ? makeCanvasEl() : makeEl(); },
  querySelectorAll() { return []; },
  addEventListener() {}
};

const win = {
  devicePixelRatio: 2, innerWidth: 390, innerHeight: 780,
  addEventListener() {}, matchMedia: () => ({ matches: false }),
  requestAnimationFrame(f) { raf = f; return 1; },
  localStorage: {
    _d: {},
    getItem(k) { return this._d[k] || null; },
    setItem(k, v) { this._d[k] = String(v); },
    removeItem(k) { delete this._d[k]; }
  },
  navigator: { standalone: false, serviceWorker: undefined },
  location: { protocol: 'http:', search: '?debug', hostname: 'x' },
  setTimeout: () => 0, clearTimeout: () => {}
};

const sandbox = {
  window: win, document, navigator: win.navigator, location: win.location,
  localStorage: win.localStorage, requestAnimationFrame: (f) => win.requestAnimationFrame(f),
  setTimeout: () => 0, console
};

let error = null;
try {
  vm.runInContext(SRC, vm.createContext(sandbox), { filename: 'game.js' });
} catch (e) { error = e; }

console.log('old cached page + new engine');
ok('boot does not throw', !error, error && error.message);

let frameError = null;
try {
  let t = 0;
  for (let i = 0; i < 30; i++) { t += 16.7; if (raf) { raf(t); } }
} catch (e) { frameError = e; }
ok('frames keep rendering', !frameError, frameError && frameError.message);

const dbg = win.__AZ;
ok('engine is running', !!dbg && !!dbg.S, dbg ? dbg.S.mode : 'no debug hook');
ok('crossroads still boots', dbg && dbg.S.mode === 'hub', dbg && dbg.S.mode);

let runOk = true;
try {
  dbg.startRun('illidan', 'story');
  let t = 1000;
  for (let i = 0; i < 60; i++) { t += 16.7; raf(t); }
} catch (e) { runOk = false; console.log('  run error: ' + e.message); }
ok('a run can start without the new sheets', runOk && dbg.S.mode === 'play', dbg.S.mode);

console.log('chi chiede meno movimento lo ottiene');
const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'game.js'), 'utf8');
ok('the engine reads the reduced motion preference',
  /prefers-reduced-motion: reduce/.test(src));
ok('the calm mode halves the extra effects', /if \(S\.lowFx\) \{ n = Math\.ceil\(n \/ 2\); \}/.test(src));
ok('the calm mode softens the flash', /if \(S\.lowFx\) \{ k \*= 0\.6; \}/.test(src));
ok('the calm mode thins the storm rain', /var drops = S\.lowFx \? 12 : 26;/.test(src));
ok('shake and effects stay switchable by hand',
  /SCOSSA: SPENTA/.test(src) && /EFFETTI: RIDOTTI/.test(src));

console.log('il testo si puo ingrandire');
const htmlSrc = require('fs').readFileSync(require('path').join(__dirname, '..', 'index.html'), 'utf8');
ok('the page ships a large text mode', /body\.ui-large \.sec\{/.test(htmlSrc)
  && /body\.ui-large \.tile b\{/.test(htmlSrc));
ok('the switch exists in the pause sheet', /TESTO: GRANDE/.test(src));
ok('the choice is stored', /azeroth\.bigtext/.test(src));
ok('the engine restores it on boot', /if \(S\.bigText\) \{ setBigText\(true\); \}/.test(src));
ok('the large mode only touches text, not the canvas', !/ui-large[^{]*canvas/.test(htmlSrc));

console.log(fails === 0 ? '\nCOMPATIBILITY OK' : '\n' + fails + ' FAILURES');
process.exit(fails === 0 ? 0 : 1);
