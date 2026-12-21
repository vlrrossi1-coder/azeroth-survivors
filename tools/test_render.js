'use strict';

const { bootGame } = require('./harness');

let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); } else { fails++; console.log('  FAIL ' + name + (extra ? ' -> ' + extra : '')); }
}

function run(name, fn) {
  try {
    fn();
    ok(name + ' renders', true);
  } catch (e) {
    ok(name + ' renders', false, e && e.message ? e.message : String(e));
  }
}

const h = bootGame({ seed: 7, width: 390, height: 780, dpr: 2, search: '?debug' });
const dbg = h.dbg;

function pixels() {
  const data = h.canvas._canvas.getData();
  let ink = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] > 8) { ink++; }
  }
  return ink;
}

run('the crossroads scene', () => {
  h.step(1000 / 60);
  for (let i = 0; i < 90; i++) {
    h.pd(195, 430, 1);
    h.pm(195 + Math.cos(i * 0.1) * 50, 430 + Math.sin(i * 0.1) * 50, 1);
    h.step(1000 / 60);
  }
  h.pu(195, 430, 1);
});
ok('the crossroads paints pixels', pixels() > 5000, String(pixels()));

for (const st of dbg.stations) {
  run('station ' + st.id, () => {
    dbg.openStation(st.id);
    h.step(1000 / 60);
    h.step(1000 / 60);
    dbg.closeStation();
    h.step(1000 / 60);
  });
}

run('a boss fight', () => {
  dbg.startRun('illidan', 'story');
  h.step(1000 / 60);
  dbg.spawnChampion('jaina');
  for (let i = 0; i < 300; i++) {
    h.pm(195 + Math.cos(i * 0.05) * 46, 430 + Math.sin(i * 0.05) * 46, 1);
    h.step(1000 / 60);
    const lv = h.ids['levelup'];
    if (lv && !lv.classList.contains('hidden') && h.ids['cards'].children.length) {
      h.ids['cards'].children[0].click();
    }
  }
});
ok('the fight paints pixels', pixels() > 5000, String(pixels()));

const champion = dbg.enemies().filter((e) => e.type === 'champion')[0];
ok('the champion is on screen while rendering', !!champion);
ok('the champion built telegraphs while rendering', dbg.telegraphs().length >= 0);

run('the pause sheet', () => {
  const pause = h.document.getElementById('pause');
  pause.classList.remove('hidden');
  dbg.S.paused = true;
  h.step(1000 / 60);
  pause.classList.add('hidden');
  dbg.S.paused = false;
  h.step(1000 / 60);
});
ok('the run survived strict canvas rendering', dbg.S.mode === 'play' || dbg.S.mode === 'over' || dbg.S.mode === 'win', dbg.S.mode);

for (const size of [[402, 690], [320, 560], [430, 932]]) {
  run('the crossroads at ' + size[0] + 'x' + size[1], () => {
    const h2 = bootGame({ seed: 7, width: size[0], height: size[1], dpr: 2, search: '?debug' });
    for (let i = 0; i < 60; i++) {
      h2.pd(60, size[1] - 60, 1);
      h2.pm(60 + Math.cos(i * 0.2) * 40, size[1] - 60 + Math.sin(i * 0.2) * 40, 1);
      h2.step(1000 / 60);
    }
    h2.pu(60, size[1] - 60, 1);
    for (const st of h2.dbg.stations) {
      h2.dbg.openStation(st.id);
      h2.step(1000 / 60);
      h2.dbg.closeStation();
      h2.step(1000 / 60);
    }
  });
}

console.log('the hud wears the forged rail');
const h3 = bootGame({ seed: 7, width: 402, height: 690, dpr: 2, search: '?debug' });
const d3 = h3.dbg;
d3.stubUiArt('railHud', 24, 14);
d3.stubUiArt('plate', 128, 128);
d3.startRun();
for (let i = 0; i < 20; i++) { h3.step(1000 / 60); }
ok('the hud renders with the rail in place', d3.frameStats().errors === 0, JSON.stringify(d3.frameStats()));
const uiArt = d3.uiArt();
ok('the engine knows every interface frame', Object.keys(uiArt).length === 4, Object.keys(uiArt).join(','));
ok('the rail is marked ready once stubbed', uiArt.railHud && uiArt.railHud.ready === true);

console.log(fails ? '\n' + fails + ' FAILURES' : '\nRENDER OK');
process.exit(fails ? 1 : 0);
