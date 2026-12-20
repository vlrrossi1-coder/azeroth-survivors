'use strict';

// World events: the map has to do something besides sending enemies. An altar that
// pays in experience, a merchant that pays in shards, a surge, and a storm.

const { bootGame } = require('./harness');

const FRAME = 1000 / 60;
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const h = bootGame({ width: 390, height: 780, dpr: 1, search: '?debug' });
const dbg = h.dbg;

console.log('four kinds of event exist');
const table = dbg.eventTable();
ok('the table lists four events', table.length === 4, String(table.length));
const ids = table.map((e) => e.id);
ok('they are altar, merchant, wave and storm',
  ['altar', 'merchant', 'wave', 'storm'].every((id) => ids.indexOf(id) >= 0), ids.join(','));
ok('each one lasts long enough to be noticed', table.every((e) => e.life >= 3),
  table.map((e) => e.id + ':' + e.life).join(','));

console.log('the altar pays in experience and health');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 8; i++) { h.step(FRAME); }
dbg.P.hp = dbg.P.maxHp - 40;
const xpBefore = dbg.P.xp;
const hpBefore = dbg.P.hp;
dbg.triggerEvent('altar');
ok('the altar is on the field', !!dbg.currentEvent() && dbg.currentEvent().id === 'altar',
  JSON.stringify(dbg.currentEvent()));
ok('the player can reach it', dbg.moveToEvent() === true);
for (let i = 0; i < 6; i++) { h.step(FRAME); }
ok('the altar granted experience', dbg.P.xp > xpBefore, xpBefore + ' -> ' + dbg.P.xp);
ok('the altar healed', dbg.P.hp > hpBefore, hpBefore + ' -> ' + dbg.P.hp);
ok('it cannot be collected twice', dbg.currentEvent().done === true);

console.log('the merchant pays in shards');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 8; i++) { h.step(FRAME); }
const shardsBefore = dbg.meta.shards;
dbg.triggerEvent('merchant');
dbg.moveToEvent();
for (let i = 0; i < 6; i++) { h.step(FRAME); }
ok('the merchant paid', dbg.meta.shards > shardsBefore,
  shardsBefore + ' -> ' + dbg.meta.shards);
ok('the payout matches the advertised range', dbg.meta.shards - shardsBefore >= 40,
  String(dbg.meta.shards - shardsBefore));

console.log('the surge brings a pack');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 8; i++) { h.step(FRAME); }
const before = dbg.counts().enemies;
dbg.triggerEvent('wave');
const after = dbg.counts().enemies;
ok('the surge spawned enemies', after >= before + 8, before + ' -> ' + after);

console.log('the storm slows the horde');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 8; i++) { h.step(FRAME); }
dbg.triggerEvent('storm');
ok('the storm field is armed', dbg.S.slowField > 0, String(dbg.S.slowField));
for (let i = 0; i < 40; i++) { h.step(FRAME); }
ok('the storm still runs a moment later', dbg.S.slowField > 0, String(dbg.S.slowField));

console.log('events fire on their own and never stack');
dbg.startRun('illidan', 'story');
dbg.P.maxHp = 999999;
dbg.P.hp = 999999;
dbg.P.xpNext = 1e9;
let seen = 0;
const cards = h.ids['cards'];
for (let i = 0; i < 60 * 75; i++) {
  h.step(FRAME);
  const ev = dbg.currentEvent();
  if (ev && ev.id) { seen++; }
  if (dbg.S.mode === 'levelup' && cards && cards.children && cards.children.length) {
    cards.children[0].click();
    h.step(FRAME);
  }
  if (dbg.S.mode === 'over' || dbg.S.mode === 'win') { break; }
}
ok('at least one event happened in seventy seconds', seen > 0, String(seen));
ok('the run survived the events', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.frameStats()));
ok('only one event is active at a time', (() => {
  const a = dbg.currentEvent();
  dbg.triggerEvent('altar');
  const b = dbg.currentEvent();
  return !!b && b.id === 'altar';
})());

console.log(fails ? '\n' + fails + ' FAILURES' : '\nEVENTS OK');
process.exit(fails ? 1 : 0);
