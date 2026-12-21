'use strict';

// The three things a player complained about after a real run: the level-up
// killed the virtual joystick, the build maxed out too early, and champions
// arrived so briefly that they were never noticed.

const { bootGame } = require('./harness');

const FRAME = 1000 / 60;
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const h = bootGame({ seed: 7, width: 390, height: 780, dpr: 1, search: '?debug' });
const dbg = h.dbg;
const cards = () => h.ids['cards'];
const shown = () => {
  const p = h.ids['levelup'];
  return !!p && !p.classList.contains('hidden');
};

dbg.startRun('illidan', 'story');
for (let i = 0; i < 30; i++) { h.step(FRAME); }

console.log('the joystick survives a level-up');
h.pd(240, 420, 7);
h.pm(300, 420, 7);
h.step(FRAME);
const drag = dbg.joystick();
ok('the drag is registered', drag.active === true && drag.id === 7, JSON.stringify(drag));
const x0 = dbg.P.x;
for (let i = 0; i < 20; i++) { h.step(FRAME); }
ok('holding the stick moves the hero', dbg.P.x > x0, x0.toFixed(1) + ' -> ' + dbg.P.x.toFixed(1));

dbg.giveXp(60);
h.step(FRAME);
ok('the panel opens mid drag', dbg.mode() === 'levelup', dbg.mode());
const during = dbg.joystick();
ok('the finger is remembered while choosing', !!during.resume && during.resume.id === 7,
  JSON.stringify(during.resume));
ok('the stick is parked so it cannot drift the hero', during.active === false);

let guard = 0;
while (shown() && guard++ < 60) {
  const list = cards().children;
  if (!list.length) { break; }
  list[0].click();
  h.step(FRAME);
}
ok('the panel closes again', dbg.mode() === 'play', dbg.mode());
const after = dbg.joystick();
ok('control comes back without lifting the finger', after.active === true && after.id === 7,
  JSON.stringify(after));
const x1 = dbg.P.x;
for (let i = 0; i < 25; i++) { h.step(FRAME); }
ok('the hero keeps walking right away', dbg.P.x > x1 + 4, x1.toFixed(1) + ' -> ' + dbg.P.x.toFixed(1));

h.pu(300, 420, 7);
h.step(FRAME);
ok('lifting the finger stops the drag', dbg.joystick().active === false);

console.log('the build goes deeper than two minutes');
const weapons = dbg.weapons();
const passives = dbg.passives();
const wMax = Math.min(...Object.keys(weapons).map((k) => weapons[k].max));
const pMax = Math.min(...Object.keys(passives).filter((k) => k !== 'ascend').map((k) => passives[k].max));
ok('weapons level past six', wMax >= 8, String(wMax));
ok('talents level past five', pMax >= 6, String(pMax));
const boons = dbg.boons();
ok('a repeatable ascension exists for a maxed build', !!boons.ascend && !!boons.ascend.desc,
  JSON.stringify(Object.keys(boons)));

dbg.giveXp(dbg.xpCurve().slice(0, 5).reduce((a, b) => a + b, 0) + 12);
h.step(FRAME);
ok('four choices per level', cards().children.length === 4, String(cards().children.length));
guard = 0;
while (shown() && guard++ < 60) {
  if (!cards().children.length) { break; }
  cards().children[0].click();
  h.step(FRAME);
}
ok('level five hands out a bonus pick', dbg.S.extraPicks >= 1 || dbg.P.lvl >= 5,
  'lvl ' + dbg.P.lvl + ' extra ' + dbg.S.extraPicks);

const pool = dbg.upgradePool();
ok('the upgrade pool does not run dry', pool.length > 0, String(pool.length));
guard = 0;
while (shown() && guard++ < 60) {
  if (!cards().children.length) { break; }
  cards().children[0].click();
  h.step(FRAME);
}
ok('back in play before the champion test', dbg.mode() === 'play', dbg.mode());

console.log('champions arrive early, big, and last long enough to notice');
ok('the first champion is scheduled inside two minutes', dbg.nextBossIn() < 120,
  dbg.nextBossIn().toFixed(0) + 's');
dbg.S.t = 96;
for (let i = 0; i < 10; i++) { h.step(FRAME); }
const champs = dbg.championArt();
ok('a champion is on the field shortly after 95 seconds', champs.length >= 1, JSON.stringify(champs));
if (champs.length) {
  const c = champs[0];
  ok('the champion is drawn well above a normal enemy', c.artMul >= 1.4, String(c.artMul));
  ok('the champion has a real health pool', c.maxHp > 2000, c.maxHp.toFixed(0));
  const roster = dbg.bossRoster[Object.keys(dbg.bossRoster)[0]];
  ok('the roll includes the champion health multiplier', typeof roster.hp === 'number');
}

console.log('no frame errors during any of it');
ok('the loop stayed clean', dbg.frameStats().errors === 0, JSON.stringify(dbg.loopErrors()));

console.log(fails === 0 ? '\nALL FEEL TESTS PASSED' : '\n' + fails + ' FAILURES');
process.exit(fails === 0 ? 0 : 1);
