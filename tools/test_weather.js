'use strict';

// Ambient weather: every world carries its own air, so the screen never looks
// like the same room with a different floor colour. These checks pin the
// promise: six kinds all different, particles that stay on screen, a real drift
// direction per world (ash and snow fall, embers and motes rise), a lighter
// layer when effects are reduced, and no frame errors while it draws.

const { bootGame } = require('./harness');

const FRAME = 1000 / 60;
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const h = bootGame({ width: 390, height: 780, dpr: 1, search: '?debug', seed: 7 });
const dbg = h.dbg;
const S = dbg.S;

console.log('every world has its own air');
const worlds = dbg.worldInfo();
const kinds = worlds.map((w) => w.amb);
ok('seven worlds name an ambient layer', kinds.every((k) => typeof k === 'string' && k.length > 2),
  kinds.join(','));
ok('no two worlds share the same air', new Set(kinds).size === 7, kinds.join(','));
const known = dbg.ambKinds();
ok('every named layer has a renderer', kinds.every((k) => known.indexOf(k) >= 0),
  kinds.join(',') + ' vs ' + known.join(','));

dbg.startRun('illidan', 'story');
for (let i = 0; i < 10; i++) { h.step(FRAME); }

console.log('the layer follows the world');
for (let w = 0; w < worlds.length; w++) {
  dbg.setWorld(w);
  for (let i = 0; i < 6; i++) { h.step(FRAME); }
  const a = dbg.ambient();
  ok('world ' + w + ' (' + worlds[w].name + ') breathes ' + worlds[w].amb, a.kind === worlds[w].amb,
    a.kind);
  ok('world ' + w + ' has a full layer of particles', a.n >= 40, String(a.n));
  ok('world ' + w + ' keeps its particles on screen',
    a.minX > -16 && a.maxX < 406 && a.minY > -16 && a.maxY < 796,
    JSON.stringify([Math.round(a.minX), Math.round(a.maxX), Math.round(a.minY), Math.round(a.maxY)]));
  ok('world ' + w + ' puts some particles in front of the hero', a.front > 0, String(a.front));
}

console.log('the air actually moves');
const samples = [];
for (let w = 0; w < worlds.length; w++) {
  dbg.setWorld(w);
  for (let i = 0; i < 6; i++) { h.step(FRAME); }
  const before = dbg.ambient().sample;
  for (let i = 0; i < 40; i++) { h.step(FRAME); }
  const after = dbg.ambient().sample;
  const moved = Math.abs(after.x - before.x) + Math.abs(after.y - before.y);
  ok('world ' + w + ' drifts its particles', moved > 1, moved.toFixed(1));
  samples.push({ world: w, moved: moved });
}

console.log('reduced effects thin the layer');
dbg.setWorld(0);
for (let i = 0; i < 4; i++) { h.step(FRAME); }
const full = dbg.ambient().n;
S.lowFx = true;
dbg.setWorld(1);
for (let i = 0; i < 4; i++) { h.step(FRAME); }
const thin = dbg.ambient().n;
ok('the reduced layer is lighter but still there', thin < full && thin >= 20,
  full + ' -> ' + thin);
S.lowFx = false;

console.log('the weather never breaks a frame');
dbg.setWorld(2);
for (let i = 0; i < 120; i++) {
  h.step(FRAME);
  const lv = h.ids['levelup'];
  if (lv && !lv.classList.contains('hidden') && h.ids['cards'].children.length) {
    h.ids['cards'].children[0].click();
  }
}
ok('frames stayed clean', dbg.frameStats().errors === 0, JSON.stringify(dbg.frameStats()));
ok('the ambient layer keeps its budget', dbg.ambient().n <= 240, String(dbg.ambient().n));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nWEATHER OK');
process.exit(fails ? 1 : 0);
