'use strict';

// Set piece: the duel. The waves stop, one tough foe remains and the ring around
// you keeps closing; outside the ring you burn.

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
step(60 * 10);

console.log('a duel clears the field');
ok('no duel at the start', dbg.duel() === null, JSON.stringify(dbg.duel()));
ok('the duel starts on request', dbg.triggerDuel() === true);
const d = dbg.duel();
ok('one single foe is left', dbg.enemiesInField() === 1, String(dbg.enemiesInField()));
ok('the foe is tougher than a normal mob', d.foeMax > 200, String(d.foeMax));
ok('the ring starts wide', d.r >= 200, String(d.r));
ok('the duel announces itself', (() => {
  const a = dbg.eventAnnounce();
  return !!a && a.text === 'DUELO';
})(), JSON.stringify(dbg.eventAnnounce()));

console.log('the waves stop while the duel runs');
step(90);
ok('no new enemies arrive', dbg.enemiesInField() === 1, String(dbg.enemiesInField()));
ok('the ring closes in', dbg.duel().r < d.r, d.r + ' -> ' + dbg.duel().r.toFixed(1));

console.log('the ring hurts only outside');
ok('the foe is parked out of the way', dbg.parkDuelFoe() === true);
const duelNow = dbg.duel();
dbg.setPos(duelNow.cx, duelNow.cy);
step(4);
const hitsInside = dbg.duel().hits;
step(30);
ok('inside the ring takes no ring damage', Math.abs(dbg.duel().hits - hitsInside) < 0.1,
  hitsInside + ' -> ' + dbg.duel().hits);
dbg.setPos(duelNow.cx + duelNow.r + 120, duelNow.cy);
step(24);
ok('outside the ring the ring damage piles up', dbg.duel().hits > hitsInside + 0.3,
  dbg.duel().hits);

console.log('the ring never closes to nothing');
dbg.setPos(dbg.duel().cx, dbg.duel().cy);
ok('the ring can be forced shut', dbg.setDuelRing(10) > 0, String(dbg.setDuelRing(10)));
step(4);
const late = dbg.duel();
ok('the duel is still on', !!late, JSON.stringify(late));
ok('the ring has a floor', !!late && late.r >= late.minR - 1, late && String(late.r));

console.log('killing the foe ends the duel and pays');
const shardsBefore = dbg.meta.shards;
ok('the foe can be finished', dbg.killDuelFoe() === true);
ok('the duel is over', dbg.duel() === null, JSON.stringify(dbg.duel()));
ok('the win pays shards', dbg.meta.shards > shardsBefore,
  shardsBefore + ' -> ' + dbg.meta.shards);
ok('the waves come back', (() => {
  step(120);
  return dbg.enemiesInField() > 1;
})(), String(dbg.enemiesInField()));

console.log('the two set pieces never overlap');
dbg.startRun('illidan', 'story');
step(4);
dbg.triggerEscape(0);
ok('a duel cannot start during the fel wall', dbg.triggerDuel() === false,
  JSON.stringify(dbg.duel()));

console.log('the run stays clean');
ok('no frame errors', dbg.frameStats().errors === 0, JSON.stringify(dbg.frameStats()));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nDUEL OK');
process.exit(fails ? 1 : 0);
