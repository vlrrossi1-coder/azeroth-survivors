'use strict';

const { bootGame } = require('./harness');

let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra ? ' -> ' + extra : '')); }
}

function walkTo(h, tx, ty, maxFrames) {
  const dbg = h.dbg;
  h.pd(60, 740, 1);
  for (let i = 0; i < (maxFrames || 900); i++) {
    const dx = tx - dbg.hub.x, dy = ty - dbg.hub.y;
    if (Math.hypot(dx, dy) < 14) { break; }
    const l = Math.hypot(dx, dy) || 1;
    h.pm(60 + (dx / l) * 46, 740 + (dy / l) * 46, 1);
    h.step(1000 / 60);
  }
  h.pu(60, 740, 1);
  h.step(1000 / 60);
}

const h = bootGame({ seed: 7, meta: { shards: 400, weapon: 0, armor: 0, talents: {}, unlocked: { glaive: 1, chaos: 1 }, pick: 'glaive' } });
const dbg = h.dbg;

console.log('hub boot');
ok('starts in the crossroads', dbg.S.mode === 'hub', dbg.S.mode);
ok('five stations exist', dbg.stations.length === 5, dbg.stations.length);

for (const st of dbg.stations) {
  walkTo(h, st.ax, 768);
  walkTo(h, st.x, st.y + 46);
  ok('walk reaches ' + st.id, dbg.hub.near && dbg.hub.near.id === st.id,
    dbg.hub.near ? dbg.hub.near.id : 'none');
}

console.log('tapping the props');
for (const st of dbg.stations) {
  walkTo(h, st.ax, 768);
  walkTo(h, st.x, st.y + 46);
  const cx = (st.x - dbg.hub.cx) * 2;
  const cy = (st.y - 24 - dbg.hub.cy) * 2;
  h.pd(cx, cy, 1);
  h.pu(cx, cy, 1);
  h.step(1000 / 60);
  ok('tap opens ' + st.id, dbg.S.mode === 'station' && dbg.hub.open === st.id,
    dbg.S.mode + '/' + (dbg.hub.open || '-'));
  dbg.closeStation();
  h.step(1000 / 60);
}

console.log('tap after closing');
walkTo(h, dbg.stations[0].ax, 768);
walkTo(h, dbg.stations[0].x, dbg.stations[0].y + 46);
for (let pass = 0; pass < 2; pass++) {
  const st = dbg.stations[0];
  const cx = (st.x - dbg.hub.cx) * 2;
  const cy = (st.y - 24 - dbg.hub.cy) * 2;
  h.pd(cx, cy, 1);
  h.pu(cx, cy, 1);
  h.step(1000 / 60);
  ok('the nearest station opens again after a close, pass ' + (pass + 1),
    dbg.S.mode === 'station' && dbg.hub.open === st.id, dbg.S.mode + '/' + (dbg.hub.open || '-'));
  dbg.closeStation();
  for (let i = 0; i < 30; i++) { h.step(1000 / 60); }
}

console.log('tap on empty ground');
const modeBefore = dbg.S.mode;
h.pd(60, 520, 1);
h.pu(60, 520, 1);
h.step(1000 / 60);
ok('tapping the floor does not open a sheet', dbg.S.mode === modeBefore && !dbg.hub.open, dbg.S.mode);

console.log('the action bar is a real button');
walkTo(h, dbg.stations[0].ax, 768);
walkTo(h, dbg.stations[0].x, dbg.stations[0].y + 46);
const bar = dbg.hubButton();
ok('the action bar knows its rectangle', bar && bar.w > 60 && bar.h > 20, JSON.stringify(bar));
h.pd(bar.x * 2 + bar.w, (bar.y + bar.h / 2) * 2, 1);
h.pu(bar.x * 2 + bar.w, (bar.y + bar.h / 2) * 2, 1);
h.step(1000 / 60);
ok('tapping the bar opens the nearest station', dbg.S.mode === 'station' && dbg.hub.open === dbg.stations[0].id,
  dbg.S.mode + '/' + (dbg.hub.open || '-'));
dbg.closeStation();
for (let i = 0; i < 30; i++) { h.step(1000 / 60); }

console.log('dragging is not tapping');
const st0 = dbg.stations[0];
const bx2 = (st0.x - dbg.hub.cx) * 2;
const by2 = (st0.y - 24 - dbg.hub.cy) * 2;
h.pd(bx2, by2, 1);
h.pm(bx2 + 70, by2 + 40, 1);
h.pu(bx2 + 70, by2 + 40, 1);
h.step(1000 / 60);
ok('a drag that starts on a station does not open it', dbg.S.mode === 'hub' && !dbg.hub.open,
  dbg.S.mode + '/' + (dbg.hub.open || '-'));

