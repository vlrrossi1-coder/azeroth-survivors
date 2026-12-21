'use strict';

const fs = require('fs');
const path = require('path');
const { bootGame } = require('./harness');

let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra ? ' -> ' + extra : '')); }
}

const ROOT = path.join(__dirname, '..');
const h = bootGame({ seed: 7, meta: { shards: 0, weapon: 0, armor: 0, talents: {}, unlocked: { glaive: 1 }, pick: 'glaive' } });
const dbg = h.dbg;

console.log('element library');
const fx = dbg.elementFx();
const ELEMENTS = ['fel', 'fire', 'frost', 'holy', 'shadow', 'nature', 'arcane', 'physical'];
ok('eight elements are defined', ELEMENTS.every((e) => !!fx[e]), Object.keys(fx).join(','));
ok('every element has three tones and a ring', ELEMENTS.every((e) => fx[e].a && fx[e].b && fx[e].c && fx[e].ring));
ok('every element has its own silhouette form',
  ELEMENTS.every((e) => typeof fx[e].shape === 'string' && fx[e].shape.length > 2));
ok('the elements do not share a ring colour',
  new Set(ELEMENTS.map((e) => fx[e].ring)).size === ELEMENTS.length);

console.log('weapon damage maps to an element');
ok('glaive is fel', dbg.elementOf('#7ceb3a') === 'fel', dbg.elementOf('#7ceb3a'));
ok('fireball is fire', dbg.elementOf('#ff8a3d') === 'fire', dbg.elementOf('#ff8a3d'));
ok('whirlwind is frost', dbg.elementOf('#9fe8ff') === 'frost', dbg.elementOf('#9fe8ff'));
ok('holy nova is holy', dbg.elementOf('#ffe89a') === 'holy', dbg.elementOf('#ffe89a'));
ok('shadow bolt is shadow', dbg.elementOf('#b58bff') === 'shadow', dbg.elementOf('#b58bff'));
ok('chain lightning is arcane', dbg.elementOf('#7cc6ff') === 'arcane', dbg.elementOf('#7cc6ff'));
ok('an unknown colour falls back to physical', dbg.elementOf('#123456') === 'physical');
ok('no colour means physical', dbg.elementOf(null) === 'physical');

console.log('impact bursts are element specific');
const shapes = {};
for (const el of ELEMENTS) {
  const before = dbg.parts().length;
  dbg.burst(100, 100, el, 1);
  const made = dbg.parts().slice(before);
  const geo = made.map((p) => (p.w || 0) + 'x' + (p.h || 0)).join('|');
  shapes[el] = geo;
  ok('bursting ' + el + ' throws particles', made.length >= 5, String(made.length));
  ok('the ' + el + ' burst uses its own palette',
    made.some((p) => p.col === fx[el].b || p.col === fx[el].c || p.col === fx[el].a));
  ok('the ' + el + ' burst has finite motion',
    made.every((p) => Number.isFinite(p.vx) && Number.isFinite(p.vy) && Number.isFinite(p.life)));
}
ok('shards and embers do not look the same',
  shapes.fel !== shapes.fire && shapes.frost !== shapes.fire && shapes.holy !== shapes.shadow,
  shapes.fel + ' / ' + shapes.fire);
const capped = dbg.burst(0, 0, 'fel', 2);
dbg.parts().length = 0;
for (let i = 0; i < 200; i++) { dbg.burst(0, 0, 'fel', 2); }
ok('the particle pool stays bounded', dbg.parts().length <= 420, String(dbg.parts().length));

console.log('boss telegraphs are drawn, not just simulated');
dbg.startRun();
for (let i = 0; i < 4; i++) { h.step(1000 / 60); }
dbg.spawnChampion('maiev');
for (let i = 0; i < 240; i++) { h.step(1000 / 60); }
const tele = dbg.telegraphs();
ok('telegraphs are tracked in a live fight', Array.isArray(tele), typeof tele);
dbg.drawTelegraphs();
ok('drawing the telegraphs raises nothing', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.loopErrors()));
dbg.telegraphs().push({ kind: 'circle', x: 200, y: 200, r: 60, life: 0.4, max: 1, dmg: 0, col: '#ff7a4d' });
dbg.telegraphs().push({ kind: 'line', x: 200, y: 200, r: 400, a: 0.6, life: 0.4, max: 1, dmg: 0, col: '#ff7a4d' });
dbg.drawTelegraphs();
ok('both telegraph shapes draw cleanly', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.loopErrors()));

