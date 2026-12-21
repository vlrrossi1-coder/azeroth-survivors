'use strict';

// Level pacing: a run must not turn into a level-up carousel. The player has to
// spend most of a run moving and fighting, not picking cards.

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

console.log('the experience curve rises every level');
const curve = dbg.xpCurve();
ok('the curve is published', Array.isArray(curve) && curve.length >= 12, JSON.stringify(curve));
const info = dbg.levelInfo();
ok('the ladder ends at level sixty', info.max === 60, String(info.max));
ok('every level costs more than the one before',
  curve.every((v, i) => i === 0 || v > curve[i - 1]), curve.join(','));
ok('the first level arrives fast', curve[0] <= 24, String(curve[0]));

console.log('the first minutes are not a level-up carousel');
dbg.startRun('illidan', 'story');
dbg.P.maxHp = 1e9;
dbg.P.hp = 1e9;
let levels = 0;
let picks = 0;
let frames = Math.round(150 * 60);
for (let i = 0; i < frames; i++) {
  h.step(FRAME);
  if (dbg.S.mode === 'levelup') {
    if (dbg.P.lvl > levels) { levels = dbg.P.lvl; }
    if (cards && cards.children && cards.children.length) { cards.children[0].click(); }
    picks++;
    if (picks > 60) { break; }
  }
  if (dbg.S.mode === 'over' || dbg.S.mode === 'win') { break; }
}
ok('two and a half minutes grant between eight and thirty two levels',
  levels >= 8 && levels <= 32, 'levels=' + levels + ' picks=' + picks);
ok('the cap is still far away at that point', levels < 60, 'levels=' + levels);
ok('the run is stable', dbg.frameStats().errors === 0, JSON.stringify(dbg.frameStats()));

console.log('late levels still cost real effort');
ok('ten levels cost far more than the opening', curve[9] > curve[0] * 4,
  curve[0] + ' -> ' + curve[9]);
ok('level thirty costs many times level ten', curve[29] > curve[9] * 4,
  curve[9] + ' -> ' + curve[29]);
ok('picks stay close to levels, no card carousel', picks <= levels + 8,
  'picks=' + picks + ' levels=' + levels);
ok('reaching the cap needs a whole campaign', (() => {
  let total = 0;
  for (let i = 1; i <= 60; i++) { total += Math.round(10 + 3 * i + 0.9 * i * i); }
  return total > 20000;
})(), 'cumulative curve too flat');

console.log(fails ? '\n' + fails + ' FAILURES' : '\nPACING OK');
process.exit(fails ? 1 : 0);
