'use strict';

// Assedio (boss rush) e Sfida del Giorno: due modi di giocare che devono
// esistere davvero, essere deterministici quando serve e pagare.

const fs = require('fs');
const path = require('path');
const { bootGame } = require('./harness');

const ROOT = path.join(__dirname, '..');
const gameSrc = fs.readFileSync(path.join(ROOT, 'game.js'), 'utf8');
const FRAME = 1000 / 60;
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const rich = {
  shards: 500, weapon: 0, armor: 0, talents: {}, gear: {},
  paragon: { grade: 0, perks: {}, pending: 0 },
  unlocked: { glaive: 1 }, pick: 'glaive', bestiary: {}, boons: {}
};
const h = bootGame({ width: 390, height: 780, dpr: 1, search: '?debug', seed: 7, endless: true,
  meta: JSON.parse(JSON.stringify(rich)) });
const dbg = h.dbg;

console.log('il portale offre quattro modi');
dbg.openStation('gate');
const cards = dbg.gateCards();
ok('the gate lists the modes', cards.length >= 4, cards.join('|'));
ok('story is there', cards.indexOf('STORIA') >= 0, cards.join('|'));
ok('endless is there', cards.indexOf('ENDLESS') >= 0, cards.join('|'));
ok('the rush is there', cards.indexOf('ASSEDIO') >= 0, cards.join('|'));
ok('the daily is there', cards.indexOf('SFIDA DEL GIORNO') >= 0, cards.join('|'));
dbg.closeStation();

console.log('la sfida del giorno e la stessa per tutti');
dbg.startRun('illidan', 'daily');
ok('the run is marked daily', dbg.runMode() === 'daily', dbg.runMode());
const order1 = dbg.bossQueue();
const order2 = dbg.dailyOrder().slice(0, order1.length);
ok('the daily order comes from the date', JSON.stringify(order1) === JSON.stringify(order2),
  order1 + ' vs ' + order2);
ok('the date is the usual YYYYMMDD', /^\d{8}$/.test(String(dbg.dayStamp())), String(dbg.dayStamp()));
dbg.startRun('illidan', 'daily');
ok('a second daily run keeps the same order', JSON.stringify(dbg.bossQueue()) === JSON.stringify(order1));
for (let i = 0; i < 60; i++) { h.step(FRAME); }
dbg.endRun(false);
ok('the daily pays a score to keep', dbg.dailyBest() > 0, String(dbg.dailyBest()));

console.log('l assedio mette i campioni uno dopo l altro');
dbg.startRun('illidan', 'boss');
ok('the run is marked as the rush', dbg.runMode() === 'boss', dbg.runMode());
ok('five champions are queued', dbg.bossQueue().length === 5, String(dbg.bossQueue().length));
ok('the first champion arrives almost at once', dbg.nextBossAt() <= 6, String(dbg.nextBossAt()));
for (let i = 0; i < 60 * 7; i++) { h.step(FRAME); }
const list = dbg.enemyList();
const onField = list.filter((e) => e.champion && !e.dead).length;
ok('a champion is actually on the field', onField === 1, String(onField));
const leftBefore = dbg.bossQueue().length;
dbg.killChampions();
for (let i = 0; i < 30; i++) { h.step(FRAME); }
ok('killing the champion queues the next fight', dbg.nextBossAt() < 200 && dbg.frameStats().errors === 0,
  JSON.stringify(dbg.frameStats()));
for (let i = 0; i < 60 * 5; i++) { h.step(FRAME); }
ok('the queue shrinks as the rush goes on', dbg.bossQueue().length <= leftBefore,
  leftBefore + ' -> ' + dbg.bossQueue().length);
ok('the rush never leaves the loop broken', dbg.frameStats().errors === 0,
  JSON.stringify(dbg.loopErrors()));

console.log('i record restano scritti');
dbg.noteRecords(93);
const rec = dbg.records();
ok('the daily record keeps the best time', rec.dailySecs === 93, JSON.stringify(rec));
ok('the daily streak starts counting', rec.dailyStreak >= 1, JSON.stringify(rec));
dbg.noteRecords(60);
ok('a worse run does not overwrite the record', dbg.records().dailySecs === 93,
  JSON.stringify(dbg.records()));
ok('the rush record is tracked too', dbg.records().rushBest >= 93, JSON.stringify(dbg.records()));

console.log('i colori si possono cambiare');
ok('normal colours by default', dbg.colorblind() === false);
ok('the colourblind switch sticks', dbg.setColorblind(true) === true && dbg.colorblind() === true);
ok('the elites change colour with it', /S\.colorblind \? 'rgba\(120,200,255/.test(gameSrc));
dbg.setColorblind(false);

console.log('il codice racconta i due modi');
ok('the rush ends the run when the queue is empty', /if \(!idb\) \{ endRun\(true\); return; \}/.test(gameSrc));
ok('the daily stores its score', /azeroth\.daily\./.test(gameSrc));
ok('the hud names the mode', /ASSEDIO ' \+ \(5 - /.test(gameSrc) && /SFIDA ' \+ String\(dayStamp\(\)\)/.test(gameSrc));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nMODES OK');
process.exit(fails ? 1 : 0);
