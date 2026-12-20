'use strict';

const path = require('path');
const { bootGame } = require('./harness');
const { writePNG } = require('./png');

const out = process.argv[2] || '/tmp/shot.png';
const kind = process.argv[3] || 'hub';
const frames = Number(process.argv[4] || 90);
const scale = Number(process.argv[5] || 1);

const h = bootGame({ width: 390, height: 780, dpr: 1, search: '?debug' });
const dbg = h.dbg;

function snapshot(file) {
  const cv = h.canvas;
  const data = cv._canvas.getData();
  writePNG(file, cv.width, cv.height, data, scale);
  return file;
}

function framesStep(n, draw, cb) {
  for (let i = 0; i < n; i++) {
    if (draw) { draw(i); }
    h.step(1000 / 60);
    if (cb) { cb(i); }
  }
}

if (kind === 'hub') {
  framesStep(frames);
  snapshot(out);
} else if (kind === 'hubwalk') {
  const target = process.argv[6] || 'garrosh';
  const st = dbg.stations.find((s) => s.id === target);
  framesStep(240, (i) => {
    const dx = st.ax - dbg.hub.x, dy = st.ay + 44 - dbg.hub.y;
    const l = Math.hypot(dx, dy) || 1;
    h.pd(195, 430, 1);
    h.pm(195 + (dx / l) * 52, 430 + (dy / l) * 52, 1);
  });
  snapshot(out);
} else if (kind === 'station') {
  const target = process.argv[6] || 'garrosh';
  const stn = dbg.stations.find((s) => s.id === target);
  dbg.hub.x = stn.ax;
  dbg.hub.y = stn.ay + 72;
  framesStep(20);
  dbg.openStation(target);
  framesStep(20);
  snapshot(out);
} else if (kind === 'boss') {
  const target = process.argv[6] || 'maiev';
  dbg.startRun('illidan', 'story');
  h.pd(195, 430);
  framesStep(30);
  dbg.P.invuln = 0;
  const champ = dbg.spawnChampion(target);
  framesStep(frames, () => {
    h.pm(195 + Math.cos(0.4) * 40, 430 + Math.sin(0.4) * 40);
  }, () => {
    const lv = h.ids['levelup'];
    if (lv && !lv.classList.contains('hidden') && h.ids['cards'].children.length) {
      h.ids['cards'].children[0].click();
    }
  });
  console.log('champ hp', champ && Math.round(champ.hp), '/', champ && Math.round(champ.maxHp), 'phase', champ && champ.phase,
    'telegraphs', dbg.telegraphs().length);
  snapshot(out);
} else if (kind === 'play') {
  dbg.startRun('illidan', 'story');
  let ang = 0.6;
  h.pd(195, 430);
  framesStep(frames, () => {
    ang += 0.06;
    h.pm(195 + Math.cos(ang) * 52, 430 + Math.sin(ang) * 52);
  }, () => {
    const lv = h.ids['levelup'];
    if (lv && !lv.classList.contains('hidden') && h.ids['cards'].children.length) {
      h.ids['cards'].children[0].click();
    }
  });
  snapshot(out);
}

console.log('wrote', path.resolve(out), h.canvas.width + 'x' + h.canvas.height,
  'mode=' + (dbg ? dbg.S.mode : '?'),
  'hub=' + (dbg ? Math.round(dbg.hub.x) + ',' + Math.round(dbg.hub.y) : '?'),
  'near=' + (dbg && dbg.hub.near ? dbg.hub.near.id : '-'));
