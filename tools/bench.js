'use strict';

// Banco di prova del bilanciamento.
//
// Fa girare la stessa build con quattro stili di gioco e tre modi, su piu semi,
// e stampa una tabella. I numeri non sono "veri giocatori", ma sono ripetibili:
// servono a vedere se una modifica sposta la sopravvivenza nella direzione giusta.
//
//   node tools/bench.js [secondi] [semi]
//
// Il canvas qui e' un finto contesto che non disegna nulla: costa poco e non
// falsa la simulazione, che vive di logica.

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { mulberry32 } = require('./harness');

const SRC = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8');

const SECONDS = Number(process.argv[2] || 150);
const SEEDS = Number(process.argv[3] || 5);
const FPS = 60;

const STYLES = {
  runner: { name: 'corridore', openRange: 1.0, weapons: 130, defense: 40, speed: 1.0 },
  tank: { name: 'tank', openRange: 0.55, weapons: 70, defense: 130, speed: 0.85 },
  area: { name: 'area', openRange: 0.8, weapons: 40, defense: 80, area: 150 },
  glass: { name: 'vetro', openRange: 1.2, weapons: 150, defense: 20, speed: 1.1 }
};

function makeCtx2d() {
  const g = {};
  const noop = () => {};
  ['setTransform', 'fillRect', 'strokeRect', 'clearRect', 'beginPath', 'moveTo', 'lineTo',
    'arc', 'arcTo', 'closePath', 'fill', 'stroke', 'save', 'restore', 'translate', 'rotate',
    'scale', 'fillText', 'strokeText', 'quadraticCurveTo', 'bezierCurveTo', 'ellipse', 'rect',
    'setLineDash', 'clip', 'drawImage', 'createPattern'].forEach((m) => { g[m] = noop; });
  g.createRadialGradient = () => ({ addColorStop: noop });
  g.createLinearGradient = () => ({ addColorStop: noop });
  g.measureText = () => ({ width: 10 });
  g.canvas = null;
  return g;
}

