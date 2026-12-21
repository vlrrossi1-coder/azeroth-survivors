'use strict';

// The wandering forge no longer decides for you: it lays three pieces on the
// ground and you walk onto the one you want.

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

console.log('the forge lays out its pieces');
dbg.startRun('illidan', 'story');
step(4);
const opened = dbg.forgeOpen();
ok('the forge opens a choice', !!opened && opened.choices > 0, JSON.stringify(opened));
const orbs = dbg.forgeOrbs();
ok('three pieces wait on the ground', orbs.length === 3, String(orbs.length));
ok('every piece has a name', orbs.every((o) => typeof o.label === 'string' && o.label.length > 2),
  JSON.stringify(orbs.map((o) => o.label)));
const ids = orbs.map((o) => o.kind + ':' + o.id);
ok('no two pieces are the same', new Set(ids).size === ids.length, ids.join(','));
ok('the pieces sit away from the forge itself',
  orbs.every((o) => Math.hypot(o.x - dbg.P.x, o.y - dbg.P.y) > 40),
  orbs.map((o) => Math.round(Math.hypot(o.x - dbg.P.x, o.y - dbg.P.y))).join(','));
ok('the announcement names the forge',
  /FUCINA/.test(String(dbg.eventAnnounce() && dbg.eventAnnounce().text)),
  JSON.stringify(dbg.eventAnnounce()));

console.log('walking onto a piece takes it');
const before = { weapons: dbg.P.weapons.length, pass: Object.keys(dbg.P.pass).length,
  lvls: dbg.P.weapons.map((w) => w.id + ':' + w.lvl).join(','), passv: JSON.stringify(dbg.P.pass) };
const pick = dbg.forgeOrbs()[0];
dbg.setPos(pick.x, pick.y);
step(4);
ok('the piece is consumed', dbg.forgeOrbs().length === 2, String(dbg.forgeOrbs().length));
const gained = dbg.P.weapons.length > before.weapons ||
  Object.keys(dbg.P.pass).length > before.pass ||
  dbg.P.weapons.map((w) => w.id + ':' + w.lvl).join(',') !== before.lvls ||
  JSON.stringify(dbg.P.pass) !== before.passv;
ok('the piece actually changes the build', gained,
  JSON.stringify({ w: dbg.P.weapons, p: dbg.P.pass }));
ok('the ground is empty of that piece',
  dbg.forgeOrbs().every((o) => o.kind + ':' + o.id !== pick.kind + ':' + pick.id),
  JSON.stringify(dbg.forgeOrbs()));

console.log('unclaimed pieces fade away');
dbg.forgeOpen();
step(2);
ok('a fresh forge lays three pieces again', dbg.forgeOrbs().length === 3,
  String(dbg.forgeOrbs().length));
dbg.setPos(0, 0);
step(60 * 16);
ok('the pieces expire on their own', dbg.forgeOrbs().length === 0, String(dbg.forgeOrbs().length));

console.log('the forge never breaks the loop');
ok('no frame errors', dbg.frameStats().errors === 0, JSON.stringify(dbg.frameStats()));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nFORGE OK');
process.exit(fails ? 1 : 0);
