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

console.log(fails ? '\n' + fails + ' FAILURES' : '\nALL ART TESTS PASSED');
process.exit(fails ? 1 : 0);
