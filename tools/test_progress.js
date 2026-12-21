'use strict';

// Progression model: the run has a real level ladder (60), a fixed build of six
// abilities and four talents, abilities to level 12, and the Ascension only after
// the cap, with a "don't ask again" switch.

const { bootGame } = require('./harness');

const FRAME = 1000 / 60;
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const h = bootGame({ seed: 7, width: 390, height: 780, dpr: 1, search: '?debug' });
const dbg = h.dbg;
const cards = h.ids['cards'];

function step(n) {
  for (let i = 0; i < n; i++) {
    h.step(FRAME);
    if (dbg.S.mode === 'levelup') {
      if (cards.children.length) { cards.children[0].click(); }
    }
  }
}

function clickCards(max) {
  let guard = 0;
  while (dbg.S.mode === 'levelup' && guard++ < (max || 40)) {
    if (!cards.children.length) { break; }
    cards.children[0].click();
    h.step(FRAME);
  }
}

dbg.startRun('illidan', 'story');
step(4);

console.log('the ladder has a visible cap and a fixed build');
const start = dbg.levelInfo();
ok('levels run to sixty', start.max === 60, JSON.stringify(start));
ok('six ability slots', start.weaponSlots === 6, String(start.weaponSlots));
ok('four talent slots', start.passiveSlots === 4, String(start.passiveSlots));
ok('a run starts at level one', start.lvl === 1, String(start.lvl));

console.log('abilities grow to twelve');
const weapons = dbg.weapons();
const maxSeen = Object.keys(weapons).map((k) => weapons[k].max);
ok('every ability reaches level twelve', maxSeen.every((m) => m === 12), maxSeen.join(','));

console.log('the pool respects the slots');
dbg.fillBuild();
const filled = dbg.levelInfo();
ok('six abilities are held', filled.weapons === 6, String(filled.weapons));
ok('four talents are held', filled.passives === 4, String(filled.passives));
dbg.startRun('illidan', 'story');
step(4);
dbg.fillBuild();
const pool = dbg.pool();
ok('no seventh ability is offered', pool.filter((p) => p.indexOf('w:') === 0).length === 0, pool.join(','));
ok('no fifth talent is offered', pool.filter((p) => p.indexOf('p:') === 0).length === 0, pool.join(','));
ok('the ascension stays hidden before the cap', pool.every((p) => p.indexOf('boon:') !== 0),
  'lvl ' + dbg.levelInfo().lvl + ' pool ' + pool.join(','));

console.log('the ascension appears only at the cap');
dbg.setLevel(60);
const capped = dbg.levelInfo();
ok('the cap is reached', capped.cap === true, JSON.stringify(capped));
const capPool = dbg.pool();
ok('a maxed build at the cap offers only the ascension',
  capPool.length === 1 && capPool[0] === 'boon:ascend', capPool.join(','));
const cost1 = dbg.ascendCost();
ok('each ascension costs more than the last', cost1 > 0, String(cost1));

console.log('the ascension asks nicely, then stops asking');
dbg.setAutoAscend(false);
dbg.giveXp(dbg.ascendCost() + 5);
h.step(FRAME);
ok('the card screen opens for the ascension', dbg.S.mode === 'levelup', dbg.S.mode);
const opts = dbg.options();
ok('the offered card is the ascension', opts.length === 1 && opts[0].indexOf('boon:ascend') === 0,
  opts.join(','));
ok('the card carries the next grade', opts.length === 1 && /:1$/.test(opts[0]), opts.join(','));
cards.children[0].click();
h.step(FRAME);
const afterOne = dbg.levelInfo();
ok('the grade went up by one', afterOne.ascend === 1, String(afterOne.ascend));
ok('the next ascension costs more', dbg.ascendCost() > cost1,
  cost1 + ' -> ' + dbg.ascendCost());

dbg.setAutoAscend(true);
const beforeAuto = dbg.levelInfo().ascend;
dbg.giveXp(dbg.ascendCost() + 5);
h.step(FRAME);
const afterAuto = dbg.levelInfo();
ok('with the switch on the game stops asking', dbg.S.mode !== 'levelup', dbg.S.mode);
ok('the grade still grows', afterAuto.ascend === beforeAuto + 1,
  beforeAuto + ' -> ' + afterAuto.ascend);

console.log('the switch is remembered in the save');
ok('the save keeps the choice', dbg.meta.autoAscend === true, String(dbg.meta.autoAscend));
const round = dbg.exportSave();
ok('a save round trip keeps it', dbg.importSave(round) === null, 'import failed');
ok('the reloaded save still has the switch', dbg.meta.autoAscend === true, String(dbg.meta.autoAscend));

console.log('level ups stay quiet and readable');
dbg.startRun('illidan', 'story');
step(4);
dbg.giveXp(dbg.xpCurve().slice(0, 1).reduce((a, b) => a + b, 0));
h.step(FRAME);
ok('a level up opens the card screen', dbg.S.mode === 'levelup', dbg.S.mode);
ok('four choices, never more', cards.children.length === 4, String(cards.children.length));
clickCards();
ok('the run resumes after the pick', dbg.S.mode === 'play', dbg.S.mode);

ok('the loop stayed clean', dbg.frameStats().errors === 0, JSON.stringify(dbg.frameStats()));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nPROGRESSION OK');
process.exit(fails ? 1 : 0);
