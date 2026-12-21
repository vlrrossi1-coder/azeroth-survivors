'use strict';

// Relics: twenty rule changers found in the world, not percentages bought in a
// menu. These checks pin the promise: a full catalogue with real icons, a
// pickup you walk over, no duplicates, a run cap, each effect doing something
// measurable, and the whole thing never breaking a frame.

const fs = require('fs');
const path = require('path');
const { bootGame } = require('./harness');

const FRAME = 1000 / 60;
const ROOT = path.join(__dirname, '..');
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const h = bootGame({ width: 390, height: 780, dpr: 1, search: '?debug', seed: 7 });
const dbg = h.dbg;
const S = dbg.S;

function run(seed) {
  dbg.startRun('illidan', 'story');
  for (let i = 0; i < 8; i++) { h.step(FRAME); }
}

console.log('twenty relics, all built here');
const table = dbg.relicTable();
ok('the catalogue holds twenty relics', table.length === 20, String(table.length));
ok('every relic has a unique id', new Set(table.map((r) => r.id)).size === 20,
  table.map((r) => r.id).join(','));
ok('every relic has a name and a rule', table.every((r) => r.name.length > 5 && r.tip.length > 10));
const icons = fs.readFileSync(path.join(ROOT, 'assets/icons/icons.js'), 'utf8');
const missingIcon = table.filter((r) => icons.indexOf(r.id) < 0).map((r) => r.id);
ok('every relic is in the icon registry', missingIcon.length === 0, missingIcon.join(','));
const badFile = [];
for (const r of table) {
  const f = path.join(ROOT, 'assets/icons/relics', r.id + '.png');
  if (!fs.existsSync(f)) { badFile.push(r.id); continue; }
  const buf = fs.readFileSync(f);
  const w = buf.readUInt32BE(16), hh = buf.readUInt32BE(20);
  if (w !== 64 || hh !== 64 || buf[25] !== 6) { badFile.push(r.id + ':' + w + 'x' + hh); }
}
ok('every relic icon is a 64 px transparent PNG', badFile.length === 0, badFile.join(','));

console.log('a relic is something you walk over');
run(7);
const dropped = dbg.spawnRelic('r_occhio');
ok('a relic can drop on the floor', dropped === 'r_occhio', String(dropped));
ok('the drop waits for the player', dbg.relics().length === 0);
dbg.setPos(dbg.relicDrops()[0].x, dbg.relicDrops()[0].y);
for (let i = 0; i < 6; i++) { h.step(FRAME); }
ok('walking onto it takes it', dbg.relics().indexOf('r_occhio') >= 0, dbg.relics().join(','));
ok('the codex records the find', !!(dbg.meta.relics && dbg.meta.relics.r_occhio),
  JSON.stringify(dbg.meta.relics));
ok('a taken relic cannot be taken twice', dbg.acquireRelic('r_occhio') === null);
ok('the drop is gone from the floor', dbg.relicDrops().length === 0, String(dbg.relicDrops().length));

console.log('the run only carries so many');
run(7);
const ids = table.map((r) => r.id);
let taken = 0;
for (const id of ids) { if (dbg.acquireRelic(id)) { taken++; } }
ok('the run stops at the cap', taken === dbg.relicMax(), taken + ' / ' + dbg.relicMax());
ok('the extra relic is refused', dbg.relics().length === dbg.relicMax(), String(dbg.relics().length));

console.log('the rules actually change');
run(11);
dbg.acquireRelic('r_vena');
dbg.P.hp = dbg.P.maxHp - 20;
const hpBefore = dbg.P.hp;
dbg.pushGem({ x: dbg.P.x + 4, y: dbg.P.y + 4, val: 2, vx: 0, vy: 0, t: 0 });
for (let i = 0; i < 20; i++) { h.step(FRAME); }
ok('Vena del Pozzo heals on a gem', dbg.P.hp > hpBefore, hpBefore + ' -> ' + dbg.P.hp);

run(13);
dbg.acquireRelic('r_lama');
dbg.spawnWave(10, 'footman');
for (let i = 0; i < 8; i++) { h.step(FRAME); }
for (const e of dbg.enemies()) { dbg.hurtEnemy(e, 9999); }
for (let i = 0; i < 4; i++) { h.step(FRAME); }
ok('Lama del Patto grows on a kill', dbg.relicState().rage > 0, String(dbg.relicState().rage));

run(17);
dbg.acquireRelic('r_corona');
S.chestT = 0.2;
const gemsBefore = dbg.gems().length;
let sawChest = false;
for (let i = 0; i < 30; i++) {
  h.step(FRAME);
  if (dbg.gems().length > gemsBefore) { sawChest = true; }
}
ok('Corona di Ferro drops a chest', sawChest, String(dbg.gems().length));

run(19);
dbg.acquireRelic('r_pozzo');
dbg.spawnWave(16, 'grunt');
for (let i = 0; i < 6; i++) { h.step(FRAME); }
for (const e of dbg.enemies()) { dbg.hurtEnemy(e, 9999); }
for (let i = 0; i < 4; i++) { h.step(FRAME); }
ok('Fiala del Pozzo opens a vortex', dbg.relicState().vortexes > 0,
  String(dbg.relicState().vortexes));

run(23);
dbg.acquireRelic('r_specchio');
const shardsBefore = dbg.meta.shards;
dbg.hurt(12);
for (let i = 0; i < 4; i++) { h.step(FRAME); }
ok('Specchio di VanCleef starts its cooldown', dbg.relicState().mirror > 0,
  String(dbg.relicState().mirror));
ok('the mirror hit does not cost shards', dbg.meta.shards === shardsBefore);

run(29);
dbg.S.bellT = 0.2;
dbg.acquireRelic('r_campana');
dbg.spawnWave(8, 'footman');
const framesBefore = dbg.frameStats().errors;
for (let i = 0; i < 20; i++) { h.step(FRAME); }
ok('Campana di Roccavento fires and reloads', dbg.relicState().bell > 1,
  String(dbg.relicState().bell));
ok('the bell frame stayed clean', dbg.frameStats().errors === framesBefore);

console.log('the strip and the codex draw it');
run(31);
for (const id of ['r_occhio', 'r_campana', 'r_corona']) {
  ok('the strip takes ' + id, dbg.acquireRelic(id) === id);
}
let threw = null;
try {
  for (let i = 0; i < 40; i++) {
    h.step(FRAME);
    const lv = h.ids['levelup'];
    if (lv && !lv.classList.contains('hidden') && h.ids['cards'].children.length) {
      h.ids['cards'].children[0].click();
    }
  }
} catch (e) { threw = e; }
ok('a run with relics does not throw', !threw, threw && threw.message);
ok('frames stayed clean', dbg.frameStats().errors === 0, JSON.stringify(dbg.frameStats()));
ok('the relic state stays inside its budget',
  dbg.relicState().drops <= 4 && dbg.relicState().vortexes <= 40,
  JSON.stringify(dbg.relicState()));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nRELICS OK');
process.exit(fails ? 1 : 0);
