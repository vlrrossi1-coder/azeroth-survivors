#!/usr/bin/env python3
"""W05: champions of Azeroth — enemy bestiary, 11 bosses, weapon rarities, codex."""
import shutil

GAME = '/workspace/azeroth-survivors/game.js'
shutil.copyfile(GAME, '/tmp/game_backup.js')
s = open(GAME).read()


def rep(old, new):
    global s
    assert s.count(old) == 1, 'anchor %d: %r' % (s.count(old), old[:70])
    s = s.replace(old, new, 1)


# ---------------------------------------------------------------- enemies
old_enemies = s[s.index('  var ENEMIES = {'):s.index('  var STAGES = [')]
rep(old_enemies, """  var ENEMIES = {
    footman: { name: 'Fante di Roccavento', r: 11, hp: 12, spd: 96, dmg: 6, xp: 1,
      col: '#7c8ca8', dark: '#2a3344', role: 'melee' },
    grunt: { name: 'Grunt Orco', r: 14, hp: 34, spd: 70, dmg: 11, xp: 2,
      col: '#8a5a2a', dark: '#3a2410', role: 'tank' },
    sentinel: { name: 'Sentinella Elfica', r: 11, hp: 14, spd: 82, dmg: 5, xp: 2,
      col: '#7cc6a0', dark: '#1f4a3a', ranged: true, role: 'archer' },
    rifleman: { name: 'Fuciliere Nano', r: 11, hp: 16, spd: 74, dmg: 7, xp: 2,
      col: '#d8a24a', dark: '#4a3316', ranged: true, role: 'gunner' },
    druid: { name: 'Druido', r: 12, hp: 26, spd: 66, dmg: 6, xp: 3,
      col: '#4aa826', dark: '#1c3a12', role: 'control', roots: true },
    kirintor: { name: 'Mago di Kirin Tor', r: 11, hp: 20, spd: 62, dmg: 8, xp: 3,
      col: '#7ca8ff', dark: '#1f2f6a', ranged: true, role: 'caster' },
    priest: { name: 'Sacerdote della Luce', r: 11, hp: 22, spd: 62, dmg: 4, xp: 3,
      col: '#ffe89a', dark: '#4a4020', role: 'healer', heals: true },
    paladin: { name: 'Paladino della Mano', r: 15, hp: 62, spd: 52, dmg: 12, xp: 4,
      col: '#c9b06a', dark: '#40381a', role: 'tank', tough: true },
    huntress: { name: 'Cacciatrice Elfica', r: 11, hp: 15, spd: 128, dmg: 7, xp: 2,
      col: '#a8d8b8', dark: '#20402c', role: 'runner' },
    knight: { name: 'Cavaliere di Roccavento', r: 14, hp: 40, spd: 88, dmg: 12, xp: 3,
      col: '#b8c4d4', dark: '#2a3444', role: 'charger', charges: true },
    treant: { name: 'Antico Treant', r: 24, hp: 180, spd: 40, dmg: 16, xp: 6,
      col: '#5a8a3a', dark: '#22300f', role: 'tank', tough: true },
    elemental: { name: 'Elementale d Acqua', r: 18, hp: 70, spd: 56, dmg: 10, xp: 5,
      col: '#6ec8ff', dark: '#1a3a5c', ranged: true, role: 'caster', splashes: true }
  };

""")

# worlds now list champions' minions
s = s.replace("enemies: ['murloc', 'kobold', 'defias']", "enemies: ['footman', 'knight', 'rifleman']")
s = s.replace("enemies: ['murloc', 'defias', 'felhound']", "enemies: ['grunt', 'huntress', 'druid']")
s = s.replace("enemies: ['kobold', 'sentinel']", "enemies: ['sentinel', 'druid', 'treant']")
s = s.replace("enemies: ['warlock', 'lich', 'abomination']", "enemies: ['kirintor', 'priest', 'paladin']")
s = s.replace("enemies: ['warlock', 'lich']", "enemies: ['kirintor', 'priest']")
# any leftover old keys fall back to the new roster
for old, new in [("'murloc'", "'footman'"), ("'kobold'", "'rifleman'"), ("'defias'", "'knight'"),
                 ("'felhound'", "'huntress'"), ("'infernal'", "'treant'"),
                 ("'abomination'", "'paladin'"), ("'warlock'", "'kirintor'"), ("'lich'", "'elemental'")]:
    s = s.replace(old, new)

