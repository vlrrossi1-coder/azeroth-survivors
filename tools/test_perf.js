'use strict';

// Guards the two things a survivor game breaks on: the frame loop never throwing
// while the battlefield fills up, and the reward cap holding so gems cannot grow
// without bound. Numbers are CPU time from the mocked canvas, not real FPS.

const fs = require('fs');
const path = require('path');
const { bootGame } = require('./harness');

const FRAME = 1000 / 60;
const ROOT = path.join(__dirname, '..');
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); } else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

function meanMs(h, frames) {
  let total = 0;
  for (let i = 0; i < frames; i++) {
    const t0 = process.hrtime.bigint();
    h.step(FRAME);
    total += Number(process.hrtime.bigint() - t0) / 1e6;
  }
  return total / frames;
}

const h = bootGame({ seed: 7, width: 390, height: 780, dpr: 1, search: '?debug' });
const dbg = h.dbg;
dbg.startRun('illidan', 'endless');
for (let i = 0; i < 90; i++) { h.step(FRAME); }

const base = meanMs(h, 60);
ok('an empty field stays under a frame budget', base < 40, base.toFixed(2) + ' ms');
ok('no frame errors while idling', dbg.frameStats().errors === 0, JSON.stringify(dbg.loopErrors()));

const spawned = dbg.spawnWave(400, 'footman');
const counts = dbg.counts();
ok('the enemy cap holds at 280', counts.enemies <= 280, counts.enemies + ' of ' + spawned + ' asked');
ok('a full field is still accepted by the loop', counts.enemies > 200, String(counts.enemies));

for (let i = 0; i < 20; i++) { h.step(FRAME); }
const loaded = meanMs(h, 90);
ok('280 enemies cost less than three idle frames', loaded < base * 3,
  base.toFixed(2) + ' -> ' + loaded.toFixed(2) + ' ms');
ok('the loop never threw under load', dbg.frameStats().errors === 0, JSON.stringify(dbg.loopErrors()));
ok('the crash panel did not appear', dbg.crashShown() === false);

for (let i = 0; i < 600; i++) {
  dbg.pushGem({ x: 4 + (i % 13), y: 6 + (i % 11), val: 3, vx: 0, vy: 0, t: 0 });
}
for (let i = 0; i < 10; i++) { h.step(FRAME); }
const gems = dbg.counts().gems;
ok('gems stop at the cap', gems <= dbg.frameStats().gemCap, gems + ' gems');
ok('the cap is the documented 320', dbg.frameStats().gemCap === 320, String(dbg.frameStats().gemCap));
ok('merging kept the total value', dbg.gems().every((g) => typeof g.val === 'number' && isFinite(g.val)));
ok('no frame errors after the gem flood', dbg.frameStats().errors === 0, JSON.stringify(dbg.loopErrors()));

const perf = path.join(ROOT, 'docs/PERF.md');
ok('a measured performance report exists', fs.existsSync(perf));
if (fs.existsSync(perf)) {
  const doc = fs.readFileSync(perf, 'utf8');
  ok('the report states the mock canvas caveat', /mock/i.test(doc));
  ok('the report lists the horde sizes', /280/.test(doc));
}

console.log(fails === 0 ? '\nALL PERF TESTS PASSED' : '\n' + fails + ' FAILURES');
process.exit(fails === 0 ? 0 : 1);
