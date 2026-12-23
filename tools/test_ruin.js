'use strict';

// The ruin is a bet now: three chests, only one opens, and one of them is a trap.

const { bootGame } = require('./harness');

const FRAME = 1000 / 60;
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const h = bootGame({ seed: 11, width: 390, height: 780, dpr: 1, search: '?debug' });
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

console.log('the ruin lays three closed chests');
dbg.startRun('illidan', 'story');
step(4);
dbg.ruinWager();
const chests = dbg.ruinChests();
ok('three chests are on the ground', chests.length === 3, String(chests.length));
const kinds = chests.map((c) => c.kind).sort();
ok('exactly one of them is trapped', kinds.filter((k) => k === 'trap').length === 1, kinds.join(','));
ok('the other two are two different gifts', new Set(kinds.filter((k) => k !== 'trap')).size === 2,
  kinds.join(','));
ok('no chest is marked before it is opened', chests.every((c) => c.t > 0), JSON.stringify(chests));
ok('the ruin announces the odds',
  /TRE CASSE/.test(String(dbg.eventAnnounce() && dbg.eventAnnounce().sub)),
  JSON.stringify(dbg.eventAnnounce()));

console.log('opening one closes the others');
const pick = dbg.ruinChests().find((c) => c.kind !== 'trap');
dbg.P.hp = dbg.P.maxHp;
dbg.setPos(pick.x, pick.y);
step(3);
ok('the chosen chest is gone', dbg.ruinChests().length === 0, String(dbg.ruinChests().length));
ok('the player did not take trap damage', dbg.P.hp >= dbg.P.maxHp - 1,
  dbg.P.hp + '/' + dbg.P.maxHp);

console.log('the trap bites');
let bitten = 0;
for (let attempt = 0; attempt < 12; attempt++) {
  dbg.startRun('illidan', 'story');
  step(3);
  dbg.ruinWager();
  const trap = dbg.ruinChests().find((c) => c.kind === 'trap');
  dbg.P.hp = dbg.P.maxHp;
  dbg.setPos(trap.x, trap.y);
  step(3);
  if (dbg.P.hp < dbg.P.maxHp * 0.95) { bitten++; }
}
ok('a trapped chest costs real health', bitten === 12, String(bitten) + '/12');

console.log('unopened chests are lost, not kept');
dbg.startRun('illidan', 'story');
step(3);
dbg.ruinWager();
dbg.setPos(0, 0);
step(60 * 22);
ok('the chests expire on their own', dbg.ruinChests().length === 0, String(dbg.ruinChests().length));

console.log('the wager never breaks the loop');
ok('no frame errors', dbg.frameStats().errors === 0, JSON.stringify(dbg.frameStats()));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nRUIN OK');
process.exit(fails ? 1 : 0);
