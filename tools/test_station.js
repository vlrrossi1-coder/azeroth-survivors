'use strict';

// The vendor panels: names you can read and trust, eight pieces of armour instead
// of two, and a layout that measures itself so nothing ever hides below the fold.

const fs = require('fs');
const path = require('path');
const { bootGame } = require('./harness');

const ROOT = path.join(__dirname, '..');
const gameSrc = fs.readFileSync(path.join(ROOT, 'game.js'), 'utf8');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

const FRAME = 1000 / 60;
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const h = bootGame({ seed: 7, width: 390, height: 780, dpr: 1, search: '?debug' });
const dbg = h.dbg;

console.log('the crossroads signs its shops by name, not by a stray hint');
const labels = dbg.npcLabels();
ok('both vendors have a plate', labels.length === 2, String(labels.length));
const names = labels.map((l) => l.label);
ok('Garrosh is named', names.indexOf('GARROSH') >= 0, names.join(','));
ok('the Lich King is named', names.indexOf('RE LICH') >= 0, names.join(','));
ok('no plate carries a tap hint any more', names.every((n) => !/TAPPA/.test(n)), names.join(','));
ok('the hint word is gone from the engine', !/TAPPA/.test(gameSrc));
ok('the hint word is gone from the page', !/TAPPA/.test(html));

console.log('Garrosh sells a full set, not two rows');
const gear = dbg.gear();
ok('the armory stocks eight pieces', gear.length === 8, String(gear.length));
ok('every piece is unique', new Set(gear.map((g) => g.id)).size === 8, gear.map((g) => g.id).join(','));
ok('every piece has a cost and a bonus', gear.every((g) => g.cost > 0 && Object.keys(g.mods).length > 0));
ok('nothing is owned on a fresh save', gear.every((g) => !g.owned));
const sets = dbg.gearSet();
ok('there are two set bonuses', sets.length === 2, String(sets.length));
ok('the first set bonus asks for four pieces', sets[0].need === 4, String(sets[0].need));
ok('the full set asks for all eight', sets[1].need === 8, String(sets[1].need));

console.log('a bought piece changes the run');
const hpBefore = dbg.metaMods().hp;
ok('buying the helmet is accepted', dbg.buyGear('helm') === 1);
ok('the helmet adds its ten health', dbg.metaMods().hp === hpBefore + 10,
  hpBefore + ' -> ' + dbg.metaMods().hp);
for (const g of gear) { dbg.buyGear(g.id); }
ok('all eight pieces can be worn at once', dbg.gear().every((g) => g.owned));
const fullHp = dbg.metaMods().hp;
const fullDmg = dbg.metaMods().dmg;
ok('the four piece bonus is applied with eight worn', fullHp >= hpBefore + 20 + 10 + 18,
  String(fullHp));
ok('the full set bonus raises damage', fullDmg > 1.05, String(fullDmg));

console.log('a bought piece survives a save');
const code = dbg.exportSave();
ok('the save exports', typeof code === 'string' && code.length > 20);
const err = dbg.importSave(code);
ok('the save imports back', err === null || err === undefined, String(err));
ok('the armour is still on after a round trip', dbg.gear().every((g) => g.owned));
ok('the fragmented save of an older version still loads', (() => {
  const old = JSON.stringify({ v: 3, shards: 12, weapon: 1, armor: 1, talents: { vigor: 1 } });
  return dbg.importSave(old) === null;
})());

console.log('the panel measures itself instead of hiding rows');
const fit = dbg.stationFit();
ok('the fit check reports something', !!fit);
ok('the fit check is wired to the layout', typeof fit.level === 'number', JSON.stringify(fit));
ok('the page defines the compact fallbacks', /#st-body\.tight/.test(html) && /#st-body\.tighter/.test(html));
ok('the panel body scrolls as a last resort only', /#st-body\{[^}]*overflow-y:auto/.test(html));

console.log('every station still renders');
for (const st of dbg.stations) {
  dbg.openStation(st.id);
  for (let i = 0; i < 3; i++) { h.step(FRAME); }
  ok('the ' + st.id + ' panel renders', dbg.frameStats().errors === 0,
    JSON.stringify(dbg.frameStats()));
  dbg.closeStation();
  h.step(FRAME);
}
const armRows = (() => {
  dbg.openStation('armory');
  const body = h.ids['st-body'];
  return body && body.children ? body.children.length : 0;
})();
ok('the armory panel is populated', armRows >= 4, String(armRows));

console.log('every shop tile explains itself');
ok('the panel carries an info bar', /id="st-info"/.test(html));
ok('the info bar has a readable style', /#st-info b\{[^}]*color:#ffd76b/.test(html));
ok('the compact mode keeps the descriptions', !/#st-body\.tight \.tile em\{display:none\}/.test(html));

const rich = {
  shards: 9000, weapon: 0, armor: 0, talents: {}, gear: {},
  paragon: { grade: 0, perks: {}, pending: 0 },
  unlocked: { glaive: 1 }, pick: 'glaive', bestiary: {}, boons: {}
};
const h2 = bootGame({ seed: 7, width: 390, height: 780, dpr: 1, search: '?debug',
  meta: JSON.parse(JSON.stringify(rich)) });
const dbg2 = h2.dbg;

ok('the forge and the armory climb twenty levels now', dbg2.armMax() === 20, String(dbg2.armMax()));
ok('a wide track prints numbers, not a wall of dots',
  /LIV\./.test(gameSrc) && dbg2.pickStationTile && true);

dbg2.openStation('armory');
const tiles = dbg2.stationTiles();
ok('the armory registers its tiles', tiles.length >= 10, String(tiles.length));
ok('every tile carries a name', tiles.every((t) => t && t.name), tiles.map((t) => t.name).join('|'));
ok('every tile carries a description', tiles.every((t) => t && typeof t.desc === 'string' && t.desc.length > 2),
  tiles.filter((t) => !t.desc).map((t) => t.name).join('|'));
const idx = tiles.findIndex((t) => t.name === 'Corazza di Garrosh');
ok('the armour upgrade is on the shelf', idx >= 0, String(idx));
const shownHtml = dbg2.pickStationTile(idx);
ok('tapping a tile fills the info bar', !!shownHtml && shownHtml.indexOf('Corazza di Garrosh') >= 0,
  String(shownHtml).slice(0, 80));
ok('the info bar names the level', /LIV\. 0 \/ 20/.test(String(shownHtml)), String(shownHtml));
ok('the info bar names the price', /COSTO /.test(String(shownHtml)), String(shownHtml));
const boughtHtml = dbg2.buyStationTile(idx);
ok('a purchase keeps the reading, updated', /LIV\. 1 \/ 20/.test(String(boughtHtml)),
  String(boughtHtml).slice(0, 90));
ok('the forge icons are separate canvases', dbg2.iconDistinct() === true);

console.log(fails ? '\n' + fails + ' FAILURES' : '\nSTATION OK');
process.exit(fails ? 1 : 0);
