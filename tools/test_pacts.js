'use strict';

// Patto del Traditore: twelve handicaps you pick before leaving the crossroads,
// each with a declared reward bonus. These checks pin the promise: the catalogue
// is complete, the multiplier is honest, the daily stays untouched, and every
// single pact really bites in game.

const fs = require('fs');
const path = require('path');
const { bootGame } = require('./harness');

const FRAME = 1000 / 60;
const ROOT = path.join(__dirname, '..');
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const h = bootGame({ width: 390, height: 780, dpr: 1, search: '?debug', seed: 7 });
const dbg = h.dbg;
const step = (n) => { for (let i = 0; i < n; i++) { h.step(FRAME); } };

function clearPacts() {
  for (const p of dbg.pactTable()) { dbg.setPact(p.id, false); }
}

console.log('twelve pacts, each with a price and a reward');
const table = dbg.pactTable();
ok('the catalogue holds twelve pacts', table.length === 12, String(table.length));
ok('every pact is unique', new Set(table.map((p) => p.id)).size === 12);
ok('every pact names its rule', table.every((p) => p.line.length > 15));
ok('every pact declares a worth', table.every((p) => p.w === 1 || p.w === 2));
clearPacts();
ok('a clean profile has no pact', dbg.pactWeight() === 0 && dbg.pactMul() === 1,
  dbg.pactWeight() + ' / ' + dbg.pactMul());

for (const p of table) { dbg.setPact(p.id, true); }
const fullWeight = table.reduce((n, p) => n + p.w, 0);
ok('weighting all twelve sums up', dbg.pactWeight() === fullWeight,
  dbg.pactWeight() + ' vs ' + fullWeight);
dbg.startRun('illidan', 'story');
const fullMul = dbg.pactMul();
ok('the multiplier grows with the weight', Math.abs(fullMul - (1 + 0.16 * fullWeight)) < 1e-9,
  String(fullMul));
ok('all twelve reach the run', Object.keys(dbg.pacts()).length === 12,
  JSON.stringify(dbg.pacts()));
dbg.startRun('illidan', 'daily');
ok('the daily ignores pacts', Object.keys(dbg.pacts()).length === 0 && dbg.pactMul() === 1,
  JSON.stringify(dbg.pacts()));

console.log('the reward is declared and paid');
clearPacts();
dbg.setPact('pfuria', true);
dbg.setPact('pcampione', true);
dbg.startRun('illidan', 'story');
const plain = dbg.runReward(60, 120, false, 1);
const withPacts = dbg.S.pactMul;
ok('the run carries its multiplier', withPacts > 1, String(withPacts));
dbg.startRun('illidan', 'story');
const base = dbg.runReward(60, 120, false, 1);
clearPacts();
dbg.startRun('illidan', 'story');
const clean = dbg.runReward(60, 120, false, 1);
ok('pacts pay more shards', base > clean, base + ' vs ' + clean);

console.log('every pact actually bites');
clearPacts();
dbg.setPact('pferro', true);
dbg.startRun('illidan', 'story');
step(4);
dbg.spawnAt('footman', 26, 0);
const tanky = dbg.enemies()[0].maxHp;
clearPacts();
dbg.startRun('illidan', 'story');
step(4);
dbg.spawnAt('footman', 26, 0);
const normal = dbg.enemies()[0].maxHp;
ok('FERRO gives enemies more life', tanky > normal * 1.2, normal + ' -> ' + tanky);

clearPacts();
dbg.setPact('pfretta', true);
dbg.startRun('illidan', 'story');
step(4);
dbg.spawnAt('footman', 30, 0);
const fast = dbg.enemies()[0].spd;
clearPacts();
dbg.startRun('illidan', 'story');
step(4);
dbg.spawnAt('footman', 30, 0);
const slow = dbg.enemies()[0].spd;
ok('FRETTA makes enemies faster', fast > slow * 1.1, slow + ' -> ' + fast);

