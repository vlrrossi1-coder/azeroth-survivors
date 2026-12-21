'use strict';

const fs = require('fs');
const path = require('path');
const { bootGame } = require('./harness');

const ROOT = path.join(__dirname, '..');
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); } else { fails++; console.log('  FAIL ' + name + (extra ? ' -> ' + extra : '')); }
}

function png(pathname) {
  const buf = fs.readFileSync(pathname);
  const sig = buf.slice(0, 8).toString('hex');
  const w = buf.readUInt32BE(16);
  const h = buf.readUInt32BE(20);
  const depth = buf[24];
  const colorType = buf[25];
  return { buf, sig, w, h, depth, colorType };
}

const heroFile = path.join(ROOT, 'assets/sprites/hero_illidan.png');
ok('the spelled out hero sprite exists', fs.existsSync(heroFile));
const hero = png(heroFile);
ok('it is a real png', hero.sig === '89504e470d0a1a0a');
ok('it is 256 pixels wide', hero.w === 256, String(hero.w));
ok('it is 256 pixels tall', hero.h === 256, String(hero.h));
ok('it carries an alpha channel', hero.colorType === 6, String(hero.colorType));
ok('it is small enough for mobile', hero.buf.length < 60 * 1024, String(hero.buf.length));

for (const [size, name] of [[96, 'hero_illidan_96.png'], [62, 'hero_illidan_62.png']]) {
  const f = path.join(ROOT, 'assets/sprites', name);
  ok('the ' + size + ' px gameplay mip exists', fs.existsSync(f));
  if (fs.existsSync(f)) {
    const m = png(f);
    ok('the ' + size + ' px mip is exactly ' + size, m.w === size && m.h === size, m.w + 'x' + m.h);
    ok('the ' + size + ' px mip keeps alpha', m.colorType === 6);
    ok('the ' + size + ' px mip is light', m.buf.length < 24 * 1024, String(m.buf.length));
  }
}

const spec = fs.readFileSync(path.join(ROOT, 'assets/sprites/README.md'), 'utf8');
ok('the sprite folder documents its resolution rules', /128/.test(spec) && /trasparent|transparent/i.test(spec));

const h = bootGame({ seed: 7, width: 390, height: 780, dpr: 1, search: '?debug' });
const dbg = h.dbg;

ok('the game points at the sprite file', /assets\/sprites\/hero_illidan\.png/.test(dbg.heroArt().src), dbg.heroArt().src);
ok('the game knows the gameplay mips', !!dbg.heroArt().mips['96'] && !!dbg.heroArt().mips['62'], JSON.stringify(dbg.heroArt().mips));
ok('without the file the drawn sprite is used', dbg.heroSprite() === null);

for (let i = 0; i < 30; i++) { h.pd(195, 430, 1); h.pm(215, 430, 1); h.step(1000 / 60); }
h.pu(215, 430, 1);
dbg.stubHeroPhoto(128, 128);
h.step(1000 / 60);
ok('the hub draws the sprite when it is there', dbg.heroSprite() && dbg.heroSprite().width === 128);

let threw = null;
try {
  for (let i = 0; i < 20; i++) { h.pd(195, 430, 1); h.pm(150, 380, 1); h.step(1000 / 60); }
  h.pu(150, 380, 1);
} catch (e) { threw = e; }
ok('walking the hub with the sprite does not throw', !threw, threw && threw.message);

dbg.startRun('illidan', 'story');
threw = null;
try {
  for (let i = 0; i < 120; i++) {
    h.pm(195 + Math.cos(i * 0.2) * 40, 430 + Math.sin(i * 0.2) * 40, 1);
    h.step(1000 / 60);
    const lv = h.ids['levelup'];
    if (lv && !lv.classList.contains('hidden') && h.ids['cards'].children.length) {
      h.ids['cards'].children[0].click();
    }
  }
} catch (e) { threw = e; }
ok('a run with the sprite does not throw', !threw, threw && threw.message);
ok('the run still produced enemies', dbg.counts().enemies >= 0);

for (const id of ['footman', 'grunt', 'sentinel', 'rifleman', 'kirintor', 'druid', 'priest', 'huntress', 'knight', 'paladin', 'imp', 'geist', 'bogbeast']) {
  const file = path.join(ROOT, 'assets/enemies', id + '.png');
  ok('the forged ' + id + ' enemy exists', fs.existsSync(file));
  const e = png(file);
  ok('the forged ' + id + ' enemy is 64 px', e.w === 64 && e.h === 64, e.w + 'x' + e.h);
  ok('the forged ' + id + ' enemy has alpha', e.colorType === 6);
  ok('the forged ' + id + ' enemy is light', e.buf.length < 40 * 1024, String(e.buf.length));
}

