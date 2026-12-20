const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SRC = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8');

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
      toggle: (c, on) => {
        if (on === undefined) { cls.has(c) ? cls.delete(c) : cls.add(c); } else { on ? cls.add(c) : cls.delete(c); }
      },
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

function build(runSeconds, clsKey, mode) {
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

  const win = {
    devicePixelRatio: 2, innerWidth: 390, innerHeight: 780,
    addEventListener() {},
    matchMedia: () => ({ matches: false }),
    requestAnimationFrame(f) { rafCb = f; return 1; },
    localStorage: {
      _d: Object.assign(
        mode === 'endless' ? { 'azeroth.endless': '1' } : {},
        META ? { 'azeroth.meta.v1': JSON.stringify(META) } : {}
      ),
      getItem(k) { return Object.prototype.hasOwnProperty.call(this._d, k) ? this._d[k] : null; },
      setItem(k, v) { this._d[k] = String(v); }
    },
    navigator: { standalone: false },
    location: { protocol: 'http:', search: '?debug', hostname: 'localhost' },
    setTimeout: () => 0,
    clearTimeout: () => {}
  };

  const sandbox = {
    window: win, document, navigator: win.navigator, location: win.location,
    localStorage: win.localStorage,
    requestAnimationFrame: (f) => win.requestAnimationFrame(f),
    setTimeout: () => 0, console
  };

  vm.runInContext(SRC, vm.createContext(sandbox), { filename: 'game.js' });

  const canvas = ids['game'];
  const levelup = ids['levelup'];
  const cardsEl = ids['cards'];

  const chosen = classButtons.find((b) => b.getAttribute('data-mode') === mode) || classButtons[0];
  if (win.__AZ && win.__AZ.startRun) { win.__AZ.startRun('illidan', mode); } else { chosen.click(); }

  const fire = (type, ev) => (canvas.listeners[type] || []).forEach((f) => f(ev));
  const pd = (x, y) => fire('pointerdown', { pointerId: 1, clientX: x, clientY: y, preventDefault() {} });
  const pm = (x, y) => fire('pointermove', { pointerId: 1, clientX: x, clientY: y, preventDefault() {} });

  const OX = 195, OY = 430;
  pd(OX, OY);

  const fps = 60, dtMs = 1000 / fps;
  const totalFrames = Math.round(runSeconds * fps);
  const dbg = win.__AZ;

  let t = 0, maxEnemies = 0, minHp = Infinity, levelUps = 0, nanCount = 0, stuck = 0;
  let lastDx = 0.7, lastDy = 0.7;

  for (let i = 0; i < totalFrames; i++) {
    t += dtMs;
    const P = dbg.P;
    const enemies = dbg.enemies();

    const shots = dbg.eproj();
    let bestDir = 0, bestScore = -1e9;
    for (let a = 0; a < 24; a++) {
      const ang = (a / 24) * Math.PI * 2;
      const cx = Math.cos(ang), cy = Math.sin(ang);
      let score = cx * lastDx * 0.8 + cy * lastDy * 0.8;
      for (let k = 0; k < enemies.length; k++) {
        const e = enemies[k];
        const dx = e.x - P.x, dy = e.y - P.y;
        const d2 = dx * dx + dy * dy;
        if (d2 > 300 * 300) continue;
        const d = Math.sqrt(d2) || 1;
        const proj = (cx * dx + cy * dy) / d;
        if (proj > 0) score -= (1 - d / 300) * proj * proj * 2.2;
      }
      for (let k = 0; k < shots.length; k++) {
        const sp = shots[k];
        const dx = sp.x + sp.vx * 0.35 - P.x;
        const dy = sp.y + sp.vy * 0.35 - P.y;
        const d2 = dx * dx + dy * dy;
        if (d2 > 140 * 140) continue;
        const d = Math.sqrt(d2) || 1;
        const proj = (cx * dx + cy * dy) / d;
        if (proj > 0) score -= (1 - d / 140) * proj * proj * 3.4;
      }
      if (score > bestScore) { bestScore = score; bestDir = ang; }
    }
    lastDx = lastDx * 0.85 + Math.cos(bestDir) * 0.15;
    lastDy = lastDy * 0.85 + Math.sin(bestDir) * 0.15;
    const nl = Math.hypot(lastDx, lastDy) || 1;
    pm(OX + (lastDx / nl) * 52, OY + (lastDy / nl) * 52);

    rafCb(t);

    let guard = 0;
    while (!levelup.classList.contains('hidden') && guard < 10) {
      guard++;
      if (cardsEl.children.length === 0) { stuck++; break; }
      const owned = dbg.P.weapons.map((w) => w.id);
      let bestPick = -1, bestEl = cardsEl.children[0];
      for (const card of cardsEl.children) {
        const id = String(card.getAttribute('data-id') || '');
        const isW = id.slice(0, 2) === 'w:';
        const key = id.slice(2);
        let score;
        if (isW && owned.indexOf(key) < 0) score = owned.length < 3 ? 100 : 40;
        else if (isW) score = 82;
        else if (key === 'armor' || key === 'vitality' || key === 'regen') score = 76;
        else if (key === 'might' || key === 'velocity' || key === 'haste' || key === 'area') score = 66;
        else score = 55;
        if (score > bestPick) { bestPick = score; bestEl = card; }
      }
      bestEl.click();
      levelUps++;
      rafCb(t);
    }

    if (!Number.isFinite(dbg.P.x) || !Number.isFinite(dbg.P.y) || !Number.isFinite(dbg.P.hp)) nanCount++;
    maxEnemies = Math.max(maxEnemies, dbg.counts().enemies);
    minHp = Math.min(minHp, dbg.P.hp);

    if (dbg.S.mode === 'over' || dbg.S.mode === 'win') break;
  }

  return {
    cls: clsKey, mode: dbg.S.mode, survived: Math.round(dbg.S.t), kills: dbg.S.kills,
    level: dbg.P.lvl, hp: Math.round(dbg.P.hp), maxHp: dbg.P.maxHp,
    weapons: dbg.P.weapons.map((w) => w.id + ':' + w.lvl), passives: dbg.P.pass,
    peakEnemies: maxEnemies, minHp: Math.round(minHp), levelUps, nanCount, stuck,
    crits: dbg.S.crits || 0, crit: dbg.P.crit
  };
}