# ---------------------------------------------------------------- boss roster
rep("""  var STAGES = [""",
    """  var BOSS_ROSTER = {
    maiev: { name: 'Maiev Shadowsong', title: 'La Custode Eterna', hp: 1300, spd: 78, dmg: 22, xp: 180,
      art: 'maiev', col: '#b58bff', r: 26,
      attacks: [
        { kind: 'fan', cd: 3.4, count: 9, dmg: 16, spd: 200, col: '#b58bff' },
        { kind: 'trap', cd: 7.5, r: 52, dmg: 10, root: 1.6, col: '#8f7ad8' },
        { kind: 'summon', cd: 11, type: 'huntress', n: 3 }
      ],
      phase2: [{ kind: 'summon', type: 'huntress', n: 5 }] },
    tyrande: { name: 'Tyrande Whisperwind', title: 'La Guerriera Notturna', hp: 1400, spd: 70, dmg: 24, xp: 200,
      art: 'tyrande', col: '#c8e8ff', r: 26,
      attacks: [
        { kind: 'aimed', cd: 2.6, count: 3, dmg: 18, spd: 260, col: '#e8f4ff' },
        { kind: 'zone', cd: 6.5, r: 78, dmg: 12, life: 4, col: '#8fd7ff' },
        { kind: 'meteor', cd: 9, n: 4, r: 46, dmg: 26, col: '#cfe8ff' }
      ],
      phase2: [{ kind: 'meteor', n: 7, r: 52, dmg: 30, col: '#ffffff' }] },
    malfurion: { name: 'Malfurion Stormrage', title: 'L Arcidruido', hp: 1600, spd: 64, dmg: 22, xp: 210,
      art: 'malfurion', col: '#4aa826', r: 27,
      attacks: [
        { kind: 'trap', cd: 5.5, r: 62, dmg: 8, root: 2.2, col: '#4aa826' },
        { kind: 'summon', cd: 9, type: 'treant', n: 2 },
        { kind: 'zone', cd: 7, r: 90, dmg: 10, life: 5, col: '#7ceb3a', moving: true }
      ],
      phase2: [{ kind: 'summon', type: 'treant', n: 4 }] },
    jaina: { name: 'Jaina Proudmoore', title: 'Figlia del Mare', hp: 1500, spd: 66, dmg: 25, xp: 215,
      art: 'jaina', col: '#8fd7ff', r: 26,
      attacks: [
        { kind: 'fan', cd: 3.8, count: 12, dmg: 15, spd: 180, col: '#8fd7ff' },
        { kind: 'aimed', cd: 2.2, count: 5, dmg: 14, spd: 300, col: '#cfe8ff' },
        { kind: 'summon', cd: 10, type: 'elemental', n: 2 }
      ],
      phase2: [{ kind: 'zone', cd: 6, r: 110, dmg: 14, life: 6, col: '#a8e8ff' }] },
    thrall: { name: 'Thrall', title: 'Lo Sciamano del Mondo', hp: 1700, spd: 68, dmg: 26, xp: 220,
      art: 'thrall', col: '#7cc6ff', r: 27,
      attacks: [
        { kind: 'aimed', cd: 2.4, count: 4, dmg: 20, spd: 280, col: '#b8f0ff' },
        { kind: 'quake', cd: 8, r: 120, dmg: 30, col: '#c9a94a' },
        { kind: 'summon', cd: 10, type: 'huntress', n: 4 }
      ],
      phase2: [{ kind: 'fan', cd: 4, count: 16, dmg: 16, spd: 200, col: '#b8f0ff' }] },
    varian: { name: 'Varian Wrynn', title: 'Il Leone di Roccavento', hp: 1800, spd: 96, dmg: 30, xp: 230,
      art: 'varian', col: '#aab6c8', r: 28,
      attacks: [
        { kind: 'charge', cd: 5, dmg: 34, spd: 620 },
        { kind: 'whirl', cd: 4.2, r: 92, dmg: 18, col: '#c8d4e4' },
        { kind: 'shockwave', cd: 7, n: 3, dmg: 22, col: '#8fd7ff' }
      ],
      phase2: [{ kind: 'charge', cd: 3, dmg: 40, spd: 720 }] },
    uther: { name: 'Uther Lightbringer', title: 'Il Primo Paladino', hp: 2000, spd: 58, dmg: 28, xp: 240,
      art: 'uther', col: '#ffd76b', r: 28,
      attacks: [
        { kind: 'conse', cd: 6, r: 100, dmg: 16, col: '#ffd76b' },
        { kind: 'hammer', cd: 4, count: 1, dmg: 30, spd: 240, col: '#ffe89a' },
        { kind: 'heal', cd: 12, pct: 0.12 }
      ],
      phase2: [{ kind: 'conse', cd: 3.5, r: 130, dmg: 22, col: '#ffffff' }] },
    anduin: { name: 'Anduin Wrynn', title: 'L Alto Re', hp: 1900, spd: 62, dmg: 24, xp: 240,
      art: 'anduin', col: '#ffe89a', r: 27,
      attacks: [
        { kind: 'fan', cd: 3.6, count: 14, dmg: 16, spd: 190, col: '#ffe89a' },
        { kind: 'summon', cd: 9, type: 'priest', n: 3 },
        { kind: 'heal', cd: 10, pct: 0.08 }
      ],
      phase2: [{ kind: 'meteor', n: 8, r: 56, dmg: 28, col: '#ffffff' }] },
    khadgar: { name: 'Khadgar', title: 'Guardiano dell Arcano', hp: 2000, spd: 60, dmg: 26, xp: 250,
      art: 'khadgar', col: '#b58bff', r: 27,
      attacks: [
        { kind: 'fan', cd: 2.8, count: 16, dmg: 14, spd: 210, col: '#b58bff' },
        { kind: 'clone', cd: 11, n: 3 },
        { kind: 'zone', cd: 6, r: 86, dmg: 14, life: 4, col: '#d8c8ff' }
      ],
      phase2: [{ kind: 'fan', cd: 2, count: 24, dmg: 14, spd: 230, col: '#e8dcff' }] },
    velen: { name: 'Profeta Velen', title: 'Il Profeta della Luce', hp: 2200, spd: 56, dmg: 26, xp: 260,
      art: 'velen', col: '#8ff0ff', r: 28,
      attacks: [
        { kind: 'beam', cd: 4.5, dmg: 34, col: '#8ff0ff' },
        { kind: 'conse', cd: 7, r: 120, dmg: 18, col: '#c8ffff' },
        { kind: 'summon', cd: 10, type: 'paladin', n: 3 }
      ],
      phase2: [{ kind: 'beam', cd: 3, dmg: 42, col: '#ffffff' }] },
    aman: { name: "Aman'Thul", title: 'Padre del Pantheon', hp: 12000, spd: 52, dmg: 40, xp: 1200,
      art: 'aman', col: '#ffd76b', r: 40, secret: true, phases: 3,
      attacks: [
        { kind: 'meteor', cd: 6, n: 10, r: 64, dmg: 34, col: '#ffd76b' },
        { kind: 'beam', cd: 5, dmg: 40, col: '#ffe89a' },
        { kind: 'slow', cd: 9, dur: 3.5 },
        { kind: 'summon', cd: 12, type: 'kirintor', n: 4 }
      ],
      phase2: [{ kind: 'fan', cd: 2.6, count: 28, dmg: 20, spd: 210, col: '#ffe89a' },
        { kind: 'quake', cd: 7, r: 150, dmg: 46, col: '#ffd76b' }],
      phase3: [{ kind: 'slow', cd: 6, dur: 4 },
        { kind: 'meteor', cd: 4, n: 14, r: 56, dmg: 40, col: '#ffffff' }] }
  };

  var BOSS_ORDER = ['maiev', 'tyrande', 'malfurion', 'jaina', 'thrall', 'varian',
    'uther', 'anduin', 'khadgar', 'velen'];

  var STAGES = [""")

