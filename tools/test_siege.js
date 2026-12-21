'use strict';

// Set piece: the siege. A breach opens and three allied archers hold it while the
// horde throws itself at the gate.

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
step(60 * 6);

console.log('the siege opens a breach');
ok('no siege at the start', dbg.siege() === null, JSON.stringify(dbg.siege()));
ok('the siege starts on request', dbg.triggerSiege() === true);
const sg = dbg.siege();
ok('three allied archers hold it', sg.allies === 3, String(sg.allies));
ok('the breach sits on the arena edge', (() => {
  const a = dbg.arena();
  return Math.abs(sg.bx - a.x0) < 60 || Math.abs(sg.bx - a.x1) < 60 ||
    Math.abs(sg.by - a.y0) < 60 || Math.abs(sg.by - a.y1) < 60;
})(), JSON.stringify(sg));
ok('it announces itself', (() => {
  const a = dbg.eventAnnounce();
  return !!a && a.text === 'ASSEDIO';
})(), JSON.stringify(dbg.eventAnnounce()));

console.log('enemies at the gate wear it down');
const before = dbg.siege().integrity;
ok('a foe can be placed at the breach', dbg.spawnAtBreach() === true);
step(4);
ok('the breach integrity drops', dbg.siege().integrity < before,
  before.toFixed(2) + ' -> ' + dbg.siege().integrity.toFixed(2));

console.log('the allies shoot');
step(150);
ok('the archers fired', dbg.siege().shots > 0, String(dbg.siege().shots));

console.log('holding the line pays');
const shardsBefore = dbg.meta.shards;
dbg.setSiegeTime(0.02);
let guard = 0;
while (dbg.siege() && guard++ < 900) { step(1); }
ok('the siege ends', dbg.siege() === null, JSON.stringify(dbg.siege()));
ok('surviving pays shards', dbg.meta.shards > shardsBefore,
  shardsBefore + ' -> ' + dbg.meta.shards);

console.log('a fallen breach punishes');
dbg.triggerSiege();
const enemiesBefore = dbg.enemiesInField();
dbg.setSiegeIntegrity(0.4);
dbg.spawnAtBreach();
step(12);
ok('the siege fails', dbg.siege() === null, JSON.stringify(dbg.siege()));
ok('the failure releases extra foes', dbg.enemiesInField() > enemiesBefore,
  enemiesBefore + ' -> ' + dbg.enemiesInField());

console.log('set pieces never overlap');
dbg.startRun('illidan', 'story');
step(4);
dbg.triggerDuel();
ok('a siege cannot start during a duel', dbg.triggerSiege() === false,
  JSON.stringify(dbg.siege()));
dbg.startRun('illidan', 'story');
step(4);
dbg.triggerEscape(0);
ok('a siege cannot start during the fel wall', dbg.triggerSiege() === false,
  JSON.stringify(dbg.siege()));

console.log('the run stays clean');
ok('no frame errors', dbg.frameStats().errors === 0, JSON.stringify(dbg.frameStats()));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nSIEGE OK');
process.exit(fails ? 1 : 0);