const SECS = Number(process.argv[2] || 600);
const RUNS = Number(process.argv[3] || 1);
const MODE = process.argv[4] === 'endless' ? 'endless' : 'story';
const META = process.env.AZ_META ? JSON.parse(process.env.AZ_META) : null;
const rows = [];

for (const cls of ['illidan']) {
  for (let r = 0; r < RUNS; r++) {
    const t0 = Date.now();
    try {
      const res = build(SECS, cls, MODE);
      res.ms = Date.now() - t0;
      rows.push(res);
    } catch (e) {
      rows.push({ cls, error: e && e.stack ? e.stack : String(e) });
    }
  }
}

let wins = 0;
for (const r of rows) {
  if (r.error) { console.log('FAIL', r.cls, r.error); continue; }
  if (r.mode === 'win' || (r.mode === 'play' && r.survived >= SECS)) wins++;
  console.log([r.cls.padEnd(8), 'mode=' + r.mode.padEnd(5), 't=' + String(r.survived).padStart(3),
    'hp=' + String(r.hp).padStart(4) + '/' + r.maxHp, 'lvl=' + String(r.level).padStart(2),
    'kills=' + String(r.kills).padStart(4), 'peak=' + String(r.peakEnemies).padStart(3),
    'minHp=' + String(r.minHp).padStart(4), 'ups=' + String(r.levelUps).padStart(2),
    'nan=' + r.nanCount, 'stuck=' + r.stuck,
    'crit=' + Math.round((r.crit || 0) * 100) + '%', 'crits=' + (r.crits || 0)].join(' '));
  console.log('         weapons:', r.weapons.join(', ') || '-', '| passives:', JSON.stringify(r.passives));
}
console.log('\nsurvived ' + wins + '/' + rows.length + ' runs (' + SECS + 's cap)');