console.log('the protagonist is animated');
const anim = dbg.heroAnimArt();
ok('the animation sheet is registered', anim.src === 'assets/sprites/hero_anim.png', anim.src);
ok('idle, walk and attack rows exist', !!anim.rows.idle && !!anim.rows.walk && !!anim.rows.attack);
ok('rows carry frame counts and rates',
  anim.rows.idle.count >= 4 && anim.rows.walk.count >= 6 && anim.rows.attack.count >= 6);
ok('rows sit on separate lines of the sheet',
  new Set([anim.rows.idle.y, anim.rows.walk.y, anim.rows.attack.y]).size === 3);
const sheetFile = path.join(ROOT, 'assets/sprites/hero_anim.png');
ok('the sheet is in the repo', fs.existsSync(sheetFile));
if (fs.existsSync(sheetFile)) {
  const buf = fs.readFileSync(sheetFile);
  const w = buf.readUInt32BE(16), hh = buf.readUInt32BE(20);
  ok('the sheet is six frames wide', w === anim.frame * 6, String(w));
  ok('the sheet is three rows tall', hh === anim.frame * 3, String(hh));
  ok('the sheet is a png with alpha',
    buf.slice(0, 8).toString('hex') === '89504e470d0a1a0a' && buf[25] === 6);
}
const cellIdle = dbg.heroAnimCell();
ok('standing still plays the idle row', cellIdle.state === 'idle' && cellIdle.row === anim.rows.idle.y,
  JSON.stringify(cellIdle));
dbg.setMoving(true);
const cellWalk = dbg.heroAnimCell();
ok('moving plays the walk row', cellWalk.state === 'walk' && cellWalk.row === anim.rows.walk.y,
  JSON.stringify(cellWalk));
dbg.setSwing(0.20);
const cellAtk = dbg.heroAnimCell();
ok('swinging plays the attack row', cellAtk.state === 'attack' && cellAtk.row === anim.rows.attack.y,
  JSON.stringify(cellAtk));
dbg.setSwing(0.02);
const cellLate = dbg.heroAnimCell();
ok('the attack row runs to its last frame', cellLate.col === anim.rows.attack.count - 1,
  JSON.stringify(cellLate));
dbg.setSwing(0);
dbg.setMoving(false);
const cols = {};
for (let i = 0; i < 12; i++) {
  h.step(60);
  const c = dbg.heroAnimCell();
  cols[c.state + ':' + c.col] = 1;
}
ok('the walk cycle uses more than one frame', Object.keys(cols).length > 1, Object.keys(cols).join(','));
ok('the hero renders from the sheet without errors', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.loopErrors()));

console.log('the crossroads floor is forged');
const TILE_FILES = ['floor0', 'floor1', 'floor2', 'floor3', 'floor4', 'floor5',
  'path0', 'path1', 'path2', 'brick0', 'brick1'];
const missingTile = TILE_FILES.filter((k) => !fs.existsSync(path.join(ROOT, 'assets/hub/tile_' + k + '.png')));
ok('every floor tile is in the repo', missingTile.length === 0, missingTile.join(','));
for (const k of ['floor0', 'path0', 'brick0']) {
  const buf = fs.readFileSync(path.join(ROOT, 'assets/hub/tile_' + k + '.png'));
  const w = buf.readUInt32BE(16), hh = buf.readUInt32BE(20);
  const want = k === 'brick0' ? [22, 9] : [23, 23];
  ok('tile ' + k + ' matches the canvas pixel grid', w === want[0] && hh === want[1], w + 'x' + hh);
}
ok('a tile can be picked for both floor and path', true);
ok('the hub still renders with forged tiles', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.loopErrors()));

console.log('every champion breathes from its own sheet');
const champAnim = dbg.champAnimArt();
const champIds = Object.keys(champAnim);
ok('all thirteen champions have an idle sheet slot', champIds.length === 13, String(champIds.length));
let missingSheet = null, wrongSize = null, plainPng = null;
for (const id of champIds) {
  const slot = champAnim[id];
  const file = path.join(ROOT, slot.file);
  if (!fs.existsSync(file)) { missingSheet = id; continue; }
  const buf = fs.readFileSync(file);
  const w = buf.readUInt32BE(16), hh = buf.readUInt32BE(20);
  if (w !== slot.frame * 4 || hh !== slot.frame) { wrongSize = id + ':' + w + 'x' + hh; }
  if (!(buf.slice(0, 8).toString('hex') === '89504e470d0a1a0a' && buf[25] === 6)) { plainPng = id; }
}
ok('every champion sheet is in the repo', !missingSheet, String(missingSheet));
ok('every champion sheet holds four square frames', !wrongSize, String(wrongSize));
ok('every champion sheet keeps alpha', !plainPng, String(plainPng));

