#!/usr/bin/env python3
"""Rebuilds game.js: committed main + descriptions patch + hub scene wiring."""
import shutil

GAME = '/workspace/azeroth-survivors/game.js'
HUB = '/tmp/hub_recovered.js'

shutil.copyfile('/tmp/game_main.js', GAME)
s = open(GAME).read()
hub = open(HUB).read()


def rep(old, new):
    global s
    assert s.count(old) == 1, 'anchor not unique/missing: ' + old[:70]
    s = s.replace(old, new, 1)


# ---------------- weapon rack: dedicated icons + descriptions
rep("""    glaive: { name: 'Warglaive del Traditore', ability: 'glaive', icon: 'glaive', hp: 160, speed: 166, cost: 0,
      desc: 'Le lame inseguono e tornano indietro' },
    chaos: { name: 'Spada del Caos', ability: 'whirlwind', icon: 'whirlwind', hp: 200, speed: 152, cost: 0,
      desc: 'Turbine: massacro da vicino, molta vita' },
    flame: { name: 'Bastone della Fiamma', ability: 'fireball', icon: 'fireball', hp: 145, speed: 174, cost: 120,
      desc: 'Esplosioni a distanza, piu veloce' },
    moon: { name: 'Luna Argentea', ability: 'holynova', icon: 'holynova', hp: 156, speed: 164, cost: 160,
      desc: 'Ondate che spazzano i gruppi' },
    void: { name: 'Tomo del Vuoto', ability: 'chain', icon: 'chain', hp: 150, speed: 160, cost: 200,
      desc: 'Fulmini che rimbalzano tra i nemici' },
    soul: { name: 'Falce dell Anima', ability: 'shadow', icon: 'shadow', hp: 150, speed: 170, cost: 200,
      desc: 'Dardi perforanti a lunga gittata' }""",
    """    glaive: { name: 'Warglaive del Traditore', ability: 'glaive', icon: 'wblade', hp: 160, speed: 166, cost: 0,
      desc: 'Lame che inseguono e tornano: equilibrato, perdona gli errori.' },
    chaos: { name: 'Spada del Caos', ability: 'whirlwind', icon: 'wblade', hp: 200, speed: 152, cost: 0,
      desc: 'Turbine attorno a te. Tanta vita, poco raggio: devi stargli addosso.' },
    flame: { name: 'Bastone della Fiamma', ability: 'fireball', icon: 'wflame', hp: 145, speed: 174, cost: 120,
      desc: 'Orbe che esplode. Il piu veloce, ma fragile: vivi a distanza.' },
    moon: { name: 'Luna Argentea', ability: 'holynova', icon: 'wmoon', hp: 156, speed: 164, cost: 160,
      desc: 'Ondate che si espandono: pulisci i gruppi senza mirare.' },
    void: { name: 'Tomo del Vuoto', ability: 'chain', icon: 'wtome', hp: 150, speed: 160, cost: 200,
      desc: 'Fulmini che saltano di nemico in nemico: forte contro le orde.' },
    soul: { name: 'Falce dell Anima', ability: 'shadow', icon: 'wscythe', hp: 150, speed: 170, cost: 200,
      desc: 'Dardi perforanti a lunga gittata: colpisci intere file.' }""")

for old, new in [
    ("desc: 'Lame fel che tornano indietro' }", "desc: 'Lame che inseguono il nemico piu vicino e tornano indietro trapassando la fila.' }"),
    ("desc: 'Esplode a impatto, danno ad area' }", "desc: 'Orbe infuocato che esplode a impatto: danno ad area.' }"),
    ("desc: 'Colpisce tutti intorno a te' }", "desc: 'Turbine di lame attorno a te: colpisce tutti i nemici vicini.' }"),
    ("desc: 'Ondata di luce che si espande' }", "desc: 'Ondata di luce che si espande e travolge i gruppi.' }"),
    ("desc: 'Rimbalza tra i nemici vicini' }", "desc: 'Fulmine che salta da un nemico all altro: il danno cala a ogni salto.' }"),
    ("desc: 'Perfora la fila dei nemici' }", "desc: 'Dardo d ombra che perfora la fila senza fermarsi.' }"),
    ("desc: 'Terra sacra che brucia a lungo' }", "desc: 'Terra consacrata: brucia chiunque ci passi sopra per 4 secondi.' }"),
    ("desc: '+12% danno' }", "desc: '+12% danno a tutte le abilita' }"),
    ("desc: '-8% ricarica' }", "desc: '-8% tempo di ricarica delle abilita' }"),
    ("desc: '+10% area' }", "desc: '+10% area di tutti gli effetti' }"),
    ("desc: '+7% movimento' }", "desc: '+7% velocita di movimento' }"),
    ("desc: '+25% raccolta XP' }", "desc: '+25% raggio di raccolta delle gemme' }"),
    ("desc: '+20 vita massima' }", "desc: '+20 vita massima' }"),
    ("desc: '+12% esperienza' }", "desc: '+12% esperienza raccolta' }"),
    ("desc: '+0.7 vita/s (base 0.35)' }", "desc: '+0.7 vita al secondo (la base di Illidan e 0.35)' }"),
]:
    if s.count(old) == 1:
        s = s.replace(old, new, 1)

# ---------------- hub DOM refs
rep("""  var $start = document.getElementById('start');""",
    """  var $station = document.getElementById('station');
  var $stTitle = document.getElementById('st-title');
  var $stSub = document.getElementById('st-sub');
  var $stIco = document.getElementById('st-ico');
  var $stBody = document.getElementById('st-body');
  var $stClose = document.getElementById('st-close');""")