console.log('station sheets');
for (const id of ['forge', 'armory', 'fountain', 'codex', 'gate']) {
  dbg.openStation(id);
  h.step(1000 / 60);
  const body = h.ids['st-body'];
  ok('opens ' + id, dbg.S.mode === 'station' && body.children.length > 0, body.children.length);
  ok('title for ' + id, h.ids['st-title'].textContent.length > 0, h.ids['st-title'].textContent);
  dbg.closeStation();
  h.step(1000 / 60);
  ok('closes ' + id, dbg.S.mode === 'hub', dbg.S.mode);
}

console.log('economy');
const before = dbg.meta.shards;
dbg.openStation('forge');
let buyBtn = null;
(function scan(node) {
  if (!node || !node.children || buyBtn) { return; }
  for (const c of node.children) {
    if (c.className && String(c.className).indexOf('buy') === 0 && /^\d+$/.test(c.textContent.trim())) {
      buyBtn = c;
      return;
    }
    scan(c);
  }
})(h.ids['st-body']);
ok('forge shows a buy button', !!buyBtn);
if (buyBtn) {
  buyBtn.click();
  ok('shards are spent', dbg.meta.shards < before, before + ' -> ' + dbg.meta.shards);
}
dbg.closeStation();

console.log('run loop');
dbg.openStation('gate');
h.step(1000 / 60);
let play = null;
(function scan(node) {
  if (!node || !node.children || play) { return; }
  for (const c of node.children) {
    if (c.className === 'play' || (String(c.className || '').indexOf('buy') === 0 && /PARTI|BLOCCATA/.test(c.textContent))) { play = c; return; }
    scan(c);
  }
})(h.ids['st-body']);
ok('portal offers a mode', !!play);
if (play) {
  play.click();
  h.step(1000 / 60);
  ok('run starts', dbg.S.mode === 'play', dbg.S.mode);
}

for (let i = 0; i < 180; i++) {
  h.step(1000 / 60);
  if (h.ids['levelup'] && !h.ids['levelup'].classList.contains('hidden') && h.ids['cards'].children.length) {
    h.ids['cards'].children[0].click();
  }
}
ok('run progresses', dbg.S.t > 2, dbg.S.t.toFixed(1));
ok('enemies spawn', dbg.counts().enemies > 0, dbg.counts().enemies);

dbg.endRun(false);
for (let i = 0; i < 5; i++) { h.step(1000 / 60); }
ok('death ends the run', dbg.S.mode === 'over' || dbg.S.mode === 'win', dbg.S.mode);

h.ids['over'].click();
h.step(1000 / 60);
ok('back to the crossroads', dbg.S.mode === 'hub', dbg.S.mode);
ok('shards grew from the run', dbg.meta.shards > 0, dbg.meta.shards);

const saved = h.win.localStorage.getItem('azeroth.meta.v1');
ok('meta persisted', !!saved && JSON.parse(saved).shards === dbg.meta.shards);

const fs = require('fs');
const path = require('path');
for (const id of ['lichking', 'garrosh']) {
  const file = path.join(__dirname, '..', 'assets/npc', id + '.png');
  ok('the forged ' + id + ' sprite is in the repo', fs.existsSync(file));
  if (fs.existsSync(file)) {
    const buf = fs.readFileSync(file);
    ok('the forged ' + id + ' sprite is a png', buf.slice(0, 8).toString('hex') === '89504e470d0a1a0a');
    ok('the forged ' + id + ' sprite is 128 px', buf.readUInt32BE(16) === 128 && buf.readUInt32BE(20) === 128);
    ok('the forged ' + id + ' sprite has alpha', buf[25] === 6);
  }
}

const npcArt = dbg.npcArt();
ok('both vendors have a picture slot', !!npcArt.lichking && !!npcArt.garrosh);
ok('the picture slot points inside assets/npc', /^assets\/npc\/lichking\.png$/.test(npcArt.lichking.src) && /^assets\/npc\/garrosh\.png$/.test(npcArt.garrosh.src));
ok('the picture slot is big enough to show detail', npcArt.lichking.h >= 120 && npcArt.garrosh.h >= 120, JSON.stringify(npcArt));
ok('without a picture the hand drawn vendor is used', dbg.npcSprite('lichking') === null);
dbg.stubNpc('lichking', 256, 512);
const stubbed = dbg.npcSprite('lichking');
ok('a dropped picture is scaled to 96 px wide', !!stubbed && stubbed.width === 96, stubbed && String(stubbed.width));
ok('a dropped picture keeps its proportions', !!stubbed && stubbed.height === 192, stubbed && String(stubbed.height));

const propArt = dbg.hubPropArt();
const PROP_NATIVE = {
  fountain: [224, 144], gate: [256, 232], throne: [224, 248], armory: [248, 224],
  statue: [184, 248], brazier: [88, 124], torch: [68, 144], codex: [168, 160],
  banner: [72, 120], crate: [60, 60], barrel: [56, 68], crystal: [68, 88],
  trophy: [60, 104], vine: [60, 116], rug: [192, 304]
};
ok('every crossroads prop has a forged sprite', Object.keys(PROP_NATIVE).every((k) => !!propArt[k]),
  Object.keys(propArt).join(','));
