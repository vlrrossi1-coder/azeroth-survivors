'use strict';

const { bootGame } = require('./harness');

let fails = 0;
function ok(name, cond, extra) {
  if (cond) { console.log('  ok   ' + name); } else { fails++; console.log('  FAIL ' + name + (extra ? ' -> ' + extra : '')); }
}

function fakeAudio() {
  const stats = { osc: 0, started: 0, gains: [], ctx: null, freqs: [] };
  class Gain {
    constructor() {
      this.gain = { value: 1, setValueAtTime() {}, exponentialRampToValueAtTime() {} };
      this.connected = [];
    }
    connect(d) { this.connected.push(d); }
  }
  class Osc {
    constructor() {
      stats.osc++;
      this.type = 'sine';
      this.frequency = {
        setValueAtTime(f) { stats.freqs.push(f); },
        exponentialRampToValueAtTime(f) { stats.freqs.push(f); }
      };
    }
    connect() {}
    start() { stats.started++; }
    stop() {}
  }
  class Ctx {
    constructor() {
      this.state = 'running';
      this.currentTime = 0;
      this.destination = { name: 'speakers' };
      this.gains = [];
      stats.ctx = this;
    }
    createGain() { const g = new Gain(); this.gains.push(g); stats.gains.push(g); return g; }
    createOscillator() { return new Osc(); }
    resume() { this.state = 'running'; }
  }
  return { Ctx, stats };
}

const audio = fakeAudio();
const h = bootGame({ seed: 7, audio: audio.Ctx });
const dbg = h.dbg;
const ctx = audio.stats.ctx;

function run(seconds) {
  const steps = Math.round(seconds * 60);
  for (let i = 0; i < steps; i++) {
    ctx.currentTime += 1 / 60;
    h.step(1000 / 60);
    const lv = h.ids['levelup'];
    if (lv && !lv.classList.contains('hidden') && h.ids['cards'].children.length) {
      h.ids['cards'].children[0].click();
    }
  }
}

ok('the mixer starts with a real audio graph', dbg.audio().hasContext && !!audio.stats.ctx);
ok('master, music and effects buses exist', audio.stats.gains.length >= 3, String(audio.stats.gains.length));

ok('the crossroads plays its own theme', dbg.audio().track === 'hub', String(dbg.audio().track));
run(3);
const hubNotes = dbg.audio().notes;
ok('the hub theme schedules notes', hubNotes > 0, String(hubNotes));

dbg.setMix('music', 0);
const quiet = dbg.audio().gains.music;
dbg.setMix('music', 0.7);
ok('the music bus follows its slider', Math.abs(quiet) < 0.001 && dbg.audio().gains.music > 0.5, quiet + '/' + dbg.audio().gains.music);
ok('the mix is persisted', (h.win.localStorage.getItem('azeroth.mix') || '').indexOf('"music"') >= 0,
  String(h.win.localStorage.getItem('azeroth.mix')));

dbg.startRun('illidan', 'story');
ok('a run switches to the world theme', dbg.audio().track === 'w0', String(dbg.audio().track));
const beforeRun = dbg.audio().notes;
run(1.5);
ok('the world theme keeps scheduling', dbg.audio().notes > beforeRun, beforeRun + ' -> ' + dbg.audio().notes);

dbg.togglePause();
ok('pausing ducks the music', Math.abs(dbg.audio().gains.music - 0.7 * 0.35) < 0.01, String(dbg.audio().gains.music));
dbg.togglePause();
ok('resuming lifts it back', Math.abs(dbg.audio().gains.music - 0.7) < 0.01, String(dbg.audio().gains.music));

const champ = dbg.spawnChampion('maiev');
ok('a champion turns on the boss layer', dbg.audio().boss === true);
let hits = 0;
while (champ && champ.hp > 0 && !champ.dead && hits++ < 120) { dbg.hurtEnemy(champ, champ.maxHp); }
ok('the champion takes a sustained fight to kill', hits > 5, String(hits));
ok('killing the champion turns it off', dbg.audio().boss === false);

h.ids['audio'] && dbg.openAudio('hub');
ok('the mixer sheet lists its three channels', dbg.mixRowKeys().join(',') === 'music,sfx,master', dbg.mixRowKeys().join(','));
const slider = dbg.mixInput('sfx');
ok('every channel has a slider', !!slider);
if (slider) {
  slider.value = '20';
  slider.listeners.input.forEach((f) => f({}));
  ok('moving the slider changes the effects bus', Math.abs(dbg.audio().gains.sfx - 0.2) < 0.001, String(dbg.audio().gains.sfx));
  ok('the slider value is stored', Math.abs(dbg.audio().mix.sfx - 0.2) < 0.001, JSON.stringify(dbg.audio().mix));
}
dbg.closeAudio();
ok('closing the mixer returns to the crossroads', dbg.S.mode === 'hub', dbg.S.mode);

dbg.setMix('master', 1);
dbg.togglePause();
dbg.togglePause();
ok('the game never leaks a NaN note', Number.isFinite(dbg.audio().notes) && dbg.audio().notes > hubNotes);

const freqs = audio.stats.freqs;
const bad = freqs.filter((f) => !Number.isFinite(f) || f < 25 || f > 6000);
ok('every scheduled frequency is audible and finite', freqs.length >= 20 && bad.length === 0,
  freqs.length + ' notes, ' + bad.length + ' out of range');
const distinct = new Set(freqs.map((f) => Math.round(f)));
ok('the score uses a real spread of pitches', distinct.size >= 6, String(distinct.size));

console.log('ogni mondo ha la sua aria');
const tracks = dbg.tracks();
const worlds = ['w0', 'w1', 'w2', 'w3', 'w4'];
ok('five world themes exist', worlds.every((k) => tracks[k]), worlds.filter((k) => !tracks[k]).join(','));
const tex = worlds.map((k) => tracks[k].tex);
ok('every world names its texture', tex.every(Boolean), tex.join(','));
ok('the five textures are all different', new Set(tex).size === 5, tex.join(','));
ok('the tempo differs between worlds',
  new Set(worlds.map((k) => tracks[k].bpm)).size >= 4, worlds.map((k) => tracks[k].bpm).join(','));
for (const k of worlds) {
  const before = dbg.audio().notes;
  dbg.startRun('illidan', 'endless');
  dbg.S.stage = Number(k[1]);
  dbg.stageTheme(Number(k[1]));
  run(2.2);
  ok('the ' + k + ' theme schedules its own notes',
    dbg.audio().track === k && dbg.audio().notes > before,
    dbg.audio().track + ' ' + before + ' -> ' + dbg.audio().notes);
}

console.log(fails ? '\n' + fails + ' FAILURES' : '\nALL AUDIO TESTS PASSED');
process.exit(fails ? 1 : 0);