# ---------------------------------------------------------------- weapons
rep("""    glaive: { name: 'Warglaive del Traditore', ability: 'glaive', icon: 'wglaive', hp: 160, speed: 166, cost: 0,""",
    """    glaive: { name: 'Warglaive di Azzinoth', rarity: 'legendary', ability: 'glaive', icon: 'wglaive',
      hp: 160, speed: 166, cost: 0,""")
rep("""    chaos: { name: 'Spada del Caos', ability: 'whirlwind', icon: 'wchaos', hp: 200, speed: 152, cost: 0,""",
    """    chaos: { name: 'Ashbringer Corrotta', rarity: 'epic', ability: 'whirlwind', icon: 'wchaos',
      hp: 200, speed: 152, cost: 0,""")
rep("""    flame: { name: 'Bastone della Fiamma', ability: 'fireball', icon: 'wflame', hp: 145, speed: 174, cost: 120,""",
    """    flame: { name: 'Bastone Illusorio', rarity: 'rare', ability: 'fireball', icon: 'wflame',
      hp: 145, speed: 174, cost: 120,""")
rep("""    moon: { name: 'Luna Argentea', ability: 'holynova', icon: 'wmoon', hp: 156, speed: 164, cost: 160,""",
    """    moon: { name: 'Mazza Consunta', rarity: 'poor', ability: 'holynova', icon: 'wmoon',
      hp: 156, speed: 164, cost: 160,""")