for (const key of Object.keys(PROP_NATIVE)) {
  const slot = propArt[key];
  ok('prop ' + key + ' points inside assets/hub', !!slot && slot.src === 'assets/hub/' + key + '.png',
    slot && slot.src);
  const file = path.join(__dirname, '..', 'assets/hub', key + '.png');
  ok('prop ' + key + ' file is in the repo', fs.existsSync(file));
  if (!fs.existsSync(file)) { continue; }
  const buf = fs.readFileSync(file);
  const w = buf.readUInt32BE(16), hgt = buf.readUInt32BE(20);
  ok('prop ' + key + ' is a png with alpha', buf.slice(0, 8).toString('hex') === '89504e470d0a1a0a' && buf[25] === 6);
  ok('prop ' + key + ' is refined at ' + PROP_NATIVE[key][0] + 'x' + PROP_NATIVE[key][1],
    w === PROP_NATIVE[key][0] && hgt === PROP_NATIVE[key][1], w + 'x' + hgt);
  const ratio = (slot.w / slot.h) / (w / hgt);
  ok('prop ' + key + ' keeps its proportions on screen', ratio > 0.75 && ratio < 1.25, ratio.toFixed(2));
}
const stationKinds = dbg.stations.map((st) => st.kind).filter((k) => PROP_NATIVE[k]);
ok('every station draws a forged prop', stationKinds.length === dbg.stations.length,
  stationKinds.join(','));
dbg.stubHubProp('gate', 256, 232);
for (let i = 0; i < 3; i++) { h.step(1000 / 60); }
ok('the crossroads renders with the forged props', !dbg.renderFault(), String(dbg.renderFault()));
ok('the forged props keep the hub free of draw errors', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.loopErrors()));

console.log('vendor plates and idle animation');
const named = dbg.stations.filter((st) => st.npc).map((st) => st.npcName);
ok('every vendor has a name for its plate', named.length === 2 && named.every((n) => n && n.length >= 3),
  named.join(','));
ok('the lich king is named', named.indexOf('RE LICH') >= 0, named.join(','));
ok('garrosh is named', named.indexOf('GARROSH') >= 0, named.join(','));

for (const key of ['lichking', 'garrosh']) {
  const file = path.join(__dirname, '..', 'assets/npc', key + '_anim.png');
  ok('the ' + key + ' idle sheet is in the repo', fs.existsSync(file));
  if (!fs.existsSync(file)) { continue; }
  const buf = fs.readFileSync(file);
  const w = buf.readUInt32BE(16), hh = buf.readUInt32BE(20);
  ok('the ' + key + ' sheet holds four 128 px frames', w === 512 && hh === 128, w + 'x' + hh);
  ok('the ' + key + ' sheet is a png with alpha',
    buf.slice(0, 8).toString('hex') === '89504e470d0a1a0a' && buf[25] === 6);
}

const forge = fs.readFileSync(path.join(__dirname, 'forge', 'garrosh.py'), 'utf8');
const skinHexes = [...forge.matchAll(/#([0-9a-f]{6})/gi)].map((m) => m[1])
  .filter((h) => {
    const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    return r > g + 20 && g > b + 6 && r > 60 && r < 210;
  });
ok('the orc skin ramp is rust brown', skinHexes.length >= 6, String(skinHexes.length));
ok('no green sneaks into garrosh skin', !skinHexes.some((h) => {
  const g = parseInt(h.slice(2, 4), 16), r = parseInt(h.slice(0, 2), 16);
  return g > r;
}), skinHexes.join(','));

console.log('the pact board in the portal');
dbg.openStation('gate');
h.step(1000 / 60);
(function () {
  const rows = [];
  const secs = [];
  (function scan(n) {
    if (!n || !n.children) { return; }
    for (const c of n.children) {
      const cls = String(c.className || '');
      if (cls.indexOf('pact-row') >= 0) { rows.push(c); }
      if (cls === 'sec' && /PATTO DEL TRADITORE/.test(c.textContent || '')) {
        secs.push(c.textContent);
      }
      scan(c);
    }
  })(h.ids['st-body']);
  ok('the portal lists twelve pacts', rows.length === 12, String(rows.length));
  ok('the portal declares the reward multiplier', secs.length === 1 && /x\d/.test(secs[0]),
    secs.join('|'));
  const before = dbg.pactWeight();
  rows[5].click();
  h.step(1000 / 60);
  ok('tapping a pact activates it', dbg.pactWeight() === before + rows.length * 0 + 1 ||
    dbg.pactWeight() > before, before + ' -> ' + dbg.pactWeight());
  rows[5].click();
  h.step(1000 / 60);
  ok('tapping it again clears it', dbg.pactWeight() === before, String(dbg.pactWeight()));
})();
dbg.closeStation();
h.step(1000 / 60);

console.log(fails === 0 ? '\nALL HUB TESTS PASSED' : '\n' + fails + ' FAILURES');
process.exit(fails === 0 ? 0 : 1);