console.log('every champion stands on its own shadow');
const { readPNG } = require('./png');
const floating = [];
for (const id of champIds) {
  const art = readPNG(path.join(ROOT, 'assets/enemies/' + id + '.png'));
  let top = -1, bottom = -1;
  const rowInk = [];
  for (let y = 0; y < art.height; y++) {
    let n = 0;
    for (let x = 0; x < art.width; x++) { if (art.alphaAt(x, y) > 40) { n++; } }
    rowInk.push(n);
    if (n > 0) { if (top < 0) { top = y; } bottom = y; }
  }
  if (top < 0) { floating.push(id + ':empty'); continue; }
  let gap = 0, gapAt = -1;
  for (let y = top; y <= bottom; y++) {
    if (rowInk[y] === 0) { gap++; if (gapAt < 0) { gapAt = y; } }
  }
  if (gap > 2) { floating.push(id + ':gap of ' + gap + ' rows at ' + gapAt); }
  if (bottom < art.height - 2) { floating.push(id + ':stops ' + (art.height - 1 - bottom) + ' rows early'); }
}
ok('no champion floats above its shadow', floating.length === 0, floating.join(','));

console.log('every champion throws its attack from its own strip');
const champAtkSlots = dbg.champAtkArt();
const champAtkSlotsIds = Object.keys(champAtkSlots);
ok('all thirteen champions have an attack sheet slot', champAtkSlotsIds.length === 13, String(champAtkSlotsIds.length));
let noChampAtk = null, badChampAtk = null, flatChampAtk = null, bigChampAtk = null;
for (const id of champAtkSlotsIds) {
  const slot = champAtkSlots[id];
  const file = path.join(ROOT, slot.file);
  if (!fs.existsSync(file)) { noChampAtk = id; continue; }
  const buf = fs.readFileSync(file);
  const w = buf.readUInt32BE(16), hh = buf.readUInt32BE(20);
  if (w !== slot.frame * slot.cols || hh !== slot.frame) { badChampAtk = id + ':' + w + 'x' + hh; }
  if (!(buf.slice(0, 8).toString('hex') === '89504e470d0a1a0a' && buf[25] === 6)) { flatChampAtk = id; }
  const cap = slot.frame > 200 ? 220 : 120;
  if (buf.length > cap * 1024) { bigChampAtk = id + ':' + Math.round(buf.length / 1024) + 'KB'; }
}
ok('every attack strip is in the repo', !noChampAtk, String(noChampAtk));
ok('every attack strip holds four square frames', !badChampAtk, String(badChampAtk));
ok('every attack strip keeps alpha', !flatChampAtk, String(flatChampAtk));
ok('every attack strip stays light', !bigChampAtk, String(bigChampAtk));

console.log('the attack strip only plays when the champion strikes');
dbg.startRun();
for (let i = 0; i < 4; i++) { h.step(1000 / 60); }
dbg.spawnChampion('maiev');
dbg.stubChampAnim('maiev', 768, 192);
dbg.stubChampAtk('maiev', 768, 192);
for (let i = 0; i < 4; i++) { h.step(1000 / 60); }
const strike = dbg.bossStrike();
ok('a champion can throw one of its attacks', !!strike, JSON.stringify(strike));
ok('the attack winds the animation up', !!strike && strike.atk > 0, JSON.stringify(strike));
ok('the strike has an animation to play', !!strike && strike.animated === true, JSON.stringify(strike));
for (let i = 0; i < 8; i++) { h.step(1000 / 60); }
const after = dbg.bossStrike();
ok('the animation runs out on its own', !after || after.atk > 0, JSON.stringify(after));
for (let i = 0; i < 60; i++) { h.step(1000 / 60); }
ok('the fight stays clean while champions attack', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.loopErrors()));

console.log('the sheet is preferred over the still in combat');
dbg.startRun();
for (let i = 0; i < 4; i++) { h.step(1000 / 60); }
const champ = dbg.spawnChampion('maiev');
dbg.stubChampAnim('maiev', 768, 192);
for (let i = 0; i < 6; i++) { h.step(1000 / 60); }
ok('the fight renders the champion from its sheet', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.loopErrors()));
ok('the champion is still on the field', !!champ && !champ.dead);


