(function () {
  'use strict';

  var TAU = Math.PI * 2;
  var RUN_TIME = 600;
  var TILE = 84;

  var ART = 2;
  var SPRITE_SCALE = 2;

  var HERO_SPRITE = [
    '....K..........K....',
    '...KhK........KhK...',
    '...KhK........KhK...',
    '....KhK......KhK....',
    '.....KhKK..KKhK.....',
    'K.K...KhhKKhhK...K.K',
    'wKvK...KhqqhK...KvKw',
    'wWwvK.KqqppqqK.KvwWw',
    'wwWwvKKpGppGpKKvwWww',
    'wwwWWvKppppppKvWWwww',
    'KWWwwWvKpqqpKvWwwWWK',
    '.KwWWqpPqqqqPpqWWwwK',
    'KwwKKpgPPppPPgpKwwwK',
    '.KKKKpgppppppgpKKKK.',
    '.KWWpqgppPPppgqpWWK.',
    '..KKpqppppppppqpKK..',
    '..KqqKKppggppKKqqK..',
    '..KqqK.KKKKKK.KqqK..',
    '...KK.KrrrrrrK.KK...',
    '......KddrrddK......',
    '......KddrrddK......',
    '......KddddddK......',
    '......KqqKKqqK......',
    '......KqqKKqqK......',
    '.....KhhhKKhhhK.....',
    '.....KhhhKKhhhK.....'
  ];
  var HERO_W = 20;
  var HERO_H = 26;
  var HERO_PAL = {
    K: '#241b32', w: '#34243a', W: '#704f78', v: '#986ea2',
    p: '#6c4a8d', P: '#9670b6', q: '#482e60', g: '#7ceb3a',
    G: '#ceff82', h: '#9e94ac', d: '#282030', r: '#7c2436'
  };

  var ENEMY_ART = {
    murloc: {
      w: 14, h: 12, scale: 1,
      pal: { K: '#0e2a3a', D: '#1f6b7a', B: '#3aa8b8', L: '#7fe0e8', G: '#bffcff', E: '#0a1a22' },
      rows: [
      '....KK..KK....',
      '...KLDKKDLK...',
      '...KDDKKDDK...',
      '...KDDBBDDK...',
      '...KBBBBBBBK..',
      '..KBBEBBEBBBK.',
      '..KBBBBBBBBBK.',
      '..KBBLLLLLBBK.',
      '..KBLLLLLLLBK.',
      '..KDDDLLDDDBK.',
      '..KDDDGGDDDK..',
      '...KKKGGBKK...'
      ]
    },
    kobold: {
      w: 14, h: 14, scale: 1,
      pal: { K: '#2a1a0a', D: '#6b4a1f', B: '#a8762f', L: '#d8a24a', G: '#ffd98a', E: '#1a1006' },
      rows: [
      '......KGK.....',
      '.....KGGGK....',
      '.....KGGGK....',
      '.....KKKKK....',
      '....KDDDDDK...',
      '....KEDDEDK...',
      '...KDDDDDDDK..',
      '..K.KDDDDDKK..',
      '.KDKKDDDDDKDK.',
      '.KDKKBBBBBKDK.',
      '.KDKBBBBBBBDK.',
      '.KDKBBBBBBBDK.',
      '.KDKBBBBBBBDK.',
      '..K.KDBBBDKK..'
      ]
    },
    defias: {
      w: 14, h: 16, scale: 1,
      pal: { K: '#1a0a0a', D: '#5a1a1a', B: '#8f2f2f', L: '#c25b5b', G: '#ff9a6a', E: '#0f0606' },
      rows: [
      '..............',
      '......KKK.....',
      '.....KDDDK....',
      '....KDDDDDK...',
      '...KDEBBBEDK..',
      '...KDBBBBBDK..',
      '....KDDDDDK...',
      '...KKLLLLLKK..',
      '..KBBLLLLLBBK.',
      '..KBBDDBDDBBK.',
      '..KBBDDBDDBBK.',
      '..KBBDDBDDBBK.',
      '..KBBDDBDDBBK.',
      '...KKDDDDDKK..',
      '....KDKKKDK...',
      '....KDK.KDK...'
      ]
    },
    felhound: {
      w: 16, h: 12, scale: 1,
      pal: { K: '#10240a', D: '#2c5a12', B: '#4e9e1e', L: '#7ceb3a', G: '#ceff82', E: '#0a1a06' },
      rows: [
      '................',
      '....K.K.KK......',
      'K..KGKGKGGK.....',
      'LK.KLKLKLLKKKK..',
      'KLK.K.KKKKEBEBK.',
      'KLK.KKBBBBBBBBBK',
      '.KLKBBBBBBBBBBBK',
      '..KKBBBBBBBBDDK.',
      '...KBBBBBBBBBK..',
      '...KDBDBBDBDBK..',
      '...KDKDBBDBDK...',
      '...KDKDKKDKDK...'
      ]
    },
    infernal: {
      w: 16, h: 16, scale: 2,
      pal: { K: '#241008', D: '#6b2a10', B: '#b8541c', L: '#ff7a3c', G: '#ffd06b', E: '#ffcf3a' },
      rows: [
      '................',
      '................',
      '.......KKK......',
      '.KK..KKDDDKK....',
      'KDDKKDDDDDDDK...',
      'KDDKDDBBGBBDDK..',
      'KDDDDGBBBGBBDDK.',
      '.KKDBBEBBLEBBDK.',
      '..KDBBGBLBGBBDK.',
      '..KDBBBGLBGBBDDK',
      '..KDBBBLBBBBBDDK',
      '..KDDBLBBBBBDDDK',
      '...KDDBBBBBDDKK.',
      '....KDDDDDDDK...',
      '.....KKDDDKK....',
      '.......KKK......'
      ]
    },
    abomination: {
      w: 18, h: 16, scale: 2,
      pal: { K: '#14200f', D: '#3d5c33', B: '#6f9e5f', L: '#9fd6a0', G: '#d8ffc0', E: '#c04040' },
      rows: [
      '..................',
      '.......KKKKK......',
      '......KBBBBBK.....',
      '......KBEBEBK.....',
      '......KBBBBBK.....',
      '..KK.KBBBBBBBK.KK.',
      '.KDDKBGGGGGGGBKDDK',
      '.KDDBDLLLLLLLDBDDK',
      '.KDDBDLDLLLLLDBDDK',
      '.KDDBDLLLLLLLDBDDK',
      '.KDDBDLLLLLDLDBDDK',
      '.KDDBDLLLLLLLDBDDK',
      '..KKBDLLDLLLLDBKK.',
      '....KBBLLLLLBBK...',
      '.....KBBBBBBBK....',
      '......KKBBBKK.....'
      ]
    },
    warlock: {
      w: 14, h: 16, scale: 1,
      pal: { K: '#140a24', D: '#3a2464', B: '#6b4a9e', L: '#b58bff', G: '#e0ccff', E: '#ff3f8e' },
      rows: [
      '..............',
      '.......K......',
      '.....KKDKK....',
      '....KDDDDDK...',
      '....KDEDDEKK..',
      '...KDKKKKKDGK.',
      '....KDDDDDKDK.',
      '...KBBBBBBBDK.',
      '...KGBBLBBGDK.',
      '...KBBBLBBBDK.',
      '...KBBBLBBBDK.',
      '...KBBBLBBBDK.',
      '...KBBBLBBBDK.',
      '...KBBBLBBBDK.',
      '...KBBBBBBBDK.',
      '....KDKKKDKK..'
      ]
    },
    lich: {
      w: 14, h: 18, scale: 1,
      pal: { K: '#0a1826', D: '#1f3c56', B: '#3f7a9e', L: '#8fd7ff', G: '#e0f6ff', E: '#7ceb3a' },
      rows: [
      '...KGKGKGKGK..',
      '...KGKGLGKGK..',
      '....KLLLLLK...',
      '...KLLELLELK..',
      '...KLLLLLLLK..',
      '....KDDDDDK...',
      '...KBBBBBBBK..',
      '...KGBBLBBGK..',
      '..KDBBBLBBBDK.',
      '..KDBBBLBBBDK.',
      '..KDBBBLBBBDK.',
      '..KDBBBLBBBDK.',
      '..KDBBBLBBBDK.',
      '..KDBBBLBBBDK.',
      '...KBBBLBBBK..',
      '...KBBBBBBBK..',
      '....KKKKKKK...',
      '..............'
      ]
    },
    boss: {
      w: 28, h: 28, scale: 2,
      pal: { K: '#200606', D: '#5e1010', B: '#a02020', L: '#ff4d4d', G: '#ffb0b0', E: '#ffd23f' },
      rows: [
      '......KLK..........KLK......',
      '......KLK..........KLK......',
      '.......KLK........KLK.......',
      '........KLK......KLK........',
      '........KLK......KLK........',
      '.KK......KLK....KLK......KK.',
      'KDDKK.....KLKKKKLK.....KKDDK',
      'KDKDDKK....KBBBBK....KKDDKDK',
      'KDKKDDDK..KBBBBBBK..KDDDKKDK',
      'DKKDDDDDKKBBEBBEBBKKDDDDDKKD',
      'DKKDDDDDKKBBBBBBBBKKDDDDDKKD',
      'DKDDDDDDDKKBBBBBBKKDDDDDDDKD',
      'DDDDDDDDDDKBBBBBBKDDDDDDDDDD',
      'KKDDDDDDDDKBBBBBBKDDDDDDDDKK',
      '..KDDDDDKLLLLLLLLLLKDDDDDK..',
      '.KDDDDDDKKBBBDBBBBKKDDDDDDK.',
      '.KDBBBBDKBBBBDBBBBBKDBBBBDK.',
      '.KDBBBBKDBBBBDBBBBBDKBBBBDK.',
      '.KDKKKKKBBBBBDBBBBBBKKKKKDK.',
      '..K.....KBBBBDBBBBBK.....K..',
      '........KBBBBDBBBBBK........',
      '.........KBBBDBBBBK.........',
      '..........KBBDBBBK..........',
      '.........KDDDKKDDDK.........',
      '.........KDDDKKDDDK.........',
      '.........KDDDKKDDDK.........',
      '.........KDDDKKDDDK.........',
      '..........KKK..KKK..........'
      ]
    },
  };

  var ICON_ART = {
    glaive: { pal: { K: '#122e0c', B: '#7ceb3a', L: '#ceff82', D: '#2c5a12' },
      rows: [
      '............',
      '............',
      '....KKKKK...',
      '..KKLLLLLKK.',
      '.KBLLBBBLLBK',
      '.KLBBKKKBBLK',
      'KBLBK...KBBB',
      '.KBKDK...KBK',
      '..KDK.....K.',
      '.KDK........',
      'KDK.........',
      '.K..........'
      ] },
    fireball: { pal: { K: '#3c1406', B: '#ff7a3c', L: '#ffd06b', D: '#b8541c' },
      rows: [
      '......K.....',
      '.....KDK....',
      '....KLDLK...',
      '.....KDK....',
      '....KBBBK...',
      '...KLLLBBK..',
      '..KBLLLBBBK.',
      '..KBLLLBBBK.',
      '..KBBBBBBBK.',
      '...KBBBBBK..',
      '....KBBBK...',
      '.....KKK....'
      ] },
    whirlwind: { pal: { K: '#0e2c38', B: '#78dcff', L: '#e0faff', D: '#2c7896' },
      rows: [
      '............',
      '............',
      '....KKKKK...',
      '...KLLLLLK..',
      '..KLLLLLLK..',
      '..KLLLKLLK..',
      '...KKKDKK.K.',
      '..KK..K..KBK',
      '.KBBK...KBBB',
      '.KBBBKKKBBBK',
      '..KBBBBBBBK.',
      '...KBBBBBK..'
      ] },
    holynova: { pal: { K: '#3c3008', B: '#ffe89a', L: '#ffffdc', D: '#c8aa3c' },
      rows: [
      '......K.....',
      '.....KLK....',
      '....KBLBK...',
      '...KBBBBBK..',
      '..KBBKKKBBK.',
      '.KBBKLLLKBBK',
      'KLLBKLLLKBLL',
      '.KBBKLLLKBBK',
      '..KBBKKKBBK.',
      '...KBBBBBK..',
      '....KBLBK...',
      '.....KLK....'
      ] },
    chain: { pal: { K: '#0c1e3c', B: '#7cc6ff', L: '#e0f6ff', D: '#285aa0' },
      rows: [
      '....KBLK....',
      '...KBLK.....',
      '...KBLK.....',
      '..KBLK......',
      '..KBLK......',
      '.KBLLKKK....',
      '..KKBLBLK...',
      '....KBLK....',
      '....KBLK....',
      '...KBLK.....',
      '...KBLK.....',
      '..KBLK......'
      ] },
    shadow: { pal: { K: '#1c0c2e', B: '#b58bff', L: '#e8d6ff', D: '#5a3296' },
      rows: [
      '..........K.',
      '.........KLK',
      '........KBK.',
      '....KKKKDK..',
      '...KBBBDK...',
      '..KBBBBBK...',
      '.KBBKBKBBK..',
      '.KBBBBBBBK..',
      '.KBBBBBBBK..',
      '..KBBBBBK...',
      '...KBBBK....',
      '....KKK.....'
      ] },
    conse: { pal: { K: '#3a2c0a', B: '#ffd76b', L: '#fff5c8', D: '#be9628' },
      rows: [
      '............',
      '......K.....',
      '...K.KLK.K..',
      '..KLKKLKKLK.',
      '..KLKKLKKLK.',
      '..KLBBLBBLK.',
      '.KBLKKKKKLBK',
      '.KBK.....KBK',
      '.KBBKKKKKBBK',
      '..KKBBBBBKK.',
      '....KKKKK...',
      '............'
      ] },
    might: { pal: { K: '#380c0c', B: '#ff5c5c', L: '#ffc8c8', D: '#a02828' },
      rows: [
      '............',
      '.....KK.....',
      '....KLLK....',
      '....KBBK....',
      '...KBBBBK...',
      '...KBBBBK...',
      '..KLKBBKLK..',
      '.KLKKBBKKLK.',
      '.KLKKBBKKLK.',
      'KLK.KBBK.KLK',
      '.K..KBBK..K.',
      '.....KK.....'
      ] },
    haste: { pal: { K: '#3a2c08', B: '#ffe05a', L: '#fffac8', D: '#be961e' },
      rows: [
      '............',
      '...K...K....',
      '..KBK.KBK...',
      '...KBK.KBK..',
      '.K..KBK.KBK.',
      'KLK..KBK.KBK',
      '.KLK..KBK.KB',
      '..K..KBK.KBK',
      '....KBK.KBK.',
      '...KBK.KBK..',
      '..KBK.KBK...',
      '...K...K....'
      ] },
    area: { pal: { K: '#0e2838', B: '#8cd6ff', L: '#e6faff', D: '#28648c' },
      rows: [
      '.....KKK....',
      '...KKDDDKK..',
      '..KDDDDDDDK.',
      '.KDDDBBBDDDK',
      '.KDDBKKKBDDK',
      'KDDBKLLLKBDD',
      'KDDBKLLLKBDD',
      'KDDBKLLLKBDD',
      '.KDDBKKKBDDK',
      '.KDDDBBBDDDK',
      '..KDDDDDDDK.',
      '...KKDDDKK..'
      ] },
    velocity: { pal: { K: '#1e2236', B: '#c8dcff', L: '#ffffff', D: '#6e82b4' },
      rows: [
      '............',
      '........KK..',
      '......KKBBK.',
      '....KKBBBKDK',
      '..KKBBKBKKDK',
      '.KBBKKKBKLDK',
      'KBKK.KBLLKDK',
      '.K.KKLLKK.K.',
      '.KKLLKK.....',
      'KLLKK.......',
      '.KK.........',
      '............'
      ] },
    magnet: { pal: { K: '#0c2e2c', B: '#6ee3c8', L: '#d2fff6', D: '#226e64' },
      rows: [
      '......K.....',
      '.....KLK....',
      '....KKKKK...',
      '...KBBBBBK..',
      '..KBBBBBBBK.',
      '.KBBBKKKBBBK',
      '.KBBK...KBBK',
      '.KBBK...KBBK',
      '.KBK....KBK.',
      '.KBK....KBK.',
      '.KLK....KLK.',
      '..K......K..'
      ] },
    armor: { pal: { K: '#181c26', B: '#a8b4c8', L: '#e2ecfa', D: '#5a6478' },
      rows: [
      '..KKKKKKKKK.',
      '.KBBBBBBBBBK',
      '.KBBBBBBBBBK',
      '.KBBBBLBBBBK',
      '.KBBBBLBBBBK',
      '.KBBLLLLLBBK',
      '.KBBBBLBBBBK',
      '.KBBBBLBBBBK',
      '..KBBBLBBBK.',
      '...KBBDBBK..',
      '....KBBBK...',
      '.....KKK....'
      ] },
    vitality: { pal: { K: '#3a0c18', B: '#ff5c78', L: '#ffbecd', D: '#a0283c' },
      rows: [
      '............',
      '............',
      '...KKK.KKK..',
      '..KBLBKBBBK.',
      '.KBLBBBBBBBK',
      '.KBBBBBBBBBK',
      'KBBBBBBBBBBB',
      '.KBBBBBBBBBK',
      '..KBBBBBBBK.',
      '...KBBBBBK..',
      '....KBBBK...',
      '.....KKK....'
      ] },
    wisdom: { pal: { K: '#101c3a', B: '#8cb4ff', L: '#e1ecff', D: '#3250a0' },
      rows: [
      '............',
      '.KK......KK.',
      'KLLK.KK.KLLK',
      'KBBBKDDKBBBK',
      'KBBBKDDKBBBK',
      'KBBBKDDKBBBK',
      'KBBBKDDKBBBK',
      'KBBBKDDKBBBK',
      'KBBBKDDKBBBK',
      'KBBBKDDKBBBK',
      '.KKK.KK.KKK.',
      '............'
      ] },
    regen: { pal: { K: '#0c2e14', B: '#7ceb8c', L: '#d6ffdc', D: '#28783c' },
      rows: [
      '............',
      '.....KK.....',
      '....KBBK....',
      '..KKKLBKKK..',
      '.KBLBBBBBBK.',
      '.KBBBBBBBBK.',
      '..KKKBBKKK..',
      '....KBBK....',
      '....KBBK....',
      '....KBBK....',
      '.....KK.....',
      '............'
      ] },
    shard: { pal: { K: '#1e0e34', B: '#b078ff', L: '#ecd6ff', D: '#6032aa' },
      rows: [
      '............',
      '.....KK.....',
      '....KBBK....',
      '...KBBLBK...',
      '..KBBLBBBK..',
      '.KBBBLBBBBK.',
      'KBBBBBBBBBBK',
      '.KBBBBBBBBK.',
      '..KBBBBBBK..',
      '...KBBBBK...',
      '....KBBK....',
      '.....KK.....'
      ] },
  };

  var FONT = {
    '0': '111101101101111', '1': '010110010010111', '2': '111001111100111',
    '3': '111001111001111', '4': '101101111001001', '5': '111100111001111',
    '6': '111100111101111', '7': '111001010010010', '8': '111101111101111',
    '9': '111101111001111',
    'A': '111101111101101', 'B': '110101110101110', 'C': '111100100100111',
    'D': '110101101101110', 'E': '111100110100111', 'F': '111100110100100',
    'G': '111100101101111', 'H': '101101111101101', 'I': '111010010010111',
    'J': '001001001101111', 'K': '101101110101101', 'L': '100100100100111',
    'M': '101111111101101', 'N': '110101101101101', 'O': '111101101101111',
    'P': '111101111100100', 'Q': '111101101111001', 'R': '111101110101101',
    'S': '111100111001111', 'T': '111010010010010', 'U': '101101101101111',
    'V': '101101101101010', 'W': '101101111111101', 'X': '101101010101101',
    'Y': '101101010010010', 'Z': '111001010100111',
    ':': '000010000010000', '.': '000000000000010', '-': '000000111000000',
    '/': '001001010100100', '!': '010010010000010', ' ': '000000000000000',
    '+': '000010111010000', '%': '101001010100101'
  };

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function len2(dx, dy) { return dx * dx + dy * dy; }
  function hash2(x, y) {
    var h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }

  var WEAPONS = {
    glaive: { name: 'Warglaive', col: '#7ceb3a', max: 6, cd: 0.95, dmg: 16, desc: 'Lame fel che tornano indietro' },
    fireball: { name: 'Palla di Fuoco', col: '#ff8a3d', max: 6, cd: 1.15, dmg: 16, desc: 'Esplode a impatto, danno ad area' },
    whirlwind: { name: 'Turbine', col: '#9fe8ff', max: 6, cd: 0.6, dmg: 11, desc: 'Colpisce tutti intorno a te' },
    holynova: { name: 'Nova Sacra', col: '#ffe89a', max: 6, cd: 1.7, dmg: 18, desc: 'Ondata di luce che si espande' },
    chain: { name: 'Fulmine a Catena', col: '#7cc6ff', max: 6, cd: 1.5, dmg: 17, desc: 'Rimbalza tra i nemici vicini' },
    shadow: { name: 'Dardo d\'Ombra', col: '#b58bff', max: 6, cd: 1.0, dmg: 14, desc: 'Perfora la fila dei nemici' },
    conse: { name: 'Consacrazione', col: '#ffd76b', max: 6, cd: 2.6, dmg: 9, desc: 'Terra sacra che brucia a lungo' }
  };

  var PASSIVES = {
    might: { name: 'Forza', max: 5, desc: '+12% danno' },
    haste: { name: 'Rapidità', max: 5, desc: '-8% ricarica' },
    area: { name: 'Ampiezza', max: 5, desc: '+10% area' },
    velocity: { name: 'Velocità', max: 5, desc: '+7% movimento' },
    magnet: { name: 'Richiamo', max: 5, desc: '+25% raccolta XP' },
    armor: { name: 'Armatura', max: 5, desc: '-7% danni subiti' },
    vitality: { name: 'Vitalità', max: 5, desc: '+20 vita massima' },
    wisdom: { name: 'Sapienza', max: 5, desc: '+12% esperienza' },
    regen: { name: 'Rigenerazione', max: 5, desc: '+0.7 vita/s (base 0.35)' }
  };

  var CLASSES = {
    illidan: { name: 'Illidan', start: 'glaive', hp: 160, speed: 166, line: 'Warglaive', note: 'Lame fel che tornano indietro' }
  };

  var ENEMIES = {
    murloc: { name: 'Murloc', r: 10, hp: 8, spd: 90, dmg: 5, xp: 1, col: '#6fd3c0', dark: '#1f4a45' },
    kobold: { name: 'Kobold', r: 12, hp: 14, spd: 72, dmg: 7, xp: 1, col: '#d8a24a', dark: '#4a3316' },
    defias: { name: 'Bandito Defias', r: 12, hp: 19, spd: 80, dmg: 8, xp: 2, col: '#c25b5b', dark: '#4a1c1c' },
    felhound: { name: 'Felhound', r: 13, hp: 24, spd: 94, dmg: 9, xp: 2, col: '#7ceb3a', dark: '#2c5a12' },
    infernal: { name: 'Infernal', r: 21, hp: 115, spd: 50, dmg: 16, xp: 6, col: '#ff7a3c', dark: '#5a2a10' },
    abomination: { name: 'Abominio', r: 23, hp: 155, spd: 44, dmg: 18, xp: 7, col: '#9fd6a0', dark: '#2f4a30' },
    warlock: { name: 'Warlock', r: 12, hp: 27, spd: 64, dmg: 6, xp: 3, col: '#b58bff', dark: '#3a2464', ranged: true },
    lich: { name: 'Lich', r: 14, hp: 42, spd: 58, dmg: 8, xp: 4, col: '#8fd7ff', dark: '#1f3c56', ranged: true },
    dragon: { name: 'Signore del Terrore', r: 46, hp: 1500, spd: 62, dmg: 26, xp: 140, col: '#ff4d4d', dark: '#5e1010', boss: true }
  };

  var STAGE_TIME = 120;
  var STAGES = [
    {
      name: 'DUROTAR', floor: '#33241b', 'propDark': '#4a3222', 'propLight': '#6b4a2f', tile: 'rgba(226,180,110,0.045)',
      tileDim: 'rgba(190,140,80,0.022)', accent: 'rgba(255,170,80,0.55)',
      pool: ['kobold', 'murloc', 'defias']
    },
    {
      name: 'FEL OUTLAND', floor: '#1c2a17', 'propDark': '#2c3d22', 'propLight': '#3f5a2c', tile: 'rgba(150,240,120,0.045)',
      tileDim: 'rgba(110,200,90,0.022)', accent: 'rgba(124,235,58,0.55)',
      pool: ['felhound', 'kobold', 'defias', 'warlock']
    },
    {
      name: 'CORONA DI GHIACCIO', floor: '#1a2431', 'propDark': '#2a3a4d', 'propLight': '#4a6480', tile: 'rgba(150,210,255,0.05)',
      tileDim: 'rgba(110,170,230,0.024)', accent: 'rgba(160,220,255,0.55)',
      pool: ['lich', 'felhound', 'infernal', 'warlock']
    },
    {
      name: 'TEMPIO NERO', floor: '#1f1629', 'propDark': '#332347', 'propLight': '#4a3266', tile: 'rgba(180,130,255,0.05)',
      tileDim: 'rgba(140,100,220,0.024)', accent: 'rgba(190,130,255,0.55)',
      pool: ['abomination', 'infernal', 'lich', 'warlock', 'felhound']
    },
    {
      name: 'ZANGARMARSH', floor: '#12252a', 'propDark': '#1f3a3d', 'propLight': '#2f5a5e', tile: 'rgba(120,220,210,0.045)',
      tileDim: 'rgba(90,180,175,0.022)', accent: 'rgba(120,230,210,0.55)',
      pool: ['murloc', 'warlock', 'lich', 'abomination']
    }
  ];
  var cv = document.getElementById('game');
  var ctx = cv.getContext('2d', { alpha: false });
  var art = document.createElement('canvas');
  var actx = art.getContext('2d', { alpha: false });
  var g2 = actx;
  var AW = 1, AH = 1;
  var $start = document.getElementById('start');
  var $levelup = document.getElementById('levelup');
  var $cards = document.getElementById('cards');
  var $lvlNum = document.getElementById('lvl-num');
  var $over = document.getElementById('over');
  var $ovTitle = document.getElementById('ov-title');
  var $ovTime = document.getElementById('ov-time');
  var $ovKills = document.getElementById('ov-kills');
  var $ovLevel = document.getElementById('ov-level');
  var $ovBest = document.getElementById('ov-best');
  var $ovShards = document.getElementById('ov-shards');
  var $hubShards = document.getElementById('hub-shards');
  var $shopWeapons = document.getElementById('shop-weapons');
  var $shopArmor = document.getElementById('shop-armor');
  var $shopFountain = document.getElementById('shop-fountain');

  var W = 320, H = 560, DPR = 1;

  var S = {
    mode: 'menu',
    t: 0,
    kills: 0,
    pendingLevels: 0,
    shake: 0,
    bestTime: 0,
    bossIdx: 0,
    nextBossAt: 240,
    spawnCd: 0.6,
    deadFlag: false,
    runMode: 'story',
    paused: false,
    muted: false,
    fps: 0,
    hitstop: 0,
    flash: 0,
    flashCol: '#ffffff',
    zoom: 1,
    zoomTarget: 1,
    zoomT: 0,
    stage: 0,
    stageBanner: 0
  };

  var P = {
    x: 0, y: 0, r: 13, face: 1,
    hp: 100, maxHp: 100, baseHp: 100, baseSpeed: 160, speed: 160,
    lvl: 1, xp: 0, xpNext: 5, invuln: 0,
    might: 1, haste: 1, area: 1, magnet: 1, armor: 0, xpMul: 1, regen: 0,
    weapons: [], pass: {}, cls: 'mage',
    moving: false, mvx: 0, mvy: 0
  };

  var cam = { x: 0, y: 0 };
  var enemies = [], proj = [], eproj = [], rings = [], zones = [], pulses = [];
  var bolts = [], gems = [], parts = [], dmgNumbers = [];
  var joystick = { active: false, id: null, ox: 0, oy: 0, x: 0, y: 0 };
  var keys = {};

  var _dbg = { contact: 0, shot: 0, hits: 0 };
  var best = 0;
  try { best = parseInt(localStorage.getItem('azeroth.best.v1') || '0', 10) || 0; } catch (e) { best = 0; }

  var META_KEY = 'azeroth.meta.v1';
  var META_TALENTS = {
    vigor: { name: 'Vigore', icon: 'vitality', max: 5, desc: '+12 vita massima', cost: [30, 60, 100, 150, 220] },
    force: { name: 'Furia', icon: 'might', max: 5, desc: '+6% danno', cost: [40, 70, 110, 160, 230] },
    alacrity: { name: 'Alacrita', icon: 'haste', max: 5, desc: '+4% velocita attacco', cost: [40, 70, 110, 160, 230] },
    swift: { name: 'Prestanza', icon: 'velocity', max: 5, desc: '+3% movimento', cost: [25, 50, 80, 120, 170] },
    hunger: { name: 'Fame', icon: 'magnet', max: 5, desc: '+15% raccolta XP', cost: [25, 50, 80, 120, 170] },
    greed: { name: 'Cupidigia', icon: 'shard', max: 5, desc: '+10% frammenti', cost: [35, 65, 100, 150, 210] }
  };
  var ARM_MAX = 10;
  var meta = { shards: 0, weapon: 0, armor: 0, talents: {} };
  try {
    var metaRaw = localStorage.getItem(META_KEY);
    if (metaRaw) {
      var metaParsed = JSON.parse(metaRaw);
      if (metaParsed && typeof metaParsed === 'object') {
        meta.shards = metaParsed.shards || 0;
        meta.weapon = metaParsed.weapon || 0;
        meta.armor = metaParsed.armor || 0;
        meta.talents = metaParsed.talents || {};
      }
    }
  } catch (e) {}

  function saveMeta() {
    try { localStorage.setItem(META_KEY, JSON.stringify(meta)); } catch (e) {}
  }

  function metaMods() {
    var t = meta.talents || {};
    return {
      dmg: 1 + 0.05 * meta.weapon + 0.06 * (t.force || 0),
      hp: 10 * meta.armor + 12 * (t.vigor || 0),
      armor: Math.min(0.45, 0.02 * meta.armor),
      haste: 1 + 0.04 * (t.alacrity || 0),
      speed: 1 + 0.03 * (t.swift || 0),
      magnet: 1 + 0.15 * (t.hunger || 0),
      greed: 1 + 0.10 * (t.greed || 0)
    };
  }

  function weaponCost() { return 60 + 40 * meta.weapon; }
  function armorCost() { return 50 + 35 * meta.armor; }

  var endlessUnlocked = false;
  try { endlessUnlocked = localStorage.getItem('azeroth.endless') === '1'; } catch (e) { endlessUnlocked = false; }

  var ac = null, master = null;
  function initAudio() {
    if (ac) { if (ac.state === 'suspended') { ac.resume(); } return; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { return; }
    try {
      ac = new AC();
      master = ac.createGain();
      master.gain.value = 0.14;
      master.connect(ac.destination);
    } catch (e) { ac = null; }
  }
  function beep(freq, dur, type, vol, to) {
    if (!ac || ac.state !== 'running') { return; }
    var t = ac.currentTime;
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'square';
    o.frequency.setValueAtTime(freq, t);
    if (to) { o.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + dur); }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.15, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.03);
  }
  var WPN_SFX = {
    fireball: [560, 0.09, 'sawtooth', 0.06, 260],
    whirlwind: [240, 0.07, 'triangle', 0.05, 170],
    holynova: [760, 0.13, 'sine', 0.07, 1160],
    chain: [1080, 0.05, 'square', 0.045, 700],
    shadow: [420, 0.08, 'sine', 0.055, 250],
    conse: [320, 0.15, 'sine', 0.05, 470],
    glaive: [900, 0.05, 'square', 0.045, 540]
  };
  function wpnSfx(id) {
    var q = WPN_SFX[id];
    if (q) { beep(q[0], q[1], q[2], q[3], q[4]); }
  }

  var sfx = {
    shoot: function () { beep(720, 0.05, 'square', 0.05, 460); },
    kill: function () { beep(200, 0.08, 'triangle', 0.08, 90); },
    hurt: function () { beep(180, 0.22, 'sawtooth', 0.16, 60); },
    level: function () { beep(660, 0.1, 'sine', 0.14, 990); setTimeout(function () { beep(990, 0.14, 'sine', 0.12, 1320); }, 90); },
    boss: function () { beep(90, 0.7, 'sawtooth', 0.2, 40); },
    over: function () { beep(300, 0.8, 'sawtooth', 0.18, 40); },
    pick: function () { beep(1180, 0.12, 'sine', 0.14, 1560); }
  };

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2.2);
    W = cv.clientWidth || window.innerWidth;
    H = cv.clientHeight || window.innerHeight;
    cv.width = Math.round(W * DPR);
    cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.imageSmoothingEnabled = false;
    AW = Math.max(80, Math.ceil(W / ART));
    AH = Math.max(80, Math.ceil(H / ART));
    art.width = AW;
    art.height = AH;
    actx.imageSmoothingEnabled = false;
  }

  function hasWeapon(id) {
    for (var i = 0; i < P.weapons.length; i++) { if (P.weapons[i].id === id) { return true; } }
    return false;
  }
  function slotCount() { return P.weapons.length + Object.keys(P.pass).length; }

  function recalc() {
    var p = P.pass;
    var mm = metaMods();
    P.might = (1 + 0.12 * (p.might || 0)) * mm.dmg;
    P.haste = (1 + 0.08 * (p.haste || 0)) * mm.haste;
    P.area = 1 + 0.10 * (p.area || 0);
    P.speed = P.baseSpeed * (1 + 0.07 * (p.velocity || 0)) * mm.speed;
    P.magnet = (1 + 0.25 * (p.magnet || 0)) * mm.magnet;
    P.armor = Math.min(0.6, 0.07 * (p.armor || 0) + mm.armor);
    P.xpMul = 1 + 0.12 * (p.wisdom || 0);
    P.regen = 0.35 + 0.7 * (p.regen || 0);
    var newMax = P.baseHp + 20 * (p.vitality || 0);
    if (newMax > P.maxHp) { P.hp += newMax - P.maxHp; }
    P.maxHp = newMax;
    if (P.hp > P.maxHp) { P.hp = P.maxHp; }
  }

  var EVO_TALENT = {
    glaive: 'regen', fireball: 'might', whirlwind: 'area', holynova: 'haste',
    chain: 'wisdom', shadow: 'might', conse: 'area'
  };

  function weaponCd(w) {
    return WEAPONS[w.id].cd * Math.pow(0.9, Math.min(5, w.lvl - 1)) / P.haste / (w.evo ? 1.15 : 1);
  }
  function weaponDmg(w) {
    return WEAPONS[w.id].dmg * Math.pow(1.3, Math.min(5, w.lvl - 1)) * P.might * (w.evo ? 1.45 : 1);
  }
  function weaponArea(w) {
    return Math.pow(1.12, Math.min(5, w.lvl - 1)) * P.area * (w.evo ? 1.15 : 1);
  }

  function startRun(clsKey, runMode) {
    var c = CLASSES[clsKey] || CLASSES.illidan;
    P.cls = clsKey;
    P.baseHp = c.hp + metaMods().hp;
    P.baseSpeed = c.speed;
    P.maxHp = P.baseHp;
    P.hp = P.baseHp;
    P.x = 0; P.y = 0; P.face = 1;
    P.lvl = 1; P.xp = 0; P.xpNext = 5; P.invuln = 0;
    P.weapons = [{ id: c.start, lvl: 1, cd: 0.35 }];
    P.pass = {};
    P.moving = false; P.mvx = 0; P.mvy = 0;
    recalc();
    cam.x = -W / 2; cam.y = -H / 2;
    S.mode = 'play';
    S.runMode = (runMode === 'endless' && endlessUnlocked) ? 'endless' : 'story';
    S.t = 0;
    S.kills = 0;
    S.pendingLevels = 0;
    S.shake = 0;
    S.spawnCd = 0.6;
    S.bossIdx = 0;
    S.nextBossAt = 240;
    S.stage = 0;
    S.stageBanner = 2.6;
    S.paused = false;
    enemies = []; proj = []; eproj = []; rings = []; zones = [];
    pulses = []; bolts = []; gems = []; parts = []; dmgNumbers = [];
    $start.classList.add('hidden');
    $over.classList.add('hidden');
    $levelup.classList.add('hidden');
    initAudio();
  }

  function endRun(win) {
    S.mode = win ? 'win' : 'over';
    if (win && S.runMode === 'story' && !endlessUnlocked) {
      endlessUnlocked = true;
      try { localStorage.setItem('azeroth.endless', '1'); } catch (e) {}
      refreshEndlessButton();
    renderHub();
    }
    joystick.active = false;
    joystick.id = null;
    var survived = Math.min(S.t, RUN_TIME);
    var gain = Math.round((S.kills / 8 + S.t / 6 + (win ? 60 : 0)) * metaMods().greed);
    meta.shards += gain;
    S.lastGain = gain;
    saveMeta();
    if (survived > best) {
      best = survived;
      try { localStorage.setItem('azeroth.best.v1', String(Math.round(best))); } catch (e) {}
    }
    $ovTitle.textContent = win ? 'HAI VINTO' : 'SEI CADUTO';
    $ovTitle.className = win ? 'ov-title win' : 'ov-title';
    $ovTime.textContent = fmtTime(survived);
    $ovKills.textContent = String(S.kills);
    $ovLevel.textContent = String(P.lvl);
    if ($ovShards) { $ovShards.textContent = '+' + S.lastGain; }
    renderHub();
    $ovBest.textContent = fmtTime(best);
    $over.classList.remove('hidden');
    if (win) { sfx.level(); } else { sfx.over(); }
  }

  function fmtTime(t) {
    var m = Math.floor(t / 60);
    var s = Math.floor(t % 60);
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function addParticle(x, y, col, spd, n) {
    if (S.lowFx && n > 4) { n = Math.ceil(n / 2); }
    for (var i = 0; i < n; i++) {
      var a = Math.random() * TAU;
      var s = rand(0.3, 1) * spd;
      parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand(0.2, 0.5), max: 0.5, col: col, size: rand(1.5, 3) });
    }
    if (parts.length > 320) { parts.splice(0, parts.length - 320); }
  }

  function addDamageNumber(x, y, val) {
    dmgNumbers.push({ x: x + rand(-5, 5), y: y - 6, val: val, life: 0.7, vy: -48 });
    if (dmgNumbers.length > 60) { dmgNumbers.shift(); }
  }

  function nearestEnemy(x, y, maxDist, exclude) {
    var bd = maxDist * maxDist, be = null;
    for (var i = 0; i < enemies.length; i++) {
      var e = enemies[i];
      if (e.dead) { continue; }
      if (exclude && exclude.indexOf(e) >= 0) { continue; }
      var d = len2(e.x - x, e.y - y);
      if (d < bd) { bd = d; be = e; }
    }
    return be;
  }

  function damageEnemy(e, dmg, sx, sy) {
    if (e.dead) { return; }
    e.hp -= dmg;
    e.flash = 0.09;
    if (sx !== undefined && !e.boss) {
      var kx = e.x - sx, ky = e.y - sy;
      var kd = Math.sqrt(kx * kx + ky * ky) || 1;
      var push = e.r > 18 ? 1.6 : 3.4;
      e.x += (kx / kd) * push;
      e.y += (ky / kd) * push;
    }
    addDamageNumber(e.x, e.y - e.r, Math.round(dmg));
    if (e.hp <= 0) { killEnemy(e); }
  }

  function killEnemy(e) {
    if (e.dead) { return; }
    e.dead = true;
    S.kills++;
    S.deadFlag = true;
    addParticle(e.x, e.y, e.col, e.boss ? 300 : 150, e.boss ? 40 : 8);
    gems.push({ x: e.x, y: e.y, val: e.xp, vx: rand(-40, 40), vy: rand(-40, 40), t: 0 });
    if (!e.boss && e.r >= 18 && Math.random() < 0.16) {
      gems.push({ x: e.x, y: e.y, val: 0, chest: true, vx: 0, vy: 0, t: 0 });
    }
    if (!e.boss && Math.random() < 0.012) {
      gems.push({ x: e.x + rand(-8, 8), y: e.y + rand(-8, 8), val: 0, heal: 12, vx: rand(-30, 30), vy: rand(-30, 30), t: 0 });
    }
    if (e.boss) {
      S.hitstop = 0.11;
      S.shake = 20;
      for (var i = 0; i < 12; i++) {
        gems.push({ x: e.x + rand(-40, 40), y: e.y + rand(-40, 40), val: 12, vx: rand(-80, 80), vy: rand(-80, 80), t: 0 });
      }
      for (var h = 0; h < 3; h++) {
        gems.push({ x: e.x + rand(-30, 30), y: e.y + rand(-30, 30), val: 0, heal: 15, vx: rand(-60, 60), vy: rand(-60, 60), t: 0 });
      }
      sfx.boss();
    } else {
      if (e.r >= 18) { S.hitstop = 0.045; }
      sfx.kill();
    }
  }

  function hitRadius(x, y, r, dmg) {
    var r2 = r * r;
    for (var i = 0; i < enemies.length; i++) {
      var e = enemies[i];
      if (e.dead) { continue; }
      if (len2(e.x - x, e.y - y) <= r2 + e.r * e.r) { damageEnemy(e, dmg, x, y); }
    }
  }

  function hurtPlayer(dmg) {
    if (P.invuln > 0 || S.mode !== 'play') { return; }
    var d = Math.max(1, Math.round(dmg * (1 - P.armor)));
    P.hp -= d;
    P.invuln = 0.6;
    S.shake = 7;
    S.hitstop = 0.055;
    S.flash = 0.34;
    S.flashCol = '#ff2b4d';
    addParticle(P.x, P.y, '#ff6b6b', 130, 8);
    sfx.hurt();
    if (P.hp <= 0) { P.hp = 0; endRun(false); }
  }

  function addXp(v) {
    P.xp += v * P.xpMul;
    while (P.xp >= P.xpNext) {
      P.xp -= P.xpNext;
      P.lvl++;
      P.xpNext = Math.round(5 * Math.pow(1.2, P.lvl - 1));
      S.pendingLevels++;
    }
    if (S.pendingLevels > 0 && S.mode === 'play') { openLevelUp(); }
  }

  function spawnEnemyAt(x, y, typeKey, hpMul) {
    var tdef = ENEMIES[typeKey];
    if (!tdef.boss && enemies.length >= 280) { return null; }
    var e = {
      type: typeKey,
      x: x, y: y, r: tdef.r,
      hp: tdef.hp * hpMul, maxHp: tdef.hp * hpMul,
      spd: tdef.spd, dmg: tdef.dmg, xp: tdef.xp,
      col: tdef.col, dark: tdef.dark,
      ranged: !!tdef.ranged, boss: !!tdef.boss,
      art: typeKey === 'dragon' ? 'boss' : typeKey,
      flash: 0, dead: false, shootCd: rand(0.6, 2), wob: rand(0, TAU)
    };
    if (e.boss) {
      e.hp = tdef.hp * (1 + S.bossIdx * 0.85);
      e.maxHp = e.hp;
      e.minionCd = 5;
    }
    enemies.push(e);
    return e;
  }

  function spawnPoint() {
    var a = Math.random() * TAU;
    var d = Math.max(W, H) * 0.62 + rand(30, 90);
    return { x: P.x + Math.cos(a) * d, y: P.y + Math.sin(a) * d };
  }

  function pickEnemyType() {
    var pool = STAGES[S.stage].pool;
    var r = Math.pow(Math.random(), 1.45);
    var idx = Math.floor(r * pool.length);
    if (idx < 0) { idx = 0; }
    if (idx > pool.length - 1) { idx = pool.length - 1; }
    return pool[idx];
  }


  function updateSpawn(dt) {
    S.spawnCd -= dt;
    if (S.spawnCd <= 0) {
      var count = 1 + Math.floor(S.t / 95);
      var hpMul = 1 + (S.t / 60) * 0.5;
      for (var i = 0; i < count && enemies.length < 260; i++) {
        var p = spawnPoint();
        var kind = pickEnemyType();
        if (ENEMIES[kind].ranged) {
          var casters = 0;
          for (var c = 0; c < enemies.length; c++) {
            if (ENEMIES[enemies[c].type].ranged && !enemies[c].dead) { casters++; }
          }
          if (casters >= 3) { kind = 'kobold'; }
        }
        spawnEnemyAt(p.x, p.y, kind, hpMul);
      }
      S.spawnCd = Math.max(0.14, 0.85 - S.t * 0.0011) * rand(0.75, 1.3);
    }
    if (S.t >= S.nextBossAt) {
      var bp = spawnPoint();
      spawnEnemyAt(bp.x, bp.y, 'dragon', 1);
      S.shake = 14;
      S.zoomT = 1.9;
      sfx.boss();
      S.bossIdx++;
      S.nextBossAt += 240;
    }
  }

  function fireWeapon(w) {
    var dmg = weaponDmg(w);
    var am = weaponArea(w);
    var lvl = w.lvl;
    var tgt, ang, i, a, n;

    if (w.id === 'fireball') {
      tgt = nearestEnemy(P.x, P.y, 900);
      ang = tgt ? Math.atan2(tgt.y - P.y, tgt.x - P.x) : (P.face > 0 ? 0 : Math.PI);
      n = lvl >= 5 ? 3 : (lvl >= 3 ? 2 : 1);
      for (i = 0; i < n; i++) {
        a = ang + (i - (n - 1) / 2) * 0.2;
        proj.push({ kind: 'fireball', x: P.x, y: P.y, vx: Math.cos(a) * 430, vy: Math.sin(a) * 430,
          r: 8 * am, dmg: dmg, pierce: 0, life: 1.6, hit: [], aoe: 36 * am, col: '#ff8a3d' });
      }
      wpnSfx('fireball');
    } else if (w.id === 'whirlwind') {
      var R = 74 * am;
      hitRadius(P.x, P.y, R, dmg);
      pulses.push({ x: P.x, y: P.y, r: R, life: 0.16, max: 0.16, col: '#9fe8ff' });
      wpnSfx('whirlwind');
    } else if (w.id === 'holynova') {
      rings.push({ x: P.x, y: P.y, r: 12 * am, maxR: 160 * am, grow: 360 * am, dmg: dmg, hit: [] });
      wpnSfx('holynova');
    } else if (w.id === 'chain') {
      n = 2 + Math.min(4, Math.floor(lvl * 0.8));
      var cur = { x: P.x, y: P.y };
      var hit = [];
      var pts = [{ x: P.x, y: P.y }];
      var dd = dmg;
      for (i = 0; i < n; i++) {
        var t2 = nearestEnemy(cur.x, cur.y, 300 * am, hit);
        if (!t2) { break; }
        hit.push(t2);
        pts.push({ x: t2.x, y: t2.y });
        damageEnemy(t2, dd, cur.x, cur.y);
        dd *= 0.85;
        cur = t2;
      }
      if (pts.length > 1) { bolts.push({ pts: pts, life: 0.18, max: 0.18 }); wpnSfx('chain'); }
    } else if (w.id === 'shadow') {
      tgt = nearestEnemy(P.x, P.y, 800);
      ang = tgt ? Math.atan2(tgt.y - P.y, tgt.x - P.x) : (P.face > 0 ? 0 : Math.PI);
      n = lvl >= 5 ? 2 : 1;
      for (i = 0; i < n; i++) {
        a = ang + (i - (n - 1) / 2) * 0.24;
        proj.push({ kind: 'shadow', x: P.x, y: P.y, vx: Math.cos(a) * 560, vy: Math.sin(a) * 560,
          r: 9 * am, dmg: dmg, pierce: 2 + Math.floor(lvl / 2), life: 1.3, hit: [], col: '#b58bff' });
      }
      wpnSfx('shadow');
    } else if (w.id === 'conse') {
      zones.push({ x: P.x, y: P.y, r: 92 * am, life: 4, maxLife: 4, tick: 0, dmg: dmg * 0.55 });
      wpnSfx('conse');
    } else if (w.id === 'glaive') {
      tgt = nearestEnemy(P.x, P.y, 900);
      ang = tgt ? Math.atan2(tgt.y - P.y, tgt.x - P.x) : (P.face > 0 ? 0 : Math.PI);
      n = lvl >= 5 ? 4 : (lvl >= 3 ? 3 : 2);
      for (i = 0; i < n; i++) {
        a = ang + (i - (n - 1) / 2) * 0.9;
        proj.push({ kind: 'glaive', x: P.x, y: P.y, vx: Math.cos(a) * 470, vy: Math.sin(a) * 470,
          r: 12 * am, dmg: dmg, pierce: 99, life: 2.6, hit: [], out: 0.6, spin: Math.random() * TAU, col: '#7ceb3a' });
      }
      wpnSfx('glaive');
    }
  }

  function updateWeapons(dt) {
    for (var i = 0; i < P.weapons.length; i++) {
      var w = P.weapons[i];
      w.cd -= dt;
      if (w.cd <= 0) {
        w.cd = weaponCd(w);
        fireWeapon(w);
      }
    }
  }

  function updatePlayer(dt) {
    var mx = 0, my = 0;
    if (joystick.active) {
      var dx = joystick.x - joystick.ox, dy = joystick.y - joystick.oy;
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d > 7) {
        var mag = Math.min(1, d / 58);
        mx = (dx / d) * mag;
        my = (dy / d) * mag;
      }
    }
    if (keys.ArrowLeft || keys.a || keys.A) { mx -= 1; }
    if (keys.ArrowRight || keys.d || keys.D) { mx += 1; }
    if (keys.ArrowUp || keys.w || keys.W) { my -= 1; }
    if (keys.ArrowDown || keys.s || keys.S) { my += 1; }
    var ml = Math.sqrt(mx * mx + my * my);
    if (ml > 1) { mx /= ml; my /= ml; }
    P.moving = ml > 0.05;
    if (mx) { P.face = mx > 0 ? 1 : -1; }
    P.x += mx * P.speed * dt;
    P.y += my * P.speed * dt;
    if (P.invuln > 0) { P.invuln -= dt; }
    if (P.regen > 0 && P.hp < P.maxHp) {
      P.hp = Math.min(P.maxHp, P.hp + P.regen * dt);
    }
  }

  function updateEnemies(dt) {
    var px = P.x, py = P.y;
    for (var i = 0; i < enemies.length; i++) {
      var e = enemies[i];
      if (e.dead) { continue; }
      if (e.flash > 0) { e.flash -= dt; }
      var dx = px - e.x, dy = py - e.y;
      var d = Math.sqrt(dx * dx + dy * dy) || 1;

      if (!e.boss && d > 1900) {
        e.dead = true;
        S.deadFlag = true;
        continue;
      }

      if (e.ranged) {
        if (d > 360) { e.x += (dx / d) * e.spd * dt; e.y += (dy / d) * e.spd * dt; }
        else if (d < 260) { e.x -= (dx / d) * e.spd * dt; e.y -= (dy / d) * e.spd * dt; }
        else { e.x += (-dy / d) * e.spd * 0.6 * dt; e.y += (dx / d) * e.spd * 0.6 * dt; }
        e.shootCd -= dt;
        if (e.shootCd <= 0 && d < 560) {
          e.shootCd = rand(4.4, 5.6);
          eproj.push({ x: e.x, y: e.y, vx: (dx / d) * 128, vy: (dy / d) * 128, r: 6, dmg: e.dmg, life: 4 });
        }
      } else {
        e.wob += dt * 2;
        var speed = e.spd * (1 + Math.min(0.18, S.t / 2400));
        if (e.type === 'defias') {
          if (e.charging > 0) {
            e.charging -= dt;
            e.x += Math.cos(e.chargeAng) * speed * 3.1 * dt;
            e.y += Math.sin(e.chargeAng) * speed * 3.1 * dt;
          } else {
            e.chargeCd = (e.chargeCd === undefined ? rand(2, 4) : e.chargeCd) - dt;
            if (e.chargeCd <= 0 && d < 420) {
              e.charging = 0.42;
              e.chargeAng = Math.atan2(dy, dx);
              e.chargeCd = rand(3.6, 5.6);
            }
            e.x += (dx / d) * speed * dt;
            e.y += (dy / d) * speed * dt;
          }
        } else {
          e.x += (dx / d) * speed * dt;
          e.y += (dy / d) * speed * dt;
        }
      }

      if (e.boss) {
        e.minionCd -= dt;
        if (e.minionCd <= 0) {
          e.minionCd = 6;
          for (var k = 0; k < 3 && enemies.length < 260; k++) {
            var ang = Math.random() * TAU;
            spawnEnemyAt(e.x + Math.cos(ang) * 40, e.y + Math.sin(ang) * 40, 'felhound', 1 + S.t / 200);
          }
        }
      }

      if (d < e.r + P.r && P.invuln <= 0) {
        _dbg.contact++;
        hurtPlayer(e.dmg * (1 + S.t / 1000));
        if (S.mode !== 'play') { return; }
      }
    }
  }

  function updateProj(dt) {
    var i, j, p, e;
    for (i = proj.length - 1; i >= 0; i--) {
      p = proj[i];
      if (p.kind === 'glaive') {
        p.spin += dt * 17;
        if (p.out > 0) {
          p.out -= dt;
          var gt = nearestEnemy(p.x, p.y, 560);
          if (gt) {
            var gtx = gt.x - p.x, gty = gt.y - p.y;
            var gtd = Math.sqrt(gtx * gtx + gty * gty) || 1;
            p.vx = (gtx / gtd) * 480;
            p.vy = (gty / gtd) * 480;
          }
          if (p.out <= 0) { p.hit.length = 0; }
        } else {
          var gdx = P.x - p.x, gdy = P.y - p.y;
          var gd = Math.sqrt(gdx * gdx + gdy * gdy) || 1;
          if (gd < 30) { proj.splice(i, 1); continue; }
          p.vx = (gdx / gd) * 640;
          p.vy = (gdy / gd) * 640;
        }
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) { proj.splice(i, 1); continue; }
      var removed = false;
      for (j = 0; j < enemies.length; j++) {
        e = enemies[j];
        if (e.dead) { continue; }
        if (p.hit.indexOf(e) >= 0) { continue; }
        var rr = p.r + e.r;
        if (len2(e.x - p.x, e.y - p.y) <= rr * rr) {
          if (p.kind === 'fireball' && p.aoe) {
            hitRadius(p.x, p.y, p.aoe, p.dmg);
            pulses.push({ x: p.x, y: p.y, r: p.aoe, life: 0.2, max: 0.2, col: '#ff8a3d' });
            addParticle(p.x, p.y, '#ffb36b', 120, 6);
            removed = true;
            break;
          }
          p.hit.push(e);
          damageEnemy(e, p.dmg, p.x, p.y);
          if (p.pierce > 0) { p.pierce--; } else { removed = true; break; }
        }
      }
      if (removed) { proj.splice(i, 1); }
    }

    for (i = eproj.length - 1; i >= 0; i--) {
      p = eproj[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0 || len2(p.x - P.x, p.y - P.y) > 900 * 900) { eproj.splice(i, 1); continue; }
      var r2 = p.r + P.r;
      if (len2(P.x - p.x, P.y - p.y) <= r2 * r2) {
        _dbg.shot++;
        hurtPlayer(p.dmg);
        eproj.splice(i, 1);
        if (S.mode !== 'play') { return; }
      }
    }
  }

  function updateRings(dt) {
    var i, j, r, e;
    for (i = rings.length - 1; i >= 0; i--) {
      r = rings[i];
      r.r += r.grow * dt;
      if (r.r > r.maxR) { rings.splice(i, 1); continue; }
      for (j = 0; j < enemies.length; j++) {
        e = enemies[j];
        if (e.dead || r.hit.indexOf(e) >= 0) { continue; }
        var rr = r.r + e.r;
        if (len2(e.x - r.x, e.y - r.y) <= rr * rr) {
          r.hit.push(e);
          damageEnemy(e, r.dmg, r.x, r.y);
        }
      }
    }
    for (i = pulses.length - 1; i >= 0; i--) {
      pulses[i].life -= dt;
      if (pulses[i].life <= 0) { pulses.splice(i, 1); }
    }
    for (i = bolts.length - 1; i >= 0; i--) {
      bolts[i].life -= dt;
      if (bolts[i].life <= 0) { bolts.splice(i, 1); }
    }
    for (i = zones.length - 1; i >= 0; i--) {
      var z = zones[i];
      z.life -= dt;
      z.tick -= dt;
      if (z.tick <= 0) {
        z.tick = 0.5;
        hitRadius(z.x, z.y, z.r, z.dmg);
      }
      if (z.life <= 0) { zones.splice(i, 1); }
    }
  }

  function updateGems(dt) {
    var magR = 92 * P.magnet;
    for (var i = gems.length - 1; i >= 0; i--) {
      var g = gems[i];
      g.t += dt;
      var dx = P.x - g.x, dy = P.y - g.y;
      var d2 = dx * dx + dy * dy;
      var d = Math.sqrt(d2) || 1;
      if (d < magR || g.t > 12) {
        var pull = 340 + (magR - Math.min(d, magR)) * 5;
        g.x += (dx / d) * pull * dt;
        g.y += (dy / d) * pull * dt;
      } else {
        g.x += g.vx * dt;
        g.y += g.vy * dt;
        g.vx *= 0.94;
        g.vy *= 0.94;
      }
      if (d < P.r + 10) {
        gems.splice(i, 1);
        if (g.chest) {
          S.pendingLevels++;
          S.flash = 0.28;
          S.flashCol = '#ffd76b';
          addParticle(g.x, g.y, '#ffd76b', 120, 10);
          sfx.pick();
          if (S.mode === 'play') { openLevelUp(); }
        } else if (g.heal) {
          P.hp = Math.min(P.maxHp, P.hp + g.heal);
          addParticle(g.x, g.y, '#6cf48f', 90, 5);
        } else {
          addXp(g.val);
        }
      }
    }
  }

  function updateFx(dt) {
    var i;
    for (i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      p.life -= dt;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.93;
      p.vy *= 0.93;
    }
    for (i = dmgNumbers.length - 1; i >= 0; i--) {
      var n = dmgNumbers[i];
      n.life -= dt;
      n.y += n.vy * dt;
      n.vy *= 0.94;
      if (n.life <= 0) { dmgNumbers.splice(i, 1); }
    }
    if (S.shake > 0) {
      S.shake -= dt * 40;
      if (S.shake < 0) { S.shake = 0; }
    }
    if (S.stageBanner > 0) { S.stageBanner -= dt; }
    if (S.tutorial > 0) { S.tutorial -= dt; }
    if (S.flash > 0) { S.flash -= dt * 2.4; if (S.flash < 0) { S.flash = 0; } }
    if (S.zoomT > 0) { S.zoomT -= dt; }
    var zTarget = S.zoomT > 0 ? 1.05 : 1;
    S.zoom += (zTarget - S.zoom) * Math.min(1, dt * 6);
  }

  function sweepDead() {
    if (!S.deadFlag) { return; }
    S.deadFlag = false;
    var out = [];
    for (var i = 0; i < enemies.length; i++) {
      if (!enemies[i].dead) { out.push(enemies[i]); }
    }
    enemies = out;
  }

  function update(dt) {
    if (S.paused || S.mode !== 'play') { return; }
    updateFx(dt);

    S.t += dt;
    if (S.runMode === 'story' && S.t >= RUN_TIME) { endRun(true); return; }

    var rawStage = Math.floor(S.t / STAGE_TIME);
    var si = S.runMode === 'endless'
      ? rawStage % STAGES.length
      : Math.min(STAGES.length - 1, rawStage);
    if (si !== S.stage) {
      S.stage = si;
      S.stageBanner = 2.6;
      S.shake = 6;
    }

    updatePlayer(dt);
    updateSpawn(dt);
    updateWeapons(dt);
    updateProj(dt);
    if (S.mode !== 'play') { return; }
    updateEnemies(dt);
    if (S.mode !== 'play') { return; }
    updateRings(dt);
    updateGems(dt);
    sweepDead();

    cam.x += (P.x - W / 2 - cam.x) * Math.min(1, dt * 9);
    cam.y += (P.y - H / 2 - cam.y) * Math.min(1, dt * 9);
  }

  function buildHeroCanvas() {
    var c = document.createElement('canvas');
    c.width = HERO_W;
    c.height = HERO_H;
    var hc = c.getContext('2d');
    if (!hc) { return c; }
    hc.imageSmoothingEnabled = false;
    for (var y = 0; y < HERO_H; y++) {
      var row = HERO_SPRITE[y] || '';
      for (var x = 0; x < HERO_W; x++) {
        var col = HERO_PAL[row.charAt(x)];
        if (!col) { continue; }
        hc.fillStyle = col;
        hc.fillRect(x, y, 1, 1);
      }
    }
    return c;
  }
  var heroCanvas = null;

  var iconCache = {};

  function iconCanvas(id) {
    if (iconCache[id]) { return iconCache[id]; }
    var a = ICON_ART[id];
    if (!a) { return null; }
    var c = document.createElement('canvas');
    c.width = 12;
    c.height = 12;
    var cx = c.getContext('2d');
    if (!cx) { return null; }
    cx.imageSmoothingEnabled = false;
    for (var y = 0; y < 12; y++) {
      var row = a.rows[y] || '';
      for (var x = 0; x < 12; x++) {
        var col = a.pal[row.charAt(x)];
        if (!col) { continue; }
        cx.fillStyle = col;
        cx.fillRect(x, y, 1, 1);
      }
    }
    iconCache[id] = c;
    return c;
  }

  var enemyCanvas = {};
  var enemyWhite = {};

  function buildEnemyArt() {
    for (var key in ENEMY_ART) {
      var a = ENEMY_ART[key];
      var c = document.createElement('canvas');
      c.width = a.w;
      c.height = a.h;
      var ec = c.getContext('2d');
      if (!ec) { continue; }
      ec.imageSmoothingEnabled = false;
      for (var y = 0; y < a.h; y++) {
        var row = a.rows[y] || '';
        for (var x = 0; x < a.w; x++) {
          var col = a.pal[row.charAt(x)];
          if (!col) { continue; }
          ec.fillStyle = col;
          ec.fillRect(x, y, 1, 1);
        }
      }
      enemyCanvas[key] = c;

      var wc = document.createElement('canvas');
      wc.width = a.w;
      wc.height = a.h;
      var wc2 = wc.getContext('2d');
      if (wc2) {
        wc2.drawImage(c, 0, 0);
        wc2.globalCompositeOperation = 'source-in';
        wc2.fillStyle = '#ffffff';
        wc2.fillRect(0, 0, a.w, a.h);
      }
      enemyWhite[key] = wc;
    }
  }

  function pxText(str, x, y, color, scale) {
    scale = scale || 1;
    g2.fillStyle = color;
    var cx = x;
    for (var i = 0; i < str.length; i++) {
      var glyph = FONT[str.charAt(i)] || FONT[' '];
      for (var gy = 0; gy < 5; gy++) {
        for (var gx = 0; gx < 3; gx++) {
          if (glyph.charAt(gy * 3 + gx) === '1') {
            g2.fillRect(cx + gx * scale, y + gy * scale, scale, scale);
          }
        }
      }
      cx += 4 * scale;
    }
  }

  function textW(str, scale) {
    scale = scale || 1;
    return str.length * 4 * scale - scale;
  }

  function drawTiles() {
    var st = STAGES[S.stage];
    g2.fillStyle = st.floor;
    g2.fillRect(0, 0, W, H);
    var x0 = Math.floor(cam.x / TILE) - 1;
    var y0 = Math.floor(cam.y / TILE) - 1;
    var cols = Math.ceil(W / TILE) + 3;
    var rows = Math.ceil(H / TILE) + 3;
    for (var ty = 0; ty < rows; ty++) {
      for (var tx = 0; tx < cols; tx++) {
        var gx = x0 + tx, gy = y0 + ty;
        var h = hash2(gx, gy);
        var sx = gx * TILE - cam.x;
        var sy = gy * TILE - cam.y;
        g2.fillStyle = h > 0.55 ? st.tile : st.tileDim;
        g2.fillRect(sx, sy, TILE - 2, TILE - 2);
        if (h > 0.9) {
          g2.fillStyle = st.accent;
          g2.globalAlpha = 0.07;
          g2.fillRect(sx + 14, sy + 14, TILE - 30, TILE - 30);
          g2.globalAlpha = 1;
        }

        var d = hash2(gx * 7 + 11, gy * 13 + 5);
        if (d > 0.84) {
          var rx = sx + 8 + Math.floor(d * 42);
          var ry = sy + 10 + Math.floor(hash2(gy + 3, gx + 7) * 42);
          g2.fillStyle = st.propDark;
          g2.fillRect(rx, ry, 12, 7);
          g2.fillStyle = st.propLight;
          g2.fillRect(rx + 3, ry - 3, 6, 4);
        } else if (d < 0.09) {
          g2.fillStyle = st.propLight;
          g2.fillRect(sx + 22, sy + 34, 3, 3);
          g2.fillRect(sx + 28, sy + 39, 2, 2);
          g2.fillRect(sx + 18, sy + 41, 2, 2);
        }
      }
    }
  }

  function drawEnemy(e) {
    var sx = e.x - cam.x, sy = e.y - cam.y;
    if (sx < -100 || sy < -100 || sx > W + 100 || sy > H + 100) { return; }
    var a = ENEMY_ART[e.art];
    if (!a) { return; }

    g2.fillStyle = 'rgba(6,5,12,0.38)';
    g2.beginPath();
    g2.arc(sx, sy + e.r * 0.55, e.r * 0.95, 0, TAU);
    g2.fill();

    var step = ART * a.scale;
    var w = a.w * step;
    var h = a.h * step;
    var ox = Math.round((sx - w / 2) / ART) * ART;
    var oy = Math.round((sy - h / 2 + e.r * 0.5) / ART) * ART;
    var img = e.flash > 0 ? enemyWhite[e.art] : enemyCanvas[e.art];
    if (img) { g2.drawImage(img, ox, oy, w, h); }

    if (e.boss) {
      g2.strokeStyle = 'rgba(255,70,70,0.5)';
      g2.lineWidth = 2;
      g2.beginPath();
      g2.arc(sx, sy, e.r + 12, 0, TAU);
      g2.stroke();
    }
  }

  function drawHero() {
    if (P.invuln > 0 && (Math.floor(P.invuln * 18) % 2 === 0)) { return; }
    var cx = P.x - cam.x;
    var cy = P.y - cam.y;

    g2.fillStyle = 'rgba(6,8,16,0.42)';
    g2.beginPath(); g2.arc(cx, cy + 13, 15, 0, TAU); g2.fill();

    g2.fillStyle = 'rgba(124,235,58,0.09)';
    g2.beginPath(); g2.arc(cx, cy, 24, 0, TAU); g2.fill();

    var bob = P.moving ? (Math.floor(S.t * 9) % 2) * SPRITE_SCALE : 0;
    var w = HERO_W * SPRITE_SCALE;
    var h = HERO_H * SPRITE_SCALE;
    var ox = Math.round((cx - w / 2) / ART) * ART;
    var oy = Math.round((cy - h / 2 + SPRITE_SCALE * 3 + bob) / ART) * ART;
    g2.drawImage(heroCanvas, ox, oy, w, h);
  }

  function drawNumbers() {
    for (var i = 0; i < dmgNumbers.length; i++) {
      var n = dmgNumbers[i];
      var a = clamp(n.life / 0.7, 0, 1);
      var str = String(n.val);
      var ax = Math.round((n.x - cam.x) / ART - textW(str) / 2);
      var ay = Math.round((n.y - cam.y) / ART);
      pxText(str, ax, ay, a > 0.6 ? '#ffffff' : '#9fd6ff');
    }
  }

  function drawHud() {
    g2.setTransform(1, 0, 0, 1, 0, 0);

    var xpW = Math.round(AW * clamp(P.xp / P.xpNext, 0, 1));
    g2.fillStyle = '#0e1830';
    g2.fillRect(0, 0, AW, 2);
    g2.fillStyle = '#4ad9ff';
    g2.fillRect(0, 0, xpW, 2);

    var barW = 54;
    g2.fillStyle = '#0a1220';
    g2.fillRect(4, 5, barW + 2, 6);
    g2.fillStyle = P.hp / P.maxHp < 0.3 ? '#ff4d6d' : '#3ee06a';
    g2.fillRect(5, 6, Math.round(barW * clamp(P.hp / P.maxHp, 0, 1)), 4);

    pxText('LV' + P.lvl, 4, 13, '#a8c0e0');
    var kt = 'KILL ' + S.kills;
    pxText(kt, AW - 4 - textW(kt), 13, '#8fa2c8');

    var tt = fmtTime(S.t);
    pxText(tt, Math.round(AW / 2 - textW(tt, 2) / 2), 3, '#ffffff', 2);

    var stn = STAGES[S.stage].name;
    pxText(stn, Math.round(AW / 2 - textW(stn) / 2), AH - 9, STAGES[S.stage].accentName || '#b9a6f0');

    if (S.stageBanner > 0) {
      g2.globalAlpha = Math.min(1, S.stageBanner / 0.7);
      pxText(stn, Math.round(AW / 2 - textW(stn, 2) / 2), Math.round(AH / 2) - 34, '#ffffff', 2);
      g2.globalAlpha = 1;
    }

    for (var b = 0; b < enemies.length; b++) {
      if (enemies[b].boss && !enemies[b].dead) {
        var bw = Math.min(AW - 40, 90);
        var bx = Math.round((AW - bw) / 2);
        g2.fillStyle = '#180a12';
        g2.fillRect(bx, 22, bw, 3);
        g2.fillStyle = '#ff3b3b';
        g2.fillRect(bx, 22, Math.round(bw * clamp(enemies[b].hp / enemies[b].maxHp, 0, 1)), 3);
        break;
      }
    }

    var ix = 3;
    var iy = AH - 28;
    for (var i = 0; i < P.weapons.length; i++) {
      var wp = P.weapons[i];
      var wic = iconCanvas(wp.id);
      if (wic) { g2.drawImage(wic, ix, iy, 12, 12); }
      g2.fillStyle = 'rgba(0,0,0,0.6)';
      g2.fillRect(ix, iy + 13, 12, 2);
      g2.fillStyle = wp.evo ? '#ffd76b' : '#7fe8ff';
      g2.fillRect(ix, iy + 13, Math.round(12 * (Math.min(6, wp.lvl) / 6)), 2);
      ix += 12;
    }
    ix += 6;
    for (var tk in P.pass) {
      var tic = iconCanvas(tk);
      if (tic) { g2.drawImage(tic, ix, iy, 12, 12); }
      g2.fillStyle = 'rgba(0,0,0,0.6)';
      g2.fillRect(ix, iy + 13, 12, 2);
      g2.fillStyle = '#8fd7ff';
      g2.fillRect(ix, iy + 13, Math.round(12 * (P.pass[tk] / PASSIVES[tk].max)), 2);
      ix += 12;
    }
  }

  function hudButtons() {
    return [
      { x: AW - 32, y: AH - 26, w: 12, h: 12, key: 'pause' },
      { x: AW - 18, y: AH - 26, w: 12, h: 12, key: 'mute' }
    ];
  }

  function tapHudButton(cx, cy) {
    var bx = cx / ART, by = cy / ART;
    var list = hudButtons();
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      if (bx >= b.x && bx <= b.x + b.w && by >= b.y && by <= b.y + b.h) { return b.key; }
    }
    return null;
  }

  function togglePause() {
    if (S.mode !== 'play') { return; }
    S.paused = !S.paused;
    joystick.active = false;
    joystick.id = null;
    if (!S.paused) { last = 0; }
  }

  function toggleMute() {
    S.muted = !S.muted;
    if (master) { master.gain.value = S.muted ? 0 : 0.14; }
    try { localStorage.setItem('azeroth.muted', S.muted ? '1' : '0'); } catch (e) {}
  }

  function drawHudButtons() {
    var list = hudButtons();
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      g2.fillStyle = 'rgba(20,28,48,0.85)';
      g2.fillRect(b.x, b.y, b.w, b.h);
      g2.fillStyle = 'rgba(140,190,255,0.5)';
      g2.fillRect(b.x, b.y, b.w, 1);
      g2.fillStyle = '#cfe0ff';
      if (b.key === 'pause') {
        if (S.paused) {
          g2.fillRect(b.x + 3, b.y + 3, 2, 6);
          g2.fillRect(b.x + 6, b.y + 3, 2, 6);
        } else {
          g2.fillRect(b.x + 4, b.y + 3, 4, 6);
        }
      } else {
        g2.fillRect(b.x + 3, b.y + 4, 2, 3);
        g2.fillRect(b.x + 5, b.y + 3, 1, 6);
        g2.fillRect(b.x + 7, b.y + 5, 2, 2);
        if (S.muted) {
          g2.fillStyle = '#ff5c7a';
          g2.fillRect(b.x + 2, b.y + 2, 9, 1);
        }
      }
    }
  }

  function drawJoystick() {
    if (!joystick.active) { return; }
    var ox = joystick.ox / ART;
    var oy = joystick.oy / ART;
    var dx = joystick.x - joystick.ox;
    var dy = joystick.y - joystick.oy;
    var d = Math.sqrt(dx * dx + dy * dy) || 1;
    var cap = Math.min(d, 58) / ART;
    var kx = ox + (dx / d) * cap;
    var ky = oy + (dy / d) * cap;
    g2.strokeStyle = 'rgba(150,200,255,0.26)';
    g2.lineWidth = 1;
    g2.beginPath(); g2.arc(ox, oy, 58 / ART, 0, TAU); g2.stroke();
    g2.fillStyle = 'rgba(120,200,255,0.30)';
    g2.beginPath(); g2.arc(kx, ky, 22 / ART, 0, TAU); g2.fill();
  }

  function render() {
    g2.setTransform(1 / ART, 0, 0, 1 / ART, 0, 0);
    g2.imageSmoothingEnabled = false;
    g2.fillStyle = '#080b16';
    g2.fillRect(0, 0, W, H);

    var sx = 0, sy = 0;
    if (S.shake > 0.5) {
      sx = (Math.random() - 0.5) * S.shake;
      sy = (Math.random() - 0.5) * S.shake;
    }
    g2.save();
    if (S.zoom !== 1) {
      g2.translate(W / 2, H / 2);
      g2.scale(S.zoom, S.zoom);
      g2.translate(-W / 2, -H / 2);
    }
    g2.translate(sx, sy);

    drawTiles();

    var i, p;

    for (i = 0; i < zones.length; i++) {
      var z = zones[i];
      g2.fillStyle = 'rgba(255,215,107,0.06)';
      g2.beginPath(); g2.arc(z.x - cam.x, z.y - cam.y, z.r, 0, TAU); g2.fill();
      g2.strokeStyle = 'rgba(255,215,107,0.40)';
      g2.lineWidth = 2;
      g2.beginPath(); g2.arc(z.x - cam.x, z.y - cam.y, z.r, 0, TAU); g2.stroke();
    }

    for (i = 0; i < gems.length; i++) {
      var g = gems[i];
      var gx = g.x - cam.x, gy = g.y - cam.y;
      if (gx < -20 || gy < -20 || gx > W + 20 || gy > H + 20) { continue; }
      if (g.chest) {
        g2.fillStyle = '#8a5a1e';
        g2.fillRect(gx - 5, gy - 3, 10, 7);
        g2.fillStyle = '#ffd76b';
        g2.fillRect(gx - 5, gy - 1, 10, 2);
        g2.fillRect(gx - 1, gy - 5, 2, 4);
      } else if (g.heal) {
        g2.fillStyle = '#6cf48f';
        g2.fillRect(gx - 4, gy - 2, 8, 4);
        g2.fillRect(gx - 2, gy - 4, 4, 8);
      } else {
        g2.fillStyle = g.val >= 5 ? '#ffd76b' : (g.val >= 2 ? '#7fb3ff' : '#7ef9d0');
        var gs = g.val >= 5 ? 5 : 4;
        g2.fillRect(gx - gs / 2, gy - gs / 2, gs, gs);
      }
    }

    for (i = 0; i < enemies.length; i++) { drawEnemy(enemies[i]); }

    drawHero();

    for (i = 0; i < proj.length; i++) {
      p = proj[i];
      var psx = p.x - cam.x, psy = p.y - cam.y;
      if (p.kind === 'glaive') {
        g2.save();
        g2.translate(psx, psy);
        g2.rotate(p.spin);
        g2.fillStyle = '#7ceb3a';
        g2.fillRect(-p.r, -3, p.r * 2, 6);
        g2.fillStyle = '#ceff82';
        g2.fillRect(-p.r, -1, p.r * 2, 2);
        g2.restore();
      } else {
        g2.fillStyle = p.col;
        g2.beginPath(); g2.arc(psx, psy, p.r, 0, TAU); g2.fill();
      }
    }

    for (i = 0; i < eproj.length; i++) {
      p = eproj[i];
      g2.fillStyle = '#ff5c8a';
      g2.fillRect(p.x - cam.x - 3, p.y - cam.y - 3, 6, 6);
    }

    for (i = 0; i < rings.length; i++) {
      var r = rings[i];
      g2.strokeStyle = 'rgba(255,232,154,' + clamp(0.9 * (1 - r.r / r.maxR) + 0.1, 0, 1).toFixed(2) + ')';
      g2.lineWidth = 4;
      g2.beginPath(); g2.arc(r.x - cam.x, r.y - cam.y, r.r, 0, TAU); g2.stroke();
    }
    for (i = 0; i < pulses.length; i++) {
      var pu = pulses[i];
      g2.globalAlpha = pu.life / pu.max;
      g2.strokeStyle = pu.col;
      g2.lineWidth = 3;
      g2.beginPath(); g2.arc(pu.x - cam.x, pu.y - cam.y, pu.r, 0, TAU); g2.stroke();
      g2.globalAlpha = 1;
    }
    for (i = 0; i < bolts.length; i++) {
      var b = bolts[i];
      g2.globalAlpha = b.life / b.max;
      g2.strokeStyle = '#a8dcff';
      g2.lineWidth = 3;
      g2.beginPath();
      g2.moveTo(b.pts[0].x - cam.x, b.pts[0].y - cam.y);
      for (var k = 1; k < b.pts.length; k++) {
        g2.lineTo(b.pts[k].x - cam.x, b.pts[k].y - cam.y);
      }
      g2.stroke();
      g2.globalAlpha = 1;
    }

    for (i = 0; i < parts.length; i++) {
      p = parts[i];
      g2.globalAlpha = Math.max(0, p.life / p.max);
      g2.fillStyle = p.col;
      g2.fillRect(p.x - cam.x - p.size / 2, p.y - cam.y - p.size / 2, p.size, p.size);
    }
    g2.globalAlpha = 1;

    g2.restore();

    g2.setTransform(1, 0, 0, 1, 0, 0);
    if (S.flash > 0.01) {
      g2.globalAlpha = Math.min(0.55, S.flash);
      g2.fillStyle = S.flashCol;
      g2.fillRect(0, 0, AW, AH);
      g2.globalAlpha = 1;
    }
    drawNumbers();
    drawHud();
    drawHudButtons();
    drawJoystick();

    if (S.tutorial > 0 && S.mode === 'play') {
      var tut = 'TRASCINA PER MUOVERTI';
      g2.globalAlpha = Math.min(1, S.tutorial / 0.8);
      pxText(tut, Math.round(AW / 2 - textW(tut) / 2), Math.round(AH * 0.72), '#cfe0ff');
      g2.globalAlpha = 1;
    }

    if (S.paused && S.mode === 'play') {
      g2.fillStyle = 'rgba(6,8,16,0.72)';
      g2.fillRect(0, 0, AW, AH);
      pxText('PAUSA', Math.round(AW / 2 - textW('PAUSA', 2) / 2), Math.round(AH / 2) - 10, '#ffffff', 2);
    }

    if (S.debug) {
      pxText('FPS ' + Math.round(S.fps), 4, AH - 34, S.fps < 45 ? '#ff5c7a' : '#7ceb3a');
    }

    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(art, 0, 0, AW * ART, AH * ART);
  }

  function upgradePool() {
    var pool = [], i, id;
    for (i = 0; i < P.weapons.length; i++) {
      if (P.weapons[i].lvl < WEAPONS[P.weapons[i].id].max) {
        pool.push({ kind: 'w', id: P.weapons[i].id, lvl: P.weapons[i].lvl + 1 });
      }
    }
    for (id in P.pass) {
      if (P.pass[id] < PASSIVES[id].max) {
        pool.push({ kind: 'p', id: id, lvl: P.pass[id] + 1 });
      }
    }
    for (i = 0; i < P.weapons.length; i++) {
      var wq = P.weapons[i];
      var need = EVO_TALENT[wq.id];
      if (!wq.evo && wq.lvl >= 6 && (P.pass[need] || 0) >= 2) {
        pool.push({ kind: 'evo', id: wq.id, lvl: 7 });
      }
    }
    if (slotCount() < 6) {
      for (id in WEAPONS) {
        if (!hasWeapon(id)) { pool.push({ kind: 'w', id: id, lvl: 1 }); }
      }
      for (id in PASSIVES) {
        if (!P.pass[id]) { pool.push({ kind: 'p', id: id, lvl: 1 }); }
      }
    }
    return pool;
  }

  function openLevelUp() {
    S.mode = 'levelup';
    joystick.active = false;
    joystick.id = null;
    var pool = upgradePool();
    var opts = [];
    while (opts.length < 3 && pool.length > 0) {
      var idx = (Math.random() * pool.length) | 0;
      opts.push(pool.splice(idx, 1)[0]);
    }
    if (opts.length === 0) {
      S.pendingLevels = 0;
      S.mode = 'play';
      $levelup.classList.add('hidden');
      return;
    }
    $lvlNum.textContent = String(P.lvl);
    $cards.innerHTML = '';
    for (var i = 0; i < opts.length; i++) {
      (function (opt) {
        var isW = opt.kind === 'w' || opt.kind === 'evo';
        var meta = isW ? WEAPONS[opt.id] : PASSIVES[opt.id];
        var el = document.createElement('button');
        el.className = 'card';
        el.setAttribute('data-id', (isW ? 'w:' : 'p:') + opt.id);
        var cardIco = iconCanvas(opt.id);
        if (cardIco) {
          cardIco.className = 'card-ico';
          el.appendChild(cardIco);
        }
        var body = document.createElement('span');
        body.className = 'card-body';
        body.innerHTML =
          '<b>' + meta.name + '</b>' +
          '<em>' + (opt.kind === 'evo' ? 'EVOLUZIONE' : (isW ? 'ABILITA' : 'TALENTO')) + ' &middot; ' +
            (opt.kind === 'evo' ? 'MAX' : (opt.lvl === 1 ? 'NUOVO' : 'Liv. ' + opt.lvl)) + '</em>' +
          '<span>' + meta.desc + '</span>';
        el.appendChild(body);
        el.addEventListener('click', function () { applyUpgrade(opt); });
        $cards.appendChild(el);
      })(opts[i]);
    }
    $levelup.classList.remove('hidden');
    S.flash = 0.3;
    S.flashCol = '#ffffff';
    S.hitstop = 0.07;
    sfx.level();
  }

  function applyUpgrade(opt) {
    if (opt.kind === 'evo') {
      for (var k = 0; k < P.weapons.length; k++) {
        if (P.weapons[k].id === opt.id) { P.weapons[k].evo = true; P.weapons[k].lvl = 7; }
      }
      S.flash = 0.4;
      S.flashCol = '#ffd76b';
      S.shake = 10;
    } else if (opt.kind === 'w') {
      var found = null;
      for (var i = 0; i < P.weapons.length; i++) {
        if (P.weapons[i].id === opt.id) { found = P.weapons[i]; }
      }
      if (found) { found.lvl++; } else { P.weapons.push({ id: opt.id, lvl: 1, cd: 0.2 }); }
    } else {
      P.pass[opt.id] = (P.pass[opt.id] || 0) + 1;
      recalc();
    }
    S.pendingLevels--;
    if (S.pendingLevels > 0) {
      openLevelUp();
    } else {
      $levelup.classList.add('hidden');
      S.mode = 'play';
    }
  }

  cv.addEventListener('pointerdown', function (ev) {
    if (S.mode !== 'play') { return; }
    ev.preventDefault();
    var hitKey = tapHudButton(ev.clientX, ev.clientY);
    if (hitKey === 'pause') { togglePause(); return; }
    if (hitKey === 'mute') { toggleMute(); return; }
    if (S.paused) { return; }
    joystick.active = true;
    joystick.id = ev.pointerId;
    joystick.ox = ev.clientX;
    joystick.oy = ev.clientY;
    joystick.x = ev.clientX;
    joystick.y = ev.clientY;
  }, { passive: false });

  cv.addEventListener('pointermove', function (ev) {
    if (joystick.id !== ev.pointerId) { return; }
    ev.preventDefault();
    joystick.x = ev.clientX;
    joystick.y = ev.clientY;
  }, { passive: false });

  function endStick(ev) {
    if (joystick.id === ev.pointerId) {
      joystick.active = false;
      joystick.id = null;
    }
  }
  cv.addEventListener('pointerup', endStick);
  cv.addEventListener('pointercancel', endStick);
  window.addEventListener('pointerup', endStick);
  window.addEventListener('pointercancel', endStick);
  window.addEventListener('blur', function () {
    joystick.active = false;
    joystick.id = null;
    keys = {};
  });

  window.addEventListener('keydown', function (ev) { keys[ev.key] = true; });
  window.addEventListener('keyup', function (ev) { keys[ev.key] = false; });

  document.addEventListener('visibilitychange', function () {
    last = 0;
    if (document.hidden && S.mode === 'play') { S.paused = true; }
  });

  function pipsText(lvl, max) {
    var out = '';
    for (var i = 0; i < max; i++) { out += i < lvl ? '\u25CF' : '\u25CB'; }
    return out;
  }

  function shopRow(iconId, name, desc, lvl, max, cost, onBuy) {
    var row = document.createElement('div');
    row.className = 'shop-row';

    var ic = iconCanvas(iconId);
    if (ic) { ic.className = 'shop-ico'; row.appendChild(ic); }

    var txt = document.createElement('div');
    txt.className = 'shop-txt';
    txt.innerHTML = '<b>' + name + '</b><span>' + desc + '</span>';
    row.appendChild(txt);

    var pips = document.createElement('div');
    pips.className = 'pips';
    pips.textContent = pipsText(lvl, max);
    row.appendChild(pips);

    var btn = document.createElement('button');
    var maxed = lvl >= max;
    btn.className = (maxed || meta.shards < cost) ? 'buy off' : 'buy';
    btn.textContent = maxed ? 'MAX' : String(cost);
    btn.addEventListener('click', function () {
      if (maxed) { return; }
      if (meta.shards < cost) { return; }
      meta.shards -= cost;
      onBuy();
      saveMeta();
      renderHub();
      sfx.pick();
    });
    row.appendChild(btn);

    return row;
  }

  function renderHub() {
    if ($hubShards) { $hubShards.textContent = String(meta.shards); }

    if ($shopWeapons) {
      $shopWeapons.innerHTML = '';
      $shopWeapons.appendChild(shopRow('glaive', 'Fucina delle Lame',
        '+' + (meta.weapon * 5) + '% danno permanente', meta.weapon, ARM_MAX, weaponCost(),
        function () { meta.weapon++; }));
    }

    if ($shopArmor) {
      $shopArmor.innerHTML = '';
      $shopArmor.appendChild(shopRow('armor', 'Armeria del Crocevia',
        '+' + (meta.armor * 10) + ' vita, -' + (meta.armor * 2) + '% danni', meta.armor, ARM_MAX, armorCost(),
        function () { meta.armor++; }));
    }

    if ($shopFountain) {
      $shopFountain.innerHTML = '';
      Object.keys(META_TALENTS).forEach(function (id) {
        var t = META_TALENTS[id];
        var lvl = meta.talents[id] || 0;
        var cost = lvl >= t.max ? 0 : t.cost[lvl];
        $shopFountain.appendChild(shopRow(t.icon, t.name, t.desc, lvl, t.max, cost, function () {
          meta.talents[id] = lvl + 1;
        }));
      });
    }
  }

  function refreshEndlessButton() {
    var b = document.getElementById('btn-endless');
    var lock = document.getElementById('endless-lock');
    if (b) { b.classList.toggle('locked', !endlessUnlocked); }
    if (lock) { lock.classList.toggle('hidden', endlessUnlocked); }
  }

  var startBtns = document.querySelectorAll('[data-cls]');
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
  });

  window.addEventListener('resize', resize);

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  var last = 0;
  function frame(now) {
    if (!last) { last = now; }
    var dt = (now - last) / 1000;
    last = now;
    if (dt > 0.05) { dt = 0.05; }
    if (dt < 0) { dt = 0; }
    S.fpsAcc = (S.fpsAcc || 0) * 0.92 + (dt > 0 ? 1 / dt : 0) * 0.08;
    S.fps = S.fpsAcc;
    if (S.mode === 'play' && S.fps > 0 && S.fps < 46) {
      S.lowT = (S.lowT || 0) + dt;
      if (S.lowT > 1.5) { S.lowFx = true; }
    } else {
      S.lowT = 0;
    }
    if (S.hitstop > 0 && S.mode === 'play') {
      S.hitstop -= dt;
      render();
      requestAnimationFrame(frame);
      return;
    }
    update(dt);
    render();
    requestAnimationFrame(frame);
  }

  function boot() {
    heroCanvas = buildHeroCanvas();
    buildEnemyArt();
    S.debug = String(location.search).indexOf('debug') >= 0;
    try { S.muted = localStorage.getItem('azeroth.muted') === '1'; } catch (e) { S.muted = false; }
    try { S.tutorial = localStorage.getItem('azeroth.tutorial') === '1' ? 0 : 7; } catch (e) { S.tutorial = 7; }
    try { localStorage.setItem('azeroth.tutorial', '1'); } catch (e) {}
    refreshEndlessButton();
    renderHub();
    resize();
    cam.x = -W / 2;
    cam.y = -H / 2;
    requestAnimationFrame(frame);
  }

  if (String(location.search).indexOf('debug') >= 0) {
    window.__AZ = {
      S: S,
      P: P,
      counts: function () {
        return { enemies: enemies.length, proj: proj.length, eproj: eproj.length, gems: gems.length, zones: zones.length };
      },
      enemies: function () { return enemies; },
      eproj: function () { return eproj; },
      dmg: function () { return _dbg; },
      gems: function () { return gems; },
      enemyHp: function () {
        var worst = 0;
        for (var i = 0; i < enemies.length; i++) { if (enemies[i].hp < worst) { worst = enemies[i].hp; } }
        return worst;
      }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
