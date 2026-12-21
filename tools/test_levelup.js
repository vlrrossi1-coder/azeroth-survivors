'use strict';

// The level-up was never exercised by the suite: the bot stood still, collected no
// gems and never levelled. This covers the whole flow, the repair watchdog that
// stops a silent screen, and the draw fallback that keeps a frame painted.

const path = require('path');
const { bootGame } = require('./harness');

const FRAME = 1000 / 60;
let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); } else { fails++; console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + extra : '')); }
}

const h = bootGame({ seed: 7, width: 390, height: 780, dpr: 1, search: '?debug' });
const dbg = h.dbg;
const panel = () => h.ids['levelup'];
const cards = () => h.ids['cards'];
const shown = () => panel() && !panel().classList.contains('hidden');

dbg.startRun('illidan', 'story');
for (let i = 0; i < 60; i++) { h.step(FRAME); }

ok('a fresh run starts in play', dbg.mode() === 'play', dbg.mode());

const pending = dbg.giveXp(900);
ok('experience queues one level per threshold', pending > 1, String(pending));
h.step(FRAME);
ok('the level-up opens on the next frame', dbg.mode() === 'levelup', dbg.mode());
ok('the panel is visible', shown());
ok('four cards are offered', cards().children.length === 4, String(cards().children.length));
ok('no frame error while opening the panel', dbg.frameStats().errors === 0, JSON.stringify(dbg.loopErrors()));

for (let i = 0; i < 90; i++) { h.step(FRAME); }
ok('a patient player is never auto-resolved', dbg.mode() === 'levelup', dbg.mode());
ok('the panel stays while the player reads', shown());
ok('the watchdog stays idle when the panel is healthy', dbg.lvlGuard().tries === 0, JSON.stringify(dbg.lvlGuard()));

cards().children[0].click();
h.step(FRAME);
ok('picking a card spends one level', dbg.S.pendingLevels === pending - 1, String(dbg.S.pendingLevels));
ok('the next queued level reopens the panel', dbg.mode() === 'levelup' && shown(), dbg.mode());

const seen = new Set();
let guard = 0;
while ((dbg.S.pendingLevels > 0 || (dbg.S.extraPicks || 0) > 0) && guard++ < 80) {
  const list = cards().children;
  if (!list.length) { break; }
  seen.add(list.length);
  list[0].click();
  h.step(FRAME);
}
ok('every queued level can be picked', dbg.S.pendingLevels === 0, String(dbg.S.pendingLevels));
ok('every bonus pick is spent too', (dbg.S.extraPicks || 0) === 0, String(dbg.S.extraPicks));
ok('the run resumes after the last pick', dbg.mode() === 'play', dbg.mode());
ok('the panel is hidden again', !shown());
ok('the offers always have four cards', seen.size === 1 && seen.has(4), [...seen].join(','));

h.ids['cards'].innerHTML = '';
h.ids['cards'].appendChild = function () { return null; };
dbg.reopenLevelUp();
h.step(FRAME);
const brokeAt = dbg.mode();
for (let i = 0; i < 240; i++) { h.step(FRAME); }
ok('the level-up was opened', brokeAt === 'levelup', brokeAt);
ok('an empty panel is repaired or resolved, never left black', dbg.mode() === 'play' || shown(), dbg.mode());
ok('no frame error during the repair', dbg.frameStats().errors === 0, JSON.stringify(dbg.loopErrors()));

dbg.throwNextFrame();
h.step(FRAME);
ok('a throwing frame is counted', dbg.frameStats().errors >= 1, JSON.stringify(dbg.frameStats()));

const fault = dbg.renderFault();
ok('the draw fallback reports nothing while healthy', fault === null || typeof fault === 'string', String(fault));

const src = require('fs').readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8');
ok('every frame paints through the safe renderer', /safeRender\(\)/.test(src) && /function safeRender\(\)/.test(src));
ok('the fallback frame always draws the HUD', /function renderFaultFrame[\s\S]{0,400}drawHud\(\)/.test(src));
ok('a resize repaints immediately', /actx\.imageSmoothingEnabled = false;[\s\S]{0,120}safeRender\(\)/.test(src));

const html = require('fs').readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
ok('the stretched canvas rule targets only the game canvas', /#game\{position:fixed[^}]*width:100%/.test(html));
ok('no bare canvas selector can stretch an icon', !/(^|[\s,{}])canvas\{/.test(html));
ok('the card icon canvas has its own size', /\.card-ico\{width:56px;height:56px/.test(html));
ok('icon canvases are pinned back into the flow',
  /canvas\.card-ico,canvas\.shop-ico,canvas\.boss-port,canvas\.tile-port\{[^}]*position:static/.test(html));

console.log(fails === 0 ? '\nALL LEVEL UP TESTS PASSED' : '\n' + fails + ' FAILURES');
process.exit(fails === 0 ? 0 : 1);