rep("""  var $shopRack = document.getElementById('shop-rack');
  var $shopWeapons = document.getElementById('shop-weapons');
  var $shopArmor = document.getElementById('shop-armor');
  var $shopFountain = document.getElementById('shop-fountain');
""", "")

rep("""    mode: 'menu',""", """    mode: 'hub',""")

rep("""    $start.classList.add('hidden');
    $over.classList.add('hidden');
    $levelup.classList.add('hidden');
    initAudio();""",
    """    $station.classList.add('hidden');
    $over.classList.add('hidden');
    $levelup.classList.add('hidden');
    HUB.open = null;
    initAudio();""")

rep("""      refreshEndlessButton();
    renderHub();
    }""",
    """      refreshEndlessButton();
    }""")
rep("""    if ($ovShards) { $ovShards.textContent = '+' + S.lastGain; }
    renderHub();
    $ovBest.textContent = fmtTime(best);""",
    """    if ($ovShards) { $ovShards.textContent = '+' + S.lastGain; }
    $ovBest.textContent = fmtTime(best);""")

s = s.replace("""      saveMeta();
      renderHub();
      sfx.pick();""", """      saveMeta();
      renderStation(HUB.open);
      sfx.pick();""")
s = s.replace("""        saveMeta();
        renderHub();
        sfx.pick();""", """        saveMeta();
        renderStation(HUB.open);
        sfx.pick();""")

start = s.index("  function renderHub() {")
end = s.index("  function refreshEndlessButton() {")
s = s[:start] + hub.rstrip() + "\n\n" + s[end:]

rep("""  var startBtns = document.querySelectorAll('[data-cls]');
  for (var bi = 0; bi < startBtns.length; bi++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-mode') || 'story';
        if (mode === 'endless' && !endlessUnlocked) { return; }
        startRun(btn.getAttribute('data-cls'), mode);
      });
    })(startBtns[bi]);
  }

  $over.addEventListener('click', function () {
    if (S.mode === 'over' || S.mode === 'win') {
      $over.classList.add('hidden');
      $start.classList.remove('hidden');
      renderHub();
      S.mode = 'menu';
    }
  });""",
    """  if ($stClose) { $stClose.addEventListener('click', closeStation); }

  $over.addEventListener('click', function () {
    if (S.mode === 'over' || S.mode === 'win') {
      hubRespawn();
    }
  });""")

rep("""    if (S.hitstop > 0 && S.mode === 'play') {""",
    """    if (S.mode === 'hub') { updateHub(dt); }
    if (S.hitstop > 0 && S.mode === 'play') {""")

rep("""  function render() {
    g2.setTransform(1 / ART, 0, 0, 1 / ART, 0, 0);""",
    """  function render() {
    if (S.mode === 'hub' || S.mode === 'station') {
      renderHubWorld();
      return;
    }
    g2.setTransform(1 / ART, 0, 0, 1 / ART, 0, 0);""")

rep("""  cv.addEventListener('pointerdown', function (ev) {
    if (S.mode !== 'play') { return; }
    ev.preventDefault();""",
    """  cv.addEventListener('pointerdown', function (ev) {
    if (S.mode === 'hub') {
      ev.preventDefault();
      var hitSt = hubTapStation(ev.clientX, ev.clientY);
      if (hitSt) {
        HUB.x = hitSt.ax;
        HUB.y = hitSt.ay + 44;
        openStation(hitSt.id);
        return;
      }
      joystick.active = true;
      joystick.id = ev.pointerId;
      joystick.ox = ev.clientX;
      joystick.oy = ev.clientY;
      joystick.x = ev.clientX;
      joystick.y = ev.clientY;
      return;
    }
    if (S.mode !== 'play') { return; }
    ev.preventDefault();""")

rep("""  window.addEventListener('keydown', function (ev) { keys[ev.key] = true; });""",
    """  window.addEventListener('keydown', function (ev) {
    keys[ev.key] = true;
    if (S.mode === 'hub' && (ev.key === 'e' || ev.key === 'E' || ev.key === 'Enter' || ev.key === ' ')) {
      hubInteract();
    } else if (S.mode === 'station' && (ev.key === 'Escape' || ev.key === 'e' || ev.key === 'E')) {
      closeStation();
    }
  });""")

rep("""  function boot() {
    heroCanvas = buildHeroCanvas();
    buildEnemyArt();
    buildProjArt();""",
    """  function boot() {
    heroCanvas = buildHeroCanvas();
    buildEnemyArt();
    buildProjArt();
    hubBuildArt();""")

rep("""    refreshEndlessButton();
    renderHub();
    resize();""",
    """    refreshEndlessButton();
    resize();
    hubRespawn();""")

rep("""  if (String(location.search).indexOf('debug') >= 0) {
    window.__AZ = {
      S: S,
      P: P,""",
    """  if (String(location.search).indexOf('debug') >= 0) {
    window.__AZ = {
      S: S,
      P: P,
      hub: HUB,
      stations: HUB_STATIONS,
      openStation: openStation,
      closeStation: closeStation,
      hubInteract: hubInteract,
      startRun: startRun,
      meta: meta,
      metaMods: metaMods,
      saveMeta: saveMeta,""")

open(GAME, 'w').write(s)
print('game.js rebuilt:', len(s.splitlines()), 'lines')