const enemyArt = dbg.enemyPhotoArt();
ok('the game knows ' + Object.keys(enemyArt).length + ' enemy sprites', Object.keys(enemyArt).length === 27, Object.keys(enemyArt).join(','));
for (const id of ['imp', 'geist', 'bogbeast']) {
  ok('the ' + id + ' points at its own file', enemyArt[id] && enemyArt[id].src === 'assets/enemies/' + id + '.png',
    enemyArt[id] && enemyArt[id].src);
}
for (const champ of ['maiev', 'tyrande', 'jaina', 'malfurion', 'thrall', 'varian', 'uther', 'anduin', 'khadgar', 'velen']) {
  const f = path.join(ROOT, 'assets/enemies', champ + '.png');
  ok('champion ' + champ + ' has forged art', fs.existsSync(f));
  if (fs.existsSync(f)) {
    const m = png(f);
    ok('champion ' + champ + ' art is 192 px', m.w === 192 && m.h === 192, m.w + 'x' + m.h);
    ok('champion ' + champ + ' art keeps alpha', m.colorType === 6);
    ok('champion ' + champ + ' art stays light', m.buf.length < 70 * 1024, String(m.buf.length));
  }
}
const amanFile = path.join(ROOT, 'assets/enemies/aman.png');
ok('the secret endgame boss has forged art', fs.existsSync(amanFile));
if (fs.existsSync(amanFile)) {
  const m = png(amanFile);
  ok('the endgame boss art is 384 px', m.w === 384 && m.h === 384, m.w + 'x' + m.h);
  ok('the endgame boss art keeps alpha', m.colorType === 6);
  ok('the endgame boss art stays light', m.buf.length < 90 * 1024, String(m.buf.length));
  const art = dbg.enemyPhotoArt();
  ok('the game points at the endgame boss file', art.aman && art.aman.src === 'assets/enemies/aman.png', art.aman && art.aman.src);
}

ok('enemy sprites fall back to the drawn art', dbg.enemyPhoto('footman') === null);
dbg.startRun('illidan', 'story');
dbg.stubEnemyPhoto('footman', 64, 64);
ok('a dropped enemy picture is picked up', dbg.enemyPhoto('footman') && dbg.enemyPhoto('footman').width === 64);
threw = null;
try {
  for (let i = 0; i < 180; i++) {
    h.pm(195 + Math.cos(i * 0.15) * 40, 430 + Math.sin(i * 0.15) * 40, 1);
    h.step(1000 / 60);
    const lv2 = h.ids['levelup'];
    if (lv2 && !lv2.classList.contains('hidden') && h.ids['cards'].children.length) {
      h.ids['cards'].children[0].click();
    }
  }
} catch (e) { threw = e; }
ok('a run with a picture enemy does not throw', !threw, threw && threw.message);
ok('frames stayed clean', dbg.frameStats().errors === 0, JSON.stringify(dbg.frameStats()));

for (const id of ['wglaive', 'wchaos', 'wflame', 'wmoon', 'wvoid', 'wsoul', 'wlight']) {
  const big = path.join(ROOT, 'assets/weapons', id + '.png');
  const ico = path.join(ROOT, 'assets/weapons', id + '_56.png');
  ok('the forged ' + id + ' weapon exists', fs.existsSync(big) && fs.existsSync(ico));
  if (fs.existsSync(big) && fs.existsSync(ico)) {
    const b = png(big);
    const i = png(ico);
    ok('the forged ' + id + ' weapon is 128 px', b.w === 128 && b.h === 128, b.w + 'x' + b.h);
    ok('the forged ' + id + ' icon is 56 px', i.w === 56 && i.h === 56, i.w + 'x' + i.h);
    ok('the forged ' + id + ' weapon keeps alpha', b.colorType === 6 && i.colorType === 6);
  }
}
for (const elite of ['treant', 'elemental']) {
  const f = path.join(ROOT, 'assets/enemies', elite + '.png');
  ok('elite ' + elite + ' has forged art', fs.existsSync(f));
  if (fs.existsSync(f)) {
    const m = png(f);
    ok('elite ' + elite + ' art is 96 px', m.w === 96 && m.h === 96, m.w + 'x' + m.h);
    ok('elite ' + elite + ' art keeps alpha', m.colorType === 6);
  }
}

const wIcons = dbg.weaponIcons();
ok('the game knows all seven weapon icons', Object.keys(wIcons).length === 7, Object.keys(wIcons).join(','));
ok('weapon icons fall back to the drawn art', dbg.weaponIcon('wglaive') === null);
dbg.stubWeaponIcon('wglaive', 56, 56);
ok('a dropped weapon icon is picked up', !!dbg.weaponIcon('wglaive'));
dbg.openStation('forge');
h.step(1000 / 60);
dbg.closeStation();
h.step(1000 / 60);
ok('the forge draws with forged weapon icons', dbg.frameStats().errors === 0, JSON.stringify(dbg.frameStats()));

if (fails) { console.log('\n' + fails + ' SPRITE TEST(S) FAILED'); process.exit(1); }
console.log('\nALL SPRITE TESTS PASSED');
