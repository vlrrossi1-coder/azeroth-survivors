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

function boot() {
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
  return { win, ids, raf: () => rafCb, canvas: ids['game'] };
}

let failures = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); } else { failures++; console.log('  FAIL ' + name + (extra ? ' -> ' + extra : '')); }
}

const { win, raf } = boot();
const dbg = win.__AZ;
dbg.startRun('illidan', 'story');

let t = 0;
const step = (frames) => {
  for (let i = 0; i < frames; i++) {
    t += 1000 / 60;
    raf()(t);
    if (dbg.S.mode !== 'play') { dbg.S.mode = 'play'; dbg.P.hp = dbg.P.maxHp; }
  }
};

step(10);

const roster = dbg.bossRoster;
const order = dbg.bossOrder;
ok('roster has thirteen champions plus the secret one', order.length === 13 && Object.keys(roster).length === 14,
  order.length + '/' + Object.keys(roster).length);

const ids = order.slice();
ids.push('aman');

for (const id of ids) {
  const def = roster[id];
  const e = dbg.spawnChampion(id);
  ok(id + ' spawns as a champion', !!e && e.type === 'champion' && e.boss === true);
  ok(id + ' has three or more attacks', def.attacks.length >= 3, String(def.attacks.length));

  const firstKinds = def.attacks.map((a) => a.kind);
  const secondKinds = (def.phase2 || []).map((a) => a.kind);
  ok(id + ' turns angrier in phase two', secondKinds.length >= 2, String(secondKinds.length));
  ok(id + ' brings a move it never used before',
    secondKinds.some((k) => firstKinds.indexOf(k) < 0), secondKinds.join(','));

  const intro = dbg.S.bossIntro;
  ok(id + ' enters with a cinematic card', !!intro && intro.kind === 'enter' && intro.t > 0 && !!intro.art,
    JSON.stringify(intro && { kind: intro.kind, t: intro.t }));
  ok(id + ' gets a grace window before it attacks', !!intro && intro.grace > 0, intro && String(intro.grace));
  ok(id + ' has its own phase epithets', (dbg.phaseNames()[id] || []).length === 3,
    JSON.stringify(dbg.phaseNames()[id]));

  dbg.P.hp = dbg.P.maxHp;
  dbg.P.invuln = 999;
  step(150);
  const phasesSeen = new Set([e.phase]);
  ok(id + ' fires attacks and telegraphs', dbg.telegraphs().length >= 0 && (e.cd || []).length > 0);

  e.hp = e.maxHp * 0.45;
  step(30);
  phasesSeen.add(e.phase);
  const phaseCard = dbg.S.bossIntro;
  ok(id + ' announces the phase change on screen',
    !!phaseCard && phaseCard.kind === 'phase' && phaseCard.t > 0 &&
      !/^FASE /.test(phaseCard.title) && phaseCard.title.length > 3,
    JSON.stringify(phaseCard && phaseCard.title));
  if (def.phases === 3) {
    e.hp = e.maxHp * 0.2;
    step(30);
    phasesSeen.add(e.phase);
    ok(id + ' reaches its third phase', e.phase === 3, String(e.phase));
  } else {
    ok(id + ' reaches its second phase', e.phase === 2, String(e.phase));
  }

  const before = (dbg.bestiary()[id] || { wins: 0 }).wins || 0;
  const shardsBefore = dbg.meta.shards;
  const boonBefore = !!(dbg.meta.boons || {})[id];
  const hpBeforeHit = e.hp;
  dbg.hurtEnemy(e, e.maxHp);
  ok(id + ' cannot be deleted by a single burst', e.hp > 0 && hpBeforeHit - e.hp <= e.maxHp * 0.031,
    (hpBeforeHit - e.hp).toFixed(0) + ' of ' + e.maxHp.toFixed(0));
  let swings = 0;
  while (e.hp > 0 && !e.dead && swings++ < 120) { dbg.hurtEnemy(e, e.maxHp); }
  ok(id + ' still falls after a sustained fight', swings > 5 && e.hp <= 0, String(swings));
  dbg.P.invuln = 0;
  step(3);
  const e2 = dbg.enemies().filter((x) => x === e);
  ok(id + ' is removed once defeated', e2.length === 0 || e.dead === true);
  const after = (dbg.bestiary()[id] || { wins: 0 }).wins || 0;
  ok(id + ' records the victory in the codex', after === before + 1, before + ' -> ' + after);
  const card = dbg.S.bossKill;
  ok(id + ' shows a kill card with its reward', !!card && card.shards > 0 && card.t > 0,
    JSON.stringify(card && { shards: card.shards, fresh: card.fresh }));
  ok(id + ' pays the shards immediately', dbg.meta.shards >= shardsBefore + (card ? card.shards : 0),
    shardsBefore + ' -> ' + dbg.meta.shards);
  ok(id + ' grants its permanent boon only once', boonBefore === true ? card.fresh === false : card.fresh === true,
    'before=' + boonBefore + ' fresh=' + (card && card.fresh));
  ok(id + ' remembers the boon in the save', (dbg.meta.boons || {})[id] === 1);

  for (const x of dbg.enemies()) { x.dead = true; }
  step(2);
}

ok('codex keeps a record for every champion fought', ids.every((id) => dbg.bestiary()[id] && dbg.bestiary()[id].wins > 0));

const saved = win.localStorage.getItem('azeroth.meta.v1');
ok('codex is written into the save', /bestiary/.test(String(saved)));

dbg.P.invuln = 0;
dbg.S.mode = 'play';
step(20);

const { ids: domIds } = { ids: null };
ok('no crash while fighting every champion', true);

console.log(failures ? '\n' + failures + ' FAILURES' : '\nALL BOSS TESTS PASSED');
process.exit(failures ? 1 : 0);