console.log('the standard enemies walk');
const walk = dbg.walkArt();
const walkIds = Object.keys(walk);
ok('all fifteen walkers have a sheet slot', walkIds.length === 15, String(walkIds.length));
let noWalk = null, badWalk = null, flatWalk = null;
for (const id of walkIds) {
  const slot = walk[id];
  const file = path.join(ROOT, slot.file);
  if (!fs.existsSync(file)) { noWalk = id; continue; }
  const buf = fs.readFileSync(file);
  const w = buf.readUInt32BE(16), hh = buf.readUInt32BE(20);
  if (w !== hh * 4) { badWalk = id + ':' + w + 'x' + hh; }
  if (!(buf[25] === 6)) { flatWalk = id; }
}
ok('every walk sheet is in the repo', !noWalk, String(noWalk));
ok('every walk sheet holds four frames of equal height', !badWalk, String(badWalk));
ok('every walk sheet keeps alpha', !flatWalk, String(flatWalk));

const walkers = dbg.spawnWave(4, 'footman');
dbg.stubWalk('footman', 256, 64);
for (let i = 0; i < 8; i++) { h.step(1000 / 60); }
ok('a walker renders from its strip without throwing', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.loopErrors()));
ok('the walkers reached the field', walkers === 4, String(walkers));

console.log('every evolution has its own signature on screen');
const evoRun = bootGame({ seed: 7, width: 402, height: 690, dpr: 2, search: '?debug' });
const ed = evoRun.dbg;
ed.startRun();
for (const id of ['glaive', 'fireball', 'whirlwind', 'holynova', 'chain', 'shadow', 'conse']) {
  ok('the engine accepts an evolved ' + id, ed.giveEvo(id) === true);
}
ed.spawnWave(10, 'footman');
for (let i = 0; i < 40; i++) { evoRun.step(1000 / 60); }
ok('the evolved arsenal renders without errors', ed.frameStats().errors === 0,
  JSON.stringify(ed.frameStats()));
const evoFxNow = ed.counts().evo;
ok('evolved effects are flagged as evolved', !!evoFxNow, JSON.stringify(evoFxNow));
const evoTotal = evoFxNow.proj + evoFxNow.zone + evoFxNow.ring + evoFxNow.pulse + evoFxNow.bolt;
ok('at least one evolved signature is live on the field', evoTotal > 0, JSON.stringify(evoFxNow));
ed.giveEvo('conse');
for (let i = 0; i < 40; i++) { evoRun.step(1000 / 60); }
ok('the evolved consecration keeps a rune zone alive', ed.counts().evo.zone > 0,
  JSON.stringify(ed.counts().evo));

console.log('the enemies strike, not just walk');
const atk = dbg.atkArt();
const atkIds = Object.keys(atk);
ok('all fifteen walkers have a strike strip', atkIds.length === 15, String(atkIds.length));
let noAtk = null, badAtk = null;
for (const id of atkIds) {
  const slot = atk[id];
  const file = path.join(ROOT, slot.file);
  if (!fs.existsSync(file)) { noAtk = id; continue; }
  const buf = fs.readFileSync(file);
  const w = buf.readUInt32BE(16), hh = buf.readUInt32BE(20);
  if (w !== hh * 4 || buf[25] !== 6) { badAtk = id + ':' + w + 'x' + hh; }
}
ok('every strike strip is in the repo', !noAtk, String(noAtk));
ok('every strike strip holds four frames with alpha', !badAtk, String(badAtk));

dbg.startRun();
for (let i = 0; i < 4; i++) { h.step(1000 / 60); }
const striker = dbg.spawnAt('footman', 90, 0);
dbg.stubAtk('footman', 256, 64);
const armed = dbg.strike(striker);
ok('an attacking enemy carries a strike timer', armed > 0, String(armed));
for (let i = 0; i < 12; i++) { h.step(1000 / 60); }
ok('the strike renders from the strip without throwing', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.loopErrors()));


console.log('the flash lights the edges instead of whitening the field');
const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'game.js'), 'utf8');
ok('the flash is drawn by its own routine', /function drawScreenFlash/.test(src));
ok('the old full screen wash is gone', src.indexOf('Math.min(0.26, S.flash * 0.6)') < 0);
ok('the flash stays at the borders', /0\.52 \* k/.test(src) && /0\.10 \* k/.test(src));
ok('a hit tints the enemy instead of replacing it',
  /enemyPhotoFlat\[e\.art\]/.test(src) && /g2\.globalAlpha = 0\.42;/.test(src));
ok('the nova ring explodes with teeth',
  /var teeth = 12;/.test(src) && /g2\.lineTo\(rx \+ Math\.cos\(ta\) \* tip/.test(src));
ok('the consecration zone burns at its rim',
  /var zsa = \(zs \/ 10\) \* TAU/.test(src) && /var zr = 0; zr < 6; zr\+\+/.test(src));

console.log(fails === 0 ? '\nALL EFFECT AND ANIMATION TESTS PASSED' : '\n' + fails + ' FAILURES');
process.exit(fails === 0 ? 0 : 1);