rep("""    void: { name: 'Tomo del Vuoto', ability: 'chain', icon: 'wvoid', hp: 150, speed: 160, cost: 200,""",
    """    void: { name: 'Tomo dell Apprendista', rarity: 'uncommon', ability: 'chain', icon: 'wvoid',
      hp: 150, speed: 160, cost: 200,""")
rep("""    soul: { name: 'Falce dell Anima', ability: 'shadow', icon: 'wsoul', hp: 150, speed: 170, cost: 200,""",
    """    soul: { name: 'Falce del Disfatore', rarity: 'epic', ability: 'shadow', icon: 'wsoul',
      hp: 150, speed: 170, cost: 200,""")
rep("""    light: { name: 'Martello della Luce', ability: 'conse', icon: 'wlight', hp: 172, speed: 158, cost: 180,""",
    """    light: { name: 'Sulfuras', rarity: 'legendary', ability: 'conse', icon: 'wlight',
      hp: 172, speed: 158, cost: 180,""")

# rarity labels + colours in the forge rows
rep("""  var RACK_ORDER = ['glaive', 'chaos', 'flame', 'moon', 'void', 'soul', 'light'];""",
    """  var RACK_ORDER = ['glaive', 'chaos', 'flame', 'moon', 'void', 'soul', 'light'];
  var RARITY = {
    poor: { label: 'SCADENTE', col: '#8c99b8' },
    uncommon: { label: 'NON COMUNE', col: '#7ceb3a' },
    rare: { label: 'RARO', col: '#7cc6ff' },
    epic: { label: 'EPICO', col: '#b58bff' },
    legendary: { label: 'LEGGENDARIO', col: '#ffa53c' }
  };""")

rep("""    txt.innerHTML = '<b>' + rw.name + '</b><span>' + rw.desc +
      (rw.sigText ? ' <em>' + rw.sigText + '</em>' : '') +
      ' <em>' + rw.hp + ' vita · ' + rw.speed + ' vel.</em></span>';""",
    """    var rar = RARITY[rw.rarity] || RARITY.poor;
    row.className = (equipped ? 'shop-row on' : 'shop-row') + ' rar-' + (rw.rarity || 'poor');
    txt.innerHTML = '<b style="color:' + rar.col + '">' + rw.name + '</b>' +
      '<span><em style="color:' + rar.col + '">' + rar.label + '</em> · ' + rw.desc +
      (rw.sigText ? ' <em>' + rw.sigText + '</em>' : '') +
      ' <em>' + rw.hp + ' vita · ' + rw.speed + ' vel.</em></span>';""")

open(GAME, 'w').write(s)
print('roster, weapons and rarities in')
