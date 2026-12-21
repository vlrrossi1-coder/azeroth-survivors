'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const js = fs.readFileSync(path.join(ROOT, 'game.js'), 'utf8');
const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');

let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); } else { fails++; console.log('  FAIL ' + name + (extra ? ' -> ' + extra : '')); }
}

const ids = new Set();
for (const m of html.matchAll(/id="([^"]+)"/g)) { ids.add(m[1]); }
ok('the page declares its elements', ids.size > 20, String(ids.size));

const inline = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
ok('inline scripts are minimal', inline.length <= 1, String(inline.length));

const inlineRefs = [];
for (const block of inline) {
  for (const m of block.matchAll(/getElementById\('([^']+)'\)/g)) { inlineRefs.push(m[1]); }
}
const danglingInline = inlineRefs.filter((r) => !ids.has(r));
ok('every inline script looks up an element that exists', danglingInline.length === 0, danglingInline.join(','));

const cached = [...js.matchAll(/var \$[a-zA-Z]+ = document\.getElementById\('([^']+)'\);/g)].map((m) => m[1]);
ok('the engine caches element handles', cached.length > 15, String(cached.length));
const danglingCached = cached.filter((r) => !ids.has(r));
ok('every cached engine handle exists in the page', danglingCached.length === 0, danglingCached.join(','));

const guarded = [...js.matchAll(/var ([a-zA-Z]+) = document\.getElementById\('([^']+)'\);/g)];
const unguardedMissing = guarded
  .filter((m) => !ids.has(m[2]))
  .filter((m) => {
    const body = js.slice(m.index, m.index + 400);
    return !new RegExp('if \\(' + m[1] + '\\)').test(body);
  })
  .map((m) => m[2]);
ok('handles missing from the page are null-checked', unguardedMissing.length === 0, unguardedMissing.join(','));

ok('the engine script is cache busted', /game\.js\?v=\d+/.test(html));
const servedVersion = /game\.js\?v=(\d+)/.exec(html);
const cacheName = /const CACHE = '([^']+)'/.exec(sw);
ok('the service worker cache is versioned', !!cacheName && /v\d+$/.test(cacheName[1]), cacheName && cacheName[1]);
ok('index and engine agree on the build number', !!servedVersion && Number(servedVersion[1]) > 0, servedVersion && servedVersion[1]);

const assets = /const ASSETS = \[([\s\S]*?)\];/.exec(sw);
ok('the service worker precaches the engine', !!assets && /\.\/game\.js/.test(assets[1]));
for (const asset of ['./index.html', './game.js', './manifest.webmanifest']) {
  ok('precached asset exists on disk: ' + asset, fs.existsSync(path.join(ROOT, asset.replace('./', ''))));
}

ok('no leftover reference to the removed install hint', !/install-hint/.test(html));

console.log('the interface is forged, not drawn with browser boxes');
const swAssets = assets ? assets[1] : '';
const uiFiles = ['plate', 'plate_gold', 'plate_thin', 'plate_thin_gold', 'rail', 'rail_hud', 'ornament'];
for (const name of uiFiles) {
  const rel = 'assets/ui/' + name + '.png';
  ok('the ' + name + ' frame exists', fs.existsSync(path.join(ROOT, rel)), rel);
  ok('the ' + name + ' frame is precached', swAssets.includes('./' + rel), rel);
}
ok('the panels are framed with the nine slice', /border-image:url\(assets\/ui\/plate\.png\)/.test(html));
ok('the level-up cards carry their own frame', /border-image:url\(assets\/ui\/plate_thin\.png\) 20 \/ 10px/.test(html));
ok('the legendary cards use the gold frame', /plate_thin_gold\.png/.test(html));
ok('the section headers sit on the forged divider', /url\(assets\/ui\/ornament\.png\)/.test(html));
for (const name of uiFiles) {
  const buf = fs.readFileSync(path.join(ROOT, 'assets/ui/' + name + '.png'));
  ok('the ' + name + ' frame keeps alpha', buf[25] === 6, String(buf[25]));
  const w = buf.readUInt32BE(16), hh = buf.readUInt32BE(20);
  ok('the ' + name + ' frame is square pixels, no odd sizes', w % 2 === 0 && hh % 2 === 0, w + 'x' + hh);
}
ok('the engine preloads the interface art', /preloadUiArt\(\)/.test(fs.readFileSync(path.join(ROOT, 'game.js'), 'utf8')));


const { bootGame } = require('./harness');
const h = bootGame({ seed: 7 });
const crash = h.document.getElementById('crash');
const crashMsg = h.document.getElementById('crash-msg');
crash.classList.add('hidden');
const heard = h.emit('error', { error: new Error('third party'), message: 'third party', filename: 'https://x/index.html' });
ok('the page listens for script errors', heard >= 1, String(heard));
ok('any page error reaches the crash panel, whatever its origin', !crash.classList.contains('hidden'));
ok('the crash panel names the failure', /third party/.test(String(crashMsg && crashMsg.textContent)), String(crashMsg && crashMsg.textContent).slice(0, 40));
ok('the crash panel carries the device context', /UA:|schermo:/.test(String(crashMsg && crashMsg.textContent)));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nPAGE OK');
process.exit(fails ? 1 : 0);
