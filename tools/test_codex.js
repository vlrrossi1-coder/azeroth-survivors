const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const SRC = fs.readFileSync(path.join(ROOT, 'game.js'), 'utf8');

function makeCtx2d() {
  const g = {};
  const noop = () => {};
  const methods = ['setTransform', 'fillRect', 'strokeRect', 'clearRect', 'beginPath', 'moveTo', 'lineTo',
    'arc', 'arcTo', 'closePath', 'fill', 'stroke', 'save', 'restore', 'translate', 'rotate', 'scale',
    'fillText', 'strokeText', 'quadraticCurveTo', 'bezierCurveTo', 'ellipse', 'rect', 'setLineDash',
    'clip', 'drawImage', 'createPattern'];
  for (const m of methods) g[m] = noop;
  g.createRadialGradient = () => ({ addColorStop: noop });
  g.createLinearGradient = () => ({ addColorStop: noop });
  g.measureText = () => ({ width: 10 });
  g.canvas = null;
  return g;
}

function makeEl(tag) {
  const listeners = {};
  const children = [];
  const cls = new Set();
  let html = '';
  const o = {
    tagName: tag, children, listeners, style: {}, textContent: '',
    width: 0, height: 0, clientWidth: 390, clientHeight: 780,
    classList: {
      add: (c) => cls.add(c),
      remove: (c) => cls.delete(c),
      toggle: (c, on) => { if (on === undefined) { cls.has(c) ? cls.delete(c) : cls.add(c); } else { on ? cls.add(c) : cls.delete(c); } },
      contains: (c) => cls.has(c)
    },
    _store: {},
    setAttribute(k, v) { o._store[k] = String(v); },
    getAttribute(k) { return o._store[k]; },
    appendChild(c) { children.push(c); return c; },
    addEventListener(t, f) { (listeners[t] = listeners[t] || []).push(f); },
    removeEventListener() {},
    click() { (listeners.click || []).forEach((f) => f({ preventDefault() {}, target: o })); },
    getContext() { const c = makeCtx2d(); c.canvas = o; return c; },
    focus() {}
  };
  Object.defineProperty(o, 'innerHTML', {
    get() { return html; },
    set(v) { html = v; if (v === '') { children.length = 0; } }
  });
  return o;
}

const ids = {};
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
  getElementById(id) { if (!ids[id]) { ids[id] = makeEl('div'); } return ids[id]; },
  createElement(tag) { return makeEl(tag); },
  querySelectorAll(sel) { return sel === '[data-cls]' ? classButtons : []; },
  addEventListener() {}
};
const store = {};
const win = {
  devicePixelRatio: 2, innerWidth: 390, innerHeight: 780,
  addEventListener() {},
  matchMedia: () => ({ matches: false }),
  requestAnimationFrame(f) { rafCb = f; return 1; },
  localStorage: {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { store[k] = String(v); }
  },
  navigator: { standalone: false },
  location: { protocol: 'http:', search: '?debug', hostname: 'localhost' },
  setTimeout: () => 0,
  clearTimeout: () => {},
  console
};
const sandbox = {
  window: win, document, navigator: win.navigator, location: win.location,
  localStorage: win.localStorage,
  requestAnimationFrame: (f) => win.requestAnimationFrame(f),
  setTimeout: () => 0, console
};
vm.runInContext(SRC, vm.createContext(sandbox), { filename: 'game.js' });

let failures = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); } else { failures++; console.log('  FAIL ' + name + (extra ? ' -> ' + extra : '')); }
}
function texts(el, out) {
  out = out || [];
  if (!el) { return out; }
  if (el.innerHTML && typeof el.innerHTML === 'string') { out.push(el.innerHTML); }
  if (el.textContent) { out.push(el.textContent); }
  (el.children || []).forEach((c) => texts(c, out));
  return out;
}

const dbg = win.__AZ;
const stations = dbg.stations;
const codex = stations.filter((s) => s.id === 'codex')[0];
ok('the crossroads has a champions codex station', !!codex, stations.map((s) => s.id).join(','));
ok('the codex station is placed in the hub', !!codex && codex.x > 0 && codex.y > 0);

dbg.openStation('codex');
const body = ids['st-body'];
function countTiles(el, n) {
  n = n === undefined ? 0 : n;
  if (!el || !el.children) { return n; }
  for (const c of el.children) {
    if (String(c.className || '').indexOf('boss-row') >= 0) { n++; }
    n = countTiles(c, n);
  }
  return n;
}
ok('the codex lists every champion', countTiles(body) >= 11, String(countTiles(body)));

let all = texts(body).join(' ');
ok('unknown champions stay hidden', /MAI AFFRONTATO/.test(all));
ok('unknown names are masked', /\? \? \?/.test(all));
ok('the secret champion has its own section', /PANTHEON/.test(all));
ok('the counter starts at zero', /0 \/ 12 SCONFITTI/.test(all));

dbg.meta.bestiary.maiev = { seen: 1, wins: 2 };
dbg.meta.bestiary.tyrande = { seen: 1, wins: 0 };
ok('close keeps the hub state clean', (function () { dbg.closeStation(); return dbg.S.mode === 'hub'; })());

dbg.openStation('codex');
const body2 = ids['st-body'];
let all2 = texts(body2).join(' ');
ok('a defeated champion shows its wins', /SCONFITTO x2/.test(all2));
ok('a seen champion shows its name', /Maiev Shadowsong/.test(all2));
ok('a seen champion is not masked', /Tyrande Whisperwind/.test(all2));
ok('a seen but unbeaten champion is flagged', /INCONTRATO/.test(all2));
ok('the counter follows the wins', /1 \/ 12 SCONFITTI/.test(all2));
ok('rewards appear for known champions', /frammenti/.test(all2));

const portraits = [];
(function walk(el) {
  if (!el) { return; }
  (el.children || []).forEach((c) => {
    if (c.tagName === 'canvas' && c.width === 24 && c.height === 32) { portraits.push(c); }
    walk(c);
  });
})(body2);
ok('the codex renders champion portraits', portraits.length >= 10, String(portraits.length));

console.log(failures ? '\n' + failures + ' FAILURES' : '\nALL CODEX TESTS PASSED');
process.exit(failures ? 1 : 0);
