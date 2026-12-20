#!/usr/bin/env python3
"""W03: weapon signatures and mechanical permanent talents."""
import shutil

GAME = '/workspace/azeroth-survivors/game.js'
shutil.copyfile(GAME, '/tmp/game_backup.js')
s = open(GAME).read()


def rep(old, new):
    global s
    assert s.count(old) == 1, 'anchor %d: %r' % (s.count(old), old[:70])
    s = s.replace(old, new, 1)


# ------------------------------------------------ 1. weapon signatures
rep("""    glaive: { name: 'Warglaive del Traditore', ability: 'glaive', icon: 'wglaive', hp: 160, speed: 166, cost: 0,
      desc: 'Lame che inseguono e tornano: equilibrato, perdona gli errori.' },
    chaos: { name: 'Spada del Caos', ability: 'whirlwind', icon: 'wchaos', hp: 200, speed: 152, cost: 0,
      desc: 'Turbine attorno a te. Tanta vita, poco raggio: devi stargli addosso.' },
    flame: { name: 'Bastone della Fiamma', ability: 'fireball', icon: 'wflame', hp: 145, speed: 174, cost: 120,
      desc: 'Orbe che esplode. Il piu veloce, ma fragile: vivi a distanza.' },
    moon: { name: 'Luna Argentea', ability: 'holynova', icon: 'wmoon', hp: 156, speed: 164, cost: 160,
      desc: 'Ondate che si espandono: pulisci i gruppi senza mirare.' },
    void: { name: 'Tomo del Vuoto', ability: 'chain', icon: 'wvoid', hp: 150, speed: 160, cost: 200,
      desc: 'Fulmini che saltano di nemico in nemico: forte contro le orde.' },
    soul: { name: 'Falce dell Anima', ability: 'shadow', icon: 'wsoul', hp: 150, speed: 170, cost: 200,
      desc: 'Dardi perforanti a lunga gittata: colpisci intere file.' },
    light: { name: 'Martello della Luce', ability: 'conse', icon: 'wlight', hp: 172, speed: 158, cost: 180,
      desc: 'Terra consacrata sotto i piedi: chi resta vicino brucia. Lento, punisce le orde.' }""",
    """    glaive: { name: 'Warglaive del Traditore', ability: 'glaive', icon: 'wglaive', hp: 160, speed: 166, cost: 0,
      sig: { crit: 0.04 }, sigText: '+4% critico',
      desc: 'Lame che inseguono e tornano: equilibrato, perdona gli errori.' },
    chaos: { name: 'Spada del Caos', ability: 'whirlwind', icon: 'wchaos', hp: 200, speed: 152, cost: 0,
      sig: { critMul: 0.25 }, sigText: 'critici +25% danno',
      desc: 'Turbine attorno a te. Tanta vita, poco raggio: devi stargli addosso.' },
    flame: { name: 'Bastone della Fiamma', ability: 'fireball', icon: 'wflame', hp: 145, speed: 174, cost: 120,
      sig: { area: 0.12 }, sigText: '+12% area',
      desc: 'Orbe che esplode. Il piu veloce, ma fragile: vivi a distanza.' },
    moon: { name: 'Luna Argentea', ability: 'holynova', icon: 'wmoon', hp: 156, speed: 164, cost: 160,
      sig: { area: 0.10, crit: 0.02 }, sigText: '+10% area, +2% critico',
      desc: 'Ondate che si espandono: pulisci i gruppi senza mirare.' },
    void: { name: 'Tomo del Vuoto', ability: 'chain', icon: 'wvoid', hp: 150, speed: 160, cost: 200,
      sig: { chain: 1 }, sigText: '+1 salto del fulmine',
      desc: 'Fulmini che saltano di nemico in nemico: forte contro le orde.' },
    soul: { name: 'Falce dell Anima', ability: 'shadow', icon: 'wsoul', hp: 150, speed: 170, cost: 200,
      sig: { pierce: 1 }, sigText: '+1 perforazione',
      desc: 'Dardi perforanti a lunga gittata: colpisci intere file.' },
    light: { name: 'Martello della Luce', ability: 'conse', icon: 'wlight', hp: 172, speed: 158, cost: 180,
      sig: { zone: 0.20 }, sigText: '+20% raggio consacrato',
      desc: 'Terra consacrata sotto i piedi: chi resta vicino brucia. Lento, punisce le orde.' }""")

# ------------------------------------------------ 2. recalculation and start
rep("""    P.crit = Math.min(0.55, 0.06 + 0.02 * (p.might || 0) + 0.015 * ((meta.talents && meta.talents.force) || 0));
    P.critMul = 2.0;""",
    """    P.crit = Math.min(0.60, 0.06 + 0.02 * (p.might || 0) + 0.015 * ((meta.talents && meta.talents.force) || 0) +
      0.03 * ((meta.talents && meta.talents.keen) || 0));
    P.critMul = 2.0 + (P.sigCritMul || 0);
    P.sigArea = 1;
    P.sigChain = 0;
    P.sigPierce = 0;
    P.sigZone = 1;""")

rep("""    recalc();
    cam.x = -W / 2; cam.y = -H / 2;""",
    """    recalc();
    var sig = rk.sig || {};
    if (sig.crit) { P.crit = Math.min(0.6, P.crit + sig.crit); }
    if (sig.critMul) { P.sigCritMul = sig.critMul; P.critMul = 2.0 + sig.critMul; }
    if (sig.area) { P.sigArea = 1 + sig.area; }
    if (sig.chain) { P.sigChain = sig.chain; }
    if (sig.pierce) { P.sigPierce = sig.pierce; }
    if (sig.zone) { P.sigZone = 1 + sig.zone; }
    cam.x = -W / 2; cam.y = -H / 2;""")

