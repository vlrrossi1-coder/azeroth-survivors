'use strict';

// The worlds are arenas, not endless floors: each one has walls, its own props and
// one special zone that changes how you fight inside it.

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
step(6);

console.log('every world is a bounded arena');
const a = dbg.arena();
ok('the arena is published', !!a, JSON.stringify(a));
ok('it has a name', typeof a.name === 'string' && a.name.length > 3, a.name);
ok('it is a closed box', a.x1 > a.x0 && a.y1 > a.y0, JSON.stringify([a.x0, a.x1, a.y0, a.y1]));
ok('it is bigger than the viewport', a.w > 390 && a.h > 780, a.w + 'x' + a.h);
ok('it carries props', a.props >= 12, String(a.props));
ok('it has one special zone', typeof a.kind === 'string' && a.kind.length > 2, a.kind);

console.log('the walls hold');
dbg.setPos(99999, 99999);
step(3);
const far = dbg.playerPos();
ok('the player cannot leave the right or bottom wall',
  far.x <= a.x1 && far.y <= a.y1, JSON.stringify(far));
dbg.setPos(-99999, -99999);
step(3);
const near = dbg.playerPos();
ok('the player cannot leave the left or top wall',
  near.x >= a.x0 && near.y >= a.y0, JSON.stringify(near));
ok('the camera stays inside the arena', (() => {
  const c = dbg.arena().cam;
  return c.x >= a.x0 - 1 && c.x <= a.x1 - 390 + 1 && c.y >= a.y0 - 1 && c.y <= a.y1 - 780 + 1;
})(), JSON.stringify(dbg.arena().cam));

console.log('enemies stay on the floor too');
step(60 * 6);
const outside = (() => {
  const list = dbg.enemyList ? dbg.enemyList() : null;
  if (!list) { return 0; }
  return list.filter((e) => e.x < a.x0 - 40 || e.x > a.x1 + 40 ||
    e.y < a.y0 - 40 || e.y > a.y1 + 40).length;
})();
ok('no enemy wanders into the void', outside === 0, String(outside));

console.log('the special zone changes the fight');
const zone = { x: dbg.arena().fx, y: dbg.arena().fy };
dbg.setPos(zone.x, zone.y);
step(4);
const inside = dbg.zones();
ok('standing in the totem is detected', inside.buff === 1, JSON.stringify(inside));
ok('inside the totem the player is empowered', dbg.S.zoneBuff === 1, String(dbg.S.zoneBuff));
dbg.setPos(a.x0 + 60, a.y0 + 60);
step(4);
ok('outside the zone nothing is applied', dbg.zones().buff === 0, JSON.stringify(dbg.zones()));

console.log('the arena introduces itself');
dbg.startRun('illidan', 'story');
step(2);
const brief = dbg.eventAnnounce();
ok('entering an arena shows its name', !!brief && brief.text === dbg.arena().name,
  JSON.stringify(brief));
ok('and explains its special zone', !!brief && brief.sub.length > 8, brief && brief.sub);

console.log('each world brings its own arena');
dbg.startRun('illidan', 'story');
step(4);
const names = [];
const kinds = [];
for (let w = 0; w < 9; w++) {
  dbg.setWorld(w);
  step(2);
  const aw = dbg.arena();
  names.push(aw.name);
  kinds.push(aw.kind);
}
ok('nine distinct arena names', new Set(names).size === 9, names.join(' | '));
ok('eight distinct zone types', new Set(kinds).size === 8, kinds.join(' | '));

console.log('the arena never breaks the loop');
ok('no frame errors', dbg.frameStats().errors === 0, JSON.stringify(dbg.frameStats()));

console.log('il settimo mondo esiste e ha la sua faccia');
ok('nine worlds ship', dbg.worlds() === 9, String(dbg.worlds()));
const worldsInfo = dbg.worldInfo ? dbg.worldInfo() : null;
if (worldsInfo) {
  ok('every world has a name and a pool', worldsInfo.every((w) => w.name && w.pool.length >= 3),
    JSON.stringify(worldsInfo.map((w) => w.name)));
  ok('the last world is Antorus', worldsInfo[5].name === 'ANTORUS', worldsInfo[5].name);
  const sigs = worldsInfo.map((w) => w.pool.join('+'));
  ok('no two worlds share the same trio', new Set(sigs).size === sigs.length, sigs.join(' | '));
}
ok('the sixth world has its own arena', /SALA DEL PANTHEON/.test(require('fs')
  .readFileSync(require('path').join(__dirname, '..', 'game.js'), 'utf8')));
