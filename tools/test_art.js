'use strict';

const { bootGame } = require('./harness');

let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); } else { fails++; console.log('  FAIL ' + name + (extra ? ' -> ' + extra : '')); }
}

const h = bootGame({});
const dbg = h.dbg;

const roster = Object.keys(dbg.enemyRoster);
const art = dbg.enemyArtKeys();

ok('the roster has its archetypes', roster.length === 12, String(roster.length));

const missing = roster.filter((k) => art.indexOf(k) < 0);
ok('every enemy has its own sprite', missing.length === 0, missing.join(','));

const bossArt = Object.keys(dbg.bossRoster).map((k) => dbg.bossRoster[k].art);
const missingBoss = bossArt.filter((k) => art.indexOf(k) < 0);
ok('every champion has its own sprite', missingBoss.length === 0, missingBoss.join(','));

const blank = [];
for (const key of roster.concat(bossArt)) {
  const ink = dbg.artInk(key);
  if (ink < 40) { blank.push(key + ':' + ink); }
}
ok('no enemy sprite is blank', blank.length === 0, blank.join(','));

const ids = roster.concat(bossArt);
const shapes = {};
const same = [];
for (const id of ids) {
  const rows = dbg.artRows(id).join('|');
  if (shapes[rows]) { same.push(shapes[rows] + '=' + id); } else { shapes[rows] = id; }
}
ok('no two sprites are the same drawing', same.length === 0, same.slice(0, 4).join(','));

const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8');

function rowsOf(name) {
  const start = src.indexOf('var ' + name + ' = [');
  const end = src.indexOf('];', start);
  return [...src.slice(start, end).matchAll(/'([^']*)'/g)].map((m) => m[1]);
}

const heroRows = rowsOf('HERO_SPRITE');
const heroW = Number(/var HERO_W = (\d+);/.exec(src)[1]);
const heroH = Number(/var HERO_H = (\d+);/.exec(src)[1]);
ok('the hero grid is rectangular', heroRows.every((r) => r.length === heroW), String(heroW));
ok('the hero grid matches its declared height', heroRows.length === heroH, heroRows.length + '/' + heroH);
ok('the hero is big enough to read', heroW >= 24 && heroH >= 30, heroW + 'x' + heroH);

const npc = /var HUB_NPC_ART = \{([\s\S]*?)\n  \};/.exec(src)[1];
for (const m of npc.matchAll(/([a-z]+): \{\s*w: (\d+), h: (\d+),([\s\S]*?)rows: \[([\s\S]*?)\]/g)) {
  const name = m[1];
  const w = Number(m[2]);
  const h = Number(m[3]);
  const rows = [...m[5].matchAll(/'([^']*)'/g)].map((r) => r[1]);
  ok('npc ' + name + ' is rectangular', rows.every((r) => r.length === w) && rows.length === h, w + 'x' + h + ' rows ' + rows.length);
  ok('npc ' + name + ' is big enough to read', w >= 24 && h >= 30, w + 'x' + h);
}

console.log(fails ? '\n' + fails + ' FAILURES' : '\nALL ART TESTS PASSED');
process.exit(fails ? 1 : 0);