rep("""  function weaponArea(w) {
    return Math.pow(1.12, Math.min(5, w.lvl - 1)) * P.area * (w.evo ? 1.15 : 1);
  }""",
    """  function weaponArea(w) {
    return Math.pow(1.12, Math.min(5, w.lvl - 1)) * P.area * (P.sigArea || 1) * (w.evo ? 1.15 : 1);
  }""")

# ------------------------------------------------ 3. signatures in the ability code
rep("""      n = 2 + Math.min(4, Math.floor(lvl * 0.8));""",
    """      n = 2 + Math.min(4, Math.floor(lvl * 0.8)) + (P.sigChain || 0);""")
rep("""          r: 9 * am, dmg: dmg, pierce: 2 + Math.floor(lvl / 2), life: 1.3, hit: [], col: '#b58bff' });""",
    """          r: 9 * am, dmg: dmg, pierce: 2 + Math.floor(lvl / 2) + (P.sigPierce || 0), life: 1.3, hit: [],
          col: '#b58bff' });""")
rep("""      zones.push({ x: P.x, y: P.y, r: 92 * am, life: 4, maxLife: 4, tick: 0, dmg: dmg * 0.55 });""",
    """      zones.push({ x: P.x, y: P.y, r: 92 * am * (P.sigZone || 1), life: 4, maxLife: 4, tick: 0,
        dmg: dmg * 0.55 });""")

# ------------------------------------------------ 4. mechanical permanent talents
rep("""    greed: { name: 'Cupidigia', icon: 'shard', tier: 2, max: 5, desc: '+10% frammenti', cost: [35, 65, 100, 150, 210] }
  };""",
    """    greed: { name: 'Cupidigia', icon: 'shard', tier: 2, max: 5, desc: '+10% frammenti', cost: [35, 65, 100, 150, 210] },
    keen: { name: 'Occhio Critico', icon: 'might', tier: 1, max: 3, mech: true,
      desc: '+3% probabilità di critico', cost: [80, 140, 220] },
    revenge: { name: 'Vendetta', icon: 'shadow', tier: 2, max: 1, mech: true,
      desc: 'Dopo aver subito un colpo, il successivo è un critico garantito', cost: [250] },
    secondwind: { name: 'Ultima Risorsa', icon: 'vitality', tier: 2, max: 1, mech: true,
      desc: 'Una volta per corsa sopravvivi a un colpo letale con 1 vita', cost: [400] }
  };""")

rep("""    { label: 'II', ids: ['alacrity', 'swift'], need: 2 },
    { label: 'III', ids: ['hunger', 'greed'], need: 2 }""",
    """    { label: 'II', ids: ['alacrity', 'swift', 'keen'], need: 2 },
    { label: 'III', ids: ['hunger', 'greed', 'revenge', 'secondwind'], need: 2 }""")

# ------------------------------------------------ 5. effects in combat
rep("""  function hurtPlayer(dmg) {
    if (P.invuln > 0 || S.mode !== 'play') { return; }
    var d = Math.max(1, Math.round(dmg * (1 - P.armor)));
    P.hp -= d;""",
    """  function hurtPlayer(dmg) {
    if (P.invuln > 0 || S.mode !== 'play') { return; }
    var d = Math.max(1, Math.round(dmg * (1 - P.armor)));
    if (P.hp - d <= 0 && (meta.talents.secondwind || 0) > 0 && !S.usedStand) {
      S.usedStand = true;
      P.hp = 1;
      P.invuln = 1.6;
      S.flash = 0.5;
      S.flashCol = '#ffe066';
      S.shake = 10;
      addParticle(P.x, P.y, '#ffe066', 200, 20);
      if (typeof stNote === 'function') { S.lastStandT = 2.4; }
      sfx.level();
      return;
    }
    if ((meta.talents.revenge || 0) > 0) { S.revengeReady = true; }
    P.hp -= d;""")

rep("""    var crit = false;
    if (P.crit > 0 && Math.random() < P.crit) {
      crit = true;
      S.crits = (S.crits || 0) + 1;""",
    """    var crit = false;
    if (S.revengeReady) {
      S.revengeReady = false;
      crit = true;
      S.crits = (S.crits || 0) + 1;
    } else if (P.crit > 0 && Math.random() < P.crit) {
      crit = true;
      S.crits = (S.crits || 0) + 1;""")

rep("""    S.kills = 0;
    S.crits = 0;""",
    """    S.kills = 0;
    S.crits = 0;
    S.usedStand = false;
    S.revengeReady = false;""")

# show the weapon signature in the rack row
rep("""    txt.innerHTML = '<b>' + rw.name + '</b><span>' + rw.desc + ' <em>' + rw.hp + ' vita</em></span>';""",
    """    txt.innerHTML = '<b>' + rw.name + '</b><span>' + rw.desc +
      (rw.sigText ? ' <em>' + rw.sigText + '</em>' : '') +
      ' <em>' + rw.hp + ' vita · ' + rw.speed + ' vel.</em></span>';""")

# expose combat hooks for tests
rep("""      crit: function () { return P.crit; },""",
    """      crit: function () { return P.crit; },
      hurt: function (d) { hurtPlayer(d); },""")

open(GAME, 'w').write(s)
print('w03 applied')
