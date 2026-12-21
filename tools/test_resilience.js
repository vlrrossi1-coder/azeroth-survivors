'use strict';

const { bootGame } = require('./harness');

let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); } else { fails++; console.log('  FAIL ' + name + (extra ? ' -> ' + extra : '')); }
}

const h = bootGame({ seed: 7, width: 390, height: 780, dpr: 2, search: '?debug' });
const dbg = h.dbg;

dbg.startRun('illidan', 'story');
for (let i = 0; i < 20; i++) { h.step(1000 / 60); }

let stats = dbg.frameStats();
ok('the loop is ticking during a run', stats.ticks > 10, JSON.stringify(stats));
ok('no errors on a clean run', stats.errors === 0, String(stats.errors));

const before = dbg.frameStats().ticks;
dbg.throwNextFrame();
h.step(1000 / 60);
h.step(1000 / 60);
h.step(1000 / 60);
stats = dbg.frameStats();
ok('a throwing frame is counted', stats.errors >= 1, String(stats.errors));
ok('the loop keeps running after a throwing frame', stats.ticks >= before + 2, before + ' -> ' + stats.ticks);
ok('a single bad frame does not show the crash panel', dbg.crashShown() === false);

for (let i = 0; i < 6; i++) {
  dbg.throwNextFrame();
  for (let j = 0; j < 4; j++) { h.step(1000 / 60); }
}
stats = dbg.frameStats();
ok('repeated isolated errors still recover', stats.streak === 0, String(stats.streak));
ok('still no crash panel while frames succeed again', dbg.crashShown() === false);

for (let i = 0; i < 40; i++) {
  dbg.throwNextFrame();
  h.step(1000 / 60);
}
ok('a sustained frame failure finally shows the crash panel', dbg.crashShown() === true);

const gemsBefore = dbg.counts().gems;
for (let i = 0; i < 800; i++) {
  dbg.pushGem({ x: 100 + (i % 40) * 6, y: 200 + (i % 20) * 6, val: 3, vx: 0, vy: 0, t: 0 });
}
const gems = dbg.counts().gems;
ok('experience drops stay bounded', gems <= dbg.frameStats().gemCap + 8, String(gems));
ok('bounded drops still carry their value', gems >= gemsBefore);

const aud = dbg.audio();
ok('the audio graph stays consistent', aud && typeof aud.notes === 'number');
ok('audio never threw', dbg.frameStats().audioFaults === 0, String(dbg.frameStats().audioFaults));

if (fails) { console.log('\n' + fails + ' RESILIENCE TEST(S) FAILED'); process.exit(1); }
console.log('\nALL RESILIENCE TESTS PASSED');
