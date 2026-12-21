'use strict';

const { bootGame } = require('./harness');

let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name + '\n'); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '') + '\n'); }
}

console.log('legacy v1 save');
{
  const legacy = { shards: 340, weapon: 3, armor: 2, talents: { vigor: 2, force: 1 } };
  const h = bootGame({ seed: 7, storage: { 'azeroth.meta.v1': JSON.stringify(legacy) } });
  const m = h.dbg.meta;
  ok('shards survive', m.shards === 340, m.shards);
  ok('weapon and armour survive', m.weapon === 3 && m.armor === 2, m.weapon + '/' + m.armor);
  ok('talents survive', m.talents.vigor === 2 && m.talents.force === 1, JSON.stringify(m.talents));
  ok('new fields get defaults', m.pick === 'glaive' && m.unlocked.glaive === 1 && m.unlocked.chaos === 1);
  const rewritten = JSON.parse(h.win.localStorage.getItem('azeroth.meta.v1'));
  ok('save is rewritten at the current schema', rewritten.v === 3, rewritten.v);
  ok('a legacy save starts with no champion boons', !!rewritten.boons && Object.keys(rewritten.boons).length === 0,
    JSON.stringify(rewritten.boons));
}

console.log('corrupted save');
{
  const h = bootGame({ seed: 7, storage: { 'azeroth.meta.v1': '{"shards": 999, "weapon":' } });
  ok('boot survives a broken save', !!h.dbg && h.dbg.S.mode === 'hub', h.dbg && h.dbg.S.mode);
  ok('starts from a clean profile', h.dbg.meta.shards === 0, h.dbg.meta.shards);
  ok('raw data is kept for recovery',
    String(h.win.localStorage.getItem('azeroth.meta.corrupt') || '').indexOf('shards') >= 0);
}

console.log('untrusted values are clamped');
{
  const h = bootGame({ seed: 7, storage: {
      'azeroth.meta.v1': JSON.stringify({
        v: 2, shards: -50, weapon: 999, armor: -3,
        talents: { vigor: 99, nope: 4 }, unlocked: { soul: 1, fake: 1 }, pick: 'fake' })
    }
  });
  const m = h.dbg.meta;
  ok('negative shards clamped', m.shards === 0, m.shards);
  ok('weapon capped', m.weapon === h.dbg.armMax(), m.weapon);
  ok('armour clamped', m.armor === 0, m.armor);
  ok('talent capped at max', m.talents.vigor === 8, m.talents.vigor);
  ok('unknown talent dropped', m.talents.nope === undefined);
  ok('unknown weapon dropped', m.unlocked.fake === undefined);
  ok('valid unlock kept', m.unlocked.soul === 1);
  ok('invalid pick falls back', m.pick === 'glaive', m.pick);
}

console.log('export / import');
{
  const h = bootGame({ seed: 7, meta: { shards: 780, weapon: 4, armor: 5, talents: { greed: 3 }, unlocked: { glaive: 1, chaos: 1, soul: 1 }, pick: 'soul' } });
  const code = h.dbg.exportSave();
  ok('export is a save code', typeof code === 'string' && /^AZ[01]:/.test(code), code.slice(0, 6));
  h.dbg.meta.shards = 0;
  h.dbg.meta.pick = 'glaive';
  const err = h.dbg.importSave(code);
  ok('import succeeds', err === null, err);
  ok('shards restored', h.dbg.meta.shards === 780, h.dbg.meta.shards);
  ok('equipped weapon restored', h.dbg.meta.pick === 'soul', h.dbg.meta.pick);
  ok('talents restored', h.dbg.meta.talents.greed === 3, h.dbg.meta.talents.greed);
  ok('import rejects junk', h.dbg.importSave('not a save') !== null);
  ok('import rejects empty', h.dbg.importSave('') !== null);
}

console.log(fails === 0 ? 'ALL SAVE TESTS PASSED' : fails + ' FAILURES');
process.exit(fails === 0 ? 0 : 1);
