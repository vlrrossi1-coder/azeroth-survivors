'use strict';

const { bootGame } = require('./harness');

let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); } else { fails++; console.log('  FAIL ' + name + (extra ? ' -> ' + extra : '')); }
}

const h = bootGame({ seed: 7 });
const dbg = h.dbg;

const roster = Object.keys(dbg.enemyRoster);
const art = dbg.enemyArtKeys();

ok('the roster has its archetypes', roster.length === 15, String(roster.length));

const missing = roster.filter((k) => art.indexOf(k) < 0);
ok('every enemy has its own sprite', missing.length === 0, missing.join(','));

const bossArt = Object.keys(dbg.bossRoster).map((k) => dbg.bossRoster[k].art);
const ids0 = roster.concat(bossArt);
const missingBoss = bossArt.filter((k) => art.indexOf(k) < 0);
ok('every champion has its own sprite', missingBoss.length === 0, missingBoss.join(','));

const blank = [];
for (const key of roster.concat(bossArt)) {
  const ink = dbg.artInk(key);
  if (ink < 40) { blank.push(key + ':' + ink); }
}
ok('no enemy sprite is blank', blank.length === 0, blank.join(','));

const noScale = ids0.filter((k) => !(typeof dbg.artScale(k) === 'number' && dbg.artScale(k) > 0));
ok('every sprite carries a usable scale', noScale.length === 0, noScale.join(','));

const ids = roster.concat(bossArt);
const shapes = {};
const same = [];
for (const id of ids) {
  const rows = dbg.artRows(id).join('|');
  if (shapes[rows]) { same.push(shapes[rows] + '=' + id); } else { shapes[rows] = id; }
}
ok('no two sprites are the same drawing', same.length === 0, same.slice(0, 4).join(','));

const noWalk = [];
const stuck = [];
const wild = [];
for (const key of roster) {
  const a = dbg.artRows(key);
  const b = dbg.artRows2(key);
  if (!b.length || b.length !== a.length || b.some((r, i) => r.length !== a[i].length)) {
    noWalk.push(key);
    continue;
  }
  if (b.join('|') === a.join('|')) { stuck.push(key); }
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    for (let x = 0; x < a[i].length; x++) { if (a[i][x] !== b[i][x]) { diff++; } }
  }
  const ratio = diff / (a.length * a[0].length);
  if (ratio < 0.03 || ratio > 0.45) { wild.push(key + ':' + ratio.toFixed(2)); }
}
ok('every enemy has a second walk frame', noWalk.length === 0, noWalk.join(','));
ok('the walk frame actually differs from the idle frame', stuck.length === 0, stuck.join(','));
ok('the walk frame keeps the same silhouette', wild.length === 0, wild.join(','));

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
  ok('npc ' + name + ' is big enough to read', w >= 40 && h >= 50, w + 'x' + h);
  const inks = rows.join('').split('').filter((ch) => ch !== '.').length;
  ok('npc ' + name + ' carries real detail', inks > 600, String(inks));
}

console.log(fails ? '\n' + fails + ' FAILURES' : '\nALL ART TESTS PASSED');
process.exit(fails ? 1 : 0);
