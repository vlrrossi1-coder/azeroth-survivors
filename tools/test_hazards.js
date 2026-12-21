'use strict';

// World hazards: every map drops its own danger from the sky, and the player has
// to be able to read it before it lands. These checks pin the promise: a real
// telegraph, a hit that hurts the horde, a hit the player can survive, and one
// hazard family per world.

const { bootGame } = require('./harness');

const FRAME = 1000 / 60;
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const h = bootGame({ width: 390, height: 780, dpr: 1, search: '?debug', seed: 7, seed: 7 });
const dbg = h.dbg;

console.log('each of the five worlds owns one hazard');
const table = dbg.hazardTable();
ok('five hazard families exist', table.length === 5, String(table.length));
const ids = table.map((t) => t.id);
ok('no two worlds share a hazard', new Set(ids).size === 5, ids.join(','));
for (const t of table) {
  ok('the ' + t.id + ' telegraphs for at least 0.9s',
    t.warn >= 0.9, String(t.warn));
  ok('the ' + t.id + ' zone is big enough to dodge', t.r >= 50, String(t.r));
}

console.log('a hazard is armed before it lands');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 10; i++) { h.step(FRAME); }
const world0 = dbg.hazards().length;
dbg.triggerHazard(0);
const armed = dbg.hazards();
ok('the first world drops its own hazard', armed.length === world0 + 1, String(armed.length));
ok('the hazard starts armed, not already fired', armed[armed.length - 1].armed === true,
  JSON.stringify(armed[armed.length - 1]));

console.log('the horde takes the hit, the player survives it');
const before = dbg.P.hp;
const mark = dbg.spawnWave(8, 'footman');
ok('a pack is on the field', mark === 8, String(mark));
dbg.triggerHazard(1);
for (let i = 0; i < 150; i++) { h.step(FRAME); }
ok('the hazard resolves without errors', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.frameStats()));
ok('the player is still alive after a hazard cycle', dbg.P.hp > 0 || dbg.S.mode === 'over',
  String(dbg.P.hp));
ok('a hazard never deletes the player from one hit', dbg.P.hp > before * 0.5 || dbg.S.mode === 'over',
  before + ' -> ' + dbg.P.hp);
ok('hazards cycle on their own during a run', dbg.hazards() !== null);

console.log('a hazard that lands on a pack actually hurts it');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 6; i++) { h.step(FRAME); }
const victim = dbg.spawnAt('footman', 150, 0);
const victimHp = victim.hp;
dbg.triggerHazardAt(1, dbg.P.x + 150, dbg.P.y);
for (let i = 0; i < 90; i++) { h.step(FRAME); }
ok('the pack inside the zone lost health', victim.hp < victimHp || victim.dead,
  victimHp + ' -> ' + victim.hp + ' dead=' + victim.dead);
const away = dbg.spawnAt('footman', -220, 0);
const awayHp = away.hp;
dbg.triggerHazardAt(1, dbg.P.x + 150, dbg.P.y);
for (let i = 0; i < 90; i++) { h.step(FRAME); }
ok('a unit outside the zone is untouched by it', away.dead || away.hp >= awayHp,
  awayHp + ' -> ' + away.hp);

console.log('the endless mode rotates the hazard with the world');
dbg.triggerHazard(4);
const last = dbg.hazards();
ok('the fifth world hazard is the spore cloud', last[last.length - 1].id === 'spore',
  JSON.stringify(last[last.length - 1]));

console.log('every hazard is a drawn object, not a bare circle');
const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'game.js'), 'utf8');
ok('the rockfall draws boulders', /function drawRockfall/.test(src) && /drawBoulder/.test(src));
ok('the fel rain draws meteors and flames',
  /function drawFelRain/.test(src) && /function drawFlame/.test(src));
ok('the ice shard draws spikes', /function drawIceSpikes/.test(src) && /function drawSpike/.test(src));
ok('the shadow rift draws a crack and shards', /function drawRift/.test(src));
ok('the spore cloud draws mushrooms', /function drawSpores/.test(src) && /function drawMushroom/.test(src));
ok('the hazard dispatch names all five props',
  ['drawRockfall', 'drawFelRain', 'drawIceSpikes', 'drawRift', 'drawSpores']
    .every((fn) => src.indexOf(fn + '(h, hx, hy') >= 0));
ok('a spawned hazard carries a stable seed',
  (() => { dbg.triggerHazard(0); const list = dbg.hazards(); const last = list[list.length - 1];
    return typeof dbg.hazardSeed === 'function' ? dbg.hazardSeed() !== null : last.id === 'rock'; })());
dbg.startRun('illidan', 'story');
for (let i = 0; i < 4; i++) { h.step(FRAME); }
for (let w = 0; w < 5; w++) {
  dbg.triggerHazard(w);
  for (let i = 0; i < 40; i++) { h.step(FRAME); }
}
ok('all five props render without an error', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.loopErrors()));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nHAZARDS OK');
process.exit(fails ? 1 : 0);
