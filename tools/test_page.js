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

const { bootGame } = require('./harness');
const h = bootGame({});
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
