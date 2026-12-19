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
    wblade: { pal: { K: '#3a0e0e', B: '#ff5c5c', L: '#ffcdcd', D: '#a02828' },
      rows: [
      '.....KLK....',
      '....KLBK....',
      '....KLBK....',
      '....KBBK....',
      '....KBBK....',
      '...KKBBKK...',
      '..KDDDDDDK..',
      '...KKBBKK...',
      '....KBBK....',
      '....KDDK....',
      '....KDDK....',
      '.....KK.....'
      ] },
    wflame: { pal: { K: '#3a1a08', B: '#ff963c', L: '#ffe096', D: '#964614' },
      rows: [
      '.......KLK..',
      '......KBBBK.',
      '.....KDBLBK.',
      '......KBLBK.',
      '......KBBBK.',
      '......KDDK..',
      '.....KDDK...',
      '....KDDK....',
      '....KDDK....',
      '...KDDK.....',
      '..KDDK......',
      '.KDDK.......'
      ] },
    wmoon: { pal: { K: '#282842', B: '#c8e0ff', L: '#f5faff', D: '#6e82b4' },
      rows: [
      '......KLLLLL',
      '.....KLLLKLK',
      '....KLBLK.K.',
      '....KLLK....',
      '....KLBLKKK.',
      '.....KLLLDLK',
      '......KLLLLL',
      '.....KDDLLLK',
      '....KDDKKKK.',
      '...KDDK.....',
      '..KDDK......',
      '.KDDK.......'
      ] },
    wtome: { pal: { K: '#1c0c30', B: '#aa78ff', L: '#e2d0ff', D: '#6032aa' },
      rows: [
      '............',
      '............',
      '.....KK.....',
      '.KKKKDDKKKK.',
      'KDBBBDDBBBDK',
      'KDLLLDDLLLDK',
      'KDLKLDDLKLDK',
      'KDLLLDDLLLDK',
      'KDLLLDDLLLDK',
      'KDBBBDDBBBDK',
      '.KKKKDDKKKK.',
      '.....KK.....'
      ] },
    wscythe: { pal: { K: '#122a14', B: '#8ce68c', L: '#dcffdc', D: '#326e3c' },
      rows: [
      '.....KLLLLBK',
      '....KLLBBBK.',
      '....KLBKDK..',
      '....KLBDK...',
      '....KLBDK...',
      '.....KDK....',
      '.....KDK....',
      '....KDK.....',
      '...KDK......',
      '..KKDK......',
      '.KDDK.......',
      '.KDDK.......'
      ] },
  };

  var PROJ_ART = {
    pfire: { pal: { K: '#3c1406', B: '#ff8a3c', L: '#ffe2a0', D: '#c85a1e' },
      rows: [
      '.......K....',
      '...KKKKDK...',
      '..KBBBDK....',
      '.KBLLBBK....',
      '.KLLLBBK....',
      '.KBLLBBK....',
      '.KBBBBBK....',
      '..KBBBK.....',
      '...KKK......',
      '............',
      '............',
      '............'
      ] },
    pshadow: { pal: { K: '#1c0c2e', B: '#b58bff', L: '#ecdcff', D: '#5a3296' },
      rows: [
      '.K..........',
      'KDK.........',
      'DBLK........',
      'KKBLKK......',
      '..KBLLK.....',
      '...KKBLK....',
      '.....KLLK...',
      '.....KLLDK..',
      '......KKK...',
      '............',
      '............',
      '............'
      ] },
    pglaive: { pal: { K: '#122e0c', B: '#7ceb3a', L: '#ceff82', D: '#2c5a12' },
      rows: [
      '...KKLLLKK..',
      '..KLLLBLLLK.',
      '.KLLBBKBBLLK',
      '.KLBKK.KKBLK',
      '..KBK...KBK.',
      '...K.....K..',
      '............',
      '...KK.......',
      '..KDDK......',
      '.KDDK.......',
      '.KDDK.......',
      'KDDK........'
      ] },
    penemy: { pal: { K: '#380c1e', B: '#ff5c8c', L: '#ffcde1', D: '#a02850' },
      rows: [
      '............',
      '............',
      '.....KKK....',
      '....KBBBK...',
      '...KBLLBBK..',
      '...KBLLBBK..',
      '...KBBBBBK..',
      '....KBBBK...',
      '.....KDK....',
      '....KDKDK...',
      '.....KDK....',
      '......K.....'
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
    glaive: { name: 'Warglaive', col: '#7ceb3a', max: 6, cd: 0.95, dmg: 16, desc: 'Lame che inseguono il nemico piu vicino e tornano indietro trapassando la fila.' },
    fireball: { name: 'Palla di Fuoco', col: '#ff8a3d', max: 6, cd: 1.15, dmg: 16, desc: 'Orbe infuocato che esplode a impatto: danno ad area.' },
    whirlwind: { name: 'Turbine', col: '#9fe8ff', max: 6, cd: 0.6, dmg: 11, desc: 'Turbine di lame attorno a te: colpisce tutti i nemici vicini.' },
    holynova: { name: 'Nova Sacra', col: '#ffe89a', max: 6, cd: 1.7, dmg: 18, desc: 'Ondata di luce che si espande e travolge i gruppi.' },
    chain: { name: 'Fulmine a Catena', col: '#7cc6ff', max: 6, cd: 1.5, dmg: 17, desc: 'Fulmine che salta da un nemico all altro: il danno cala a ogni salto.' },
    shadow: { name: 'Dardo d\'Ombra', col: '#b58bff', max: 6, cd: 1.0, dmg: 14, desc: 'Dardo d ombra che perfora la fila senza fermarsi.' },
    conse: { name: 'Consacrazione', col: '#ffd76b', max: 6, cd: 2.6, dmg: 9, desc: 'Terra consacrata: brucia chiunque ci passi sopra per 4 secondi.' }
  };

  var PASSIVES = {
    might: { name: 'Forza', max: 5, desc: '+12% danno a tutte le abilita' },
    haste: { name: 'Rapidità', max: 5, desc: '-8% tempo di ricarica delle abilita' },
    area: { name: 'Ampiezza', max: 5, desc: '+10% area di tutti gli effetti' },
    velocity: { name: 'Velocità', max: 5, desc: '+7% velocita di movimento' },
    magnet: { name: 'Richiamo', max: 5, desc: '+25% raggio di raccolta delle gemme' },
    armor: { name: 'Armatura', max: 5, desc: '-7% danni subiti' },
    vitality: { name: 'Vitalità', max: 5, desc: '+20 vita massima' },
    wisdom: { name: 'Sapienza', max: 5, desc: '+12% esperienza raccolta' },
    regen: { name: 'Rigenerazione', max: 5, desc: '+0.7 vita al secondo (la base di Illidan e 0.35)' }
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
      name: 'DUROTAR', boss: 'SIGNORE DEL TERRORE', floor: '#33241b', 'propDark': '#4a3222', 'propLight': '#6b4a2f', tile: 'rgba(226,180,110,0.045)',
      tileDim: 'rgba(190,140,80,0.022)', accent: 'rgba(255,170,80,0.55)',
      pool: ['kobold', 'murloc', 'defias']
    },
    {
      name: 'FEL OUTLAND', boss: 'INFERNALE ANTICO', floor: '#1c2a17', 'propDark': '#2c3d22', 'propLight': '#3f5a2c', tile: 'rgba(150,240,120,0.045)',
      tileDim: 'rgba(110,200,90,0.022)', accent: 'rgba(124,235,58,0.55)',
      pool: ['felhound', 'kobold', 'defias', 'warlock']
    },
    {
      name: 'CORONA DI GHIACCIO', boss: 'RE LICH', floor: '#1a2431', 'propDark': '#2a3a4d', 'propLight': '#4a6480', tile: 'rgba(150,210,255,0.05)',
      tileDim: 'rgba(110,170,230,0.024)', accent: 'rgba(160,220,255,0.55)',
      pool: ['lich', 'felhound', 'infernal', 'warlock']
    },
    {
      name: 'TEMPIO NERO', boss: 'SIGNORE DELL_ORRORE', floor: '#1f1629', 'propDark': '#332347', 'propLight': '#4a3266', tile: 'rgba(180,130,255,0.05)',
      tileDim: 'rgba(140,100,220,0.024)', accent: 'rgba(190,130,255,0.55)',
      pool: ['abomination', 'infernal', 'lich', 'warlock', 'felhound']
    },
    {
      name: 'ZANGARMARSH', boss: 'IDRA DELLE PALUDI', floor: '#12252a', 'propDark': '#1f3a3d', 'propLight': '#2f5a5e', tile: 'rgba(120,220,210,0.045)',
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
  var $station = document.getElementById('station');
  var $stTitle = document.getElementById('st-title');
  var $stSub = document.getElementById('st-sub');
  var $stIco = document.getElementById('st-ico');
  var $stBody = document.getElementById('st-body');
  var $stClose = document.getElementById('st-close');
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

  var W = 320, H = 560, DPR = 1;

  var S = {
    mode: 'hub',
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
    vigor: { name: 'Vigore', icon: 'vitality', tier: 0, max: 5, desc: '+12 vita massima', cost: [30, 60, 100, 150, 220] },
    force: { name: 'Furia', icon: 'might', tier: 0, max: 5, desc: '+6% danno', cost: [40, 70, 110, 160, 230] },
    alacrity: { name: 'Alacrita', icon: 'haste', tier: 1, max: 5, desc: '+4% velocita attacco', cost: [40, 70, 110, 160, 230] },
    swift: { name: 'Prestanza', icon: 'velocity', tier: 1, max: 5, desc: '+3% movimento', cost: [25, 50, 80, 120, 170] },
    hunger: { name: 'Fame', icon: 'magnet', tier: 2, max: 5, desc: '+15% raccolta XP', cost: [25, 50, 80, 120, 170] },
    greed: { name: 'Cupidigia', icon: 'shard', tier: 2, max: 5, desc: '+10% frammenti', cost: [35, 65, 100, 150, 210] }
  };
  var TALENT_TIERS = [
    { label: 'I', ids: ['vigor', 'force'], need: 0 },
    { label: 'II', ids: ['alacrity', 'swift'], need: 2 },
    { label: 'III', ids: ['hunger', 'greed'], need: 2 }
  ];

  var RACK = {
    glaive: { name: 'Warglaive del Traditore', ability: 'glaive', icon: 'wblade', hp: 160, speed: 166, cost: 0,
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
      desc: 'Dardi perforanti a lunga gittata: colpisci intere file.' }
  };
  var RACK_ORDER = ['glaive', 'chaos', 'flame', 'moon', 'void', 'soul'];
  var ARM_MAX = 10;
  var meta = { shards: 0, weapon: 0, armor: 0, talents: {}, unlocked: { glaive: 1, chaos: 1 }, pick: 'glaive' };
  try {
    var metaRaw = localStorage.getItem(META_KEY);
    if (metaRaw) {
      var metaParsed = JSON.parse(metaRaw);
      if (metaParsed && typeof metaParsed === 'object') {
        meta.shards = metaParsed.shards || 0;
        meta.weapon = metaParsed.weapon || 0;
        meta.armor = metaParsed.armor || 0;
        meta.talents = metaParsed.talents || {};
        meta.unlocked = metaParsed.unlocked || { glaive: 1, chaos: 1 };
        meta.pick = metaParsed.pick || 'glaive';
        if (!meta.unlocked[meta.pick]) { meta.pick = 'glaive'; }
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
    var rk = RACK[meta.pick] || RACK.glaive;
    var c = { hp: rk.hp, speed: rk.speed, start: rk.ability };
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
    $station.classList.add('hidden');
    $over.classList.add('hidden');
    $levelup.classList.add('hidden');
    HUB.open = null;
    initAudio();
  }

  function endRun(win) {
    S.mode = win ? 'win' : 'over';
    if (win && S.runMode === 'story' && !endlessUnlocked) {
      endlessUnlocked = true;
      try { localStorage.setItem('azeroth.endless', '1'); } catch (e) {}
      refreshEndlessButton();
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
    if (e.elite) {
      gems.push({ x: e.x, y: e.y, val: 0, chest: true, vx: 0, vy: 0, t: 0 });
    }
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
      e.burstCd = 3.2;
      e.title = STAGES[S.stage].boss || 'SIGNORE DEL TERRORE';
    } else if (Math.random() < 0.055) {
      e.elite = true;
      e.hp *= 3.2;
      e.maxHp = e.hp;
      e.dmg *= 1.4;
      e.xp *= 3;
      e.r *= 1.15;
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
        e.burstCd -= dt;
        if (e.burstCd <= 0) {
          e.burstCd = 3.6;
          var shots = 10;
          for (var bIdx = 0; bIdx < shots; bIdx++) {
            var ba = (TAU * bIdx) / shots + S.t;
            eproj.push({ x: e.x, y: e.y, vx: Math.cos(ba) * 118, vy: Math.sin(ba) * 118, r: 5, dmg: e.dmg * 0.5, life: 4 });
          }
          S.shake = Math.max(S.shake, 8);
          beep(150, 0.18, 'sawtooth', 0.12, 70);
        }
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

  var projCanvas = {};

  function buildProjArt() {
    for (var key in PROJ_ART) {
      var a = PROJ_ART[key];
      var c = document.createElement('canvas');
      c.width = 12;
      c.height = 12;
      var pc = c.getContext('2d');
      if (!pc) { continue; }
      pc.imageSmoothingEnabled = false;
      for (var y = 0; y < 12; y++) {
        var row = a.rows[y] || '';
        for (var x = 0; x < 12; x++) {
          var col = a.pal[row.charAt(x)];
          if (!col) { continue; }
          pc.fillStyle = col;
          pc.fillRect(x, y, 1, 1);
        }
      }
      projCanvas[key] = c;
    }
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

    if (e.elite) {
      g2.strokeStyle = 'rgba(255,215,107,0.75)';
      g2.lineWidth = 2;
      g2.beginPath();
      g2.arc(sx, sy, e.r + 5, 0, TAU);
      g2.stroke();
      g2.fillStyle = '#ffd76b';
      g2.fillRect(sx - 2, sy - e.r - 12, 4, 3);
      g2.fillRect(sx - 4, sy - e.r - 10, 8, 2);
    }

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
        var bt = enemies[b].title || 'BOSS';
        pxText(bt, Math.round(AW / 2 - textW(bt) / 2), 12, '#ffb3b3');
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
    if (S.mode === 'hub' || S.mode === 'station') {
      renderHubWorld();
      return;
    }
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
      var pimg = p.kind === 'glaive' ? projCanvas.pglaive
        : (p.kind === 'fireball' ? projCanvas.pfire
        : (p.kind === 'shadow' ? projCanvas.pshadow : null));
      if (pimg) {
        var ang = p.kind === 'glaive' ? p.spin : Math.atan2(p.vy, p.vx) + Math.PI / 2;
        g2.save();
        g2.translate(psx, psy);
        g2.rotate(ang);
        g2.drawImage(pimg, -8, -8, 16, 16);
        g2.restore();
      } else {
        g2.fillStyle = p.col;
        g2.beginPath(); g2.arc(psx, psy, p.r, 0, TAU); g2.fill();
      }
    }

    for (i = 0; i < eproj.length; i++) {
      p = eproj[i];
      var eimg = projCanvas.penemy;
      if (eimg) {
        g2.save();
        g2.translate(p.x - cam.x, p.y - cam.y);
        g2.rotate(Math.atan2(p.vy, p.vx) + Math.PI / 2);
        g2.drawImage(eimg, -6, -6, 12, 12);
        g2.restore();
      } else {
        g2.fillStyle = '#ff5c8a';
        g2.fillRect(p.x - cam.x - 3, p.y - cam.y - 3, 6, 6);
      }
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
    if (S.mode === 'hub') {
      ev.preventDefault();
      var hitSt = hubTapStation(ev.clientX, ev.clientY);
      if (hitSt) {
        HUB.x = hitSt.ax;
        HUB.y = hitSt.ay + 46;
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

  window.addEventListener('keydown', function (ev) {
    keys[ev.key] = true;
    if (S.mode === 'hub' && (ev.key === 'e' || ev.key === 'E' || ev.key === 'Enter' || ev.key === ' ')) {
      hubInteract();
    } else if (S.mode === 'station' && (ev.key === 'Escape' || ev.key === 'e' || ev.key === 'E')) {
      closeStation();
    }
  });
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

  function shopRow(iconId, name, desc, lvl, max, cost, onBuy, locked) {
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
    btn.className = (locked || maxed || meta.shards < cost) ? 'buy off' : 'buy';
    btn.textContent = locked ? '\u2014' : (maxed ? 'MAX' : String(cost));
    btn.addEventListener('click', function () {
      if (locked || maxed) { return; }
      if (meta.shards < cost) { return; }
      meta.shards -= cost;
      onBuy();
      saveMeta();
      renderStation(HUB.open);
      sfx.pick();
    });
    row.appendChild(btn);

    return row;
  }

  function tierLevel(tier) {
    var sum = 0;
    TALENT_TIERS[tier].ids.forEach(function (id) { sum += (meta.talents[id] || 0); });
    return sum;
  }

  function tierUnlocked(tier) {
    if (tier === 0) { return true; }
    return tierLevel(tier - 1) >= TALENT_TIERS[tier].need;
  }

  function rackRow(id) {
    var rw = RACK[id];
    var owned = !!meta.unlocked[id];
    var equipped = meta.pick === id;

    var row = document.createElement('div');
    row.className = equipped ? 'shop-row on' : 'shop-row';

    var ic = iconCanvas(rw.icon);
    if (ic) { ic.className = 'shop-ico'; row.appendChild(ic); }

    var txt = document.createElement('div');
    txt.className = 'shop-txt';
    txt.innerHTML = '<b>' + rw.name + '</b><span>' + rw.desc + ' <em>' + rw.hp + ' vita</em></span>';
    row.appendChild(txt);

    var btn = document.createElement('button');
    if (equipped) {
      btn.className = 'buy off';
      btn.textContent = 'USATA';
    } else if (owned) {
      btn.className = 'buy';
      btn.textContent = 'USA';
      btn.addEventListener('click', function () {
        meta.pick = id;
        saveMeta();
        renderStation(HUB.open);
        sfx.pick();
      });
    } else {
      btn.className = meta.shards < rw.cost ? 'buy off' : 'buy';
      btn.textContent = String(rw.cost);
      btn.addEventListener('click', function () {
        if (meta.shards < rw.cost) { return; }
        meta.shards -= rw.cost;
        meta.unlocked[id] = 1;
        meta.pick = id;
        saveMeta();
        renderStation(HUB.open);
        sfx.pick();
      });
    }
    row.appendChild(btn);
    return row;
  }

  // ===================================================================
  //  IL CROCEVIA — mappa camminabile: due vendor, fontana, uscita
  // ===================================================================
  var HUB_W = 452, HUB_H = 828, HUB_WALL = 54, HUB_SPEED = 178;

  var HUB = {
    x: 226, y: 604, face: 1, moving: false,
    cx: 0, cy: 0, camReady: false,
    near: null, open: null, t: 0, embers: [],
    interactT: 0, hintT: 0
  };

  var HUB_STATIONS = [
    { id: 'garrosh', icon: 'wblade', name: 'ARSENALE DI GUERRA', kind: 'forge',
      sub: 'Garrosh vende lame e tempra l acciaio: quello che compri non lo perdi piu.',
      x: 340, y: 264, ax: 336, ay: 332, npc: 'garrosh', talk: 'La forza non chiede permesso.' },
    { id: 'lich', icon: 'wblade', name: 'IL PATTO GELIDO', kind: 'throne',
      sub: 'Il Re Lich baratta vita, armatura e talenti che restano oltre la morte.',
      x: 100, y: 264, ax: 104, ay: 332, npc: 'lichking', talk: 'Anche tu tornerai, come tutti.' },
    { id: 'fountain', icon: 'vitality', name: 'FONTANA FEL', kind: 'fountain',
      sub: 'L acqua ricorda ogni caduta: qui vedi chi sei diventato.',
      x: 220, y: 468, ax: 220, ay: 526, npc: null, talk: '' },
    { id: 'gate', icon: 'glaive', name: 'USCITA', kind: 'gate', gate: true,
      sub: 'Oltre il varco scegli la modalita e parti per Azeroth.',
      x: 220, y: 736, ax: 220, ay: 652, npc: null, talk: '' }
  ];

  var HUB_DECOR = [
    { kind: 'statue', x: 220, y: 150 },
    { kind: 'banner', x: 84, y: 66 }, { kind: 'banner', x: 220, y: 66 }, { kind: 'banner', x: 356, y: 66 },
    { kind: 'torch', x: 56, y: 196 }, { kind: 'torch', x: 396, y: 196 },
    { kind: 'torch', x: 56, y: 470 }, { kind: 'torch', x: 396, y: 470 },
    { kind: 'torch', x: 152, y: 66 }, { kind: 'torch', x: 288, y: 66 },
    { kind: 'brazier', x: 132, y: 748 }, { kind: 'brazier', x: 308, y: 748 },
    { kind: 'crate', x: 72, y: 556 }, { kind: 'crate', x: 104, y: 572 },
    { kind: 'barrel', x: 378, y: 560 }, { kind: 'barrel', x: 402, y: 542 },
    { kind: 'crystal', x: 58, y: 392 }, { kind: 'crystal', x: 86, y: 380 },
    { kind: 'crystal', x: 366, y: 392 }, { kind: 'crystal', x: 394, y: 380 },
    { kind: 'rug', x: 220, y: 468 }
  ];

  var HUB_SOLIDS = [
    { x: 340, y: 250, w: 66, h: 32 },
    { x: 100, y: 246, w: 60, h: 32 },
    { x: 220, y: 452, w: 92, h: 44 },
    { x: 220, y: 722, w: 112, h: 30 },
    { x: 220, y: 150, w: 50, h: 26 },
    { x: 72, y: 564, w: 26, h: 20 }, { x: 104, y: 580, w: 24, h: 18 },
    { x: 378, y: 568, w: 24, h: 20 }, { x: 402, y: 550, w: 24, h: 20 },
    { x: 132, y: 754, w: 26, h: 18 }, { x: 308, y: 754, w: 26, h: 18 }
  ];

  var HUB_NPC_ART = {
    garrosh: {
      w: 20, h: 26,
      pal: { K: '#12160f', S: '#6d8a3c', s: '#516a2a', H: '#1b1b18', h: '#0d0d0b',
        C: '#8f2222', c: '#561212', M: '#4d5360', m: '#2b2f39', G: '#c9a94a',
        T: '#e8e8d8', E: '#ff6a4a' },
      rows: [
        '......KKKKKKKK......',
        '.....KHHHHHHHHK.....',
        '....KHHSSSSSSHHK....',
        '....KHSSSSSSSSHK....',
        '....KhSSEESSEEShK...',
        '....KhSSSSSSSSShK...',
        '....KSSKTSSKTSSK....',
        '....KSSSSSSSSSSK....',
        '.....KKSSSSSSKK.....',
        '......KKKKKKKK......',
        '..KKKMMMMMMMMMMKKK..',
        '.KMMMCCCCCCCCCCMMMK.',
        '.KMMCCCCCGGCCCCCMMK.',
        '.KMCCCCCCCCCCCCCCMK.',
        '.KMCCCCCGGGGCCCCCMK.',
        '.KMCCCCCCCCCCCCCCMK.',
        '..KCCCCCCCCCCCCCCK..',
        '..KCCCKKKKKKKKCCCK..',
        '..KcccK......KcccK..',
        '..KcccK......KcccK..',
        '..KCCCK......KCCCK..',
        '..KCCCK......KCCCK..',
        '..KCCCK......KCCCK..',
        '..KmmmK......KmmmK..',
        '..KmmmK......KmmmK..',
        '..KKKKK......KKKKK..'
      ]
    },
    lichking: {
      w: 20, h: 26,
      pal: { K: '#0a0e15', M: '#4a5468', m: '#2a3242', I: '#8fb8d8', i: '#4d7088',
        G: '#7fe8ff', E: '#d8f8ff' },
      rows: [
        '......KKKKKKKK......',
        '.....KMMMMMMMMK.....',
        '....KMMmmmmmmMMK....',
        '....KMKIIIIIIKMK....',
        '....KMKIEIIEIKMK....',
        '....KMMKIIIIKMMK....',
        '.....KMMKKKKMMK.....',
        '..KKKKMMMMMMMMKKKK..',
        '.KMMMIIMMMMMMIIMMMK.',
        '.KMMIIIIIIIIIIIIMMK.',
        '.KMIIIIKKKKKKIIIIMK.',
        '.KMIIIKKGGGGKKIIIMK.',
        '.KMIIIIIIIIIIIIIIMK.',
        '.KMMIIIIIIIIIIIIMMK.',
        '..KIIIKKKKKKKKIIIK..',
        '..KiiiK......KiiiK..',
        '..KiiiK......KiiiK..',
        '..KiiiK......KiiiK..',
        '..KMMMK......KMMMK..',
        '..KMMMK......KMMMK..',
        '..KKKKK......KKKKK..'
      ]
    }
  };

  var npcCanvas = {};
  var statueCanvas = null;
  var hubT = 0;

  function hubBuildSprite(def) {
    var c = document.createElement('canvas');
    c.width = def.w;
    c.height = def.h;
    var cc = c.getContext('2d');
    if (!cc) { return c; }
    for (var y = 0; y < def.h; y++) {
      var row = def.rows[y] || '';
      for (var x = 0; x < def.w; x++) {
        var col = def.pal[row.charAt(x)];
        if (!col) { continue; }
        cc.fillStyle = col;
        cc.fillRect(x, y, 1, 1);
      }
    }
    return c;
  }

  function hubBuildStatue() {
    var pal = { K: '#151a26', w: '#2c3444', W: '#4a5568', v: '#5c6a80',
      p: '#3c4858', P: '#54627a', q: '#242c3a', g: '#7ceb3a',
      G: '#b8ff8a', h: '#46536a', d: '#1c222e', r: '#2a3442' };
    var c = document.createElement('canvas');
    c.width = HERO_W;
    c.height = HERO_H;
    var cc = c.getContext('2d');
    if (!cc) { return c; }
    for (var y = 0; y < HERO_H; y++) {
      var row = HERO_SPRITE[y] || '';
      for (var x = 0; x < HERO_W; x++) {
        var col = pal[row.charAt(x)];
        if (!col) { continue; }
        cc.fillStyle = col;
        cc.fillRect(x, y, 1, 1);
      }
    }
    return c;
  }

  function hubBuildArt() {
    for (var id in HUB_NPC_ART) { npcCanvas[id] = hubBuildSprite(HUB_NPC_ART[id]); }
    statueCanvas = hubBuildStatue();
  }

  function hubStation(id) {
    for (var i = 0; i < HUB_STATIONS.length; i++) {
      if (HUB_STATIONS[i].id === id) { return HUB_STATIONS[i]; }
    }
    return null;
  }

  function hubClamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  function hubEnter() {
    S.mode = 'hub';
    HUB.near = null;
    HUB.open = null;
    HUB.embers = [];
    HUB.camReady = false;
    $station.classList.add('hidden');
    $over.classList.add('hidden');
    $levelup.classList.add('hidden');
    initAudio();
  }

  function hubRespawn() {
    HUB.x = 226;
    HUB.y = 604;
    HUB.face = 1;
    hubEnter();
  }

  function hubNearest() {
    var best = null, bestD = 1e9;
    for (var i = 0; i < HUB_STATIONS.length; i++) {
      var st = HUB_STATIONS[i];
      var dx = st.ax - HUB.x, dy = st.ay - HUB.y;
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d < 96 && d < bestD) { best = st; bestD = d; }
    }
    return best;
  }

  function hubInteract() {
    var st = HUB.near || hubNearest();
    if (!st) { return; }
    openStation(st.id);
  }

  function updateHub(dt) {
    HUB.t += dt;
    var mx = 0, my = 0;
    if (keys['ArrowLeft'] || keys['a'] || keys['A']) { mx -= 1; }
    if (keys['ArrowRight'] || keys['d'] || keys['D']) { mx += 1; }
    if (keys['ArrowUp'] || keys['w'] || keys['W']) { my -= 1; }
    if (keys['ArrowDown'] || keys['s'] || keys['S']) { my += 1; }
    if (joystick.active) {
      var jx = (joystick.x - joystick.ox) / 46;
      var jy = (joystick.y - joystick.oy) / 46;
      var jl = Math.sqrt(jx * jx + jy * jy);
      if (jl > 1) { jx /= jl; jy /= jl; jl = 1; }
      if (jl > 0.14) { mx = jx; my = jy; }
    }
    var ml = Math.sqrt(mx * mx + my * my);
    if (ml > 1) { mx /= ml; my /= ml; ml = 1; }
    HUB.moving = ml > 0.12;

    if (HUB.moving) {
      if (Math.abs(mx) > 0.2) { HUB.face = mx > 0 ? 1 : -1; }
      var nx = HUB.x + mx * HUB_SPEED * dt;
      var ny = HUB.y + my * HUB_SPEED * dt;
      var r = 11;
      for (var i = 0; i < HUB_SOLIDS.length; i++) {
        var s = HUB_SOLIDS[i];
        var hit = nx + r > s.x - s.w / 2 && nx - r < s.x + s.w / 2 &&
          ny + r > s.y - s.h && ny - r < s.y;
        if (!hit) { continue; }
        var wasOutX = HUB.x - r >= s.x + s.w / 2 || HUB.x + r <= s.x - s.w / 2;
        var wasOutY = HUB.y - r >= s.y || HUB.y + r <= s.y - s.h;
        if (wasOutX) { nx = HUB.x; } else if (wasOutY) { ny = HUB.y; }
      }
      HUB.x = hubClamp(nx, HUB_WALL + 14, HUB_W - HUB_WALL - 14);
      HUB.y = hubClamp(ny, HUB_WALL + 34, HUB_H - 46);
    }

    HUB.near = hubNearest();
    HUB.hintT += dt;

    if (HUB.embers.length < 30 && Math.random() < dt * 12) {
      HUB.embers.push({
        x: 100 + Math.random() * (HUB_W - 200),
        y: HUB_H - 140 - Math.random() * 260,
        vy: -7 - Math.random() * 16,
        vx: (Math.random() - 0.5) * 7,
        life: 2.6 + Math.random() * 3,
        s: Math.random() < 0.28 ? 2 : 1
      });
    }
    for (var e = HUB.embers.length - 1; e >= 0; e--) {
      var p = HUB.embers[e];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) { HUB.embers.splice(e, 1); }
    }

    var tx = HUB_W > W ? hubClamp(HUB.x - W / 2, 0, HUB_W - W) : (HUB_W - W) / 2;
    var ty = HUB_H > H ? hubClamp(HUB.y - H / 2 + 16, 0, HUB_H - H) : (HUB_H - H) / 2;
    if (!HUB.camReady) {
      HUB.cx = tx; HUB.cy = ty; HUB.camReady = true;
    } else {
      HUB.cx += (tx - HUB.cx) * Math.min(1, dt * 7);
      HUB.cy += (ty - HUB.cy) * Math.min(1, dt * 7);
    }
  }

  function hubShadow(x, y, w) {
    g2.fillStyle = 'rgba(3,5,12,0.5)';
    g2.beginPath();
    g2.ellipse(x, y, w, w * 0.4);
    g2.fill();
  }

  function hubBox(x, y, w, h, fill, edge) {
    g2.fillStyle = edge || '#0f1119';
    g2.fillRect(x, y, w, h);
    g2.fillStyle = fill;
    g2.fillRect(x + 1, y + 1, w - 2, h - 2);
  }

  function hubFloor() {
    var camx = HUB.cx, camy = HUB.cy;
    var tile = 62;
    g2.fillStyle = '#080b14';
    g2.fillRect(0, 0, W, H);

    var x0 = Math.floor(camx / tile) - 1, y0 = Math.floor(camy / tile) - 1;
    var cols = Math.ceil(W / tile) + 3, rows = Math.ceil(H / tile) + 3;
    for (var ty = 0; ty < rows; ty++) {
      for (var tx = 0; tx < cols; tx++) {
        var gx = x0 + tx, gy = y0 + ty;
        var wx = gx * tile, wy = gy * tile;
        var sx = Math.round(wx - camx), sy = Math.round(wy - camy);
        var h = hash2(gx, gy);
        var inRoom = wx >= HUB_WALL - tile && wx < HUB_W - HUB_WALL &&
          wy >= HUB_WALL - tile && wy < HUB_H - HUB_WALL;
        if (!inRoom) {
          g2.fillStyle = h > 0.5 ? '#111524' : '#0d111d';
          g2.fillRect(sx, sy, tile, tile);
          g2.fillStyle = 'rgba(255,255,255,0.02)';
          g2.fillRect(sx + 2, sy + 2, tile - 4, 2);
          continue;
        }
        g2.fillStyle = h > 0.52 ? '#232333' : (h > 0.2 ? '#1d1e2c' : '#181926');
        g2.fillRect(sx + 1, sy + 1, tile - 3, tile - 3);
        g2.fillStyle = 'rgba(255,255,255,0.032)';
        g2.fillRect(sx + 2, sy + 2, tile - 5, 2);
        var d = hash2(gx * 5 + 3, gy * 11 + 7);
        if (d > 0.74) {
          g2.fillStyle = '#13141d';
          g2.fillRect(sx + 9, sy + 13, tile - 24, 3);
          g2.fillRect(sx + 15, sy + 32, tile - 38, 2);
        } else if (d < 0.18) {
          g2.fillStyle = 'rgba(124,235,58,0.10)';
          g2.fillRect(sx + 8, sy + 18, 9, 3);
          g2.fillRect(sx + 19, sy + 22, 6, 2);
        }
        if (d > 0.91) {
          g2.fillStyle = '#0e0f17';
          g2.fillRect(sx + 20, sy + 20, 6, 6);
          g2.fillStyle = 'rgba(124,235,58,0.18)';
          g2.fillRect(sx + 21, sy + 21, 3, 3);
        }
      }
    }

    var lx = HUB_WALL - camx, rx = HUB_W - HUB_WALL - camx;
    var ty2 = HUB_WALL - camy, by2 = HUB_H - HUB_WALL - camy;
    g2.fillStyle = 'rgba(6,8,14,0.55)';
    if (lx > 0) { g2.fillRect(0, 0, lx, H); }
    if (rx < W) { g2.fillRect(rx, 0, W - rx, H); }
    if (ty2 > 0) { g2.fillRect(0, 0, W, ty2); }
    if (by2 < H) { g2.fillRect(0, by2, W, H - by2); }

    g2.fillStyle = 'rgba(124,235,58,0.10)';
    if (lx > 0) { g2.fillRect(lx - 3, 0, 3, H); }
    if (rx < W) { g2.fillRect(rx, 0, 3, H); }
    if (ty2 > 0) { g2.fillRect(0, ty2 - 3, W, 3); }
    if (by2 < H) { g2.fillRect(0, by2, W, 3); }

    var path = HUB_W / 2 - camx;
    g2.fillStyle = 'rgba(124,235,58,0.05)';
    g2.fillRect(path - 46, 0, 92, H);
    g2.fillStyle = 'rgba(124,235,58,0.10)';
    g2.fillRect(path - 46, 0, 2, H);
    g2.fillRect(path + 44, 0, 2, H);
  }

  function drawHubStatue(x, y) {
    hubShadow(x, y + 6, 30);
    hubBox(x - 26, y - 16, 52, 22, '#2a2c3c', '#101219');
    hubBox(x - 22, y - 26, 44, 12, '#31343f', '#101219');
    g2.fillStyle = 'rgba(124,235,58,0.16)';
    g2.fillRect(x - 20, y - 24, 40, 2);
    if (statueCanvas) {
      var w = HERO_W * SPRITE_SCALE, h = HERO_H * SPRITE_SCALE;
      g2.globalAlpha = 0.86;
      g2.drawImage(statueCanvas, Math.round(x - w / 2), Math.round(y - 26 - h), w, h);
      g2.globalAlpha = 1;
    }
  }

  function drawHubFountain(x, y) {
    hubShadow(x, y + 8, 54);
    g2.fillStyle = 'rgba(124,235,58,0.10)';
    g2.beginPath(); g2.ellipse(x, y + 6, 62, 26); g2.fill();

    hubBox(x - 46, y - 30, 92, 40, '#2c2e3e', '#0e1018');
    g2.fillStyle = '#3b3f52';
    g2.fillRect(x - 44, y - 28, 88, 5);
    hubBox(x - 40, y - 24, 80, 30, '#123028', '#0a1a16');
    g2.fillStyle = 'rgba(124,235,58,0.55)';
    g2.fillRect(x - 38, y - 22, 76, 3);
    g2.fillStyle = '#3fe08a';
    g2.fillRect(x - 36, y - 14, 72, 16);
    g2.fillStyle = 'rgba(180,255,214,0.7)';
    for (var i = 0; i < 5; i++) {
      var ph = Math.sin(hubT * 1.6 + i * 1.3);
      var wx = x - 30 + i * 15 + Math.sin(hubT * 1.1 + i) * 3;
      g2.fillRect(wx, y - 12 + ph * 2, 6, 2);
    }
    hubBox(x - 10, y - 52, 20, 30, '#33364a', '#0e1018');
    hubBox(x - 7, y - 50, 14, 26, '#454a63', '#232838');
    g2.fillStyle = '#7ceb3a';
    g2.fillRect(x - 4, y - 62, 8, 12);
    g2.fillStyle = '#ceff82';
    g2.fillRect(x - 2, y - 60, 4, 8);
    g2.fillStyle = 'rgba(124,235,58,0.16)';
    g2.beginPath(); g2.arc(x, y - 58, 24 + Math.sin(hubT * 2) * 3, 0, TAU); g2.fill();

    for (var k = 0; k < 8; k++) {
      var t2 = (hubT * 0.7 + k * 0.37) % 1;
      var dx = (k - 3.5) * 9;
      var dy = -34 - t2 * 26;
      g2.fillStyle = 'rgba(124,235,58,' + (0.6 * (1 - t2)).toFixed(2) + ')';
      g2.fillRect(x + dx * (0.4 + t2 * 0.5), y + dy, 2, 3);
    }
  }

  function drawHubForge(x, y) {
    hubShadow(x, y + 6, 42);
    hubBox(x - 36, y - 42, 72, 48, '#2e303f', '#0d0f17');
    g2.fillStyle = '#3d4154';
    g2.fillRect(x - 34, y - 40, 68, 4);
    hubBox(x - 20, y - 30, 40, 26, '#150c08', '#0a0605');
    var fl = Math.sin(hubT * 9) * 2 + Math.sin(hubT * 15.7) * 1.4;
    g2.fillStyle = '#ff5a1e';
    g2.fillRect(x - 16, y - 16 + fl * 0.3, 32, 14);
    g2.fillStyle = '#ffae3c';
    g2.fillRect(x - 12, y - 21 - Math.abs(fl), 24, 11);
    g2.fillStyle = '#ffe89a';
    g2.fillRect(x - 7, y - 17 - Math.abs(fl) * 1.4, 14, 6);
    g2.fillStyle = 'rgba(255,140,40,0.13)';
    g2.beginPath(); g2.arc(x, y - 17, 38 + Math.abs(fl) * 2, 0, TAU); g2.fill();

    hubBox(x - 11, y - 72, 22, 32, '#33364a', '#0e1018');
    hubBox(x - 8, y - 70, 16, 28, '#232630', '#14161f');
    for (var i = 0; i < 4; i++) {
      var t = (hubT * 0.5 + i * 0.25) % 1;
      g2.fillStyle = 'rgba(160,160,180,' + (0.24 * (1 - t)).toFixed(2) + ')';
      g2.fillRect(x - 2 + Math.sin((t + i) * 6) * 6, y - 76 - t * 34, 4, 4);
    }

    g2.fillStyle = '#122e0c'; g2.fillRect(x - 44, y - 6, 4, 34);
    g2.fillStyle = '#7ceb3a'; g2.fillRect(x - 46, y - 12, 8, 7);
    g2.fillStyle = '#ceff82'; g2.fillRect(x - 44, y - 10, 3, 4);
    g2.fillStyle = '#2a2a38'; g2.fillRect(x + 36, y - 8, 4, 32);
    g2.fillStyle = '#b8c4d4'; g2.fillRect(x + 34, y - 14, 8, 7);
    g2.fillStyle = '#6c7a90'; g2.fillRect(x + 30, y + 22, 16, 4);

    hubBox(x + 28, y - 18, 28, 14, '#3a3f52', '#0e1018');
    g2.fillStyle = '#4c5468';
    g2.fillRect(x + 30, y - 24, 24, 8);
    g2.fillStyle = '#6c7a90';
    g2.fillRect(x + 32, y - 26, 20, 3);
    g2.fillStyle = '#8f7434';
    g2.fillRect(x + 39, y - 36, 4, 12);
    g2.fillStyle = '#c9a94a';
    g2.fillRect(x + 34, y - 41, 16, 7);
    g2.fillStyle = '#5a3d22';
    g2.fillRect(x + 41, y - 34, 2, 10);
  }

  function drawHubThrone(x, y) {
    g2.fillStyle = 'rgba(120,200,255,0.10)';
    g2.beginPath(); g2.ellipse(x, y + 6, 58, 24); g2.fill();
    hubShadow(x, y + 8, 44);
    hubBox(x - 34, y - 10, 68, 16, '#1b2430', '#0a0e14');
    g2.fillStyle = '#2a3a4c';
    g2.fillRect(x - 32, y - 8, 64, 3);
    hubBox(x - 28, y - 88, 56, 80, '#26313f', '#0a0e14');
    g2.fillStyle = '#33424f';
    g2.fillRect(x - 26, y - 86, 52, 4);
    g2.fillStyle = '#1b2530';
    g2.fillRect(x - 22, y - 78, 44, 60);
    g2.fillStyle = '#152029';
    g2.fillRect(x - 18, y - 74, 36, 52);

    g2.fillStyle = '#7fa8c8';
    g2.fillRect(x - 30, y - 96, 6, 14);
    g2.fillRect(x + 24, y - 96, 6, 14);
    g2.fillStyle = '#d8f8ff';
    g2.fillRect(x - 28, y - 94, 2, 8);
    g2.fillRect(x + 26, y - 94, 2, 8);

    for (var i = 0; i < 6; i++) {
      var h = 10 + ((i * 7 + Math.floor(hubT * 6)) % 16);
      g2.fillStyle = 'rgba(127,232,255,' + (0.30 + (i % 3) * 0.12).toFixed(2) + ')';
      g2.fillRect(x - 24 + i * 9, y - 74, 3, h);
    }
    g2.fillStyle = 'rgba(127,232,255,0.14)';
    g2.beginPath(); g2.arc(x, y - 52, 26 + Math.sin(hubT * 1.8) * 3, 0, TAU); g2.fill();

    g2.fillStyle = '#1c2a36';
    g2.fillRect(x + 44, y - 70, 6, 70);
    g2.fillStyle = '#7fa8c8';
    g2.fillRect(x + 41, y - 98, 12, 30);
    g2.fillStyle = '#d8f8ff';
    g2.fillRect(x + 45, y - 96, 4, 22);
    g2.fillStyle = '#2a3a4c';
    g2.fillRect(x + 36, y - 62, 22, 5);
  }

  function drawHubGate(x, y) {
    g2.fillStyle = 'rgba(124,235,58,0.08)';
    g2.beginPath(); g2.ellipse(x, y + 4, 88, 32); g2.fill();
    hubShadow(x, y + 6, 60);
    hubBox(x - 58, y - 88, 18, 94, '#2c3040', '#0c0e16');
    hubBox(x + 40, y - 88, 18, 94, '#2c3040', '#0c0e16');
    hubBox(x - 62, y - 98, 124, 16, '#343849', '#0c0e16');
    g2.fillStyle = '#43485e';
    g2.fillRect(x - 56, y - 84, 4, 86);
    g2.fillRect(x + 52, y - 84, 4, 86);
    g2.fillStyle = '#0b1410';
    g2.fillRect(x - 40, y - 82, 80, 82);

    for (var i = 0; i < 5; i++) {
      var t = (hubT * 0.55 + i * 0.2) % 1;
      g2.globalAlpha = 0.10 + t * 0.5;
      g2.fillStyle = i % 2 ? '#7ceb3a' : '#b58bff';
      g2.beginPath();
      g2.ellipse(x, y - 44, 32 * (0.3 + t * 0.7), 38 * (0.3 + t * 0.7));
      g2.fill();
    }
    g2.globalAlpha = 1;
    g2.fillStyle = 'rgba(200,255,180,0.7)';
    g2.beginPath(); g2.ellipse(x, y - 44, 11 + Math.sin(hubT * 3) * 2, 21); g2.fill();
    for (var k = 0; k < 6; k++) {
      var a = hubT * 1.4 + k * 1.047;
      g2.fillStyle = 'rgba(124,235,58,0.8)';
      g2.fillRect(x + Math.cos(a) * 25, y - 44 + Math.sin(a) * 29, 3, 3);
    }
    g2.fillStyle = '#7ceb3a';
    g2.fillRect(x - 64, y - 100, 128, 3);
  }

  function drawHubBanner(x, y) {
    g2.fillStyle = '#3a2a18';
    g2.fillRect(x - 13, y - 6, 26, 3);
    g2.fillStyle = '#2a1240';
    g2.fillRect(x - 11, y - 4, 22, 40);
    g2.fillStyle = '#3d1b5c';
    g2.fillRect(x - 9, y - 2, 18, 36);
    g2.fillStyle = '#7ceb3a';
    g2.fillRect(x - 4, y + 6, 8, 8);
    g2.fillStyle = '#ceff82';
    g2.fillRect(x - 2, y + 8, 4, 4);
    g2.fillStyle = '#6a3c14';
    g2.fillRect(x - 11, y + 36, 22, 3);
    g2.fillStyle = '#2a1240';
    g2.fillRect(x - 1, y + 39, 3, 10);
  }

  function drawHubTorch(x, y) {
    g2.fillStyle = '#2c2e3e';
    g2.fillRect(x - 4, y - 2, 8, 12);
    g2.fillStyle = '#4a4f64';
    g2.fillRect(x - 2, y, 4, 8);
    var f = Math.sin(hubT * 8 + x) * 1.5 + Math.sin(hubT * 13 + y) * 1;
    g2.fillStyle = 'rgba(255,170,60,0.13)';
    g2.beginPath(); g2.arc(x, y - 10, 22, 0, TAU); g2.fill();
    g2.fillStyle = '#ff7a2a';
    g2.fillRect(x - 4, y - 16 + f * 0.3, 8, 12);
    g2.fillStyle = '#ffc650';
    g2.fillRect(x - 2, y - 20 - Math.abs(f), 4, 12);
    g2.fillStyle = '#fff3c0';
    g2.fillRect(x - 1, y - 18 - Math.abs(f), 2, 6);
  }

  function drawHubCrate(x, y) {
    hubShadow(x, y + 3, 14);
    hubBox(x - 11, y - 20, 22, 21, '#4a3520', '#1a1208');
    g2.fillStyle = '#5e4526';
    g2.fillRect(x - 9, y - 18, 18, 3);
    g2.fillStyle = '#3a2a18';
    g2.fillRect(x - 9, y - 10, 18, 2);
    g2.fillRect(x - 2, y - 19, 4, 19);
  }

  function drawHubBarrel(x, y) {
    hubShadow(x, y + 3, 13);
    hubBox(x - 10, y - 22, 20, 23, '#4a3520', '#1a1208');
    g2.fillStyle = '#6e5230';
    g2.fillRect(x - 8, y - 20, 16, 4);
    g2.fillStyle = '#2f3a46';
    g2.fillRect(x - 10, y - 16, 20, 2);
    g2.fillRect(x - 10, y - 6, 20, 2);
  }

  function drawHubBrazier(x, y) {
    hubShadow(x, y + 3, 15);
    hubBox(x - 8, y - 16, 16, 14, '#3a3f52', '#0e1018');
    g2.fillStyle = '#4c5468';
    g2.fillRect(x - 12, y - 20, 24, 6);
    var f = Math.sin(hubT * 7 + x) * 2;
    g2.fillStyle = 'rgba(255,150,40,0.12)';
    g2.beginPath(); g2.arc(x, y - 24, 26, 0, TAU); g2.fill();
    g2.fillStyle = '#ff6a1e';
    g2.fillRect(x - 6, y - 28 + f * 0.2, 12, 10);
    g2.fillStyle = '#ffb340';
    g2.fillRect(x - 4, y - 32 - Math.abs(f) * 0.5, 8, 10);
    g2.fillStyle = '#fff0b8';
    g2.fillRect(x - 2, y - 30 - Math.abs(f) * 0.6, 4, 6);
  }

  function drawHubCrystal(x, y) {
    g2.fillStyle = 'rgba(124,235,58,0.12)';
    g2.beginPath(); g2.arc(x, y - 8, 14, 0, TAU); g2.fill();
    g2.fillStyle = '#1c4a12';
    g2.fillRect(x - 1, y - 10, 3, 10);
    g2.fillStyle = '#7ceb3a';
    g2.fillRect(x - 5, y - 22, 6, 14);
    g2.fillStyle = '#ceff82';
    g2.fillRect(x - 4, y - 20, 2, 6);
    g2.fillStyle = '#4aa826';
    g2.fillRect(x + 3, y - 16, 5, 9);
    g2.fillStyle = '#b58bff';
    g2.fillRect(x + 4, y - 14, 2, 4);
  }

  function hubDrawProp(d) {
    var x = d.x - HUB.cx, y = d.y - HUB.cy;
    if (x < -140 || y < -170 || x > W + 140 || y > H + 140) { return; }
    switch (d.kind) {
      case 'statue': drawHubStatue(x, y); break;
      case 'fountain': drawHubFountain(x, y); break;
      case 'forge': drawHubForge(x, y); break;
      case 'throne': drawHubThrone(x, y); break;
      case 'gate': drawHubGate(x, y); break;
      case 'banner': drawHubBanner(x, y); break;
      case 'torch': drawHubTorch(x, y); break;
      case 'crate': drawHubCrate(x, y); break;
      case 'barrel': drawHubBarrel(x, y); break;
      case 'brazier': drawHubBrazier(x, y); break;
      case 'crystal': drawHubCrystal(x, y); break;
      default: break;
    }
  }

  function drawHubNpc(st) {
    var img = npcCanvas[st.npc];
    if (!img) { return; }
    var def = HUB_NPC_ART[st.npc];
    var x = st.ax - HUB.cx, y = st.ay - HUB.cy;
    if (x < -90 || y < -110 || x > W + 90 || y > H + 90) { return; }
    var bob = Math.sin(hubT * 1.8 + st.ax) * 1;
    hubShadow(x, y + 2, 16);
    if (HUB.near && HUB.near.id === st.id) {
      g2.fillStyle = 'rgba(124,235,58,0.30)';
      g2.beginPath(); g2.ellipse(x, y + 2, 22, 8); g2.fill();
    }
    var w = def.w * SPRITE_SCALE, h = def.h * SPRITE_SCALE;
    g2.save();
    if (st.npc === 'lichelse') { }
    g2.drawImage(img, Math.round(x - w / 2), Math.round(y - h + 2 + bob), w, h);
    g2.restore();

    if (st.npc === 'garrosh') {
      g2.fillStyle = '#2a2e38';
      g2.fillRect(x - w / 2 - 10, y - h + 10, 4, h - 16);
      g2.fillStyle = '#8f9098';
      g2.fillRect(x - w / 2 - 16, y - h + 2, 16, 10);
      g2.fillStyle = '#b8c4d4';
      g2.fillRect(x - w / 2 - 14, y - h + 4, 12, 3);
      g2.fillStyle = '#5a3d22';
      g2.fillRect(x - w / 2 - 9, y - h + 12, 2, h - 20);
    }
    if (st.npc === 'lichking') {
      g2.fillStyle = 'rgba(127,232,255,0.20)';
      g2.beginPath(); g2.arc(x, y - h / 2, 22 + Math.sin(hubT * 2) * 2, 0, TAU); g2.fill();
      g2.fillStyle = '#2a3a4c';
      g2.fillRect(x + w / 2 + 2, y - h - 4, 4, h);
      g2.fillStyle = '#7fa8c8';
      g2.fillRect(x + w / 2 - 2, y - h - 22, 12, 20);
      g2.fillStyle = '#d8f8ff';
      g2.fillRect(x + w / 2 + 1, y - h - 20, 5, 14);
      g2.fillStyle = '#2a3a4c';
      g2.fillRect(x + w / 2 - 6, y - h + 2, 20, 4);
    }
  }

  function drawHubHero() {
    var x = HUB.x - HUB.cx, y = HUB.y - HUB.cy;
    var bob = HUB.moving ? (Math.floor(HUB.t * 9) % 2) * SPRITE_SCALE : 0;
    g2.fillStyle = 'rgba(3,5,12,0.5)';
    g2.beginPath(); g2.arc(x, y + 14, 15, 0, TAU); g2.fill();
    g2.fillStyle = 'rgba(124,235,58,0.10)';
    g2.beginPath(); g2.arc(x, y, 24, 0, TAU); g2.fill();
    var w = HERO_W * SPRITE_SCALE, h = HERO_H * SPRITE_SCALE;
    if (HUB.face < 0) {
      g2.save();
      g2.translate(x * 2, 0);
      g2.scale(-1, 1);
      g2.drawImage(heroCanvas, Math.round(x - w / 2), Math.round(y - h / 2 + SPRITE_SCALE * 3 + bob), w, h);
      g2.restore();
    } else {
      g2.drawImage(heroCanvas, Math.round(x - w / 2), Math.round(y - h / 2 + SPRITE_SCALE * 3 + bob), w, h);
    }
  }

  function hubPrompt(x, y, label, accent) {
    var w = textW(label, 1) + 8;
    var bx = Math.round(x - w / 2), by = Math.round(y);
    g2.fillStyle = 'rgba(6,9,18,0.9)';
    g2.fillRect(bx - 1, by - 1, w + 2, 11);
    g2.strokeStyle = accent;
    g2.lineWidth = 1;
    g2.beginPath();
    g2.rect(bx - 0.5, by - 0.5, w + 1, 11);
    g2.stroke();
    pxText(label, bx + 4, by + 3, '#eaf2ff');
  }

  function renderHubWorld() {
    g2.setTransform(1 / ART, 0, 0, 1 / ART, 0, 0);
    g2.imageSmoothingEnabled = false;
    hubT = HUB.t;

    hubFloor();

    var list = [];
    for (var i = 0; i < HUB_DECOR.length; i++) {
      list.push({ y: HUB_DECOR[i].y, kind: 'decor', d: HUB_DECOR[i] });
    }
    for (var s = 0; s < HUB_STATIONS.length; s++) {
      var st = HUB_STATIONS[s];
      list.push({ y: st.y, kind: 'prop', d: { kind: st.kind, x: st.x, y: st.y } });
      if (st.npc) { list.push({ y: st.ay, kind: 'npc', d: st }); }
    }
    list.push({ y: HUB.y, kind: 'hero', d: null });
    list.sort(function (a, b) { return a.y - b.y; });

    for (var k = 0; k < list.length; k++) {
      var it = list[k];
      if (it.kind === 'hero') { drawHubHero(); }
      else if (it.kind === 'npc') { drawHubNpc(it.d); }
      else { hubDrawProp(it.d); }
    }

    for (var e = 0; e < HUB.embers.length; e++) {
      var p = HUB.embers[e];
      g2.globalAlpha = Math.min(1, p.life / 1.6) * 0.8;
      g2.fillStyle = e % 3 ? '#7ceb3a' : '#b58bff';
      g2.fillRect(Math.round(p.x - HUB.cx), Math.round(p.y - HUB.cy), p.s, p.s);
    }
    g2.globalAlpha = 1;

    var near = HUB.near;
    if (near && S.mode === 'hub') {
      var lift = near.id === 'gate' ? 118 : (near.npc ? 74 : 84);
      hubPrompt(near.x - HUB.cx, near.y - HUB.cy - lift, 'TAP', '#7ceb3a');
    }

    g2.setTransform(1, 0, 0, 1, 0, 0);
    pxText('IL CROCEVIA', 6, 8, '#cfe0ff', 1);
    g2.fillStyle = '#ffd76b';
    g2.fillRect(AW - 50, 8, 4, 4);
    pxText(String(meta.shards), AW - 43, 8, '#ffd76b', 1);

    if (near) {
      pxText(near.name, Math.round(AW / 2 - textW(near.name) / 2), AH - 20, '#ceff82', 1);
    } else {
      var hint = 'MUOVITI';
      pxText(hint, Math.round(AW / 2 - textW(hint) / 2), AH - 20, '#7c8ab0', 1);
    }

    if (S.debug) {
      pxText('FPS ' + Math.round(S.fps), 4, AH - 32, S.fps < 45 ? '#ff5c7a' : '#7ceb3a');
    }

    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(art, 0, 0, AW * ART, AH * ART);
  }

  function hubTapStation(cssX, cssY) {
    var ax = cssX / ART, ay = cssY / ART;
    for (var i = 0; i < HUB_STATIONS.length; i++) {
      var st = HUB_STATIONS[i];
      var x = st.x - HUB.cx, y = st.y - HUB.cy;
      if (Math.abs(ax - x) < 62 && ay < y + 26 && ay > y - 120) { return st; }
    }
    return null;
  }

  function stSection(label) {
    var d = document.createElement('div');
    d.className = 'sec';
    d.textContent = label;
    return d;
  }

  function stNote(html) {
    var p = document.createElement('p');
    p.className = 'note';
    p.innerHTML = html;
    return p;
  }

  function stStat(label, value) {
    var row = document.createElement('div');
    row.className = 'statline';
    row.innerHTML = '<span>' + label + '</span><b>' + value + '</b>';
    return row;
  }

  function renderStation(id) {
    var st = hubStation(id);
    if (!st) { return; }
    if ($hubShards) { $hubShards.textContent = String(meta.shards); }
    $stTitle.textContent = st.name;
    $stSub.textContent = st.sub;
    $stIco.innerHTML = '';
    var ico = iconCanvas(st.icon);
    if (ico) { ico.className = 'shop-ico big'; $stIco.appendChild(ico); }
    $stBody.innerHTML = '';

    if (id === 'garrosh') {
      $stBody.appendChild(stSection('ARMI · COMPRI UNA VOLTA, RESTA'));
      for (var ri = 0; ri < RACK_ORDER.length; ri++) {
        $stBody.appendChild(rackRow(RACK_ORDER[ri]));
      }
      $stBody.appendChild(stSection('FUCINA · DANNO PERMANENTE'));
      $stBody.appendChild(shopRow('wflame', 'Tempra di Garrosh',
        '+' + (meta.weapon * 5) + '% danno su ogni abilita', meta.weapon, ARM_MAX, weaponCost(),
        function () { meta.weapon++; }));
      $stBody.appendChild(stNote('Danno attuale: <b>+' + (meta.weapon * 5 + (meta.talents.force || 0) * 6) + '%</b>.'));
    } else if (id === 'lich') {
      $stBody.appendChild(stSection('CARNE E ACCIAIO · VITA E ARMATURA'));
      $stBody.appendChild(shopRow('armor', 'Patto del Re Lich',
        '+' + (meta.armor * 10) + ' vita massima, -' + (meta.armor * 2) + '% danni subiti',
        meta.armor, ARM_MAX, armorCost(), function () { meta.armor++; }));
      $stBody.appendChild(stSection('TALENTI · RESTANO DOPO LA MORTE'));
      for (var ti = 0; ti < TALENT_TIERS.length; ti++) {
        (function (tier, tierIdx) {
          var open = tierUnlocked(tierIdx);
          var row = document.createElement('div');
          row.className = open ? 'tier' : 'tier locked';
          var lab = document.createElement('div');
          lab.className = 'tier-label';
          lab.textContent = tier.label;
          row.appendChild(lab);
          var nodes = document.createElement('div');
          nodes.className = 'tier-nodes';
          tier.ids.forEach(function (tid) {
            var t = META_TALENTS[tid];
            var lvl = meta.talents[tid] || 0;
            var cost = lvl >= t.max ? 0 : t.cost[lvl];
            nodes.appendChild(shopRow(t.icon, t.name, t.desc, lvl, t.max, cost, function () {
              meta.talents[tid] = lvl + 1;
            }, !open));
          });
          row.appendChild(nodes);
          $stBody.appendChild(row);
        })(TALENT_TIERS[ti], ti);
      }
    } else if (id === 'fountain') {
      var rk = RACK[meta.pick] || RACK.glaive;
      $stBody.appendChild(stSection('CHI SEI DIVENTATO'));
      $stBody.appendChild(stStat('Arma', rk.name));
      $stBody.appendChild(stStat('Abilita iniziale', WEAPONS[rk.ability].name));
      $stBody.appendChild(stStat('Vita di partenza', rk.hp + metaMods().hp));
      $stBody.appendChild(stStat('Danno permanente', '+' + Math.round((metaMods().dmg - 1) * 100) + '%'));
      $stBody.appendChild(stStat('Armatura permanente', '-' + Math.round(metaMods().armor * 100) + '% danni'));
      $stBody.appendChild(stStat('Talenti comprati', String(talentCount()) + ' / ' + talentMax()));
      $stBody.appendChild(stStat('Record', fmtTime(best)));
      $stBody.appendChild(stNote('Frammenti: <b>' + meta.shards + '</b>. Li guadagni uccidendo e sopravvivendo, li spendi qui.'));
    } else if (id === 'gate') {
      $stBody.appendChild(stSection('SCEGLI LA MODALITA'));
      var modes = document.createElement('div');
      modes.className = 'modes';
      var b1 = document.createElement('button');
      b1.className = 'play';
      b1.textContent = 'STORIA · 10:00';
      b1.addEventListener('click', function () { startRun('illidan', 'story'); });
      modes.appendChild(b1);
      var b2 = document.createElement('button');
      b2.className = endlessUnlocked ? 'play ghost' : 'play ghost locked';
      b2.textContent = endlessUnlocked ? 'ENDLESS' : 'ENDLESS · BLOCCATA';
      b2.addEventListener('click', function () {
        if (!endlessUnlocked) { return; }
        startRun('illidan', 'endless');
      });
      modes.appendChild(b2);
      $stBody.appendChild(modes);
      $stBody.appendChild(stNote(endlessUnlocked
        ? 'Cinque mondi in rotazione, nessuna fine.'
        : 'Vinci la storia una volta per sbloccare Endless.'));
      var rk2 = RACK[meta.pick] || RACK.glaive;
      $stBody.appendChild(stSection('PARTI CON'));
      $stBody.appendChild(stStat('Arma', rk2.name));
      $stBody.appendChild(stStat('Vita', rk2.hp + metaMods().hp));
      $stBody.appendChild(stStat('Frammenti', String(meta.shards)));
    }
  }

  function talentCount() {
    var n = 0, id;
    for (id in meta.talents) { n += meta.talents[id] || 0; }
    return n;
  }

  function talentMax() {
    var n = 0, id;
    for (id in META_TALENTS) { n += META_TALENTS[id].max; }
    return n;
  }

  function openStation(id) {
    HUB.open = id;
    HUB.near = hubStation(id);
    renderStation(id);
    $station.classList.remove('hidden');
    S.mode = 'station';
    joystick.active = false;
    joystick.id = null;
    sfx.pick();
  }

  function closeStation() {
    $station.classList.add('hidden');
    S.mode = 'hub';
    HUB.open = null;
    joystick.active = false;
    joystick.id = null;
  }
  function refreshEndlessButton() {
    var b = document.getElementById('btn-endless');
    var lock = document.getElementById('endless-lock');
    if (b) { b.classList.toggle('locked', !endlessUnlocked); }
    if (lock) { lock.classList.toggle('hidden', endlessUnlocked); }
  }

  if ($stClose) { $stClose.addEventListener('click', closeStation); }

  $over.addEventListener('click', function () {
    if (S.mode === 'over' || S.mode === 'win') {
      hubRespawn();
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
    if (S.mode === 'hub') { updateHub(dt); }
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
    buildProjArt();
    hubBuildArt();
    S.debug = String(location.search).indexOf('debug') >= 0;
    try { S.muted = localStorage.getItem('azeroth.muted') === '1'; } catch (e) { S.muted = false; }
    try { S.tutorial = localStorage.getItem('azeroth.tutorial') === '1' ? 0 : 7; } catch (e) { S.tutorial = 7; }
    try { localStorage.setItem('azeroth.tutorial', '1'); } catch (e) {}
    refreshEndlessButton();
    resize();
    hubRespawn();
    cam.x = -W / 2;
    cam.y = -H / 2;
    requestAnimationFrame(frame);
  }

  if (String(location.search).indexOf('debug') >= 0) {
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
      saveMeta: saveMeta,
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
