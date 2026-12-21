'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name + '\n'); }
  else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '') + '\n'); }
}

const iconsJs = fs.readFileSync(path.join(ROOT, 'assets/icons/icons.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(iconsJs, sandbox, { filename: 'icons.js' });
const icons = sandbox.window.AZ_ICONS || {};
const cats = sandbox.window.AZ_ICON_CATEGORY || {};
const keys = Object.keys(icons);

console.log('icon registry');
ok('50 icons registered', keys.length === 50, keys.length);
ok('every icon has a category', keys.every((k) => cats[k]), keys.filter((k) => !cats[k]).join(','));
ok('no CDN url at runtime', !/https?:\/\//.test(iconsJs.replace(/^\s*\/\/.*$/gm, '')));

const byCat = {};
for (const k of keys) { byCat[cats[k]] = (byCat[cats[k]] || 0) + 1; }
ok('7 abilities', byCat.ability === 7, byCat.ability);
ok('7 weapons', byCat.weapon === 7, byCat.weapon);
ok('9 passives', byCat.passive === 9, byCat.passive);
ok('7 evolutions', byCat.evolution === 7, byCat.evolution);
ok('20 relics', byCat.relic === 20, byCat.relic);

console.log('files on disk');
let badFile = null, totalBytes = 0;
for (const k of keys) {
  const abs = path.join(ROOT, icons[k]);
  if (!fs.existsSync(abs)) { badFile = icons[k]; break; }
  const buf = fs.readFileSync(abs);
  totalBytes += buf.length;
  const png = buf[0] === 0x89 && buf.slice(1, 4).toString() === 'PNG';
  const w = buf.readUInt32BE(16);
  const h = buf.readUInt32BE(20);
  const alpha = buf[25] === 6;
  if (!png || !alpha || w !== 64 || h !== 64 || buf.length < 600) { badFile = icons[k]; break; }
}
ok('all files exist as 64 px PNG with alpha', !badFile, badFile);
ok('every icon stays small', keys.every((k) => fs.readFileSync(path.join(ROOT, icons[k])).length < 16 * 1024));
ok('no duplicate files', new Set(keys.map((k) => icons[k])).size === keys.length);
console.log('  total ' + Math.round(totalBytes / 1024) + ' KB\n');

console.log('engine coverage');
const game = fs.readFileSync(path.join(ROOT, 'game.js'), 'utf8');
function block(name) {
  const i = game.indexOf('var ' + name + ' = {');
  return game.slice(i, game.indexOf('\n  };', i));
}
const weaponIds = [...block('WEAPONS').matchAll(/^    ([a-z]+): \{/gm)].map((m) => m[1]);
const passiveIds = [...block('PASSIVES').matchAll(/^    ([a-z]+): \{/gm)].map((m) => m[1]);
const rackBlock = block('RACK');
const rackIcons = [...rackBlock.matchAll(/icon: '([a-zA-Z]+)'/g)].map((m) => m[1]);
const rackIds = [...rackBlock.matchAll(/^    ([a-z]+): \{/gm)].map((m) => m[1]);

ok('every ability has an icon', weaponIds.every((id) => icons[id]), weaponIds.filter((id) => !icons[id]).join(','));
ok('every passive has an icon', passiveIds.every((id) => icons[id]), passiveIds.filter((id) => !icons[id]).join(','));
ok('every weapon icon exists', rackIcons.every((id) => icons[id]), rackIcons.filter((id) => !icons[id]).join(','));
ok('every ability has an evolution icon',
  weaponIds.every((id) => icons['evo_' + id]), weaponIds.filter((id) => !icons['evo_' + id]).join(','));
ok('seven equippable weapons', rackIds.length === 7, rackIds.join(','));
ok('sulfuras uses consecration',
  /light: \{ name: 'Sulfuras', rarity: 'legendary', ability: 'conse'/.test(rackBlock));

const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/icons/registry.json'), 'utf8'));
ok('registry matches runtime list', reg.count === keys.length, reg.count);
ok('registry provenance is our own forge',
  reg.icons.every((i) => i.source === 'forged' && i.generator === 'tools/forge/icons.py'),
  reg.icons.map((i) => i.source).filter((v) => v !== 'forged').join(','));
ok('registry records no third party assets', !/zamimg|blizzard/i.test(JSON.stringify(reg)));
ok('registry matches the files on disk', reg.icons.every((i) => fs.existsSync(path.join(ROOT, i.file))));
ok('registry keeps the 64 px contract', reg.icons.every((i) => i.width === 64 && i.height === 64));

console.log(fails === 0 ? 'ALL ICON TESTS PASSED' : fails + ' FAILURES');
process.exit(fails === 0 ? 0 : 1);
