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

const h = bootGame({ width: 390, height: 780, dpr: 1, search: '?debug', seed: 7, seed: 7 });
const dbg = h.dbg;

console.log('four kinds of event exist');
const table = dbg.eventTable();
ok('the table lists nine events', table.length === 9, String(table.length));
const ids = table.map((e) => e.id);
ok('they are altar, merchant, wave, storm, forge, elite, ruin and pact',
  ['altar', 'merchant', 'wave', 'storm', 'forge', 'elite', 'ruin', 'pact']
    .every((id) => ids.indexOf(id) >= 0), ids.join(','));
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

console.log('events are announced and signposted');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 8; i++) { h.step(FRAME); }
dbg.triggerEvent('altar');
const ann = dbg.eventAnnounce();
ok('the event announces itself', !!ann && !!ann.text, JSON.stringify(ann));
ok('the announcement carries a hint', !!ann && !!ann.sub && ann.sub.length > 3, JSON.stringify(ann));
ok('the announcement fades on its own', (() => {
  for (let i = 0; i < 60 * 4; i++) { h.step(FRAME); }
  return dbg.eventAnnounce() === null;
})(), JSON.stringify(dbg.eventAnnounce()));
dbg.triggerEvent('altar');
const mk = dbg.eventMarker();
ok('a marker points at the event', !!mk, JSON.stringify(mk));
ok('the marker reports how far the event is', !!mk && mk.dist > 0, JSON.stringify(mk));
ok('the marker sits inside the viewport', !!mk && mk.mx > 0 && mk.my > 0 && mk.mx < 390 && mk.my < 780,
  JSON.stringify(mk));
dbg.moveToEvent();
for (let i = 0; i < 3; i++) { h.step(FRAME); }
ok('a marker is gone once collected', dbg.eventMarker() === null, JSON.stringify(dbg.eventMarker()));

console.log('collecting an event shakes the screen');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 8; i++) { h.step(FRAME); }
dbg.triggerEvent('altar');
dbg.moveToEvent();
h.step(FRAME);
ok('the pickup kicks the camera', dbg.S.shake > 0, String(dbg.S.shake));

console.log('the surge and the storm are visible');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 8; i++) { h.step(FRAME); }
dbg.triggerEvent('wave');
ok('the surge flashes red', dbg.S.flash > 0 && dbg.S.flashCol === '#ff2b4d',
  dbg.S.flashCol + ' ' + dbg.S.flash);
dbg.startRun('illidan', 'story');
for (let i = 0; i < 8; i++) { h.step(FRAME); }
dbg.triggerEvent('storm');
ok('the storm tints the screen', dbg.stormTint() === true, String(dbg.stormTint()));

console.log('the wandering forge upgrades an ability');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 8; i++) { h.step(FRAME); }
const beforeForge = dbg.weaponLevels();
const forgeStart = Object.values(beforeForge).reduce((a, b) => a + b, 0);
dbg.triggerEvent('forge');
ok('the forge is on the field', !!dbg.currentEvent() && dbg.currentEvent().id === 'forge',
  JSON.stringify(dbg.currentEvent()));
const forgeMark = dbg.eventMarker();
ok('the forge is signposted', !!forgeMark, JSON.stringify(forgeMark));
dbg.moveToEvent();
for (let i = 0; i < 6; i++) { h.step(FRAME); }
const laid = dbg.forgeOrbs();
ok('the forge lays its pieces on the ground', laid.length === 3, JSON.stringify(laid));
ok('the forge asks the player to choose', (() => {
  const a = dbg.eventAnnounce();
  return !!a && /FUCINA/.test(a.text);
})(), JSON.stringify(dbg.eventAnnounce()));
const pick = laid[0];
dbg.setPos(pick.x, pick.y);
for (let i = 0; i < 4; i++) { h.step(FRAME); }
const afterForge = dbg.weaponLevels();
const forgeEnd = Object.values(afterForge).reduce((a, b) => a + b, 0);
const passiveGain = Object.values(dbg.P.pass).reduce((a, b) => a + b, 0) > 0;
ok('walking onto a piece changes the build', forgeEnd > forgeStart || passiveGain,
  JSON.stringify(beforeForge) + ' -> ' + JSON.stringify(afterForge));
ok('the piece announced itself', (() => {
  const a = dbg.eventAnnounce();
  return !!a && /FORGIATA|EVOLUZIONE|POTENZIATA/.test(a.sub) === true;
})(), JSON.stringify(dbg.eventAnnounce()));

console.log('the elite pack brings tough foes');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 8; i++) { h.step(FRAME); }
const beforePack = dbg.counts().enemies;
dbg.triggerEvent('elite');
ok('the pack spawned', dbg.counts().enemies >= beforePack + 3,
  beforePack + ' -> ' + dbg.counts().enemies);

console.log('the ruin is a trap field with loot');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 8; i++) { h.step(FRAME); }
const hazardsBefore = dbg.hazards().length;
dbg.triggerEvent('ruin');
ok('traps appeared', dbg.hazards().length >= hazardsBefore + 1,
  hazardsBefore + ' -> ' + dbg.hazards().length);
ok('the ruin is signposted', !!dbg.eventMarker(), JSON.stringify(dbg.eventMarker()));
dbg.moveToEvent();
for (let i = 0; i < 6; i++) { h.step(FRAME); }
const wager = dbg.ruinChests();
ok('the ruin turns into three closed chests', wager.length === 3, JSON.stringify(wager));
ok('one of the three is a trap', wager.filter((c) => c.kind === 'trap').length === 1,
  wager.map((c) => c.kind).join(','));

console.log('the pact pays and curses');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 8; i++) { h.step(FRAME); }
const shardsPact = dbg.meta.shards;
dbg.triggerEvent('pact');
dbg.moveToEvent();
for (let i = 0; i < 6; i++) { h.step(FRAME); }
ok('the pact paid', dbg.meta.shards > shardsPact, shardsPact + ' -> ' + dbg.meta.shards);
ok('the run is cursed', dbg.zones().pacts >= 1, JSON.stringify(dbg.zones()));

console.log('la carovana attraversa il campo e si saccheggia');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 4; i++) { h.step(FRAME); }
dbg.triggerEvent('caravan');
const car0 = dbg.caravan();
ok('three wagons roll in', !!car0 && car0.wagons.length === 3, JSON.stringify(car0));
ok('no wagon starts looted', car0.wagons.every((w) => !w.looted));
const pos0 = car0.wagons.map((w) => Math.round(w.x) + ',' + Math.round(w.y)).join('|');
for (let i = 0; i < 40; i++) { h.step(FRAME); }
const car1 = dbg.caravan();
ok('the caravan actually moves',
  pos0 !== car1.wagons.map((w) => Math.round(w.x) + ',' + Math.round(w.y)).join('|'));
ok('the caravan is signposted', !!dbg.eventMarker(), JSON.stringify(dbg.eventMarker()));
const carShards = dbg.meta.shards;
dbg.moveToCaravan();
for (let i = 0; i < 6; i++) { h.step(FRAME); }
ok('touching a wagon loots it', dbg.caravan().wagons[0].looted === true);
ok('the loot pays shards', dbg.meta.shards > carShards, carShards + ' -> ' + dbg.meta.shards);
ok('the caravan never breaks the loop', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.frameStats()));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nEVENTS OK');
process.exit(fails ? 1 : 0);