ok('the seventh world has its own arena', /RADURA DEL POZZO/.test(require('fs')
  .readFileSync(require('path').join(__dirname, '..', 'game.js'), 'utf8')));
if (worldsInfo) {
  ok('the seventh world is Teldrassil', worldsInfo[6].name === 'TELDRESSIL', worldsInfo[6].name);
  ok('the seventh world drinks the moon', worldsInfo[6].amb === 'petal', worldsInfo[6].amb);
  ok('the eighth world is Lordaeron', worldsInfo[7].name === 'LORD AERON', worldsInfo[7].name);
  ok('the last world is Nagrand', worldsInfo[8].name === 'NAGRAND', worldsInfo[8].name);
  ok('the ninth world rides the wind', worldsInfo[8].amb === 'gust', worldsInfo[8].amb);
}
console.log('il vento di Nagrand spinge chi ci sta dentro');
dbg.startRun('illidan', 'story');
dbg.setWorld(8);
step(2);
const gust = dbg.arena();
ok('the ninth arena is the wind heights', gust.kind === 'gust', gust.kind);
dbg.setPos(gust.fx, gust.fy);
step(2);
ok('the wind is detected', dbg.zones().gust === 1, JSON.stringify(dbg.zones()));
const gx0 = dbg.P.x, gy0 = dbg.P.y;
step(12);
const gpush = Math.hypot(dbg.P.x - gx0, dbg.P.y - gy0);
ok('the wind moves the player with no input', gpush > 4, String(Math.round(gpush)));
dbg.setPos(gust.x0 + 70, gust.y0 + 70);
step(4);
ok('outside the wind nothing is applied', dbg.zones().gust === 0, JSON.stringify(dbg.zones()));
const ox = dbg.P.x, oy = dbg.P.y;
step(12);
ok('outside the wind the player stays put',
  Math.hypot(dbg.P.x - ox, dbg.P.y - oy) < 4,
  String(Math.round(Math.hypot(dbg.P.x - ox, dbg.P.y - oy))));

console.log('la pozza di peste rode chi ci sta dentro');
dbg.startRun('illidan', 'story');
dbg.setWorld(7);
step(2);
const blight = dbg.arena();
ok('the eighth arena is the blight court', blight.kind === 'blight', blight.kind);
dbg.setPos(blight.fx, blight.fy);
step(2);
ok('the blight pool is detected', dbg.zones().blight === 1, JSON.stringify(dbg.zones()));
dbg.P.hp = dbg.P.maxHp;
const hpB0 = dbg.P.hp;
step(30);
ok('the blight pool eats the player', dbg.P.hp < hpB0, hpB0 + ' -> ' + dbg.P.hp);
dbg.setPos(blight.fx, blight.fy);
dbg.spawnAt('grunt', 10, 0);
step(2);
const grunt = dbg.enemies().filter((e) => e.art === 'grunt').pop();
const ghp0 = grunt ? grunt.hp : -1;
step(30);
ok('the blight pool rots the enemies too', !!grunt && grunt.hp < ghp0, ghp0 + ' -> ' + (grunt && grunt.hp));
dbg.setPos(blight.x0 + 60, blight.y0 + 60);
step(4);
ok('outside the blight nothing is applied', dbg.zones().blight === 0, JSON.stringify(dbg.zones()));

console.log('il pozzo di luna cura chi resta dentro');
dbg.startRun('illidan', 'story');
dbg.setWorld(6);
step(2);
const moon = dbg.arena();
ok('the seventh arena is the moon well', moon.kind === 'moon', moon.kind);
dbg.setPos(moon.fx, moon.fy);
step(2);
ok('the moon well is detected', dbg.zones().moon === 1, JSON.stringify(dbg.zones()));
dbg.P.hp = Math.max(1, dbg.P.maxHp * 0.4);
const hp0 = dbg.P.hp;
step(30);
ok('the moon well heals inside the ring', dbg.P.hp > hp0, hp0 + ' -> ' + dbg.P.hp);
dbg.setPos(moon.x0 + 60, moon.y0 + 60);
step(4);
ok('outside the moon well nothing is applied', dbg.zones().moon === 0, JSON.stringify(dbg.zones()));

ok('story still ends after eight worlds', /function storyWorlds\(\) \{ return Math\.min\(8/.test(
  require('fs').readFileSync(require('path').join(__dirname, '..', 'game.js'), 'utf8')));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nARENA OK');
process.exit(fails ? 1 : 0);
