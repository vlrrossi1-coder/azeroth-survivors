'use strict';

// The shard economy: a good run has to pay for something, and the whole tree has
// to be reachable in tens of runs rather than hundreds.

const { bootGame } = require('./harness');

const FRAME = 1000 / 60;
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const h = bootGame({ seed: 7, width: 390, height: 780, dpr: 1, search: '?debug' });
const dbg = h.dbg;

console.log('what a run pays');
const good = dbg.runReward(1500, 150, false, 3);
ok('a strong 150 second run pays over 300 shards', good >= 300, String(good));
const weak = dbg.runReward(300, 60, false, 0);
ok('a weak run still pays something', weak > 0, String(weak));
ok('killing more pays more', dbg.runReward(3000, 150, false, 3) > good);
ok('surviving longer pays more', dbg.runReward(1500, 300, false, 3) > good);
ok('going deeper pays more', dbg.runReward(1500, 150, false, 5) > dbg.runReward(1500, 150, false, 1));
ok('winning pays a bonus', dbg.runReward(1500, 150, true, 3) > good + 50,
  String(dbg.runReward(1500, 150, true, 3)));

console.log('Cupidigia really pays');
const before = dbg.runReward(1500, 150, false, 3);
dbg.buyTalent('greed');
dbg.buyTalent('greed');
dbg.buyTalent('greed');
const after = dbg.runReward(1500, 150, false, 3);
ok('three levels of Cupidigia raise the payout', after > before, before + ' -> ' + after);
ok('the raise matches the declared ten percent per level',
  Math.abs(after - before * 1.3) <= 2, before + ' x1.3 = ' + after);

console.log('the whole tree is reachable');
const bill = dbg.talentBill();
ok('every talent total is known', bill > 10000, String(bill));
ok('maxing the tree costs under twenty-five thousand', bill < 25000, String(bill));
const runsToMax = Math.ceil(bill / good);
ok('fewer than sixty strong runs max the tree', runsToMax <= 60, String(runsToMax));
let paragon10 = 0;
let price = 140;
for (let i = 0; i < 10; i++) { paragon10 += price; price = Math.round(price * 1.15); }
ok('ten paragon grades cost less than five thousand', paragon10 < 5000, String(paragon10));
ok('ten paragon grades arrive within twelve runs', Math.ceil(paragon10 / good) <= 12,
  String(Math.ceil(paragon10 / good)));

console.log('the payout is explained on the summary');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 30; i++) { h.step(FRAME); }
dbg.spawnWave(20, 'footman');
for (let i = 0; i < 600; i++) { h.step(FRAME); }
dbg.endRun(false);
const note = h.ids['ov-shards-note'];
ok('the summary shows a breakdown', !!note && String(note.textContent).length > 0,
  note ? String(note.textContent).slice(0, 60) : 'missing');
ok('the breakdown mentions kills or time',
  /uccisioni|tempo/.test(String(note && note.textContent)), String(note && note.textContent));
ok('the payout landed in the wallet', dbg.meta.shards > 0, String(dbg.meta.shards));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nECONOMY OK');
process.exit(fails ? 1 : 0);
