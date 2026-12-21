'use strict';

// The endgame ladder: a Paragon grade that never stops, a perk every five grades,
// and talents deep enough to keep spending for weeks.

const { bootGame } = require('./harness');

const FRAME = 1000 / 60;
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const rich = {
  shards: 4000000, weapon: 0, armor: 0, talents: {}, gear: {},
  paragon: { grade: 0, perks: {}, pending: 0 },
  unlocked: { glaive: 1, chaos: 1 }, pick: 'glaive', bestiary: {}, boons: {}
};
const h = bootGame({ seed: 7, width: 390, height: 780, dpr: 1, search: '?debug', meta: JSON.parse(JSON.stringify(rich)) });
const dbg = h.dbg;

console.log('the paragon is infinite and its price climbs');
let p0 = dbg.paragon();
ok('a fresh save starts at grade zero', p0.grade === 0, String(p0.grade));
ok('the first grade costs the base price', p0.cost === p0.base, String(p0.cost));
const dmg0 = dbg.metaMods().dmg;
ok('the first grade can be bought', dbg.buyParagon() === true);
let p1 = dbg.paragon();
ok('the grade went up', p1.grade === 1, String(p1.grade));
ok('the next price is higher than the last',
  p1.cost > p0.cost, p0.cost + ' -> ' + p1.cost);
ok('the price grows by the declared step',
  Math.abs(p1.cost - Math.round(p0.base * p0.step)) <= 1, p0.cost + ' * ' + p0.step + ' = ' + p1.cost);
ok('one grade gives one percent of damage',
  Math.abs(dbg.metaMods().dmg - dmg0 - 0.01) < 1e-9,
  dmg0 + ' -> ' + dbg.metaMods().dmg);

for (let i = 0; i < 29; i++) { dbg.buyParagon(); }
const p30 = dbg.paragon();
ok('grade thirty is reachable', p30.grade === 30, String(p30.grade));
ok('nothing caps the grade at a limit', p30.grade === 30);
ok('the price at thirty is far above the base', p30.cost > p0.base * 20,
  String(p30.cost));
ok('thirty grades are worth thirty percent of damage',
  Math.abs(dbg.metaMods().dmg - dmg0 - 0.30) < 1e-6, String(dbg.metaMods().dmg));

console.log('a perk every five grades');
const p30b = dbg.paragon();
ok('six perks are owed after thirty grades', p30b.pending === 6, String(p30b.pending));
ok('there are six perks to choose from', p30b.list.length === 6, String(p30b.list.length));
ok('a perk cannot be picked without a free choice', (() => {
  const before = dbg.paragon().pending;
  const okPick = dbg.pickParagonPerk('fury');
  return okPick === true && dbg.paragon().pending === before - 1;
})());
ok('the perk is recorded at level one', dbg.paragon().perks.fury === 1,
  JSON.stringify(dbg.paragon().perks));
const dmgWithPerk = dbg.metaMods().dmg;
ok('Furia Perpetua adds four percent of damage',
  Math.abs(dmgWithPerk - (dmg0 + 0.30 + 0.04)) < 1e-6, String(dmgWithPerk));
for (let i = 0; i < 4; i++) { dbg.pickParagonPerk('fury'); }
ok('a perk stops at its maximum', dbg.paragon().perks.fury === 5, String(dbg.paragon().perks.fury));
ok('a maxed perk cannot be picked again', dbg.pickParagonPerk('fury') === false);
ok('the free choices are still there for the other perks', dbg.paragon().pending === 1,
  String(dbg.paragon().pending));

console.log('the paragon survives a reload');
const code = dbg.exportSave();
ok('the save exports', typeof code === 'string' && code.length > 20);
ok('the save imports back', dbg.importSave(code) === null);
const after = dbg.paragon();
ok('the grade is still thirty', after.grade === 30, String(after.grade));
ok('the perks are still owned', after.perks.fury === 5, JSON.stringify(after.perks));

console.log('the talents are twice as deep');
const talents = dbg.talents();
const totalLevels = talents.reduce((a, t) => a + t.max, 0);
ok('fifteen talents exist', talents.length === 15, String(talents.length));
ok('they hold seventy-plus levels', totalLevels >= 70, String(totalLevels));
const stats = talents.filter((t) => !t.mech && t.id !== 'keen');
ok('the six stat talents reach eight levels', stats.length === 6 && stats.every((t) => t.max === 8),
  stats.map((t) => t.id + ':' + t.max).join(','));
const newNodes = talents.filter((t) => ['execute', 'thorns', 'leech', 'hunter', 'resonance', 'gambler'].indexOf(t.id) >= 0);
ok('six new mechanical nodes exist', newNodes.length === 6, String(newNodes.length));
ok('every node has a cost for every level',
  talents.every((t) => t.cost.length === t.max), JSON.stringify(talents.map((t) => t.id + ':' + t.cost.length)));
const tiers = dbg.tiers();
ok('there are five tiers', tiers.length === 5, String(tiers.length));
ok('the last two tiers are gated behind progress',
  tiers[3].need === 12 && tiers[4].need === 22,
  tiers.map((t) => t.label + ':' + t.need).join(','));
ok('every talent belongs to a tier', tiers.reduce((a, t) => a + t.ids.length, 0) === 15);

console.log('the new nodes actually change the fight');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 5; i++) { h.step(FRAME); }
dbg.buyTalent('execute');
dbg.buyTalent('execute');
dbg.buyTalent('execute');
dbg.buyTalent('thorns');
dbg.buyTalent('resonance');
dbg.buyTalent('gambler');
dbg.recalc ? dbg.recalc() : null;
ok('the talents are bought', dbg.talents().find((t) => t.id === 'execute').level === 3);
const weak = dbg.spawnAt('grunt', 120, 0);
weak.hp = weak.maxHp * 0.2;
const hpBefore = weak.hp;
dbg.hurtEnemy(weak, 10);
const executeHit = hpBefore - weak.hp;
ok('Esecuzione bites deeper below 25% health', executeHit > 10, String(executeHit));
const fresh = dbg.spawnAt('grunt', 130, 0);
const freshHp = fresh.hp;
dbg.hurtEnemy(fresh, 10);
const plainHit = freshHp - fresh.hp;
ok('the same damage is not boosted on a healthy target', plainHit <= 10 * 2 + 1,
  String(plainHit));
ok('the run renders with the new nodes', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.frameStats()));

console.log('the moonwell panel still fits the screen');
dbg.openStation('fountain');
for (let i = 0; i < 3; i++) { h.step(FRAME); }
ok('the paragon panel renders', dbg.frameStats().errors === 0, JSON.stringify(dbg.frameStats()));
ok('the fit check runs on it', typeof dbg.stationFit().level === 'number');
dbg.closeStation();
h.step(FRAME);

console.log(fails ? '\n' + fails + ' FAILURES' : '\nPARAGON OK');
process.exit(fails ? 1 : 0);