function makeEl(tag) {
  const listeners = {};
  const children = [];
  let html = '';
  const o = {
    tagName: tag, children, listeners, style: {}, textContent: '',
    width: 0, height: 0, clientWidth: 390, clientHeight: 780,
    classList: {
      add() {}, remove() {}, toggle() {}, contains() { return false; }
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

function runOnce(mode, style, seed, seconds) {
  const ids = {};
  const levelup = makeEl('div');
  const cardsEl = makeEl('div');
  levelup.classList.add('hidden');
  let rafCb = null;

  const document = {
    readyState: 'complete',
    hidden: false,
    getElementById(id) {
      if (id === 'levelup') { return levelup; }
      if (id === 'cards') { return cardsEl; }
      if (!ids[id]) { ids[id] = makeEl('div'); }
      return ids[id];
    },
    createElement(tag) { return makeEl(tag); },
    querySelectorAll() { return []; },
    addEventListener() {}
  };
  const win = {
    devicePixelRatio: 2, innerWidth: 390, innerHeight: 780,
    addEventListener() {},
    matchMedia: () => ({ matches: false }),
    requestAnimationFrame(f) { rafCb = f; return 1; },
    localStorage: {
      _d: mode === 'endless' ? { 'azeroth.endless': '1' } : {},
      getItem(k) { return Object.prototype.hasOwnProperty.call(this._d, k) ? this._d[k] : null; },
      setItem(k, v) { this._d[k] = String(v); }
    },
    navigator: { standalone: false },
    location: { protocol: 'http:', search: '?debug', hostname: 'localhost' },
    setTimeout: () => 0,
    clearTimeout: () => {}
  };

  const seededMath = Object.create(Math);
  seededMath.random = mulberry32(seed);

  const sandbox = {
    window: win, document, navigator: win.navigator, location: win.location,
    localStorage: win.localStorage, Math: seededMath,
    requestAnimationFrame: (f) => win.requestAnimationFrame(f),
    setTimeout: () => 0, console: { log() {}, warn() {}, error() {} }
  };

  vm.runInContext(SRC, vm.createContext(sandbox), { filename: 'game.js' });
  const canvas = document.getElementById('game');
  const dbg = win.__AZ;
  if (!dbg) { return null; }
  dbg.startRun('illidan', mode);

  const fire = (type, ev) => (canvas.listeners[type] || []).forEach((f) => f(ev));
  const pd = (x, y) => fire('pointerdown', { pointerId: 1, clientX: x, clientY: y, preventDefault() {} });
  const pm = (x, y) => fire('pointermove', { pointerId: 1, clientX: x, clientY: y, preventDefault() {} });

  const OX = 195, OY = 430;
  pd(OX, OY);

  let t = 0;
  let lastDx = 0.7, lastDy = 0.7;
  let maxLvl = 1;
  let peak = 0;
  const frames = Math.round(seconds * FPS);

  for (let i = 0; i < frames; i++) {
    t += 1000 / FPS;
    if (dbg.S.mode !== 'play') { break; }
    const P = dbg.P;
    const enemies = dbg.enemies();
    peak = Math.max(peak, enemies.length);

    let bestDir = 0, bestScore = -1e9;
    for (let a = 0; a < 20; a++) {
      const ang = (a / 20) * Math.PI * 2;
      const cx = Math.cos(ang), cy = Math.sin(ang);
      let score = (cx * lastDx + cy * lastDy) * 0.6;
      for (let k = 0; k < enemies.length; k++) {
        const e = enemies[k];
        const dx = e.x - P.x, dy = e.y - P.y;
        const d2 = dx * dx + dy * dy;
        const reach = 260 * style.openRange;
        if (d2 > reach * reach) { continue; }
        const d = Math.sqrt(d2) || 1;
        const proj = (cx * dx + cy * dy) / d;
        if (proj > 0) { score -= (1 - d / reach) * proj * proj * 2.4; }
      }
      if (score > bestScore) { bestScore = score; bestDir = ang; }
    }
    lastDx = lastDx * 0.85 + Math.cos(bestDir) * 0.15;
    lastDy = lastDy * 0.85 + Math.sin(bestDir) * 0.15;
    const nl = Math.hypot(lastDx, lastDy) || 1;
    pm(OX + (lastDx / nl) * 52, OY + (lastDy / nl) * 52);

    rafCb(t);
    maxLvl = Math.max(maxLvl, dbg.P.lvl);

    let guard = 0;
    while (!levelup.classList.contains('hidden') && guard++ < 8) {
      if (!cardsEl.children.length) { break; }
      const owned = dbg.P.weapons.map((w) => w.id);
      let best = null, bestVal = -1e9;
      for (const card of cardsEl.children) {
        const id = String(card.getAttribute('data-id') || '');
        const isW = id.slice(0, 2) === 'w:';
        const key = id.slice(2);
        let v;
        if (isW && owned.indexOf(key) < 0) { v = style.weapons; }
        else if (isW) { v = style.weapons * 0.55; }
        else if (key === 'armor' || key === 'vitality' || key === 'regen') { v = style.defense; }
        else if (key === 'area' || key === 'might') { v = (style.area || 0) + 30; }
        else if (key === 'velocity' || key === 'haste') { v = 45 * (style.speed || 1); }
        else { v = 25; }
        v += seededMath.random();
        if (v > bestVal) { bestVal = v; best = card; }
      }
      if (!best) { break; }
      best.click();
    }
  }

  const survived = dbg.S.mode === 'play' ? Math.round(seconds) : Math.round(dbg.S.t);
  return {
    survived,
    won: dbg.S.mode === 'win',
    lvl: maxLvl,
    kills: dbg.S.kills,
    peak
  };
}

function mean(list) {
  if (!list.length) { return 0; }
  return list.reduce((a, b) => a + b, 0) / list.length;
}

const modes = ['story', 'boss', 'daily'];
const rows = [];

for (const mode of modes) {
  for (const key of Object.keys(STYLES)) {
    const style = STYLES[key];
    const runs = [];
    for (let s = 0; s < SEEDS; s++) {
      const r = runOnce(mode, style, 1000 + s * 37, SECONDS);
      if (r) { runs.push(r); }
    }
    rows.push({
      mode,
      style: style.name,
      survived: Math.round(mean(runs.map((r) => r.survived))),
      win: Math.round(100 * mean(runs.map((r) => (r.won ? 1 : 0)))),
      lvl: mean(runs.map((r) => r.lvl)).toFixed(1),
      kills: Math.round(mean(runs.map((r) => r.kills))),
      peak: Math.round(mean(runs.map((r) => r.peak)))
    });
  }
}

const head = ['modo', 'stile', 'secondi', 'vinto%', 'livello', 'uccisi', 'picco'];
const widths = [7, 11, 8, 7, 8, 7, 6];
const line = (cells) => cells.map((c, i) => String(c).padEnd(widths[i])).join(' ');
console.log(line(head));
console.log(widths.map((w) => '-'.repeat(w)).join(' '));
for (const r of rows) {
  console.log(line([r.mode, r.style, r.survived, r.win, r.lvl, r.kills, r.peak]));
}

const byMode = {};
for (const r of rows) {
  byMode[r.mode] = byMode[r.mode] || [];
  byMode[r.mode].push(r.survived);
}
console.log('');
for (const m of modes) {
  console.log(m + ': media ' + Math.round(mean(byMode[m])) + ' s su ' + SECONDS + ' s');
}
