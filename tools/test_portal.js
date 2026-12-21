'use strict';

// The worlds are conquered, not timed. Beating a champion opens the Dark Portal;
// the player walks in and the run moves to the next world.

const { bootGame } = require('./harness');

const FRAME = 1000 / 60;
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const h = bootGame({ seed: 7, width: 390, height: 780, dpr: 1, search: '?debug' });
const dbg = h.dbg;
const cards = h.ids['cards'];

function step(n) {
  for (let i = 0; i < n; i++) {
    if (dbg.S.immortal) { dbg.P.maxHp = 1e9; dbg.P.hp = 1e9; }
    h.step(FRAME);
    if (dbg.S.mode === 'levelup' && cards && cards.children && cards.children.length) {
      cards.children[0].click();
    }
  }
}

function untilChampion(maxSeconds) {
  let guard = 0;
  let seen = false;
  while (guard < 60 * maxSeconds) {
    step(1);
    guard++;
    if (dbg.championAlive()) { seen = true; break; }
  }
  return seen;
}

console.log('a story run opens with a sealed gate');
dbg.startRun('illidan', 'story');
dbg.P.maxHp = 1e9;
dbg.P.hp = 1e9;
step(4);
const gate = dbg.portal();
ok('the gate is on the field from the start', !!gate, JSON.stringify(gate));
ok('the gate is sealed while the champion lives', !!gate && gate.state === 'dormant',
  JSON.stringify(gate));
ok('the run starts in the first world', dbg.worldIndex() === 0, String(dbg.worldIndex()));

console.log('time alone does not open the next world');
step(60 * 130);
ok('minute two is still the first world', dbg.worldIndex() === 0, String(dbg.worldIndex()));
const later = dbg.portal();
ok('the gate only wakes when a champion actually dies',
  later.state === 'dormant' || dbg.championAlive() === false, JSON.stringify(later));

console.log('a champion arrives and the gate answers its death');
dbg.startRun('illidan', 'story');
dbg.S.immortal = true;
dbg.P.maxHp = 1e9;
dbg.P.hp = 1e9;
ok('a champion shows up in the first world', untilChampion(140) === true,
  'champion=' + dbg.S.champion);
ok('one champion at a time', dbg.championAlive() === true, String(dbg.championAlive()));
const killed = dbg.killChampion();
ok('the champion can be killed', killed >= 1, String(killed));
ok('its death clears the challenge', dbg.championAlive() === false, String(dbg.championAlive()));
step(3);
ok('the gate starts igniting', dbg.portal() && dbg.portal().state === 'igniting',
  JSON.stringify(dbg.portal()));
ok('the gate needs a moment to open', dbg.portal() && dbg.portal().t > 0,
  JSON.stringify(dbg.portal()));
step(60 * 4);
ok('then it stands open', dbg.portal() && dbg.portal().state === 'open',
  JSON.stringify(dbg.portal()));
const opened = dbg.portal();
ok('the gate never opens on top of the player',
  Math.hypot(opened.x - dbg.P.x, opened.y - dbg.P.y) > 120,
  String(Math.round(Math.hypot(opened.x - dbg.P.x, opened.y - dbg.P.y))));

console.log('walking in is the only way through');
const before = dbg.worldIndex();
ok('entering starts the crossing', dbg.enterPortal() === true, 'state=' + JSON.stringify(dbg.portal()));
ok('the crossing takes a beat', dbg.warp() > 0, String(dbg.warp()));
step(4);
ok('the world has not changed mid crossing', dbg.worldIndex() === before, String(dbg.worldIndex()));
step(80);
ok('the next world is reached', dbg.worldIndex() === before + 1, String(dbg.worldIndex()));
ok('the new world has its own sealed gate', dbg.portal() && dbg.portal().state === 'dormant',
  JSON.stringify(dbg.portal()));
ok('the new champion is scheduled', dbg.S.nextBossAt - dbg.S.t > 60,
  String(dbg.S.nextBossAt - dbg.S.t));
ok('the player arrives at the centre', Math.abs(dbg.P.x) < 2 && Math.abs(dbg.P.y) < 2,
  dbg.P.x + ',' + dbg.P.y);

console.log('the gate cannot be used before the champion falls');
dbg.startRun('illidan', 'story');
step(4);
ok('a sealed gate refuses entry', dbg.enterPortal() === false, JSON.stringify(dbg.portal()));

console.log('eight worlds shipped, seven in the campaign');
dbg.startRun('illidan', 'story');
dbg.P.maxHp = 1e9;
dbg.P.hp = 1e9;
ok('eight worlds are built', dbg.worlds() === 8, String(dbg.worlds()));
dbg.setWorld(6);
step(2);
untilChampion(20);
dbg.killChampion();
step(60 * 4);
ok('the last gate opens too', dbg.portal() && dbg.portal().state === 'open',
  JSON.stringify(dbg.portal()));
dbg.enterPortal();
step(80);
ok('crossing the last gate ends the run as a victory',
  dbg.S.mode === 'win' || dbg.S.mode === 'over', dbg.S.mode);

console.log('endless keeps its own rotation and no gate');
dbg.startRun('illidan', 'endless');
step(4);
ok('endless has no gate', dbg.portal() === null, JSON.stringify(dbg.portal()));

console.log('no frame errors while all of this happens');
ok('the loop stayed clean', dbg.frameStats().errors === 0, JSON.stringify(dbg.frameStats()));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nPORTAL OK');
process.exit(fails ? 1 : 0);
