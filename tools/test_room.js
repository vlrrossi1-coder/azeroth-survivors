'use strict';

// Bosses change the room in phase two: ice slows you, columns stop shots, light dies.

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

console.log('every champion has a room change');
ok('Jaina freezes the floor', dbg.roomEffectFor('jaina') === 'freeze', dbg.roomFx().kind);
ok('Thrall raises columns', dbg.roomEffectFor('thrall') === 'columns', dbg.roomFx().kind);
ok('Maiev kills the light', dbg.roomEffectFor('maiev') === 'dark', dbg.roomFx().kind);

console.log('the effect has substance');
dbg.roomEffectFor('jaina');
const patch = dbg.roomFx();
ok('ice patches exist', patch.patches >= 3, String(patch.patches));
ok('the room announces itself', (() => {
  const a = dbg.eventAnnounce();
  return !!a && a.text === 'LA STANZA CAMBIA';
})(), JSON.stringify(dbg.eventAnnounce()));
step(4);
dbg.roomEffectFor('thrall');
ok('columns exist', dbg.roomFx().columns >= 3, String(dbg.roomFx().columns));
dbg.clearRoomFx();
ok('the room can be cleared', dbg.roomFx() === null, JSON.stringify(dbg.roomFx()));

console.log('a real phase change triggers it');
dbg.startRun('illidan', 'story');
step(4);
dbg.spawnChampion('jaina');
step(2);
ok('the champion can be pushed to phase two', dbg.setChampionHp(0.45) === true);
step(6);
ok('phase two changes the room by itself', !!dbg.roomFx(), JSON.stringify(dbg.roomFx()));
ok('it is the champion own effect',
  !!dbg.roomFx() && dbg.roomFx().champion === 'jaina', JSON.stringify(dbg.roomFx()));

console.log('the run stays clean');
ok('no frame errors', dbg.frameStats().errors === 0, JSON.stringify(dbg.frameStats()));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nROOM OK');
process.exit(fails ? 1 : 0);
