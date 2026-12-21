'use strict';

// The Crossroads remembers: every champion you beat leaves a statue in the hub.

const { bootGame } = require('./harness');

const FRAME = 1000 / 60;
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const h = bootGame({ seed: 7, width: 390, height: 780, dpr: 1, search: '?debug' });
const dbg = h.dbg;

console.log('a fresh profile has no trophies');
ok('the trophy ring starts empty', dbg.trophies().length === 0, JSON.stringify(dbg.trophies()));

console.log('beating a champion leaves a statue');
dbg.grantWin('jaina');
ok('one trophy appears', dbg.trophies().length === 1, JSON.stringify(dbg.trophies()));
ok('it belongs to Jaina', dbg.trophies()[0].id === 'jaina', JSON.stringify(dbg.trophies()));
dbg.grantWin('maiev');
dbg.grantWin('maiev');
ok('two champions, two statues', dbg.trophies().length === 2, JSON.stringify(dbg.trophies()));
ok('the most beaten comes first', dbg.trophies()[0].id === 'maiev',
  JSON.stringify(dbg.trophies()));
ok('wins are counted', dbg.trophies()[0].wins === 2, JSON.stringify(dbg.trophies()));

console.log('the statues stand on their plinths');
const spots = dbg.trophySpots();
ok('one spot per statue', spots.length === 2, JSON.stringify(spots));
ok('the spots are spread apart', Math.abs(spots[0].x - spots[1].x) >= 80,
  JSON.stringify(spots));
ok('they sit in the hub, not on the walls', spots.every((s) => Math.abs(s.x) <= 300),
  JSON.stringify(spots));

console.log('the hub renders with trophies and without');
h.step(4);
ok('no frame errors with trophies', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.frameStats()));
dbg.startRun('illidan', 'story');
h.step(4);
dbg.endRun(false);
h.step(4);
ok('the hub survives a run ending', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.frameStats()));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nTROPHIES OK');
process.exit(fails ? 1 : 0);
