'use strict';

// Set piece: the fel wall. A burning front crosses the arena and the player has to
// reach the far side; touching it burns.

const { bootGame } = require('./harness');

const FRAME = 1000 / 60;
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const h = bootGame({ width: 390, height: 780, dpr: 1, search: '?debug', seed: 7, seed: 7 });
const dbg = h.dbg;
const cards = h.ids['cards'];

function step(n) {
  for (let i = 0; i < n; i++) {
    h.step(FRAME);
    if (dbg.S.mode === 'levelup' && cards && cards.children && cards.children.length) {
      cards.children[0].click();
    }
  }
}

dbg.startRun('illidan', 'story');
step(6);

const a = dbg.arena();

console.log('the fel wall starts at the edge');
ok('nothing burns at the start', dbg.escape() === null, JSON.stringify(dbg.escape()));
ok('the wall can be summoned', dbg.triggerEscape(0) === true);
const wall = dbg.escape();
ok('it starts on the left edge', wall.pos <= a.x0 + 60, String(wall.pos));
ok('it moves', wall.speed > 40, String(wall.speed));
ok('a second wall cannot start on top of the first', dbg.triggerEscape(0) === false,
  JSON.stringify(dbg.escape()));

console.log('standing behind the wall burns');
dbg.setPos(a.x0 + 50, 0);
step(2);
ok('the player is in danger behind it', dbg.inEscapeDanger() === true);
const hpBefore = dbg.P.hp;
step(24);
ok('the fire hurts', dbg.P.hp < hpBefore, hpBefore + ' -> ' + dbg.P.hp.toFixed(1));

console.log('running ahead is safe');
dbg.setPos(a.x1 - 90, 0);
step(4);
ok('the player is out of danger ahead of it', dbg.inEscapeDanger() === false);
const hpSafe = dbg.P.hp;
step(30);
ok('no damage when ahead', dbg.P.hp >= hpSafe - 2, hpSafe + ' -> ' + dbg.P.hp.toFixed(1));

console.log('the wall crosses the arena and pays out');
const shardsBefore = dbg.meta.shards;
let guard = 0;
while (dbg.escape() && guard++ < 60 * 40) {
  dbg.setPos(a.x1 - 80, 0);
  step(6);
}
ok('the wall leaves the arena', dbg.escape() === null, JSON.stringify(dbg.escape()));
ok('surviving pays shards', dbg.meta.shards > shardsBefore,
  shardsBefore + ' -> ' + dbg.meta.shards);

console.log('the wall can come from any side');
const dirs = [1, 2, 3];
const okDirs = dirs.map((d) => {
  dbg.startRun('illidan', 'story');
  step(3);
  dbg.triggerEscape(d);
  const w = dbg.escape();
  return !!w && w.dir === d;
});
ok('right, bottom and top all work', okDirs.every(Boolean), okDirs.join(','));

console.log('the run stays clean through all of it');
ok('no frame errors', dbg.frameStats().errors === 0, JSON.stringify(dbg.frameStats()));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nESCAPE OK');
process.exit(fails ? 1 : 0);
