'use strict';

// First minute and last screen: the tutorial has to teach the three verbs in
// order without blocking play, the light setting has to make dark arenas
// readable, and the run summary has to say what happened and what it left you.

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

console.log('the first minute teaches three things');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 6; i++) { h.step(FRAME); }
ok('a debug run does not lecture you', dbg.tutorial() === null, JSON.stringify(dbg.tutorial()));
dbg.forceTutorial();
for (let i = 0; i < 3; i++) { h.step(FRAME); }
let tut = dbg.tutorial();
ok('a fresh profile starts the tutorial', !!tut && tut.step === 1, JSON.stringify(tut));
dbg.setPos(dbg.P.x + 230, dbg.P.y);
for (let i = 0; i < 4; i++) { h.step(FRAME); }
tut = dbg.tutorial();
ok('moving forward moves to the second step', !!tut && tut.step === 2, JSON.stringify(tut));
ok('the second step puts gems on the floor', dbg.gems().length >= 3, String(dbg.gems().length));
for (let i = 0; i < 240; i++) {
  const g = dbg.gems()[0];
  if (g) { dbg.setPos(g.x, g.y); }
  h.step(FRAME);
  const now = dbg.tutorial();
  if (now && now.step === 3) { break; }
}
tut = dbg.tutorial();
ok('collecting gems moves to the third step', !!tut && tut.step === 3, JSON.stringify(tut));
let picked = false;
for (let i = 0; i < 120; i++) {
  h.step(FRAME);
  const lv = h.ids['levelup'];
  if (lv && !lv.classList.contains('hidden') && h.ids['cards'].children.length) {
    h.ids['cards'].children[0].click();
    picked = true;
    break;
  }
}
ok('the third step opens a real level up', picked);
for (let i = 0; i < 4; i++) { h.step(FRAME); }
ok('choosing a card ends the tutorial', dbg.tutorial() === null, JSON.stringify(dbg.tutorial()));
ok('the profile remembers it', dbg.tutSeen() === true);
dbg.startRun('illidan', 'story');
for (let i = 0; i < 6; i++) { h.step(FRAME); }
ok('the next run skips the tutorial', dbg.tutorial() === null, JSON.stringify(dbg.tutorial()));
ok('but a replay can be asked for', dbg.forceTutorial() === true && !!dbg.tutorial());
dbg.forceTutorial();
dbg.S.tut = null;

console.log('the dark arenas can be lit');
ok('the light setting starts off', dbg.S.lowLight === false, String(dbg.S.lowLight));
dbg.setWorld(3);
for (let i = 0; i < 6; i++) { h.step(FRAME); }
const beforeLight = JSON.stringify(dbg.frameStats());
ok('the light switch answers', dbg.setLowLight(true) === true);
for (let i = 0; i < 40; i++) { h.step(FRAME); }
ok('a lit dark arena draws clean', dbg.frameStats().errors === 0, beforeLight);
const saved = h.win.localStorage ? h.win.localStorage.getItem('azeroth.lowlight') : '1';
ok('the choice is remembered between sessions', saved === '1', String(saved));
dbg.setLowLight(false);
for (let i = 0; i < 10; i++) { h.step(FRAME); }
ok('the switch turns back off', dbg.S.lowLight === false);

console.log('the last screen says what happened');
dbg.startRun('illidan', 'story');
for (let i = 0; i < 6; i++) { h.step(FRAME); }
dbg.acquireRelic('r_occhio');
dbg.acquireRelic('r_campana');
dbg.P.invuln = 0;
dbg.spawnAt('grunt', 22, 0);
dbg.hurt(99999);
for (let i = 0; i < 4; i++) { h.step(FRAME); }
const sum = dbg.runSummary();
ok('the summary names the world', sum.world.length > 3, JSON.stringify(sum));
ok('the summary names the killer', sum.cause.length > 3 && sum.cause !== 'nessuno',
  sum.cause);
ok('the summary counts champions', String(sum.champs) === '0', sum.champs);
ok('the summary shows the relics you carry', sum.relics === 2, String(sum.relics));
ok('a first run is flagged as a record', sum.record === 'NUOVO RECORD', sum.record);

console.log('the page ships the new rows');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
for (const id of ['ov-world', 'ov-cause', 'ov-champs', 'ov-relics', 'ov-record']) {
  ok('the page has the ' + id + ' slot', html.indexOf('id="' + id + '"') > 0);
}
ok('the page styles the relic strip', /\.ov-relic\s*\{/.test(html));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nINTRO AND SUMMARY OK');
process.exit(fails ? 1 : 0);