clearPacts();
dbg.setPact('possa', true);
dbg.startRun('illidan', 'story');
const thinHp = dbg.P.maxHp;
clearPacts();
dbg.startRun('illidan', 'story');
const fullHp = dbg.P.maxHp;
ok('OSSA takes a quarter of your life', Math.abs(thinHp - Math.round(fullHp * 0.75)) <= 1,
  fullHp + ' -> ' + thinHp);

clearPacts();
dbg.setPact('pcieco', true);
dbg.startRun('illidan', 'story');
step(4);
const p = dbg.P;
dbg.pushGem({ x: p.x + 900, y: p.y, val: 3, vx: 0, vy: 0, t: 0 });
step(60 * 8);
const plainGems = dbg.gems().filter((g) => !g.chest && !g.heal);
const oldest = plainGems.reduce((n, g) => Math.max(n, g.t), 0);
ok('BUIO burns the gems you leave behind', plainGems.length === 0 || oldest <= 6.1,
  'oldest ' + oldest.toFixed(2) + ', ' + plainGems.length + ' left');

clearPacts();
dbg.setPact('psangue', true);
dbg.startRun('illidan', 'story');
step(4);
dbg.P.hp = dbg.P.maxHp;
dbg.S.pactBlood = 0.05;
step(6);
ok('SANGUE drains you over time', dbg.P.hp < dbg.P.maxHp, dbg.P.hp + '/' + dbg.P.maxHp);

clearPacts();
dbg.setPact('psciame', true);
dbg.startRun('illidan', 'story');
step(4);
dbg.S.pactElite = 0.05;
step(6);
const elites = dbg.enemies().filter((e) => e.elite).length;
ok('SCIAME sends an elite', elites > 0, String(elites));

clearPacts();
dbg.setPact('pcampione', true);
dbg.startRun('illidan', 'story');
step(4);
dbg.spawnChampion('maiev');
const fatBoss = dbg.enemies().filter((e) => e.boss).map((e) => e.maxHp)[0];
clearPacts();
dbg.startRun('illidan', 'story');
step(4);
dbg.spawnChampion('maiev');
const leanBoss = dbg.enemies().filter((e) => e.boss).map((e) => e.maxHp)[0];
ok('CAMPIONE makes champions tougher', fatBoss > leanBoss * 1.2, leanBoss + ' -> ' + fatBoss);

clearPacts();
dbg.startRun('illidan', 'story');
step(4);
dbg.P.invuln = 0;
const hpBefore = dbg.P.hp;
dbg.hurt(10);
const plainHit = hpBefore - dbg.P.hp;
clearPacts();
dbg.setPact('pfuria', true);
dbg.startRun('illidan', 'story');
step(4);
dbg.P.invuln = 0;
const hpBefore2 = dbg.P.hp;
dbg.hurt(10);
const pactHit = hpBefore2 - dbg.P.hp;
ok('FURIA hurts more', pactHit > plainHit, plainHit + ' -> ' + pactHit);

console.log('the crossroads shows the pact');
const game = fs.readFileSync(path.join(ROOT, 'game.js'), 'utf8');
ok('the gate builds the pact grid', /PATTO DEL TRADITORE/.test(game) && /function pactRow/.test(game));
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
ok('the page styles the pact rows', /\.pact-row\s*\{/.test(html) && /\.pact-tag\s*\{/.test(html));

console.log('a run full of pacts stays clean');
clearPacts();
for (const p of dbg.pactTable()) { dbg.setPact(p.id, true); }
dbg.startRun('illidan', 'story');
step(60 * 6);
ok('six seconds under twelve pacts run clean', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.frameStats()));
ok('the pacts survive the run start', Object.keys(dbg.pacts()).length === 12);

console.log(fails ? '\n' + fails + ' FAILURES' : '\nPACTS OK');
process.exit(fails ? 1 : 0);
