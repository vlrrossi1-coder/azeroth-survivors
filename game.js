(function () {
  'use strict';

  var TAU = Math.PI * 2;
  var RUN_TIME = 600;
  var STAGE_TIME = 120;
  var MAX_LEVEL = 60;
  var WEAPON_SLOTS = 6;
  var PASSIVE_SLOTS = 4;
  var BOSS_DELAY = 76;
  var PORTAL_W = 152;
  var PORTAL_H = 86;
  var PORTAL_R = 40;
  var MOB_DMG = 0.8;
  var TILE = 84;

  var ART = 2;
  var SPRITE_SCALE = 2;

  var HERO_SPRITE = [
    '...KK................KK...',
    '..KssK..............KssK..',
    '...KsHK............KHsK...',
    '....KHHK..........KHHK....',
    '.....KHHK........KHHK.....',
    '......KHHK......KHHK......',
    '.......KHHK....KHHK.......',
    '........KHHKKKKHHK........',
    '.........KHHhhHHK.........',
    '........KggGGgGGgK........',
    '........KhsSSSSshK........',
    '........KhGGggGGhK........',
    '.......KWhtssssthWK.......',
    '......KWhhssttsshhWK......',
    '.....KKWhhvttttvhhWKK.....',
    '...KKWWWhhkkookkhhWWWKK...',
    'KKKWvWvWhhtSSSSthhWvWvWKKK',
    'GGWWWWWWhhtssssthhWWWWWWGG',
    'bbWWvWvWhhtsggsthhWvWvWWbb',
    'WbbWWWWWggtgssgtggWWWWWbbW',
    'WWbbvWvWsstsggstssWvWvbbWW',
    'KwwbbwwssstgssgtssswwbbwwK',
    '.KwwbbwssstsggstssswbbwwK.',
    '.KWKwbbssstsssstsssbbwKWK.',
    '..K.KKbbsskkookkssbbKK.K..',
    '.....KkkkkddddddkkkkK.....',
    '.....KssssddKKddssssK.....',
    '......KKKdddKKdddKKK......',
    '........KdddKKdddK........',
    '........KdddKKdddK........',
    '........KdddKKdddK........',
    '........KdddKKdddK........',
    '.......KkkkkKKkkkkK.......',
    '.......KkkkkKKkkkkK.......',
    '........KoKK..KoKK........',
    '.........K.....K..........'
  ];
  var HERO_W = 26;
  var HERO_H = 36;
  var HERO_PAL = { K: '#0e0a16', s: '#9d8cb8', S: '#bcabd6', t: '#6d5e88', h: '#1d1529', H: '#31233f', g: '#7ceb3a', G: '#ceff82', w: '#251536', W: '#4a2f66', v: '#6a4691', d: '#191322', k: '#33261a', o: '#c9a94a', b: '#cddaea', B: '#8b9cb5', e: '#f2f7ff' };

  var BOSS_ART = {
    maiev: {
      w: 24, h: 32,
      pal: { K: '#0a0d14', S: '#cbb3dc', H: '#241536', E: '#7fe8ff', C: '#2e2244', c: '#1b142a', M: '#5d6b7a', m: '#2c333d', W: '#b9c6d8', G: '#7ceb3a' },
      rows: [
        '......KKKKKKKKKKKK......',
        '.....KHHHHHHHHHHHHK.....',
        '.....KHHHHHHHHHHHHK.....',
        '.....KHHHHHHHHHHHHK.....',
        'K....KHHKKKKKKKKHHK....K',
        'WK...KHHKSSSSSSKHHK...KW',
        'WWK..KHHKSEESEEKHHK..KWW',
        'KMK..KHHKSSSSSSKHHK..KMK',
        '.KMK.KHHKSSSSSSKHHK.KMK.',
        '..KK.KHHKHHSSHHKHHK.KK..',
        '..KMKKHHKKKKKKKKHHKKMK..',
        '...KMMMMMHHHHHHMMMMMK...',
        '....KMMMMKKKKKKMMMMK....',
        '...KcMMMMCCCCCCMMMMcK...',
        '...KcMMMMCCCCCCMMMMcK...',
        '..KWccKKCCCCCCCCKKccWK..',
        '..KWccKKCCCCCCCCKKccWK..',
        '..KWccKKCCCCCCCCKKccWK..',
        '...KccKKCCCCCCCCKKccK...',
        '...KccKKCCCCCCCCKKccK...',
        '...KWWKKCCCCCCCCKKWWK...',
        '...KWWKKmmmmmmmmKKWWK...',
        '...KWWKCmmmmmmmmCKWWK...',
        '...KWWCCCCCCCCCCCCWWK...',
        '...KWWCCCCCCCCCCCCWWK...',
        '...KWWCCCCCCCCCCCCWWK...',
        '...KWWCGGCCCCCCGGCWWK...',
        '...KWWCCCCCCCCCCCCWWK...',
        '....KKCCCCCCCCCCCCKK....',
        '.....KCCCCCCCCCCCCK.....',
        '.....KCCmCCCCCCmCCK.....',
        '......KmCCCCCCCCmK......'
      ]
    },
    tyrande: {
      w: 24, h: 32,
      pal: { K: '#0d1224', S: '#e6d4f4', H: '#bfe8ff', E: '#ffffff', C: '#33456e', c: '#1d2740', M: '#cbdcf6', m: '#6b7a96', G: '#ffd76b' },
      rows: [
        '......KHHGGGGGGHHK......',
        '......KMMMMMMMMMMK......',
        '.....KHHHHHHHHHHHHK.....',
        '.....KHHKSSSSSSKHHK.....',
        '.....KHHSSSSSssSHHK.....',
        '.....KHHSSSSSssSHHK.....',
        '.....KHHSSEESEESHHK.....',
        '.KK..KHHSSSSSssSHHK.....',
        'KGGK.KHHSSSSSssSHHK.....',
        'KmmK.KHHSSSSSssSHHK.....',
        'KmmK.KHHKSSSSssKHHK.....',
        'mmmmKKHHKKKSSKKKHHKK....',
        'mmmmMMMHKKKKKKKKHMMMK...',
        'KmmKMMMHCMCCCCMCHMMMK...',
        'KmmKCCHHCCMCCMCCHHCCK...',
        'KmmKCCHHCCCCCCCCHHCCK...',
        'KmmKCCHHCCCCCCCCHHCCK...',
        'KmmKCCKKCCCCCCCCKKCCK...',
        'KmmKCCKKCCCCCCCCKKCCK...',
        'KmmKCCKKCCCCCCCCKKCCK...',
        'KmmKCCKKMMMGGMMMKKCCK...',
        'KmmKCCKCMMMGGMMMCKCCK...',
        'KmmKCCCCCCCCCCCCCCCCK...',
        'KmmKSSCCCCCCCCCCCCSSK...',
        'mmmmSSCCCCCCCCCCCCSSK...',
        'KmmKKKCCCCCCCCCCCCKK....',
        'KmmK.KCCCCCCCCCCCCK.....',
        '.KK..KCCCCCCCCCCCCK.....',
        '.....KCCCCCCCCCCCCK.....',
        '.....KCCCCCCCCCCCCK.....',
        '.....KCCMCCCCCCMCCK.....',
        '......KMCCCCCCCCMK......'
      ]
    },
    malfurion: {
      w: 24, h: 32,
      pal: { K: '#0b1408', S: '#c9a882', H: '#2f6a20', E: '#ffe066', C: '#3d5c22', c: '#22340f', B: '#5aa83a', M: '#7a5a2a', m: '#3f2e12', G: '#7ceb3a' },
      rows: [
        'GHHKKGKKKKKKKKKKKKGKKHHG',
        'KHHHHKKHHHHHHHHHHKKHHHHK',
        'KHHHHKKHHHHHHHHHHKKHGGHK',
        'KHHHHKKHHHHHHHHHHKKHBHHK',
        '.KKHHK.KSHSSSsHSK.KBHBK.',
        '..KHHK.KSSSSSssSKKBHHKBK',
        '..KHHK.KSSEESEESK.KBHBKB',
        '...KK..KSSSSSssSK..KKK.K',
        '.......KSSSSSssSK..KmmK.',
        '.......KBBBBBBBBK..KmmK.',
        '.......KBBBBBBBBK..KmmK.',
        '.......KBBBBBBBBK..KmmK.',
        '....KK.KBBBBBBBBK.KKmmK.',
        '...KCCKKCCCCCCCCKKCCmmK.',
        '...KCCKKCCCCCCCCKKCCmmK.',
        '...KCCKKCGGCCGGCKKCCmmK.',
        '...KCCKKCCCCCCCCKKCCmmK.',
        '...KCCKKCCCCCCCCKKCCmmK.',
        '...KCCKKCCCCCCCCKKCCmmK.',
        '...KCCKKCCCCCCCCKKCCmmK.',
        '...KCCKKBBBBBBBBKKCCmmK.',
        '...KCCKCBBBBBBBBCKCCmmK.',
        '...KCCCCCCCCCCCCCCCCmmK.',
        '...KSSCCCCCCCCCCCCSSmmK.',
        '...KSSCCCCCCCCCCCCSSmmK.',
        '....KKCCCCCCCCCCCCKKmmK.',
        '.....KCCCCCCCCCCCCKKmmK.',
        '.....KCCCCCCCCCCCCKKmmK.',
        '.....KCCCCCCCCCCCCKKmmK.',
        '.....KCCCCCCCCCCCCKKmmK.',
        '.....KCCBCCCCCCBCCKKmmK.',
        '......KBCCCCCCCCBK..KK..'
      ]
    },
    jaina: {
      w: 24, h: 32,
      pal: { K: '#0a1020', S: '#f2dcc4', H: '#f0e8cc', E: '#8fd7ff', C: '#27407a', c: '#16244a', M: '#d6e6ff', m: '#6a86b8', G: '#8fd7ff' },
      rows: [
        '.....KHHHHHMMHHHHHK.....',
        '.....KHHHHHHHHHHHHK.....',
        '..KK.KHHHHHHHHHHHHK.....',
        'KKEEKKHHKSSSSSSKHHK.....',
        'MMMMMMHHSSSSSssSHHK.....',
        'MMMMMMHHSSSSSssSHHK.....',
        'MMMMMMHHSSEESEESHHK.....',
        'MMMMMMHHSSSSSssSHHK.....',
        'MMMMMMHHSSSSSssSHHK.....',
        'HHmmHHHHSSSSSssSHHK.....',
        'KKmmKKHHKSSSSssKHHK.....',
        '.KmmKKHHKKKSSKKKHHK.....',
        '.KmmKKHHKKKKKKKKHHKK....',
        '.KmmCCHHCCCCCCCCHHCCK...',
        '.KmmCCHHCMCCCCMCHHCCK...',
        '.KmmCCKKCCCMMCCCKKCCK...',
        '.KmmCCKKCCCCCCCCKKCCK...',
        '.KmmCCKKCCCCCCCCKKCCK...',
        '.KmmCCKKCCCCCCCCKKCCK...',
        '.KmmCCKKCCCCCCCCKKCCK...',
        '.KmmCCKKMMMMMMMMKKCCK...',
        '.KmmCCKCMMMMMMMMCKCCK...',
        '.KmmCCCCCCCCCCCCCCCCK...',
        '.KmmSSCCCCCCCCCCCCSSK...',
        '.KmmSSCCMCCCCCCMCCSSK...',
        '.KmmKKCCCMCCCCMCCCKK....',
        '.KmmKKCCCCCCCCCCCCK.....',
        '.KmmKKCCCCCCCCCCCCK.....',
        '.KmmKKCCCCCCCCCCCCK.....',
        '.KmmKKCCCCCCCCCCCCK.....',
        '.KmmKKCCMCCCCCCMCCK.....',
        '..KK..KMCCCCCCCCMK......'
      ]
    },
    thrall: {
      w: 24, h: 32,
      pal: { K: '#0b1009', S: '#6d8a3c', s: '#4d6526', H: '#1b1b18', E: '#ffd24a', C: '#2a3a52', c: '#16202e', M: '#5a6478', m: '#3a2a18', G: '#c9a94a' },
      rows: [
        '.......KKKKKKKKKK.......',
        '......KHHHHHHHHHHKKKKK..',
        '......KHHHHHHHHHHKGGGGK.',
        '.....KSKKSSSSSSKKMMMMMMK',
        '....KSKKSSSSSssSKMMMMMMK',
        '.....K.KSSSSSssSKMMMMMMK',
        '.......KSSEESEESKGMMMMGK',
        '....KK.KSSSSSssSKMMMMMMK',
        '.K.KGGKKSSSSSssSKKGmmKK.',
        'KGK.KK.KHHHHHHHHK.KmmKGK',
        '.KGKKKKKHHHHHHHHKKKmmGK.',
        '..KMMMMKHHHHHHHHKMMmmK..',
        '..KMMMMCCCCCCCCCCMMmmK..',
        '..KMMMMCCCCCCCCCCMMmmK..',
        '..KMMMMCCCCCCCCCCMMmmK..',
        '..KSSKCCCCCCCCCCCCKmmK..',
        '..KSSKCCCGGCCGGCCCKmmK..',
        '..KSSKCCCGCCCCGCCCKmmK..',
        '..KSSKCCCCCCCCCCCCKmmK..',
        '..KSSKCCCCCCCCCCCCKmmK..',
        '..KSSKCCCCCCCCCCCCKmmK..',
        '..KSSKCCMMMMMMMMCCKmmK..',
        '..KSSKCCMMMMMMMMCCKmmK..',
        '..KSSKKKccccccccKKKmmK..',
        '..KSSK.KccccccccK.KmmK..',
        '..KSSK.KccccccccK.KmmK..',
        '..KSSK.KccccccccK.KmmK..',
        '...KK..KccccccccK.KmmK..',
        '.......KccccccccK.KmmK..',
        '.......KccccccccK.KmmK..',
        '......KmmmmmmmmmmKKmmK..',
        '......KmmmmmmmmmmK.KK...'
      ]
    },
    varian: {
      w: 24, h: 32,
      pal: { K: '#0a0e16', S: '#d8a882', H: '#4a3a2a', E: '#8fd7ff', C: '#22406a', c: '#132039', M: '#aab6c8', m: '#566072', W: '#c8d4e4', G: '#c9a94a' },
      rows: [
        '.......KKKKKKKKKK.......',
        '......KMMMMMMMMMMK......',
        '.....KMMMMMMMMMMMMK.....',
        '.....KMMMMMMMMMMMMK.....',
        '.....KMKSSSSSssSKMK.....',
        '.....KMKSSSSSssSKMK.....',
        '.....KMKSSEESEESKMK.....',
        '.K...KMKSSSSSssSKMK...K.',
        'KMK..KMKHHHHHHHHKMK..KMK',
        '.KMKKKKKHHHHHHHHKKKKKMK.',
        'KKKMMMMKHHHHHHHHKMMMMKKK',
        'GGKMMMMKKKKSSKKKKMMMMKGG',
        'WWKMMMMCCCCCCCCCCMMMMKWW',
        'WWKMMMMCCCCCCCCCCMMMMKWW',
        'WWKMMMMCCCCCCCCCCMMMMKWW',
        'WWKMMKCCCCGCCGCCCCKMMKWW',
        'WWKMMMCCCCCCCCCCCCMMMKWW',
        'WWKMMKCCCCCCCCCCCCKMMKWW',
        'WWKMMKCCCCCCCCCCCCKMMKWW',
        'WWKMMKCCCCCCCCCCCCKMMKWW',
        'WWKMMKCCCCCGGCCCCCKMMKWW',
        'WWKMMKCCGGGGGGGGCCKMMKWW',
        'WWKMMKCCGGGGGGGGCCKMMKWW',
        'WWKMMKKKMMMMMMMMKKKMMKWW',
        'WWKMMK.KMMMMMMMMK.KMMKWW',
        'WWKMMK.KMMMMMMMMK.KMMKWW',
        'WWKMMK.KMMMMMMMMK.KMMKWW',
        'WWKKK..KMMMMMMMMK..KKKWW',
        'WWGGK..KMMMMMMMMK..KGGWW',
        'GGKK...KMMMMMMMMK...KKGG',
        'KK....KmmmmmmmmmmK....KK',
        '......KmmmmmmmmmmK......'
      ]
    },
    uther: {
      w: 24, h: 32,
      pal: { K: '#100f0c', S: '#e6c09a', H: '#eef2ff', E: '#ffe066', C: '#c9a94a', c: '#8a7020', M: '#e8eef8', m: '#8a94a4', B: '#f6f9ff', G: '#ffd76b' },
      rows: [
        '.......KGGKKKKGGGKKKKGGK',
        '......KGMMGMMGMMMMMMMMMM',
        '......KMMMMMMMMMMMMMMMMM',
        '.......KKSSSSSMMMMMMMMMM',
        '.......KSSSSSsGMMMMMMMMG',
        '.......KSSSSSsMMMMMMMMMM',
        '.......KSSEESEESKKmmKKKK',
        '.......KSSSSSssSKKmmK...',
        '.......KSSSSSssSKKmmK...',
        '.......KHBHHHHBHKKmmK...',
        '...KKKKKHHHBBHHHKKmmK...',
        '..KMMMMKHHHHHHHHKMmmMK..',
        '..KMMMGGHHHHHHHHGGmmMK..',
        '..KMMMMMHHHHHHHHMMmmMK..',
        '..KMMMMMMMMMMMMMMMmmMK..',
        '..KMMMMMMMMMMMMMMMmmMK..',
        '..KMMKMMMMGGGGMMMMmmMK..',
        '..KMMKMMMMMGGMMMMMmmMK..',
        '..KMMKMMMMMMMMMMMMmmMK..',
        '..KMMKMMMMMMMMMMMMmmMK..',
        '..KMMKMMMMMMMMMMMMmmMK..',
        '..KMMKMMGGGGGGGGMMmmMK..',
        '..KMMKMMGGGGGGGGMMmmMK..',
        '..KMMKKKMMMMMMMMKKmmMK..',
        '..KMMK.KMMMMMMMMKKmmMK..',
        '..KssK.KMMMMMMMMKKmmsK..',
        '..KssK.KMBMMMMBMKKmmsK..',
        '...KK..KMMMMMMMMKKmmK...',
        '.......KMMMMMMMMKKmmK...',
        '.......KMMMMMMMMK.KK....',
        '......KmmmmmmmmmmK......',
        '......KmmmmmmmmmmK......'
      ]
    },
    anduin: {
      w: 24, h: 32,
      pal: { K: '#0d1118', S: '#f2d4b4', H: '#e2ca74', E: '#8fd7ff', C: '#e8eef8', c: '#a8b4c8', M: '#ffd76b', m: '#a07c20', B: '#fff8dd', G: '#ffe89a' },
      rows: [
        '......KHHMMHHMMHHK......',
        '..KK..KHHHHHHHHHHK......',
        'KKBBKKHHHHHHHHHHHHK.....',
        'GGGGGGHHKSSSSSSKHHK.....',
        'GGGGGGHHSSSSSssSHHK.....',
        'GGGGGGHHSSSSSssSHHK.....',
        'GGGGGGHHSSEESEESHHK.....',
        'GGGGGGHHSSSSSssSHHK.....',
        'KKMMKKHHSSSSSssSHHK.....',
        '.KMMKKHHSSSSSssSHHK.....',
        '.KMMKKHHKSSSSssKHHK.....',
        '.KMMKKHHKKKSSKKKHHK.....',
        '.KMMKKHHKKKKKKKKHHKK....',
        '.KMMCCKKCMCCCCMCKKCCK...',
        '.KMMCCKKCCMCCMCCKKCCK...',
        '.KMMCCKKCCCCCCCCKKCCK...',
        '.KMMCCKKCCCCCCCCKKCCK...',
        '.KMMCCKKCCCCCCCCKKCCK...',
        '.KMMCCKKCCCCCCCCKKCCK...',
        '.KMMCCKKCCCCCCCCKKCCK...',
        '.KMMCCKKMMMMMMMMKKCCK...',
        '.KMMCCKCMMMMMMMMCKCCK...',
        '.KMMCCCCCCCCCCCCCCCCK...',
        '.KMMSSCCCCCCCCCCCCSSK...',
        '.KMMSSCCCCCGGCCCCCSSK...',
        '.KMMKKCCCCCGGCCCCCKK....',
        '.KMMKKCCCCCCCCCCCCK.....',
        '.KMMKKCCCCCCCCCCCCK.....',
        '.KMMKKCCCCCCCCCCCCK.....',
        '.KMMKKCCCCCCCCCCCCK.....',
        '.KMMKKCCMCCCCCCMCCK.....',
        '..KK..KMCCCCCCCCMK......'
      ]
    },
    khadgar: {
      w: 24, h: 32,
      pal: { K: '#0c0d16', S: '#e8c8a8', H: '#dcdcf0', E: '#c8a2ff', C: '#4a2f7a', c: '#2a1a4a', M: '#8f7ad8', m: '#4a3a8a', B: '#ffffff', G: '#b58bff' },
      rows: [
        '.......KKKKKKKKKK.......',
        '......KHHHHHHHHHHK......',
        '..KK..KHHHHHHHHHHK......',
        '.KGGK.KHHHHHHHHHHK..KK..',
        'KGKKGK.KSSSSSssSK..KGGK.',
        '.KEEK..KSSSSSssSK.KGBBGK',
        'KGKKGK.KSSEESEESK.KGKKGK',
        '.KKGK..KSSSSSssSK..KGGK.',
        'KmmK...KSSSSSssSK...KK..',
        'KmmK...KHHHHHHHHK.......',
        'KmmK...KHHHHHHHHK.......',
        'KmmK..KKHHHHHHHHKK......',
        'KmmKKKMMHHHHHHHHMMKK....',
        'KmmKccMMCCCCCCCCMMccK...',
        'KmmKccMMCCCCCCCCMMccK...',
        'KmmKccMMCGGCCGGCMMccK...',
        'KmmKccKKCCCGGCCCKKccK...',
        'KmmKccKKCCCCCCCCKKccK...',
        'KmmKccKKCCCCCCCCKKccK...',
        'KmmKccKKGGGGGGGGKKccK...',
        'KmmKccKCGGGGGGGGCKccK...',
        'KmmKccCCCCCCCCCCCCccK...',
        'KmmKccCCCCCCCCCCCCccK...',
        'KmmKSSCCCCCCCCCCCCSSK...',
        'KmmKSSCCCCCCCCCCCCSSK...',
        'KmmKKKCCCCCCCCCCCCKK....',
        'KmmK.KCCCCCCCCCCCCK.....',
        'KmmK.KCCCCCCCCCCCCK.....',
        'KmmK.KCCCCCCCCCCCCK.....',
        'KmmK.KCCCCCCCCCCCCK.....',
        'KmmK.KCCGCCCCCCGCCK.....',
        '.KK...KGCCCCCCCCGK......'
      ]
    },
    velen: {
      w: 24, h: 32,
      pal: { K: '#0a1018', S: '#9fc0ee', H: '#eef4ff', E: '#d4ffff', C: '#dfe6f6', c: '#9aa8c8', M: '#c8a24a', m: '#6a5a2a', G: '#8ff0ff' },
      rows: [
        '......KHHHGHHGHHHK......',
        '.KK..KHHHHHHHHHHHHK.....',
        'KGGK.KHHHHHHHHHHHHK.....',
        'GKKGKHKKKSSSSSSKKKHK....',
        'KEEK.K.KSSSSSssSK.K.....',
        'GKKGK..KSSSSSssSK.......',
        'KKGK...KSSEESEESK.......',
        'KmmK...KSSSSSssSK.......',
        'KmmK...KSSSSSssSK.......',
        'KmmKK..KHHHHHHHHK..K....',
        'KmmKEK.KHHHHHHHHK.KEK...',
        'KmmKK..KHHHHHHHHK..K....',
        'KmmKKK.KHHHHHHHHK.KK....',
        'KmmKCCKKCCCCCCCCKKCCK...',
        'KmmKCCKKCGCCCCGCKKCCK...',
        'KmmKCCKKCCGCCGCCKKCCK...',
        'KmmKCCKKCCCGGCCCKKCCK...',
        'KmmKCCKKCCCCCCCCKKCCK...',
        'KmmKECKKCCCCCCCCKKCEK...',
        'KmmKCCKKGGGGGGGGKKCCK...',
        'KmmKCCKCGGGGGGGGCKCCK...',
        'KmmKCCCCCCCCCCCCCCCCK...',
        'KmmKCCCCCCCCCCCCCCCCK...',
        'KmmKSSCCCCCCCCCCCCSSK...',
        'KmmKSSCCGCCCCCCGCCSSK...',
        'KmmKKKCCCGCCCCGCCCKK....',
        'KmmK.KCCCCCCCCCCCCK.....',
        'KmmK.KCCCCCCCCCCCCK.....',
        'KmmK.KCCCCCCCCCCCCK.....',
        'KmmK.KCCCCCCCCCCCCK.....',
        'KmmK.KCCGCCCCCCGCCK.....',
        '.KK...KGCCCCCCCCGK......'
      ]
    },
    aman: {
      w: 24, h: 32,
      pal: { K: '#08080f', S: '#dfffff', H: '#f2f8ff', E: '#ffffff', C: '#2a3a6a', c: '#16203c', M: '#e8d47a', m: '#8a7430', G: '#ffe066' },
      rows: [
        '....KKMGMMMGGMMMGMKK....',
        '...KMMMMMMMMMMMMMMMMK...',
        'KK.KMMMMMMMMMMMMMMMMK.KK',
        'GGKKMMKKKSSSSSSKKKMMKKGG',
        'KK.KMMKKSSSSSssSKKMMK.KK',
        'mmK.KK.KSSSSSssSK.KK.Kmm',
        'mmK....KSSEESEESK....Kmm',
        'mmK....KSSSSSssSK....Kmm',
        'mmK....KSSSSSssSK....Kmm',
        'mmK....KSSSSSssSK....Kmm',
        'mmGKKKKKKSSSSssKKKKKKGmm',
        'mmKMMMCCCCCSSCCCCCMMMKmm',
        'mmKMMMCCCCCCCCCCCCMMMKmm',
        'mmKMMMCCCCCCCCCCCCMMMKmm',
        'mmKCCKCCCCCGGCCCCCKCCKmm',
        'KKKCCKCCCCCGGCCCCCKCCKKK',
        '..KCCKCCCCCCCCCCCCKCCK..',
        '..KCCKCCCCCCCCCCCCKCCK..',
        '..KCCKCCCCCCCCCCCCKCCK..',
        '..KCCKCCMMMMMMMMCCKCCK..',
        '..KCCKCCMMMMMMMMCCKCCK..',
        '..KCCKCCCCCCCCCCCCKCCK..',
        '..KCCKCCCCCCCCCCCCKCCK..',
        '..KCCKCCCGCCCCGCCCKCCK..',
        '..KSSKCCCCGCCGCCCCKSSK..',
        '..KSSKCCCCCCCCCCCCKSSK..',
        '...KKKCCCCCCCCCCCCKKK...',
        '.....KCCCCCCCCCCCCK.....',
        '.....KCCCCCCCCCCCCK.....',
        '.....KCCCCCCCCCCCCK.....',
        '.....KCCMCCCCCCMCCK.....',
        '......KMCCCCCCCCMK......'
      ]
    },
    xavius: {
      w: 24, h: 32, scale: 1.05,
      pal: { K: '#0a0c12', D: '#241f33', F: '#3b3450', S: '#6e5a8e', s: '#4a3d63',
        H: '#c8bda8', h: '#8a8172', E: '#b6ff4a', C: '#3a2a3e', R: '#5b2a3c',
        r: '#331727', M: '#3a4a5c', G: '#7cf03a', W: '#e8ffc0' },
      rows: [
        '..K...................K.',
        '..K...................K.',
        '..K...................K.',
        '..KK.................KK.',
        '..KK...............KKK..',
        '..KHK.............KHhK..',
        '..KKhGKKKKKKKKKKKKGhK...',
        '....KKShHHHHHHHHhKKK....',
        '......KKSSSSSSSSK.......',
        '........KhhhhhhK........',
        '........KEsSSsEK........',
        '........KSSSSSSK........',
        '........KSssssSK........',
        'G.......KKsKKsKK.......G',
        '.GG.......KssK......GGG.',
        '.GGG......KssK.....GGG..',
        '.GWG..KKKKDDDDKKKK.GGW..',
        '..WG..KDFFFFFFFFDK.GGW..',
        '..WWG..KCDDDDDCCK..GW...',
        '...WG.KCCCMMMMCCCKGGW...',
        '...WW.KCCCMMMMCCCCGGW...',
        '...GWGCCCCMMMMCCCGGW....',
        '...GWGKCCCMMMMCCCGGW....',
        '....GG.KCCMMMMCCCGG.....',
        '.......KCCCCCCCCK.......',
        '.....KKRRRRRRRRRRKK.....',
        '.....KrrrRRRRRRrrrK.....',
        '......KrrRRRRRRrrK.K....',
        '......KFFFKKKFFrrK..K...',
        '......KFFK...KFFK....K..',
        '......KKDDK..KDDK.......',
        '........KKK..KKK........'
      ]
    },
    sylvanas: {
      w: 24, h: 32, scale: 1.05,
      pal: { K: '#0a0810', C: '#2e2144', c: '#1b1428', S: '#8d95ab', s: '#5c6377',
        E: '#e01020', L: '#3b2a22', l: '#241812', B: '#d6cdb4', b: '#8b8268',
        W: '#a07c50', G: '#cfd8e0' },
      rows: [
        '...........KK...........',
        '.........KKCCKK.........',
        '........KCCCCCCK........',
        '...K...KCCCCCCCCK...K...',
        '....K.KccccccccccK.K....',
        '....KKCccccccccccCKSK...',
        '.....KSCCccccccCCSSKW...',
        '.....KCCCsSSSSsCCCK..W..',
        '......KCCSESSESCCK.K.W..',
        '......KCCSssssSCCK...W..',
        '......KCCSSsSSSCCK.K..WW',
        '......KCCSssssSCCK....WW',
        '.......KCCCCCCCCK..K..WW',
        '........KCCCCCCK....E.WW',
        '......KKBCCCCCCBKKKK...W',
        '......KbBCCCCCCBbK..K..K',
        '......KCCCCCCCCCCK.KK..W',
        '.......KCCCCCCCCK.....WW',
        '.......KCCCCCCCCK..K..WW',
        '........KCCCCCCK......WW',
        '........KCCCCCCK...K..WW',
        '........KLLBBLLK.....W..',
        '......KKCCCCCCCCKK.K.W..',
        '.....KCCCCCCCCCCCCK..W..',
        '....KccccccccccccccKW...',
        '.....KccccccccccccK.K...',
        '......KKKCCKKCCKKK......',
        '.........KK..KK.........',
        '.........KK..KK.........',
        '.........KK..KK.........',
        '.........KlK.KlK........',
        '.........KKK.KKK........'
      ]
    },
    grommash: {
      w: 24, h: 32, scale: 1.08,
      pal: { K: '#0d0a12', S: '#7f9a3c', s: '#57682a', h: '#8fae4a', H: '#241a14',
        Y: '#ffd85c', B: '#e8e0c8', a: '#2a1a16', L: '#6a4a2c', l: '#3a2716',
        R: '#a8302a', r: '#8a2622', T: '#9aa3b6', t: '#4d5563', W: '#6a4a2c',
        A: '#b8c2d4' },
      rows: [
        '...........KK...........',
        '...........KK...........',
        '..........KHHK..........',
        '..........KHHK.KKK......',
        '........KKSSSSKAAAKK....',
        '........KSSSSSaAAAAK....',
        '........KSSSSSaAAAtK....',
        '........KssssssAAAAK....',
        '........KSYSSYSSAAAAW...',
        '.......KSSSSSSSSKAKKW...',
        '......K.KSSSSSSK.K..W...',
        '.....K..KBSaaSBK....W...',
        '......K.KBSSSSBK....W...',
        '...KKKSKSSSSSSSSKKK.W...',
        '...KTTTLSssssssSLSK.W...',
        '...KTTTSLssssssLSSK.W...',
        '...KKKttSLSSSSLSSSK.W...',
        '......KSSSLSSLSSSK..W...',
        '......KSSSSSSSSSSK..W...',
        '......KSSSSSSSSSSK.KK...',
        '......KSSSSSSSSSSK.KW...',
        '.......KLLLBBLLLK...W...',
        '.......KRRRRRRRRK...W...',
        '.......KrrrrrrrrK.......',
        '.......KrrrrrrrrK.......',
        '.......KrrrrrrrrK.......',
        '.......KrrrKKrrrK.......',
        '........KSK..KSK........',
        '........KSK..KSK........',
        '........KSK..KSK........',
        '........KllKKllK........',
        '........KKKKKKKK........'
      ]
    }
  };

  var ENEMY_ART = {
    footman: {
      w: 18, h: 22, scale: 1,
      pal: { K: '#0d1220', S: '#c8a888', s: '#a8876a', C: '#33527e', c: '#1b2a44', M: '#93a6c0', m: '#5d6b7a', W: '#eef4ff', G: '#c9a94a', P: '#3f6ad0', E: '#8fd7ff', h: '#2a2018', T: '#e6c9a0' },
      rows: [
        '..................',
        '......KKKKKK......',
        '.....KMMMMMMK.....',
        '.....KMSSSSMK...K.',
        '.....KMSSSSMK..KWK',
        '.....KMEMMEMK.KWWK',
        '.....KMSSSSMK.KWWK',
        'KKKK.KMSSSSMK.KWWK',
        'MMMMKKKKKKKKKKKWWK',
        'MccMCMMMMMMMMCKWWK',
        'MGGMCCCMMMMCCCGGGG',
        'MGGMCCCCGGCCCCKhhK',
        'MGGMCCCCCCCCCCKKK.',
        'MccMSSCCCCCCSSK...',
        'MccMKKMMMMMMKK....',
        'MMMMKKccKKccK.....',
        'KKKK.KccKKccK.....',
        '.....KccKKccK.....',
        '.....KccKKccK.....',
        '.....KccKKccK.....',
        '....KKKKKKKKKK....',
        '.....KKK..KKK.....'
      ],
      rows2: [
        '..................',
        '......KKKKKK......',
        '.....KMMMMMMK.....',
        '.....KMSSSSMK...K.',
        '.....KMSSSSMK..KWK',
        '.....KMEMMEMK.KWWK',
        '.....KMSSSSMK.KWWK',
        'KKKK.KMSSSSMK.KWWK',
        'MMMMKKKKKKKKKKKWWK',
        'MccMCMMMMMMMMCKWWK',
        'MGGMCCCMMMMCCCGGGG',
        'MGGMCCCCGGCCCCKhhK',
        'MGGMCCCCCCCCCCKKK.',
        'MccMSSCCCCCCSSK...',
        'MccMKKMMMMMMKK....',
        'MMMMKccKKKKccK....',
        'KKKKKccK..KccK....',
        '....KccK..KccK....',
        '....KccK..KccK....',
        '....KccK..KccK....',
        '...KKKKK..KKKKK...',
        '....KKK....KKK....'
      ]
    },
    grunt: {
      w: 18, h: 22, scale: 1.12,
      pal: { K: '#0f1408', S: '#6d8a3c', s: '#4d6526', H: '#1b1b18', C: '#6b3d24', c: '#3a2013', M: '#7a6a4a', m: '#c8d0dc', W: '#eef4ff', G: '#c9a94a', E: '#ffd24a', T: '#f0ecd8', h: '#4a3418', P: '#7a2a1a' },
      rows: [
        '......KKKKKK......',
        '.....KHHHHHHK.....',
        '.....KHSSSSHK...KK',
        '.....KSSSSSSK..Kmm',
        '.....KESSSSEK.KWmm',
        '.....KSSSSSSKKWmmm',
        '.....KTssssTKKWmmm',
        '.....KTKKKKTKKWmmm',
        '...KKMMMMMMMMKKKmm',
        '..KSSKCMMMMCKSSKhK',
        '..KSSKCCCCCCKSSKhK',
        '..KSSKCCCCCCKSSKhK',
        '..KSSKCCCCCCKSSKhK',
        '..KssKCCCCCCKssKhK',
        '...KKKMMMMMMKKKKhK',
        '....KccKKKccK..KhK',
        '....KccK.KccK..KhK',
        '....KccK.KccK..KhK',
        '....KccK.KccK...K.',
        '....KccK.KccK.....',
        '...KKKKK.KKKKK....',
        '....KKK...KKK.....'
      ],
      rows2: [
        '......KKKKKK......',
        '.....KHHHHHHK.....',
        '.....KHSSSSHK...KK',
        '.....KSSSSSSK..Kmm',
        '.....KESSSSEK.KWmm',
        '.....KSSSSSSKKWmmm',
        '.....KTssssTKKWmmm',
        '.....KTKKKKTKKWmmm',
        '...KKMMMMMMMMKKKmm',
        '..KSSKCMMMMCKSSKhK',
        '..KSSKCCCCCCKSSKhK',
        '..KSSKCCCCCCKSSKhK',
        '..KSSKCCCCCCKSSKhK',
        '..KssKCCCCCCKssKhK',
        '...KKKMMMMMMKKKKhK',
        '...KccKKKKKccK.KhK',
        '...KccK...KccK.KhK',
        '...KccK...KccK.KhK',
        '...KccK...KccK..K.',
        '...KccK...KccK....',
        '..KKKKK...KKKKK...',
        '...KKK.....KKK....'
      ]
    },
    sentinel: {
      w: 18, h: 22, scale: 1,
      pal: { K: '#0a0d1a', S: '#b39ad0', s: '#8d76ab', C: '#33456e', c: '#1d2740', H: '#2a1f4a', M: '#a8b6d0', m: '#5a6478', W: '#cfe0ff', G: '#ffd76b', E: '#c8ffff', h: '#6b4a26', T: '#d8c8e8' },
      rows: [
        '..................',
        '......KKKKKK......',
        '.....KHHHHHHK.....',
        '.....KHSSSSHK.....',
        '..KKKSKSSSSKSK....',
        '.KhhKKKESSEKK.....',
        'KhhTKKHSSSSHK.....',
        'KhKTK.KSSSSK......',
        'KhKTK.KKKKKKKK....',
        'KhKTKKMMMMMMCCK...',
        'KhKTKKCCCCCCCCK...',
        'KhKTSKCCCCCCCCK...',
        'KhKTKKCCCCCCCCK...',
        'KhhTKKCCCCCCSSK...',
        '.KhhKKMMMMMMKK....',
        '..KK.KccKKccK.....',
        '.....KccKKccK.....',
        '.....KccKKccK.....',
        '.....KccKKccK.....',
        '.....KccKKccK.....',
        '....KKKKKKKKKK....',
        '.....KKK..KKK.....'
      ],
      rows2: [
        '..................',
        '......KKKKKK......',
        '.....KHHHHHHK.....',
        '.....KHSSSSHK.....',
        '..KKKSKSSSSKSK....',
        '.KhhKKKESSEKK.....',
        'KhhTKKHSSSSHK.....',
        'KhKTK.KSSSSK......',
        'KhKTK.KKKKKKKK....',
        'KhKTKKMMMMMMCCK...',
        'KhKTKKCCCCCCCCK...',
        'KhKTSKCCCCCCCCK...',
        'KhKTKKCCCCCCCCK...',
        'KhhTKKCCCCCCSSK...',
        '.KhhKKMMMMMMKK....',
        '..KKKccKKKKccK....',
        '....KccK..KccK....',
        '....KccK..KccK....',
        '....KccK..KccK....',
        '....KccK..KccK....',
        '...KKKKK..KKKKK...',
        '....KKK....KKK....'
      ]
    },
    rifleman: {
      w: 18, h: 22, scale: 1,
      pal: { K: '#120e0a', S: '#d8a882', s: '#a87c58', H: '#7a5530', C: '#8a5f30', c: '#4a3018', M: '#a07a3c', m: '#6a7078', W: '#eef4ff', G: '#c9a94a', E: '#ffd24a', B: '#e8dcc0', h: '#5a3c1c', T: '#c8b088' },
      rows: [
        '..................',
        '..................',
        '.....KKKKKKKK.....',
        '....KHHHHHHHHK....',
        '.....KSSSSSSK.....',
        '.....KSSSSSSK.....',
        '.....KESSSSEK.....',
        '.....KSSSSSSK.....',
        '....KKBBBBBBKKK...',
        '...KSCBTTTBCCSSKK.',
        '..KSSCCCCCCCCSSMMK',
        '...KKCCCCCmmmmmmmW',
        '....KCCCCChhhhmmmK',
        '....KCCCCCCCCKKKK.',
        '....KCCCCCCCCK....',
        '....KCCCCCCCCK....',
        '....KMMMMMMMMK....',
        '.....KccKKccK.....',
        '.....KccKKccK.....',
        '.....KccKKccK.....',
        '....KKKKKKKKKK....',
        '.....KKK..KKK.....'
      ],
      rows2: [
        '..................',
        '..................',
        '.....KKKKKKKK.....',
        '....KHHHHHHHHK....',
        '.....KSSSSSSK.....',
        '.....KSSSSSSK.....',
        '.....KESSSSEK.....',
        '.....KSSSSSSK.....',
        '....KKBBBBBBKKK...',
        '...KSCBTTTBCCSSKK.',
        '..KSSCCCCCCCCSSMMK',
        '...KKCCCCCmmmmmmmW',
        '....KCCCCChhhhmmmK',
        '....KCCCCCCCCKKKK.',
        '....KCCCCCCCCK....',
        '....KCCCCCCCCK....',
        '....KMMMMMMMMK....',
        '....KccKKKKccK....',
        '....KccK..KccK....',
        '....KccK..KccK....',
        '...KKKKK..KKKKK...',
        '....KKK....KKK....'
      ]
    },
    druid: {
      w: 18, h: 22, scale: 1,
      pal: { K: '#0b1408', S: '#c9a882', s: '#9c7c56', C: '#3d5c22', c: '#22340f', H: '#2f6a20', M: '#7a5a2a', m: '#3f2e12', B: '#5aa83a', G: '#7ceb3a', E: '#ffe066', h: '#6a4c22', T: '#8ab84a' },
      rows: [
        '.KHHK........KKHHK',
        '..KHHKKKKKKKKHHKK.',
        '...KKKHHHHHHKKKKGK',
        '.....KHSSSSHK.KGGG',
        '......KSSSSK..KBMK',
        '......KESSEK...KMK',
        '......KHHHSK...KMK',
        '......KSSSSK...KMK',
        '.....KKKKKKKK..KMK',
        '....KCCCCCCCCK.KMK',
        '...KCKCCCCCCKCKKMK',
        '..KSSKCCCCCCKK.KMK',
        '...KKCCCCCCCCK.KMK',
        '....KCMMMMMMCK.KMK',
        '....KCCCCCCCCK.KMK',
        '....KCCCCCCCCK..K.',
        '...KCCCCCCCCCCK...',
        '...KCCCCCCCCCCK...',
        '...KccccccccccK...',
        '....KKKKKKKKKK....',
        '...KKKKKKKKKK.....',
        '....KKK..KKK......'
      ],
      rows2: [
        '.KHHK........KKHHK',
        '..KHHKKKKKKKKHHKK.',
        '...KKKHHHHHHKKKKGK',
        '.....KHSSSSHK.KGGG',
        '......KSSSSK..KBMK',
        '......KESSEK...KMK',
        '......KHHHSK...KMK',
        '......KSSSSK...KMK',
        '.....KKKKKKKK..KMK',
        '....KCCCCCCCCK.KMK',
        '...KCKCCCCCCKCKKMK',
        '..KSSKCCCCCCKK.KMK',
        '...KKCCCCCCCCK.KMK',
        '....KCMMMMMMCK.KMK',
        '.....KCCCCCCCCKKMK',
        '.....KCCCCCCCCK.K.',
        '....KCCCCCCCCCCK..',
        '....KCCCCCCCCCCK..',
        '....KccccccccccK..',
        '.....KKKKKKKKKK...',
        '....KKKKKKKK......',
        '.....KKKKKK.......'
      ]
    },
    kirintor: {
      w: 18, h: 22, scale: 1,
      pal: { K: '#0c0d18', S: '#e0c0a0', s: '#b89e80', C: '#4a2f7a', c: '#2a1a4a', H: '#33204f', M: '#8f7ad8', m: '#4a3a8a', O: '#b58bff', G: '#b58bff', E: '#d8b8ff', h: '#5a4a22', W: '#e8dcff' },
      rows: [
        '..................',
        '......KKKKKK......',
        '.....KHHHHHHK.....',
        '.....KHSSSSHK...KK',
        '.....KHSSSSHK..Kmm',
        '....K.KESSEK.K.KOK',
        '...KWKKSSSSKKWKKOK',
        '...KOKKSSSSKKOK.K.',
        '..KOKCKKKKKKCKOK..',
        '...KCCCCCCCCCCK...',
        '....KKCCCCCCKK....',
        '.....KCCOCCCK.....',
        '....KCCMMMCCCK....',
        '....KCMMMMMMCK....',
        '....KCCCCCCCCK....',
        '....KCCCCCCCCK....',
        '...KCCCCCCCCCCK...',
        '...KCCCCCCCCCCK...',
        '...KccccccccccK...',
        '....KKKKKKKKKK....',
        '...KKKKKKKKKK.....',
        '....KKK..KKK......'
      ],
      rows2: [
        '..................',
        '......KKKKKK......',
        '.....KHHHHHHK.....',
        '.....KHSSSSHK...KK',
        '.....KHSSSSHK..Kmm',
        '....K.KESSEK.K.KOK',
        '...KWKKSSSSKKWKKOK',
        '...KOKKSSSSKKOK.K.',
        '..KOKCKKKKKKCKOK..',
        '...KCCCCCCCCCCK...',
        '....KKCCCCCCKK....',
        '.....KCCOCCCK.....',
        '....KCCMMMCCCK....',
        '....KCMMMMMMCK....',
        '.....KCCCCCCCCK...',
        '.....KCCCCCCCCK...',
        '....KCCCCCCCCCCK..',
        '....KCCCCCCCCCCK..',
        '....KccccccccccK..',
        '.....KKKKKKKKKK...',
        '....KKKKKKKK......',
        '.....KKKKKK.......'
      ]
    },
    priest: {
      w: 18, h: 22, scale: 1,
      pal: { K: '#12100c', S: '#f0d0b0', s: '#c8ac90', C: '#f0eee2', c: '#b8b6a8', H: '#d8cba4', M: '#ffd76b', m: '#a07c20', G: '#ffe89a', E: '#8fd7ff', h: '#8a7a4a', W: '#ffffff' },
      rows: [
        '.......KKKK.......',
        '......KGGGGK......',
        '.....KHHHHHHK.....',
        '......KSSSSK......',
        '......KSGGSK......',
        '......KEMMEK......',
        '...K..KSGGSK..K...',
        '..KGKKKSSSSKKKGK..',
        '..KKCCKKKKKKCCKK..',
        '.KGKKKCCCCCCKKKGK.',
        '..K..KGGGGGGK..K..',
        '.....KCCCCCCK.....',
        '....KCCCCCCCCK....',
        '....KCMMMMMMCK....',
        '....KCCCCCCCCK....',
        '....KCCCCCCCCK....',
        '...KCCCCCCCCCCK...',
        '...KCCCCCCCCCCK...',
        '...KccccccccccK...',
        '....KKKKKKKKKK....',
        '...KKKKKKKKKK.....',
        '....KKK..KKK......'
      ],
      rows2: [
        '.......KKKK.......',
        '......KGGGGK......',
        '.....KHHHHHHK.....',
        '......KSSSSK......',
        '......KSGGSK......',
        '......KEMMEK......',
        '...K..KSGGSK..K...',
        '..KGKKKSSSSKKKGK..',
        '..KKCCKKKKKKCCKK..',
        '.KGKKKCCCCCCKKKGK.',
        '..K..KGGGGGGK..K..',
        '.....KCCCCCCK.....',
        '....KCCCCCCCCK....',
        '....KCMMMMMMCK....',
        '.....KCCCCCCCCK...',
        '.....KCCCCCCCCK...',
        '....KCCCCCCCCCCK..',
        '....KCCCCCCCCCCK..',
        '....KccccccccccK..',
        '.....KKKKKKKKKK...',
        '....KKKKKKKK......',
        '.....KKKKKK.......'
      ]
    },
    paladin: {
      w: 18, h: 22, scale: 1.16,
      pal: { K: '#11100c', S: '#e6c09a', s: '#bc9a76', C: '#2b4568', c: '#152741', M: '#dfe6f0', m: '#8a94a4', W: '#ffffff', G: '#ffd76b', E: '#ffe066', P: '#c9a94a', h: '#7a5a30', T: '#c8d0dc' },
      rows: [
        '......KKKKKK......',
        '.....KMMMMMMK.....',
        '.....KmMMMMmKK....',
        '....KMMMMMMMSSKKKK',
        '.....KKccccKSSWmmm',
        '......KMMMMKKKmmmm',
        'KKKK..KMMMMK..KmmK',
        'MMMMK..KKKK....KhK',
        'MCCCKKKKKKKKKK.KhK',
        'MCGCMMMGGGGMMMKKhK',
        'MCGCMMmMMMMmMMKKhK',
        'MGGGKGmMMMMmGK.KhK',
        'MCCCKKmMMMMmK..KhK',
        'MCGCKKmMMMMmK..KhK',
        'MCCCKKGGGGGGK..KhK',
        'MMMMKKmmKKmmK...K.',
        'KKKK.KmmKKmmK.....',
        '.....KmmKKmmK.....',
        '.....KmmKKmmK.....',
        '.....KmmKKmmK.....',
        '....KKKKKKKKKK....',
        '.....KKK..KKK.....'
      ],
      rows2: [
        '......KKKKKK......',
        '.....KMMMMMMK.....',
        '.....KmMMMMmKK....',
        '....KMMMMMMMSSKKKK',
        '.....KKccccKSSWmmm',
        '......KMMMMKKKmmmm',
        'KKKK..KMMMMK..KmmK',
        'MMMMK..KKKK....KhK',
        'MCCCKKKKKKKKKK.KhK',
        'MCGCMMMGGGGMMMKKhK',
        'MCGCMMmMMMMmMMKKhK',
        'MGGGKGmMMMMmGK.KhK',
        'MCCCKKmMMMMmK..KhK',
        'MCGCKKmMMMMmK..KhK',
        'MCCCKKGGGGGGK..KhK',
        'MMMMKmmKKKKmmK..K.',
        'KKKKKmmK..KmmK....',
        '....KmmK..KmmK....',
        '....KmmK..KmmK....',
        '....KmmK..KmmK....',
        '...KKKKK..KKKKK...',
        '....KKK....KKK....'
      ]
    },
    huntress: {
      w: 18, h: 22, scale: 1,
      pal: { K: '#0a0c16', S: '#b39ad0', s: '#8d76ab', C: '#3c2a5a', c: '#241a38', H: '#2e2350', M: '#a8b6d0', m: '#5a6478', W: '#d8f0ff', G: '#ffd76b', E: '#bffcff', h: '#5a3c1c', T: '#cbb8e0' },
      rows: [
        '..................',
        '......KKKKKKK.....',
        '.....KHHHHHHHK....',
        '.....KHSSSSHHK..K.',
        '......KSSSSHHK.KWK',
        '.....KKESSEHHKKWWK',
        '....KSKSSSSHHK.KTW',
        '.....KKSSSSHHK.KWW',
        '....KKKKKKKHHKKWWK',
        '...KCMMMMMMMMCKhK.',
        '...KCCCCCCCCCCKhK.',
        '...KCCCCCCCCCCKhK.',
        '...KCCCCCCCCCCKhK.',
        '...KSSCCCCCCSSKhK.',
        '....KKMMMMMMKKKhK.',
        '.....KccKKccK..K..',
        '.....KccKKccK.....',
        '.....KccKKccK.....',
        '.....KccKKccK.....',
        '.....KccKKccK.....',
        '....KKKKKKKKKK....',
        '.....KKK..KKK.....'
      ],
      rows2: [
        '..................',
        '......KKKKKKK.....',
        '.....KHHHHHHHK....',
        '.....KHSSSSHHK..K.',
        '......KSSSSHHK.KWK',
        '.....KKESSEHHKKWWK',
        '....KSKSSSSHHK.KTW',
        '.....KKSSSSHHK.KWW',
        '....KKKKKKKHHKKWWK',
        '...KCMMMMMMMMCKhK.',
        '...KCCCCCCCCCCKhK.',
        '...KCCCCCCCCCCKhK.',
        '...KCCCCCCCCCCKhK.',
        '...KSSCCCCCCSSKhK.',
        '....KKMMMMMMKKKhK.',
        '....KccKKKKccK.K..',
        '....KccK..KccK....',
        '....KccK..KccK....',
        '....KccK..KccK....',
        '....KccK..KccK....',
        '...KKKKK..KKKKK...',
        '....KKK....KKK....'
      ]
    },
    knight: {
      w: 18, h: 22, scale: 1.12,
      pal: { K: '#0c1018', S: '#d8b090', s: '#b08c70', C: '#22406a', c: '#0f1e33', M: '#a8b6c8', m: '#5a6472', W: '#eef4ff', G: '#c9a94a', P: '#c8384a', E: '#8fd7ff', h: '#5a3c1c', T: '#c8d4e0' },
      rows: [
        '......KPPPKK......',
        '.....KMMMMMMK.....',
        '.....KKMMMMKK....K',
        '....KMMMMMMMMK..KW',
        '.....KKEccEKK..KWW',
        '......KMMMMK...KMK',
        '......KMMMMK...KMK',
        'KKKK...KKKK.....K.',
        'MMMMKKKKKKKKKK.KhK',
        'KCCCMMCCCCCCMMKGhK',
        'KGGGMMCCCCCCMMKKhK',
        'KCCCKKCCCCCCKK.KhK',
        'KGGGKKCCCCCCK..KhK',
        'KCCCKKCCCCCCK..KhK',
        'KCCCKKGGGGGGK..KhK',
        'MMMMKKmmKKmmK..KhK',
        'KKKK.KmmKKmmK..KhK',
        '.....KmmKKmmK...K.',
        '.....KmmKKmmK.....',
        '.....KmmKKmmK.....',
        '....KKKKKKKKKK....',
        '.....KKK..KKK.....'
      ],
      rows2: [
        '......KPPPKK......',
        '.....KMMMMMMK.....',
        '.....KKMMMMKK....K',
        '....KMMMMMMMMK..KW',
        '.....KKEccEKK..KWW',
        '......KMMMMK...KMK',
        '......KMMMMK...KMK',
        'KKKK...KKKK.....K.',
        'MMMMKKKKKKKKKK.KhK',
        'KCCCMMCCCCCCMMKGhK',
        'KGGGMMCCCCCCMMKKhK',
        'KCCCKKCCCCCCKK.KhK',
        'KGGGKKCCCCCCK..KhK',
        'KCCCKKCCCCCCK..KhK',
        'KCCCKKGGGGGGK..KhK',
        'MMMMKmmKKKKmmK.KhK',
        'KKKKKmmK..KmmK.KhK',
        '....KmmK..KmmK..K.',
        '....KmmK..KmmK....',
        '....KmmK..KmmK....',
        '...KKKKK..KKKKK...',
        '....KKK....KKK....'
      ]
    },
    treant: {
      w: 18, h: 22, scale: 1.5,
      pal: { K: '#0c1206', B: '#5a4030', b: '#3a2a1e', L: '#4a8a32', l: '#7ceb3a', E: '#ffe066', m: '#2c3020', G: '#c9a94a', W: '#e8f0d0' },
      rows: [
        '....KK......KKK...',
        '...KllK....KlllK..',
        '..KLLLLK..KLLLLK..',
        '.KLLLLLLKKKKKKK...',
        '..KKKKBBBBBBK.....',
        '.....KBBBBBBK.....',
        '.....KBEBBEBK.....',
        '.....KBBBBBBK.....',
        '.....KBKKKKBK...KK',
        'KKKKKBBBBBBBBKKKLL',
        'LLBBKBBBBBBBBKBBBK',
        'KBBBKBBBBBBBBKBBBK',
        'KBBBKBbbbbbbBKBBBK',
        '.KKKKBBBBBBBBKKKK.',
        '....KBBBBBBBBK....',
        '....KBBbBBbBBK....',
        '....KBBBBBBBBK....',
        '....KBBBBBBBBK....',
        '....KBBBBBBBBK....',
        '....KBBBBBBBBK....',
        '....KBBBBBBBBK....',
        '.....KKKKKKKK.....'
      ],
      rows2: [
        '....KK......KKK...',
        '...KllK....KlllK..',
        '..KLLLLK..KLLLLK..',
        '.KLLLLLLKKKKKKK...',
        '..KKKKBBBBBBK.....',
        '.....KBBBBBBK.....',
        '.....KBEBBEBK.....',
        '.....KBBBBBBK.....',
        'KK...KBKKKKBK.....',
        'LLKKKBBBBBBBBKKKKK',
        'KBBBKBBBBBBBBKBBLL',
        'KBBBKBBBBBBBBKBBBK',
        'KBBBKBbbbbbbBKBBBK',
        '.KKKKBBBBBBBBKKKK.',
        '....KBBBBBBBBK....',
        '....KBBbBBbBBK....',
        '....KBBBBBBBBK....',
        '....KBBBBBBBBK....',
        '....KBBBBBBBBK....',
        '....KBBBBBBBBK....',
        '....KBBBBBBBBK....',
        '.....KKKKKKKK.....'
      ]
    },
    elemental: {
      w: 18, h: 22, scale: 1.28,
      pal: { K: '#0a1420', C: '#3a7ab8', c: '#24507a', W: '#a8e8ff', w: '#6ec8ff', E: '#ffffff', m: '#1a3a5c', G: '#bff0ff' },
      rows: [
        '........KK........',
        '.......KWWK.......',
        '......KWWWWK......',
        '.....KCCCCCCK.....',
        '.....KCCWWCCK.....',
        '....KKCECCECKK....',
        '...KCCCCCCCCCCK...',
        '...KCCCCCCCCCCK...',
        '...KCCWWWWWWCCK...',
        '...KCCCCCCCCCCK...',
        '...KCwwwwwwwwCK...',
        '...KCCCCCCCCCCK...',
        '...KCCCCCCCCCCK...',
        '..KCCCCCCCCCCCCK..',
        '...KccccccccccK...',
        '....KCcccCCCCK....',
        '....KCCCCCCCCK....',
        '.....KKKKKKKK.....',
        '..................',
        '..................',
        '..................',
        '..................'
      ],
      rows2: [
        '.......K..K.......',
        '......KWKKWK......',
        '.....KWWKKWWK.....',
        '.....KCCCCCCK.....',
        '.....KCCWWCCK.....',
        '....KKCECCECKK....',
        '...KCCCCCCCCCCK...',
        '...KCCCCCCCCCCK...',
        '...KCCWWWWWWCCK...',
        '...KCCCCCCCCCCK...',
        '...KCwwwwwwwwCK...',
        '...KCCCCCCCCCCK...',
        '...KCCCCCCCCCCK...',
        '..KCCCCCCCCCCCCK..',
        '...KccccccccccK...',
        '....KCCCCcccCK....',
        '....KCCCCCCCCK....',
        '.....KKKKKKKK.....',
        '..................',
        '..................',
        '..................',
        '..................'
      ]
    },
    imp: {
      w: 16, h: 19, scale: 1,
      pal: { 'K': '#12101a', 'A': '#843a1e', 'Z': '#be5042', 'Y': '#331c05', 'X': '#88ec49', 'W': '#128618', 'V': '#dbcfbd', 'U': '#220b10', 'T': '#eaffd0' },
      rows: [
        '.....KKKKKK.....',
        '.....KKYYKK.....',
        '.KK..KKAAKK..KK.',
        '.KUK.KYAAYK.KUK.',
        '.KUUKKYAZYKKUUK.',
        'KUUUUKUYYYKUUUUK',
        'KKUUUUKYYKUUUUUK',
        '.KUUUUYAAYUUUUK.',
        '.KKUUUAAAAUUUKK.',
        '..KKUYAAAAYUKK..',
        '...KKAAZZAAKK...',
        '....KAAXXYAK....',
        '....YYYAAYYY....',
        '....KKYYYAKK....',
        '....KKAYYAKKK...',
        '.....KAUKAK.....',
        '.....KYKKYK.....',
        '.....KUKKUK.....',
        '......K..K......'
      ],
      rows2: [
        '.....KKYYKK.....',
        '.KK..KKAAKK..KK.',
        '.KUK.KYAAYK.KUK.',
        '.KUUKKYZXYKKUUK.',
        '.UUUUKUYYYKKUUUK',
        'KUUUUUKYYKKUUUUK',
        '.KUUUUYYYYUUUUK.',
        '.KKUUUAAAAUUUKK.',
        '..KKUYAAAAYUKK..',
        '...KKAAAAAAKK...',
        '....KAAXXYAK....',
        '....YYYZZYYY....',
        '....UUYAYYUU....',
        '....KKAUYAKKK...',
        '.....KYKUAK.....',
        '.....KKKKAK.....',
        '........KUK.....',
        '........KKK.....',
        '................'
      ],
    },
    geist: {
      w: 16, h: 20, scale: 1,
      pal: { 'K': '#12101a', 'A': '#6b798a', 'Z': '#b2bfc8', 'Y': '#323b4c', 'X': '#292f3c', 'W': '#c5fffa', 'V': '#597ea9', 'U': '#ffffff' },
      rows: [
        '................',
        '.....KKKKKK.....',
        '.....KKYAKK.....',
        '.....KXYZXK.....',
        '......KAAK......',
        '.....KKXXKK.....',
        '.....KYXXYX.....',
        '.....XAAYYY.....',
        '.....YAAYYYK....',
        '....KYYXXXAK....',
        '....KYXXXXYK....',
        '.....YXXXXY.....',
        '.....XYYYYY.....',
        '....KKYYYYKK....',
        '......YYYY......',
        '......YXXY......',
        '......YXKY......',
        '......XKKX......',
        '.....KXKKXK.....',
        '.....KKKKKK.....'
      ],
      rows2: [
        '......KKKK......',
        '.....KKYYKK.....',
        '.....KXYAXK.....',
        '.....KXYAXK.....',
        '.....KKYYKK.....',
        '.....KYXXYK.....',
        '.....XAZAYX.....',
        '.....YAAYYY.....',
        '....KYYXXXAK....',
        '....KYXXXKYK....',
        '.....YXXXXY.....',
        '.....YXXXYY.....',
        '....KKYYYYKK....',
        '.....KYXYYK.....',
        '......YXXY......',
        '......XKXY......',
        '.....KXKKX......',
        '......KKKX......',
        '......KKKKK.....',
        '.....KKK........'
      ],
    },
    bogbeast: {
      w: 20, h: 19, scale: 1,
      pal: { 'K': '#12101a', 'A': '#3c5829', 'Z': '#69804b', 'Y': '#0e1f0b', 'X': '#8eab4e', 'W': '#abffdc', 'V': '#ffe066' },
      rows: [
        '....................',
        '......KK...KK.......',
        '......KZYKKAZK......',
        '.....KKXZWXZZK......',
        '.....KAZAYYAZAK.....',
        '...KKKAAZAAZAAKKK...',
        '...KYAAAAAAZYAAYK...',
        '...KAAZAYYYAYAAAK...',
        '..KYAZAAXAAXYAZAAK..',
        '..KAAZAAAAAAYYZAAK..',
        '..KAZAAAAAAYYYAZAK..',
        '.KYAAAAAAAYYYYYAAYK.',
        '.KYYKYAAYYYYYYYKYYK.',
        '.KAZKKYYYYYYYYKKZAK.',
        '..KKK.KAAKKAAY.KKK..',
        '..KKK.YAY..KAY..KK..',
        '.....KYAK..KAYK.....',
        '.....KYYK..KYYK.....',
        '.....KKKK..KKKK.....'
      ],
      rows2: [
        '......KK...KK.......',
        '......KAKKKKAK......',
        '.....KKXZXZZXK......',
        '.....KAXAYYAZYK.....',
        '....KKAAAAAAAAKK....',
        '...KKAAAZAAZYYAKK...',
        '...KAAAAYYYAYAAAK...',
        '..KYAZAAXYYXYAZAYK..',
        '..KAAZAAZAAZYYZAAK..',
        '..KAZAAAAAAYYYAZAK..',
        '.KYYKKYYYYAYYYYZAYK.',
        '.KAXKKKAYKYYYYYYYYK.',
        '..KKK.YAAKYYYYKKZAK.',
        '..KK..YAK.KYAKKKZAK.',
        '.....KYAK..KAY..KK..',
        '.....KYYK..KAYK.....',
        '.....KKKKK.KYYK.....',
        '....KKKKKK.KYYK.....',
        '....KKKKKKKKKKK.....'
      ],
    }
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
    '+': '000010111010000', '%': '101001010100101',
    ',': '000000000010100', '\'': '010010000000000', '?': '111001010000010'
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
    glaive: { name: 'Warglaive', col: '#7ceb3a', max: 12, cd: 0.95, dmg: 16, desc: 'Lame che inseguono il nemico piu vicino e tornano indietro trapassando la fila.' },
    fireball: { name: 'Palla di Fuoco', col: '#ff8a3d', max: 12, cd: 1.15, dmg: 16, desc: 'Orbe infuocato che esplode a impatto: danno ad area.' },
    whirlwind: { name: 'Turbine', col: '#9fe8ff', max: 12, cd: 0.6, dmg: 11, desc: 'Turbine di lame attorno a te: colpisce tutti i nemici vicini.' },
    holynova: { name: 'Nova Sacra', col: '#ffe89a', max: 12, cd: 1.7, dmg: 18, desc: 'Ondata di luce che si espande e travolge i gruppi.' },
    chain: { name: 'Fulmine a Catena', col: '#7cc6ff', max: 12, cd: 1.5, dmg: 17, desc: 'Fulmine che salta da un nemico all altro: il danno cala a ogni salto.' },
    shadow: { name: 'Dardo d\'Ombra', col: '#b58bff', max: 12, cd: 1.0, dmg: 14, desc: 'Dardo d ombra che perfora la fila senza fermarsi.' },
    conse: { name: 'Consacrazione', col: '#ffd76b', max: 12, cd: 2.6, dmg: 9, desc: 'Terra consacrata: brucia chiunque ci passi sopra per 4 secondi.' }
  };

  var PASSIVES = {
    might: { name: 'Forza', max: 7, desc: '+12% danno a tutte le abilita' },
    haste: { name: 'Rapidità', max: 7, desc: '-8% tempo di ricarica delle abilita' },
    area: { name: 'Ampiezza', max: 7, desc: '+10% area di tutti gli effetti' },
    velocity: { name: 'Velocità', max: 6, desc: '+7% velocita di movimento' },
    magnet: { name: 'Richiamo', max: 6, desc: '+25% raggio di raccolta delle gemme' },
    armor: { name: 'Armatura', max: 7, desc: '-7% danni subiti' },
    vitality: { name: 'Vitalità', max: 7, desc: '+20 vita massima' },
    wisdom: { name: 'Sapienza', max: 7, desc: '+12% esperienza raccolta' },
    regen: { name: 'Rigenerazione', max: 7, desc: '+0.7 vita al secondo (la base di Illidan e 0.35)' }
  };

  var BOONS = {
    ascend: { name: 'Ascensione del Traditore', icon: 'evo_glaive',
      desc: '+6% danno e +4% area per ogni grado. Si sblocca quando armi e talenti sono al massimo.' }
  };

  var CLASSES = {
    illidan: { name: 'Illidan', start: 'glaive', hp: 160, speed: 166, line: 'Warglaive', note: 'Lame fel che tornano indietro' }
  };

  var ELEMENT_FX = {
    fel: { a: '#e8ffc0', b: '#7ceb3a', c: '#3f8f18', ring: '#ceff82', shape: 'shard', spin: 0.0 },
    fire: { a: '#fff0b8', b: '#ff9a3c', c: '#c23c10', ring: '#ffb340', shape: 'ember', spin: 0.0 },
    frost: { a: '#ffffff', b: '#9fe8ff', c: '#3f7fa8', ring: '#bfeeff', shape: 'shard', spin: 0.2 },
    holy: { a: '#fffdf0', b: '#ffe89a', c: '#c9a94a', ring: '#ffe066', shape: 'ray', spin: 0.0 },
    shadow: { a: '#e2c8ff', b: '#b58bff', c: '#4a2a7a', ring: '#b58bff', shape: 'wisp', spin: 0.0 },
    nature: { a: '#e8ffc8', b: '#7cc948', c: '#2f5a1e', ring: '#a8ff62', shape: 'leaf', spin: 0.0 },
    arcane: { a: '#eef8ff', b: '#7cc6ff', c: '#2f5a8a', ring: '#9fd6ff', shape: 'shard', spin: 0.1 },
    physical: { a: '#ffffff', b: '#d8e0f0', c: '#6a7488', ring: '#e0e8f8', shape: 'spark', spin: 0.0 },
    blood: { a: '#ffd0d0', b: '#e0392b', c: '#5a1010', ring: '#ff6b6b', shape: 'wisp', spin: 0.0 }
  };
  var ELEMENT_OF_COL = {};
  var ELEMENT_SHAPE_GEO = {
    shard: { w: 1, h: 3.4, spd: 170, life: 0.42, gvy: -30, drag: 0.90 },
    ember: { w: 2, h: 2, spd: 110, life: 0.60, gvy: -140, drag: 0.94 },
    ray: { w: 1, h: 4.2, spd: 150, life: 0.34, gvy: -60, drag: 0.88 },
    wisp: { w: 2.6, h: 2.6, spd: 70, life: 0.72, gvy: -46, drag: 0.95 },
    leaf: { w: 2.4, h: 1.4, spd: 120, life: 0.56, gvy: 24, drag: 0.92 },
    spark: { w: 1.6, h: 1.6, spd: 210, life: 0.26, gvy: -10, drag: 0.86 }
  };

  function bindElement(col, el) {
    if (col) { ELEMENT_OF_COL[col] = el; }
  }

  function elementOf(col, fallback) {
    if (col && ELEMENT_OF_COL[col]) { return ELEMENT_OF_COL[col]; }
    return fallback || 'physical';
  }

  bindElement('#7ceb3a', 'fel');
  bindElement('#ff8a3d', 'fire');
  bindElement('#9fe8ff', 'frost');
  bindElement('#ffe89a', 'holy');
  bindElement('#ffd76b', 'holy');
  bindElement('#7cc6ff', 'arcane');
  bindElement('#b58bff', 'shadow');
  bindElement('#7cc6a0', 'nature');
  bindElement('#4aa826', 'nature');
  bindElement('#5a8a3a', 'nature');
  bindElement('#e8f4ff', 'frost');
  bindElement('#8fd7ff', 'frost');

  function burstParts(x, y, el, power) {
    var fx = ELEMENT_FX[el] || ELEMENT_FX.physical;
    var geo = ELEMENT_SHAPE_GEO[fx.shape] || ELEMENT_SHAPE_GEO.spark;
    var n = power > 1 ? 9 : 5;
    if (S.lowFx) { n = Math.ceil(n / 2); }
    for (var i = 0; i < n; i++) {
      var a = Math.random() * TAU;
      var sp = rand(0.35, 1) * geo.spd * (power > 1 ? 1.25 : 1);
      var col = i === 0 ? fx.a : (i % 3 === 0 ? fx.c : fx.b);
      parts.push({
        x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (fx.shape === 'ember' ? 40 : 0),
        life: rand(geo.life * 0.7, geo.life * 1.15), max: geo.life, col: col,
        size: geo.h, w: geo.w, h: geo.h, gvy: geo.gvy, drag: geo.drag
      });
    }
    var partCap = enemies.length > 150 ? 220 : 420;
    if (parts.length > partCap) { parts.splice(0, parts.length - partCap); }
  }

  var ENEMIES = {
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
      col: '#6ec8ff', dark: '#1a3a5c', ranged: true, role: 'caster', splashes: true },
    imp: { name: 'Imp Felo', r: 10, hp: 18, spd: 108, dmg: 8, xp: 3,
      col: '#7ceb3a', dark: '#1f4a12', ranged: true, role: 'caster', splashes: false },
    geist: { name: 'Geist di Ghiaccio', r: 12, hp: 22, spd: 96, dmg: 8, xp: 3,
      col: '#9ff0ff', dark: '#20404a', role: 'runner' },
    bogbeast: { name: 'Bestia della Palude', r: 16, hp: 78, spd: 50, dmg: 14, xp: 4,
      col: '#7ba83c', dark: '#22300f', role: 'tank', tough: true }
  };

  var BOSS_LORE = {
    maiev: { shards: 100, boon: 'dmg', val: 0.05, lore: 'Ti ha inseguito per diecimila anni. Non ha mai smesso.', reward: '100 frammenti, +5% danno permanente' },
    tyrande: { shards: 120, boon: 'crit', val: 0.02, lore: 'La sua luce ti ha maledetto quando eri ancora un traditore.', reward: '120 frammenti, +2% critico permanente' },
    malfurion: { shards: 120, boon: 'hp', val: 8, lore: 'Il sogno del mondo e la tua gabbia.', reward: '120 frammenti, +8 vita massima' },
    jaina: { shards: 140, boon: 'armor', val: 0.01, lore: 'Ha affondato la sua citta per fermare il Fel.', reward: '140 frammenti, +1% armatura' },
    thrall: { shards: 140, boon: 'area', val: 0.03, lore: 'Lo sciamano che ha spezzato il mondo per salvarlo.', reward: '140 frammenti, +3% area' },
    varian: { shards: 160, boon: 'speed', val: 0.02, lore: 'Il leone non chiede permesso, carica.', reward: '160 frammenti, +2% velocita' },
    uther: { shards: 160, boon: 'hp', val: 6, lore: 'La prima luce e la piu cieca.', reward: '160 frammenti, +6 vita massima' },
    anduin: { shards: 180, boon: 'regen', val: 0.4, lore: 'Il ragazzo re che cura le ferite dei tuoi nemici.', reward: '180 frammenti, rigenerazione +0.4' },
    khadgar: { shards: 180, boon: 'area', val: 0.04, lore: 'Il guardiano che apre porte dove non dovrebbe esistere spazio.', reward: '180 frammenti, +4% area' },
    velen: { shards: 220, boon: 'dmg', val: 0.02, lore: 'Vede ogni tua morte prima che accada. Le ha contate tutte.', reward: '220 frammenti, +2% danno permanente' },
    aman: { shards: 500, boon: 'hp', val: 12, lore: 'Il Padre del Pantheon. Il tempo e la sua mano destra.', reward: '500 frammenti, +12 vita massima' },
    xavius: { shards: 240, boon: 'crit', val: 0.02, lore: 'Il primo satiro. Ti ha sognato mentre bruciavi Teldrassil.', reward: '240 frammenti, +2% critico permanente' },
    sylvanas: { shards: 260, boon: 'speed', val: 0.02, lore: 'E morta difendendo la sua citta. Nessuno le ha detto che era finita.', reward: '260 frammenti, +2% velocita' },
    grommash: { shards: 280, boon: 'might', val: 0.02, lore: 'Ha liberato il suo popolo dal sangue di Mannoroth. Poi ha guardato te.', reward: '280 frammenti, +2% potenza' }
  };

  var BOSS_PHASE = {
    maiev: ['', 'OMBRE DELLA CUSTODE', "L'ULTIMA CACCIA"],
    tyrande: ['', 'GUERRIERA DELLA NOTTE', 'LA LUNA NERA'],
    malfurion: ['', 'IL RISVEGLIO', 'FURIA DELLA NATURA'],
    jaina: ['', 'MARE IN TEMPESTA', "L'INVERNO DI DALARAN"],
    thrall: ['', 'LA TEMPESTA', 'IL MONDO SPEZZATO'],
    varian: ['', 'RABBIA DEL LEONE', "L'ULTIMA CARICA"],
    uther: ['', 'GIUDIZIO DELLA LUCE', 'IL PRIMO PALADINO'],
    anduin: ['', 'SCUDO DEL REGNO', 'LA LUCE DEL RE'],
    khadgar: ['', 'SOVRACCARICO ARCANO', 'IL GUARDIANO'],
    velen: ['', 'AUREOLA SACRA', 'MANIFESTAZIONE'],
    aman: ['', 'LA MANO DEL TEMPO', 'IL PANTHEON'],
    xavius: ['', 'IL SOGNO CORROTTO', 'INCUBO ETERNO'],
    sylvanas: ['', 'LAMENTO DELLA BANSHEE', 'LA REGINA NERA'],
    grommash: ['', 'FURIA DI GUERRA', 'URLO SENZA FINE']
  };

  var BOSS_ROSTER = {
    maiev: { name: 'Maiev Shadowsong', title: 'La Custode Eterna', hp: 1300, spd: 78, dmg: 22, xp: 180,
      art: 'maiev', col: '#b58bff', r: 26,
      attacks: [
        { kind: 'fan', cd: 3.4, count: 9, dmg: 16, spd: 200, col: '#b58bff' },
        { kind: 'trap', cd: 7.5, r: 52, dmg: 10, root: 1.6, col: '#8f7ad8' },
        { kind: 'summon', cd: 11, type: 'huntress', n: 3 }
      ],
      phase2: [{ kind: 'summon', type: 'huntress', n: 5 },
        { kind: 'shockwave', cd: 3.2, n: 6, dmg: 16, col: '#b58bff' }] },
    tyrande: { name: 'Tyrande Whisperwind', title: 'La Guerriera Notturna', hp: 1400, spd: 70, dmg: 24, xp: 200,
      art: 'tyrande', col: '#c8e8ff', r: 26,
      attacks: [
        { kind: 'aimed', cd: 2.6, count: 3, dmg: 18, spd: 260, col: '#e8f4ff' },
        { kind: 'zone', cd: 6.5, r: 78, dmg: 12, life: 4, col: '#8fd7ff' },
        { kind: 'meteor', cd: 9, n: 4, r: 46, dmg: 26, col: '#cfe8ff' }
      ],
      phase2: [{ kind: 'meteor', n: 7, r: 52, dmg: 30, col: '#ffffff' },
        { kind: 'beam', cd: 5, dmg: 24, col: '#c8e8ff' }] },
    malfurion: { name: 'Malfurion Stormrage', title: 'L Arcidruido', hp: 1600, spd: 64, dmg: 22, xp: 210,
      art: 'malfurion', col: '#4aa826', r: 27,
      attacks: [
        { kind: 'trap', cd: 5.5, r: 62, dmg: 8, root: 2.2, col: '#4aa826' },
        { kind: 'summon', cd: 9, type: 'treant', n: 2 },
        { kind: 'zone', cd: 7, r: 90, dmg: 10, life: 5, col: '#7ceb3a', moving: true }
      ],
      phase2: [{ kind: 'summon', type: 'treant', n: 4 },
        { kind: 'quake', cd: 5.5, r: 96, dmg: 20, col: '#4aa826' }] },
    jaina: { name: 'Jaina Proudmoore', title: 'Figlia del Mare', hp: 1500, spd: 66, dmg: 25, xp: 215,
      art: 'jaina', col: '#8fd7ff', r: 26,
      attacks: [
        { kind: 'fan', cd: 3.8, count: 12, dmg: 15, spd: 180, col: '#8fd7ff' },
        { kind: 'aimed', cd: 2.2, count: 5, dmg: 14, spd: 300, col: '#cfe8ff' },
        { kind: 'summon', cd: 10, type: 'elemental', n: 2 }
      ],
      phase2: [{ kind: 'zone', cd: 6, r: 110, dmg: 14, life: 6, col: '#a8e8ff' },
        { kind: 'whirl', cd: 4.6, r: 78, dmg: 15, col: '#8fd7ff' }] },
    thrall: { name: 'Thrall', title: 'Lo Sciamano del Mondo', hp: 1700, spd: 68, dmg: 26, xp: 220,
      art: 'thrall', col: '#7cc6ff', r: 27,
      attacks: [
        { kind: 'aimed', cd: 2.4, count: 4, dmg: 20, spd: 280, col: '#b8f0ff' },
        { kind: 'quake', cd: 8, r: 120, dmg: 30, col: '#c9a94a' },
        { kind: 'summon', cd: 10, type: 'huntress', n: 4 }
      ],
      phase2: [{ kind: 'fan', cd: 4, count: 16, dmg: 16, spd: 200, col: '#b8f0ff' },
        { kind: 'shockwave', cd: 3.2, n: 6, dmg: 16, col: '#7cc6ff' }] },
    varian: { name: 'Varian Wrynn', title: 'Il Leone di Roccavento', hp: 1800, spd: 96, dmg: 30, xp: 230,
      art: 'varian', col: '#aab6c8', r: 28,
      attacks: [
        { kind: 'charge', cd: 5, dmg: 34, spd: 620 },
        { kind: 'whirl', cd: 4.2, r: 92, dmg: 18, col: '#c8d4e4' },
        { kind: 'shockwave', cd: 7, n: 3, dmg: 22, col: '#8fd7ff' }
      ],
      phase2: [{ kind: 'charge', cd: 3, dmg: 40, spd: 720 },
        { kind: 'quake', cd: 6, r: 100, dmg: 22, col: '#aab6c8' }] },
    uther: { name: 'Uther Lightbringer', title: 'Il Primo Paladino', hp: 2000, spd: 58, dmg: 28, xp: 240,
      art: 'uther', col: '#ffd76b', r: 28,
      attacks: [
        { kind: 'conse', cd: 6, r: 100, dmg: 16, col: '#ffd76b' },
        { kind: 'hammer', cd: 4, count: 1, dmg: 30, spd: 240, col: '#ffe89a' },
        { kind: 'heal', cd: 12, pct: 0.12 }
      ],
      phase2: [{ kind: 'conse', cd: 3.5, r: 130, dmg: 22, col: '#ffffff' },
        { kind: 'shockwave', cd: 4, n: 7, dmg: 18, col: '#ffd76b' }] },
    anduin: { name: 'Anduin Wrynn', title: 'L Alto Re', hp: 1900, spd: 62, dmg: 24, xp: 240,
      art: 'anduin', col: '#ffe89a', r: 27,
      attacks: [
        { kind: 'fan', cd: 3.6, count: 14, dmg: 16, spd: 190, col: '#ffe89a' },
        { kind: 'summon', cd: 9, type: 'priest', n: 3 },
        { kind: 'heal', cd: 10, pct: 0.08 }
      ],
      phase2: [{ kind: 'meteor', n: 8, r: 56, dmg: 28, col: '#ffffff' },
        { kind: 'beam', cd: 6, dmg: 20, col: '#ffe89a' }] },
    khadgar: { name: 'Khadgar', title: 'Guardiano dell Arcano', hp: 2000, spd: 60, dmg: 26, xp: 250,
      art: 'khadgar', col: '#b58bff', r: 27,
      attacks: [
        { kind: 'fan', cd: 2.8, count: 16, dmg: 14, spd: 210, col: '#b58bff' },
        { kind: 'clone', cd: 11, n: 3 },
        { kind: 'zone', cd: 6, r: 86, dmg: 14, life: 4, col: '#d8c8ff' }
      ],
      phase2: [{ kind: 'fan', cd: 2, count: 24, dmg: 14, spd: 230, col: '#e8dcff' },
        { kind: 'meteor', cd: 5, n: 4, r: 54, dmg: 20, col: '#b58bff' }] },
    velen: { name: 'Profeta Velen', title: 'Il Profeta della Luce', hp: 2200, spd: 56, dmg: 26, xp: 260,
      art: 'velen', col: '#8ff0ff', r: 28,
      attacks: [
        { kind: 'beam', cd: 4.5, dmg: 34, col: '#8ff0ff' },
        { kind: 'conse', cd: 7, r: 120, dmg: 18, col: '#c8ffff' },
        { kind: 'summon', cd: 10, type: 'paladin', n: 3 }
      ],
      phase2: [{ kind: 'beam', cd: 3, dmg: 42, col: '#ffffff' },
        { kind: 'trap', cd: 5.5, r: 78, dmg: 18, col: '#8ff0ff' }] },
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
        { kind: 'meteor', cd: 4, n: 14, r: 56, dmg: 40, col: '#ffffff' }] },
    xavius: { name: 'Xavius', title: 'Signore dell Incubo', hp: 2400, spd: 84, dmg: 28, xp: 280,
      art: 'xavius', col: '#7cf03a', r: 28,
      attacks: [
        { kind: 'fan', cd: 3.2, count: 11, dmg: 15, spd: 215, col: '#8cf03a' },
        { kind: 'zone', cd: 6.5, r: 84, dmg: 12, life: 4.5, col: '#4a2a6a' },
        { kind: 'summon', cd: 10, type: 'imp', n: 3 }
      ],
      phase2: [{ kind: 'meteor', cd: 5.5, n: 6, r: 50, dmg: 26, col: '#7cf03a' },
        { kind: 'shockwave', cd: 3.4, n: 8, dmg: 15, col: '#c8ff8a' }] },
    sylvanas: { name: 'Sylvanas Windrunner', title: 'Regina Banshee', hp: 2600, spd: 92, dmg: 26, xp: 300,
      art: 'sylvanas', col: '#a86ae0', r: 27,
      attacks: [
        { kind: 'aimed', cd: 2.3, count: 5, dmg: 17, spd: 320, col: '#c8a0ff' },
        { kind: 'zone', cd: 6.5, r: 92, dmg: 11, life: 4.5, col: '#7a5ac0', follow: true },
        { kind: 'summon', cd: 9, type: 'geist', n: 3 }
      ],
      phase2: [{ kind: 'aimed', cd: 1.5, count: 8, dmg: 15, spd: 340, col: '#e0c8ff' },
        { kind: 'slow', cd: 6, dur: 3 }] },
    grommash: { name: 'Grommash Hellscream', title: 'Capo Guerrafondaio', hp: 2900, spd: 104, dmg: 30, xp: 330,
      art: 'grommash', col: '#ff7a3a', r: 29,
      attacks: [
        { kind: 'aimed', cd: 2.4, count: 4, dmg: 20, spd: 300, col: '#ffb07a' },
        { kind: 'charge', cd: 5.5, dmg: 26, spd: 470 },
        { kind: 'quake', cd: 7.5, r: 104, dmg: 24, col: '#ff9a4a' }
      ],
      phase2: [{ kind: 'whirl', cd: 5, r: 86, dmg: 22, col: '#ff7a3a' },
        { kind: 'shockwave', cd: 3.2, n: 7, dmg: 18, col: '#ffc47a' }] }
  };

  var BOSS_ORDER = ['maiev', 'tyrande', 'malfurion', 'jaina', 'thrall', 'varian',
    'uther', 'anduin', 'khadgar', 'velen', 'xavius', 'sylvanas', 'grommash'];

  var STAGES = [
    {
      name: 'DUROTAR', boss: 'SIGNORE DEL TERRORE', floor: '#3b2a1e', 'propDark': '#4a3222', 'propLight': '#6b4a2f', tile: '#4b3626',
      tileDim: '#33251a', accent: 'rgba(255,170,80,0.55)',
      pool: ['footman', 'rifleman', 'grunt'], amb: 'dust'
    },
    {
      name: 'FEL OUTLAND', boss: 'INFERNALE ANTICO', floor: '#22321b', 'propDark': '#2c3d22', 'propLight': '#3f5a2c', tile: '#2f4523',
      tileDim: '#1e2e17', accent: 'rgba(124,235,58,0.55)',
      pool: ['huntress', 'sentinel', 'elemental'], amb: 'ember'
    },
    {
      name: 'CORONA DI GHIACCIO', boss: 'RE LICH', floor: '#22303f', 'propDark': '#2a3a4d', 'propLight': '#4a6480', tile: '#2f4152',
      tileDim: '#1f2c3a', accent: 'rgba(160,220,255,0.55)',
      pool: ['kirintor', 'geist', 'treant'], amb: 'snow'
    },
    {
      name: 'TEMPIO NERO', boss: 'SIGNORE DELL_ORRORE', floor: '#271c33', 'propDark': '#332347', 'propLight': '#4a3266', tile: '#362646',
      tileDim: '#241a30', accent: 'rgba(190,130,255,0.55)',
      pool: ['knight', 'paladin', 'priest'], amb: 'void'
    },
    {
      name: 'ZANGARMARSH', boss: 'IDRA DELLE PALUDI', floor: '#172d33', 'propDark': '#1f3a3d', 'propLight': '#2f5a5e', tile: '#22424a',
      tileDim: '#142b31', accent: 'rgba(120,230,210,0.55)',
      pool: ['druid', 'bogbeast', 'huntress'], amb: 'spore'
    },
    {
      name: 'ANTORUS', boss: 'IL PANTHEON', floor: '#2a1a1a', 'propDark': '#3a2020', 'propLight': '#6a3028',
      tile: '#3c1f1c', tileDim: '#25120f', accent: 'rgba(255,120,90,0.55)',
      pool: ['imp', 'paladin', 'elemental'], amb: 'ash'
    },
    {
      name: 'TELDRESSIL', boss: 'SIGNORE DELL_INCUBO', floor: '#1e3326', propDark: '#274534',
      propLight: '#437055', tile: '#2b4a37', tileDim: '#1b3024',
      accent: 'rgba(140,255,190,0.55)',
      pool: ['druid', 'sentinel', 'treant'], amb: 'petal'
    },
    {
      name: 'LORD AERON', boss: 'REGINA BANSHEE', floor: '#2a2438', propDark: '#332b46',
      propLight: '#4e4368', tile: '#382f4e', tileDim: '#241d33',
      accent: 'rgba(190,150,255,0.55)',
      pool: ['geist', 'priest', 'knight'], amb: 'miasma'
    },
    {
      name: 'NAGRAND', boss: 'CAPO GUERRAFONDAIO', floor: '#4a3a24', propDark: '#5a4629',
      propLight: '#8a6a3c', tile: '#5c482c', tileDim: '#3a2c1a',
      accent: 'rgba(255,200,120,0.55)',
      pool: ['grunt', 'rifleman', 'elemental'], amb: 'gust'
    }
  ];
  (function () {
    var proto = window.CanvasRenderingContext2D && window.CanvasRenderingContext2D.prototype;
    if (proto && !proto.ellipse) {
      proto.ellipse = function (x, y, rx, ry, rot, a0, a1) {
        this.save();
        this.translate(x, y);
        if (rot) { this.rotate(rot); }
        this.scale(rx / Math.max(1, ry), 1);
        this.arc(0, 0, Math.max(1, ry), a0, a1);
        this.restore();
      };
    }
  })();

  var crashShown = false;
  function reportCrash(err) {
    if (crashShown) { return; }
    crashShown = true;
    var msg = err && (err.stack || err.message) ? (err.stack || err.message) : String(err);
    try {
      var box = document.getElementById('crash');
      var out = document.getElementById('crash-msg');
      if (out) {
        out.textContent = msg + '\n\nUA: ' + (navigator.userAgent || '?') +
          '\nschermo: ' + window.innerWidth + 'x' + window.innerHeight +
          '\nstato: ' + (S ? S.mode : '?');
      }
      if (box) { box.classList.remove('hidden'); }
      var reload = document.getElementById('crash-reload');
      if (reload && reload.addEventListener) {
        reload.addEventListener('click', function () { location.reload(); });
      }
    } catch (e) {}
    if (window.console && console.error) { console.error('Azeroth crash:', err); }
  }
  window.addEventListener('error', function (ev) {
    if (window.console && console.error) { console.error('Azeroth page error:', ev.error || ev.message); }
    reportCrash((ev && (ev.error || ev.message)) || new Error('errore di pagina'));
  });
  window.addEventListener('unhandledrejection', function (ev) { reportCrash(ev.reason); });

  function hideEl(el) {
    if (el && el.classList) { el.classList.add('hidden'); }
  }
  function showEl(el) {
    if (el && el.classList) { el.classList.remove('hidden'); }
  }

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
  var $stInfo = document.getElementById('st-info');
  var $stClose = document.getElementById('st-close');
  var stationTiles = [];
  var $levelup = document.getElementById('levelup');
  var $cards = document.getElementById('cards');
  var $lvlNum = document.getElementById('lvl-num');
  var $pause = document.getElementById('pause');
  var $pauseBuild = document.getElementById('pause-build');
  var $pauseSettings = document.getElementById('pause-settings');
  var $pauseSave = document.getElementById('pause-save');
  var $pauseClose = document.getElementById('pause-close');
  var $audio = document.getElementById('audio');
  var $audioBody = document.getElementById('audio-body');
  var $audioClose = document.getElementById('audio-close');
  var $audioState = document.getElementById('audio-state');
  var $pauseQuit = document.getElementById('pause-quit');
  var $over = document.getElementById('over');
  var $ovTitle = document.getElementById('ov-title');
  var $ovTime = document.getElementById('ov-time');
  var $ovKills = document.getElementById('ov-kills');
  var $ovLevel = document.getElementById('ov-level');
  var $ovBest = document.getElementById('ov-best');
  var $ovShards = document.getElementById('ov-shards');
  var $ovShardsNote = document.getElementById('ov-shards-note');
  var $ovWorld = document.getElementById('ov-world');
  var $ovCause = document.getElementById('ov-cause');
  var $ovChamps = document.getElementById('ov-champs');
  var $ovRelics = document.getElementById('ov-relics');
  var $ovRecord = document.getElementById('ov-record');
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
    nextBossAt: 95,
    spawnCd: 0.6,
    deadFlag: false,
    runMode: 'story',
    paused: false,
    muted: false,
    fps: 0,
    hitstop: 0,
    flash: 0, lowLight: false,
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
    weapons: [], pass: {}, cls: 'mage', relics: [],
    moving: false, mvx: 0, mvy: 0
  };

  var cam = { x: 0, y: 0 };
  var deaths = [];
  var enemies = [], proj = [], eproj = [], rings = [], zones = [], pulses = [];
  var hazards = [];
  var bolts = [], gems = [], parts = [], dmgNumbers = [];
  var telegraphs = [];
  var sparks = [];
  var relicDrops = [];
  var vortexes = [];
  var joystick = { active: false, id: null, ox: 0, oy: 0, x: 0, y: 0 };
  var keys = {};

  var _dbg = { contact: 0, shot: 0, hits: 0 };
  var best = 0;
  try { best = parseInt(localStorage.getItem('azeroth.best.v1') || '0', 10) || 0; } catch (e) { best = 0; }

  var META_KEY = 'azeroth.meta.v1';
  var META_TALENTS = {
    vigor: { name: 'Vigore', icon: 'vitality', tier: 0, max: 8, desc: '+12 vita massima',
      cost: [30, 60, 100, 150, 220, 300, 400, 520] },
    force: { name: 'Furia', icon: 'might', tier: 0, max: 8, desc: '+6% danno',
      cost: [40, 70, 110, 160, 230, 310, 410, 530] },
    alacrity: { name: 'Alacrita', icon: 'haste', tier: 1, max: 8, desc: '+4% velocita attacco',
      cost: [40, 70, 110, 160, 230, 310, 410, 530] },
    swift: { name: 'Prestanza', icon: 'velocity', tier: 1, max: 8, desc: '+3% movimento',
      cost: [25, 50, 80, 120, 170, 240, 330, 440] },
    hunger: { name: 'Fame', icon: 'magnet', tier: 2, max: 8, desc: '+15% raccolta XP',
      cost: [25, 50, 80, 120, 170, 240, 330, 440] },
    greed: { name: 'Cupidigia', icon: 'shard', tier: 2, max: 8, desc: '+10% frammenti',
      cost: [35, 65, 100, 150, 210, 280, 370, 480] },
    keen: { name: 'Occhio Critico', icon: 'might', tier: 1, max: 5, mech: true,
      desc: '+3% probabilita di critico', cost: [80, 140, 220, 320, 450] },
    revenge: { name: 'Vendetta', icon: 'shadow', tier: 2, max: 1, mech: true,
      desc: 'Dopo aver subito un colpo, il successivo e un critico garantito', cost: [250] },
    secondwind: { name: 'Ultima Risorsa', icon: 'vitality', tier: 2, max: 1, mech: true,
      desc: 'Una volta per corsa sopravvivi a un colpo letale con 1 vita', cost: [400] },
    execute: { name: 'Esecuzione', icon: 'whirlwind', tier: 3, max: 3, mech: true,
      desc: '+25% danno ai nemici sotto il 25% di vita', cost: [220, 340, 480] },
    thorns: { name: 'Spine', icon: 'armor', tier: 3, max: 3, mech: true,
      desc: 'Chi ti colpisce da vicino subisce 8 danni per livello', cost: [200, 320, 460] },
    leech: { name: 'Sanguisuga', icon: 'regen', tier: 3, max: 3, mech: true,
      desc: 'Recuperi 1 vita per ogni uccisione, per livello', cost: [240, 380, 540] },
    hunter: { name: 'Predatore', icon: 'movement', tier: 4, max: 3, mech: true,
      desc: '+10% danno a campioni ed elite per livello', cost: [260, 400, 560] },
    resonance: { name: 'Risonanza', icon: 'area', tier: 4, max: 2, mech: true,
      desc: '+1 perforazione e +8% area per livello', cost: [300, 460] },
    gambler: { name: 'Giocatore', icon: 'strength', tier: 4, max: 3, mech: true,
      desc: '+2% critico e +15% danno critico per livello', cost: [320, 480, 660] }
  };
  var TALENT_TIERS = [
    { label: 'I', ids: ['vigor', 'force'], need: 0 },
    { label: 'II', ids: ['alacrity', 'swift', 'keen'], need: 2 },
    { label: 'III', ids: ['hunger', 'greed', 'revenge', 'secondwind'], need: 2 },
    { label: 'IV', ids: ['execute', 'thorns', 'leech'], need: 12 },
    { label: 'V', ids: ['hunter', 'resonance', 'gambler'], need: 22 }
  ];

  var GEAR = {
    helm: { name: 'Elmo del Lupo', icon: 'vitality', cost: 90,
      mods: { hp: 10 }, desc: '+10 vita massima' },
    shoulders: { name: 'Spalle di Garrosh', icon: 'might', cost: 120,
      mods: { dmg: 0.02 }, desc: '+2% danno' },
    chest: { name: 'Petto del Signore della Guerra', icon: 'armor', cost: 160,
      mods: { hp: 18 }, desc: '+18 vita massima' },
    bracers: { name: 'Bracciali di Ferro', icon: 'haste', cost: 140,
      mods: { haste: 0.04 }, desc: '+4% velocita attacco' },
    legs: { name: 'Gambali del Massacro', icon: 'velocity', cost: 130,
      mods: { speed: 0.03 }, desc: '+3% movimento' },
    boots: { name: 'Stivali della Corsa', icon: 'magnet', cost: 110,
      mods: { magnet: 0.08 }, desc: '+8% raccolta XP' },
    belt: { name: 'Cintura dei Trofei', icon: 'shard', cost: 150,
      mods: { greed: 0.10 }, desc: '+10% frammenti' },
    cloak: { name: 'Tabarro di Sangue', icon: 'shadow', cost: 180,
      mods: { armor: 0.03 }, desc: '-3% danni subiti' }
  };
  var GEAR_ORDER = ['helm', 'shoulders', 'chest', 'bracers', 'legs', 'boots', 'belt', 'cloak'];
  var GEAR_SET = [
    { need: 4, mods: { hp: 20 }, text: '+20 vita' },
    { need: 8, mods: { dmg: 0.05, armor: 0.05 }, text: '+5% danno, -5% danni' }
  ];

  function gearCount() {
    var g = meta.gear || {};
    var n = 0;
    for (var i = 0; i < GEAR_ORDER.length; i++) { if (g[GEAR_ORDER[i]]) { n++; } }
    return n;
  }

  function gearMods(out) {
    var g = meta.gear || {};
    for (var i = 0; i < GEAR_ORDER.length; i++) {
      var id = GEAR_ORDER[i];
      if (!g[id]) { continue; }
      var mods = GEAR[id].mods;
      for (var k in mods) { out[k] = (out[k] || 0) + mods[k]; }
    }
    var count = gearCount();
    for (var si = 0; si < GEAR_SET.length; si++) {
      if (count < GEAR_SET[si].need) { continue; }
      for (var k2 in GEAR_SET[si].mods) { out[k2] = (out[k2] || 0) + GEAR_SET[si].mods[k2]; }
    }
    return out;
  }

  var PARAGON_PERKS = {
    fury: { name: 'Furia Perpetua', icon: 'might', max: 5, mods: { dmg: 0.04 }, desc: '+4% danno' },
    vigor: { name: 'Vigore Perpetuo', icon: 'vitality', max: 5, mods: { hp: 15 }, desc: '+15 vita massima' },
    swift: { name: 'Passo Infinito', icon: 'velocity', max: 5, mods: { speed: 0.03 }, desc: '+3% movimento' },
    haste: { name: 'Mano Celere', icon: 'haste', max: 5, mods: { haste: 0.03 }, desc: '+3% velocita attacco' },
    greed: { name: 'Sete d_Oro', icon: 'shard', max: 5, mods: { greed: 0.06 }, desc: '+6% frammenti' },
    keen: { name: 'Occhio del Traditore', icon: 'shadow', max: 5, mods: { crit: 0.02 }, desc: '+2% critico' }
  };
  var PARAGON_ORDER = ['fury', 'vigor', 'swift', 'haste', 'greed', 'keen'];
  var PARAGON_BASE = 140;
  var PARAGON_STEP = 1.15;
  var PARAGON_PERK_EVERY = 5;

  function paragonState() {
    if (!meta.paragon || typeof meta.paragon !== 'object') {
      meta.paragon = { grade: 0, perks: {}, pending: 0 };
    }
    if (!meta.paragon.perks || typeof meta.paragon.perks !== 'object') { meta.paragon.perks = {}; }
    return meta.paragon;
  }

  function paragonCost() {
    var g = paragonState().grade;
    return Math.round(PARAGON_BASE * Math.pow(PARAGON_STEP, g));
  }

  function paragonMods(out) {
    var st = paragonState();
    out.dmg = (out.dmg || 0) + 0.01 * st.grade;
    out.area = (out.area || 0) + 0.005 * st.grade;
    for (var id in st.perks) {
      var perk = PARAGON_PERKS[id];
      if (!perk) { continue; }
      var lv = st.perks[id] || 0;
      for (var k in perk.mods) { out[k] = (out[k] || 0) + perk.mods[k] * lv; }
    }
    return out;
  }

  function paragonPerkRoom(id) {
    var perk = PARAGON_PERKS[id];
    if (!perk) { return 0; }
    return Math.max(0, perk.max - (paragonState().perks[id] || 0));
  }

  function paragonBuy() {
    var st = paragonState();
    var cost = paragonCost();
    if (meta.shards < cost) { return false; }
    meta.shards -= cost;
    st.grade += 1;
    if (st.grade % PARAGON_PERK_EVERY === 0) { st.pending = (st.pending || 0) + 1; }
    saveMeta();
    return true;
  }

  function paragonPick(id) {
    var st = paragonState();
    if (!st.pending || st.pending <= 0) { return false; }
    if (paragonPerkRoom(id) <= 0) { return false; }
    st.perks[id] = (st.perks[id] || 0) + 1;
    st.pending -= 1;
    saveMeta();
    return true;
  }

  var RACK = {
    glaive: { name: 'Warglaive di Azzinoth', rarity: 'legendary', ability: 'glaive', icon: 'wglaive',
      hp: 160, speed: 166, cost: 0,
      sig: { crit: 0.04 }, sigText: '+4% critico',
      desc: 'Lame che inseguono e tornano: equilibrato, perdona gli errori.' },
    chaos: { name: 'Ashbringer Corrotta', rarity: 'epic', ability: 'whirlwind', icon: 'wchaos',
      hp: 200, speed: 152, cost: 0,
      sig: { critMul: 0.25 }, sigText: 'critici +25% danno',
      desc: 'Turbine attorno a te. Tanta vita, poco raggio: devi stargli addosso.' },
    flame: { name: 'Bastone Illusorio', rarity: 'rare', ability: 'fireball', icon: 'wflame',
      hp: 145, speed: 174, cost: 120,
      sig: { area: 0.12 }, sigText: '+12% area',
      desc: 'Orbe che esplode. Il piu veloce, ma fragile: vivi a distanza.' },
    moon: { name: 'Mazza Consunta', rarity: 'poor', ability: 'holynova', icon: 'wmoon',
      hp: 156, speed: 164, cost: 160,
      sig: { area: 0.10, crit: 0.02 }, sigText: '+10% area, +2% critico',
      desc: 'Ondate che si espandono: pulisci i gruppi senza mirare.' },
    void: { name: 'Tomo dell Apprendista', rarity: 'uncommon', ability: 'chain', icon: 'wvoid',
      hp: 150, speed: 160, cost: 200,
      sig: { chain: 1 }, sigText: '+1 salto del fulmine',
      desc: 'Fulmini che saltano di nemico in nemico: forte contro le orde.' },
    soul: { name: 'Falce del Disfatore', rarity: 'epic', ability: 'shadow', icon: 'wsoul',
      hp: 150, speed: 170, cost: 200,
      sig: { pierce: 1 }, sigText: '+1 perforazione',
      desc: 'Dardi perforanti a lunga gittata: colpisci intere file.' },
    light: { name: 'Sulfuras', rarity: 'legendary', ability: 'conse', icon: 'wlight',
      hp: 172, speed: 158, cost: 180,
      sig: { zone: 0.20 }, sigText: '+20% raggio consacrato',
      desc: 'Terra consacrata sotto i piedi: chi resta vicino brucia. Lento, punisce le orde.' }
  };
  var RACK_ORDER = ['glaive', 'chaos', 'flame', 'moon', 'void', 'soul', 'light'];
  var RARITY = {
    poor: { label: 'SCADENTE', col: '#8c99b8' },
    uncommon: { label: 'NON COMUNE', col: '#7ceb3a' },
    rare: { label: 'RARO', col: '#7cc6ff' },
    epic: { label: 'EPICO', col: '#b58bff' },
    legendary: { label: 'LEGGENDARIO', col: '#ffa53c' }
  };
  var ARM_MAX = 20;
  var SAVE_VERSION = 3;
  var meta = { shards: 0, weapon: 0, armor: 0, talents: {}, gear: {},
    paragon: { grade: 0, perks: {}, pending: 0 },
    unlocked: { glaive: 1, chaos: 1 }, pick: 'glaive', bestiary: {}, boons: {},
    autoAscend: false, ascendSeen: 0 };
  var saveBroken = false;

  function clampInt(v, lo, hi) {
    v = Math.round(Number(v));
    if (!isFinite(v)) { return lo; }
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function sanitizeMeta(raw) {
    var out = { shards: 0, weapon: 0, armor: 0, talents: {}, gear: {},
      paragon: { grade: 0, perks: {}, pending: 0 },
      unlocked: { glaive: 1, chaos: 1 }, pick: 'glaive', bestiary: {}, boons: {},
      autoAscend: false, ascendSeen: 0 };
    if (!raw || typeof raw !== 'object') { return out; }
    out.autoAscend = !!raw.autoAscend;
    out.ascendSeen = clampInt(raw.ascendSeen, 0, 9999);
    out.shards = clampInt(raw.shards, 0, 99999999);
    out.weapon = clampInt(raw.weapon, 0, ARM_MAX);
    out.armor = clampInt(raw.armor, 0, ARM_MAX);
    if (raw.talents && typeof raw.talents === 'object') {
      for (var tid in META_TALENTS) {
        var lvl = clampInt(raw.talents[tid] || 0, 0, META_TALENTS[tid].max);
        if (lvl > 0) { out.talents[tid] = lvl; }
      }
    }
    if (raw.paragon && typeof raw.paragon === 'object') {
      out.paragon.grade = clampInt(raw.paragon.grade, 0, 9999);
      out.paragon.pending = clampInt(raw.paragon.pending, 0, 9999);
      if (raw.paragon.perks && typeof raw.paragon.perks === 'object') {
        for (var pid in PARAGON_PERKS) {
          var plv = clampInt(raw.paragon.perks[pid] || 0, 0, PARAGON_PERKS[pid].max);
          if (plv > 0) { out.paragon.perks[pid] = plv; }
        }
      }
    }
    if (raw.gear && typeof raw.gear === 'object') {
      for (var gid in GEAR) { if (raw.gear[gid]) { out.gear[gid] = 1; } }
    }
    if (raw.unlocked && typeof raw.unlocked === 'object') {
      for (var rk in RACK) { if (raw.unlocked[rk]) { out.unlocked[rk] = 1; } }
    }
    out.unlocked.glaive = 1;
    out.unlocked.chaos = 1;
    if (raw.pick && RACK[raw.pick] && out.unlocked[raw.pick]) { out.pick = raw.pick; }
    if (raw.bestiary && typeof raw.bestiary === 'object') {
      for (var bid in BOSS_ROSTER) {
        var b = raw.bestiary[bid];
        if (b && typeof b === 'object') {
          out.bestiary[bid] = { seen: clampInt(b.seen, 0, 9999), wins: clampInt(b.wins, 0, 9999) };
        }
      }
    }
    if (raw.boons && typeof raw.boons === 'object') {
      for (var oid in BOSS_ROSTER) {
        if (raw.boons[oid]) { out.boons[oid] = 1; }
      }
    }
    return out;
  }

  function migrateMeta(raw) {
    if (!raw || typeof raw !== 'object') { return sanitizeMeta(null); }
    var version = clampInt(raw.v || 1, 1, SAVE_VERSION);
    if (version < 2) {
      if (!raw.unlocked) { raw.unlocked = { glaive: 1, chaos: 1 }; }
      if (!raw.pick) { raw.pick = 'glaive'; }
    }
    if (version < 3) {
      if (!raw.boons || typeof raw.boons !== 'object') { raw.boons = {}; }
    }
    return sanitizeMeta(raw);
  }

  function loadMeta() {
    var raw = null;
    try { raw = localStorage.getItem(META_KEY); } catch (e) { raw = null; }
    if (!raw) { return; }
    try {
      var parsed = JSON.parse(raw);
      meta = migrateMeta(parsed);
      if (!parsed.v || parsed.v < SAVE_VERSION) {
        try { localStorage.setItem(META_KEY, JSON.stringify(serializeMeta())); } catch (e) {}
      }
    } catch (e) {
      saveBroken = true;
      try { localStorage.setItem('azeroth.meta.corrupt', raw); } catch (e2) {}
      meta = sanitizeMeta(null);
    }
  }

  function serializeMeta() {
    var out = { v: SAVE_VERSION, shards: meta.shards, weapon: meta.weapon, armor: meta.armor,
      talents: meta.talents, unlocked: meta.unlocked, pick: meta.pick,
      bestiary: meta.bestiary || {}, boons: meta.boons || {},
      autoAscend: !!meta.autoAscend, ascendSeen: meta.ascendSeen || 0 };
    return out;
  }

  function saveMeta() {
    try {
      localStorage.setItem('azeroth.meta.bak', localStorage.getItem(META_KEY) || '');
      localStorage.setItem(META_KEY, JSON.stringify(serializeMeta()));
    } catch (e) {}
  }

  function exportSave() {
    var payload = { v: SAVE_VERSION, meta: serializeMeta(), best: Math.round(best), endless: endlessUnlocked };
    var json = JSON.stringify(payload);
    if (typeof btoa === 'function') {
      try { return 'AZ1:' + btoa(unescape(encodeURIComponent(json))); } catch (e) { return 'AZ0:' + json; }
    }
    return 'AZ0:' + json;
  }

  function importSave(text) {
    if (!text || typeof text !== 'string') { return 'vuoto'; }
    var body = text.trim();
    var json = body;
    if (body.indexOf('AZ1:') === 0) {
      try { json = decodeURIComponent(escape(atob(body.slice(4)))); } catch (e) { return 'formato non riconosciuto'; }
    } else if (body.indexOf('AZ0:') === 0) {
      json = body.slice(4);
    }
    var data;
    try { data = JSON.parse(json); } catch (e) { return 'JSON non valido'; }
    var incoming = data && data.meta ? data.meta : data;
    if (!incoming || typeof incoming !== 'object') { return 'nessun salvataggio dentro'; }
    var clean = migrateMeta(incoming);
    meta.shards = clean.shards;
    meta.weapon = clean.weapon;
    meta.armor = clean.armor;
    meta.talents = clean.talents;
    meta.unlocked = clean.unlocked;
    meta.pick = clean.pick;
    meta.bestiary = clean.bestiary || {};
    meta.autoAscend = !!clean.autoAscend;
    meta.ascendSeen = clean.ascendSeen || 0;
    if (data && typeof data.best === 'number' && isFinite(data.best)) {
      best = Math.max(0, Math.round(data.best));
      try { localStorage.setItem('azeroth.best.v1', String(best)); } catch (e) {}
    }
    if (data && data.endless) {
      endlessUnlocked = true;
      try { localStorage.setItem('azeroth.endless', '1'); } catch (e) {}
      refreshEndlessButton();
    }
    saveMeta();
    renderStation(HUB.open);
    return null;
  }

  loadMeta();

  function boonSum(key) {
    var b = meta.boons || {};
    var total = 0;
    for (var id in b) {
      if (!b[id]) { continue; }
      var lore = BOSS_LORE[id];
      if (lore && lore.boon === key) { total += lore.val; }
    }
    return total;
  }

  function metaMods() {
    var t = meta.talents || {};
    var gear = gearMods({});
    var para = paragonMods({});
    return {
      dmg: 1 + 0.05 * meta.weapon + 0.06 * (t.force || 0) + boonSum('dmg') +
        (gear.dmg || 0) + (para.dmg || 0),
      hp: 10 * meta.armor + 12 * (t.vigor || 0) + boonSum('hp') + (gear.hp || 0) + (para.hp || 0),
      armor: Math.min(0.45, 0.02 * meta.armor + boonSum('armor') + (gear.armor || 0)),
      haste: 1 + 0.04 * (t.alacrity || 0) + (gear.haste || 0) + (para.haste || 0),
      speed: 1 + 0.03 * (t.swift || 0) + boonSum('speed') + (gear.speed || 0) + (para.speed || 0),
      magnet: 1 + 0.15 * (t.hunger || 0) + (gear.magnet || 0),
      greed: 1 + 0.10 * (t.greed || 0) + (gear.greed || 0) + (para.greed || 0),
      crit: boonSum('crit') + (gear.crit || 0) + (para.crit || 0),
      area: (1 + boonSum('area') + (gear.area || 0) + (para.area || 0)) *
        (1 + 0.08 * ((t.resonance || 0))),
      regen: boonSum('regen') + (gear.regen || 0)
    };
  }

  function weaponCost() { return 60 + 40 * meta.weapon; }
  function armorCost() { return 50 + 35 * meta.armor; }

  var endlessUnlocked = false;
  try { endlessUnlocked = localStorage.getItem('azeroth.endless') === '1'; } catch (e) { endlessUnlocked = false; }

  var ac = null, master = null, musicBus = null, sfxBus = null;
  var MIX = { master: 0.9, music: 0.7, sfx: 0.9 };
  try {
    var mixSaved = JSON.parse(localStorage.getItem('azeroth.mix') || 'null');
    if (mixSaved && typeof mixSaved === 'object') {
      if (typeof mixSaved.master === 'number') { MIX.master = clamp(mixSaved.master, 0, 1); }
      if (typeof mixSaved.music === 'number') { MIX.music = clamp(mixSaved.music, 0, 1); }
      if (typeof mixSaved.sfx === 'number') { MIX.sfx = clamp(mixSaved.sfx, 0, 1); }
    }
  } catch (e) { MIX = { master: 0.9, music: 0.7, sfx: 0.9 }; }

  function saveMix() {
    try { localStorage.setItem('azeroth.mix', JSON.stringify(MIX)); } catch (e) { }
  }

  function applyMix() {
    if (!ac) { return; }
    if (master) { master.gain.value = S.muted ? 0 : MIX.master; }
    applyMusicGain();
    if (sfxBus) { sfxBus.gain.value = MIX.sfx; }
  }

  function setMix(which, v) {
    if (typeof MIX[which] !== 'number') { return; }
    MIX[which] = clamp(Number(v) || 0, 0, 1);
    applyMix();
    saveMix();
  }

  function initAudio() {
    if (ac) { if (ac.state === 'suspended') { ac.resume(); } return; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { return; }
    try {
      ac = new AC();
      master = ac.createGain();
      master.gain.value = S.muted ? 0 : MIX.master;
      var limiter = null;
      if (ac.createDynamicsCompressor) {
        try {
          limiter = ac.createDynamicsCompressor();
          limiter.threshold.value = -8;
          limiter.knee.value = 6;
          limiter.ratio.value = 6;
          limiter.attack.value = 0.004;
          limiter.release.value = 0.16;
          master.connect(limiter);
          limiter.connect(ac.destination);
        } catch (e0) { limiter = null; }
      }
      if (!limiter) { master.connect(ac.destination); }
      musicBus = ac.createGain();
      applyMusicGain();
      musicBus.connect(master);
      sfxBus = ac.createGain();
      sfxBus.gain.value = MIX.sfx;
      sfxBus.connect(master);
    } catch (e) {
      ac = null; master = null; musicBus = null; sfxBus = null;
    }
  }

  function beep(freq, dur, type, vol, to) {
    if (!ac || ac.state !== 'running') { return; }
    var dest = sfxBus || master;
    if (!dest) { return; }
    var t = ac.currentTime;
    if (!isFinite(t) || !isFinite(freq) || !isFinite(dur) || !(dur > 0)) { return; }
    try {
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = type || 'square';
      o.frequency.setValueAtTime(Math.max(30, Math.min(12000, freq)), t);
      if (to) { o.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + dur); }
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol || 0.15), t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(dest);
      o.start(t); o.stop(t + dur + 0.03);
    } catch (e) { audioFaults++; }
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
    pick: function () { beep(1180, 0.12, 'sine', 0.14, 1560); },
    ui: function () { beep(880, 0.04, 'square', 0.05); },
    buy: function () {
      beep(520, 0.07, 'square', 0.1, 760);
      setTimeout(function () { beep(1040, 0.1, 'sine', 0.1, 1320); }, 70);
    },
    phase: function () {
      beep(140, 0.45, 'sawtooth', 0.16, 420);
      setTimeout(function () { beep(520, 0.3, 'square', 0.12, 780); }, 120);
    },
    portal: function () {
      beep(160, 0.5, 'sawtooth', 0.12, 520);
      setTimeout(function () { beep(620, 0.3, 'sine', 0.12, 940); }, 220);
    },
    warp: function () {
      beep(880, 0.28, 'sine', 0.12, 220);
      setTimeout(function () { beep(220, 0.35, 'triangle', 0.12, 110); }, 140);
    },
    trophy: function () {
      beep(392, 0.12, 'triangle', 0.13);
      setTimeout(function () { beep(587, 0.12, 'triangle', 0.13); }, 90);
      setTimeout(function () { beep(784, 0.12, 'triangle', 0.13); }, 180);
      setTimeout(function () { beep(1046, 0.34, 'triangle', 0.14); }, 270);
    },
    win: function () {
      beep(523, 0.14, 'triangle', 0.14);
      setTimeout(function () { beep(659, 0.14, 'triangle', 0.14); }, 130);
      setTimeout(function () { beep(784, 0.28, 'triangle', 0.15); }, 260);
    }
  };

  var TRACKS = {
    hub: { bpm: 58, root: 110.0, scale: [0, 3, 5, 7, 10], bass: 'triangle', pad: 'sine', lead: 'sine',
      leadPat: [0, 4, 2, 3], drum: 0 },
    w0: { bpm: 102, root: 98.0, scale: [0, 2, 3, 7, 10], bass: 'sawtooth', pad: 'triangle', lead: 'triangle',
      leadPat: [0, 3, 4, 2], drum: 1, tex: 'war', drumVol: 0.085 },
    w1: { bpm: 92, root: 110.0, scale: [0, 3, 5, 8, 10], bass: 'triangle', pad: 'sine', lead: 'sine',
      leadPat: [0, 2, 4, 1], drum: 1, tex: 'fel', drumVol: 0.06 },
    w2: { bpm: 116, root: 87.3, scale: [0, 1, 5, 6, 10], bass: 'sawtooth', pad: 'sawtooth', lead: 'square',
      leadPat: [0, 1, 3, 4], drum: 1, tex: 'ice', drumVol: 0.045 },
    w3: { bpm: 96, root: 92.5, scale: [0, 2, 5, 7, 9], bass: 'square', pad: 'triangle', lead: 'triangle',
      leadPat: [0, 2, 1, 4], drum: 1, tex: 'chant', drumVol: 0.05 },
    w4: { bpm: 124, root: 103.8, scale: [0, 3, 6, 7, 10], bass: 'sawtooth', pad: 'triangle', lead: 'square',
      leadPat: [0, 4, 3, 1], drum: 1, tex: 'marsh', drumVol: 0.05 },
    w5b: { bpm: 132, root: 79.6, scale: [0, 1, 4, 6, 9], bass: 'sawtooth', pad: 'sawtooth', lead: 'square',
      leadPat: [0, 2, 4, 1], drum: 1, tex: 'fel', drumVol: 0.085 },
    w6: { bpm: 88, root: 117.4, scale: [0, 2, 5, 7, 9], bass: 'triangle', pad: 'sine', lead: 'sine',
      leadPat: [0, 3, 2, 4], drum: 0, tex: 'moon', drumVol: 0.03 },
    w7: { bpm: 78, root: 98.0, scale: [0, 2, 3, 7, 8], bass: 'sine', pad: 'triangle', lead: 'sine',
      leadPat: [0, 4, 2, 1], drum: 0, tex: 'grave', drumVol: 0.02 },
    w8: { bpm: 104, root: 110.0, scale: [0, 2, 3, 7, 10], bass: 'triangle', pad: 'sawtooth',
      lead: 'triangle', leadPat: [0, 2, 4, 3], drum: 96, tex: 'wind', drumVol: 0.05 }
  };
  var BOSS_THEME = {
    default: { shift: 0, pad: 'sawtooth', drum: 148, drumWave: 'square', bell: 0 },
    jaina: { shift: 3, pad: 'sine', drum: 132, drumWave: 'sine', bell: 1864 },
    thrall: { shift: -2, pad: 'triangle', drum: 96, drumWave: 'sine', bell: 0 },
    uther: { shift: 5, pad: 'sine', drum: 118, drumWave: 'triangle', bell: 1396 },
    anduin: { shift: 7, pad: 'sine', drum: 124, drumWave: 'sine', bell: 1568 },
    maiev: { shift: 1, pad: 'sawtooth', drum: 156, drumWave: 'square', bell: 1046 },
    malfurion: { shift: -3, pad: 'triangle', drum: 104, drumWave: 'triangle', bell: 0 },
    tyrande: { shift: 4, pad: 'sine', drum: 128, drumWave: 'sine', bell: 1760 },
    varian: { shift: 2, pad: 'sawtooth', drum: 144, drumWave: 'square', bell: 0 },
    khadgar: { shift: 6, pad: 'triangle', drum: 136, drumWave: 'sine', bell: 1976 },
    velen: { shift: 8, pad: 'sine', drum: 116, drumWave: 'sine', bell: 2093 },
    aman: { shift: 10, pad: 'sawtooth', drum: 88, drumWave: 'triangle', bell: 2637 },
    xavius: { shift: -5, pad: 'triangle', drum: 108, drumWave: 'sawtooth', bell: 1568 },
    sylvanas: { shift: -4, pad: 'sine', drum: 120, drumWave: 'triangle', bell: 1174 },
    grommash: { shift: -2, pad: 'sawtooth', drum: 132, drumWave: 'square', bell: 1397 }
  };
  var MUSIC = { id: 'hub', next: 0, beat: 0, boss: false, notes: 0, bad: 0,
    champion: null, duck: 0, duckT: 0 };
  var audioFaults = 0;

  function duckMusic(amount, hold) {
    MUSIC.duck = Math.max(MUSIC.duckT || 0, amount || 0.55);
    MUSIC.duckT = hold || 0.5;
    applyMusicGain();
  }

  function applyMusicGain() {
    if (!musicBus) { return; }
    var duck = (MUSIC.duckT > 0) ? (1 - (MUSIC.duck || 0)) : 1;
    musicBus.gain.value = MIX.music * (S.paused ? 0.35 : 1) * duck;
  }

  function musicSet(id) {
    if (!TRACKS[id] || MUSIC.id === id) { return; }
    MUSIC.id = id;
    MUSIC.beat = 0;
    MUSIC.next = 0;
  }

  function musicStage(i) {
    var n = clamp(i | 0, 0, STAGES.length - 1);
    musicSet(n >= 8 ? 'w8' : (n >= 7 ? 'w7' : (n >= 6 ? 'w6'
      : ('w' + clamp(n, 0, 4) + (n >= 5 ? 'b' : '')))));
  }

  function musicStop() {
    MUSIC.id = null;
    MUSIC.beat = 0;
    MUSIC.next = 0;
    MUSIC.boss = false;
  }

  function mtone(freq, t, dur, type, vol, to) {
    if (!ac || !musicBus) { return; }
    if (!isFinite(t) || !isFinite(freq) || !isFinite(dur) || !(dur > 0)) { MUSIC.bad++; return; }
    try {
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(Math.max(20, Math.min(12000, freq)), t);
      if (to) { o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur); }
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0004, vol), t + Math.min(0.35, dur * 0.3));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(musicBus);
      o.start(t); o.stop(t + dur + 0.05);
      MUSIC.notes++;
    } catch (e) { audioFaults++; }
  }

  // Ogni mondo ha la sua aria: tamburi di guerra, crepitio Fel, campane di
  // ghiaccio, canto del tempio, bolle di palude. Il tema cambia, non solo il tempo.
  function textureBeat(tr, t, beat, beatDur, bar) {
    if (!tr.tex) { return; }
    var root = tr.root;
    if (tr.tex === 'war') {
      if (beat % 8 === 0) { mtone(64, t, 0.34, 'sine', 0.075, 44); }
      if (beat % 8 === 6) { mtone(78, t, 0.22, 'sine', 0.05, 48); }
      if (beat % 16 === 0) { mtone(root * 1.5, t, 1.1, 'sawtooth', 0.021, root * 1.2); }
    } else if (tr.tex === 'fel') {
      if (beat % 2 === 1) {
        var f1 = root * 8 * Math.pow(2, ((beat * 5) % 11) / 12);
        mtone(f1, t, 0.09, 'square', 0.016, f1 * 0.72);
      }
      if (beat % 16 === 3) { mtone(root * 0.75, t, 2.2, 'sawtooth', 0.02); }
    } else if (tr.tex === 'ice') {
      if (beat % 4 === 3) {
        var f2 = root * 6 * Math.pow(2, ((beat * 3) % 9) / 12);
        mtone(f2, t, 1.7, 'sine', 0.019);
        mtone(f2 * 1.5, t + 0.02, 1.2, 'sine', 0.011);
      }
      if (beat % 8 === 0) { mtone(root * 0.5, t, 3.2, 'triangle', 0.019); }
    } else if (tr.tex === 'chant') {
      if (beat % 4 === 0) {
        mtone(root * 2, t, 3.4, 'sine', 0.017);
        mtone(root * 3, t, 3.4, 'sine', 0.013);
        mtone(root * 4.5, t, 3.0, 'sine', 0.009);
      }
      if (beat % 32 === 0) { mtone(root, t, 3.6, 'triangle', 0.026); }
    } else if (tr.tex === 'marsh') {
      if (beat % 3 === 0) {
        var f3 = root * 4 * Math.pow(2, ((beat * 7) % 13) / 12);
        mtone(f3, t, 0.14, 'sine', 0.014, f3 * 1.5);
      }
      if (beat % 6 === 4) { mtone(root * 0.62, t, 0.5, 'triangle', 0.018, root * 0.5); }
    }
  }

  function scheduleBeat(tr, t, beat) {
    var beatDur = 60 / tr.bpm;
    var bar = Math.floor(beat / 4);
    var root = tr.root;
    mtone(beat % 4 === 2 ? root * 1.5 : root, t, beatDur * 0.85, tr.bass, 0.085);
    if (beat % 4 === 0) {
      var lift = [0, 3, 7][bar % 3];
      for (var i = 0; i < 3; i++) {
        var semis = lift + tr.scale[(bar + i) % tr.scale.length];
        mtone(root * 2 * Math.pow(2, semis / 12), t, 2.4, tr.pad, 0.028);
      }
    }
    if (beat % 2 === 1) {
      var idx = tr.leadPat[bar % tr.leadPat.length];
      mtone(root * 4 * Math.pow(2, tr.scale[idx % tr.scale.length] / 12), t, beatDur * 1.4, tr.lead, 0.038);
    }
    if (tr.drum && beat % 2 === 0) { mtone(92, t, 0.1, 'sine', tr.drumVol || 0.075, 38); }
    textureBeat(tr, t, beat, beatDur, bar);
    if (MUSIC.boss) {
      var b = BOSS_THEME[MUSIC.champion] || BOSS_THEME.default;
      mtone(root * Math.pow(2, (6 + b.shift) / 12), t, beatDur * 1.6, b.pad, 0.022);
      if (beat % 2 === 1) { mtone(b.drum, t, 0.07, b.drumWave, 0.045, b.drum * 0.45); }
      if (b.bell && beat % 8 === 0) {
        mtone(b.bell, t, 2.2, 'sine', 0.016);
        mtone(b.bell * 1.5, t + 0.03, 1.6, 'sine', 0.010);
      }
    }
  }

  function musicTick() {
    if (!ac || ac.state !== 'running' || !musicBus || S.muted) { return; }
    var tr = TRACKS[MUSIC.id];
    if (!tr) { return; }
    var now = ac.currentTime;
    var beatDur = 60 / tr.bpm;
    if (MUSIC.duckT > 0) {
      MUSIC.duckT -= 1 / 60;
      if (MUSIC.duckT <= 0) { MUSIC.duckT = 0; MUSIC.duck = 0; applyMusicGain(); }
    }
    if (!MUSIC.next || MUSIC.next < now) { MUSIC.next = now + 0.06; }
    var guard = 0;
    while (MUSIC.next < now + 0.22 && guard < 6) {
      scheduleBeat(tr, MUSIC.next, MUSIC.beat);
      MUSIC.next += beatDur;
      MUSIC.beat++;
      guard++;
    }
  }

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2.2);
    var nw = cv.clientWidth || window.innerWidth || 0;
    var nh = cv.clientHeight || window.innerHeight || 0;
    if (!(nw > 40) || !(nh > 40)) { return; }
    W = nw;
    H = nh;
    cv.width = Math.max(1, Math.round(W * DPR));
    cv.height = Math.max(1, Math.round(H * DPR));
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.imageSmoothingEnabled = false;
    AW = Math.max(80, Math.ceil(W / ART));
    AH = Math.max(80, Math.ceil(H / ART));
    art.width = AW;
    art.height = AH;
    actx.imageSmoothingEnabled = false;
    if (typeof safeRender === 'function') { safeRender(); }
  }

  function hasWeapon(id) {
    for (var i = 0; i < P.weapons.length; i++) { if (P.weapons[i].id === id) { return true; } }
    return false;
  }
  function dbgEnemyCount() {
    var n = 0;
    for (var i = 0; i < enemies.length; i++) { if (!enemies[i].dead) { n++; } }
    return n;
  }

  function weaponCount() { return P.weapons.length; }
  var passCountCache = -1;

  function passiveCount() {
    if (passCountCache >= 0) { return passCountCache; }
    var n = 0;
    for (var k in P.pass) { if (P.pass[k]) { n++; } }
    passCountCache = n;
    return n;
  }

  function dirtyPass() { passCountCache = -1; }
  function slotCount() { return weaponCount() + passiveCount(); }
  function atLevelCap() { return P.lvl >= MAX_LEVEL; }

  function recalc() {
    dirtyPass();
    var p = P.pass;
    var mm = metaMods();
    var asc = P.ascend || 0;
    P.might = (1 + 0.12 * (p.might || 0) + 0.06 * asc) * mm.dmg;
    P.haste = (1 + 0.08 * (p.haste || 0)) * mm.haste;
    P.area = (1 + 0.10 * (p.area || 0) + 0.04 * asc) * mm.area;
    P.speed = P.baseSpeed * (1 + 0.07 * (p.velocity || 0)) * mm.speed;
    P.magnet = (1 + 0.25 * (p.magnet || 0)) * mm.magnet;
    P.armor = Math.min(0.6, 0.07 * (p.armor || 0) + mm.armor);
    P.xpMul = 1 + 0.12 * (p.wisdom || 0);
    P.regen = 0.35 + 0.7 * (p.regen || 0) + mm.regen;
    var tal = meta.talents || {};
    P.crit = Math.min(0.60, 0.06 + 0.02 * (p.might || 0) + 0.015 * (tal.force || 0) +
      0.03 * (tal.keen || 0) + 0.02 * (tal.gambler || 0) + mm.crit);
    P.critMul = 2.0 + (P.sigCritMul || 0) + 0.15 * (tal.gambler || 0);
    P.tPierce = tal.resonance || 0;
    P.sigArea = 1;
    P.sigChain = 0;
    P.sigPierce = 0;
    P.sigZone = 1;
    var newMax = P.baseHp + 20 * (p.vitality || 0);
    if (newMax > P.maxHp) { P.hp += newMax - P.maxHp; }
    P.maxHp = newMax;
    if (P.hp > P.maxHp) { P.hp = P.maxHp; }
  }

  var EVO_TALENT = {
    glaive: 'regen', fireball: 'might', whirlwind: 'area', holynova: 'haste',
    chain: 'wisdom', shadow: 'might', conse: 'area'
  };

  function lateSteps(lvl) {
    var l = lvl - 1;
    return Math.max(0, Math.min(l, 11) - 5);
  }
  function weaponCd(w) {
    return WEAPONS[w.id].cd * Math.pow(0.9, Math.min(5, w.lvl - 1)) *
      Math.pow(0.96, lateSteps(w.lvl)) / P.haste / (w.evo ? 1.15 : 1);
  }
  function weaponDmg(w) {
    var zoneMul = S.zoneBuff ? 1.18 : 1;
    return WEAPONS[w.id].dmg * Math.pow(1.3, Math.min(5, w.lvl - 1)) *
      Math.pow(1.14, lateSteps(w.lvl)) * P.might * zoneMul * (w.evo ? 1.45 : 1);
  }
  function weaponArea(w) {
    return Math.pow(1.12, Math.min(5, w.lvl - 1)) * Math.pow(1.06, lateSteps(w.lvl)) *
      P.area * (P.sigArea || 1) * (w.evo ? 1.15 : 1);
  }

  function startRun(clsKey, runMode) {
    var rk = RACK[meta.pick] || RACK.glaive;
    var c = { hp: rk.hp, speed: rk.speed, start: rk.ability };
    P.cls = clsKey;
    P.baseHp = c.hp + metaMods().hp;
    S.pacts = {};
    if (runMode !== 'daily' && meta.pacts) {
      for (var pk in meta.pacts) { if (meta.pacts[pk]) { S.pacts[pk] = 1; } }
    }
    S.pactMul = pactMulOf(S.pacts);
    S.pactBlood = 45;
    S.pactElite = 20;
    if (pactOn('possa')) { P.baseHp = Math.max(20, Math.round(P.baseHp * 0.75)); }
    P.baseSpeed = c.speed;
    P.maxHp = P.baseHp;
    P.hp = P.baseHp;
    P.x = 0; P.y = 0; P.face = 1;
    P.lvl = 1; P.xp = 0; P.xpNext = xpForLevel(1); P.invuln = 0;
    P.weapons = [{ id: c.start, lvl: 1, cd: 0.35 }];
    P.pass = {};
    P.relics = [];
    P.rage = 0;
    S.killer = null;
    S.champsBeaten = 0;
    relicDrops.length = 0;
    vortexes.length = 0;
    P.moving = false; P.mvx = 0; P.mvy = 0;
    recalc();
    var sig = rk.sig || {};
    if (sig.crit) { P.crit = Math.min(0.6, P.crit + sig.crit); }
    if (sig.critMul) { P.sigCritMul = sig.critMul; P.critMul = 2.0 + sig.critMul; }
    if (sig.area) { P.sigArea = 1 + sig.area; }
    if (sig.chain) { P.sigChain = sig.chain; }
    if (sig.pierce) { P.sigPierce = sig.pierce; }
    if (sig.zone) { P.sigZone = 1 + sig.zone; }
    cam.x = -W / 2; cam.y = -H / 2;
    S.mode = 'play';
    S.runMode = 'story';
    if (runMode === 'endless' && endlessUnlocked) { S.runMode = 'endless'; }
    else if (runMode === 'boss') { S.runMode = 'boss'; }
    else if (runMode === 'daily') { S.runMode = 'daily'; }
    S.t = 0;
    S.kills = 0;
    S.crits = 0;
    S.usedStand = false;
    S.revengeReady = false;
    S.pendingLevels = 0;
    S.shake = 0;
    S.spawnCd = 0.6;
    S.bossIdx = 0;
    S.nextBossAt = 95;
    S.champion = null;
    S.bossIntro = null;
    S.bossKill = null;
    S.bossQueue = [];
    forgeOrbs.length = 0;
    ruinChests.length = 0;
    var bpool = BOSS_ORDER.slice();
    if (S.runMode === 'daily') {
      bpool = dailyOrder(bpool);
    } else {
      for (var bi2 = bpool.length - 1; bi2 > 0; bi2--) {
        var bj = Math.floor(Math.random() * (bi2 + 1));
        var bt2 = bpool[bi2]; bpool[bi2] = bpool[bj]; bpool[bj] = bt2;
      }
    }
    var bcount = S.runMode === 'endless' ? 8 : (S.runMode === 'boss' ? 5 : storyWorlds());
    for (var bk = 0; bk < bcount && bk < bpool.length; bk++) { S.bossQueue.push(bpool[bk]); }
    S.stage = 0;
    S.worldStart = 0;
    S.zoneBuff = 0; S.zoneSlow = 0; S.zoneBurn = 0; S.zoneCurse = 0; S.zoneMoon = 0;
    S.zoneBlight = 0; S.zoneGust = 0;
    escape = null;
    escapeTimer = 55;
    duel = null;
    duelTimer = 140;
    siege = null;
    siegeTimer = 190;
    roomFx = null;
    useArena(0);
    S.championAlive = false;
    S.warp = null;
    portal = null;
    S.nextBossAt = S.runMode === 'boss' ? 5 : BOSS_DELAY;
    S.bossRushLeft = S.runMode === 'boss' ? S.bossQueue.length : 0;
    S.stageBanner = 2.6;
    S.paused = false;
    enemies = []; proj = []; eproj = []; rings = []; zones = []; hazards = [];
    hazardTimer = 10;
    worldEvent = null;
    eventTimer = 45;
    S.slowField = 0;
    S.eventBanner = 0;
    S.announce = null;
    S.eventName = '';
    pulses = []; bolts = []; gems = []; parts = []; dmgNumbers = []; telegraphs = []; sparks = [];
    hideEl($station);
    hideEl($over);
    hideEl($levelup);
    HUB.open = null;
    initAudio();
    MUSIC.boss = false;
    preloadPortalArt();
    if (S.runMode === 'story') { spawnWorldPortal(0, 0, true); }
    briefArena();
    musicStage(S.stage);
  }

  function dayStamp() {
    var d = new Date();
    return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
  }

  function dayHash(i) {
    var v = Math.sin((dayStamp() % 100000 + i * 7919) * 12.9898) * 43758.5453;
    return v - Math.floor(v);
  }

  function dailyOrder(list) {
    var out = list.slice();
    var keys = out.map(function (id, i) { return { id: id, k: dayHash(i + id.length * 31) }; });
    keys.sort(function (a, b) { return a.k - b.k; });
    return keys.map(function (o) { return o.id; });
  }

  function setBigText(on) {
    S.bigText = !!on;
    try { localStorage.setItem('azeroth.bigtext', S.bigText ? '1' : '0'); } catch (e) {}
    try {
      if (document.body && document.body.classList) {
        if (S.bigText) { document.body.classList.add('ui-large'); }
        else { document.body.classList.remove('ui-large'); }
      }
    } catch (e2) {}
    return S.bigText;
  }

  function recordBook() {
    if (!meta.records || typeof meta.records !== 'object') {
      meta.records = { dailyDate: 0, dailySecs: 0, dailyStreak: 0, rushBest: 0, rushWins: 0 };
    }
    return meta.records;
  }

  function noteDaily(seconds) {
    var r = recordBook();
    var day = dayStamp();
    if (r.dailyDate !== day) {
      r.dailyStreak = (r.dailyDate && day - r.dailyDate <= 1) ? (r.dailyStreak || 0) + 1 : 1;
      r.dailyDate = day;
      r.dailySecs = 0;
    }
    if (seconds > r.dailySecs) { r.dailySecs = Math.round(seconds); }
    saveMeta();
    return r;
  }

  function noteRush(cleared, seconds) {
    var r = recordBook();
    if (cleared) { r.rushWins = (r.rushWins || 0) + 1; }
    if (seconds > r.rushBest) { r.rushBest = Math.round(seconds); }
    saveMeta();
    return r;
  }

  function dailyBest() {
    try { return parseInt(localStorage.getItem('azeroth.daily.' + dayStamp()) || '0', 10) || 0; }
    catch (e) { return 0; }
  }

  function saveDailyBest(seconds) {
    try {
      var key = 'azeroth.daily.' + dayStamp();
      var prev = parseInt(localStorage.getItem(key) || '0', 10) || 0;
      if (seconds > prev) { localStorage.setItem(key, String(Math.round(seconds))); }
    } catch (e) {}
  }

  function runReward(kills, seconds, win, stage) {
    var base = kills / 6 + seconds / 5 + (stage || 0) * 25 + (win ? 80 : 0);
    return Math.max(1, Math.round(base * metaMods().greed * (S.pactMul || 1)));
  }

  function endRun(win) {
    S.mode = win ? 'win' : 'over';
    musicStop();
    if (win) { sfx.win(); } else { sfx.over(); }
    if (win && S.runMode === 'story' && !endlessUnlocked) {
      endlessUnlocked = true;
      try { localStorage.setItem('azeroth.endless', '1'); } catch (e) {}
      refreshEndlessButton();
    }
    joystick.active = false;
    joystick.id = null;
    var survived = Math.min(S.t, RUN_TIME);
    var gain = runReward(S.kills, survived, win, S.stage);
    meta.shards += gain;
    S.lastGain = gain;
    if ($ovShardsNote) {
      var parts = [];
      var fromKills = Math.round(S.kills / 6 * metaMods().greed);
      var fromTime = Math.round(survived / 5 * metaMods().greed);
      var fromDepth = Math.round((S.stage || 0) * 25 * metaMods().greed);
      if (fromKills) { parts.push(fromKills + ' da uccisioni'); }
      if (fromTime) { parts.push(fromTime + ' da tempo'); }
      if (fromDepth) { parts.push(fromDepth + ' da profondita'); }
      if (win) { parts.push('80 per la vittoria'); }
      if ((S.pactMul || 1) > 1) { parts.push('patto x' + S.pactMul.toFixed(2)); }
      $ovShardsNote.textContent = parts.join(' \u00b7 ');
    }
    if (S.runMode === 'daily') { saveDailyBest(survived); noteDaily(survived); }
    if (S.runMode === 'boss') { noteRush(!!win, survived); }
    saveMeta();
    var fresh = survived > best;
    if (fresh) {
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
    if ($ovWorld) {
      var wIdx = clamp(S.stage || 0, 0, STAGES.length - 1);
      $ovWorld.textContent = STAGES[wIdx].name;
    }
    if ($ovCause) { $ovCause.textContent = win ? 'nessuno' : (S.killer || 'le orde'); }
    if ($ovChamps) { $ovChamps.textContent = String(S.champsBeaten || 0); }
    if ($ovRelics) {
      $ovRelics.innerHTML = '';
      if (!P.relics.length) {
        var none = document.createElement('em');
        none.textContent = 'nessuna reliquia';
        none.style.color = '#7b86a0';
        $ovRelics.appendChild(none);
      } else {
        for (var rl = 0; rl < P.relics.length; rl++) {
          var rdef = relicDef(P.relics[rl]);
          var ic = iconEl(P.relics[rl]);
          if (ic) {
            ic.className = 'ov-relic';
            ic.title = rdef ? rdef.name : '';
            $ovRelics.appendChild(ic);
          }
        }
      }
    }
    if ($ovRecord) {
      $ovRecord.textContent = fresh ? 'NUOVO RECORD' : '';
      $ovRecord.className = fresh ? 'ov-record on' : 'ov-record';
    }
    showEl($over);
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

  function addDamageNumber(x, y, val, crit) {
    if (S.lowFxDeep) { return; }
    if (enemies.length > 140 && !crit) { return; }
    dmgNumbers.push({ x: x + rand(-5, 5), y: y - 6, val: val, life: crit ? 0.95 : 0.7, vy: crit ? -62 : -48, crit: !!crit });
    var numCap = enemies.length > 120 ? 26 : 60;
    if (dmgNumbers.length > numCap) { dmgNumbers.shift(); }
  }

  function drawTelegraphs() {
    if (!telegraphs.length) { return; }
    for (var i = 0; i < telegraphs.length; i++) {
      var tg = telegraphs[i];
      var t = clamp(1 - tg.life / tg.max, 0, 1);
      var x = tg.x - cam.x, y = tg.y - cam.y;
      var col = tg.col || '#ff7a4d';
      if (tg.kind === 'line') {
        var a = tg.a || 0;
        g2.save();
        g2.translate(x, y);
        g2.rotate(a);
        g2.globalAlpha = 0.12 + 0.26 * t;
        g2.fillStyle = col;
        g2.fillRect(0, -9, tg.r, 18);
        g2.globalAlpha = 0.7;
        g2.strokeStyle = col;
        g2.lineWidth = 2;
        g2.strokeRect(0, -9, Math.max(8, tg.r * t), 18);
        g2.restore();
        g2.globalAlpha = 1;
      } else {
        g2.globalAlpha = 0.10 + 0.20 * t;
        g2.fillStyle = col;
        g2.beginPath();
        g2.arc(x, y, tg.r, 0, TAU);
        g2.fill();
        g2.globalAlpha = 0.8;
        g2.strokeStyle = col;
        g2.lineWidth = 2;
        g2.beginPath();
        g2.arc(x, y, tg.r, 0, TAU);
        g2.stroke();
        g2.globalAlpha = 0.5;
        g2.lineWidth = 1;
        g2.beginPath();
        g2.arc(x, y, Math.max(4, tg.r * (0.2 + 0.8 * t)), 0, TAU);
        g2.stroke();
        g2.globalAlpha = 0.9;
        g2.fillStyle = col;
        for (var k = 0; k < 4; k++) {
          var ka = (k / 4) * TAU + t * 4;
          g2.fillRect(x + Math.cos(ka) * tg.r * 0.82, y + Math.sin(ka) * tg.r * 0.82, 2, 2);
        }
        g2.globalAlpha = 1;
      }
    }
  }

  function drawShotTrail(x, y, vx, vy, col, r) {
    var sp = Math.sqrt(vx * vx + vy * vy) || 1;
    var ux = vx / sp, uy = vy / sp;
    for (var i = 1; i <= 3; i++) {
      g2.globalAlpha = 0.30 / i;
      g2.fillStyle = col;
      g2.fillRect(x - ux * i * r * 1.5 - r * 0.35, y - uy * i * r * 1.5 - r * 0.35,
        r * 0.7, r * 0.7);
    }
    g2.globalAlpha = 1;
  }

  function addDeathFx(e) {
    deaths.push({ x: e.x, y: e.y, r: e.r, art: e.art, col: e.col, life: e.boss ? 0.6 : 0.34, max: e.boss ? 0.6 : 0.34 });
    addParticle(e.x, e.y, e.dark || '#1a1226', e.boss ? 190 : 110, e.boss ? 14 : 5);
    var dEl = elementOf(e.col, 'shadow');
    var dfx = ELEMENT_FX[dEl] || ELEMENT_FX.physical;
    var motes = e.boss ? 18 : 6;
    if (S.lowFx) { motes = Math.ceil(motes / 2); }
    for (var i = 0; i < motes; i++) {
      parts.push({
        x: e.x + rand(-e.r, e.r) * 0.7, y: e.y + rand(-e.r, e.r) * 0.5,
        vx: rand(-24, 24), vy: rand(-115, -48), life: rand(0.35, 0.85),
        max: 0.85, col: i % 2 ? dfx.b : (e.dark || '#2a2038'),
        size: e.boss ? 3.4 : 2.4, w: 1.8, h: e.boss ? 4.2 : 2.8, gvy: -70, drag: 0.96
      });
    }
    rings.push({ x: e.x, y: e.y, r: 3, grow: e.boss ? 300 : 170,
      maxR: e.boss ? 90 : 16 + e.r, dmg: 0, hit: [], col: dfx.ring, thin: true });
    if (e.boss || e.elite) {
      rings.push({ x: e.x, y: e.y, r: 6, grow: 200, maxR: e.boss ? 130 : 40,
        dmg: 0, hit: [], col: e.dark || '#2a2038', thin: true });
    }
    if (parts.length > 420) { parts.splice(0, parts.length - 420); }
    if (deaths.length > 40) { deaths.shift(); }
  }

  function updateDeaths(dt) {
    for (var i = deaths.length - 1; i >= 0; i--) {
      deaths[i].life -= dt;
      if (deaths[i].life <= 0) { deaths.splice(i, 1); }
    }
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

  function damageEnemy(e, dmg, sx, sy, element) {
    if (e.dead) { return; }
    var crit = false;
    if (S.revengeReady) {
      S.revengeReady = false;
      crit = true;
      S.crits = (S.crits || 0) + 1;
    } else if (P.crit > 0 && Math.random() < P.crit) {
      crit = true;
      S.crits = (S.crits || 0) + 1;
      dmg *= P.critMul;
      S.hitstop = Math.max(S.hitstop, 0.03);
      if (!S.shakeOff) { S.shake = Math.max(S.shake, 3.5); }
    }
    var tl = meta.talents || {};
    if ((tl.hunter || 0) > 0 && (e.boss || e.elite)) {
      dmg *= 1 + 0.10 * tl.hunter;
    }
    if ((tl.execute || 0) > 0 && e.maxHp > 0 && e.hp / e.maxHp < 0.25) {
      dmg *= 1 + 0.25 * tl.execute;
    }
    if (e.type === 'champion') {
      var cap = Math.max(1, e.maxHp * 0.03);
      if (dmg > cap) { dmg = cap; }
    }
    if (hasRelic('r_ago') && !e.ago) { e.ago = true; dmg *= 1.8; }
    if (P.rage > 0 && hasRelic('r_lama')) { dmg *= 1 + Math.min(0.6, P.rage * 0.01); }
    e.hp -= dmg;
    if (hasRelic('r_calice') && !e.boss) {
      e.dot = e.dot || { t: 0, tick: 0.4, dmg: 1 };
      e.dot.t = 3.2;
      e.dot.dmg = Math.max(1, Math.round(dmg * 0.10));
    }
    if (crit && hasRelic('r_occhio') && !e.boss && !S.relicBoom) {
      S.relicBoom = true;
      hitRadius(e.x, e.y, 54, Math.max(4, dmg * 0.45), '#ff8a3c');
      S.relicBoom = false;
      rings.push({ x: e.x, y: e.y, r: 6, grow: 420, maxR: 58, dmg: 0, hit: [], col: '#ff8a3c' });
      burstParts(e.x, e.y, 'fire', 1);
    }
    e.flash = crit ? 0.16 : 0.09;
    var hitCol = element || e.col || '#ffd76b';
    var hitEl = elementOf(hitCol, elementOf(e.col, 'physical'));
    var fx = ELEMENT_FX[hitEl] || ELEMENT_FX.physical;
    burstParts(e.x, e.y, hitEl, crit ? 2 : 1);
    if (crit) { burstParts(e.x, e.y, 'holy', 1); }
    sparks.push({ x: e.x, y: e.y, r: e.r, life: crit ? 0.18 : 0.1, max: crit ? 0.18 : 0.1,
      col: fx.ring, crit: !!crit });
    if (sparks.length > 40) { sparks.shift(); }
    var flareN = crit ? 4 : 2;
    for (var hf = 0; hf < flareN; hf++) {
      var fa = (hf / flareN) * TAU + rand(-0.2, 0.2);
      var fs = crit ? 230 : 150;
      parts.push({
        x: e.x, y: e.y, vx: Math.cos(fa) * fs, vy: Math.sin(fa) * fs,
        life: crit ? 0.26 : 0.16, max: crit ? 0.26 : 0.16,
        col: hf % 2 ? fx.a : '#ffffff', size: crit ? 2.2 : 1.6,
        w: 1.4, h: crit ? 4.6 : 3.2, drag: 0.86
      });
    }
    if (crit) {
      rings.push({ x: e.x, y: e.y, r: 4, grow: 210, maxR: 22 + e.r, dmg: 0, hit: [], col: '#ffe066', thin: true });
      rings.push({ x: e.x, y: e.y, r: 2, grow: 320, maxR: 14 + e.r, dmg: 0, hit: [], col: fx.ring, thin: true });
      if (!S.shakeOff) { S.shake = Math.max(S.shake, 2.5); }
    } else if (e.boss || e.elite) {
      rings.push({ x: e.x, y: e.y, r: 3, grow: 260, maxR: 12 + e.r, dmg: 0, hit: [], col: fx.ring, thin: true });
    }
    var rdx = e.x - (sx === undefined ? e.x : sx);
    var rdy = e.y - (sy === undefined ? e.y : sy);
    var rdl = Math.sqrt(rdx * rdx + rdy * rdy) || 1;
    e.rx = (rdx / rdl) * (crit ? 3.4 : 2.2);
    e.ry = (rdy / rdl) * (crit ? 3.4 : 2.2);
    if (sx !== undefined && !e.boss) {
      var kx = e.x - sx, ky = e.y - sy;
      var kd = Math.sqrt(kx * kx + ky * ky) || 1;
      var push = e.r > 18 ? 1.6 : 3.4;
      e.x += (kx / kd) * push;
      e.y += (ky / kd) * push;
    }
    addDamageNumber(e.x, e.y - e.r, Math.round(dmg), crit);
    if (e.hp <= 0) { killEnemy(e); }
  }

  var GEM_CAP = 320;
  function pushGem(o) {
    if (gems.length < GEM_CAP || o.chest || o.heal) { gems.push(o); return; }
    var best = null, bd = 1e9;
    for (var i = 0; i < gems.length; i++) {
      var g = gems[i];
      if (g.chest || g.heal) { continue; }
      var d = (g.x - o.x) * (g.x - o.x) + (g.y - o.y) * (g.y - o.y);
      if (d < bd) { bd = d; best = g; }
    }
    if (best) { best.val += o.val; return; }
    gems.push(o);
  }

  function killEnemy(e) {
    if (e.dead) { return; }
    e.dead = true;
    S.kills++;
    var leech = (meta.talents && meta.talents.leech) || 0;
    if (leech > 0 && P.hp > 0) {
      P.hp = Math.min(P.maxHp, P.hp + leech);
      if (P.hp > P.maxHp) { P.hp = P.maxHp; }
    }
    S.deadFlag = true;
    addDeathFx(e);
    addParticle(e.x, e.y, e.col, e.boss ? 300 : 150, e.boss ? 40 : 8);
    pushGem({ x: e.x, y: e.y, val: e.xp, vx: rand(-40, 40), vy: rand(-40, 40), t: 0 });
    if (e.elite) {
      gems.push({ x: e.x, y: e.y, val: 0, chest: true, vx: 0, vy: 0, t: 0 });
      if (Math.random() < 0.34) { spawnRelicDrop(e.x + rand(-10, 10), e.y + rand(-10, 10)); }
      if (hasRelic('r_zanna') && !e.boss) {
        P.maxHp += 15;
        P.hp = Math.min(P.maxHp, P.hp + 15);
        popText(e.x, e.y - 20, '+15 VITA', '#e04a3a');
        rings.push({ x: e.x, y: e.y, r: 6, grow: 220, maxR: 56, dmg: 0, hit: [],
          col: '#e04a3a', thin: true });
      }
    }
    if (hasRelic('r_lama')) { P.rage = Math.min(60, (P.rage || 0) + 1); }
    if (hasRelic('r_moneta')) {
      S.coinKills = (S.coinKills || 0) + 1;
      if (S.coinKills % 25 === 0) {
        meta.shards += 8;
        saveMeta();
        popText(e.x, e.y - 16, '+8 FRAMMENTI', '#ffd76b');
      }
    }
    if (hasRelic('r_teschio') && Math.random() < 0.22) {
      for (var ti = 0; ti < enemies.length; ti++) {
        var near = enemies[ti];
        if (near.dead || near === e) { continue; }
        if (len2(near.x - e.x, near.y - e.y) < 110 * 110) { slowEnemy(near, 2.4, 0.45); }
      }
      rings.push({ x: e.x, y: e.y, r: 8, grow: 340, maxR: 110, dmg: 0, hit: [],
        col: '#8fe4ff' });
      burstParts(e.x, e.y, 'frost', 1);
    }
    if (hasRelic('r_pozzo') && Math.random() < 0.12) {
      vortexes.push({ x: e.x, y: e.y, r: 96, t: 2.6 });
      rings.push({ x: e.x, y: e.y, r: 90, grow: -180, maxR: 10, dmg: 0, hit: [],
        col: '#c070e8', thin: true });
      burstParts(e.x, e.y, 'shadow', 1);
    }
    if (!e.boss && e.r >= 18 && Math.random() < 0.16) {
      gems.push({ x: e.x, y: e.y, val: 0, chest: true, vx: 0, vy: 0, t: 0 });
    }
    if (!e.boss && Math.random() < 0.012) {
      gems.push({ x: e.x + rand(-8, 8), y: e.y + rand(-8, 8), val: 0, heal: 12, vx: rand(-30, 30), vy: rand(-30, 30), t: 0 });
    }
    if (e.boss && e.champion) {
      S.champsBeaten = (S.champsBeaten || 0) + 1;
      MUSIC.boss = false;
      gems.push({ x: e.x, y: e.y, val: 0, chest: true, pick: true, vx: 0, vy: 0, t: 0 });
      var rec = meta.bestiary[e.champion] || { seen: 1, wins: 0 };
      rec.wins = (rec.wins || 0) + 1;
      meta.bestiary[e.champion] = rec;
      var lore = BOSS_LORE[e.champion] || {};
      var reward = lore.shards || 100;
      meta.shards += reward;
      if (!meta.boons) { meta.boons = {}; }
      var fresh = !meta.boons[e.champion];
      if (fresh) { meta.boons[e.champion] = 1; }
      saveMeta();
      S.bossIntro = null;
      S.bossKill = { id: e.champion, name: e.name, title: e.title, art: e.art, col: e.col,
        t: 3.1, max: 3.1, shards: reward, fresh: fresh, boon: lore.reward || '', wins: rec.wins };
      sfx.trophy();
      duckMusic(0.62, 0.9);
      roomFx = null;
      if (S.runMode === 'story') {
        S.championAlive = false;
        openWorldPortal(e.x, e.y);
      } else if (S.runMode === 'boss') {
        S.championAlive = false;
        S.nextBossAt = S.t + 3.2;
        S.announce = { text: 'CAMPIONE ABBATTUTO',
          sub: (S.bossQueue.length ? S.bossQueue.length + ' RIMASTI' : 'ULTIMO IN PIEDI'),
          col: '#ffd76b', t: 2.6, max: 2.6 };
      }
    }
    if (e.boss) {
      S.hitstop = 0.11;
      S.shake = 20;
      for (var i = 0; i < 12; i++) {
        pushGem({ x: e.x + rand(-40, 40), y: e.y + rand(-40, 40), val: 12, vx: rand(-80, 80), vy: rand(-80, 80), t: 0 });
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

  function weaponElement(id) {
    return WEAPONS[id] ? WEAPONS[id].col : null;
  }

  function hitRadius(x, y, r, dmg, element) {
    var r2 = r * r;
    for (var i = 0; i < enemies.length; i++) {
      var e = enemies[i];
      if (e.dead) { continue; }
      if (len2(e.x - x, e.y - y) <= r2 + e.r * e.r) { damageEnemy(e, dmg, x, y, element); }
    }
  }

  function hurtPlayer(dmg, src) {
    if (P.invuln > 0 || S.mode !== 'play') { return; }
    if (hasRelic('r_piuma') && Math.random() < 0.14) {
      P.invuln = 0.22;
      popText(P.x, P.y - 26, 'SCHIVATO', '#dff0ff');
      addParticle(P.x, P.y, '#dff0ff', 80, 6);
      return;
    }
    if (hasRelic('r_specchio') && (S.mirrorCd || 0) <= 0) {
      S.mirrorCd = 9;
      if (src && !src.dead) {
        damageEnemy(src, Math.max(6, dmg * 2), P.x, P.y, 'arcane');
        burstParts(src.x, src.y, 'arcane', 2);
      }
      popText(P.x, P.y - 26, 'RIFLESSO', '#cfe4ff');
      rings.push({ x: P.x, y: P.y, r: 6, grow: 260, maxR: 74, dmg: 0, hit: [],
        col: '#cfe4ff', thin: true });
      return;
    }
    if (hasRelic('r_scheggia') && src && !src.dead) { slowEnemy(src, 2, 0.55); }
    if (hasRelic('r_catene')) {
      for (var ci = 0; ci < enemies.length; ci++) {
        var ce = enemies[ci];
        if (ce.dead || ce.boss) { continue; }
        var cdx = ce.x - P.x, cdy = ce.y - P.y;
        var cd = Math.sqrt(cdx * cdx + cdy * cdy) || 1;
        if (cd < 110) {
          ce.x += (cdx / cd) * 46;
          ce.y += (cdy / cd) * 46;
          slowEnemy(ce, 1.2, 0.6);
        }
      }
      rings.push({ x: P.x, y: P.y, r: 10, grow: 360, maxR: 112, dmg: 0, hit: [],
        col: '#c8d4e4', thin: true });
    }
    if (hasRelic('r_lama')) { P.rage = 0; }
    var thorns = (meta.talents && meta.talents.thorns) || 0;
    if (thorns > 0 && src && !src.dead) {
      damageEnemy(src, 8 * thorns, P.x, P.y, 'physical');
    }
    var d = Math.max(1, Math.round(dmg * enemyDamageMul() * (1 - P.armor)));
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
    P.hp -= d;
    P.invuln = 0.6;
    S.shake = 7;
    S.hitstop = 0.055;
    S.flash = 0.34;
    S.flashCol = '#ff2b4d';
    addParticle(P.x, P.y, '#ff6b6b', 130, 8);
    sfx.hurt();
    if (P.hp <= 0) {
      P.hp = 0;
      S.killer = (src && src.type && ENEMIES[src.type]) ? ENEMIES[src.type].name
        : (src && src.name ? src.name : 'le orde');
      endRun(false);
    }
  }

  function xpForLevel(lvl) {
    var l = Math.min(Math.max(1, lvl), MAX_LEVEL);
    return Math.round(14 + 3.6 * l + 0.34 * l * l);
  }

  function ascendCost() {
    return Math.round(xpForLevel(MAX_LEVEL) * 2 * (1 + 0.5 * (P.ascend || 0)));
  }

  function stageXpMul() {
    return 1 + 0.32 * (S.stage || 0);
  }

  function addXp(v) {
    var gained = v * P.xpMul * stageXpMul();
    S.xpEarned = (S.xpEarned || 0) + gained;
    P.xp += gained;
    var guard = 0;
    while (P.xp >= P.xpNext && guard++ < 40) {
      P.xp -= P.xpNext;
      if (P.lvl < MAX_LEVEL) {
        P.lvl++;
        P.xpNext = xpForLevel(P.lvl);
        S.pendingLevels++;
        rings.push({ x: P.x, y: P.y, r: 8, grow: 300, maxR: 120, dmg: 0, hit: [], col: '#ffe066' });
        rings.push({ x: P.x, y: P.y, r: 4, grow: 210, maxR: 80, dmg: 0, hit: [], col: '#ffffff', thin: true });
        for (var lv = 0; lv < 10; lv++) {
          var la = (lv / 10) * TAU;
          parts.push({ x: P.x, y: P.y, vx: Math.cos(la) * 200, vy: Math.sin(la) * 200,
            life: 0.34, max: 0.34, col: lv % 2 ? '#ffe066' : '#ffffff',
            size: 2, w: 1.6, h: 5, drag: 0.88 });
        }
        S.levelSurge = 0.5;
        duckMusic(0.5, 0.45);
        if (P.lvl % 5 === 0) { S.extraPicks = (S.extraPicks || 0) + 1; }
      } else {
        P.xpNext = ascendCost();
        S.pendingLevels++;
      }
    }
    if (P.lvl >= MAX_LEVEL) { P.xpNext = ascendCost(); }
    if (S.pendingLevels > 0 && S.mode === 'play') { openLevelUp(); }
  }

  function championLayerOn() { MUSIC.boss = true; }

  function spawnChampion(id, x, y) {
    var def = BOSS_ROSTER[id];
    if (!def) { return null; }
    MUSIC.boss = true;
    MUSIC.champion = id;
    var hpMul = (1 + S.bossIdx * 1.2) * (1 + P.lvl * 0.05) * 2.0 *
      (pactOn('pcampione') ? 1.35 : 1);
    var e = {
      type: 'champion', champion: id, def: def, art: def.art,
      x: x, y: y, r: def.r, artMul: 1.6, hp: def.hp * hpMul, maxHp: def.hp * hpMul,
      spd: def.spd, dmg: def.dmg, xp: def.xp, col: def.col, dark: '#1a1226',
      boss: true, ranged: false, flash: 0, dead: false, wob: rand(0, TAU),
      phase: 1, name: def.name, title: def.title, cd: [], tele: 0.9
    };
    for (var i = 0; i < def.attacks.length; i++) {
      e.cd.push(1.2 + i * 0.9);
    }
    enemies.push(e);
    S.bossIdx++;
    S.bossIntro = { name: def.name, title: def.title, t: 3.6, max: 3.6, art: def.art,
      kind: 'enter', phase: 1, col: def.col, grace: 1.6 };
    S.shake = 16;
    S.flash = 0.5;
    S.flashCol = def.col || '#ff7a4d';
    for (var bi = 0; bi < 3; bi++) {
      pulses.push({ x: x, y: y, r: 12 + bi * 16, life: 0.7 + bi * 0.2, max: 0.7 + bi * 0.2,
        col: def.col || '#ffd76b' });
    }
    burstParts(x, y, elementOf(def.col, 'shadow'), 2);
    burstParts(x, y, 'holy', 1);
    sfx.boss();
    if (!meta.bestiary[id]) { meta.bestiary[id] = { seen: 1, wins: 0 }; } else { meta.bestiary[id].seen = (meta.bestiary[id].seen || 0) + 1; }
    saveMeta();
    return e;
  }

  function bossTelegraph(kind, x, y, r, delay, dmg, extra) {
    telegraphs.push({
      kind: kind, x: x, y: y, r: r, life: delay, max: delay, dmg: dmg,
      col: (extra && extra.col) || '#ff7a4d', root: (extra && extra.root) || 0,
      slow: (extra && extra.slow) || 0
    });
  }

  function resolveTelegraph(tg) {
    if (tg.kind === 'circle') {
      var d = Math.sqrt(len2(P.x - tg.x, P.y - tg.y));
      if (d < tg.r) { hurtPlayer(tg.dmg); }
      addParticle(tg.x, tg.y, tg.col, 180, 10);
      if (tg.root > 0 && d < tg.r) { P.rootT = Math.max(P.rootT || 0, tg.root); }
      if (tg.slow > 0 && d < tg.r * 1.6) { P.slowT = Math.max(P.slowT || 0, tg.slow); }
    } else if (tg.kind === 'line') {
      var t = tg.a;
      var along = (P.x - tg.x) * Math.cos(t) + (P.y - tg.y) * Math.sin(t);
      var side = Math.abs(-(P.x - tg.x) * Math.sin(t) + (P.y - tg.y) * Math.cos(t));
      if (along > 0 && along < tg.r && side < 18) { hurtPlayer(tg.dmg); }
      addParticle(tg.x + Math.cos(t) * 60, tg.y + Math.sin(t) * 60, tg.col, 200, 8);
    }
  }

  function fireBossAttack(e, atk) {
    e.atk = CHAMP_ATK.hold;
    var dx = P.x - e.x, dy = P.y - e.y;
    var d = Math.sqrt(dx * dx + dy * dy) || 1;
    var ang = Math.atan2(dy, dx);
    var i, a;
    if (atk.kind === 'fan') {
      for (i = 0; i < atk.count; i++) {
        a = (i / atk.count) * TAU + S.t * 0.4;
        eproj.push({ x: e.x, y: e.y, vx: Math.cos(a) * atk.spd, vy: Math.sin(a) * atk.spd,
          r: 7, dmg: atk.dmg, life: 3.4, col: atk.col });
      }
    } else if (atk.kind === 'aimed' || atk.kind === 'hammer') {
      for (i = 0; i < atk.count; i++) {
        a = ang + (i - (atk.count - 1) / 2) * 0.18;
        eproj.push({ x: e.x, y: e.y, vx: Math.cos(a) * atk.spd, vy: Math.sin(a) * atk.spd,
          r: 7, dmg: atk.dmg, life: 3.6, col: atk.col });
      }
    } else if (atk.kind === 'zone' || atk.kind === 'conse') {
      zones.push({ x: atk.follow ? e.x : P.x, y: atk.follow ? e.y : P.y, r: atk.r,
        life: atk.life || 4, maxLife: atk.life || 4, tick: 0, dmg: atk.dmg * 0.5,
        col: atk.col, enemyZone: true, follow: e });
    } else if (atk.kind === 'trap') {
      bossTelegraph('circle', P.x, P.y, atk.r, 1.1, atk.dmg, { col: atk.col, root: atk.root });
    } else if (atk.kind === 'meteor') {
      for (i = 0; i < atk.n; i++) {
        a = rand(0, TAU);
        var rr = rand(60, 190);
        bossTelegraph('circle', P.x + Math.cos(a) * rr, P.y + Math.sin(a) * rr, atk.r,
          0.8 + i * 0.12, atk.dmg, { col: atk.col });
      }
    } else if (atk.kind === 'beam') {
      bossTelegraph('line', e.x, e.y, 620, 0.9, atk.dmg, { col: atk.col });
      telegraphs[telegraphs.length - 1].a = ang;
    } else if (atk.kind === 'quake') {
      bossTelegraph('circle', e.x, e.y, atk.r, 1.0, atk.dmg, { col: atk.col });
    } else if (atk.kind === 'whirl') {
      zones.push({ x: e.x, y: e.y, r: atk.r, life: 1.6, maxLife: 1.6, tick: 0,
        dmg: atk.dmg * 0.6, col: atk.col, enemyZone: true, follow: e });
    } else if (atk.kind === 'shockwave') {
      for (i = 0; i < atk.n; i++) {
        a = ang + rand(-0.7, 0.7);
        eproj.push({ x: e.x, y: e.y, vx: Math.cos(a) * 240, vy: Math.sin(a) * 240,
          r: 10, dmg: atk.dmg, life: 2.6, col: atk.col });
      }
    } else if (atk.kind === 'summon') {
      for (i = 0; i < atk.n; i++) {
        a = rand(0, TAU);
        spawnEnemyAt(e.x + Math.cos(a) * 60, e.y + Math.sin(a) * 60, atk.type, 1 + S.bossIdx * 0.2);
      }
    } else if (atk.kind === 'clone') {
      for (i = 0; i < atk.n; i++) {
        var c = spawnEnemyAt(e.x + rand(-50, 50), e.y + rand(-50, 50), 'kirintor', 2);
        if (c) { c.r *= 1.3; c.spd *= 1.1; }
      }
    } else if (atk.kind === 'heal') {
      e.hp = Math.min(e.maxHp, e.hp + e.maxHp * atk.pct);
      addParticle(e.x, e.y, '#7ceb3a', 120, 12);
    } else if (atk.kind === 'charge') {
      e.chargeT = 0.55;
      e.chargeVx = (dx / d) * atk.spd;
      e.chargeVy = (dy / d) * atk.spd;
      e.chargeDmg = atk.dmg;
    } else if (atk.kind === 'slow') {
      P.slowT = Math.max(P.slowT || 0, atk.dur);
      addParticle(P.x, P.y, '#ffd76b', 140, 10);
    }
  }

  function updateChampion(e, dt, dx, dy, d) {
    if (e.tele > 0) { e.tele -= dt; }
    var ratio = e.hp / e.maxHp;
    var newPhase = 1;
    var def = e.def;
    if (def.phases === 3) { newPhase = ratio < 0.33 ? 3 : (ratio < 0.66 ? 2 : 1); }
    else { newPhase = ratio < 0.5 ? 2 : 1; }
    if (newPhase !== e.phase) {
      e.phase = newPhase;
      var pNames = BOSS_PHASE[e.champion] || [];
      var pTitle = pNames[newPhase] || ('FASE ' + newPhase);
      S.bossIntro = { name: def.name, title: pTitle, t: 2.4, max: 2.4, art: def.art,
        kind: 'phase', phase: newPhase, col: def.col, grace: 0.7 };
      S.shake = 14;
      S.flash = 0.3;
      S.flashCol = def.col;
      S.hitstop = 0.08;
      telegraphs.length = 0;
      e.tele = 0.9;
      rings.push({ x: e.x, y: e.y, r: 8, grow: 250, maxR: 160, dmg: 0, hit: [], col: def.col });
      rings.push({ x: e.x, y: e.y, r: 4, grow: 170, maxR: 120, dmg: 0, hit: [], col: '#ffe066', thin: true });
      if (newPhase === 2) { roomEffect(e.champion); }
      addParticle(e.x, e.y, def.col, 260, 26);
      addParticle(e.x, e.y, '#ffe066', 180, 12);
      for (var k = 0; k < 12; k++) {
        var a2 = rand(0, TAU);
        eproj.push({ x: e.x, y: e.y, vx: Math.cos(a2) * 170, vy: Math.sin(a2) * 170,
          r: 8, dmg: e.dmg, life: 2.2, col: def.col });
      }
      sfx.phase();
    }

    if (S.bossIntro && S.bossIntro.grace > 0 && S.bossIntro.kind === 'enter') {
      S.bossIntro.grace -= dt;
      e.tele = Math.max(e.tele, 0.5);
      return;
    }

    if (e.chargeT > 0) {
      e.chargeT -= dt;
      e.x += e.chargeVx * dt;
      e.y += e.chargeVy * dt;
      if (d < e.r + 22) { e.atk = ENEMY_ATK.hold; hurtPlayer(e.chargeDmg, e); e.chargeT = 0; }
      return;
    }

    var wantDist = e.ranged ? 240 : e.r + 40;
    if (d > wantDist + 30) { e.x += (dx / d) * e.spd * dt; e.y += (dy / d) * e.spd * dt; }
    else if (d < wantDist - 40) { e.x -= (dx / d) * e.spd * 0.6 * dt; e.y -= (dy / d) * e.spd * 0.6 * dt; }

    var list = def.attacks.slice();
    if (e.phase === 2 && def.phase2) { list = list.concat(def.phase2); }
    if (e.phase === 3 && def.phase3) { list = list.concat(def.phase3); }
    for (var i = 0; i < list.length; i++) {
      e.cd[i] = (e.cd[i] || 0) - dt;
      if (e.cd[i] <= 0 && e.tele <= 0) {
        var atk = list[i];
        e.cd[i] = atk.cd * (0.75 + Math.random() * 0.4) * (e.phase >= 2 ? 0.8 : 1);
        e.tele = 0.5;
        fireBossAttack(e, atk);
      }
    }
  }

  function spawnEnemyAt(x, y, typeKey, hpMul) {
    var tdef = ENEMIES[typeKey];
    if (!tdef.boss && enemies.length >= 280) { return null; }
    var e = {
      type: typeKey,
      x: x, y: y, r: tdef.r,
      hp: tdef.hp * hpMul * (pactOn('pferro') ? 1.35 : 1),
      maxHp: tdef.hp * hpMul * (pactOn('pferro') ? 1.35 : 1),
      spd: tdef.spd * (pactOn('pfretta') ? 1.15 : 1), dmg: Math.round(tdef.dmg * MOB_DMG), xp: tdef.xp,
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
      e.hp *= 4.2;
      e.maxHp = e.hp;
      e.dmg *= 1.4;
      e.xp *= 4;
      e.r *= 1.22;
      e.artMul = 1.28;
    }
    enemies.push(e);
    return e;
  }

  function spawnPoint() {
    var a = Math.random() * TAU;
    var d = Math.max(W, H) * 0.62 + rand(30, 90);
    var x = P.x + Math.cos(a) * d;
    var y = P.y + Math.sin(a) * d;
    if (!arena) { return { x: x, y: y }; }
    var inside = x > arena.x0 + 40 && x < arena.x1 - 40 && y > arena.y0 + 40 && y < arena.y1 - 40;
    if (!inside) {
      var pad = 70;
      x = arena.x0 + pad + Math.random() * (arena.w - pad * 2);
      y = Math.random() < 0.5
        ? arena.y0 + pad + Math.random() * 90
        : arena.y1 - pad - Math.random() * 90;
      var dx2 = x - P.x, dy2 = y - P.y;
      if (dx2 * dx2 + dy2 * dy2 < 260 * 260) {
        y = P.y < 0 ? arena.y1 - pad : arena.y0 + pad;
      }
    }
    return { x: x, y: y };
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
    if (duel) { return; }
    S.spawnCd -= dt;
    if (S.spawnCd <= 0) {
      var count = 1 + Math.floor(S.t / (S.runMode === 'boss' ? 44 : 28));
      if (pactOn('pfolla')) { count = Math.max(count + 1, Math.round(count * 1.4)); }
      var hpMul = (1 + (S.t / 60) * 0.5) * (1 + S.t / 260);
      for (var i = 0; i < count && enemies.length < 260; i++) {
        var p = spawnPoint();
        var kind = pickEnemyType();
        if (ENEMIES[kind].ranged) {
          var casters = 0;
          for (var c = 0; c < enemies.length; c++) {
            var et = ENEMIES[enemies[c].type];
            if (et && et.ranged && !enemies[c].dead) { casters++; }
          }
          if (casters >= 3) { kind = 'footman'; }
        }
        spawnEnemyAt(p.x, p.y, kind, hpMul);
      }
      S.spawnCd = Math.max(0.08, 0.45 - S.t * 0.0022) * rand(0.75, 1.25) * (siege ? 0.55 : 1) *
        (S.runMode === 'boss' ? 1.9 : 1);
    }
    if (S.runMode === 'boss') {
      if (!S.championAlive && S.t >= S.nextBossAt) {
        var qb = S.bossQueue || [];
        var idb = qb.shift();
        if (!idb) { endRun(true); return; }
        S.champion = idb;
        S.championAlive = true;
        var spb = spawnPoint();
        spawnChampion(idb, spb.x, spb.y);
        S.zoomT = 1.85;
        S.bossRushLeft = qb.length;
      }
    } else if (S.runMode === 'story') {
      if (!S.championAlive && S.t >= S.nextBossAt && (!portal || portal.state === 'dormant')) {
        var q0 = S.bossQueue || [];
        var id0 = q0.shift();
        if (!id0) { id0 = BOSS_ORDER[Math.floor(Math.random() * BOSS_ORDER.length)]; }
        S.champion = id0;
        S.championAlive = true;
        var sp0 = spawnPoint();
        spawnChampion(id0, sp0.x, sp0.y);
        S.zoomT = 1.85;
      }
    } else if (S.t >= S.nextBossAt) {
      var bp = spawnPoint();
      var q = S.bossQueue || [];
      var nextId = q.shift();
      if (!nextId || nextId === S.champion) {
        nextId = BOSS_ORDER[Math.floor(Math.random() * BOSS_ORDER.length)];
      }
      S.champion = nextId;
      spawnChampion(nextId, bp.x, bp.y);
      S.zoomT = 1.85;
      S.nextBossAt += 105;
    }
  }

  function fireWeapon(w) {
    P.swing = Math.max(P.swing || 0, 0.22);
    P.swingDir = P.face || 1;
    var dmg = weaponDmg(w);
    var am = weaponArea(w);
    var lvl = w.lvl;
    var evo = !!w.evo;
    var tgt, ang, i, a, n;

    if (w.id === 'fireball') {
      tgt = nearestEnemy(P.x, P.y, 900);
      ang = tgt ? Math.atan2(tgt.y - P.y, tgt.x - P.x) : (P.face > 0 ? 0 : Math.PI);
      n = lvl >= 5 ? 3 : (lvl >= 3 ? 2 : 1);
      for (i = 0; i < n; i++) {
        a = ang + (i - (n - 1) / 2) * 0.2;
        proj.push({ kind: 'fireball', x: P.x, y: P.y, vx: Math.cos(a) * 430, vy: Math.sin(a) * 430,
          r: 8 * am, dmg: dmg, pierce: 0, life: 1.6, hit: [], aoe: 36 * am, col: '#ff8a3d', evo: evo });
      }
      wpnSfx('fireball');
    } else if (w.id === 'whirlwind') {
      var R = 74 * am;
      hitRadius(P.x, P.y, R, dmg, WEAPONS.whirlwind.col);
      pulses.push({ x: P.x, y: P.y, r: R, life: 0.16, max: 0.16, col: '#9fe8ff', spokes: evo });
      wpnSfx('whirlwind');
    } else if (w.id === 'holynova') {
      rings.push({ x: P.x, y: P.y, r: 12 * am, maxR: 160 * am, grow: 360 * am, dmg: dmg, hit: [], evo: evo });
      wpnSfx('holynova');
    } else if (w.id === 'chain') {
      n = 2 + Math.min(4, Math.floor(lvl * 0.8)) + (P.sigChain || 0);
      var cur = { x: P.x, y: P.y };
      var hit = [];
      var pts = [{ x: P.x, y: P.y }];
      var dd = dmg;
      for (i = 0; i < n; i++) {
        var t2 = nearestEnemy(cur.x, cur.y, 300 * am, hit);
        if (!t2) { break; }
        hit.push(t2);
        pts.push({ x: t2.x, y: t2.y });
        damageEnemy(t2, dd, cur.x, cur.y, WEAPONS.chain.col);
        dd *= 0.85;
        cur = t2;
      }
      if (pts.length > 1) { bolts.push({ pts: pts, life: 0.18, max: 0.18, evo: evo }); wpnSfx('chain'); }
    } else if (w.id === 'shadow') {
      tgt = nearestEnemy(P.x, P.y, 800);
      ang = tgt ? Math.atan2(tgt.y - P.y, tgt.x - P.x) : (P.face > 0 ? 0 : Math.PI);
      n = lvl >= 5 ? 2 : 1;
      for (i = 0; i < n; i++) {
        a = ang + (i - (n - 1) / 2) * 0.24;
        proj.push({ kind: 'shadow', x: P.x, y: P.y, vx: Math.cos(a) * 560, vy: Math.sin(a) * 560,
          r: 9 * am, dmg: dmg, pierce: 2 + Math.floor(lvl / 2) + (P.sigPierce || 0) + (P.tPierce || 0),
          life: 1.3, hit: [],
          col: '#b58bff', evo: evo });
      }
      wpnSfx('shadow');
    } else if (w.id === 'conse') {
      zones.push({ x: P.x, y: P.y, r: 92 * am * (P.sigZone || 1), life: 4, maxLife: 4, tick: 0,
        dmg: dmg * 0.55, rune: evo });
      wpnSfx('conse');
    } else if (w.id === 'glaive') {
      tgt = nearestEnemy(P.x, P.y, 900);
      ang = tgt ? Math.atan2(tgt.y - P.y, tgt.x - P.x) : (P.face > 0 ? 0 : Math.PI);
      n = lvl >= 5 ? 4 : (lvl >= 3 ? 3 : 2);
      for (i = 0; i < n; i++) {
        a = ang + (i - (n - 1) / 2) * 0.9;
        proj.push({ kind: 'glaive', x: P.x, y: P.y, vx: Math.cos(a) * 470, vy: Math.sin(a) * 470,
          r: 12 * am, dmg: dmg, pierce: 99, life: 2.6, hit: [], out: 0.6, spin: Math.random() * TAU,
          col: '#7ceb3a', evo: evo });
      }
      wpnSfx('glaive');
    }
  }

  var HAZARDS = [
    { id: 'rock', name: 'FRANA', col: '#ffb06a', deep: '#7a4a22', warn: 1.25, r: 64,
      el: 'physical', dmg: 2.2, player: 0.06, tip: 'La roccia cade: non stare sotto.' },
    { id: 'meteor', name: 'PIOGGIA FEL', col: '#7ceb3a', deep: '#2f6d12', warn: 1.15, r: 72,
      el: 'fel', dmg: 2.6, player: 0.07, tip: 'Il fuoco Fel brucia anche te.' },
    { id: 'ice', name: 'SCHEGGIA DI GHIACCIO', col: '#bfe4ff', deep: '#2f4c66', warn: 0.95, r: 58,
      el: 'frost', dmg: 1.9, player: 0.05, slow: 1.6, tip: 'Il ghiaccio rallenta chi resta dentro.' },
    { id: 'rift', name: 'FESSURE D_OMBRA', col: '#b58bff', deep: '#3a2a52', warn: 1.35, r: 78,
      el: 'shadow', dmg: 2.4, player: 0.08, root: 0.55, tip: 'La fessura ti blocca sul posto.' },
    { id: 'spore', name: 'SPORE TOSSICHE', col: '#78e6d2', deep: '#1f4a44', warn: 1.1, r: 84,
      el: 'nature', dmg: 1.6, player: 0.04, slow: 2.2, tip: 'Le spore avvelenano e rallentano.' }
  ];

  var ARENAS = [
    { w: 1240, h: 1560, name: 'ACCAMPAMENTO ORCHI', feature: 'totem',
      prop: 'spike', note: 'Il totem rituale potenzia chi ci sta dentro' },
    { w: 1360, h: 1440, name: 'FAGLIA FEL', feature: 'fel',
      prop: 'crystal', note: 'La faglia brucia chi la attraversa' },
    { w: 1200, h: 1680, name: 'PIATTAFORMA DI GHIACCIO', feature: 'ice',
      prop: 'pillar', note: 'Il ghiaccio vivo rallenta i movimenti' },
    { w: 1320, h: 1520, name: 'SALA DEL TEMPIO', feature: 'curse',
      prop: 'brazier', note: 'Il cerchio maledetto potenzia i nemici' },
    { w: 1400, h: 1600, name: 'PALUDE ALLAGATA', feature: 'marsh',
      prop: 'reed', note: 'L acqua bassa cura ma rallenta' },
    { w: 1500, h: 1500, name: 'SALA DEL PANTHEON', feature: 'fel',
      prop: 'brazier', note: 'Il fuoco del Patheon brucia chi lo attraversa' },
    { w: 1420, h: 1580, name: 'RADURA DEL POZZO', feature: 'moon',
      prop: 'reed', note: 'Il Pozzo di Luna cura chi resta dentro il cerchio' },
    { w: 1300, h: 1620, name: 'CORTILE DEI LAMENTI', feature: 'blight',
      prop: 'brazier', note: 'La peste rode tutti quelli che stanno nella pozza' },
    { w: 1560, h: 1500, name: 'ALTURE DEL VENTO', feature: 'gust',
      prop: 'reed', note: 'Il vento ti spinge: cavalcalo o finisci sui bordi' }
  ];

  var arena = null;

  function arenaFor(world) { return ARENAS[clamp(world, 0, ARENAS.length - 1)]; }

  function buildArena(world, seed) {
    var def = arenaFor(world);
    var x0 = -def.w / 2, x1 = def.w / 2;
    var y0 = -def.h / 2, y1 = def.h / 2;
    var props = [];
    var n = 26;
    for (var i = 0; i < n; i++) {
      var hx = hash2(world * 31 + i * 7, seed + i * 13);
      var hy = hash2(seed + i * 29, world * 17 + i * 5);
      var px = x0 + 60 + hx * (def.w - 120);
      var py = y0 + 60 + hy * (def.h - 120);
      if (Math.abs(px) < 150 && Math.abs(py) < 150) { continue; }
      if (Math.abs(px) < 90 && Math.abs(py - (y1 - 220)) < 120) { continue; }
      props.push({ x: px, y: py, s: 0.75 + hx * 0.7, rot: hy * TAU });
    }
    var feature = {
      kind: def.feature,
      x: (hash2(seed + 91, world + 17) - 0.5) * def.w * 0.42,
      y: (hash2(world + 51, seed + 77) - 0.5) * def.h * 0.42,
      r: 92,
      ph: hash2(seed + 5, world + 9) * TAU
    };
    return {
      world: world, def: def, x0: x0, x1: x1, y0: y0, y1: y1,
      w: def.w, h: def.h, props: props, feature: feature, name: def.name
    };
  }

  function useArena(world) {
    arena = buildArena(world, 1013 + world * 7);
    return arena;
  }

  function briefArena() {
    if (!arena) { return null; }
    S.announce = { text: arena.name, sub: arena.def.note.toUpperCase(),
      col: (ZONE_COL[arena.feature.kind] || '#ffd76b'), t: 3.6, max: 3.6 };
    return S.announce;
  }

  function clampCam() {
    if (!arena) { return; }
    var minX = arena.x0 - (W - arena.w) > 0 ? arena.x0 : arena.x0;
    cam.x = clamp(cam.x, arena.x0, arena.x1 - W);
    cam.y = clamp(cam.y, arena.y0, arena.y1 - H);
    if (arena.w < W) { cam.x = arena.x0 + (arena.w - W) / 2; }
    if (arena.h < H) { cam.y = arena.y0 + (arena.h - H) / 2; }
    return minX;
  }

  function clampToArena(px, py, pad) {
    if (!arena) { return { x: px, y: py }; }
    pad = pad || 24;
    return {
      x: clamp(px, arena.x0 + pad, arena.x1 - pad),
      y: clamp(py, arena.y0 + pad, arena.y1 - pad)
    };
  }

  function updateArenaFeatures(dt) {
    if (!arena) { return; }
    var f = arena.feature;
    var dx = P.x - f.x, dy = P.y - f.y;
    var inside = dx * dx + dy * dy < f.r * f.r;
    S.zoneBuff = 0;
    S.zoneSlow = 0;
    S.zoneBurn = 0;
    S.zoneMoon = 0;
    S.zoneBlight = 0;
    S.zoneGust = 0;
    if (!inside) { return; }
    if (f.kind === 'totem') {
      S.zoneBuff = 1;
      P.hp = Math.min(P.maxHp, P.hp + 2.5 * dt);
    } else if (f.kind === 'fel') {
      S.zoneBurn = 1;
      if (P.invuln <= 0) {
        P.hp -= 7 * dt;
        if (P.hp <= 0) { P.hp = 0; endRun(false); }
      }
    } else if (f.kind === 'ice') {
      S.zoneSlow = 1;
    } else if (f.kind === 'curse') {
      S.zoneCurse = 1;
    } else if (f.kind === 'marsh') {
      S.zoneSlow = 1;
      P.hp = Math.min(P.maxHp, P.hp + 1.4 * dt);
    } else if (f.kind === 'moon') {
      S.zoneMoon = 1;
      P.hp = Math.min(P.maxHp, P.hp + 2.0 * dt);
      if (P.cdAll > 0) { P.cdAll = Math.max(0, P.cdAll - 1.1 * dt); }
    } else if (f.kind === 'gust') {
      S.zoneGust = 1;
      var ga = S.t * 0.62 + (f.ph || 0);
      var gin = 1 - Math.min(1, Math.sqrt(len2(P.x - f.x, P.y - f.y)) / f.r);
      P.x += Math.cos(ga) * 96 * dt * (0.55 + gin * 0.75);
      P.y += Math.sin(ga) * 96 * dt * (0.55 + gin * 0.75);
      if (Math.random() < dt * 6) {
        addParticle(P.x + rand(-16, 16), P.y + rand(-16, 16), '#ffe2a8', 60, 5);
      }
    } else if (f.kind === 'blight') {
      S.zoneBlight = 1;
      if (P.invuln <= 0) {
        P.hp -= 2.4 * dt;
        if (P.hp <= 0) { P.hp = 0; endRun(false); return; }
      }
      for (var bi = 0; bi < enemies.length; bi++) {
        var be = enemies[bi];
        if (be.dead) { continue; }
        if (len2(be.x - f.x, be.y - f.y) < f.r * f.r) {
          damageEnemy(be, be.maxHp * 0.09 * dt + 1.5 * dt, f.x, f.y, 'nature');
        }
      }
    }
  }

  var hazardTimer = 10;

  var PACTS = [
    { id: 'pfuria', name: 'FURIA', icon: 'might', w: 1,
      line: 'i nemici fanno il 25 per cento di danno in piu' },
    { id: 'pfolla', name: 'FOLLA', icon: 'whirlwind', w: 2,
      line: 'il 40 per cento di nemici in piu a ogni ondata' },
    { id: 'pfretta', name: 'FRETTA', icon: 'velocity', w: 1,
      line: 'i nemici corrono il 15 per cento piu veloci' },
    { id: 'pferro', name: 'FERRO', icon: 'armor', w: 1,
      line: 'i nemici hanno il 35 per cento di vita in piu' },
    { id: 'pcieco', name: 'BUIO', icon: 'shadow', w: 1,
      line: 'le gemme svaniscono dopo sei secondi' },
    { id: 'pdigiuno', name: 'DIGIUNO', icon: 'vitality', w: 1,
      line: 'le gemme curano la meta' },
    { id: 'psciame', name: 'SCIAME', icon: 'holynova', w: 2,
      line: 'una elite in piu ogni venti secondi' },
    { id: 'plente', name: 'LENTE', icon: 'haste', w: 2,
      line: 'le tue abilita ricaricano il 25 per cento piu lente' },
    { id: 'possa', name: 'OSSA', icon: 'vitality', w: 2,
      line: 'parti con il 25 per cento di vita in meno' },
    { id: 'pmira', name: 'MIRA', icon: 'fireball', w: 1,
      line: 'i tiratori sparano il 40 per cento piu spesso' },
    { id: 'psangue', name: 'SANGUE', icon: 'shadow', w: 1,
      line: 'ogni 45 secondi perdi il 4 per cento della vita' },
    { id: 'pcampione', name: 'CAMPIONE', icon: 'glaive', w: 2,
      line: 'i campioni hanno il 35 per cento di vita in piu' }
  ];

  function pactDef(id) {
    for (var i = 0; i < PACTS.length; i++) {
      if (PACTS[i].id === id) { return PACTS[i]; }
    }
    return null;
  }

  function pactOn(id) {
    return !!(S.pacts && S.pacts[id]);
  }

  function pactWeight(map) {
    var w = 0;
    for (var i = 0; i < PACTS.length; i++) {
      if (map && map[PACTS[i].id]) { w += PACTS[i].w; }
    }
    return w;
  }

  function pactMulOf(map) {
    return 1 + 0.16 * pactWeight(map);
  }

  function pactCount() { return pactWeight(S.pacts); }

  function pactMul() { return pactMulOf(S.pacts); }

  var RELIC_MAX = 8;
  var RELICS = [
    { id: 'r_occhio', name: 'OCCHIO DI SARGERAS', col: '#7cf03a',
      line: 'i critici esplodono', tip: 'ESPLOSIONE AD AREA SUI CRITICI' },
    { id: 'r_vena', name: 'VENA DEL POZZO', col: '#5fe0c0',
      line: 'le gemme curano 2 PV', tip: 'OGNI GEMMA RIDARA 2 PV' },
    { id: 'r_scheggia', name: 'SCHEGGIA DI GHIACCIO', col: '#8fe4ff',
      line: 'chi ti colpisce resta rallentato', tip: 'IL NEMICO CHE TI COLPISCE RALLENTA 2 SECONDI' },
    { id: 'r_moneta', name: 'MONETA DEL TRADITORE', col: '#ffd76b',
      line: 'ogni 25 uccisioni paga teschi', tip: 'OGNI 25 UCCISIONI GUADAGNI 8 FRAMMENTI' },
    { id: 'r_specchio', name: 'SPECCHIO DI VANCLEEF', col: '#cfe4ff',
      line: 'rifletti il primo colpo ogni 9 s', tip: 'IL PRIMO COLPO SUBITO TORNA INDIETRO DOPPIO' },
    { id: 'r_piuma', name: 'PIUMA DI GRIFONE', col: '#dff0ff',
      line: 'un colpo su sette lo schivi', tip: 'IL 14 PER CENTO DEI COLPI NON TI PRENDE' },
    { id: 'r_calice', name: 'CALICE DI VELENO', col: '#8ff05a',
      line: 'i tuoi colpi avvelenano', tip: 'CHI COLPISCI CONTINUA A PERDERE VITA' },
    { id: 'r_teschio', name: 'TESCHIO DI GHIACCIO', col: '#8fe4ff',
      line: 'i morti gelano il terreno attorno', tip: 'IL 22 PER CENTO DEI MORTI GELA CHI STA VICINO' },
    { id: 'r_campana', name: 'CAMPANA DI ROCCAVENTO', col: '#ffd76b',
      line: 'un onda stordisce i vicini ogni 9 s', tip: 'OGNI 9 SECONDI STORDISCE CHI TI STA ADDOSSO' },
    { id: 'r_cuore', name: 'CUORE DI FUOCO', col: '#ff8a3c',
      line: 'a vita bassa esplodi', tip: 'SOTTO IL 35 PER CENTO DI VITA ESPLODI OGNI 4 SECONDI' },
    { id: 'r_scia', name: 'ZOCCOLO DI KODO', col: '#ff8a3c',
      line: 'lasci una scia di fuoco quando corri', tip: 'CORRENDO LASCI BRACI CHE BRUCIANO' },
    { id: 'r_lama', name: 'LAMA DEL PATTO', col: '#cfe4ff',
      line: 'ogni uccisione alza il danno, un colpo lo azzera', tip: 'PIU 1 PER CENTO DI DANNO PER UCCISIONE, FINO A 60' },
    { id: 'r_polvere', name: 'POLVERE DI STELLA', col: '#a888f0',
      line: 'le gemme arrivano da molto piu lontano', tip: 'RAGGIO CALAMITA PIU CHE DOPPIO' },
    { id: 'r_braciere', name: 'BRACIERE ANTICO', col: '#ff8a3c',
      line: 'le tue zone di danno bruciano piu forte', tip: 'LE ZONE A TERRA FANNO IL 35 PER CENTO IN PIU' },
    { id: 'r_ago', name: 'AGO DI MAIEV', col: '#b070e0',
      line: 'il primo colpo su ogni nemico fa quasi il doppio', tip: 'PRIMO COLPO SU OGNI NEMICO PIU 80 PER CENTO' },
    { id: 'r_seme', name: 'SEME DI TELDRESSIL', col: '#8ff05a',
      line: 'sotto il 70 per cento di vita germogli e ti curi', tip: 'OGNI 10 SECONDI RECUPERI 8 PV' },
    { id: 'r_catene', name: 'CATENE DI ARTHAS', col: '#c8d4e4',
      line: 'quando ti colpiscono respingi chi ti sta addosso', tip: 'IL COLPO SUBITO ALLONTANA I NEMICI VICINI' },
    { id: 'r_zanna', name: 'ZANNA DI LOATHEB', col: '#e04a3a',
      line: 'le elite uccise ti danno vita massima', tip: 'OGNI ELITE UCCISA PIU 15 VITA MASSIMA' },
    { id: 'r_corona', name: 'CORONA DI FERRO', col: '#ffd76b',
      line: 'ogni 30 s cade un forziere accanto a te', tip: 'UN FORZIERE OGNI 30 SECONDI' },
    { id: 'r_pozzo', name: 'FIALA DEL POZZO', col: '#c070e8',
      line: 'i morti aprono un pozzo che tira i nemici', tip: 'IL 12 PER CENTO DEI MORTI APRE UN VORTICE' }
  ];

  function relicDef(id) {
    for (var i = 0; i < RELICS.length; i++) {
      if (RELICS[i].id === id) { return RELICS[i]; }
    }
    return null;
  }

  function hasRelic(id) {
    for (var i = 0; i < P.relics.length; i++) {
      if (P.relics[i] === id) { return true; }
    }
    return false;
  }

  function relicPool() {
    var out = [];
    for (var i = 0; i < RELICS.length; i++) {
      if (!hasRelic(RELICS[i].id)) { out.push(RELICS[i].id); }
    }
    return out;
  }

  function spawnRelicDrop(x, y, forceId) {
    if (P.relics.length >= RELIC_MAX) { return null; }
    var id = forceId;
    if (!id) {
      var pool = relicPool();
      if (!pool.length) { return null; }
      id = pool[Math.floor(Math.random() * pool.length)];
    } else if (hasRelic(id)) {
      return null;
    }
    var drop = { x: x, y: y, id: id, t: 0, ph: rand(0, TAU) };
    relicDrops.push(drop);
    rings.push({ x: x, y: y, r: 4, grow: 180, maxR: 52, dmg: 0, hit: [], col: relicDef(id).col });
    return drop;
  }

  function slowEnemy(e, secs, factor) {
    if (!e || e.dead) { return; }
    if (!e.slowRestore) { e.slowRestore = e.spd; }
    e.spd = e.slowRestore * factor;
    e.slowT = Math.max(e.slowT || 0, secs);
  }

  function acquireRelic(id) {
    var def = relicDef(id);
    if (!def || hasRelic(id)) { return null; }
    if (P.relics.length >= RELIC_MAX) {
      addXp(Math.max(10, Math.round(P.xpNext * 0.25)));
      popText(P.x, P.y - 26, 'RELIQUIE PIENE', '#c8d2e8');
      return null;
    }
    P.relics.push(id);
    if (!meta.relics) { meta.relics = {}; }
    meta.relics[id] = (meta.relics[id] || 0) + 1;
    saveMeta();
    S.announce = { text: def.name, sub: def.tip, col: def.col, t: 3.4, max: 3.4 };
    S.flash = Math.max(S.flash, 0.26);
    S.flashCol = def.col;
    if (!S.shakeOff) { S.shake = Math.max(S.shake, 6); }
    rings.push({ x: P.x, y: P.y, r: 6, grow: 320, maxR: 150, dmg: 0, hit: [], col: def.col });
    rings.push({ x: P.x, y: P.y, r: 3, grow: 200, maxR: 90, dmg: 0, hit: [],
      col: '#ffffff', thin: true });
    burstParts(P.x, P.y, 'holy', 2);
    sfx.level();
    return def;
  }

  function updateRelicDrops(dt) {
    for (var i = relicDrops.length - 1; i >= 0; i--) {
      var d = relicDrops[i];
      d.t += dt;
      var dx = P.x - d.x, dy = P.y - d.y;
      if (dx * dx + dy * dy < 32 * 32) {
        relicDrops.splice(i, 1);
        acquireRelic(d.id);
      }
    }
    for (var v = vortexes.length - 1; v >= 0; v--) {
      var vz = vortexes[v];
      vz.t -= dt;
      if (vz.t <= 0) { vortexes.splice(v, 1); }
    }
  }

  function updateRelics(dt) {
    if ((S.mirrorCd || 0) > 0) { S.mirrorCd -= dt; }
    if (!P.relics.length) { return; }
    var i, e;
    if (hasRelic('r_campana')) {
      S.bellT = (S.bellT === undefined ? 9 : S.bellT) - dt;
      if (S.bellT <= 0) {
        S.bellT = 9;
        var stun = 0;
        for (i = 0; i < enemies.length; i++) {
          e = enemies[i];
          if (e.dead) { continue; }
          if (len2(e.x - P.x, e.y - P.y) < 130 * 130) {
            e.stunT = Math.max(e.stunT || 0, 0.9);
            stun++;
          }
        }
        rings.push({ x: P.x, y: P.y, r: 12, grow: 420, maxR: 132, dmg: 0, hit: [], col: '#ffd76b' });
        rings.push({ x: P.x, y: P.y, r: 6, grow: 260, maxR: 90, dmg: 0, hit: [],
          col: '#fff6d0', thin: true });
        if (stun > 0) { popText(P.x, P.y - 30, 'CAMPANA', '#ffd76b'); }
        sfx.level();
      }
    }
    if (hasRelic('r_cuore') && P.hp / P.maxHp < 0.35) {
      S.heartT = (S.heartT === undefined ? 4 : S.heartT) - dt;
      if (S.heartT <= 0) {
        S.heartT = 4;
        hitRadius(P.x, P.y, 108, 20 + P.lvl * 0.6, '#ff8a3c');
        rings.push({ x: P.x, y: P.y, r: 10, grow: 520, maxR: 108, dmg: 0, hit: [], col: '#ff8a3c' });
        burstParts(P.x, P.y, 'fire', 2);
        if (!S.shakeOff) { S.shake = Math.max(S.shake, 5); }
      }
    }
    if (hasRelic('r_scia') && P.moving) {
      S.trailT = (S.trailT === undefined ? 0.34 : S.trailT) - dt;
      if (S.trailT <= 0) {
        S.trailT = 0.34;
        zones.push({ x: P.x, y: P.y, r: 26, life: 2.0, maxLife: 2.0, tick: 0,
          dmg: 6 + P.lvl * 0.3, col: '#ff8a3c', playerZone: true });
        if (zones.length > 46) { zones.shift(); }
      }
    }
    if (hasRelic('r_seme') && P.hp / P.maxHp < 0.70) {
      S.seedT = (S.seedT === undefined ? 10 : S.seedT) - dt;
      if (S.seedT <= 0) {
        S.seedT = 10;
        P.hp = Math.min(P.maxHp, P.hp + 8);
        popText(P.x, P.y - 26, '+8 PV', '#8ff05a');
        burstParts(P.x, P.y, 'nature', 2);
        rings.push({ x: P.x, y: P.y, r: 6, grow: 220, maxR: 52, dmg: 0, hit: [], col: '#8ff05a' });
      }
    }
    if (hasRelic('r_corona')) {
      S.chestT = (S.chestT === undefined ? 30 : S.chestT) - dt;
      if (S.chestT <= 0) {
        S.chestT = 30;
        var cx2 = P.x + rand(-34, 34), cy2 = P.y + rand(-34, 34);
        gems.push({ x: cx2, y: cy2, val: 0, chest: true, vx: 0, vy: 0, t: 0 });
        popText(cx2, cy2 - 10, 'FORZIERE', '#ffd76b');
        rings.push({ x: cx2, y: cy2, r: 4, grow: 200, maxR: 40, dmg: 0, hit: [],
          col: '#ffd76b', thin: true });
      }
    }
  }

  function updatePacts(dt) {
    if (!S.pacts) { return; }
    if (pactOn('psciame')) {
      S.pactElite -= dt;
      if (S.pactElite <= 0 && !duel) {
        S.pactElite = 20;
        var sp = spawnPoint();
        var foe = spawnEnemyAt(sp.x, sp.y, pickEnemyType(), 1.6 + S.t / 200);
        if (foe) {
          foe.elite = true;
          foe.hp *= 3;
          foe.maxHp = foe.hp;
          foe.dmg = Math.round(foe.dmg * 1.2);
          foe.xp *= 3;
          rings.push({ x: foe.x, y: foe.y, r: 6, grow: 300, maxR: 60, dmg: 0, hit: [],
            col: '#ff5c7a' });
        }
      }
    }
    if (pactOn('psangue')) {
      S.pactBlood -= dt;
      if (S.pactBlood <= 0) {
        S.pactBlood = 45;
        var bleed = Math.max(1, Math.round(P.maxHp * 0.04));
        if (P.hp > bleed + 1) {
          P.hp -= bleed;
          popText(P.x, P.y - 28, '-' + bleed, '#ff5c7a');
          burstParts(P.x, P.y, 'blood', 1);
        }
      }
    }
  }

  function drawRelicDrops() {
    var i, d, def, x, y, dpulse, img, sz;
    for (i = 0; i < vortexes.length; i++) {
      var vz = vortexes[i];
      var vx = vz.x - cam.x, vy = vz.y - cam.y;
      var vk = Math.min(1, vz.t / 2.6);
      g2.globalAlpha = 0.55 * vk;
      g2.fillStyle = '#1a0f28';
      g2.fillRect(Math.round(vx - vz.r * 0.5), Math.round(vy - vz.r * 0.5),
        Math.round(vz.r), Math.round(vz.r));
      g2.globalAlpha = 0.8 * vk;
      g2.fillStyle = '#c070e8';
      for (var vr = 0; vr < 5; vr++) {
        var va = S.t * (2.2 + vr * 0.5) + vr * 1.3;
        var vrr = vz.r * (0.16 + vr * 0.13);
        g2.fillRect(Math.round(vx + Math.cos(va) * vrr), Math.round(vy + Math.sin(va) * vrr), 4, 4);
      }
      g2.globalAlpha = 1;
    }
    for (i = 0; i < relicDrops.length; i++) {
      d = relicDrops[i];
      def = relicDef(d.id);
      if (!def) { continue; }
      x = d.x - cam.x;
      y = d.y - cam.y + Math.sin(S.t * 2.4 + d.ph) * 3;
      if (x < -50 || y < -50 || x > W + 50 || y > H + 50) { continue; }
      dpulse = 0.5 + 0.5 * Math.sin(S.t * 3.4 + d.ph);
      var gy = Math.round(d.y - cam.y);
      g2.globalAlpha = 0.16 + 0.16 * dpulse;
      g2.fillStyle = def.col;
      g2.fillRect(Math.round(x - 18), gy - 5, 36, 10);
      g2.globalAlpha = 0.5 + 0.3 * dpulse;
      g2.fillRect(Math.round(x - 14), gy - 3, 28, 6);
      g2.globalAlpha = 1;
      img = iconReady[d.id] ? iconImg[d.id] : null;
      sz = 22;
      var bx = Math.round(x - sz / 2), by = Math.round(y - sz / 2);
      g2.fillStyle = 'rgba(9,6,14,0.88)';
      g2.fillRect(bx - ART, by - ART, sz + ART * 2, sz + ART * 2);
      if (img) {
        g2.drawImage(img, bx, by, sz, sz);
      } else {
        g2.fillStyle = def.col;
        g2.fillRect(bx + 4, by + 4, sz - 8, sz - 8);
        g2.fillStyle = '#0b0714';
        g2.fillRect(bx + 7, by + 7, sz - 14, sz - 14);
        g2.fillStyle = '#ffffff';
        g2.fillRect(bx + sz / 2 - 2, by + sz / 2 - 2, 4, 4);
      }
      g2.fillStyle = def.col;
      g2.fillRect(bx - ART, by - ART, sz + ART * 2, ART);
      g2.fillRect(bx - ART, by + sz, sz + ART * 2, ART);
      g2.fillRect(bx - ART, by - ART, ART, sz + ART * 2);
      g2.fillRect(bx + sz, by - ART, ART, sz + ART * 2);
      for (var sp2 = 0; sp2 < 3; sp2++) {
        var sa2 = S.t * 2.4 + sp2 * 2.1 + d.ph;
        g2.globalAlpha = 0.5 + 0.5 * Math.sin(S.t * 5 + sp2 * 1.7);
        g2.fillStyle = '#ffffff';
        g2.fillRect(Math.round(x + Math.cos(sa2) * 13), Math.round(y + Math.sin(sa2) * 13), ART, ART);
      }
      g2.globalAlpha = 1;
      if (Math.abs(P.x - d.x) + Math.abs(P.y - d.y) < 190) {
        var lbl = def.name;
        var lw = textW(lbl) * 2;
        var lx = Math.round(x - lw / 2), ly = Math.round(y - 26);
        g2.fillStyle = 'rgba(8,6,14,0.78)';
        g2.fillRect(lx - 3, ly - 3, lw + 6, 16);
        g2.fillStyle = def.col;
        g2.fillRect(lx - 3, ly + 13, lw + 6, 1);
        pxText(lbl, lx, ly, def.col, 2);
      }
    }
  }

  var WORLD_EVENTS = [
    { id: 'altar', name: 'ALTARE DEL FEL', col: '#7ceb3a', life: 22, tip: 'Entra nel cerchio' },
    { id: 'merchant', name: 'MERCANTE ERRANTE', col: '#ffd76b', life: 20, tip: 'Raggiungilo' },
    { id: 'wave', name: 'ONDATA SPECIALE', col: '#ff5c7a', life: 3, tip: 'Arrivano' },
    { id: 'storm', name: 'TEMPESTA DI MANA', col: '#7cc6ff', life: 12, tip: 'I nemici rallentano' },
    { id: 'forge', name: 'FUCINA ERRANTE', col: '#ffb347', life: 24, tip: 'Entra nel cerchio' },
    { id: 'elite', name: 'BRANCO D_ELITE', col: '#ff5c7a', life: 3, tip: 'Arrivano scelti' },
    { id: 'ruin', name: 'ROVINA', col: '#c9a06a', life: 26, tip: 'Bottino fra le trappole' },
    { id: 'pact', name: 'PATTO DEL TRADITORE', col: '#b58bff', life: 22, tip: 'Entra nel cerchio' },
    { id: 'caravan', name: 'CAROVANA', col: '#ffd76b', life: 20, tip: 'Raggiungi i carri e saccheggia' }
  ];
  var worldEvent = null;
  var eventTimer = 40;

  var portal = null;
  var PORTAL_ART = 'assets/art/portal/dark_portal.png';
  var portalImg = null;
  var portalReady = false;
  var portalHeroImg = null;
  var portalHeroReady = false;

  function eventDef(id) {
    for (var i = 0; i < WORLD_EVENTS.length; i++) {
      if (WORLD_EVENTS[i].id === id) { return WORLD_EVENTS[i]; }
    }
    return WORLD_EVENTS[0];
  }

  function popText(x, y, txt, col) {
    dmgNumbers.push({ x: x, y: y, val: 0, txt: txt, col: col, life: 1.15, vy: -54, crit: false });
    if (dmgNumbers.length > 70) { dmgNumbers.shift(); }
  }

  function startWorldEvent(id) {
    var def = eventDef(id);
    var ev = { def: def, id: def.id, t: def.life, max: def.life, done: false,
      x: 0, y: 0, age: 0, runes: [], flash: 1 };
    if (def.id === 'altar' || def.id === 'merchant' || def.id === 'forge' ||
      def.id === 'ruin' || def.id === 'pact') {
      var a = Math.random() * TAU;
      var d = rand(150, 300);
      var espot = clampToArena(P.x + Math.cos(a) * d, P.y + Math.sin(a) * d, 90);
      ev.x = espot.x;
      ev.y = espot.y;
      for (var r = 0; r < 8; r++) { ev.runes.push((r / 8) * TAU + rand(-0.12, 0.12)); }
      rings.push({ x: ev.x, y: ev.y, r: 6, grow: 190, maxR: 74, dmg: 0, hit: [], col: def.col });
      burstParts(ev.x, ev.y, def.id === 'altar' ? 'fel' : (def.id === 'forge' ? 'fire' : 'holy'), 2);
    }
    if (def.id === 'wave') {
      for (var i = 0; i < 10; i++) {
        var ang = (i / 10) * TAU;
        var rad = 180 + (i % 3) * 30;
        var wsp = clampToArena(P.x + Math.cos(ang) * rad, P.y + Math.sin(ang) * rad, 40);
        var e = spawnEnemyAt(wsp.x, wsp.y,
          STAGES[S.stage].pool[i % STAGES[S.stage].pool.length], 1.7 + S.t / 220);
        if (e) { e.xp = (e.xp || 1) * 2; }
      }
      S.flash = Math.max(S.flash, 0.42);
      S.flashCol = '#ff2b4d';
      if (!S.shakeOff) { S.shake = Math.max(S.shake, 13); }
      rings.push({ x: P.x, y: P.y, r: 12, grow: 620, maxR: 320, dmg: 0, hit: [], col: '#ff5c7a' });
      rings.push({ x: P.x, y: P.y, r: 6, grow: 420, maxR: 210, dmg: 0, hit: [], col: '#ffd0d8' });
      for (var w = 0; w < 12; w++) {
        var wa = (w / 12) * TAU;
        burstParts(P.x + Math.cos(wa) * 60, P.y + Math.sin(wa) * 60, 'physical', 1);
      }
    }
    if (def.id === 'elite') {
      for (var el = 0; el < 3; el++) {
        var ea = Math.random() * TAU;
        var esp = clampToArena(P.x + Math.cos(ea) * 210, P.y + Math.sin(ea) * 210, 90);
        var foe = spawnEnemyAt(esp.x, esp.y, STAGES[S.stage].pool[el % STAGES[S.stage].pool.length],
          2.4 + S.t / 160);
        if (foe) {
          foe.elite = true;
          foe.hp *= 4;
          foe.maxHp = foe.hp;
          foe.dmg = Math.round(foe.dmg * 1.25);
          foe.xp = foe.xp * 4;
        }
      }
      S.flash = Math.max(S.flash, 0.3);
      S.flashCol = '#ff5c7a';
      if (!S.shakeOff) { S.shake = Math.max(S.shake, 9); }
    }
    if (def.id === 'ruin') {
      for (var hz = 0; hz < 3; hz++) {
        spawnHazard(Math.floor(Math.random() * HAZARDS.length));
      }
      openRuinWager(ev.x, ev.y);
    }
    if (def.id === 'caravan') {
      var ca = Math.random() * TAU;
      var cd0 = rand(180, 260);
      var cpo = clampToArena(P.x + Math.cos(ca) * cd0, P.y + Math.sin(ca) * cd0, 120);
      ev.x = cpo.x;
      ev.y = cpo.y;
      ev.car = { dir: ca + Math.PI * 0.5, speed: 34, wagons: [] };
      for (var cw = 0; cw < 3; cw++) {
        ev.car.wagons.push({
          ox: ev.x + Math.cos(ev.car.dir) * cw * 54,
          oy: ev.y + Math.sin(ev.car.dir) * cw * 54,
          phase: cw * 1.3, looted: cw > 0, alive: true
        });
      }
      ev.car.wagons[0].looted = false;
      ev.car.wagons[1].looted = false;
      ev.car.wagons[2].looted = false;
      S.announce = { text: 'CAROVANA', sub: 'SPACCA I CARRI E PRENDI IL BOTTINO', col: def.col,
        t: 3.0, max: 3.0 };
    }
    if (def.id === 'storm') {
      S.slowField = def.life;
      S.flash = Math.max(S.flash, 0.3);
      S.flashCol = '#7cc6ff';
      rings.push({ x: P.x, y: P.y, r: 8, grow: 520, maxR: 280, dmg: 0, hit: [], col: '#7cc6ff' });
    }
    worldEvent = ev;
    S.eventBanner = 2.4;
    S.eventName = def.name;
    S.eventCol = def.col;
    S.announce = { text: def.name, sub: def.tip, col: def.col, t: 2.9, max: 2.9 };
    return ev;
  }

  function forgeUpgrade() {
    var best = null;
    for (var i = 0; i < P.weapons.length; i++) {
      var w = P.weapons[i];
      if (w.lvl < WEAPONS[w.id].max && (!best || w.lvl < best.lvl)) { best = w; }
    }
    if (best) {
      best.lvl += 1;
      var def = WEAPONS[best.id];
      popText(P.x, P.y - 22, def.name.toUpperCase() + ' ' + best.lvl, def.col);
      S.announce = { text: def.name.toUpperCase() + ' POTENZIATA', sub: 'LIVELLO ' + best.lvl,
        col: def.col, t: 2.6, max: 2.6 };
      return { weapon: best.id, lvl: best.lvl };
    }
    addXp(Math.max(8, Math.round(P.xpNext * 0.4)));
    var paid = Math.round(rand(30, 55) * metaMods().greed);
    meta.shards += paid;
    saveMeta();
    popText(P.x, P.y - 22, '+' + paid, '#ffb347');
    return { weapon: null, lvl: 0 };
  }

  var forgeOrbs = [];

  function forgeColOf(opt) {
    if (opt.kind === 'evo' || opt.kind === 'w') { return (WEAPONS[opt.id] || {}).col || '#ffb347'; }
    return (PASSIVES[opt.id] || {}).col || '#ffd76b';
  }

  function forgeIconOf(opt) {
    if (opt.kind === 'evo') { return 'evo_' + opt.id; }
    return opt.id;
  }

  function spawnForgeChoice(x, y) {
    var opts = levelUpOptions() || [];
    var cand = [];
    for (var i = 0; i < opts.length && cand.length < 3; i++) {
      var o = opts[i];
      if (o.kind === 'w' || o.kind === 'p' || o.kind === 'evo') { cand.push(o); }
    }
    if (!cand.length) { return forgeUpgrade(); }
    forgeOrbs.length = 0;
    for (var j = 0; j < cand.length; j++) {
      var a = (j / cand.length) * TAU + 0.5;
      var co = cand[j];
      var label = (co.kind === 'p' ? (PASSIVES[co.id] || {}).name : (WEAPONS[co.id] || {}).name) || co.id;
      forgeOrbs.push({
        x: x + Math.cos(a) * 74, y: y + Math.sin(a) * 74, opt: co, label: label,
        col: forgeColOf(co), ico: forgeIconOf(co),
        t: 14, max: 14, ph: j * 2.1
      });
    }
    S.announce = { text: 'FUCINA', sub: 'SCEGLI UN PEZZO E CAMMINACI SOPRA',
      col: '#ffb347', t: 2.8, max: 2.8 };
    return { choices: forgeOrbs.length };
  }

  function forgeTake(orb) {
    var o = orb.opt;
    var name = '';
    var col = orb.col;
    if (o.kind === 'w' || o.kind === 'evo') {
      var def = WEAPONS[o.id] || { name: o.id, col: col };
      name = def.name;
      var found = null, k;
      for (k = 0; k < P.weapons.length; k++) {
        if (P.weapons[k].id === o.id) { found = P.weapons[k]; }
      }
      if (o.kind === 'evo') {
        if (found) { found.evo = true; found.lvl = 7; }
        else { P.weapons.push({ id: o.id, lvl: 7, cd: 0.2, evo: true }); }
      } else if (found) { found.lvl++; }
      else { P.weapons.push({ id: o.id, lvl: 1, cd: 0.2 }); }
    } else {
      var pd = PASSIVES[o.id] || { name: o.id, col: col };
      name = pd.name;
      P.pass[o.id] = (P.pass[o.id] || 0) + 1;
      recalc();
    }
    popText(orb.x, orb.y - 20, (name || '').toUpperCase(), col);
    S.announce = { text: (name || '').toUpperCase(), sub: o.kind === 'evo' ? 'EVOLUZIONE' : 'FORGIATA',
      col: col, t: 2.2, max: 2.2 };
    rings.push({ x: orb.x, y: orb.y, r: 8, grow: 260, maxR: 96, dmg: 0, hit: [], col: col });
    burstParts(orb.x, orb.y, 'fire', 1.6);
    if (sfx && sfx.buy) { sfx.buy(); }
    return { id: o.id, kind: o.kind };
  }

  function updateForgeChoice(dt) {
    for (var i = forgeOrbs.length - 1; i >= 0; i--) {
      var orb = forgeOrbs[i];
      orb.t -= dt;
      if (orb.t <= 0) {
        popText(orb.x, orb.y - 10, 'SVANITA', '#8a8a96');
        forgeOrbs.splice(i, 1);
        continue;
      }
      var dx = P.x - orb.x, dy = P.y - orb.y;
      if (dx * dx + dy * dy < 26 * 26) {
        forgeTake(orb);
        forgeOrbs.splice(i, 1);
      }
    }
  }

  function drawForgeChoice() {
    for (var i = 0; i < forgeOrbs.length; i++) {
      var orb = forgeOrbs[i];
      var x = orb.x - cam.x;
      var y = orb.y - cam.y + Math.sin(S.t * 2.2 + orb.ph) * 3;
      if (x < -60 || y < -60 || x > W + 60 || y > H + 60) { continue; }
      var pulse = 0.5 + 0.5 * Math.sin(S.t * 3.6 + orb.ph);
      var fade = Math.min(1, orb.t / 2.5);
      g2.globalAlpha = (0.18 + 0.16 * pulse) * fade;
      g2.fillStyle = orb.col;
      g2.fillRect(Math.round(x - 20), Math.round(orb.y - cam.y) - 4, 40, 9);
      g2.globalAlpha = (0.45 + 0.3 * pulse) * fade;
      g2.fillRect(Math.round(x - 15), Math.round(orb.y - cam.y) - 2, 30, 5);
      g2.globalAlpha = fade;
      var img = iconReady[orb.ico] ? iconImg[orb.ico] : null;
      var sz = 24;
      var bx = Math.round(x - sz / 2), by = Math.round(y - sz / 2);
      g2.fillStyle = 'rgba(10,7,16,0.86)';
      g2.fillRect(bx - ART, by - ART, sz + ART * 2, sz + ART * 2);
      if (img) {
        g2.drawImage(img, bx, by, sz, sz);
      } else {
        g2.fillStyle = orb.col;
        g2.fillRect(bx + 4, by + 4, sz - 8, sz - 8);
        g2.fillStyle = '#0b0714';
        g2.fillRect(bx + 8, by + 8, sz - 16, sz - 16);
      }
      g2.fillStyle = orb.col;
      g2.fillRect(bx - ART, by - ART, sz + ART * 2, ART);
      g2.fillRect(bx - ART, by + sz, sz + ART * 2, ART);
      g2.fillRect(bx - ART, by - ART, ART, sz + ART * 2);
      g2.fillRect(bx + sz, by - ART, ART, sz + ART * 2);
      g2.globalAlpha = 1;
      for (var sp = 0; sp < 3; sp++) {
        var sa = S.t * 2.6 + sp * 2.1 + orb.ph;
        g2.globalAlpha = (0.5 + 0.5 * Math.sin(S.t * 5 + sp * 1.7)) * fade;
        g2.fillStyle = '#ffffff';
        g2.fillRect(Math.round(x + Math.cos(sa) * 15), Math.round(y + Math.sin(sa) * 15), ART, ART);
      }
      g2.globalAlpha = 1;
      var lw = textW(orb.label || '') * 2;
      g2.fillStyle = 'rgba(8,6,14,0.80)';
      g2.fillRect(Math.round(x - lw / 2) - 3, Math.round(y + sz / 2) + 2, lw + 6, 12);
      pxText((orb.label || '').toUpperCase(), Math.round(x - lw / 2), Math.round(y + sz / 2) + 5,
        orb.col, 2);
    }
  }

  var ruinChests = [];

  function openRuinWager(x, y) {
    var bag = ['loot', 'weapon', 'relic'];
    var gifts = [];
    for (var i = 0; i < 2; i++) {
      gifts.push(bag.splice((Math.random() * bag.length) | 0, 1)[0]);
    }
    var kinds = [gifts[0], gifts[1], 'trap'];
    for (var j = kinds.length - 1; j > 0; j--) {
      var k = (Math.random() * (j + 1)) | 0;
      var tmp = kinds[j]; kinds[j] = kinds[k]; kinds[k] = tmp;
    }
    ruinChests.length = 0;
    for (var c = 0; c < kinds.length; c++) {
      var a = (c / kinds.length) * TAU + 0.7;
      ruinChests.push({
        x: x + Math.cos(a) * 64, y: y + Math.sin(a) * 64,
        kind: kinds[c], ph: c * 2.2, t: 20, max: 20, open: false
      });
    }
    S.announce = { text: 'ROVINA', sub: 'TRE CASSE, UNA E TRAPPOLA', col: '#c9a06a', t: 3, max: 3 };
    return { chests: ruinChests.length };
  }

  function ruinOpen(chest) {
    var out = { kind: chest.kind };
    if (chest.kind === 'loot') {
      var paid = Math.round(rand(90, 150) * metaMods().greed);
      meta.shards += paid;
      S.lastGain = paid;
      saveMeta();
      popText(chest.x, chest.y - 18, '+' + paid, '#ffd76b');
      out.shards = paid;
      if (sfx.coin) { sfx.coin(); }
    } else if (chest.kind === 'weapon') {
      out.upgrade = forgeUpgrade();
    } else if (chest.kind === 'relic') {
      spawnRelicDrop(chest.x, chest.y);
      popText(chest.x, chest.y - 18, 'RELIQUIA', '#b58bff');
      out.relic = true;
    } else {
      hurtPlayer(Math.round(P.maxHp * 0.22), null);
      popText(chest.x, chest.y - 18, 'TRAPPOLA', '#ff5c7a');
      for (var i = 0; i < 2; i++) { spawnHazard(Math.floor(Math.random() * HAZARDS.length)); }
      S.flash = Math.max(S.flash, 0.34);
      S.flashCol = '#ff5c7a';
      if (!S.shakeOff) { S.shake = Math.max(S.shake, 8); }
      if (sfx.boss) { sfx.boss(); }
      out.damage = true;
    }
    burstParts(chest.x, chest.y, chest.kind === 'trap' ? 'fire' : 'holy', 1.6);
    rings.push({ x: chest.x, y: chest.y, r: 6, grow: 220, maxR: 72, dmg: 0, hit: [],
      col: chest.kind === 'trap' ? '#ff5c7a' : '#ffd76b' });
    for (var r = 0; r < ruinChests.length; r++) {
      if (ruinChests[r] !== chest) { burstParts(ruinChests[r].x, ruinChests[r].y, 'shadow', 0.8); }
    }
    ruinChests.length = 0;
    return out;
  }

  function updateRuinChests(dt) {
    for (var i = ruinChests.length - 1; i >= 0; i--) {
      var ch = ruinChests[i];
      ch.t -= dt;
      if (ch.t <= 0) {
        popText(ch.x, ch.y - 10, 'PERDUTA', '#8a8a96');
        ruinChests.splice(i, 1);
        continue;
      }
      if (len2(P.x - ch.x, P.y - ch.y) < 26 * 26) {
        ruinOpen(ch);
        return;
      }
    }
  }

  function drawRuinChests() {
    for (var i = 0; i < ruinChests.length; i++) {
      var ch = ruinChests[i];
      var x = ch.x - cam.x;
      var y = ch.y - cam.y + Math.sin(S.t * 2.4 + ch.ph) * 2;
      if (x < -60 || y < -60 || x > W + 60 || y > H + 60) { continue; }
      var fade = Math.min(1, ch.t / 2.5);
      var pulse = 0.5 + 0.5 * Math.sin(S.t * 3.1 + ch.ph);
      g2.globalAlpha = (0.20 + 0.18 * pulse) * fade;
      g2.fillStyle = '#c9a06a';
      g2.fillRect(Math.round(x - 18), Math.round(ch.y - cam.y) - 3, 36, 8);
      g2.globalAlpha = fade;
      g2.fillStyle = 'rgba(8,6,12,0.55)';
      g2.fillRect(Math.round(x - 11), Math.round(y) - 2, 22, 4);
      g2.fillStyle = '#4a3a26';
      g2.fillRect(Math.round(x - 11), Math.round(y) - 12, 22, 11);
      g2.fillStyle = '#6b5638';
      g2.fillRect(Math.round(x - 11), Math.round(y) - 15, 22, 4);
      g2.fillStyle = '#8a6a3c';
      g2.fillRect(Math.round(x - 11), Math.round(y) - 12, 22, 1);
      for (var b = 0; b < 3; b++) {
        g2.fillStyle = '#2f2416';
        g2.fillRect(Math.round(x - 9 + b * 7), Math.round(y) - 8, 1, 6);
      }
      g2.fillStyle = '#e8d8a8';
      g2.fillRect(Math.round(x - 2), Math.round(y) - 10, 4, 4);
      g2.globalAlpha = fade * (0.35 + 0.4 * pulse);
      g2.fillStyle = '#ffffff';
      g2.fillRect(Math.round(x + Math.cos(S.t * 2.2 + ch.ph) * 12), Math.round(y) - 18, 2, 2);
      g2.globalAlpha = 1;
    }
  }

  function updateWorldEvents(dt) {
    if (worldEvent) {
      worldEvent.age += dt;
      if (worldEvent.flash > 0) { worldEvent.flash -= dt * 3; }
      worldEvent.t -= dt;
      if (worldEvent.t <= 0) {
        worldEvent = null;
      } else if (worldEvent.id === 'caravan' && worldEvent.car) {
        var car = worldEvent.car;
        car.dir += Math.sin(S.t * 0.7) * dt * 0.22;
        for (var cwi = 0; cwi < car.wagons.length; cwi++) {
          var wg = car.wagons[cwi];
          if (!wg.alive) { continue; }
          wg.ox += Math.cos(car.dir) * car.speed * dt;
          wg.oy += Math.sin(car.dir) * car.speed * dt;
          var spot2 = clampToArena(wg.ox, wg.oy, 70);
          if (spot2.x !== wg.ox || spot2.y !== wg.oy) { car.dir += Math.PI * 0.85; }
          wg.ox = spot2.x; wg.oy = spot2.y;
          var wdx = P.x - wg.ox, wdy = P.y - wg.oy;
          if (!wg.looted && wdx * wdx + wdy * wdy < 34 * 34) {
            wg.looted = true;
            var loot = Math.round(rand(38, 62) * metaMods().greed);
            meta.shards += loot;
            saveMeta();
            for (var gj = 0; gj < 6; gj++) {
              pushGem({ x: wg.ox + rand(-14, 14), y: wg.oy + rand(-14, 14), val: 4,
                vx: rand(-70, 70), vy: rand(-70, 70), t: 0 });
            }
            popText(wg.ox, wg.oy - 18, '+' + loot, '#ffd76b');
            burstParts(wg.ox, wg.oy, 'physical', 1.6);
            rings.push({ x: wg.ox, y: wg.oy, r: 6, grow: 240, maxR: 90, dmg: 0, hit: [], col: '#ffd76b' });
            if (!S.shakeOff) { S.shake = Math.max(S.shake, 4); }
            sfx.coin ? sfx.coin() : sfx.pick();
          }
        }
      } else if (!worldEvent.done && (worldEvent.id === 'altar' || worldEvent.id === 'merchant' ||
        worldEvent.id === 'forge' || worldEvent.id === 'pact')) {
        var ddx = P.x - worldEvent.x, ddy = P.y - worldEvent.y;
        if (ddx * ddx + ddy * ddy < 40 * 40) {
          worldEvent.done = true;
          var wx = worldEvent.x, wy = worldEvent.y, wcol = worldEvent.def.col;
          if (worldEvent.id === 'altar') {
            var gain = Math.max(6, Math.round(P.xpNext * 0.35));
            addXp(gain);
            P.hp = Math.min(P.maxHp, P.hp + 12);
            popText(wx, wy - 14, '+' + gain + ' XP', wcol);
            popText(wx, wy - 2, '+12 PV', '#7cf07c');
            burstParts(wx, wy, 'fel', 2);
            sfx.level();
          } else if (worldEvent.id === 'pact') {
            var pactGain = Math.round(rand(90, 140) * metaMods().greed);
            meta.shards += pactGain;
            saveMeta();
            S.curse = (S.curse || 0) + 1;
            popText(wx, wy - 14, '+' + pactGain, '#b58bff');
            popText(wx, wy - 2, 'CURSED', '#ff5c7a');
            S.announce = { text: 'PATTO SUGGELLATO', sub: 'I NEMICI COLPISCONO PIU FORTE',
              col: '#b58bff', t: 2.8, max: 2.8 };
            burstParts(wx, wy, 'shadow', 2);
            if (!S.shakeOff) { S.shake = Math.max(S.shake, 8); }
          } else if (worldEvent.id === 'forge') {
            spawnForgeChoice(wx, wy);
            burstParts(wx, wy, 'fire', 2);
            sfx.buy();
          } else {
            var paid = Math.round(rand(45, 75) * metaMods().greed);
            meta.shards += paid;
            S.lastGain = paid;
            saveMeta();
            popText(wx, wy - 14, '+' + paid, wcol);
            burstParts(wx, wy, 'holy', 2);
            if (sfx.coin) { sfx.coin(); } else { sfx.level(); }
          }
          if (!S.shakeOff) { S.shake = Math.max(S.shake, 7); }
          S.flash = Math.max(S.flash, 0.24);
          S.flashCol = wcol;
          rings.push({ x: wx, y: wy, r: 10, grow: 340, maxR: 150, dmg: 0, hit: [], col: wcol });
          rings.push({ x: wx, y: wy, r: 4, grow: 210, maxR: 96, dmg: 0, hit: [], col: '#ffffff' });
          worldEvent.t = 0.8;
        }
      }
      return;
    }
    eventTimer -= dt;
    if (eventTimer <= 0) {
      eventTimer = rand(45, 70);
      var pool = ['altar', 'wave', 'storm'];
      if (Math.random() < 0.45) { pool.push('merchant'); }
      if (Math.random() < 0.5) { pool.push('forge'); }
      if (Math.random() < 0.4) { pool.push('elite'); }
      if (Math.random() < 0.4) { pool.push('ruin'); }
      if (Math.random() < 0.3) { pool.push('pact'); }
      if (Math.random() < 0.45) { pool.push('caravan'); }
      startWorldEvent(pool[Math.floor(Math.random() * pool.length)]);
    }
  }

  function drawEventPillar(ex, ey, ev) {
    var col = ev.def.col;
    var pulse = 0.5 + 0.5 * Math.sin(S.t * 3.4);
    var h = 96 + pulse * 10;
    var g = g2.createLinearGradient(ex, ey - h, ex, ey + 6);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.55, col);
    g.addColorStop(1, col);
    g2.globalAlpha = 0.18 + pulse * 0.1;
    g2.fillStyle = g;
    g2.beginPath();
    g2.moveTo(ex - 4, ey + 4);
    g2.lineTo(ex - 13, ey - h);
    g2.lineTo(ex + 13, ey - h);
    g2.lineTo(ex + 4, ey + 4);
    g2.closePath();
    g2.fill();
    g2.globalAlpha = 0.5 + pulse * 0.4;
    g2.fillStyle = col;
    g2.fillRect(ex - 1, ey - h + 10, 2, h - 14);
    g2.globalAlpha = 1;
  }

  function drawWheel(cx, cy, r, spin, col, rim) {
    pxRect(cx - r, cy - 1, r * 2, 2, col);
    pxRect(cx - 1, cy - r, 2, r * 2, col);
    for (var i = 0; i < 4; i++) {
      var a = spin + (i / 4) * Math.PI;
      pxRect(cx + Math.cos(a) * r - 1, cy + Math.sin(a) * r - 1, 2, 2, col);
    }
    pxRect(cx - r, cy - r, 2, 2, rim);
    pxRect(cx + r - 2, cy - r, 2, 2, rim);
    pxRect(cx - r, cy + r - 2, 2, 2, rim);
    pxRect(cx + r - 2, cy + r - 2, 2, 2, rim);
    pxRect(cx - 2, cy - 2, 4, 4, rim);
  }

  function drawWagon(wx, wy, spin, looted, dir) {
    var back = looted ? '#3a2a1a' : '#6b4a26';
    var wood = looted ? '#4a3420' : '#8a5f31';
    var woodL = looted ? '#5d452c' : '#a87c44';
    var cloth = looted ? '#4a4438' : '#d9c9a0';
    var clothL = looted ? '#5f5748' : '#f0e6c8';
    pxRect(wx - 26, wy - 2, 52, 4, 'rgba(0,0,0,0.35)');
    drawWheel(wx - 17, wy, 8, spin * 1.2, '#241708', '#6b4a26');
    drawWheel(wx + 17, wy, 8, spin * 1.2, '#241708', '#6b4a26');
    pxRect(wx - 22, wy - 20, 44, 20, back);
    pxRect(wx - 20, wy - 19, 40, 17, wood);
    pxRect(wx - 20, wy - 19, 40, 3, woodL);
    for (var pl = 0; pl < 5; pl++) {
      pxRect(wx - 20 + pl * 8, wy - 16, 1, 14, back);
    }
    pxRect(wx - 18, wy - 12, 36, 2, '#3a2a1a');
    if (!looted) {
      pxRect(wx - 21, wy - 30, 42, 12, cloth);
      pxRect(wx - 19, wy - 32, 38, 6, clothL);
      pxRect(wx - 15, wy - 34, 30, 4, clothL);
      pxRect(wx - 2, wy - 33, 4, 4, '#c9a94a');
      pxRect(wx - 22, wy - 22, 3, 10, cloth);
      pxRect(wx + 19, wy - 22, 3, 10, cloth);
      pxRect(wx + 12, wy - 26, 6, 6, '#8a5f31');
      pxRect(wx + 13, wy - 25, 4, 4, '#c9a94a');
    } else {
      pxRect(wx - 16, wy - 26, 10, 3, '#241708');
      pxRect(wx - 4, wy - 30, 12, 2, '#241708');
      pxRect(wx + 8, wy - 24, 9, 2, '#241708');
      pxRect(wx - 12, wy - 14, 6, 5, '#ffd76b');
    }
    var ox = dir > 0 ? 1 : -1;
    var hx2 = wx + 30 * ox;
    pxRect(hx2 - 8, wy - 14, 18, 10, '#6b5030');
    pxRect(hx2 - 10, wy - 16, 6, 7, '#7d5c38');
    pxRect(hx2 - 9, wy - 17, 2, 2, '#e8e0d0');
    pxRect(hx2 + 6, wy - 12, 4, 3, '#3a2a1a');
    pxRect(hx2 - 8, wy - 4, 2, 5, '#4a3420');
    pxRect(hx2 + 4, wy - 4, 2, 5, '#4a3420');
  }

  function drawCaravan(ev) {
    var car = ev.car;
    if (!car) { return; }
    var spin = S.t * 6;
    for (var i = car.wagons.length - 1; i >= 0; i--) {
      var wg = car.wagons[i];
      var wx = wg.ox - cam.x, wy = wg.oy - cam.y;
      if (wx < -80 || wy < -80 || wx > W + 80 || wy > H + 80) { continue; }
      drawWagon(wx, wy, spin + wg.phase, wg.looted, Math.cos(car.dir));
      if (!wg.looted) {
        var pulse = 0.5 + 0.5 * Math.sin(S.t * 4 + i);
        g2.globalAlpha = 0.25 + pulse * 0.25;
        g2.strokeStyle = '#ffd76b';
        g2.lineWidth = 1;
        g2.beginPath();
        g2.ellipse(wx, wy + 2, 30, 12, 0, 0, TAU);
        g2.stroke();
        g2.globalAlpha = 1;
      }
    }
  }

  function drawWorldEvent() {
    if (!worldEvent) { return; }
    var ev = worldEvent;
    if (ev.id === 'caravan') { drawCaravan(ev); return; }
    if (ev.id === 'altar' || ev.id === 'merchant' || ev.id === 'forge' ||
      ev.id === 'ruin' || ev.id === 'pact') {
      var ex = ev.x - cam.x, ey = ev.y - cam.y;
      if (ex < -160 || ey < -160 || ex > W + 160 || ey > H + 160) { return; }
      var pulse = 0.5 + 0.5 * Math.sin(S.t * 4);
      var grow = Math.min(1, ev.age / 0.45);
      var rad = (26 + pulse * 5) * (0.4 + grow * 0.6);
      g2.globalAlpha = 0.20 + pulse * 0.18;
      var g = g2.createRadialGradient(ex, ey, 2, ex, ey, rad * 1.9);
      g.addColorStop(0, ev.def.col);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      g2.fillStyle = g;
      g2.beginPath(); g2.arc(ex, ey, rad * 1.9, 0, TAU); g2.fill();
      drawEventPillar(ex, ey, ev);
      g2.globalAlpha = ev.done ? 0.25 : 0.85;
      g2.strokeStyle = ev.def.col;
      g2.lineWidth = 2;
      g2.beginPath(); g2.arc(ex, ey, 26, 0, TAU); g2.stroke();
      g2.lineWidth = 1;
      g2.globalAlpha = ev.done ? 0.2 : 0.6;
      g2.beginPath(); g2.arc(ex, ey, 18, S.t * 1.7, S.t * 1.7 + TAU * 0.62); g2.stroke();
      g2.beginPath(); g2.arc(ex, ey, 11, -S.t * 2.3, -S.t * 2.3 + TAU * 0.5); g2.stroke();
      g2.globalAlpha = ev.done ? 0.3 : 1;
      for (var k = 0; k < ev.runes.length; k++) {
        var ka = ev.runes[k] + S.t * 0.85;
        var kx = ex + Math.cos(ka) * 26, ky = ey + Math.sin(ka) * 26;
        var lift = Math.sin(S.t * 2.4 + k) * 6 - 4;
        g2.fillStyle = k % 2 ? '#ffffff' : ev.def.col;
        g2.fillRect(kx - 1, ky + lift, 2, 5);
        g2.fillRect(kx - 3, ky + lift + 1, 6, 1);
      }
      if (ev.id === 'pact') {
        g2.fillStyle = '#241a33';
        g2.fillRect(ex - 10, ey - 4, 20, 8);
        g2.fillStyle = '#b58bff';
        g2.fillRect(ex - 3, ey - 16, 6, 12);
        g2.fillRect(ex - 7, ey - 20, 14, 4);
        g2.globalAlpha = 0.4 + pulse * 0.4;
        g2.fillRect(ex - 5, ey - 30 - pulse * 4, 10, 8);
        g2.globalAlpha = 1;
      } else if (ev.id === 'ruin') {
        g2.fillStyle = '#3a3226';
        g2.fillRect(ex - 12, ey - 6, 24, 10);
        g2.fillStyle = '#c9a06a';
        g2.fillRect(ex - 9, ey - 12, 4, 7);
        g2.fillRect(ex + 4, ey - 14, 4, 9);
        g2.fillStyle = '#e8e0d0';
        g2.fillRect(ex - 2, ey - 4, 5, 4);
      } else if (ev.id === 'forge') {
        g2.fillStyle = '#3a2f22';
        g2.fillRect(ex - 9, ey - 6, 18, 9);
        g2.fillStyle = '#6b5638';
        g2.fillRect(ex - 6, ey - 11, 12, 5);
        g2.fillStyle = '#ffb347';
        g2.fillRect(ex - 2, ey - 9, 4, 2);
        g2.fillStyle = '#c9a06a';
        g2.fillRect(ex - 9, ey + 2, 18, 2);
        var sparkA = S.t * 5;
        g2.fillStyle = '#ffe066';
        g2.fillRect(ex + Math.cos(sparkA) * 7, ey - 13 + Math.sin(sparkA * 1.7) * 4, 2, 2);
        g2.fillRect(ex + Math.cos(sparkA + 2) * 9, ey - 16 + Math.sin(sparkA * 1.3) * 3, 1, 2);
        g2.fillStyle = '#8a5a2a';
        g2.fillRect(ex + 6, ey - 26, 3, 16);
        g2.fillStyle = '#b98a52';
        g2.fillRect(ex + 3, ey - 30, 9, 5);
      } else if (ev.id === 'merchant') {
        g2.fillStyle = '#3a2a12';
        g2.fillRect(ex - 9, ey - 13, 18, 11);
        g2.fillStyle = '#5c4320';
        g2.fillRect(ex - 11, ey - 17, 22, 5);
        g2.fillStyle = '#ffd76b';
        g2.fillRect(ex - 11, ey - 17, 22, 1);
        g2.fillRect(ex - 9, ey - 9, 18, 2);
        g2.fillRect(ex - 2, ey - 22, 4, 5);
        g2.fillStyle = 'rgba(255,215,107,' + (0.25 + pulse * 0.3) + ')';
        g2.beginPath(); g2.arc(ex, ey - 22, 9 + pulse * 3, 0, TAU); g2.fill();
      } else {
        g2.fillStyle = '#2f6d12';
        g2.fillRect(ex - 11, ey - 3, 22, 7);
        g2.fillStyle = '#1d4a0a';
        g2.fillRect(ex - 11, ey + 2, 22, 2);
        g2.fillStyle = ev.def.col;
        g2.fillRect(ex - 3, ey - 17, 2, 14);
        g2.fillRect(ex + 1, ey - 17, 2, 14);
        g2.fillRect(ex - 5, ey - 20, 10, 4);
        g2.fillStyle = '#eaffd0';
        g2.fillRect(ex - 1, ey - 26 - pulse * 2, 2, 6);
      }
      if (!ev.done) {
        var left = Math.max(0, ev.t / ev.max);
        g2.globalAlpha = 0.75;
        g2.strokeStyle = 'rgba(0,0,0,0.5)';
        g2.lineWidth = 3;
        g2.beginPath(); g2.arc(ex, ey, 33, -Math.PI / 2, -Math.PI / 2 + TAU * left); g2.stroke();
        g2.strokeStyle = ev.def.col;
        g2.lineWidth = 2;
        g2.beginPath(); g2.arc(ex, ey, 33, -Math.PI / 2, -Math.PI / 2 + TAU * left); g2.stroke();
      }
      g2.globalAlpha = 1;
    }
  }

  function drawStormSky() {
    if (S.slowField <= 0) { return; }
    var k = Math.min(1, S.slowField / 2.5);
    g2.globalAlpha = 0.14 * k;
    g2.fillStyle = '#3f7fd8';
    g2.fillRect(0, 0, W, H);
    g2.globalAlpha = 0.5 * k;
    g2.strokeStyle = 'rgba(160,210,255,0.55)';
    g2.lineWidth = 1;
    var drops = S.lowFx ? 12 : 26;
    for (var i = 0; i < drops; i++) {
      var seed = i * 37.13;
      var rx = (seed * 13 + S.t * 520) % (W + 60) - 30;
      var ry = ((seed * 29 + S.t * 900) % (H + 60)) - 30;
      g2.beginPath();
      g2.moveTo(rx, ry);
      g2.lineTo(rx - 4, ry + 16);
      g2.stroke();
    }
    g2.globalAlpha = 1;
  }

  var AMB_KINDS = {
    dust: { col: '#f2dcb0', hot: '#fff6dc', spd: 30, sway: 34, alpha: 0.80, shape: 'streak' },
    ember: { col: '#c6ff62', hot: '#ffffff', spd: -54, sway: 20, alpha: 0.88, shape: 'ember' },
    snow: { col: '#eaf7ff', hot: '#ffffff', spd: 44, sway: 26, alpha: 0.80, shape: 'flake' },
    void: { col: '#e2d2ff', hot: '#ffffff', spd: -20, sway: 12, alpha: 0.88, shape: 'mote' },
    spore: { col: '#b6ffe4', hot: '#f2fffb', spd: -14, sway: 18, alpha: 0.80, shape: 'spore' },
    ash: { col: '#e0d2c2', hot: '#ffab6a', spd: 56, sway: 28, alpha: 0.62, shape: 'ash' },
    petal: { col: '#edd6ff', hot: '#ffffff', spd: 34, sway: 44, alpha: 0.80, shape: 'petal' },
    miasma: { col: '#b8e07a', hot: '#f0ffd0', spd: -11, sway: 26, alpha: 0.55, shape: 'fog' },
    gust: { col: '#ffe2a8', hot: '#fff6d8', spd: 210, sway: 8, alpha: 0.62, shape: 'streak' }
  };
  var ambParts = [];
  var ambKind = '';
  var ambWind = 0;

  function stageAmb() {
    var st = STAGES[clamp(S.stage, 0, STAGES.length - 1)];
    return (st && st.amb) || 'dust';
  }

  function ambientCount(kind) {
    var base = kind === 'snow' ? 210 : (kind === 'ash' ? 190 : (kind === 'ember' ? 130 : 160));
    return S.lowFx ? Math.round(base * 0.38) : base;
  }

  function resetAmbient() {
    ambKind = stageAmb();
    ambParts.length = 0;
    var n = ambientCount(ambKind);
    for (var i = 0; i < n; i++) {
      ambParts.push({
        x: rand(-10, W + 10),
        y: rand(-10, H + 10),
        front: i % 6 === 0,
        ph: rand(0, TAU),
        hot: i % 7 === 0
      });
    }
  }

  function updateAmbient(dt) {
    var kind = stageAmb();
    if (kind !== ambKind || !ambParts.length) { resetAmbient(); }
    var conf = AMB_KINDS[ambKind] || AMB_KINDS.dust;
    ambWind = Math.sin(S.t * 0.40) * 30 + Math.sin(S.t * 0.17 + 2.1) * 16;
    var gust = 0.82 + 0.30 * (0.5 + 0.5 * Math.sin(S.t * 0.9));
    for (var i = 0; i < ambParts.length; i++) {
      var p = ambParts[i];
      var z = p.front ? 1.3 : 0.8;
      p.x += (ambWind * z + Math.sin(S.t * 1.3 + p.ph) * conf.sway) * dt;
      p.y += conf.spd * z * gust * dt;
      if (p.x < -12) { p.x += W + 24; }
      else if (p.x > W + 12) { p.x -= W + 24; }
      if (p.y < -12) { p.y += H + 24; }
      else if (p.y > H + 12) { p.y -= H + 24; }
    }
  }

  function drawAmbient(front) {
    if (!ambParts.length) { return; }
    var conf = AMB_KINDS[ambKind] || AMB_KINDS.dust;
    var px = ART;
    var i, p, x, y, a, sz;
    for (i = 0; i < ambParts.length; i++) {
      p = ambParts[i];
      if (!!p.front !== !!front) { continue; }
      x = Math.round(p.x);
      y = Math.round(p.y);
      sz = px * (p.front ? 2 : 1);
      a = conf.alpha * (p.front ? 1 : 0.78);
      g2.fillStyle = p.hot ? conf.hot : conf.col;
      if (conf.shape === 'flake') {
        g2.globalAlpha = a;
        if (p.front) {
          g2.fillRect(x - sz, y, sz * 3, sz);
          g2.fillRect(x, y - sz, sz, sz * 3);
        } else {
          g2.fillRect(x, y, sz, sz * 2);
        }
      } else if (conf.shape === 'ember') {
        g2.globalAlpha = a * (0.70 + 0.30 * Math.sin(S.t * 7 + p.ph));
        g2.fillRect(x, y, sz, sz * 3);
        g2.fillStyle = conf.hot;
        g2.fillRect(x, y + sz * 2, sz, sz);
      } else if (conf.shape === 'streak') {
        g2.globalAlpha = a;
        g2.fillRect(x, y, sz * (p.front ? 3 : 2), sz);
        if (p.hot) { g2.fillStyle = conf.hot; g2.fillRect(x + sz, y, sz, sz); }
      } else if (conf.shape === 'mote') {
        g2.globalAlpha = a * (0.58 + 0.42 * Math.sin(S.t * 2.4 + p.ph));
        g2.fillRect(x, y, sz * 2, sz * 2);
        g2.fillStyle = conf.hot;
        g2.fillRect(x + sz, y + sz, sz, sz);
      } else if (conf.shape === 'petal') {
        g2.globalAlpha = a * (0.72 + 0.28 * Math.sin(S.t * 3 + p.ph));
        var sw = Math.sin(S.t * 2.2 + p.ph) > 0 ? 1 : -1;
        g2.fillStyle = p.hot ? conf.hot : conf.col;
        g2.fillRect(x, y, sz * 2, sz);
        g2.fillRect(x + sw * sz, y + sz, sz, sz);
        g2.globalAlpha = a * 0.42;
        g2.fillRect(x + sz, y - sz, sz, sz);
      } else if (conf.shape === 'fog') {
        g2.globalAlpha = a * 0.14;
        g2.fillRect(x - sz * 3, y - sz * 2, sz * 7, sz * 5);
        g2.globalAlpha = a * 0.30;
        g2.fillRect(x - sz * 2, y - sz, sz * 5, sz * 3);
        g2.globalAlpha = a * 0.85;
        g2.fillStyle = p.hot ? conf.hot : conf.col;
        g2.fillRect(x, y, sz * 2, sz);
        g2.globalAlpha = a * 0.55;
        g2.fillRect(x + sz, y - sz, sz, sz);
      } else if (conf.shape === 'spore') {
        g2.globalAlpha = a * 0.10;
        g2.fillRect(x - sz * 2, y - sz * 2, sz * 5, sz * 5);
        g2.globalAlpha = a * 0.22;
        g2.fillRect(x - sz, y - sz, sz * 3, sz * 3);
        g2.globalAlpha = a;
        g2.fillStyle = p.hot ? conf.hot : conf.col;
        g2.fillRect(x, y, sz, sz);
        g2.globalAlpha = a * 0.55;
        g2.fillRect(x + sz, y, sz, sz);
      } else {
        g2.globalAlpha = a;
        g2.fillRect(x, y, sz, sz);
        if (p.hot) {
          g2.fillStyle = conf.hot;
          g2.fillRect(x, y, sz * 2, sz);
        }
      }
    }
    g2.globalAlpha = 1;
  }

  function eventMarkerInfo(ev) {
    var ex = ev.x - cam.x, ey = ev.y - cam.y;
    var pad = 30;
    var cx = W / 2, cy = H / 2;
    var onScreen = ex > pad && ey > pad && ex < W - pad && ey < H - pad;
    var ang = Math.atan2(ey - cy, ex - cx);
    var mx = cx + Math.cos(ang) * (W / 2 - 30);
    var my = cy + Math.sin(ang) * (H / 2 - 30);
    return { ex: ex, ey: ey, onScreen: onScreen, mx: mx, my: my, ang: ang,
      dist: Math.round(Math.sqrt((ex - cx) * (ex - cx) + (ey - cy) * (ey - cy))) };
  }

  function drawMarkerTo(tx, ty, col) {
    var m = eventMarkerInfo({ x: tx, y: ty });
    var pulse = 0.5 + 0.5 * Math.sin(S.t * 6);
    g2.globalAlpha = 0.55 + pulse * 0.45;
    g2.fillStyle = col;
    if (m.onScreen) {
      var bob = Math.sin(S.t * 5) * 3;
      var ty = m.ey - 48 + bob;
      g2.beginPath();
      g2.moveTo(m.ex, ty + 10);
      g2.lineTo(m.ex - 8, ty - 4);
      g2.lineTo(m.ex + 8, ty - 4);
      g2.closePath();
      g2.fill();
      g2.globalAlpha = 1;
      return;
    }
    g2.save();
    g2.translate(m.mx, m.my);
    g2.rotate(m.ang);
    g2.beginPath();
    g2.moveTo(11, 0);
    g2.lineTo(-6, -8);
    g2.lineTo(-2, 0);
    g2.lineTo(-6, 8);
    g2.closePath();
    g2.fill();
    g2.restore();
    var lbl = m.dist + 'M';
    var lx = Math.round(m.mx - Math.cos(m.ang) * 24 - textW(lbl) / 2);
    var ly = Math.round(m.my - Math.sin(m.ang) * 24 - 3);
    pxText(lbl, lx + 1, ly + 1, 'rgba(0,0,0,0.65)');
    pxText(lbl, lx, ly, col);
    g2.globalAlpha = 1;
  }

  function drawEventMarker() {
    if (worldEvent && !worldEvent.done &&
      (worldEvent.id === 'altar' || worldEvent.id === 'merchant' || worldEvent.id === 'forge' ||
        worldEvent.id === 'ruin' || worldEvent.id === 'pact' || worldEvent.id === 'caravan')) {
      var mx2 = worldEvent.x, my2 = worldEvent.y;
      if (worldEvent.id === 'caravan' && worldEvent.car && worldEvent.car.wagons.length) {
        var nearest = worldEvent.car.wagons[0];
        for (var mw2 = 1; mw2 < worldEvent.car.wagons.length; mw2++) {
          var cand = worldEvent.car.wagons[mw2];
          if (cand.looted) { continue; }
          if (nearest.looted) { nearest = cand; continue; }
          var d1 = Math.abs(cand.ox - P.x) + Math.abs(cand.oy - P.y);
          var d2 = Math.abs(nearest.ox - P.x) + Math.abs(nearest.oy - P.y);
          if (d1 < d2) { nearest = cand; }
        }
        if (nearest) { mx2 = nearest.ox; my2 = nearest.oy; }
      }
      drawMarkerTo(mx2, my2, worldEvent.def.col);
    }
    if (portal && portal.state === 'open') {
      drawMarkerTo(portal.x, portal.y, '#8dff7a');
    }
  }

  function updateWorldEventHud(dt) {
    if (S.eventBanner > 0) { S.eventBanner -= dt; }
    if (S.announce) {
      S.announce.t -= dt;
      if (S.announce.t <= 0) { S.announce = null; }
    }
  }


  function preloadPortalArt() {
    if (typeof Image === 'undefined') { return; }
    portalImg = new Image();
    portalImg.onload = function () { portalReady = true; };
    portalImg.onerror = function () { portalReady = false; };
    portalImg.src = PORTAL_ART;
    portalHeroImg = new Image();
    portalHeroImg.onload = function () { portalHeroReady = true; };
    portalHeroImg.onerror = function () { portalHeroReady = false; };
    portalHeroImg.src = 'assets/art/portal/dark_portal_hero.png';
  }

  function portalSpot(x, y) {
    var dx = x - P.x, dy = y - P.y;
    var d = Math.sqrt(dx * dx + dy * dy);
    if (d < 150) {
      var a = d > 4 ? Math.atan2(dy, dx) : Math.random() * TAU;
      return clampToArena(P.x + Math.cos(a) * 170, P.y + Math.sin(a) * 170, 110);
    }
    return { x: x, y: y };
  }

  function spawnWorldPortal(x, y, dormant) {
    var a = Math.random() * TAU;
    var spot = dormant ? clampToArena(P.x + Math.cos(a) * 320, P.y + Math.sin(a) * 320, 110)
      : portalSpot(x, y);
    portal = {
      x: spot.x,
      y: spot.y,
      state: dormant ? 'dormant' : 'igniting',
      t: dormant ? 0 : 3.2,
      max: 3.2,
      age: 0,
      runes: 8
    };
    if (!dormant) {
      S.announce = { text: 'IL PORTALE SI APRE', sub: 'RAGGIUNGILO PER CAMBIARE MONDO',
        col: '#7cf07c', t: 3.4, max: 3.4 };
      S.flash = Math.max(S.flash, 0.3);
      S.flashCol = '#7cf07c';
      rings.push({ x: portal.x, y: portal.y, r: 10, grow: 260, maxR: 160, dmg: 0, hit: [], col: '#7cf07c' });
      burstParts(portal.x, portal.y, 'nature', 2);
      sfx.portal();
    }
    return portal;
  }

  function openWorldPortal(px, py) {
    if (!portal) { spawnWorldPortal(px, py, false); return portal; }
    var spot = portalSpot(px === undefined ? portal.x : px, py === undefined ? portal.y : py);
    portal.x = spot.x;
    portal.y = spot.y;
    portal.grace = 0;
    portal.state = 'igniting';
    portal.t = 3.2;
    portal.age = 0;
    S.announce = { text: 'IL PORTALE SI APRE', sub: 'RAGGIUNGILO PER CAMBIARE MONDO',
      col: '#7cf07c', t: 3.4, max: 3.4 };
    sfx.portal();
    return portal;
  }

  function updatePortal(dt) {
    if (!portal) { return; }
    portal.age += dt;
    if (portal.state === 'igniting') {
      portal.t -= dt;
      if (Math.random() < 0.5) {
        burstParts(portal.x + rand(-40, 40), portal.y + rand(-10, 30), 'nature', 1);
      }
      if (portal.t <= 0) {
        portal.state = 'open';
        portal.grace = 0.6;
        S.flash = Math.max(S.flash, 0.34);
        S.flashCol = '#b6ff9a';
        if (!S.shakeOff) { S.shake = Math.max(S.shake, 7); }
        rings.push({ x: portal.x, y: portal.y, r: 12, grow: 320, maxR: 190, dmg: 0, hit: [], col: '#7cf07c' });
        sfx.warp();
      }
      return;
    }
    if (portal.state !== 'open') { return; }
    if (portal.grace > 0) { portal.grace -= dt; return; }
    var dx = P.x - portal.x, dy = P.y - portal.y;
    if (dx * dx + dy * dy < PORTAL_R * PORTAL_R) { beginWarp(); }
  }

  function beginWarp() {
    if (!portal || portal.state !== 'open') { return false; }
    portal.state = 'warp';
    S.warp = { t: 1.05, max: 1.05 };
    S.flash = Math.max(S.flash, 0.5);
    S.flashCol = '#9dff9a';
    sfx.warp();
    return true;
  }

  function updateWarp(dt) {
    if (!S.warp) { return false; }
    S.warp.t -= dt;
    if (portal) {
      P.x += (portal.x - P.x) * Math.min(1, dt * 6);
      P.y += (portal.y - P.y) * Math.min(1, dt * 6);
      cam.x += (portal.x - W / 2 - cam.x) * Math.min(1, dt * 6);
      cam.y += (portal.y - H / 2 - cam.y) * Math.min(1, dt * 6);
    }
    if (S.warp.t <= 0) {
      S.warp = null;
      enterNextWorld();
    }
    return true;
  }

  function worldTitle(world) {
    return STAGES[clamp(world, 0, STAGES.length - 1)].name;
  }

  function storyWorlds() { return Math.min(8, STAGES.length); }

  function enterNextWorld() {
    var next = S.stage + 1;
    var limit = S.runMode === 'endless' ? STAGES.length : storyWorlds();
    if (next >= limit) { endRun(true); return; }
    S.stage = next;
    S.worldStart = S.t;
    S.nextBossAt = S.t + BOSS_DELAY;
    S.champion = null;
    S.championAlive = false;
    S.bossIntro = null;
    portal = null;
    S.stageBanner = 3;
    S.shake = 9;
    S.flash = 0.55;
    S.flashCol = '#9dff9a';
    enemies = [];
    eproj = [];
    telegraphs = [];
    hazards = [];
    zones = [];
    sparks = [];
    hazardTimer = 8;
    worldEvent = null;
    eventTimer = 34;
    S.slowField = 0;
    S.announce = null;
    P.x = 0;
    P.y = 0;
    cam.x = -W / 2;
    cam.y = -H / 2;
    S.spawnCd = 1.4;
    S.nextBossAt = S.t + BOSS_DELAY;
    roomFx = null;
    useArena(next);
    briefArena();
    musicStage(next);
    spawnWorldPortal(0, 0, true);
  }

  function drawPortal() {
    if (!portal) { return; }
    var px = portal.x - cam.x, py = portal.y - cam.y;
    var half = PORTAL_W / 2;
    if (px < -half - 120 || py < -PORTAL_H - 120 || px > W + half + 120 || py > H + 160) { return; }
    var pulse = 0.5 + 0.5 * Math.sin(S.t * 3.2);
    var live = portal.state === 'open' || portal.state === 'warp';
    var charge = portal.state === 'igniting' ? clamp(1 - portal.t / portal.max, 0, 1) : (live ? 1 : 0);

    g2.globalAlpha = 0.10 + charge * 0.16 + pulse * 0.05;
    var glow = g2.createRadialGradient(px, py + 10, 4, px, py + 10, PORTAL_W * 0.62);
    glow.addColorStop(0, live ? '#9dff9a' : '#3a6b32');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    g2.fillStyle = glow;
    g2.beginPath();
    g2.arc(px, py + 10, PORTAL_W * 0.62, 0, TAU);
    g2.fill();
    g2.globalAlpha = 1;

    if (portalReady) {
      g2.globalAlpha = portal.state === 'dormant' ? 0.55 : 1;
      g2.drawImage(portalImg, Math.round(px - half), Math.round(py - PORTAL_H / 2),
        PORTAL_W, PORTAL_H);
      g2.globalAlpha = 1;
    } else {
      g2.fillStyle = '#3b3b44';
      g2.fillRect(px - half, py - PORTAL_H / 2, PORTAL_W, PORTAL_H);
      g2.fillStyle = '#1d2b1a';
      g2.fillRect(px - half + 22, py - PORTAL_H / 2 + 16, PORTAL_W - 44, PORTAL_H - 34);
    }

    var vx = px, vy = py - PORTAL_H * 0.02;
    var vr = PORTAL_W * 0.19;
    if (charge > 0.02) {
      g2.globalAlpha = 0.16 * charge + pulse * 0.12;
      g2.fillStyle = '#a8ff8a';
      g2.beginPath();
      g2.arc(vx, vy, vr * (1.05 + pulse * 0.06), 0, TAU);
      g2.fill();
      g2.globalAlpha = 0.55 * charge;
      g2.strokeStyle = '#e8ffd8';
      g2.lineWidth = 2;
      for (var sp = 0; sp < 3; sp++) {
        var a0 = S.t * (2.2 + sp * 0.7) + sp * 2.1;
        g2.beginPath();
        g2.arc(vx, vy, vr * (0.42 + sp * 0.24), a0, a0 + TAU * 0.32);
        g2.stroke();
      }
      g2.lineWidth = 1;
      for (var rn = 0; rn < portal.runes; rn++) {
        var lit = Math.floor(charge * portal.runes) > rn || (live && (Math.floor(S.t * 8) + rn) % 5 !== 0);
        if (!lit) { continue; }
        var ra = (rn / portal.runes) * TAU + S.t * 0.6;
        var rx2 = px + Math.cos(ra) * (half * 0.82);
        var ry2 = py + Math.sin(ra) * (PORTAL_H * 0.34);
        g2.fillStyle = live ? '#d8ffc0' : '#8ad07a';
        g2.fillRect(rx2 - 1, ry2 - 3, 2, 6);
        g2.fillRect(rx2 - 3, ry2 - 1, 6, 2);
      }
      g2.globalAlpha = 1;
    }

    if (portal.state === 'dormant') {
      g2.globalAlpha = 0.5 + pulse * 0.2;
      g2.fillStyle = '#1a1a20';
      g2.fillRect(px - half + 12, py - PORTAL_H * 0.30, PORTAL_W - 24, 5);
      g2.fillStyle = '#6b6b74';
      g2.fillRect(px - 4, py - PORTAL_H * 0.28, 8, 9);
      g2.globalAlpha = 1;
    }
  }

  function drawWarp() {
    if (!S.warp) { return; }
    var k = clamp(1 - S.warp.t / S.warp.max, 0, 1);
    g2.globalAlpha = Math.min(0.92, k * 1.1);
    if (portalHeroReady) {
      var scale = 1 + k * 0.35;
      var dw = AW * scale, dh = AH * scale;
      g2.drawImage(portalHeroImg, (AW - dw) / 2, (AH - dh) / 2, dw, dh);
    } else {
      g2.fillStyle = '#0a1410';
      g2.fillRect(0, 0, AW, AH);
    }
    g2.globalAlpha = Math.min(1, k * 1.3);
    g2.fillStyle = k < 0.55 ? 'rgba(9,20,12,0.55)' : '#06110a';
    g2.fillRect(0, 0, AW, AH);
    var rad = Math.max(6, (1 - k) * AW * 0.9);
    g2.globalAlpha = 0.5;
    g2.fillStyle = '#0a1a10';
    g2.beginPath();
    g2.rect(0, 0, AW, AH);
    g2.arc(AW / 2, AH / 2, rad, 0, TAU, true);
    g2.fill();
    g2.globalAlpha = 1;
  }

  function hazardFor(world) {
    return HAZARDS[clamp(world, 0, HAZARDS.length - 1)];
  }

  function spawnHazard(world) {
    var def = hazardFor(world);
    var a = Math.random() * TAU;
    var d = rand(90, 260);
    var power = 1 + S.t / 150;
    var hspot = clampToArena(P.x + Math.cos(a) * d, P.y + Math.sin(a) * d, def.r + 30);
    hazards.push({
      def: def, x: hspot.x, y: hspot.y, seed: Math.random() * 97.3,
      t: def.warn, warn: def.warn, r: def.r, fired: 0, dmg: 120 * power
    });
    if (hazards.length > 6) { hazards.splice(0, hazards.length - 6); }
  }

  function updateHazards(dt) {
    var world = S.runMode === 'endless' ? (S.stage % STAGES.length) : S.stage;
    hazardTimer -= dt;
    if (hazardTimer <= 0) {
      hazardTimer = rand(7, 12);
      spawnHazard(world);
      if (S.t > 120 && Math.random() < 0.45) { spawnHazard(world); }
    }
    for (var i = hazards.length - 1; i >= 0; i--) {
      var h = hazards[i];
      if (!h.fired) {
        h.t -= dt;
        if (h.t <= 0) {
          h.fired = 0.42;
          burstParts(h.x, h.y, h.def.el, 1.4);
          S.shake = Math.max(S.shake, 5);
          hitRadius(h.x, h.y, h.r, h.dmg, h.def.el);
          var pd = Math.sqrt((P.x - h.x) * (P.x - h.x) + (P.y - h.y) * (P.y - h.y));
          if (pd < h.r * 0.85) {
            P.hp = Math.max(1, P.hp - P.maxHp * h.def.player);
            S.flash = 0.22;
            S.flashCol = h.def.col;
            if (h.def.slow) { P.slowT = Math.max(P.slowT || 0, h.def.slow); }
            if (h.def.root) { P.rootT = Math.max(P.rootT || 0, h.def.root); }
          }
        }
        continue;
      }
      h.fired -= dt;
      if (h.fired <= 0) { hazards.splice(i, 1); }
    }
  }

  function pxRect(x, y, w, h, col) {
    g2.fillStyle = col;
    g2.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
  }

  function seedAt(h, i) {
    var base = (typeof h.seed === 'number' && isFinite(h.seed)) ? h.seed : (h.x * 0.013 + h.y * 0.007);
    var v = Math.sin((base + i * 13.77) * 127.1) * 43758.5453;
    return v - Math.floor(v);
  }

  // Il masso: tre toni, bordo scuro, faccia illuminata in alto a sinistra.
  function drawBoulder(cx, cy, r, seed, tone) {
    var dark = tone === 'deep' ? '#2a1d12' : '#3a2a1a';
    var mid = '#6b4d2c';
    var lite = '#9a7448';
    var edge = '#241a10';
    pxRect(cx - r + 1, cy - r + 2, r * 2 - 2, r * 2 - 3, edge);
    pxRect(cx - r + 2, cy - r + 3, r * 2 - 4, r * 2 - 5, mid);
    pxRect(cx - r + 3, cy - r + 3, Math.max(2, r - 1), Math.max(2, r - 1), lite);
    pxRect(cx - r + 2, cy + r - 4, r * 2 - 4, 2, dark);
    var chip = Math.floor(seed * 3);
    pxRect(cx - r + 3 + chip, cy - 1, 2, 2, dark);
    pxRect(cx + 1, cy - r + 4, 2, 3, dark);
    pxRect(cx - 2, cy + 2, 3, 2, lite);
  }

  function drawDust(cx, cy, r, k, col) {
    g2.globalAlpha = 0.5 * (1 - k);
    for (var i = 0; i < 7; i++) {
      var a = (i / 7) * TAU + i;
      var rr = r * (0.4 + k * 0.9);
      pxRect(cx + Math.cos(a) * rr - 2, cy + Math.sin(a) * rr * 0.5 - 2, 5, 4, col);
    }
    g2.globalAlpha = 1;
  }

  function drawRockfall(h, hx, hy, prog, live) {
    var r = Math.round(h.r * 0.30);
    if (!live) {
      g2.globalAlpha = 0.16 + prog * 0.22;
      g2.fillStyle = '#000000';
      g2.beginPath();
      g2.ellipse(hx, hy + 2, h.r * (0.5 + prog * 0.35), h.r * 0.26, 0, 0, TAU);
      g2.fill();
      g2.globalAlpha = 1;
      for (var b = 0; b < 3; b++) {
        var sx = (seedAt(h, b) - 0.5) * h.r * 1.1;
        var fall = 1 - prog;
        var by = hy - 30 - fall * (170 + b * 40) + Math.sin(S.t * 6 + b) * 2;
        var br = r - b;
        if (by > hy - 8) { by = hy - 6; }
        drawBoulder(hx + sx, by, br, seedAt(h, b + 9), 'mid');
        g2.globalAlpha = 0.20;
        pxRect(hx + sx - br, by + br + 2, br * 2, 2, '#000000');
        g2.globalAlpha = 1;
      }
    } else {
      var k = 1 - live;
      for (var i = 0; i < 5; i++) {
        var ox = (seedAt(h, i + 3) - 0.5) * h.r * 1.2;
        var oy = (seedAt(h, i + 7) - 0.5) * h.r * 0.4;
        drawBoulder(hx + ox, hy + oy + 2, r - (i % 2), seedAt(h, i), 'deep');
      }
      drawDust(hx, hy, h.r * (1 + k), '#8a6a44');
      g2.globalAlpha = 0.5 * live;
      pxRect(hx - h.r * 0.7, hy + 4, h.r * 1.4, 2, '#241a10');
      g2.globalAlpha = 1;
    }
  }

  function drawFlame(x, y, w, hgt, ph) {
    var f = 0.6 + 0.4 * Math.sin(S.t * 9 + ph);
    pxRect(x - w, y - hgt * f, w * 2, hgt * f, '#2f6d12');
    pxRect(x - w + 1, y - hgt * f * 0.8, w * 2 - 2, hgt * f * 0.8, '#7ceb3a');
    pxRect(x - 1, y - hgt * f * 0.55, 2, hgt * f * 0.55, '#eaffd0');
  }

  function drawFelRain(h, hx, hy, prog, live) {
    var r = Math.round(h.r * 0.28);
    if (!live) {
      for (var m = 0; m < 3; m++) {
        var mx = hx + (seedAt(h, m) - 0.5) * h.r * 0.9;
        var fall = 1 - prog;
        var my = hy - fall * (200 + m * 50);
        if (my > hy) { my = hy; }
        pxRect(mx - 1, my - 26, 3, 22, 'rgba(124,235,58,0.35)');
        pxRect(mx - 2, my - 16, 5, 10, 'rgba(124,235,58,0.5)');
        pxRect(mx - 3, my - 5, 7, 7, '#eaffd0');
        pxRect(mx - 2, my - 4, 5, 5, '#7ceb3a');
      }
      g2.globalAlpha = 0.5;
      g2.strokeStyle = '#7ceb3a';
      g2.lineWidth = 1;
      g2.beginPath();
      g2.ellipse(hx, hy, h.r * 0.6, h.r * 0.28, 0, 0, TAU);
      g2.stroke();
      g2.globalAlpha = 1;
    } else {
      var k = 1 - live;
      g2.globalAlpha = 0.6 * live;
      g2.fillStyle = '#241a0a';
      g2.beginPath();
      g2.ellipse(hx, hy, h.r * 0.72, h.r * 0.34, 0, 0, TAU);
      g2.fill();
      g2.globalAlpha = 1;
      for (var f = 0; f < 6; f++) {
        var fx = hx + (seedAt(h, f + 2) - 0.5) * h.r * 1.1;
        drawFlame(fx, hy + 2, 3, 16 + seedAt(h, f) * 12, f);
      }
      for (var e = 0; e < 4; e++) {
        var ea = seedAt(h, e + 11) * TAU + S.t * (0.6 + e * 0.2);
        pxRect(hx + Math.cos(ea) * h.r * (0.3 + k), hy - 10 - k * 26 + Math.sin(ea * 1.7) * 8,
          2, 2, '#eaffd0');
      }
    }
  }

  function drawSpike(x, hy, wd, hgt, deep, lite, tip) {
    for (var y = 0; y < hgt; y++) {
      var t = y / hgt;
      var ww = Math.max(1, Math.round(wd * (1 - t)));
      pxRect(x - ww / 2, hy - y, ww, 1, t < 0.5 ? deep : lite);
    }
    pxRect(x - 1, hy - hgt, 2, 2, tip);
  }

  function drawIceSpikes(h, hx, hy, prog, live) {
    var n = 7;
    if (!live) {
      g2.globalAlpha = 0.25 + prog * 0.45;
      for (var c = 0; c < n; c++) {
        var a = seedAt(h, c) * TAU;
        var rr = h.r * (0.25 + seedAt(h, c + 5) * 0.7);
        g2.fillStyle = '#bfe4ff';
        pxRect(hx + Math.cos(a) * rr, hy + Math.sin(a) * rr * 0.6, 2, 1, '#bfe4ff');
        pxRect(hx + Math.cos(a) * rr * 0.7, hy + Math.sin(a) * rr * 0.4, 1, 1, '#e8f6ff');
      }
      g2.globalAlpha = 1;
    } else {
      var k = live < 0.55 ? 1 : (1 - live) / 0.45;
      for (var i = 0; i < n + 2; i++) {
        var ang = (i / (n + 2)) * TAU + h.seed;
        var dist = h.r * (0.18 + 0.55 * seedAt(h, i + 1));
        var sx = hx + Math.cos(ang) * dist;
        var sy = hy + Math.sin(ang) * dist * 0.55;
        var hgt = (0.42 + seedAt(h, i + 3) * 0.55) * h.r * Math.max(0.18, k);
        drawSpike(sx, sy, 7 + seedAt(h, i) * 5, hgt, '#2f4c66', '#bfe4ff', '#ffffff');
        pxRect(sx - 3, sy - 2, 7, 2, '#e8f6ff');
      }
      g2.globalAlpha = 0.5 * k;
      g2.strokeStyle = '#e8f6ff';
      g2.lineWidth = 1;
      g2.beginPath();
      g2.ellipse(hx, hy, h.r * 0.66, h.r * 0.3, 0, 0, TAU);
      g2.stroke();
      g2.globalAlpha = 1;
    }
  }

  function drawRift(h, hx, hy, prog, live) {
    var wob = live ? 1 : 0.35 + prog * 0.5;
    var pts = [[-0.9, 0.1], [-0.5, -0.2], [-0.2, 0.15], [0.15, -0.18], [0.5, 0.12], [0.9, -0.05]];
    g2.globalAlpha = 0.45 + 0.45 * wob;
    for (var i = 0; i < pts.length - 1; i++) {
      var ax = hx + pts[i][0] * h.r * 0.8, ay = hy + pts[i][1] * h.r * 0.3;
      var bx = hx + pts[i + 1][0] * h.r * 0.8, by = hy + pts[i + 1][1] * h.r * 0.3;
      var steps = 6;
      for (var s = 0; s < steps; s++) {
        var t = s / steps;
        pxRect(ax + (bx - ax) * t, ay + (by - ay) * t, 3, 3, '#0a0614');
        pxRect(ax + (bx - ax) * t, ay + (by - ay) * t - 1, 2, 2, '#b58bff');
      }
    }
    g2.globalAlpha = 1;
    for (var s2 = 0; s2 < 4; s2++) {
      var t2 = live ? Math.min(1, (0.42 - live) / 0.4) : prog;
      var sh = 8 + seedAt(h, s2) * 16;
      var sxp = hx + (seedAt(h, s2 + 4) - 0.5) * h.r * 1.2;
      var syp = hy - 6 - t2 * sh - Math.sin(S.t * 2 + s2) * 3;
      pxRect(sxp - 2, syp - 4, 5, 8, '#1a1030');
      pxRect(sxp - 1, syp - 3, 3, 6, '#b58bff');
    }
    if (live) {
      g2.globalAlpha = 0.4 * live;
      g2.fillStyle = '#b58bff';
      g2.beginPath();
      g2.ellipse(hx, hy, h.r * 0.6, h.r * 0.26, 0, 0, TAU);
      g2.fill();
      g2.globalAlpha = 1;
      for (var sp = 0; sp < 5; sp++) {
        var sa = (sp / 5) * TAU + h.seed;
        drawSpike(hx + Math.cos(sa) * h.r * 0.45, hy + Math.sin(sa) * h.r * 0.2,
          4, 12 + seedAt(h, sp) * 14, '#2a1a44', '#8f6ae0', '#e0c8ff');
      }
    }
  }

  function drawMushroom(x, y, size, capCol, stemCol) {
    pxRect(x - size * 0.5, y - size * 1.5, size, size * 1.5, stemCol);
    pxRect(x - size * 1.1, y - size * 2.1, size * 2.2, size * 0.7, capCol);
    pxRect(x - size * 0.8, y - size * 2.4, size * 1.6, size * 0.5, capCol);
    pxRect(x - size * 0.3, y - size * 2.3, size * 0.4, size * 0.3, '#d8fff6');
  }

  function drawSpores(h, hx, hy, prog, live) {
    var n = 7;
    g2.globalAlpha = 0.28 + prog * 0.3;
    g2.fillStyle = '#2f6a52';
    g2.beginPath();
    g2.ellipse(hx, hy, h.r * 0.7, h.r * 0.32, 0, 0, TAU);
    g2.fill();
    g2.globalAlpha = 1;
    for (var i = 0; i < n; i++) {
      var mx = hx + (seedAt(h, i) - 0.5) * h.r * 1.3;
      var my = hy + (seedAt(h, i + 3) - 0.5) * h.r * 0.5 + 4;
      var size = h.r * (0.075 + seedAt(h, i + 6) * 0.05);
      if (!live) { size *= 0.60 + prog * 0.40; }
      drawMushroom(mx, my, size, live ? '#78e6d2' : '#4a9a86', '#dffcf4');
    }
    if (live) {
      var k = 1 - live;
      g2.globalAlpha = 0.42 * live;
      for (var p = 0; p < 9; p++) {
        var pa = seedAt(h, p + 2) * TAU;
        var pr = h.r * (0.25 + k * 0.85) * (0.4 + seedAt(h, p) * 0.8);
        pxRect(hx + Math.cos(pa) * pr, hy + Math.sin(pa) * pr * 0.6 - k * 8,
          4, 3, '#a8f5e4');
      }
      g2.globalAlpha = 1;
    }
  }

  function drawHazards() {
    for (var i = 0; i < hazards.length; i++) {
      var h = hazards[i];
      var hx = h.x - cam.x, hy = h.y - cam.y;
      if (hx < -200 || hy < -220 || hx > W + 200 || hy > H + 200) { continue; }
      var d = h.def;
      var prog = h.fired ? 1 : 1 - clamp(h.t / h.warn, 0, 1);
      var live = clamp(h.fired / 0.42, 0, 1);
      if (!h.fired) {
        g2.globalAlpha = 0.16 + prog * 0.30;
        g2.strokeStyle = d.col;
        g2.lineWidth = 1;
        g2.beginPath();
        g2.ellipse(hx, hy, h.r * 0.86, h.r * 0.42, 0, 0, TAU);
        g2.stroke();
        g2.globalAlpha = 1;
      }
      if (d.id === 'rock') { drawRockfall(h, hx, hy, prog, h.fired ? live : 0); }
      else if (d.id === 'meteor') { drawFelRain(h, hx, hy, prog, h.fired ? live : 0); }
      else if (d.id === 'ice') { drawIceSpikes(h, hx, hy, prog, h.fired ? live : 0); }
      else if (d.id === 'rift') { drawRift(h, hx, hy, prog, h.fired ? live : 0); }
      else { drawSpores(h, hx, hy, prog, h.fired ? live : 0); }
    }
  }

  function updateWeapons(dt) {
    for (var i = 0; i < P.weapons.length; i++) {
      var w = P.weapons[i];
      w.cd -= dt;
      if (w.cd <= 0) {
        w.cd = weaponCd(w) * (pactOn('plente') ? 1.25 : 1);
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
    var pspd = P.speed;
    if (P.slowT > 0) { pspd *= 0.55; }
    if (P.rootT > 0) { pspd *= 0.15; }
    if (S.zoneSlow) { pspd *= 0.66; }
    if (roomFx && roomFx.kind === 'freeze' && inRoomPatch(P.x, P.y)) { pspd *= 0.72; }
    P.x += mx * pspd * dt;
    P.y += my * pspd * dt;
    if (arena) {
      var spot = clampToArena(P.x, P.y, 26);
      P.x = spot.x;
      P.y = spot.y;
    }
    if (P.swing > 0) { P.swing -= dt; }
    if (P.invuln > 0) { P.invuln -= dt; }
    if (P.regen > 0 && P.hp < P.maxHp) {
      P.hp = Math.min(P.maxHp, P.hp + P.regen * dt);
    }
  }

  function enemyDamageMul() {
    return (1 + 0.25 * (S.curse || 0)) * (pactOn('pfuria') ? 1.25 : 1);
  }

  function updateEnemies(dt) {
    var px = P.x, py = P.y;
    for (var i = 0; i < enemies.length; i++) {
      var e = enemies[i];
      if (e.dead) { continue; }
      if (e.flash > 0) { e.flash -= dt; }
      if (e.atk > 0) { e.atk -= dt; }
      if (e.stunT > 0) {
        e.stunT -= dt;
        continue;
      }
      if (e.slowT > 0) {
        e.slowT -= dt;
        if (e.slowT <= 0 && e.slowRestore) { e.spd = e.slowRestore; e.slowRestore = 0; }
      }
      if (e.dot && e.dot.t > 0) {
        e.dot.t -= dt;
        e.dot.tick -= dt;
        if (e.dot.tick <= 0) {
          e.dot.tick = 0.45;
          e.hp -= e.dot.dmg;
          burstParts(e.x, e.y - e.r * 0.4, 'nature', 1);
          if (e.hp <= 0) { killEnemy(e); continue; }
        }
      }
      if (e.rx) { e.rx *= 0.82; e.ry *= 0.82; if (Math.abs(e.rx) < 0.1) { e.rx = 0; e.ry = 0; } }
      var dx = px - e.x, dy = py - e.y;
      var d = Math.sqrt(dx * dx + dy * dy) || 1;

      if (!e.boss && d > 1900) {
        e.dead = true;
        S.deadFlag = true;
        continue;
      }
      if (!e.boss) {
        for (var vq = 0; vq < vortexes.length; vq++) {
          var vzq = vortexes[vq];
          var qdx = vzq.x - e.x, qdy = vzq.y - e.y;
          var qd2 = qdx * qdx + qdy * qdy;
          if (qd2 > 4 && qd2 < vzq.r * vzq.r) {
            var qd = Math.sqrt(qd2);
            e.x += (qdx / qd) * 150 * dt;
            e.y += (qdy / qd) * 150 * dt;
          }
        }
      }

      if (e.type === 'champion') {
        updateChampion(e, dt, dx, dy, d);
        continue;
      }

      if (e.ranged) {
        if (d > 360) { e.x += (dx / d) * e.spd * dt; e.y += (dy / d) * e.spd * dt; }
        else if (d < 260) { e.x -= (dx / d) * e.spd * dt; e.y -= (dy / d) * e.spd * dt; }
        else { e.x += (-dy / d) * e.spd * 0.6 * dt; e.y += (dx / d) * e.spd * 0.6 * dt; }
        e.shootCd -= dt;
        if (e.shootCd <= 0 && d < 560) {
          e.shootCd = rand(4.4, 5.6) * (pactOn('pmira') ? 0.6 : 1);
          e.atk = ENEMY_ATK.hold;
          eproj.push({ x: e.x, y: e.y, vx: (dx / d) * 128, vy: (dy / d) * 128, r: 6, dmg: e.dmg, life: 4 });
        }
      } else {
        e.wob += dt * 2;
        var speed = e.spd * (1 + Math.min(0.18, S.t / 2400));
        if (S.slowField > 0) { speed *= 0.75; }
        if (e.type === 'knight') {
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
            spawnEnemyAt(e.x + Math.cos(ang) * 40, e.y + Math.sin(ang) * 40, 'huntress', 1 + S.t / 200);
          }
        }
      }

      if (arena) {
        if (e.x < arena.x0 + 18) { e.x = arena.x0 + 18; }
        else if (e.x > arena.x1 - 18) { e.x = arena.x1 - 18; }
        if (e.y < arena.y0 + 18) { e.y = arena.y0 + 18; }
        else if (e.y > arena.y1 - 18) { e.y = arena.y1 - 18; }
      }

      if (d < e.r + P.r && P.invuln <= 0) {
        _dbg.contact++;
        e.atk = ENEMY_ATK.hold;
        hurtPlayer(e.dmg * (1 + S.t / 1000), e);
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
            hitRadius(p.x, p.y, p.aoe, p.dmg, WEAPONS.fireball.col);
            pulses.push({ x: p.x, y: p.y, r: p.aoe, life: 0.2, max: 0.2, col: '#ff8a3d' });
            addParticle(p.x, p.y, '#ffb36b', 120, 6);
            removed = true;
            break;
          }
          p.hit.push(e);
          damageEnemy(e, p.dmg, p.x, p.y, p.col || null);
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
      if (columnAt(p.x, p.y)) {
        addParticle(p.x, p.y, '#d8c8a8', 90, 3);
        eproj.splice(i, 1);
        continue;
      }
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
          if (r.dmg > 0) { damageEnemy(e, r.dmg, r.x, r.y, r.col || WEAPONS.holynova.col); }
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
        var zdmg = z.dmg;
        if (!z.enemyZone && hasRelic('r_braciere')) { zdmg *= 1.35; }
        hitRadius(z.x, z.y, z.r, zdmg, WEAPONS.conse.col);
      }
      if (z.life <= 0) { zones.splice(i, 1); }
    }
  }

  function updateGems(dt) {
    var magR = 92 * P.magnet * (hasRelic('r_polvere') ? 2.2 : 1);
    for (var i = gems.length - 1; i >= 0; i--) {
      var g = gems[i];
      g.t += dt;
      var dx = P.x - g.x, dy = P.y - g.y;
      var d2 = dx * dx + dy * dy;
      var d = Math.sqrt(d2) || 1;
      if (pactOn('pcieco') && !g.chest && !g.heal && g.t > 6) {
        gems.splice(i, 1);
        continue;
      }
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
        if (g.chest && g.pick) {
          S.pendingLevels++;
          S.flash = 0.28;
          S.flashCol = '#ffd76b';
          addParticle(g.x, g.y, '#ffd76b', 120, 10);
          sfx.pick();
          if (S.mode === 'play') { openLevelUp(); }
        } else if (g.chest) {
          var boost = 6 + Math.round(Math.min(S.t, 600) / 40);
          addXp(boost);
          popText(g.x, g.y - 8, '+' + boost + ' XP', '#ffd76b');
          S.flash = Math.max(S.flash, 0.14);
          S.flashCol = '#ffd76b';
          addParticle(g.x, g.y, '#ffd76b', 120, 10);
          sfx.pick();
        } else if (g.heal) {
          P.hp = Math.min(P.maxHp, P.hp + g.heal * (pactOn('pdigiuno') ? 0.5 : 1));
          addParticle(g.x, g.y, '#6cf48f', 90, 5);
        } else {
          rings.push({ x: g.x, y: g.y, r: 2, grow: 150, maxR: 9, dmg: 0, hit: [],
            col: g.val >= 5 ? '#ffd76b' : '#9fe8ff', thin: true });
          addXp(g.val);
          if (hasRelic('r_vena')) { P.hp = Math.min(P.maxHp, P.hp + 2); }
          if (S.tut && S.tut.step === 2) { S.tut.gems++; }
        }
      }
    }
  }

  function updateFx(dt) {
    updateDeaths(dt);
    for (var skI = sparks.length - 1; skI >= 0; skI--) {
      sparks[skI].life -= dt;
      if (sparks[skI].life <= 0) { sparks.splice(skI, 1); }
    }
    for (var tgI = telegraphs.length - 1; tgI >= 0; tgI--) {
      var tg = telegraphs[tgI];
      tg.life -= dt;
      if (tg.life <= 0) {
        resolveTelegraph(tg);
        telegraphs.splice(tgI, 1);
      }
    }
    if (P.rootT > 0) { P.rootT -= dt; }
    if (P.slowT > 0) { P.slowT -= dt; }
    if (S.bossIntro && S.bossIntro.t > 0) { S.bossIntro.t -= dt; }
    if (S.bossKill && S.bossKill.t > 0) { S.bossKill.t -= dt; }
    var i;
    for (i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      p.life -= dt;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      var drag = p.drag === undefined ? 0.93 : p.drag;
      p.vx *= drag;
      p.vy *= drag;
      if (p.gvy) { p.vy += p.gvy * dt; }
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
    updateTutorial(dt);
    if (S.flash > 0) { S.flash -= dt * 3.6; if (S.flash < 0) { S.flash = 0; } }
    if (S.zoomT > 0) { S.zoomT -= dt; }
    if (S.levelSurge > 0) { S.levelSurge -= dt; }
    if (S.ascendFlash > 0) { S.ascendFlash -= dt; }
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
    if (S.warp) { updateWarp(dt); return; }

    S.t += dt;

    var rawStage = Math.floor(S.t / STAGE_TIME);
    var si = S.runMode === 'endless'
      ? rawStage % STAGES.length
      : S.stage;
    if (si !== S.stage) {
      S.stage = si;
      S.stageBanner = 2.6;
      S.shake = 6;
      musicStage(si);
    }

    updatePlayer(dt);
    updateSpawn(dt);
    updateWeapons(dt);
    updateProj(dt);
    if (S.mode !== 'play') { return; }
    updateEnemies(dt);
    if (S.mode !== 'play') { return; }
    updateRings(dt);
    updateHazards(dt);
    updateWorldEvents(dt);
    updatePortal(dt);
    updateWorldEventHud(dt);
    updateGems(dt);
    updateArenaFeatures(dt);
    updateEscape(dt);
    updateDuel(dt);
    updateSiege(dt);
    updateRoomFx(dt);
    updateAmbient(dt);
    updateRelics(dt);
    updateRelicDrops(dt);
    updateForgeChoice(dt);
    updateRuinChests(dt);
    updatePacts(dt);
    sweepDead();

    cam.x += (P.x - W / 2 - cam.x) * Math.min(1, dt * 9);
    cam.y += (P.y - H / 2 - cam.y) * Math.min(1, dt * 9);
    clampCam();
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
  var WEAPON_ICON_SRC = {
    wglaive: 'assets/weapons/wglaive_56.png',
    wchaos: 'assets/weapons/wchaos_56.png',
    wflame: 'assets/weapons/wflame_56.png',
    wmoon: 'assets/weapons/wmoon_56.png',
    wvoid: 'assets/weapons/wvoid_56.png',
    wsoul: 'assets/weapons/wsoul_56.png',
    wlight: 'assets/weapons/wlight_56.png'
  };
  var weaponIconImg = {};

  function preloadWeaponIcons() {
    if (typeof Image === 'undefined') { return; }
    for (var key in WEAPON_ICON_SRC) {
      (function (k) {
        var im = new Image();
        im.onload = function () {
          if (!im.width || !im.height) { return; }
          weaponIconImg[k] = im;
          delete iconCache[k];
          if (S.mode === 'station' && HUB.open) { renderStation(HUB.open); }
        };
        im.src = WEAPON_ICON_SRC[k];
      })(key);
    }
  }

  var ICON_ASSETS = (typeof window !== 'undefined' && window.AZ_ICONS) ? window.AZ_ICONS : null;
  var ICON_CATS = (typeof window !== 'undefined' && window.AZ_ICON_CATEGORY) ? window.AZ_ICON_CATEGORY : null;
  function drawLowLight() {
    if (!S.lowLight) { return; }
    var cx = P.x - cam.x, cy = P.y - cam.y;
    var r = 168;
    var grd = g2.createRadialGradient(cx, cy, 8, cx, cy, r);
    grd.addColorStop(0, 'rgba(255,246,214,0.20)');
    grd.addColorStop(0.55, 'rgba(255,246,214,0.09)');
    grd.addColorStop(1, 'rgba(255,246,214,0)');
    g2.fillStyle = grd;
    g2.fillRect(cx - r, cy - r, r * 2, r * 2);
    for (var i = 0; i < enemies.length; i++) {
      var e = enemies[i];
      if (e.dead) { continue; }
      var ex = e.x - cam.x, ey = e.y - cam.y;
      if (ex < -60 || ey < -60 || ex > W + 60 || ey > H + 60) { continue; }
      g2.globalAlpha = 0.10 + (e.elite ? 0.05 : 0);
      g2.fillStyle = '#fff6d6';
      g2.beginPath();
      g2.arc(ex, ey + e.r * 0.4, e.r * 1.5, 0, TAU);
      g2.fill();
      g2.globalAlpha = 1;
    }
  }

  var ICON_FRAME_COL = {
    ability: '#6b7788', weapon: '#8a94a6', passive: '#a9762c', evolution: '#ffd76b',
    relic: '#b48ad8'
  };
  var ICON_FALLBACK = {
    wglaive: 'glaive', wchaos: 'whirlwind', wflame: 'fireball', wmoon: 'holynova',
    wvoid: 'chain', wsoul: 'shadow', wlight: 'conse'
  };
  var iconImg = {};
  var iconReady = {};

  function preloadIcons() {
    if (!ICON_ASSETS || typeof Image === 'undefined') { return; }
    for (var key in ICON_ASSETS) {
      (function (k) {
        var img = new Image();
        img.onload = function () {
          iconReady[k] = true;
          delete iconCache[k];
          if (typeof renderStation === 'function' && S.mode === 'station' && HUB.open) {
            renderStation(HUB.open);
          }
        };
        img.onerror = function () { iconReady[k] = false; };
        img.src = ICON_ASSETS[k];
        iconImg[k] = img;
      })(key);
    }
  }

  function iconCat(id) {
    if (id.indexOf('evo_') === 0) { return 'evolution'; }
    if (ICON_CATS && ICON_CATS[id]) { return ICON_CATS[id]; }
    return 'ability';
  }

  function iconFallbackKey(id) {
    if (ICON_ART[id]) { return id; }
    if (id.indexOf('evo_') === 0) {
      var base = id.slice(4);
      return ICON_ART[base] ? base : null;
    }
    if (ICON_FALLBACK[id] && ICON_ART[ICON_FALLBACK[id]]) { return ICON_FALLBACK[id]; }
    return null;
  }

  function drawPixelIcon(cx, id) {
    var key = iconFallbackKey(id);
    var a = key ? ICON_ART[key] : null;
    if (!a) {
      cx.fillStyle = '#1b2233';
      cx.fillRect(14, 14, 28, 28);
      cx.fillStyle = '#3d4a63';
      cx.fillRect(18, 18, 20, 20);
      return;
    }
    var scale = 3;
    var ox = Math.round((56 - 12 * scale) / 2);
    for (var y = 0; y < 12; y++) {
      var row = a.rows[y] || '';
      for (var x = 0; x < 12; x++) {
        var col = a.pal[row.charAt(x)];
        if (!col) { continue; }
        cx.fillStyle = col;
        cx.fillRect(ox + x * scale, ox + y * scale, scale, scale);
      }
    }
  }

  function iconCanvas(id) {
    if (iconCache[id]) { return iconCache[id]; }
    var c = paintIcon(id);
    if (!c) { return null; }
    iconCache[id] = c;
    return c;
  }

  // A cached canvas can only live in one slot of the page. Anything that puts an
  // icon inside an element gets its own painted copy, so two rows that share an
  // icon both keep it.
  function iconEl(id) {
    return paintIcon(id);
  }

  function paintIcon(id) {
    var c = document.createElement('canvas');
    c.width = 56;
    c.height = 56;
    var cx = c.getContext('2d');
    if (!cx) { return null; }
    cx.imageSmoothingEnabled = true;
    var cat = iconCat(id);
    if (weaponIconImg[id]) { cx.drawImage(weaponIconImg[id], 0, 0, 56, 56); }
    else if (!(iconReady[id] && iconImg[id])) { drawPixelIcon(cx, id); }
    else { cx.drawImage(iconImg[id], 0, 0, 56, 56); }

    var frame = ICON_FRAME_COL[cat] || ICON_FRAME_COL.ability;
    cx.strokeStyle = frame;
    cx.lineWidth = 3;
    cx.strokeRect(1.5, 1.5, 53, 53);
    cx.strokeStyle = 'rgba(0,0,0,0.55)';
    cx.lineWidth = 1;
    cx.strokeRect(5.5, 5.5, 45, 45);
    if (cat === 'evolution') {
      var glow = 0.35 + 0.25 * Math.sin(Date.now() / 320);
      cx.strokeStyle = 'rgba(255,215,107,' + glow.toFixed(2) + ')';
      cx.lineWidth = 2;
      cx.strokeRect(3.5, 3.5, 49, 49);
    }
    if (c.setAttribute) { c.setAttribute('data-frame', cat); }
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
  var enemyCanvasB = {};
  var enemyWhiteB = {};

  function paintArt(rows, pal, w, h) {
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    var ec = c.getContext('2d');
    if (!ec) { return null; }
    ec.imageSmoothingEnabled = false;
    for (var y = 0; y < h; y++) {
      var row = rows[y] || '';
      for (var x = 0; x < w; x++) {
        var col = pal[row.charAt(x)];
        if (!col) { continue; }
        ec.fillStyle = col;
        ec.fillRect(x, y, 1, 1);
      }
    }
    return c;
  }

  function whitenArt(src, w, h) {
    var wc = document.createElement('canvas');
    wc.width = w;
    wc.height = h;
    var wc2 = wc.getContext('2d');
    if (wc2) {
      wc2.drawImage(src, 0, 0);
      wc2.globalCompositeOperation = 'source-in';
      wc2.fillStyle = '#ffffff';
      wc2.fillRect(0, 0, w, h);
    }
    return wc;
  }

  function buildEnemyArt() {
    for (var bk in BOSS_ART) {
      var ba = BOSS_ART[bk];
      if (ba && !ENEMY_ART[bk]) {
        ba.scale = ba.scale || 1;
        ENEMY_ART[bk] = ba;
      }
    }
    for (var key in ENEMY_ART) {
      var a = ENEMY_ART[key];
      var c = paintArt(a.rows, a.pal, a.w, a.h);
      if (!c) { continue; }
      enemyCanvas[key] = c;
      enemyWhite[key] = whitenArt(c, a.w, a.h);
      if (a.rows2) {
        var c2 = paintArt(a.rows2, a.pal, a.w, a.h);
        if (c2) {
          enemyCanvasB[key] = c2;
          enemyWhiteB[key] = whitenArt(c2, a.w, a.h);
        }
      }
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

  function cutText(str, maxW, scale) {
    var out = str;
    while (out.length > 1 && textW(out, scale) > maxW) { out = out.slice(0, -1); }
    return out;
  }

  function textW(str, scale) {
    scale = scale || 1;
    return str.length * 4 * scale - scale;
  }

  function tileCrack(gx, gy, sx, sy, col) {
    var h = hash2(gx * 3 + 1, gy * 5 + 2);
    var x = sx + 6 + Math.floor(h * 52);
    var y = sy + 8 + Math.floor(hash2(gx + 4, gy + 9) * 44);
    g2.fillStyle = col;
    g2.fillRect(x, y, 1, 1);
    g2.fillRect(x + 1, y + 1, 2, 1);
    g2.fillRect(x + 3, y + 2, 1, 2);
    g2.fillRect(x + 4, y + 4, 3, 1);
  }

  function tilePebbles(gx, gy, sx, sy, col, col2) {
    var n = 3 + Math.floor(hash2(gx * 9, gy * 7) * 4);
    for (var i = 0; i < n; i++) {
      var h1 = hash2(gx * 13 + i, gy * 17 + i * 3);
      var h2 = hash2(gx * 29 + i * 5, gy * 31 + i);
      var x = sx + 4 + Math.floor(h1 * (TILE - 12));
      var y = sy + 4 + Math.floor(h2 * (TILE - 12));
      g2.fillStyle = i % 3 ? col : col2;
      g2.fillRect(x, y, (i % 2) + 1, 1);
      if (h1 > 0.6) { g2.fillRect(x, y + 1, 1, 1); }
    }
  }

  function tileGrass(cl, sx, sy, gx, gy) {
    var n = 2 + Math.floor(hash2(gx * 7 + 2, gy * 11 + 5) * 3);
    for (var i = 0; i < n; i++) {
      var h1 = hash2(gx * 19 + i * 7, gy * 23 + i);
      var h2 = hash2(gx * 37 + i, gy * 41 + i * 3);
      var x = sx + 5 + Math.floor(h1 * (TILE - 14));
      var y = sy + 8 + Math.floor(h2 * (TILE - 16));
      g2.fillStyle = cl;
      g2.fillRect(x, y, 1, 3);
      g2.fillRect(x + 2, y + 1, 1, 2);
      g2.fillRect(x + 4, y, 1, 3);
    }
  }

  function tileLandmark(world, cx, cy, seed, st) {
    g2.fillStyle = 'rgba(0,0,0,0.28)';
    g2.beginPath();
    g2.ellipse(cx, cy + 8, 16, 6, 0, 0, TAU);
    g2.fill();
    if (world === 0) {
      if (seed > 0.98) {
        g2.fillStyle = st.propDark;
        g2.fillRect(cx - 8, cy - 2, 16, 10);
        g2.fillStyle = st.propLight;
        g2.fillRect(cx - 6, cy - 6, 10, 6);
        g2.fillRect(cx + 2, cy - 10, 4, 8);
      } else {
        g2.fillStyle = st.propDark;
        g2.fillRect(cx - 2, cy - 18, 4, 26);
        g2.fillRect(cx - 10, cy - 14, 8, 3);
        g2.fillRect(cx + 2, cy - 18, 8, 3);
        g2.fillStyle = st.propLight;
        g2.fillRect(cx - 1, cy - 16, 1, 20);
      }
    } else if (world === 1) {
      g2.fillStyle = 'rgba(124,235,58,0.22)';
      g2.fillRect(cx - 14, cy - 14, 28, 24);
      g2.fillStyle = '#2e5a1a';
      g2.fillRect(cx - 4, cy - 12, 6, 20);
      g2.fillRect(cx + 3, cy - 6, 5, 14);
      g2.fillStyle = '#7ceb3a';
      g2.fillRect(cx - 3, cy - 10, 2, 14);
      g2.fillRect(cx + 4, cy - 5, 2, 10);
      g2.fillStyle = '#ceff82';
      g2.fillRect(cx - 3, cy - 12, 1, 2);
    } else if (world === 2) {
      g2.fillStyle = '#3d5872';
      g2.fillRect(cx - 9, cy - 8, 18, 14);
      g2.fillStyle = '#5c82a8';
      g2.fillRect(cx - 6, cy - 10, 12, 8);
      g2.fillStyle = '#bfe4ff';
      g2.fillRect(cx - 4, cy - 9, 4, 2);
      g2.fillRect(cx + 3, cy - 5, 2, 5);
    } else if (world === 3) {
      g2.fillStyle = '#2c2140';
      g2.fillRect(cx - 6, cy - 20, 12, 28);
      g2.fillStyle = '#493463';
      g2.fillRect(cx - 4, cy - 18, 8, 24);
      g2.fillStyle = 'rgba(181,139,255,0.55)';
      g2.fillRect(cx - 1, cy - 16, 2, 8);
      g2.fillRect(cx - 1, cy - 4, 2, 6);
    } else {
      g2.fillStyle = '#2c4a44';
      g2.fillRect(cx - 6, cy - 2, 12, 4);
      g2.fillStyle = '#4a2f2a';
      g2.fillRect(cx - 4, cy - 6, 8, 6);
      g2.fillStyle = '#8f4a3a';
      g2.fillRect(cx - 3, cy - 11, 7, 5);
      g2.fillStyle = 'rgba(120,220,210,0.35)';
      g2.fillRect(cx + 7, cy - 12, 1, 8);
      g2.fillRect(cx + 10, cy - 10, 1, 6);
    }
  }

  var ZONE_COL = {
    totem: '#ffb347', fel: '#7ceb3a', ice: '#9fe8ff', curse: '#b58bff', marsh: '#78e6d2',
    moon: '#bfe9ff', blight: '#a8e04a', gust: '#ffe2a8'
  };

  var ROOM_KIND = {
    jaina: 'freeze', thrall: 'columns', maiev: 'dark', malfurion: 'roots',
    tyrande: 'light', varian: 'columns', velen: 'light', anduin: 'light'
  };
  var roomFx = null;

  function roomEffect(champion) {
    var kind = ROOM_KIND[champion] || 'quake';
    var fx = { kind: kind, champion: champion, t: 45, max: 45, patches: [], columns: [] };
    if (kind === 'freeze') {
      for (var i = 0; i < 4; i++) {
        var a = (i / 4) * TAU + 0.6;
        var spot = clampToArena(P.x + Math.cos(a) * 230, P.y + Math.sin(a) * 230, 120);
        fx.patches.push({ x: spot.x, y: spot.y, r: 96 });
      }
    } else if (kind === 'columns') {
      for (var c = 0; c < 4; c++) {
        var ca = (c / 4) * TAU + 0.9;
        var cspot = clampToArena(P.x + Math.cos(ca) * 200, P.y + Math.sin(ca) * 200, 110);
        fx.columns.push({ x: cspot.x, y: cspot.y, r: 30 });
      }
    }
    roomFx = fx;
    S.roomFlash = { kind: kind, t: 1.6, max: 1.6 };
    S.announce = { text: 'LA STANZA CAMBIA', sub: kind === 'freeze' ? 'IL GHIACCIO TI RALLENTA' :
      (kind === 'columns' ? 'LE COLONNE FANNO DA RIPARO' :
        (kind === 'dark' ? 'LA LUCE SI SPEGNE' : 'IL SUOLO TREMA')),
      col: kind === 'freeze' ? '#9fe8ff' : (kind === 'columns' ? '#d8c8a8' :
        (kind === 'dark' ? '#8a7ab0' : '#ffb347')), t: 2.6, max: 2.6 };
    rings.push({ x: P.x, y: P.y, r: 20, grow: 420, maxR: 320, dmg: 0, hit: [], col: '#ffffff', thin: true });
    return fx;
  }

  function inRoomPatch(px, py) {
    if (!roomFx || !roomFx.patches.length) { return false; }
    for (var i = 0; i < roomFx.patches.length; i++) {
      var p2 = roomFx.patches[i];
      var dx = px - p2.x, dy = py - p2.y;
      if (dx * dx + dy * dy < p2.r * p2.r) { return true; }
    }
    return false;
  }

  function columnAt(px, py) {
    if (!roomFx || !roomFx.columns.length) { return null; }
    for (var i = 0; i < roomFx.columns.length; i++) {
      var c2 = roomFx.columns[i];
      var dx = px - c2.x, dy = py - c2.y;
      if (dx * dx + dy * dy < (c2.r + 6) * (c2.r + 6)) { return c2; }
    }
    return null;
  }

  function updateRoomFx(dt) {
    if (!roomFx) { return; }
    roomFx.t -= dt;
    if (roomFx.t <= 0) { roomFx = null; }
  }

  function drawRoomFxGround() {
    if (!roomFx) { return; }
    var pulse = 0.5 + 0.5 * Math.sin(S.t * 3);
    if (roomFx.kind === 'freeze') {
      for (var i = 0; i < roomFx.patches.length; i++) {
        var p2 = roomFx.patches[i];
        var x = p2.x - cam.x, y = p2.y - cam.y;
        if (x < -p2.r * 2 || y < -p2.r * 2 || x > W + p2.r * 2 || y > H + p2.r * 2) { continue; }
        g2.globalAlpha = 0.22 + pulse * 0.08;
        g2.fillStyle = '#9fe8ff';
        g2.beginPath(); g2.arc(x, y, p2.r, 0, TAU); g2.fill();
        g2.globalAlpha = 0.6;
        g2.strokeStyle = '#dff4ff';
        g2.lineWidth = 2;
        g2.beginPath(); g2.arc(x, y, p2.r, 0, TAU); g2.stroke();
        g2.lineWidth = 1;
        for (var k = 0; k < 5; k++) {
          var ka = (k / 5) * TAU + S.t * 0.2;
          g2.beginPath();
          g2.moveTo(x, y);
          g2.lineTo(x + Math.cos(ka) * p2.r * 0.92, y + Math.sin(ka) * p2.r * 0.92);
          g2.stroke();
        }
        g2.globalAlpha = 1;
      }
    } else if (roomFx.kind === 'columns') {
      for (var c = 0; c < roomFx.columns.length; c++) {
        var col = roomFx.columns[c];
        var cx = col.x - cam.x, cy = col.y - cam.y;
        if (cx < -80 || cy < -140 || cx > W + 80 || cy > H + 80) { continue; }
        g2.fillStyle = 'rgba(0,0,0,0.4)';
        g2.fillRect(cx - 26, cy + 10, 52, 8);
        g2.fillStyle = '#4a4438';
        g2.fillRect(cx - col.r + 6, cy - 90, (col.r - 6) * 2, 100);
        g2.fillStyle = '#6b6350';
        g2.fillRect(cx - col.r, cy - 96, col.r * 2, 12);
        g2.fillStyle = 'rgba(255,240,200,0.35)';
        g2.fillRect(cx - 6, cy - 84, 4, 60);
      }
    } else if (roomFx.kind === 'roots') {
      g2.globalAlpha = 0.4;
      g2.strokeStyle = '#7cc948';
      g2.lineWidth = 3;
      for (var r = 0; r < 6; r++) {
        var ra = (r / 6) * TAU + S.t * 0.15;
        g2.beginPath();
        g2.moveTo(P.x - cam.x, P.y - cam.y);
        g2.quadraticCurveTo(P.x - cam.x + Math.cos(ra) * 60, P.y - cam.y + Math.sin(ra) * 60,
          P.x - cam.x + Math.cos(ra) * 120, P.y - cam.y + Math.sin(ra) * 120);
        g2.stroke();
      }
      g2.globalAlpha = 1;
      g2.lineWidth = 1;
    } else if (roomFx.kind === 'light') {
      g2.globalAlpha = 0.16 + pulse * 0.06;
      g2.fillStyle = '#ffe89a';
      g2.fillRect(0, 0, W, H);
      g2.globalAlpha = 1;
    }
  }

  function drawRoomFxOver() {
    if (!roomFx) { return; }
    if (roomFx.kind === 'dark') {
      var x = P.x - cam.x, y = P.y - cam.y;
      var rad = 190 + Math.sin(S.t * 2) * 8;
      g2.globalAlpha = 0.88;
      g2.fillStyle = '#05040a';
      g2.beginPath();
      g2.rect(0, 0, W, H);
      g2.arc(x, y, rad, 0, TAU, true);
      g2.fill();
      g2.globalAlpha = 0.35;
      var g5 = g2.createRadialGradient(x, y, rad * 0.5, x, y, rad);
      g5.addColorStop(0, 'rgba(0,0,0,0)');
      g5.addColorStop(1, 'rgba(0,0,0,0.9)');
      g2.fillStyle = g5;
      g2.beginPath(); g2.arc(x, y, rad, 0, TAU); g2.fill();
      g2.globalAlpha = 1;
    } else if (roomFx.kind === 'quake') {
      g2.globalAlpha = 0.10 + Math.abs(Math.sin(S.t * 9)) * 0.08;
      g2.fillStyle = '#ffb347';
      g2.fillRect(0, 0, W, H);
      g2.globalAlpha = 1;
    }
  }

  var escape = null;
  var escapeTimer = 55;

  function startEscape(forceDir) {
    if (!arena || escape) { return null; }
    var dir = forceDir === undefined ? Math.floor(Math.random() * 4) : (forceDir | 0);
    dir = clamp(dir, 0, 3);
    var pad = 40;
    escape = {
      dir: dir,
      speed: 88 + S.stage * 6,
      pos: 0,
      age: 0,
      hits: 0,
      startX: 0,
      w: arena.w,
      h: arena.h
    };
    if (dir === 0) { escape.pos = arena.x0 + pad; }
    if (dir === 1) { escape.pos = arena.x1 - pad; }
    if (dir === 2) { escape.pos = arena.y0 + pad; }
    if (dir === 3) { escape.pos = arena.y1 - pad; }
    escape.startPos = escape.pos;
    S.announce = { text: 'LUCE AVANZANTE', sub: 'CORRI VERSO LA SALVEZZA', col: '#ffe066',
      t: 2.6, max: 2.6 };
    S.flash = Math.max(S.flash, 0.28);
    S.flashCol = '#ffe066';
    if (!S.shakeOff) { S.shake = Math.max(S.shake, 8); }
    return escape;
  }

  function escapeDanger(px, py) {
    if (!escape) { return false; }
    var reach = 26;
    if (escape.dir === 0) { return px < escape.pos + reach; }
    if (escape.dir === 1) { return px > escape.pos - reach; }
    if (escape.dir === 2) { return py < escape.pos + reach; }
    return py > escape.pos - reach;
  }

  function updateEscape(dt) {
    if (!arena) { return; }
    if (!escape) {
      escapeTimer -= dt;
      if (escapeTimer <= 0 && S.mode === 'play' && !S.championAlive &&
        (!portal || portal.state === 'dormant')) {
        escapeTimer = 95;
        startEscape();
      }
      return;
    }
    escape.age += dt;
    var step = escape.speed * dt;
    if (escape.dir === 0) { escape.pos += step; }
    else if (escape.dir === 1) { escape.pos -= step; }
    else if (escape.dir === 2) { escape.pos += step; }
    else { escape.pos -= step; }
    if (escapeDanger(P.x, P.y)) {
      escape.hits += dt;
      if (P.invuln <= 0) {
        P.hp -= 34 * dt;
        if (Math.random() < 0.3) { addParticle(P.x, P.y, '#ffe89a', 130, 2); }
        if (P.hp <= 0) { P.hp = 0; endRun(false); return; }
      }
    }
    if (Math.random() < 0.7) {
      var fxp = escape.pos, fyp = 0;
      if (escape.dir === 0 || escape.dir === 1) {
        fyp = arena.y0 + Math.random() * arena.h;
      } else {
        fxp = arena.x0 + Math.random() * arena.w;
      }
      addParticle(fxp, fyp, Math.random() < 0.5 ? '#ffe066' : '#fff6d0', 80, 1);
    }
    var done = (escape.dir === 0 && escape.pos > arena.x1) ||
      (escape.dir === 1 && escape.pos < arena.x0) ||
      (escape.dir === 2 && escape.pos > arena.y1) ||
      (escape.dir === 3 && escape.pos < arena.y0);
    if (!done) { return; }
    var clean = escape.hits < 0.6;
    var gain = Math.round((clean ? 70 : 30) * metaMods().greed);
    meta.shards += gain;
    saveMeta();
    if (clean) { addXp(Math.max(10, Math.round(P.xpNext * 0.25))); }
    S.announce = { text: clean ? 'FUGGITA PULITA' : 'FUGGITA', sub: '+' + gain + ' FRAMMENTI',
      col: clean ? '#ffe066' : '#9fd6ff', t: 2.4, max: 2.4 };
    popText(P.x, P.y - 24, '+' + gain, '#ffd76b');
    rings.push({ x: P.x, y: P.y, r: 8, grow: 300, maxR: 140, dmg: 0, hit: [],
      col: clean ? '#ffe066' : '#9fd6ff' });
    escape = null;
    escapeTimer = 95;
  }

  var duel = null;
  var duelTimer = 140;

  function clearFieldForDuel() {
    for (var i = 0; i < enemies.length; i++) {
      var e = enemies[i];
      if (e.dead) { continue; }
      e.dead = true;
      addDeathFx(e);
    }
    S.deadFlag = true;
    eproj = [];
    telegraphs = [];
  }

  function startDuel(forceType) {
    if (!arena || duel || escape) { return null; }
    var pool = STAGES[S.stage].pool;
    var type = forceType || pool[Math.floor(Math.random() * pool.length)];
    clearFieldForDuel();
    var cx = P.x + rand(-40, 40);
    var cy = P.y + rand(-40, 40);
    var spot = clampToArena(cx, cy, 200);
    var foe = spawnEnemyAt(spot.x, spot.y, type, 1);
    if (!foe) { return null; }
    var duelScale = 45 + S.t * 6;
    foe.hp = foe.maxHp * duelScale;
    foe.maxHp = foe.hp;
    foe.dmg = Math.round(foe.dmg * 1.35);
    foe.spd = foe.spd * 1.1;
    foe.elite = true;
    foe.duel = true;
    foe.xp = foe.xp * 6;
    foe.r = foe.r * 1.25;
    duel = { foe: foe, cx: spot.x, cy: spot.y, r: 210, minR: 74, shrink: 5.4, t: 0, hits: 0 };
    S.announce = { text: 'DUELO', sub: 'RESTA NEL CERCHIO', col: '#ff5c7a', t: 2.6, max: 2.6 };
    S.flash = Math.max(S.flash, 0.3);
    S.flashCol = '#ff5c7a';
    if (!S.shakeOff) { S.shake = Math.max(S.shake, 8); }
    rings.push({ x: spot.x, y: spot.y, r: 10, grow: 420, maxR: 220, dmg: 0, hit: [], col: '#ff5c7a' });
    sfx.boss();
    return duel;
  }

  function endDuel(win) {
    if (!duel) { return; }
    if (win) {
      var gain = Math.round(40 * metaMods().greed);
      meta.shards += gain;
      saveMeta();
      addXp(Math.max(12, Math.round(P.xpNext * 0.3)));
      S.announce = { text: 'DUELO VINTO', sub: '+' + gain + ' FRAMMENTI', col: '#ffe066',
        t: 2.4, max: 2.4 };
      popText(P.x, P.y - 24, '+' + gain, '#ffd76b');
      rings.push({ x: P.x, y: P.y, r: 8, grow: 320, maxR: 160, dmg: 0, hit: [], col: '#ffe066' });
    }
    duel = null;
    duelTimer = 140;
  }

  function updateDuel(dt) {
    if (!arena) { return; }
    if (!duel) {
      duelTimer -= dt;
      if (duelTimer <= 0 && S.mode === 'play' && !S.championAlive && !escape &&
        (!portal || portal.state === 'dormant')) {
        duelTimer = 140;
        startDuel();
      }
      return;
    }
    duel.t += dt;
    if (duel.r > duel.minR) { duel.r -= duel.shrink * dt; }
    var foe = duel.foe;
    if (!foe || foe.dead) { endDuel(true); return; }
    var dx = P.x - duel.cx, dy = P.y - duel.cy;
    var outside = dx * dx + dy * dy > duel.r * duel.r;
    if (outside) {
      duel.hits += dt;
      if (Math.random() < 0.2) { addParticle(P.x, P.y, '#ff5c7a', 110, 1); }
      if (P.invuln <= 0) {
        P.hp -= 13 * dt;
        if (P.hp <= 0) { P.hp = 0; endRun(false); }
      }
    }
  }

  function drawDuel() {
    if (!duel) { return; }
    var x = duel.cx - cam.x, y = duel.cy - cam.y;
    var pulse = 0.5 + 0.5 * Math.sin(S.t * 5);
    g2.globalAlpha = 0.30;
    g2.fillStyle = '#0a0408';
    g2.beginPath();
    g2.rect(0, 0, W, H);
    g2.arc(x, y, duel.r, 0, TAU, true);
    g2.fill();
    g2.globalAlpha = 0.75 + pulse * 0.25;
    g2.strokeStyle = '#ff5c7a';
    g2.lineWidth = 3;
    g2.beginPath(); g2.arc(x, y, duel.r, 0, TAU); g2.stroke();
    g2.lineWidth = 1;
    g2.globalAlpha = 0.4;
    g2.strokeStyle = '#ffd0d8';
    g2.beginPath(); g2.arc(x, y, duel.r - 7, 0, TAU); g2.stroke();
    g2.globalAlpha = 1;
  }

  var siege = null;
  var siegeTimer = 190;

  function startSiege() {
    if (!arena || siege || duel || escape) { return null; }
    var side = Math.floor(Math.random() * 4);
    var bx = 0, by = 0;
    if (side === 0) { bx = arena.x0 + 40; by = arena.y0 + arena.h * 0.5; }
    if (side === 1) { bx = arena.x1 - 40; by = arena.y0 + arena.h * 0.5; }
    if (side === 2) { bx = arena.x0 + arena.w * 0.5; by = arena.y0 + 40; }
    if (side === 3) { bx = arena.x0 + arena.w * 0.5; by = arena.y1 - 40; }
    var allies = [];
    for (var i = 0; i < 3; i++) {
      var off = (i - 1) * 46;
      allies.push({
        x: bx + (side < 2 ? 46 + (i % 2) * 22 : off),
        y: by + (side < 2 ? off : 46 + (i % 2) * 22),
        cd: 0.4 + i * 0.2
      });
    }
    siege = { t: 42, max: 42, integrity: 100, bx: bx, by: by, allies: allies, shots: 0, hits: 0 };
    S.announce = { text: 'ASSEDIO', sub: 'TENI LA BRECCIA', col: '#ffb347', t: 2.8, max: 2.8 };
    S.flash = Math.max(S.flash, 0.26);
    S.flashCol = '#ffb347';
    if (!S.shakeOff) { S.shake = Math.max(S.shake, 7); }
    rings.push({ x: bx, y: by, r: 12, grow: 340, maxR: 170, dmg: 0, hit: [], col: '#ffb347' });
    sfx.boss();
    return siege;
  }

  function endSiege(win) {
    if (!siege) { return; }
    if (win) {
      var gain = Math.round(70 * metaMods().greed);
      meta.shards += gain;
      saveMeta();
      addXp(Math.max(14, Math.round(P.xpNext * 0.35)));
      S.announce = { text: 'BRECCIA TENUTA', sub: '+' + gain + ' FRAMMENTI', col: '#ffe066',
        t: 2.6, max: 2.6 };
      popText(P.x, P.y - 24, '+' + gain, '#ffd76b');
      rings.push({ x: P.x, y: P.y, r: 8, grow: 320, maxR: 150, dmg: 0, hit: [], col: '#ffe066' });
    } else {
      S.announce = { text: 'BRECCIA CADUTA', sub: 'NE ARRIVANO ALTRI', col: '#ff5c7a',
        t: 2.6, max: 2.6 };
      for (var i = 0; i < 6; i++) {
        var a = (i / 6) * TAU;
        var e = spawnEnemyAt(siege.bx + Math.cos(a) * 70, siege.by + Math.sin(a) * 70,
          pickEnemyType(), 1.2 + S.t / 200);
        if (e) { e.elite = true; e.hp *= 3; e.maxHp = e.hp; }
      }
      S.flash = Math.max(S.flash, 0.3);
      S.flashCol = '#ff2b4d';
    }
    siege = null;
    siegeTimer = 190;
  }

  function updateSiege(dt) {
    if (!arena) { return; }
    if (!siege) {
      siegeTimer -= dt;
      if (siegeTimer <= 0 && S.mode === 'play' && !S.championAlive && !escape && !duel &&
        (!portal || portal.state === 'dormant')) {
        siegeTimer = 190;
        startSiege();
      }
      return;
    }
    siege.t -= dt;
    var i, al;
    for (i = 0; i < siege.allies.length; i++) {
      al = siege.allies[i];
      al.cd -= dt;
      if (al.cd > 0) { continue; }
      al.cd = 0.85;
      var best = null, bestD = 320 * 320;
      for (var j = 0; j < enemies.length; j++) {
        var en = enemies[j];
        if (en.dead) { continue; }
        var dx = en.x - siege.bx, dy = en.y - siege.by;
        var d2 = dx * dx + dy * dy;
        if (d2 < bestD) { bestD = d2; best = en; }
      }
      if (!best) { continue; }
      siege.shots++;
      var dmg = 16 + S.t * 0.55;
      damageEnemy(best, dmg, al.x, al.y, '#ffe066');
      for (var k = 0; k < 4; k++) {
        var t2 = k / 3;
        parts.push({
          x: al.x + (best.x - al.x) * t2, y: al.y + (best.y - al.y) * t2,
          vx: 0, vy: 0, life: 0.12, max: 0.12, col: k % 2 ? '#ffffff' : '#ffe066',
          size: 1.8, w: 1.2, h: 1.2, drag: 1
        });
      }
      if (parts.length > 420) { parts.splice(0, parts.length - 420); }
    }
    var breachHits = 0;
    for (i = 0; i < enemies.length; i++) {
      var eu = enemies[i];
      if (eu.dead) { continue; }
      var bx2 = eu.x - siege.bx, by2 = eu.y - siege.by;
      if (bx2 * bx2 + by2 * by2 < 78 * 78) {
        breachHits++;
        siege.integrity -= 7 * dt;
      }
    }
    if (siege.integrity <= 0) { endSiege(false); return; }
    if (siege.t <= 0) { endSiege(true); }
  }

  function drawSiege() {
    if (!siege) { return; }
    var bx = siege.bx - cam.x, by = siege.by - cam.y;
    var pulse = 0.5 + 0.5 * Math.sin(S.t * 4);
    g2.globalAlpha = 0.18 + pulse * 0.12;
    g2.fillStyle = '#ffb347';
    g2.beginPath(); g2.arc(bx, by, 78, 0, TAU); g2.fill();
    g2.globalAlpha = 0.8;
    g2.strokeStyle = 'rgba(255,179,71,' + (0.5 + pulse * 0.4) + ')';
    g2.lineWidth = 2;
    g2.beginPath(); g2.arc(bx, by, 78, 0, TAU); g2.stroke();
    g2.lineWidth = 1;
    g2.globalAlpha = 1;
    g2.fillStyle = '#3a2f22';
    g2.fillRect(bx - 8, by - 26, 16, 30);
    g2.fillStyle = '#ffb347';
    g2.fillRect(bx - 10, by - 30, 20, 6);
    g2.fillStyle = '#5c4320';
    g2.fillRect(bx - 14, by - 2, 28, 8);
    for (var i = 0; i < siege.allies.length; i++) {
      var al = siege.allies[i];
      var ax = al.x - cam.x, ay = al.y - cam.y;
      g2.fillStyle = 'rgba(0,0,0,0.35)';
      g2.fillRect(ax - 6, ay + 6, 12, 4);
      g2.fillStyle = '#3f5a8a';
      g2.fillRect(ax - 4, ay - 12, 8, 16);
      g2.fillStyle = '#cfe0ff';
      g2.fillRect(ax - 3, ay - 18, 6, 6);
      g2.fillStyle = '#c9a06a';
      g2.fillRect(ax + 4, ay - 14, 2, 12);
      g2.fillStyle = '#ffe066';
      g2.fillRect(ax + 3, ay - 12, 4, 1);
    }
  }

  function drawEscape() {
    if (!escape) { return; }
    var band = 26;
    var x0 = 0, y0 = 0, x1 = 0, y1 = 0;
    if (escape.dir === 0 || escape.dir === 1) {
      var sx = escape.pos - cam.x;
      var dir = escape.dir === 0 ? 1 : -1;
      x0 = sx; x1 = sx + band * dir;
      y0 = 0; y1 = H;
      var g3 = g2.createLinearGradient(x0, 0, x1, 0);
      g3.addColorStop(0, 'rgba(255,224,102,0.9)');
      g3.addColorStop(1, 'rgba(60,20,0,0)');
      g2.fillStyle = g3;
      g2.fillRect(Math.min(x0, x1), 0, Math.abs(x1 - x0) + 40, H);
      g2.fillStyle = '#e8ffc0';
      g2.fillRect(sx - 1, 0, 2, H);
    } else {
      var sy = escape.pos - cam.y;
      var diry = escape.dir === 2 ? 1 : -1;
      y0 = sy; y1 = sy + band * diry;
      var g4 = g2.createLinearGradient(0, y0, 0, y1);
      g4.addColorStop(0, 'rgba(255,224,102,0.9)');
      g4.addColorStop(1, 'rgba(60,20,0,0)');
      g2.fillStyle = g4;
      g2.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0) + 40);
      g2.fillStyle = '#e8ffc0';
      g2.fillRect(0, sy - 1, W, 2);
    }
    var pulse = 0.5 + 0.5 * Math.sin(S.t * 8);
    g2.globalAlpha = 0.25 + pulse * 0.25;
    g2.fillStyle = '#ffe066';
    if (escape.dir === 0 || escape.dir === 1) {
      g2.fillRect(Math.min(x0, x1) - 6, 0, Math.abs(x1 - x0) + 52, H);
    } else {
      g2.fillRect(0, Math.min(y0, y1) - 6, W, Math.abs(y1 - y0) + 52);
    }
    g2.globalAlpha = 1;
    var flow = (S.t * 90) % 70;
    g2.globalAlpha = 0.55;
    g2.fillStyle = '#fff6d0';
    if (escape.dir === 0 || escape.dir === 1) {
      var cxp = escape.pos - cam.x + (escape.dir === 0 ? 46 : -46);
      for (var cvy = -30 + flow; cvy < H + 30; cvy += 70) {
        var cd = escape.dir === 0 ? -1 : 1;
        g2.beginPath();
        g2.moveTo(cxp + cd * 16, cvy);
        g2.lineTo(cxp - cd * 6, cvy - 13);
        g2.lineTo(cxp - cd * 6, cvy + 13);
        g2.closePath();
        g2.fill();
      }
    } else {
      var cyp = escape.pos - cam.y + (escape.dir === 2 ? 46 : -46);
      for (var cvx = -30 + flow; cvx < W + 30; cvx += 70) {
        var cd2 = escape.dir === 2 ? -1 : 1;
        g2.beginPath();
        g2.moveTo(cvx, cyp + cd2 * 16);
        g2.lineTo(cvx - 13, cyp - cd2 * 6);
        g2.lineTo(cvx + 13, cyp - cd2 * 6);
        g2.closePath();
        g2.fill();
      }
    }
    g2.globalAlpha = 1;
  }

  function drawArenaVoid() {
    if (!arena) { return; }
    var sx0 = arena.x0 - cam.x, sy0 = arena.y0 - cam.y;
    var sx1 = arena.x1 - cam.x, sy1 = arena.y1 - cam.y;
    g2.fillStyle = '#05070d';
    if (sy0 > 0) { g2.fillRect(0, 0, W, sy0); }
    if (sy1 < H) { g2.fillRect(0, sy1, W, H - sy1); }
    if (sx0 > 0) { g2.fillRect(0, 0, sx0, H); }
    if (sx1 < W) { g2.fillRect(sx1, 0, W - sx1, H); }
  }

  function drawArenaProps() {
    if (!arena) { return; }
    var st = STAGES[S.stage];
    var def = arena.def;
    var pulse = 0.5 + 0.5 * Math.sin(S.t * 2.2);
    for (var i = 0; i < arena.props.length; i++) {
      var pr = arena.props[i];
      var x = pr.x - cam.x, y = pr.y - cam.y;
      if (x < -70 || y < -90 || x > W + 70 || y > H + 90) { continue; }
      var sc = pr.s;
      g2.fillStyle = 'rgba(0,0,0,0.34)';
      g2.fillRect(x - 9 * sc, y + 5 * sc, 20 * sc, 5 * sc);
      if (def.prop === 'spike') {
        g2.fillStyle = st.propDark;
        g2.fillRect(x - 3 * sc, y - 18 * sc, 6 * sc, 22 * sc);
        g2.fillStyle = st.propLight;
        g2.fillRect(x - 1, y - 24 * sc, 2 * sc, 8 * sc);
        g2.fillRect(x - 6 * sc, y - 10 * sc, 4 * sc, 2 * sc);
      } else if (def.prop === 'crystal') {
        g2.fillStyle = st.propDark;
        g2.fillRect(x - 6 * sc, y - 12 * sc, 12 * sc, 16 * sc);
        g2.globalAlpha = 0.5 + pulse * 0.4;
        g2.fillStyle = '#9dff9a';
        g2.fillRect(x - 3 * sc, y - 18 * sc, 6 * sc, 22 * sc);
        g2.globalAlpha = 1;
      } else if (def.prop === 'pillar') {
        g2.fillStyle = st.propDark;
        g2.fillRect(x - 7 * sc, y - 30 * sc, 14 * sc, 34 * sc);
        g2.fillStyle = st.propLight;
        g2.fillRect(x - 9 * sc, y - 34 * sc, 18 * sc, 6 * sc);
        g2.fillStyle = 'rgba(200,240,255,0.5)';
        g2.fillRect(x - 2 * sc, y - 26 * sc, 3 * sc, 12 * sc);
      } else if (def.prop === 'brazier') {
        g2.fillStyle = st.propDark;
        g2.fillRect(x - 2 * sc, y - 12 * sc, 4 * sc, 14 * sc);
        g2.fillRect(x - 7 * sc, y - 16 * sc, 14 * sc, 5 * sc);
        g2.globalAlpha = 0.6 + pulse * 0.4;
        g2.fillStyle = '#b58bff';
        g2.fillRect(x - 3 * sc, y - 24 * sc - pulse * 3, 6 * sc, 7 * sc);
        g2.globalAlpha = 1;
      } else {
        g2.fillStyle = st.propDark;
        g2.fillRect(x - 2, y - 18 * sc, 3, 20 * sc);
        g2.fillStyle = st.propLight;
        g2.fillRect(x - 6 * sc, y - 20 * sc, 5 * sc, 3 * sc);
        g2.fillRect(x + 2 * sc, y - 15 * sc, 5 * sc, 3 * sc);
      }
    }
  }

  function drawArenaWalls() {
    if (!arena) { return; }
    var st = STAGES[S.stage];
    var sx0 = arena.x0 - cam.x, sy0 = arena.y0 - cam.y;
    var sx1 = arena.x1 - cam.x, sy1 = arena.y1 - cam.y;
    var t = 9;
    g2.fillStyle = st.propDark;
    if (sy0 > -t) { g2.fillRect(0, sy0 - t, W, t); }
    if (sy1 < H + t) { g2.fillRect(0, sy1, W, t); }
    if (sx0 > -t) { g2.fillRect(sx0 - t, 0, t, H); }
    if (sx1 < W + t) { g2.fillRect(sx1, 0, t, H); }
    g2.fillStyle = st.accent;
    g2.globalAlpha = 0.55;
    if (sy0 > -t && sy0 < H) { g2.fillRect(0, sy0 - 2, W, 2); }
    if (sy1 < H + t && sy1 > 0) { g2.fillRect(0, sy1, W, 2); }
    if (sx0 > -t && sx0 < W) { g2.fillRect(sx0 - 2, 0, 2, H); }
    if (sx1 < W + t && sx1 > 0) { g2.fillRect(sx1, 0, 2, H); }
    g2.globalAlpha = 1;
    var step = 120;
    for (var wx = Math.ceil(arena.x0 / step) * step; wx < arena.x1; wx += step) {
      var px = wx - cam.x;
      if (px < -10 || px > W + 10) { continue; }
      g2.fillStyle = st.propLight;
      g2.fillRect(px - 3, sy0 - 14, 6, 14);
      g2.fillRect(px - 3, sy1, 6, 14);
    }
  }

  function drawArenaFeature() {
    if (!arena) { return; }
    var f = arena.feature;
    var x = f.x - cam.x, y = f.y - cam.y;
    if (x < -f.r * 2 || y < -f.r * 2 || x > W + f.r * 2 || y > H + f.r * 2) { return; }
    var col = ZONE_COL[f.kind] || '#ffd76b';
    var pulse = 0.5 + 0.5 * Math.sin(S.t * 2.6);
    var live = (f.kind === 'totem' && S.zoneBuff) || (f.kind === 'fel' && S.zoneBurn) ||
      (f.kind === 'ice' && S.zoneSlow) || (f.kind === 'curse' && S.zoneCurse) ||
      (f.kind === 'marsh' && S.zoneSlow) || (f.kind === 'moon' && S.zoneMoon) ||
      (f.kind === 'blight' && S.zoneBlight) || (f.kind === 'gust' && S.zoneGust);
    g2.globalAlpha = 0.12 + pulse * 0.1 + (live ? 0.12 : 0);
    g2.fillStyle = col;
    g2.beginPath(); g2.arc(x, y, f.r, 0, TAU); g2.fill();
    g2.globalAlpha = 0.65;
    g2.strokeStyle = col;
    g2.lineWidth = 2;
    g2.beginPath(); g2.arc(x, y, f.r, 0, TAU); g2.stroke();
    g2.lineWidth = 1;
    g2.globalAlpha = 0.45 + pulse * 0.3;
    g2.beginPath(); g2.arc(x, y, f.r * 0.62, S.t * 0.9, S.t * 0.9 + TAU * 0.6); g2.stroke();
    g2.globalAlpha = 1;
    if (f.kind === 'totem') {
      g2.fillStyle = '#5a3a1a';
      g2.fillRect(x - 5, y - 34, 10, 36);
      g2.fillStyle = col;
      g2.fillRect(x - 9, y - 40, 18, 8);
      g2.fillRect(x - 3, y - 30, 6, 6);
      g2.globalAlpha = 0.5 + pulse * 0.4;
      g2.fillRect(x - 2, y - 52 - pulse * 4, 4, 10);
      g2.globalAlpha = 1;
    } else if (f.kind === 'fel') {
      for (var r = 0; r < 4; r++) {
        var a0 = (r / 4) * TAU + S.t * 0.4;
        g2.fillStyle = col;
        g2.fillRect(x + Math.cos(a0) * f.r * 0.5 - 2, y + Math.sin(a0) * f.r * 0.5 - 1, 5, 3);
      }
      g2.fillStyle = 'rgba(10,20,8,0.8)';
      g2.fillRect(x - 20, y - 4, 40, 8);
    } else if (f.kind === 'ice') {
      g2.strokeStyle = 'rgba(220,245,255,0.7)';
      for (var c2 = 0; c2 < 5; c2++) {
        var ca = (c2 / 5) * TAU;
        g2.beginPath();
        g2.moveTo(x, y);
        g2.lineTo(x + Math.cos(ca) * f.r * 0.9, y + Math.sin(ca) * f.r * 0.9);
        g2.stroke();
      }
    } else if (f.kind === 'curse') {
      for (var k2 = 0; k2 < 6; k2++) {
        var ka2 = (k2 / 6) * TAU - S.t * 0.5;
        g2.fillStyle = col;
        g2.fillRect(x + Math.cos(ka2) * f.r * 0.8 - 1, y + Math.sin(ka2) * f.r * 0.8 - 3, 2, 6);
      }
    } else if (f.kind === 'marsh') {
      g2.globalAlpha = 0.5;
      g2.fillStyle = '#2f6d6a';
      g2.beginPath(); g2.arc(x, y, f.r * 0.8, 0, TAU); g2.fill();
      g2.globalAlpha = 1;
    } else if (f.kind === 'moon') {
      var mr = f.r * 0.78;
      g2.globalAlpha = 0.55;
      g2.fillStyle = '#5fb8e8';
      g2.beginPath(); g2.arc(x, y, mr, 0, TAU); g2.fill();
      g2.globalAlpha = 0.85;
      g2.fillStyle = '#a9dcff';
      g2.beginPath(); g2.arc(x, y, mr * 0.74, 0, TAU); g2.fill();
      g2.globalAlpha = 1;
      g2.fillStyle = '#eafcff';
      for (var mi = 0; mi < 7; mi++) {
        var ma = (mi / 7) * TAU + S.t * 0.32;
        var md = mr * (0.32 + 0.16 * Math.sin(S.t * 1.3 + mi));
        g2.globalAlpha = 0.5 + 0.5 * Math.sin(S.t * 2.2 + mi);
        g2.fillRect(x + Math.cos(ma) * md - 1, y + Math.sin(ma) * md - 1, 3, 3);
      }
      g2.globalAlpha = 1;
      g2.fillStyle = '#f6fdff';
      var mx0 = x + 4, my0 = y - mr - 20 + Math.sin(S.t * 1.4) * 2;
      g2.fillRect(mx0, my0, 12, 12);
      g2.fillStyle = '#bfe9ff';
      g2.fillRect(mx0 + 5, my0, 7, 12);
      g2.fillStyle = '#f6fdff';
      g2.globalAlpha = 0.45 + pulse * 0.3;
      g2.fillRect(mx0 + 2, my0 + 14, 8, 3);
      g2.fillRect(mx0 + 4, my0 + 19, 4, 2);
      g2.globalAlpha = 1;
    } else if (f.kind === 'gust') {
      var gr = f.r * 0.86;
      var gph = f.ph || 0;
      g2.globalAlpha = 0.26;
      g2.fillStyle = '#4a3a24';
      g2.beginPath(); g2.arc(x, y, gr, 0, TAU); g2.fill();
      for (var gi = 0; gi < 5; gi++) {
        var ga2 = S.t * 0.62 + gph + gi * 0.9;
        var grr = gr * (0.28 + gi * 0.14);
        g2.globalAlpha = 0.42 - gi * 0.05;
        g2.fillStyle = gi % 2 ? '#ffe2a8' : '#d8b878';
        for (var gg = 0; gg < 9; gg++) {
          var gaa = ga2 + (gg / 9) * TAU;
          g2.fillRect(Math.round(x + Math.cos(gaa) * grr), Math.round(y + Math.sin(gaa) * grr),
            Math.round(5 - gi * 0.5), 2);
        }
      }
      g2.globalAlpha = 0.55;
      g2.fillStyle = '#ffe2a8';
      for (var gs = 0; gs < 7; gs++) {
        var gsa = S.t * 1.4 + gs * 0.9 + gph;
        var gsr = gr * (0.15 + 0.75 * (0.5 + 0.5 * Math.sin(S.t * 0.9 + gs)));
        g2.fillRect(Math.round(x + Math.cos(gsa) * gsr), Math.round(y + Math.sin(gsa) * gsr), 6, 2);
      }
      g2.globalAlpha = 1;
    } else if (f.kind === 'blight') {
      var br = f.r * 0.84;
      g2.globalAlpha = 0.5;
      g2.fillStyle = '#3d5416';
      g2.beginPath(); g2.arc(x, y, br, 0, TAU); g2.fill();
      g2.globalAlpha = 0.80;
      g2.fillStyle = '#7ea832';
      g2.beginPath(); g2.arc(x, y, br * 0.72, 0, TAU); g2.fill();
      g2.globalAlpha = 1;
      for (var bi2 = 0; bi2 < 11; bi2++) {
        var ba2 = (bi2 / 11) * TAU + S.t * 0.5 + Math.sin(S.t + bi2) * 0.3;
        var bd2 = br * (0.18 + 0.62 * ((bi2 * 37) % 11) / 11);
        var bx2 = x + Math.cos(ba2) * bd2;
        var by2 = y + Math.sin(ba2) * bd2;
        var bs2 = 2 + ((bi2 * 13) % 3);
        g2.globalAlpha = 0.45 + 0.4 * Math.sin(S.t * 2.6 + bi2);
        g2.fillStyle = bi2 % 3 === 0 ? '#d8ff8a' : '#a8e04a';
        g2.fillRect(bx2 - bs2 / 2, by2 - bs2 / 2, bs2, bs2);
      }
      g2.globalAlpha = 1;
      for (var bv = 0; bv < 4; bv++) {
        var vb = (S.t * 0.7 + bv * 0.25) % 1;
        g2.globalAlpha = (1 - vb) * 0.45;
        g2.fillStyle = '#d8ff8a';
        g2.fillRect(x - 14 + bv * 9, y - vb * 34, 3, 3);
      }
      g2.globalAlpha = 1;
      g2.fillStyle = 'rgba(20,32,8,0.55)';
      g2.beginPath(); g2.arc(x, y, br * 0.22, 0, TAU); g2.fill();
    }
  }

  function drawTiles() {
    var st = STAGES[S.stage];
    g2.fillStyle = st.floor;
    g2.fillRect(0, 0, W, H);
    var x0 = Math.floor(cam.x / TILE) - 1;
    var y0 = Math.floor(cam.y / TILE) - 1;
    var cols = Math.ceil(W / TILE) + 3;
    var rows = Math.ceil(H / TILE) + 3;
    var world = S.runMode === 'endless' ? (S.stage % STAGES.length) : S.stage;
    for (var ty = 0; ty < rows; ty++) {
      for (var tx = 0; tx < cols; tx++) {
        var gx = x0 + tx, gy = y0 + ty;
        var h = hash2(gx, gy);
        var sx = Math.round(gx * TILE - cam.x);
        var sy = Math.round(gy * TILE - cam.y);

        g2.fillStyle = h > 0.5 ? st.tile : st.tileDim;
        g2.fillRect(sx, sy, TILE, TILE);
        if (h > 0.72) {
          g2.fillStyle = st.tileDim;
          g2.fillRect(sx + 8, sy + 12, 18, 4);
          g2.fillRect(sx + 30, sy + 40, 14, 3);
          g2.fillRect(sx + 16, sy + 62, 22, 3);
        } else if (h < 0.28) {
          g2.fillStyle = st.tile;
          g2.fillRect(sx + 14, sy + 26, 16, 4);
          g2.fillRect(sx + 34, sy + 54, 12, 3);
        }
        var lm = hash2(gx * 31 + 5, gy * 37 + 11);
        if (lm > 0.955) { tileLandmark(world, sx + TILE / 2, sy + TILE / 2, lm, st); }
        g2.fillStyle = 'rgba(0,0,0,0.16)';
        g2.fillRect(sx, sy + TILE - 1, TILE, 1);
        g2.fillRect(sx + TILE - 1, sy, 1, TILE);

        var d = hash2(gx * 7 + 11, gy * 13 + 5);
        if (world === 0) {
          if (d > 0.62) { tileCrack(gx, gy, sx, sy, 'rgba(0,0,0,0.30)'); }
          tilePebbles(gx, gy, sx, sy, st.propDark, st.propLight);
          if (d < 0.16) { tileGrass('rgba(150,170,70,0.35)', sx, sy, gx, gy); }
        } else if (world === 1) {
          if (d > 0.7) { tileCrack(gx, gy, sx, sy, 'rgba(0,0,0,0.4)'); }
          tilePebbles(gx, gy, sx, sy, st.propDark, st.propLight);
          if (d < 0.2) {
            g2.fillStyle = 'rgba(124,235,58,0.22)';
            g2.fillRect(sx + 20 + Math.floor(d * 120), sy + 18, 2, 4);
            g2.fillStyle = 'rgba(124,235,58,0.10)';
            g2.fillRect(sx + 16, sy + 12, 12, 12);
          }
        } else if (world === 2) {
          g2.fillStyle = 'rgba(200,235,255,0.05)';
          g2.fillRect(sx + 2, sy + 2, TILE - 6, TILE - 6);
          if (d > 0.6) { tileCrack(gx, gy, sx, sy, 'rgba(150,220,255,0.22)'); }
          if (d < 0.2) {
            g2.fillStyle = 'rgba(230,246,255,0.55)';
            g2.fillRect(sx + 26, sy + 22, 3, 3);
            g2.fillRect(sx + 30, sy + 25, 2, 2);
          }
        } else if (world === 3) {
          if (d > 0.55) { tileCrack(gx, gy, sx, sy, 'rgba(0,0,0,0.36)'); }
          if (d < 0.22) {
            g2.fillStyle = 'rgba(181,139,255,0.20)';
            g2.fillRect(sx + 18, sy + 20, 6, 2);
            g2.fillRect(sx + 24, sy + 22, 3, 2);
          }
          tilePebbles(gx, gy, sx, sy, st.propDark, 'rgba(181,139,255,0.25)');
        } else {
          if (d > 0.6) { tileCrack(gx, gy, sx, sy, 'rgba(0,0,0,0.35)'); }
          if (d < 0.26) {
            g2.fillStyle = 'rgba(60,150,150,0.28)';
            g2.fillRect(sx + 12, sy + 26, 20, 6);
            g2.fillStyle = 'rgba(120,220,210,0.20)';
            g2.fillRect(sx + 15, sy + 27, 12, 2);
          }
          if (d > 0.86) { tileGrass('rgba(120,220,210,0.30)', sx, sy, gx, gy); }
        }
      }
    }
  }

  function drawEnemy(e) {
    var sx = e.x - cam.x + (e.rx || 0), sy = e.y - cam.y + (e.ry || 0);
    if (sx < -100 || sy < -100 || sx > W + 100 || sy > H + 100) { return; }
    var a = ENEMY_ART[e.art];
    if (!a) { return; }

    g2.fillStyle = 'rgba(6,5,12,0.38)';
    g2.beginPath();
    g2.arc(sx, sy + e.r * 0.55, e.r * 0.95, 0, TAU);
    g2.fill();

    var step = ART * (a.scale || 1);
    var w = a.w * step;
    var h = a.h * step;
    var ox = Math.round((sx - w / 2) / ART) * ART;
    var oy = Math.round((sy - h / 2 + e.r * 0.5) / ART) * ART;
    var stride = Math.floor((e.wob || 0) * 1.5) % 2 === 1;
    var photo = enemyPhoto(e.art);
    if (photo) {
      var ph = e.r * 3.1 * (e.artMul || 1);
      var pw = ph * (photo.width / photo.height);
      var pox = Math.round((sx - pw / 2) / ART) * ART;
      var poy = Math.round((sy - ph / 2 + e.r * 0.5) / ART) * ART;
      var flat = null;
      var anim = (!flat && e.boss && champAnimReady[e.champion]) ? champAnimImg[e.champion] : null;
      if (anim) {
        var cframe = CHAMP_ANIM.frame[e.champion] || 192;
        if (e.atk > 0 && champAtkReady[e.champion]) {
          var amax = CHAMP_ATK.cols - 1;
          var ap = clamp((CHAMP_ATK.hold - e.atk) / CHAMP_ATK.hold, 0, 0.999);
          var acol2 = Math.min(amax, Math.floor(ap * CHAMP_ATK.cols));
          g2.drawImage(champAtkImg[e.champion], acol2 * cframe, 0, cframe, cframe, pox, poy, pw, ph);
        } else {
          var ccol = Math.floor(S.t * CHAMP_ANIM.fps + (e.wob || 0)) % CHAMP_ANIM.cols;
          g2.drawImage(anim, ccol * cframe, 0, cframe, cframe, pox, poy, pw, ph);
        }
      } else if (!flat && !e.boss && e.atk > 0 && atkReady[e.art]) {
        var acol = Math.min(ENEMY_ATK.cols - 1,
          Math.floor((ENEMY_ATK.hold - e.atk) / ENEMY_ATK.hold * ENEMY_ATK.cols));
        g2.drawImage(atkImg[e.art], acol * photo.width, 0, photo.width, photo.height,
          pox, poy, pw, ph);
      } else if (!flat && !e.boss && walkReady[e.art]) {
        var wcol = Math.floor(S.t * ENEMY_WALK.fps + (e.wob || 0)) % ENEMY_WALK.cols;
        g2.drawImage(walkImg[e.art], wcol * photo.width, 0, photo.width, photo.height,
          pox, poy, pw, ph);
      } else {
        g2.drawImage(photo, pox, poy, pw, ph);
      }
      if (e.flash > 0 && enemyPhotoFlat[e.art]) {
        g2.globalAlpha = 0.45;
        g2.drawImage(enemyPhotoFlat[e.art], pox, poy, pw, ph);
        g2.globalAlpha = 1;
      }
    } else {
      var img = (stride && enemyCanvasB[e.art]) || enemyCanvas[e.art];
      if (img) { g2.drawImage(img, ox, oy, w, h); }
      if (e.flash > 0) {
        var wht = (stride && enemyWhiteB[e.art]) || enemyWhite[e.art];
        if (wht) {
          g2.globalAlpha = 0.42;
          g2.drawImage(wht, ox, oy, w, h);
          g2.globalAlpha = 1;
        }
      }
    }

    if (e.elite) {
      g2.strokeStyle = S.colorblind ? 'rgba(120,200,255,0.85)' : 'rgba(255,215,107,0.75)';
      g2.lineWidth = 2;
      g2.beginPath();
      g2.arc(sx, sy, e.r + 5, 0, TAU);
      g2.stroke();
      g2.fillStyle = S.colorblind ? '#78c8ff' : '#ffd76b';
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

  function drawEvoHalo(x, y, r) {
    g2.globalAlpha = 0.55;
    g2.strokeStyle = '#ffd76b';
    g2.lineWidth = 1;
    g2.beginPath(); g2.arc(x, y, r + 3, 0, TAU); g2.stroke();
    g2.globalAlpha = 0.9;
    for (var i = 0; i < 3; i++) {
      var a = (S.t * 4.2) + (i / 3) * TAU;
      g2.fillStyle = i % 2 ? '#fff2bf' : '#ffd76b';
      g2.fillRect(x + Math.cos(a) * (r + 6) - 1, y + Math.sin(a) * (r + 6) - 1, 2, 2);
    }
    g2.globalAlpha = 1;
  }

  function drawHero() {
    if (P.invuln > 0 && (Math.floor(P.invuln * 18) % 2 === 0)) { return; }
    var cx = P.x - cam.x;
    var cy = P.y - cam.y;

    g2.fillStyle = 'rgba(6,8,16,0.42)';
    g2.beginPath(); g2.arc(cx, cy + 13, 15, 0, TAU); g2.fill();

    var surge = Math.max(S.levelSurge || 0, (S.ascendFlash || 0) * 1.2);
    if (surge > 0) {
      var sk = clamp(surge / 0.5, 0, 1);
      var scol = (S.ascendFlash || 0) > 0 ? '#b58bff' : '#ffe066';
      g2.globalAlpha = 0.30 * sk;
      var aura = g2.createRadialGradient(cx, cy, 4, cx, cy, 40 + (1 - sk) * 30);
      aura.addColorStop(0, scol);
      aura.addColorStop(1, 'rgba(0,0,0,0)');
      g2.fillStyle = aura;
      g2.beginPath(); g2.arc(cx, cy, 40 + (1 - sk) * 30, 0, TAU); g2.fill();
      g2.globalAlpha = 1;
    }

    g2.fillStyle = 'rgba(124,235,58,0.09)';
    g2.beginPath(); g2.arc(cx, cy, 24, 0, TAU); g2.fill();

    var swing = P.swing || 0;
    var lunge = swing > 0 ? Math.round(Math.sin((swing / 0.22) * Math.PI) * 4) * (P.face || 1) : 0;
    var w = HERO_W * SPRITE_SCALE;
    var h = HERO_H * SPRITE_SCALE;
    var ox = Math.round((cx - w / 2 + lunge) / ART) * ART;
    var oy = Math.round((cy - h / 2 + SPRITE_SCALE * 3) / ART) * ART;
    var ph2 = 62, pw2 = ph2;
    var px2 = Math.round(cx - pw2 / 2 + lunge);
    var py2 = Math.round(cy - ph2 + 42);
    if (heroAnimReady) {
      var cell = heroAnimCell();
      var src = heroAnimSource(cell);
      if (P.face < 0) {
        g2.save();
        g2.translate(px2 * 2 + pw2, 0);
        g2.scale(-1, 1);
        g2.drawImage(heroAnimSheet, src.sx, src.sy, src.sw, src.sh, px2, py2, pw2, ph2);
        g2.restore();
      } else {
        g2.drawImage(heroAnimSheet, src.sx, src.sy, src.sw, src.sh, px2, py2, pw2, ph2);
      }
    } else {
      var photo = heroSprite(62);
      if (photo) {
        var ph3 = 62, pw3 = Math.round(ph3 * (photo.width / photo.height));
        var px3 = Math.round(cx - pw3 / 2 + lunge);
        if (P.face < 0) {
          g2.save();
          g2.translate(px3 * 2 + pw3, 0);
          g2.scale(-1, 1);
          g2.drawImage(photo, px3, py2, pw3, ph3);
          g2.restore();
        } else {
          g2.drawImage(photo, px3, py2, pw3, ph3);
        }
      } else {
        g2.drawImage(heroCanvas, ox, oy, w, h);
      }
    }

    if (swing > 0) {
      var t = 1 - swing / 0.22;
      var ang = (P.face < 0 ? Math.PI : 0) + (-0.9 + t * 1.9);
      var rad = 22 + t * 8;
      g2.globalAlpha = 0.55 * (1 - t);
      g2.strokeStyle = '#ceff82';
      g2.lineWidth = 3;
      g2.beginPath();
      g2.arc(cx + lunge, cy, rad, ang - 0.5, ang + 0.5);
      g2.stroke();
      g2.globalAlpha = 1;
    }
  }

  function drawNumbers() {
    for (var i = 0; i < dmgNumbers.length; i++) {
      var n = dmgNumbers[i];
      var a = clamp(n.life / 0.7, 0, 1);
      var str = n.txt ? n.txt : (n.crit ? n.val + '!' : String(n.val));
      var ax = Math.round((n.x - cam.x) / ART - textW(str) / 2);
      var ay = Math.round((n.y - cam.y) / ART);
      if (n.txt) {
        pxText(str, ax + 1, ay + 1, 'rgba(0,0,0,0.75)');
        pxText(str, ax, ay, n.col || '#ffffff');
      } else if (n.crit) {
        pxText(str, ax + 1, ay + 1, 'rgba(0,0,0,0.7)');
        pxText(str, ax, ay, a > 0.5 ? '#ffe066' : '#ffb340');
      } else {
        pxText(str, ax, ay, a > 0.6 ? '#ffffff' : '#9fd6ff');
      }
    }
  }

  var UI_ART = {
    plate: 'assets/ui/plate.png',
    plateGold: 'assets/ui/plate_gold.png',
    rail: 'assets/ui/rail.png',
    railHud: 'assets/ui/rail_hud.png'
  };
  var uiImg = {}, uiReady = {};

  function preloadUiArt() {
    if (typeof Image === 'undefined') { return; }
    for (var k in UI_ART) {
      (function (key) {
        var im = new Image();
        im.onload = function () {
          if (!im.width || !im.height) { return; }
          uiImg[key] = im;
          uiReady[key] = true;
        };
        im.src = UI_ART[key];
      })(k);
    }
  }

  function uiRail(x, y, w, h) {
    var im = uiReady.railHud ? uiImg.railHud : null;
    var capSrc = 6, cap = 3;
    if (!im || w < cap * 2 + 2) { return false; }
    var sh = im.height;
    var sw = im.width;
    g2.drawImage(im, 0, 0, capSrc, sh, x, y, cap, h);
    g2.drawImage(im, sw - capSrc, 0, capSrc, sh, x + w - cap, y, cap, h);
    g2.drawImage(im, capSrc, 0, sw - capSrc * 2, sh, x + cap, y, w - cap * 2, h);
    return true;
  }

  function hudFrame(x, y, w, h, fill, edge) {
    if (uiReady.railHud) {
      g2.fillStyle = 'rgba(4,6,12,0.62)';
      g2.fillRect(x - 1, y - 1, w + 2, h + 2);
      g2.fillStyle = fill || 'rgba(8,12,20,0.78)';
      g2.fillRect(x, y, w, h);
      uiRail(x, y, w, h);
      return;
    }
    g2.fillStyle = edge || 'rgba(120,150,200,0.30)';
    g2.fillRect(x - 1, y - 1, w + 2, h + 2);
    g2.fillStyle = fill || 'rgba(8,12,20,0.78)';
    g2.fillRect(x, y, w, h);
  }

  // Il lampo non copre piu il campo: si accende sui bordi dello schermo, cosi
  // l'onda di luce resta visibile ma Illidan e la mischia no.
  function drawScreenFlash() {
    if (!(S.flash > 0.01)) { return; }
    var k = Math.min(1, S.flash * 1.45);
    if (S.lowFx) { k *= 0.6; }
    var col = S.flashCol || '#ffffff';
    var steps = 5;
    var band = Math.max(30, Math.round(Math.min(AW, AH) * 0.20));
    for (var i = 0; i < steps; i++) {
      var t = i / steps;
      var th = Math.max(2, Math.round(band / steps));
      var alpha = 0.52 * k * (1 - t);
      g2.globalAlpha = alpha;
      g2.fillStyle = col;
      g2.fillRect(0, i * th, AW, th);
      g2.fillRect(0, AH - (i + 1) * th, AW, th);
      g2.fillRect(i * th, 0, th, AH);
      g2.fillRect(AW - (i + 1) * th, 0, th, AH);
    }
    g2.globalAlpha = 0.10 * k;
    g2.fillStyle = col;
    g2.fillRect(0, 0, AW, AH);
    g2.globalAlpha = 1;
  }

  function drawHud() {
    g2.setTransform(1, 0, 0, 1, 0, 0);

    var hpR = clamp(P.hp / P.maxHp, 0, 1);
    var barW = 62;

    hudFrame(3, 4, barW, 7, 'rgba(6,10,18,0.85)', 'rgba(90,120,170,0.35)');
    var hpInner = Math.round((barW - 6) * hpR);
    g2.fillStyle = hpR < 0.3 ? '#ff4560' : (hpR < 0.6 ? '#ffb340' : '#3ee06a');
    g2.fillRect(4, 5, hpInner, 5);
    g2.fillStyle = 'rgba(255,255,255,0.22)';
    g2.fillRect(4, 5, hpInner, 1);
    for (var hpTick = 1; hpTick < 4; hpTick++) {
      g2.fillStyle = 'rgba(0,0,0,0.30)';
      g2.fillRect(4 + Math.round((barW - 6) * (hpTick / 4)), 5, 1, 5);
    }
    var hpTxt = String(Math.max(0, Math.round(P.hp)));
    var hpTx = 5 + barW - 3 - textW(hpTxt);
    pxText(hpTxt, hpTx + 1, 7, 'rgba(0,0,0,0.65)');
    pxText(hpTxt, hpTx, 6, '#ffffff');

    hudFrame(3, 13, 26, 8, 'rgba(6,10,18,0.70)');
    pxText(atLevelCap() ? ('LV' + MAX_LEVEL + ' MAX') : ('LV' + P.lvl), 5, 15,
      atLevelCap() ? '#ffd76b' : '#cfe0ff');
    if ((P.ascend || 0) > 0) {
      var ascTxt = 'ASC ' + P.ascend;
      pxText(ascTxt, Math.round(AW - 5 - textW(ascTxt)), 15, '#b58bff');
    }

    var kt = String(S.kills);
    var kw = textW(kt) + 16;
    hudFrame(AW - kw - 3, 13, kw, 8, 'rgba(6,10,18,0.70)');
    g2.fillStyle = '#e8e2d0';
    g2.fillRect(AW - kw + 2, 15, 4, 3);
    g2.fillRect(AW - kw + 3, 18, 2, 2);
    pxText(kt, AW - kw + 9, 15, '#e8e2d0');

    var tt = fmtTime(S.t);
    var tw2 = textW(tt, 1) + 12;
    hudFrame(Math.round(AW / 2 - tw2 / 2), 2, tw2, 11, 'rgba(6,10,18,0.80)', 'rgba(255,215,107,0.35)');
    pxText(tt, Math.round(AW / 2 - textW(tt, 1) / 2), 5, '#ffe9b0');

    var xpW = Math.round(AW * clamp(P.xp / P.xpNext, 0, 1));
    g2.fillStyle = 'rgba(6,10,18,0.9)';
    g2.fillRect(0, 0, AW, 2);
    g2.fillStyle = '#4ad9ff';
    g2.fillRect(0, 0, xpW, 2);
    g2.fillStyle = 'rgba(255,255,255,0.35)';
    g2.fillRect(0, 0, xpW, 1);

    if (S.announce && (S.announce.text || S.announce.sub)) {
      var an = S.announce;
      var anAge = an.max - an.t;
      var anA = Math.min(1, anAge / 0.22, an.t / 0.55);
      var ty0 = Math.round(AH * 0.27);
      var tScale = 2;
      while (tScale > 1 && textW(an.text, tScale) > AW - 24) { tScale--; }
      var tstr = cutText(an.text, AW - 24, tScale);
      var tw = textW(tstr, tScale);
      g2.globalAlpha = anA * 0.55;
      g2.fillStyle = an.col || '#ffd76b';
      g2.fillRect(Math.round(AW / 2 - tw / 2) - 6, ty0 - 6, 3, tScale * 5 + 12);
      g2.fillRect(Math.round(AW / 2 + tw / 2) + 3, ty0 - 6, 3, tScale * 5 + 12);
      g2.globalAlpha = anA;
      pxText(tstr, Math.round(AW / 2 - tw / 2) + 1, ty0 + 1, 'rgba(0,0,0,0.75)', tScale);
      pxText(tstr, Math.round(AW / 2 - tw / 2), ty0, an.col || '#ffd76b', tScale);
      if (an.sub) {
        var sstr = cutText(an.sub, AW - 20, 1);
        pxText(sstr, Math.round(AW / 2 - textW(sstr) / 2) + 1, ty0 + tScale * 5 + 6,
          'rgba(0,0,0,0.7)');
        pxText(sstr, Math.round(AW / 2 - textW(sstr) / 2), ty0 + tScale * 5 + 5, '#dfe9ff');
      }
      g2.globalAlpha = 1;
    }

    if (S.runMode === 'boss' || S.runMode === 'daily') {
      var mtxt = S.runMode === 'boss'
        ? 'ASSEDIO ' + (5 - (S.bossRushLeft || 0)) + '/5'
        : 'SFIDA ' + String(dayStamp()).slice(4);
      var mw = textW(mtxt) + 8;
      hudFrame(Math.round(AW / 2 - mw / 2), 15, mw, 9,
        S.runMode === 'boss' ? 'rgba(24,10,14,0.72)' : 'rgba(10,20,30,0.72)',
        S.runMode === 'boss' ? 'rgba(255,120,90,0.32)' : 'rgba(120,200,255,0.30)');
      pxText(mtxt, Math.round(AW / 2 - textW(mtxt) / 2), 16,
        S.runMode === 'boss' ? '#ffb9a0' : '#9fdcff');
    }

    var bossLeft = (S.nextBossAt || 0) - S.t;
    if (S.runMode === 'story' && bossLeft > 0 && bossLeft < 120 && !S.bossIntro) {
      var bl = 'CAMPIONE TRA ' + fmtTime(bossLeft);
      var blw = textW(bl) + 8;
      hudFrame(Math.round(AW / 2 - blw / 2), 15, blw, 9, 'rgba(24,10,14,0.72)', 'rgba(255,120,90,0.30)');
      pxText(bl, Math.round(AW / 2 - textW(bl) / 2), 16, '#ffb9a0');
    }

    var stn = STAGES[S.stage].name;
    var stw = textW(stn) + 10;
    hudFrame(Math.round(AW / 2 - stw / 2), AH - 11, stw, 9, 'rgba(6,10,18,0.55)', 'rgba(120,150,200,0.18)');
    pxText(stn, Math.round(AW / 2 - textW(stn) / 2), AH - 9, STAGES[S.stage].accentName || '#b9a6f0');

    if (S.stageBanner > 0 && !(S.bossIntro && S.bossIntro.t > 0)) {
      g2.globalAlpha = Math.min(1, S.stageBanner / 0.7);
      pxText(stn, Math.round(AW / 2 - textW(stn, 2) / 2), Math.round(AH / 2) - 34, '#ffffff', 2);
      g2.globalAlpha = 1;
    }

    if (duel && duel.foe && !duel.foe.dead) {
      var dw = Math.min(AW - 24, 150);
      var dx0 = Math.round(AW / 2 - dw / 2);
      var dyy = Math.round(AH * 0.13);
      hudFrame(dx0, dyy, dw, 15, 'rgba(24,6,12,0.80)', 'rgba(255,92,122,0.5)');
      pxText('DUELO', dx0 + Math.round(dw / 2 - textW('DUELO') / 2), dyy + 2, '#ff8ea3');
      var frac = clamp(duel.foe.hp / duel.foe.maxHp, 0, 1);
      g2.fillStyle = 'rgba(0,0,0,0.6)';
      g2.fillRect(dx0 + 3, dyy + 10, dw - 6, 4);
      g2.fillStyle = '#ff5c7a';
      g2.fillRect(dx0 + 3, dyy + 10, Math.round((dw - 6) * frac), 4);
    }

    if (siege) {
      var sw2 = Math.min(AW - 24, 150);
      var sx0 = Math.round(AW / 2 - sw2 / 2);
      var sy0 = Math.round(AH * 0.13);
      hudFrame(sx0, sy0, sw2, 15, 'rgba(24,18,6,0.80)', 'rgba(255,179,71,0.5)');
      pxText('ASSEDIO', sx0 + Math.round(sw2 / 2 - textW('ASSEDIO') / 2), sy0 + 2, '#ffc98a');
      var ifr = clamp(siege.integrity / 100, 0, 1);
      g2.fillStyle = 'rgba(0,0,0,0.6)';
      g2.fillRect(sx0 + 3, sy0 + 10, sw2 - 6, 4);
      g2.fillStyle = ifr > 0.35 ? '#ffb347' : '#ff5c7a';
      g2.fillRect(sx0 + 3, sy0 + 10, Math.round((sw2 - 6) * ifr), 4);
    }

    if (escape) {
      var arrow = escape.dir === 0 ? '>' : (escape.dir === 1 ? '<' : (escape.dir === 2 ? 'v' : '^'));
      var warn = 'CORRI ' + arrow;
      g2.globalAlpha = 0.6 + 0.4 * Math.sin(S.t * 8);
      var ww = textW(warn, 2) + 10;
      hudFrame(Math.round(AW / 2 - ww / 2), Math.round(AH * 0.13), ww, 15,
        'rgba(24,20,6,0.78)', 'rgba(255,224,102,0.45)');
      pxText(warn, Math.round(AW / 2 - textW(warn, 2) / 2), Math.round(AH * 0.13) + 4,
        '#fff2b8', 2);
      g2.globalAlpha = 1;
    }

    if (portal) {
      var hxr = (portal.x - cam.x) / ART;
      var hyr = (portal.y - cam.y) / ART - (PORTAL_H / 2) / ART - 9;
      var plabel = portal.state === 'open' ? 'ENTRA' :
        (portal.state === 'igniting' ? 'SI APRE' : 'SIGILLATO');
      var pcol = portal.state === 'open' ? '#8dff7a' :
        (portal.state === 'igniting' ? '#ffe066' : '#8fa2c4');
      if (hxr > 6 && hyr > 14 && hxr < AW - 6 && hyr < AH - 14) {
        var plw = textW(plabel) + 6;
        hudFrame(Math.round(hxr - plw / 2), Math.round(hyr) - 2, plw, 9,
          'rgba(6,10,8,0.72)', 'rgba(120,255,140,0.22)');
        pxText(plabel, Math.round(hxr - textW(plabel) / 2), Math.round(hyr), pcol);
      }
    }

    var shownBoss = null;
    for (var b = 0; b < enemies.length; b++) {
      if (enemies[b].boss && !enemies[b].dead) { shownBoss = enemies[b]; break; }
    }
    if (shownBoss) { drawChampionBar(shownBoss); }

    var ico = 13;
    var gap = 2;
    var ix = 4;
    var iy = AH - 30;
    var stripW = Math.min(AW - 8, (P.weapons.length + passiveCount()) * (ico + gap) + 4);
    hudFrame(2, iy - 2, stripW, ico + 6, 'rgba(6,9,16,0.62)', 'rgba(90,120,170,0.22)');
    for (var i = 0; i < P.weapons.length; i++) {
      var wp = P.weapons[i];
      var wGold = wp.evo || wp.lvl >= WEAPONS[wp.id].max;
      var wic = iconCanvas(wGold ? 'evo_' + wp.id : wp.id);
      g2.fillStyle = wGold ? 'rgba(255,215,107,0.30)' : 'rgba(120,150,200,0.28)';
      g2.fillRect(ix - 1, iy - 1, ico + 2, ico + 2);
      g2.fillStyle = wGold ? 'rgba(40,28,8,0.9)' : 'rgba(8,12,20,0.86)';
      g2.fillRect(ix, iy, ico, ico);
      if (wic) { g2.drawImage(wic, ix, iy, ico, ico); }
      var wcd = WEAPONS[wp.id] ? clamp(1 - (wp.cd || 0) / Math.max(0.01, WEAPONS[wp.id].cd / (P.haste || 1)), 0, 1) : 1;
      if (wcd < 0.92) {
        g2.globalAlpha = 0.45;
        g2.fillStyle = '#050810';
        g2.fillRect(ix, iy + Math.round(ico * wcd), ico, ico - Math.round(ico * wcd));
        g2.globalAlpha = 1;
      }
      g2.fillStyle = 'rgba(0,0,0,0.7)';
      g2.fillRect(ix, iy + ico + 1, ico, 2);
      for (var pip = 0; pip < Math.min(6, wp.lvl); pip++) {
        g2.fillStyle = wGold ? '#ffd76b' : '#7fe8ff';
        g2.fillRect(ix + pip * 2, iy + ico + 1, 1, 2);
      }
      ix += ico + gap;
    }
    ix += 4;
    for (var tk in P.pass) {
      var tic = iconCanvas(tk);
      g2.fillStyle = 'rgba(120,150,200,0.20)';
      g2.fillRect(ix - 1, iy - 1, ico + 2, ico + 2);
      g2.fillStyle = 'rgba(8,12,20,0.86)';
      g2.fillRect(ix, iy, ico, ico);
      if (tic) { g2.drawImage(tic, ix, iy, ico, ico); }
      g2.fillStyle = 'rgba(0,0,0,0.7)';
      g2.fillRect(ix, iy + ico + 1, ico, 2);
      g2.fillStyle = '#8fd7ff';
      g2.fillRect(ix, iy + ico + 1, Math.round(ico * (P.pass[tk] / PASSIVES[tk].max)), 2);
      ix += ico + gap;
    }

    if (P.relics.length) {
      var rico = 12;
      var rgap = 2;
      var rix = 4;
      var riy = iy - rico - 6;
      var rw = Math.min(AW - 8, P.relics.length * (rico + rgap) + 4);
      hudFrame(2, riy - 2, rw, rico + 6, 'rgba(12,7,18,0.68)', 'rgba(180,138,216,0.26)');
      for (var ri = 0; ri < P.relics.length; ri++) {
        var rid = P.relics[ri];
        var ric = iconCanvas(rid);
        g2.fillStyle = 'rgba(180,138,216,0.22)';
        g2.fillRect(rix - 1, riy - 1, rico + 2, rico + 2);
        g2.fillStyle = 'rgba(10,6,16,0.9)';
        g2.fillRect(rix, riy, rico, rico);
        if (ric) { g2.drawImage(ric, rix, riy, rico, rico); }
        rix += rico + rgap;
      }
    }
  }

  function drawChampionBar(e) {
    var ratio = clamp(e.hp / e.maxHp, 0, 1);
    var bw = Math.min(AW - 46, 96);
    var bx = Math.round((AW - bw) / 2) + 4;
    var by = 20;
    var art = enemyPhoto(e.art) || enemyCanvas[e.art];
    if (art) {
      g2.fillStyle = 'rgba(8,6,16,0.82)';
      g2.fillRect(bx - 22, by - 3, 20, 26);
      g2.drawImage(art, bx - 21, by - 3, 18, 24);
      g2.strokeStyle = 'rgba(255,215,107,0.5)';
      g2.lineWidth = 1;
      g2.strokeRect(bx - 21.5, by - 3.5, 19, 25);
    }

    var name = e.name ? e.name.toUpperCase() : 'CAMPIONE';
    pxText(name, bx + 1, by - 9, '#ffe066');

    g2.fillStyle = '#180a12';
    g2.fillRect(bx, by, bw, 5);
    g2.fillStyle = ratio < 0.25 ? '#ff5a3c' : '#ff3b6b';
    g2.fillRect(bx, by, Math.round(bw * ratio), 5);
    g2.fillStyle = 'rgba(255,255,255,0.20)';
    g2.fillRect(bx, by, Math.round(bw * ratio), 2);

    var phases = e.def && e.def.phases === 3 ? 3 : 2;
    for (var i = 1; i < phases; i++) {
      var notch = Math.round(bw * (1 - i / phases));
      g2.fillStyle = 'rgba(8,6,16,0.9)';
      g2.fillRect(bx + notch, by - 1, 1, 7);
    }
    for (var ph = 1; ph <= phases; ph++) {
      g2.fillStyle = e.phase >= ph ? '#ffd76b' : 'rgba(255,215,107,0.22)';
      g2.fillRect(bx + Math.round(bw * (ph - 1) / phases) + 1, by + 6, 3, 2);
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

  function pauseRow(iconId, title, sub, level, max) {
    var row = document.createElement('div');
    row.className = 'tooltip-row';
    var ico = iconEl(iconId);
    if (ico) { ico.className = 'shop-ico'; row.appendChild(ico); }
    var txt = document.createElement('div');
    txt.className = 'shop-txt';
    txt.innerHTML = '<b>' + title + '</b><span>' + sub + '</span>';
    row.appendChild(txt);
    var pips = document.createElement('div');
    pips.className = 'pips';
    pips.textContent = pipsText(level, max);
    row.appendChild(pips);
    return row;
  }

  function renderPauseSheet() {
    if (!$pauseBuild) { return; }
    $pauseBuild.innerHTML = '';
    var head = document.createElement('div');
    head.className = 'sec';
    head.textContent = 'LA TUA BUILD';
    $pauseBuild.appendChild(head);
    for (var i = 0; i < P.weapons.length; i++) {
      var w = P.weapons[i];
      var meta = WEAPONS[w.id];
      $pauseBuild.appendChild(pauseRow(w.evo ? 'evo_' + w.id : w.id,
        meta.name + (w.evo ? ' · EVOLUTA' : (w.lvl >= meta.max ? ' · MAX' : '')), meta.desc,
        Math.min(w.lvl, meta.max), meta.max));
    }
    if (passiveCount()) {
      var head2 = document.createElement('div');
      head2.className = 'sec';
      head2.textContent = 'TALENTI';
      $pauseBuild.appendChild(head2);
      for (var id in P.pass) {
        $pauseBuild.appendChild(pauseRow(id, PASSIVES[id].name, PASSIVES[id].desc, P.pass[id], PASSIVES[id].max));
      }
    }
    var stats = document.createElement('div');
    stats.className = 'note';
    stats.innerHTML = 'Danno <b>x' + P.might.toFixed(2) + '</b> · Critico <b>' +
      Math.round(P.crit * 100) + '%</b> · Armatura <b>-' + Math.round(P.armor * 100) + '%</b> · ' +
      'Vita <b>' + Math.round(P.hp) + '/' + Math.round(P.maxHp) + '</b>';
    $pauseBuild.appendChild(stats);

    if ($pauseSettings) {
      $pauseSettings.innerHTML = '';
      var s1 = document.createElement('button');
      s1.className = 'toggle' + (S.muted ? '' : ' on');
      s1.textContent = S.muted ? 'AUDIO: SPENTO' : 'AUDIO: ACCESO';
      s1.addEventListener('click', function () { toggleMute(); renderPauseSheet(); });
      $pauseSettings.appendChild(s1);

      var s2 = document.createElement('button');
      s2.className = 'toggle' + (S.shakeOff ? '' : ' on');
      s2.textContent = S.shakeOff ? 'SCOSSA: SPENTA' : 'SCOSSA: ACCESA';
      s2.addEventListener('click', function () { S.shakeOff = !S.shakeOff; renderPauseSheet(); });
      $pauseSettings.appendChild(s2);

      var s3 = document.createElement('button');
      s3.className = 'toggle' + (S.lowFx ? '' : ' on');
      s3.textContent = S.lowFx ? 'EFFETTI: RIDOTTI' : 'EFFETTI: PIENI';
      s3.addEventListener('click', function () { S.lowFx = !S.lowFx; renderPauseSheet(); });
      $pauseSettings.appendChild(s3);

      var s6 = document.createElement('button');
      s6.className = 'toggle' + (S.bigText ? ' on' : '');
      s6.textContent = S.bigText ? 'TESTO: GRANDE' : 'TESTO: NORMALE';
      s6.addEventListener('click', function () {
        setBigText(!S.bigText);
        renderPauseSheet();
      });
      $pauseSettings.appendChild(s6);

      var s7 = document.createElement('button');
      s7.className = 'toggle' + (S.lowLight ? ' on' : '');
      s7.textContent = S.lowLight ? 'LUCE: ALTA' : 'LUCE: NORMALE';
      s7.addEventListener('click', function () {
        S.lowLight = !S.lowLight;
        try { localStorage.setItem('azeroth.lowlight', S.lowLight ? '1' : '0'); } catch (e) {}
        renderPauseSheet();
      });
      $pauseSettings.appendChild(s7);

      var s8 = document.createElement('button');
      s8.className = 'toggle' + (S.tut ? ' on' : '');
      s8.textContent = S.tut ? 'INTRO: IN CORSO' : 'RIGIOCA INTRO';
      s8.addEventListener('click', function () {
        S.tut = { step: 1, t: 0, moved: 0, gems: 0, done: false };
        S.tutSeen = false;
        try { localStorage.removeItem('azeroth.tutorial'); } catch (e) {}
        renderPauseSheet();
      });
      $pauseSettings.appendChild(s8);

      var s5 = document.createElement('button');
      s5.className = 'toggle' + (S.colorblind ? ' on' : '');
      s5.textContent = S.colorblind ? 'COLORI: DALTONICI' : 'COLORI: NORMALI';
      s5.addEventListener('click', function () {
        S.colorblind = !S.colorblind;
        try { localStorage.setItem('azeroth.colorblind', S.colorblind ? '1' : '0'); } catch (e) {}
        renderPauseSheet();
      });
      $pauseSettings.appendChild(s5);

      var s4 = document.createElement('button');
      s4.className = 'toggle';
      s4.textContent = 'MIXER AUDIO';
      s4.addEventListener('click', function () { openAudio('pause'); });
      $pauseSettings.appendChild(s4);
    }

    if ($pauseSave) {
      $pauseSave.innerHTML = '';
      var b1 = document.createElement('button');
      b1.className = 'toggle';
      b1.textContent = 'ESPORTA SALVATAGGIO';
      b1.addEventListener('click', function () {
        var code = exportSave();
        $pauseSave.appendChild(stNote('Codice da conservare:'));
        var box = document.createElement('textarea');
        box.className = 'savebox';
        box.value = code;
        $pauseSave.appendChild(box);
        box.focus();
        if (box.select) { box.select(); }
      });
      $pauseSave.appendChild(b1);

      var b2 = document.createElement('button');
      b2.className = 'toggle';
      b2.textContent = 'IMPORTA SALVATAGGIO';
      b2.addEventListener('click', function () {
        var box2 = document.createElement('textarea');
        box2.className = 'savebox';
        box2.placeholder = 'incolla qui il codice AZ1:...';
        var go = document.createElement('button');
        go.className = 'toggle on';
        go.textContent = 'CARICA';
        go.addEventListener('click', function () {
          var err = importSave(box2.value);
          $pauseSave.appendChild(stNote(err ? 'Import non riuscito: <b>' + err + '</b>' : 'Import completato.'));
        });
        $pauseSave.appendChild(box2);
        $pauseSave.appendChild(go);
      });
      $pauseSave.appendChild(b2);

      if (saveBroken) {
        $pauseSave.appendChild(stNote('Il salvataggio precedente era <b>illeggibile</b>: ho ripartito da zero e conservato i dati grezzi.'));
      }
    }
  }

  var AUDIO_FROM = 'hub';

  function mixRow(key, label) {
    var row = document.createElement('div');
    row.className = 'mixrow';
    var name = document.createElement('span');
    name.textContent = label;
    var input = document.createElement('input');
    input.type = 'range';
    input.min = '0';
    input.max = '100';
    input.step = '5';
    input.value = String(Math.round(MIX[key] * 100));
    input.setAttribute('data-mix', key);
    var val = document.createElement('b');
    val.textContent = input.value + '%';
    input.addEventListener('input', function () {
      setMix(key, Number(input.value) / 100);
      val.textContent = input.value + '%';
    });
    input.addEventListener('change', function () {
      setMix(key, Number(input.value) / 100);
      val.textContent = input.value + '%';
    });
    row.appendChild(name);
    row.appendChild(input);
    row.appendChild(val);
    return row;
  }

  function renderAudio() {
    if (!$audioBody) { return; }
    $audioBody.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'mix';
    wrap.appendChild(mixRow('music', 'MUSICA'));
    wrap.appendChild(mixRow('sfx', 'EFFETTI'));
    wrap.appendChild(mixRow('master', 'GENERALE'));
    $audioBody.appendChild(wrap);
    if ($audioState) { $audioState.textContent = S.muted ? 'MUTO' : 'MIXER'; }
  }

  function openAudio(from) {
    AUDIO_FROM = from || 'hub';
    if (!$audio) { return; }
    renderAudio();
    showEl($audio);
    sfx.ui();
    if (AUDIO_FROM === 'hub') { S.mode = 'station'; }
    joystick.active = false;
    joystick.id = null;
  }

  function closeAudio() {
    if (!$audio) { return; }
    hideEl($audio);
    if (AUDIO_FROM === 'pause') {
      renderPauseSheet();
    } else {
      S.mode = 'hub';
      HUB.tapLock = 0.25;
    }
    sfx.ui();
  }

  function togglePause() {
    if (S.mode !== 'play') { return; }
    S.paused = !S.paused;
    if (!S.paused) {
      hideEl($pause);
      last = 0;
    } else {
      renderPauseSheet();
      showEl($pause);
    }
    applyMix();
    joystick.active = false;
    joystick.id = null;
  }

  function toggleMute() {
    S.muted = !S.muted;
    try { localStorage.setItem('azeroth.shake', S.shakeOff ? '0' : '1'); } catch (e) {}
    try { localStorage.setItem('azeroth.lowfx', S.lowFx ? '1' : '0'); } catch (e) {}
    applyMix();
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
    if (S.shake > 0.5 && !S.shakeOff) {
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

    drawArenaVoid();
    drawTiles();
    drawArenaProps();
    drawArenaFeature();
    drawArenaWalls();
    drawRoomFxGround();
    drawAmbient(false);
    drawLowLight();
    drawEscape();
    drawDuel();
    drawSiege();

    var i, p;

    for (i = 0; i < zones.length; i++) {
      var z = zones[i];
      var zx = z.x - cam.x, zy = z.y - cam.y;
      g2.fillStyle = z.rune ? 'rgba(255,215,107,0.10)' : 'rgba(255,215,107,0.06)';
      g2.beginPath(); g2.arc(zx, zy, z.r, 0, TAU); g2.fill();
      g2.strokeStyle = z.rune ? 'rgba(255,235,150,0.62)' : 'rgba(255,215,107,0.40)';
      g2.lineWidth = z.rune ? 3 : 2;
      g2.beginPath(); g2.arc(zx, zy, z.r, 0, TAU); g2.stroke();
      if (z.rune) {
        var spin = (S.t * 0.7) % TAU;
        g2.strokeStyle = 'rgba(255,255,255,0.5)';
        g2.lineWidth = 1;
        g2.beginPath();
        g2.arc(zx, zy, z.r * 0.72, spin, spin + TAU * 0.68);
        g2.stroke();
        g2.beginPath();
        g2.arc(zx, zy, z.r * 0.52, -spin, -spin + TAU * 0.55);
        g2.stroke();
        for (var rz = 0; rz < 8; rz++) {
          var ra = spin + (rz / 8) * TAU;
          var rr = z.r * 0.86;
          g2.fillStyle = rz % 2 ? '#ffe9b0' : 'rgba(255,215,107,0.75)';
          g2.fillRect(zx + Math.cos(ra) * rr - 1, zy + Math.sin(ra) * rr - 2, 2, 4);
        }
      }
      var zk = clamp(z.life / Math.max(0.01, z.maxLife || 4), 0, 1);
      var glow = 0.5 + 0.5 * Math.sin(S.t * 5 + z.x * 0.01);
      g2.globalAlpha = 0.30 * zk * (0.6 + glow * 0.4);
      g2.strokeStyle = '#fff2c0';
      g2.lineWidth = 1;
      for (var zr = 0; zr < 6; zr++) {
        var zrr = z.r * (0.30 + zr * 0.13);
        g2.beginPath();
        g2.arc(zx, zy, zrr, 0, TAU);
        g2.stroke();
      }
      g2.globalAlpha = 1;
      g2.fillStyle = z.rune ? '#fff0b8' : 'rgba(255,235,150,0.8)';
      for (var zs = 0; zs < 10; zs++) {
        var zsa = (zs / 10) * TAU + S.t * 0.25;
        var zsx = zx + Math.cos(zsa) * z.r;
        var zsy = zy + Math.sin(zsa) * z.r;
        var fl = 2 + Math.round(2 * (0.5 + 0.5 * Math.sin(S.t * 7 + zs)));
        g2.fillRect(zsx - 1, zsy - fl, 2, fl);
      }
      for (var zm = 0; zm < 5; zm++) {
        var zma = (S.t * 0.8 + zm * 1.31) % TAU;
        var zmr = z.r * (0.25 + ((zm * 37) % 60) / 100);
        var zmy = zy - ((S.t * 26 + zm * 21) % (z.r * 0.9));
        g2.globalAlpha = 0.55 * zk;
        g2.fillRect(zx + Math.cos(zma) * zmr - 1, zmy, 2, 3);
        g2.globalAlpha = 1;
      }
    }

    drawHazards();
    drawWorldEvent();
    drawRelicDrops();
    drawForgeChoice();
    drawRuinChests();
    drawPortal();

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
        var gcol = g.val >= 5 ? '#ffd76b' : (g.val >= 2 ? '#7fb3ff' : '#7ef9d0');
        var gs = g.val >= 5 ? 5 : 4;
        var gpulse = 0.5 + 0.5 * Math.sin(S.t * 5 + (g.x + g.y) * 0.05);
        g2.globalAlpha = 0.16 + gpulse * 0.16;
        g2.fillStyle = gcol;
        g2.fillRect(gx - gs, gy - gs, gs * 2, gs * 2);
        g2.globalAlpha = 1;
        g2.fillStyle = gcol;
        g2.fillRect(gx - gs / 2, gy - gs / 2, gs, gs);
        g2.fillStyle = '#ffffff';
        g2.fillRect(gx - 1, gy - 1, 1, 1);
        if (gpulse > 0.86) {
          g2.globalAlpha = 0.8;
          g2.fillStyle = '#ffffff';
          g2.fillRect(gx + 3, gy - 4, 1, 2);
          g2.fillRect(gx - 4, gy + 2, 1, 2);
          g2.globalAlpha = 1;
        }
      }
    }

    drawTelegraphs();
    for (i = 0; i < enemies.length; i++) { drawEnemy(enemies[i]); }

    drawHero();
    drawAmbient(true);

    for (i = 0; i < deaths.length; i++) {
      var dth = deaths[i];
      var dt2 = dth.life / dth.max;
      var eart = ENEMY_ART[dth.art];
      var gw = eart ? eart.w * ART * eart.scale : dth.r * 2;
      var gh = eart ? eart.h * ART * eart.scale : dth.r * 2;
      g2.globalAlpha = Math.max(0, dt2) * 0.85;
      var sc = 1 + (1 - dt2) * 0.45;
      var photoD = enemyPhoto(dth.art);
      if (photoD) {
        var dh = dth.r * 3.1 * sc;
        var dw = dh * (photoD.width / photoD.height);
        g2.drawImage(enemyPhotoFlat[dth.art] || photoD, Math.round(dth.x - cam.x - dw / 2),
          Math.round(dth.y - cam.y - dh / 2), Math.round(dw), Math.round(dh));
      } else {
        var img = enemyWhite[dth.art] || enemyCanvas[dth.art];
        if (img) {
          g2.drawImage(img, Math.round(dth.x - cam.x - gw * sc / 2), Math.round(dth.y - cam.y - gh * sc / 2),
            Math.round(gw * sc), Math.round(gh * sc));
        }
      }
      g2.strokeStyle = 'rgba(255,255,255,' + (0.30 * dt2).toFixed(2) + ')';
      g2.lineWidth = 1;
      g2.beginPath();
      g2.arc(dth.x - cam.x, dth.y - cam.y, dth.r * (1 + (1 - dt2) * 1.6), 0, TAU);
      g2.stroke();
      g2.globalAlpha = Math.max(0, dt2) * 0.9;
      g2.fillStyle = dth.col;
      for (var sh = 0; sh < 4; sh++) {
        var sa = (sh / 4) * TAU + dt2 * 2;
        var sr = dth.r * (1 + (1 - dt2) * 1.4);
        g2.fillRect(dth.x - cam.x + Math.cos(sa) * sr, dth.y - cam.y + Math.sin(sa) * sr, 2, 2);
      }
      g2.globalAlpha = 1;
    }

    for (i = 0; i < proj.length; i++) {
      p = proj[i];
      var psx = p.x - cam.x, psy = p.y - cam.y;
      var pimg = p.kind === 'glaive' ? projCanvas.pglaive
        : (p.kind === 'fireball' ? projCanvas.pfire
        : (p.kind === 'shadow' ? projCanvas.pshadow : null));
      drawShotTrail(psx, psy, p.vx || 0, p.vy || 0, p.evo ? '#ffd76b' : (p.col || '#ceff82'), p.r || 5);
      if (pimg) {
        var ang = p.kind === 'glaive' ? p.spin : Math.atan2(p.vy, p.vx) + Math.PI / 2;
        g2.save();
        g2.translate(psx, psy);
        g2.rotate(ang);
        if (p.evo) {
          g2.globalAlpha = 0.55;
          g2.drawImage(pimg, -7, -7, 14, 14);
          g2.globalAlpha = 1;
          g2.save();
          g2.rotate(Math.PI * 0.5);
          g2.globalAlpha = 0.85;
          g2.drawImage(pimg, -5, -5, 10, 10);
          g2.restore();
        }
        g2.drawImage(pimg, -8, -8, 16, 16);
        g2.restore();
        if (p.evo) { drawEvoHalo(psx, psy, p.r || 8); }
      } else {
        g2.fillStyle = p.col;
        g2.beginPath(); g2.arc(psx, psy, p.r, 0, TAU); g2.fill();
        if (p.evo) { drawEvoHalo(psx, psy, p.r || 8); }
      }
    }

    for (i = 0; i < eproj.length; i++) {
      p = eproj[i];
      drawShotTrail(p.x - cam.x, p.y - cam.y, p.vx || 0, p.vy || 0, p.col || '#ff5c8a', p.r || 5);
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
      var rx = r.x - cam.x, ry = r.y - cam.y;
      var fade = clamp(0.9 * (1 - r.r / r.maxR) + 0.1, 0, 1);
      var rcol = r.col || '#ffe89a';
      var lead = clamp(r.r / Math.max(1, r.maxR), 0, 1);
      g2.globalAlpha = fade * 0.16;
      g2.fillStyle = rcol;
      g2.beginPath(); g2.arc(rx, ry, r.r * 0.98, 0, TAU); g2.fill();
      g2.globalAlpha = fade * 0.20;
      g2.strokeStyle = rcol;
      g2.lineWidth = 12;
      g2.beginPath(); g2.arc(rx, ry, r.r, 0, TAU); g2.stroke();
      g2.globalAlpha = fade * 0.55;
      g2.lineWidth = 5;
      g2.beginPath(); g2.arc(rx, ry, r.r, 0, TAU); g2.stroke();
      g2.globalAlpha = fade;
      g2.strokeStyle = '#fffdf0';
      g2.lineWidth = 2;
      g2.beginPath(); g2.arc(rx, ry, r.r, 0, TAU); g2.stroke();
      var teeth = 12;
      g2.fillStyle = rcol;
      for (var tt = 0; tt < teeth; tt++) {
        var ta = (tt / teeth) * TAU + r.r * 0.004;
        var tw = 0.10 + 0.06 * Math.sin(tt * 2.3 + S.t * 6);
        var tip = r.r * (1.10 + lead * 0.10);
        var bx1 = rx + Math.cos(ta - tw) * r.r;
        var by1 = ry + Math.sin(ta - tw) * r.r;
        var bx2 = rx + Math.cos(ta + tw) * r.r;
        var by2 = ry + Math.sin(ta + tw) * r.r;
        g2.globalAlpha = fade * 0.75;
        g2.beginPath();
        g2.moveTo(bx1, by1);
        g2.lineTo(rx + Math.cos(ta) * tip, ry + Math.sin(ta) * tip);
        g2.lineTo(bx2, by2);
        g2.closePath();
        g2.fill();
      }
      g2.globalAlpha = 1;
      if (r.evo) {
        g2.strokeStyle = 'rgba(255,255,235,' + (fade * 0.85).toFixed(2) + ')';
        g2.lineWidth = 2;
        g2.beginPath(); g2.arc(rx, ry, Math.max(1, r.r * 0.78), 0, TAU); g2.stroke();
        for (var rc = 0; rc < 8; rc++) {
          var ca = (rc / 8) * TAU + r.r * 0.01;
          var cx2 = rx + Math.cos(ca) * r.r;
          var cy2 = ry + Math.sin(ca) * r.r;
          g2.globalAlpha = fade;
          g2.fillStyle = '#fff6d0';
          g2.fillRect(cx2 - 1, cy2 - 6, 2, 6);
          g2.globalAlpha = 1;
        }
      }
    }
    for (i = 0; i < pulses.length; i++) {
      var pu = pulses[i];
      g2.globalAlpha = pu.life / pu.max;
      g2.strokeStyle = pu.col;
      g2.lineWidth = 3;
      g2.beginPath(); g2.arc(pu.x - cam.x, pu.y - cam.y, pu.r, 0, TAU); g2.stroke();
      if (pu.spokes) {
        var psp = (S.t * 9) % TAU;
        g2.strokeStyle = '#eaffd0';
        g2.lineWidth = 2;
        for (var ps = 0; ps < 8; ps++) {
          var sa2 = psp + (ps / 8) * TAU;
          g2.beginPath();
          g2.moveTo(pu.x - cam.x + Math.cos(sa2) * pu.r * 0.42, pu.y - cam.y + Math.sin(sa2) * pu.r * 0.42);
          g2.lineTo(pu.x - cam.x + Math.cos(sa2) * pu.r, pu.y - cam.y + Math.sin(sa2) * pu.r);
          g2.stroke();
        }
      }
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
      if (b.evo) {
        g2.strokeStyle = '#eaf6ff';
        g2.lineWidth = 1;
        for (var bk = 1; bk < b.pts.length; bk++) {
          var ax2 = b.pts[bk - 1].x - cam.x, ay2 = b.pts[bk - 1].y - cam.y;
          var bx2 = b.pts[bk].x - cam.x, by2 = b.pts[bk].y - cam.y;
          var mx2 = (ax2 + bx2) / 2, my2 = (ay2 + by2) / 2;
          var nx2 = -(by2 - ay2), ny2 = (bx2 - ax2);
          var nl = Math.sqrt(nx2 * nx2 + ny2 * ny2) || 1;
          g2.beginPath();
          g2.moveTo(mx2, my2);
          var wob = (bk % 2 ? 3 : -3);
          g2.lineTo(mx2 + (nx2 / nl) * 11 + wob, my2 + (ny2 / nl) * 11 + wob);
          g2.stroke();
        }
        g2.fillStyle = '#ffffff';
        for (var bf = 0; bf < b.pts.length; bf++) {
          g2.fillRect(b.pts[bf].x - cam.x - 1, b.pts[bf].y - cam.y - 1, 3, 3);
        }
      }
      g2.globalAlpha = 1;
    }

    for (i = 0; i < sparks.length; i++) {
      var sk = sparks[i];
      var ka = Math.max(0, sk.life / sk.max);
      var kr = sk.r * (1 + (1 - ka) * 1.5);
      g2.globalAlpha = ka * 0.85;
      g2.strokeStyle = sk.crit ? '#ffe066' : sk.col;
      g2.lineWidth = sk.crit ? 2 : 1;
      g2.beginPath();
      g2.arc(sk.x - cam.x, sk.y - cam.y, kr, 0, TAU);
      g2.stroke();
      g2.globalAlpha = 1;
    }

    for (i = 0; i < parts.length; i++) {
      p = parts[i];
      var pal = Math.max(0, p.life / p.max);
      var sp = Math.abs(p.vx) + Math.abs(p.vy);
      var psx = p.x - cam.x, psy = p.y - cam.y;
      var pw = p.w === undefined ? p.size : p.w;
      var ph = p.h === undefined ? p.size : p.h;
      if (sp > 150) {
        g2.globalAlpha = pal * 0.85;
        g2.strokeStyle = p.col;
        g2.lineWidth = Math.max(1, pw * 0.75);
        g2.beginPath();
        g2.moveTo(psx, psy);
        g2.lineTo(psx - p.vx * 0.026, psy - p.vy * 0.026);
        g2.stroke();
      }
      g2.globalAlpha = pal;
      g2.fillStyle = p.col;
      g2.fillRect(psx - pw / 2, psy - ph / 2, pw, ph * (0.6 + pal * 0.4));
      if (pal > 0.55 && pw >= 2) {
        g2.globalAlpha = pal * 0.7;
        g2.fillStyle = '#ffffff';
        g2.fillRect(psx - pw / 4, psy - ph / 4, Math.max(1, pw / 2), Math.max(1, ph / 2));
      }
    }
    g2.globalAlpha = 1;

    g2.restore();

    g2.setTransform(1, 0, 0, 1, 0, 0);
    if (S.levelSurge > 0) {
      var lk = clamp(S.levelSurge / 0.5, 0, 1);
      g2.globalAlpha = 0.20 * lk;
      g2.fillStyle = '#ffe066';
      g2.fillRect(0, 0, AW, 3);
      g2.fillRect(0, AH - 3, AW, 3);
      g2.fillRect(0, 0, 3, AH);
      g2.fillRect(AW - 3, 0, 3, AH);
      g2.globalAlpha = 1;
    }
    drawScreenFlash();
    drawRoomFxOver();
    drawNumbers();
    drawStormSky();
    drawEventMarker();
    drawHud();
    drawWarp();
    drawHudButtons();
    drawJoystick();

    drawTutorial();

    if (S.bossIntro && S.bossIntro.t > 0) {
      var bi = S.bossIntro;
      var bAge = bi.max - bi.t;
      var bA = Math.min(1, bAge / 0.3, bi.t / 0.45);
      var byy = 46, bandH = 38;
      g2.globalAlpha = bA;
      g2.fillStyle = 'rgba(6,4,12,0.9)';
      g2.fillRect(0, byy, AW, bandH);
      var bGw = Math.round(AW * Math.min(1, bAge / 0.45));
      g2.fillStyle = 'rgba(255,215,107,0.85)';
      g2.fillRect(Math.round((AW - bGw) / 2), byy, bGw, 1);
      g2.fillRect(Math.round((AW - bGw) / 2), byy + bandH - 1, bGw, 1);
      g2.globalAlpha = bA * 0.16;
      g2.fillStyle = bi.col || '#ffd76b';
      g2.fillRect(0, byy + 1, AW, bandH - 2);
      g2.globalAlpha = bA;

      var bArt = enemyPhoto(bi.art) || enemyCanvas[bi.art];
      var bTx = 8;
      if (bArt) {
        g2.fillStyle = 'rgba(0,0,0,0.55)';
        g2.fillRect(5, byy + 5, 22, 28);
        g2.drawImage(bArt, 6, byy + 6, 20, 26);
        g2.strokeStyle = 'rgba(255,215,107,0.65)';
        g2.lineWidth = 1;
        g2.strokeRect(5.5, byy + 5.5, 21, 27);
        bTx = 32;
      }
      var bRoll = Math.min(1, bAge / 0.5);
      var bSlide = Math.round((1 - bRoll) * 26);
      var eyebrow = bi.kind === 'phase' ? ('FASE ' + bi.phase) : 'CAMPIONE DI AZEROTH';
      pxText(cutText(eyebrow, AW - bTx - 6, 1), bTx + bSlide, byy + 5, '#8fa2c4', 1);
      var bName = (bi.name || '').toUpperCase();
      var bScale = 2;
      while (bScale > 1 && textW(bName, bScale) > AW - bTx - 6) { bScale--; }
      pxText(cutText(bName, AW - bTx - 6, bScale), bTx + bSlide, byy + 13, '#ffe066', bScale);
      var bTitle = (bi.title || '').toUpperCase();
      pxText(cutText(bTitle, AW - bTx - 6, 1), bTx + bSlide, byy + 14 + bScale * 6, '#cfe0ff', 1);
      g2.globalAlpha = 1;
    }

    if (S.bossKill && S.bossKill.t > 0) {
      var bk = S.bossKill;
      var kAge = bk.max - bk.t;
      var kA = Math.min(1, kAge / 0.3, bk.t / 0.5);
      var kCw = Math.min(AW - 18, 170);
      var kCx = Math.round((AW - kCw) / 2);
      var kCy = Math.round(AH * 0.24);
      var kCh = 66;
      g2.globalAlpha = kA;
      g2.fillStyle = 'rgba(7,5,14,0.92)';
      g2.fillRect(kCx, kCy, kCw, kCh);
      g2.globalAlpha = kA * 0.16;
      g2.fillStyle = bk.col || '#ffd76b';
      g2.fillRect(kCx + 1, kCy + 1, kCw - 2, kCh - 2);
      g2.globalAlpha = kA;
      g2.fillStyle = 'rgba(255,215,107,0.85)';
      g2.fillRect(kCx, kCy, kCw, 1);
      g2.fillRect(kCx, kCy + kCh - 1, kCw, 1);
      g2.fillRect(kCx, kCy, 1, kCh);
      g2.fillRect(kCx + kCw - 1, kCy, 1, kCh);
      var kMid = function (str, y, col, sc) {
        pxText(str, Math.round(kCx + kCw / 2 - textW(str, sc) / 2), y, col, sc);
      };
      kMid('CAMPIONE SCONFITTO', kCy + 6, '#ff8a5c', 1);
      kMid(cutText((bk.name || '').toUpperCase(), kCw - 10, 1), kCy + 16, '#ffe066', 1);
      kMid('+' + bk.shards + ' FRAMMENTI', kCy + 27, '#7ceb3a', 1);
      kMid(bk.fresh ? 'DONO PERMANENTE' : 'DONO GIA OTTENUTO', kCy + 38, bk.fresh ? '#ffd76b' : '#6f7fa4', 1);
      var kBoon = String(bk.boon || '').split(',').slice(1).join(',').trim() || String(bk.boon || '');
      kMid(cutText(kBoon.toUpperCase(), kCw - 10, 1), kCy + 48, '#cfe0ff', 1);
      kMid('VITTORIE ' + bk.wins, kCy + 57, '#6f7fa4', 1);
      g2.globalAlpha = 1;
    }

    if (S.paused && S.mode === 'play') {
      g2.fillStyle = 'rgba(6,8,16,0.72)';
      g2.fillRect(0, 0, AW, AH);
      pxText('PAUSA', Math.round(AW / 2 - textW('PAUSA', 2) / 2), Math.round(AH / 2) - 10, '#ffffff', 2);
    }

    if (S.debug) {
      var fpsCol = S.fps < 45 ? '#ff7a90' : '#7ceb3a';
      pxText('FPS ' + Math.round(S.fps), 4, AH - 46, fpsCol);
      pxText('NEM ' + dbgEnemyCount() + '  PRT ' + parts.length, 4, AH - 38, '#9fdcff');
      pxText('ANI ' + rings.length + '  GEM ' + gems.length, 4, AH - 30, '#9fdcff');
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
    if (weaponCount() < WEAPON_SLOTS) {
      for (id in WEAPONS) {
        if (!hasWeapon(id)) { pool.push({ kind: 'w', id: id, lvl: 1 }); }
      }
    }
    if (passiveCount() < PASSIVE_SLOTS) {
      for (id in PASSIVES) {
        if (!P.pass[id]) { pool.push({ kind: 'p', id: id, lvl: 1 }); }
      }
    }
    if (pool.length === 0 && atLevelCap()) {
      pool.push({ kind: 'boon', id: 'ascend', lvl: (P.ascend || 0) + 1 });
    }
    return pool;
  }

  function levelUpOptions() {
    var pool = upgradePool();
    var opts = [];
    var want = S.extraPicks > 0 ? 4 : 4;
    while (opts.length < want && pool.length > 0) {
      var idx = (Math.random() * pool.length) | 0;
      opts.push(pool.splice(idx, 1)[0]);
    }
    return opts;
  }

  function ascensionOnly(opts) {
    return opts.length === 1 && opts[0].kind === 'boon';
  }

  function autoAscend() {
    if (!atLevelCap() || !meta.autoAscend) { return false; }
    var pool = upgradePool();
    if (pool.length !== 1 || pool[0].kind !== 'boon') { return false; }
    return true;
  }

  var lastOptions = [];

  function openLevelUp() {
    if (autoAscend()) {
      P.ascend = (P.ascend || 0) + 1;
      meta.ascendSeen = (meta.ascendSeen || 0) + 1;
      recalc();
      saveMeta();
      S.ascendFlash = 0.6;
      popText(P.x, P.y - 26, 'ASCENSIONE ' + P.ascend, '#b58bff');
      if (S.pendingLevels > 0) { S.pendingLevels--; }
      if (S.pendingLevels > 0) { openLevelUp(); return; }
      return;
    }
    S.mode = 'levelup';
    if (joystick.active && !S.stickResume) {
      S.stickResume = { id: joystick.id, ox: joystick.ox, oy: joystick.oy,
        x: joystick.x, y: joystick.y };
    }
    joystick.active = false;
    joystick.id = null;
    var opts = levelUpOptions();
    lastOptions = opts;
    if (opts.length === 0) {
      S.pendingLevels = 0;
      S.mode = 'play';
      hideEl($levelup);
      return;
    }
    $lvlNum.textContent = atLevelCap() ? ('MAX ' + MAX_LEVEL) : String(P.lvl);
    $cards.innerHTML = '';
    for (var i = 0; i < opts.length; i++) {
      (function (opt) {
        var isW = opt.kind === 'w' || opt.kind === 'evo';
        var isBoon = opt.kind === 'boon';
        var meta = isBoon ? BOONS[opt.id] : (isW ? WEAPONS[opt.id] : PASSIVES[opt.id]);
        var el = document.createElement('button');
        el.className = 'card kind-' + (isBoon ? 'boon'
          : (opt.kind === 'evo' ? 'evo' : (isW ? 'weapon' : 'talent')));
        el.setAttribute('data-id', (isW ? 'w:' : 'p:') + opt.id);
        var cardIco = iconEl(isBoon ? meta.icon : (opt.kind === 'evo' ? 'evo_' + opt.id : opt.id));
        if (cardIco) {
          cardIco.className = opt.kind === 'evo' ? 'card-ico gold' : 'card-ico';
          if (cardIco.width !== 56 || cardIco.height !== 56) {
            cardIco.width = 56;
            cardIco.height = 56;
          }
          el.appendChild(cardIco);
        }
        var body = document.createElement('span');
        body.className = 'card-body';
        var tag = isBoon ? ('GRADO ' + opt.lvl)
          : (opt.kind === 'evo' ? ('EVO · Liv. ' + opt.lvl)
            : (opt.lvl === 1 ? 'NUOVO' : 'Liv. ' + opt.lvl));
        body.innerHTML =
          '<b>' + meta.name + '</b>' +
          '<em>' + (isBoon ? 'ASCENSIONE' : (opt.kind === 'evo' ? 'EVOLUZIONE' : (isW ? 'ABILITA' : 'TALENTO'))) +
            ' &middot; ' + tag + '</em>' +
          '<span>' + meta.desc + '</span>';
        if (isBoon) {
          var row = document.createElement('span');
          row.className = 'card-auto';
          var box = document.createElement('input');
          box.type = 'checkbox';
          box.id = 'auto-ascend';
          box.checked = !!meta.autoAscend;
          var lbl = document.createElement('span');
          lbl.textContent = ' NON CHIEDERMELO PIU';
          row.appendChild(box);
          row.appendChild(lbl);
          row.addEventListener('click', function (ev) {
            if (ev && ev.stopPropagation) { ev.stopPropagation(); }
            meta.autoAscend = !meta.autoAscend;
            box.checked = meta.autoAscend;
            saveMeta();
          });
          body.appendChild(row);
        }
        el.appendChild(body);
        el.addEventListener('click', function () { applyUpgrade(opt); });
        $cards.appendChild(el);
      })(opts[i]);
    }
    showEl($levelup);
    S.flash = 0.14;
    S.flashCol = '#ffffff';
    S.hitstop = 0.07;
    sfx.level();
  }

  function tutStep(n) {
    if (!S.tut) { return; }
    S.tut.step = n;
    S.tut.t = 0;
    if (n === 2) {
      for (var i = 0; i < 5; i++) {
        var a = (i / 5) * TAU + 0.4;
        pushGem({ x: P.x + Math.cos(a) * 54, y: P.y + Math.sin(a) * 54, val: 2,
          vx: 0, vy: 0, t: 0 });
      }
    }
    if (n === 3) {
      addXp(Math.max(6, P.xpNext - P.xp + 2));
      S.tut.t = -1.5;
    }
  }

  function tutFinish() {
    S.tut = null;
    S.tutSeen = true;
    try { localStorage.setItem('azeroth.tutorial', '1'); } catch (e) {}
  }

  function updateTutorial(dt) {
    if (!S.tut || S.tut.done) { return; }
    S.tut.t += dt;
    if (S.tut.t > 26) { tutFinish(); return; }
    var dx = P.x - (S.tut.px === undefined ? P.x : S.tut.px);
    var dy = P.y - (S.tut.py === undefined ? P.y : S.tut.py);
    S.tut.px = P.x;
    S.tut.py = P.y;
    if (S.tut.step === 1) {
      S.tut.moved += Math.sqrt(dx * dx + dy * dy);
      if (S.tut.moved > 160) { tutStep(2); }
    } else if (S.tut.step === 2) {
      if (S.tut.gems >= 3) { tutStep(3); }
    } else if (S.tut.step === 3 && S.tut.t > 1.2 && S.pendingLevels === 0 && !S.tut.waited) {
      S.tut.waited = true;
    }
  }

  function drawTutorial() {
    if (!S.tut || S.mode !== 'play') { return; }
    var label = S.tut.step === 1 ? 'TRASCINA PER MUOVERTI'
      : (S.tut.step === 2 ? 'RACCOGLI LE GEMME' : 'SCEGLI UN TALENTO');
    var sub = S.tut.step === 1 ? 'o usa WASD'
      : (S.tut.step === 2 ? 'camminaci sopra' : 'tocca una carta');
    var fade = Math.min(1, S.tut.t / 0.4);
    if (S.tut.t < 0) { fade = Math.min(1, (S.tut.t + 1.5) / 0.4); }
    var w = Math.max(textW(label) * 2, textW(sub)) + 20;
    var h = 30;
    var bx = Math.round(AW / 2 - w / 2);
    var by = Math.round(AH * 0.68);
    g2.globalAlpha = 0.86 * fade;
    hudFrame(bx, by, w, h, 'rgba(6,9,18,0.86)', 'rgba(140,180,255,0.36)');
    g2.globalAlpha = fade;
    pxText(label, Math.round(AW / 2 - textW(label) * 2 / 2), by + 5, '#eaf2ff', 2);
    pxText(sub, Math.round(AW / 2 - textW(sub) / 2), by + 19, '#8fa6c8');
    for (var i = 0; i < 3; i++) {
      var on = S.tut.step > i;
      g2.fillStyle = on ? '#8fd7ff' : 'rgba(140,180,255,0.28)';
      g2.fillRect(Math.round(AW / 2 - 10) + i * 8, by + h - 6, 4, 3);
    }
    g2.globalAlpha = 1;
  }

  function applyUpgrade(opt) {
    if (opt.kind === 'boon') {
      P.ascend = (P.ascend || 0) + 1;
      meta.ascendSeen = (meta.ascendSeen || 0) + 1;
      recalc();
      saveMeta();
      S.flash = 0.34;
      S.flashCol = '#ceff82';
      S.shake = 6;
      S.ascendFlash = 0.9;
      rings.push({ x: P.x, y: P.y, r: 10, grow: 340, maxR: 190, dmg: 0, hit: [], col: '#b58bff' });
      rings.push({ x: P.x, y: P.y, r: 6, grow: 240, maxR: 130, dmg: 0, hit: [], col: '#e8d8ff', thin: true });
      for (var av = 0; av < 14; av++) {
        var aa = (av / 14) * TAU;
        parts.push({ x: P.x, y: P.y, vx: Math.cos(aa) * 240, vy: Math.sin(aa) * 240,
          life: 0.45, max: 0.45, col: av % 2 ? '#b58bff' : '#ffffff', size: 2.4,
          w: 1.8, h: 6, drag: 0.9 });
      }
      sfx.boss();
    } else if (opt.kind === 'evo') {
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
    if (S.tut && S.tut.step === 3) { tutFinish(); }
    if (S.pendingLevels > 0) { S.pendingLevels--; }
    else if ((S.extraPicks || 0) > 0) { S.extraPicks--; }
    if (S.pendingLevels > 0 || (S.extraPicks || 0) > 0) {
      openLevelUp();
      return;
    }
    hideEl($levelup);
    S.mode = 'play';
    resumeStick();
  }

  function resumeStick() {
    var held = S.stickResume;
    S.stickResume = null;
    if (!held || !heldPointers[held.id]) { return; }
    joystick.active = true;
    joystick.id = held.id;
    joystick.ox = held.ox;
    joystick.oy = held.oy;
    joystick.x = held.x;
    joystick.y = held.y;
  }

  var hubPress = { on: false, x: 0, y: 0, t: 0, id: null, moved: 0 };
  var HUB_BTN = { x: 0, y: 0, w: 0, h: 0 };
  var HUB_AUDIO = { x: 0, y: 0, w: 0, h: 0 };

  function hubTapAt(cssX, cssY) {
    if (HUB.tapLock > 0) { return false; }
    var ax = cssX / ART, ay = cssY / ART;
    if (HUB_BTN.w > 0 && ax >= HUB_BTN.x && ax <= HUB_BTN.x + HUB_BTN.w &&
        ay >= HUB_BTN.y && ay <= HUB_BTN.y + HUB_BTN.h) {
      var st = HUB.near || hubNearest();
      if (st) { openStation(st.id); return true; }
      return false;
    }
    var hit = hubTapStation(cssX, cssY);
    if (hit) { openStation(hit.id); return true; }
    return false;
  }

  cv.addEventListener('pointerdown', function (ev) {
    initAudio();
    if (S.mode === 'hub') {
      ev.preventDefault();
      var hax = ev.clientX / ART, hay = ev.clientY / ART;
      if (hax >= HUB_AUDIO.x && hax <= HUB_AUDIO.x + HUB_AUDIO.w &&
          hay >= HUB_AUDIO.y && hay <= HUB_AUDIO.y + HUB_AUDIO.h && HUB_AUDIO.w > 0) {
        openAudio('hub');
        return;
      }
      hubPress.on = true;
      hubPress.x = ev.clientX;
      hubPress.y = ev.clientY;
      hubPress.t = Date.now();
      hubPress.id = ev.pointerId;
      hubPress.moved = 0;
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
    heldPointers[ev.pointerId] = true;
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
    if (hubPress.on && hubPress.id === ev.pointerId) {
      var hdx = ev.clientX - hubPress.x, hdy = ev.clientY - hubPress.y;
      hubPress.moved = Math.max(hubPress.moved, Math.sqrt(hdx * hdx + hdy * hdy));
    }
    if (joystick.id !== ev.pointerId) { return; }
    ev.preventDefault();
    joystick.x = ev.clientX;
    joystick.y = ev.clientY;
  }, { passive: false });

  var heldPointers = {};
  window.addEventListener('pointerdown', function (ev) { heldPointers[ev.pointerId] = true; });
  window.addEventListener('pointermove', function (ev) {
    if (S.stickResume && S.stickResume.id === ev.pointerId) {
      S.stickResume.x = ev.clientX;
      S.stickResume.y = ev.clientY;
    }
  });
  window.addEventListener('pointerup', function (ev) { delete heldPointers[ev.pointerId]; });
  window.addEventListener('pointercancel', function (ev) { delete heldPointers[ev.pointerId]; });

  function endStick(ev) {
    delete heldPointers[ev.pointerId];
    if (S.stickResume && S.stickResume.id === ev.pointerId) { S.stickResume = null; }
    if (hubPress.on && hubPress.id === ev.pointerId) {
      var quick = (Date.now() - hubPress.t) < 450;
      var still = hubPress.moved < 14;
      hubPress.on = false;
      hubPress.id = null;
      if (quick && still && S.mode === 'hub') { hubTapAt(ev.clientX, ev.clientY); }
    }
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
    initAudio();
    keys[ev.key] = true;
    if (S.mode === 'hub' && (ev.key === 'e' || ev.key === 'E' || ev.key === 'Enter' || ev.key === ' ')) {
      hubInteract();
    } else if (S.mode === 'station' && (ev.key === 'Escape' || ev.key === 'e' || ev.key === 'E')) {
      closeStation();
    } else if (S.mode === 'play' && S.paused && ev.key === 'Escape') {
      togglePause();
    }
  });
  window.addEventListener('keyup', function (ev) { keys[ev.key] = false; });

  document.addEventListener('visibilitychange', function () {
    last = 0;
    if (!document.hidden) {
      if (ac && ac.state === 'suspended') { try { ac.resume(); } catch (e) {} }
      resize();
      scheduleFrame();
      return;
    }
    if (S.mode === 'play' && !S.paused) {
      togglePause();
    } else if (S.mode === 'play' && S.paused) {
      renderPauseSheet();
      showEl($pause);
    }
  });

  function pipsText(lvl, max) {
    if (max <= 0) { return ''; }
    if (max > 12) { return 'LIV. ' + lvl + ' / ' + max; }
    var out = '';
    for (var i = 0; i < max; i++) { out += i < lvl ? '\u25CF' : '\u25CB'; }
    return out;
  }

  function setStationInfo(info) {
    if (!$stInfo) { return; }
    if (!info) {
      HUB.infoName = null;
      $stInfo.innerHTML = '<em class="si-idle">Tocca un oggetto: qui leggi che cosa compri, ' +
        'quanto costa e a che livello sei.</em>';
      return;
    }
    HUB.infoName = info.name;
    var lv = info.max > 1 ? '<span class="si-lv">LIV. ' + info.lvl + ' / ' + info.max + '</span>' : '';
    var foot;
    if (info.plain) { foot = ''; }
    else if (info.max === 0) { foot = info.lvl > 0 ? 'SCONFITTO ' + info.lvl + ' VOLTE' : ''; }
    else if (info.locked) { foot = 'SI SBLOCCA COL GRADO PRECEDENTE'; }
    else if (info.lvl >= info.max) { foot = 'AL MASSIMO'; }
    else { foot = 'COSTO ' + info.cost + ' · HAI ' + meta.shards; }
    $stInfo.innerHTML = '<div class="si-top"><b>' + info.name + '</b>' + lv + '</div>' +
      '<em>' + (info.desc || '') + '</em>' +
      '<div class="si-foot' + (info.locked || info.lvl >= info.max || meta.shards < info.cost
        ? ' off' : '') + '">' + foot + '</div>';
  }

  function tileInfo(row, info) {
    row.__info = info;
    stationTiles.push(row);
    row.addEventListener('click', function () { setStationInfo(info); });
    return row;
  }

  function restoreStationInfo() {
    if (!HUB.infoName) { setStationInfo(null); return; }
    for (var i = 0; i < stationTiles.length; i++) {
      var inf = stationTiles[i].__info;
      if (inf && inf.name === HUB.infoName) { setStationInfo(inf); return; }
    }
    setStationInfo(null);
  }

  function shopRow(iconId, name, desc, lvl, max, cost, onBuy, locked, opts) {
    opts = opts || {};
    var row = document.createElement('div');
    row.className = 'tile' + (opts.on ? ' on' : '') + (locked ? ' locked' : '');

    var ic = iconEl(iconId);
    if (ic) { ic.className = 'shop-ico'; row.appendChild(ic); }

    var b = document.createElement('b');
    b.textContent = name;
    if (opts.color) { b.style.color = opts.color; }
    row.appendChild(b);

    if (desc) {
      var em = document.createElement('em');
      em.textContent = desc;
      row.appendChild(em);
    }

    var pips = document.createElement('div');
    pips.className = 'pips';
    pips.textContent = pipsText(lvl, max);
    row.appendChild(pips);

    var btn = document.createElement('button');
    var maxed = lvl >= max;
    btn.className = (locked || maxed || meta.shards < cost) ? 'buy off' : 'buy';
    btn.textContent = locked ? '--'
      : (maxed ? 'MAX' : (cost <= 0 ? (opts.action || 'PRENDI') : String(cost)));
    btn.addEventListener('click', function (ev) {
      if (ev && ev.stopPropagation) { ev.stopPropagation(); }
      if (locked || maxed) { return; }
      if (meta.shards < cost) { return; }
      HUB.infoName = name;
      meta.shards -= cost;
      onBuy();
      saveMeta();
      renderStation(HUB.open);
      sfx.pick();
    });
    row.appendChild(btn);

    return tileInfo(row, { name: name, desc: desc || '', lvl: lvl, max: max,
      cost: cost, locked: !!locked, plain: !!opts.plain });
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
    var rar = RARITY[rw.rarity] || RARITY.poor;

    var row = document.createElement('div');
    row.className = 'tile rar-' + (rw.rarity || 'poor') + (equipped ? ' on' : '');

    var ic = iconEl(rw.icon);
    if (ic) { ic.className = 'shop-ico'; row.appendChild(ic); }

    var tag = document.createElement('span');
    tag.className = 'tile-tag';
    tag.textContent = rar.label;
    tag.style.color = rar.col;
    row.appendChild(tag);

    var b = document.createElement('b');
    b.textContent = rw.name;
    b.style.color = rar.col;
    row.appendChild(b);

    var em = document.createElement('em');
    em.textContent = rw.hp + ' VITA / ' + rw.speed + ' VEL';
    row.appendChild(em);

    var sig = document.createElement('em');
    sig.textContent = rw.sigText || rw.desc;
    row.appendChild(sig);

    var btn = document.createElement('button');
    if (equipped) {
      btn.className = 'buy off';
      btn.textContent = 'IN USO';
    } else if (owned) {
      btn.className = 'buy';
      btn.textContent = 'EQUIPAGGIA';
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
        sfx.buy();
      });
    }
    row.appendChild(btn);
    return tileInfo(row, { name: rw.name, desc: rw.sigText || rw.desc, lvl: equipped ? 1 : 0,
      max: 1, cost: rw.cost, locked: false });
  }

  // ===================================================================
  //  IL CROCEVIA — mappa camminabile: due vendor, fontana, uscita
  // ===================================================================
  var HUB_W = 600, HUB_H = 980, HUB_WALL = 54, HUB_SPEED = 182;

  var HUB = {
    x: 226, y: 604, face: 1, moving: false,
    cx: 0, cy: 0, camReady: false,
    near: null, open: null, t: 0, embers: [], infoName: null,
    interactT: 0, hintT: 0
  };

  var HUB_STATIONS = [
    { id: 'forge', icon: 'wblade', name: 'FUCINA DELLE LAME', npcName: 'RE LICH', kind: 'throne',
      sub: 'Il Re Lich siede sul Trono Gelido e vende armi: quelle che compri non si perdono.',
      x: 148, y: 330, nx: 148, ny: 322, ax: 148, ay: 408, npc: 'lichking',
      talk: 'Ogni lama ha gia scelto il suo padrone.' },
    { id: 'armory', icon: 'armor', name: 'ARMERIA', npcName: 'GARROSH', kind: 'armory',
      sub: 'Garrosh vende ferro da guerra: piu vita, piu armatura, meno pieta.',
      x: 452, y: 330, ax: 452, ay: 400, npc: 'garrosh',
      talk: 'Chi non ha corazza non ha futuro.' },
    { id: 'fountain', icon: 'vitality', name: 'MOONWELL', kind: 'fountain',
      sub: 'L acqua lunare ricorda ogni caduta: qui compri i talenti che restano per sempre.',
      x: 300, y: 620, ax: 300, ay: 678, npc: null, talk: '' },
    { id: 'codex', icon: 'shadow', name: 'CAMPIONI DI AZEROTH', kind: 'codex',
      sub: 'Il libro delle tue caccie: chi hai visto, chi hai piegato, cosa ti resta da abbattere.',
      x: 96, y: 620, ax: 96, ay: 690, npc: null, talk: '' },
    { id: 'gate', icon: 'glaive', name: 'PORTALE DEL FEL', kind: 'gate', gate: true,
      sub: 'Oltre il varco scegli la modalita e parti per Azeroth.',
      x: 300, y: 898, ax: 300, ay: 812, npc: null, talk: '' }
  ];

  var HUB_DECOR = [
    { kind: 'statue', x: 300, y: 168 },
    { kind: 'banner', x: 120, y: 64 }, { kind: 'banner', x: 300, y: 64 }, { kind: 'banner', x: 480, y: 64 },
    { kind: 'torch', x: 66, y: 220 }, { kind: 'torch', x: 534, y: 220 },
    { kind: 'torch', x: 66, y: 520 }, { kind: 'torch', x: 534, y: 520 },
    { kind: 'torch', x: 210, y: 64 }, { kind: 'torch', x: 390, y: 64 },
    { kind: 'brazier', x: 190, y: 906 }, { kind: 'brazier', x: 410, y: 906 },
    { kind: 'crate', x: 74, y: 760 }, { kind: 'crate', x: 106, y: 776 },
    { kind: 'barrel', x: 500, y: 764 }, { kind: 'barrel', x: 528, y: 744 },
    { kind: 'crystal', x: 68, y: 430 }, { kind: 'crystal', x: 96, y: 418 },
    { kind: 'crystal', x: 504, y: 430 }, { kind: 'crystal', x: 532, y: 418 },
    { kind: 'trophy', x: 480, y: 196 }, { kind: 'trophy', x: 404, y: 196 },
    { kind: 'vine', x: 66, y: 330 }, { kind: 'vine', x: 534, y: 330 },
    { kind: 'vine', x: 66, y: 640 }, { kind: 'vine', x: 534, y: 640 },
    { kind: 'rug', x: 300, y: 620 },
    { kind: 'statue', x: 196, y: 856 }, { kind: 'statue', x: 404, y: 856 },
    { kind: 'brazier', x: 232, y: 700 }, { kind: 'brazier', x: 368, y: 700 },
    { kind: 'brazier', x: 232, y: 470 }, { kind: 'brazier', x: 368, y: 470 },
    { kind: 'crystal', x: 214, y: 236 }, { kind: 'crystal', x: 386, y: 236 },
    { kind: 'crate', x: 196, y: 372 }, { kind: 'barrel', x: 196, y: 400 },
    { kind: 'barrel', x: 404, y: 372 }, { kind: 'crate', x: 404, y: 400 },
    { kind: 'vine', x: 74, y: 760 }, { kind: 'vine', x: 526, y: 760 },
    { kind: 'torch', x: 148, y: 430 }, { kind: 'torch', x: 452, y: 430 },
    { kind: 'banner', x: 76, y: 560 }, { kind: 'banner', x: 524, y: 560 }
  ];

  var HUB_SOLIDS = [
    { x: 452, y: 322, w: 64, h: 26 },
    { x: 148, y: 322, w: 58, h: 26 },
    { x: 300, y: 606, w: 92, h: 40 },
    { x: 300, y: 892, w: 112, h: 28 },
    { x: 96, y: 610, w: 54, h: 24 },
    { x: 300, y: 168, w: 48, h: 24 },
    { x: 74, y: 764, w: 24, h: 18 }, { x: 106, y: 780, w: 22, h: 16 },
    { x: 500, y: 768, w: 22, h: 18 }, { x: 528, y: 748, w: 22, h: 18 },
    { x: 190, y: 912, w: 24, h: 16 }, { x: 410, y: 912, w: 24, h: 16 },
    { x: 196, y: 862, w: 46, h: 22 }, { x: 404, y: 862, w: 46, h: 22 },
    { x: 196, y: 376, w: 22, h: 16 }, { x: 404, y: 376, w: 22, h: 16 }
  ];

  var CHAMP_FRAME = { aman: 384, xavius: 128, sylvanas: 128, grommash: 128 };
  var CHAMP_ANIM = { cols: 4, fps: 2.6, frame: (function () {
    var f = {};
    for (var id in BOSS_ROSTER) { f[id] = CHAMP_FRAME[id] || 192; }
    return f;
  })() };
  var champAnimImg = {}, champAnimReady = {};

  function preloadChampAnim() {
    if (typeof Image === 'undefined') { return; }
    var keys = Object.keys(CHAMP_ANIM.frame);
    var next = function (i) {
      if (i >= keys.length) { return; }
      var k = keys[i];
      var im = new Image();
      im.onload = function () {
        if (!im.width || !im.height) { return next(i + 1); }
        champAnimImg[k] = im;
        champAnimReady[k] = true;
        next(i + 1);
      };
      im.onerror = function () { next(i + 1); };
      im.src = 'assets/enemies/' + k + '_anim.png';
    };
    next(0);
  }

  var CHAMP_ATK = { cols: 4, hold: 0.55 };
  var champAtkImg = {}, champAtkReady = {};

  function preloadChampAtk() {
    if (typeof Image === 'undefined') { return; }
    var keys = Object.keys(CHAMP_ANIM.frame);
    var next = function (i) {
      if (i >= keys.length) { return; }
      var k = keys[i];
      var im = new Image();
      im.onload = function () {
        if (!im.width || !im.height) { return next(i + 1); }
        champAtkImg[k] = im;
        champAtkReady[k] = true;
        next(i + 1);
      };
      im.onerror = function () { next(i + 1); };
      im.src = 'assets/enemies/' + k + '_atk.png';
    };
    next(0);
  }

  var ENEMY_IMG_SRC = {
    footman: 'assets/enemies/footman.png',
    grunt: 'assets/enemies/grunt.png',
    sentinel: 'assets/enemies/sentinel.png',
    rifleman: 'assets/enemies/rifleman.png',
    kirintor: 'assets/enemies/kirintor.png',
    druid: 'assets/enemies/druid.png',
    priest: 'assets/enemies/priest.png',
    huntress: 'assets/enemies/huntress.png',
    maiev: 'assets/enemies/maiev.png',
    tyrande: 'assets/enemies/tyrande.png',
    jaina: 'assets/enemies/jaina.png',
    treant: 'assets/enemies/treant.png',
    elemental: 'assets/enemies/elemental.png',
    knight: 'assets/enemies/knight.png',
    paladin: 'assets/enemies/paladin.png',
    malfurion: 'assets/enemies/malfurion.png',
    thrall: 'assets/enemies/thrall.png',
    varian: 'assets/enemies/varian.png',
    uther: 'assets/enemies/uther.png',
    anduin: 'assets/enemies/anduin.png',
    khadgar: 'assets/enemies/khadgar.png',
    velen: 'assets/enemies/velen.png',
    aman: 'assets/enemies/aman.png',
    imp: 'assets/enemies/imp.png',
    geist: 'assets/enemies/geist.png',
    bogbeast: 'assets/enemies/bogbeast.png',
    xavius: 'assets/enemies/xavius.png',
    sylvanas: 'assets/enemies/sylvanas.png',
    grommash: 'assets/enemies/grommash.png'
  };
  var enemyPhotoImg = {};
  var enemyPhotoReady = {};
  var enemyPhotoFlat = {};

  var ENEMY_WALK = { cols: 4, fps: 7, keys: {
    footman: 1, grunt: 1, sentinel: 1, rifleman: 1, kirintor: 1, druid: 1,
    priest: 1, huntress: 1, knight: 1, paladin: 1, treant: 1, elemental: 1,
    imp: 1, geist: 1, bogbeast: 1
  } };
  var walkImg = {}, walkReady = {};

  var ENEMY_ATK = { cols: 4, fps: 9, hold: 0.30 };
  var atkImg = {}, atkReady = {};

  function preloadAtkArt() {
    if (typeof Image === 'undefined') { return; }
    var keys = Object.keys(ENEMY_WALK.keys);
    var next = function (i) {
      if (i >= keys.length) { return; }
      var k = keys[i];
      var im = new Image();
      im.onload = function () {
        if (!im.width || !im.height) { return next(i + 1); }
        atkImg[k] = im;
        atkReady[k] = true;
        next(i + 1);
      };
      im.onerror = function () { next(i + 1); };
      im.src = 'assets/enemies/' + k + '_atk.png';
    };
    next(0);
  }

  function preloadWalkArt() {
    if (typeof Image === 'undefined') { return; }
    var keys = Object.keys(ENEMY_WALK.keys);
    var next = function (i) {
      if (i >= keys.length) { return; }
      var k = keys[i];
      var im = new Image();
      im.onload = function () {
        if (!im.width || !im.height) { return next(i + 1); }
        walkImg[k] = im;
        walkReady[k] = true;
        next(i + 1);
      };
      im.onerror = function () { next(i + 1); };
      im.src = 'assets/enemies/' + k + '_walk.png';
    };
    next(0);
  }

  function enemyPhoto(key) {
    return enemyPhotoReady[key] ? enemyPhotoImg[key] : null;
  }

  function preloadEnemyArt() {
    if (typeof Image === 'undefined') { return; }
    for (var key in ENEMY_IMG_SRC) {
      (function (k) {
        var im = new Image();
        im.onload = function () {
          if (!im.width || !im.height) { return; }
          enemyPhotoImg[k] = im;
          enemyPhotoReady[k] = true;
          try {
            var c = document.createElement('canvas');
            c.width = im.width;
            c.height = im.height;
            var cx = c.getContext('2d');
            if (cx) {
              cx.drawImage(im, 0, 0);
              cx.globalCompositeOperation = 'source-in';
              cx.fillStyle = '#ffffff';
              cx.fillRect(0, 0, c.width, c.height);
              enemyPhotoFlat[k] = c;
            }
          } catch (e) { enemyPhotoFlat[k] = null; }
        };
        im.src = ENEMY_IMG_SRC[k];
      })(key);
    }
  }

  var HERO_IMG_SRC = 'assets/sprites/hero_illidan.png';
  var HERO_MIPS = {
    96: 'assets/sprites/hero_illidan_96.png',
    62: 'assets/sprites/hero_illidan_62.png'
  };
  var heroPhoto = null;
  var heroPhotoReady = false;
  var heroMip = {};
  var HERO_ANIM = {
    src: 'assets/sprites/hero_anim.png',
    frame: 64,
    cols: 6,
    rows: { idle: { y: 0, count: 4, fps: 4 }, walk: { y: 1, count: 6, fps: 10 },
      attack: { y: 2, count: 6, fps: 27 } }
  };
  var heroAnimSheet = null;
  var heroAnimReady = false;

  function preloadHeroAnim() {
    if (typeof Image === 'undefined') { return; }
    var im = new Image();
    im.onload = function () {
      if (!im.width || !im.height) { return; }
      heroAnimSheet = im;
      heroAnimReady = true;
    };
    im.src = HERO_ANIM.src;
  }

  function heroAnimRow(state, t, swing) {
    var rows = HERO_ANIM.rows;
    if (state === 'attack') { return { row: rows.attack.y, col: Math.min(5, (swing || 0)) }; }
    if (state === 'walk') { return { row: rows.walk.y, col: Math.floor(t * rows.walk.fps) % rows.walk.count }; }
    return { row: rows.idle.y, col: Math.floor(t * rows.idle.fps) % rows.idle.count };
  }

  function heroAnimState() {
    if (P.swing > 0) { return 'attack'; }
    return P.moving ? 'walk' : 'idle';
  }

  function heroAnimCell() {
    var state = heroAnimState();
    var col = 0;
    if (state === 'attack') { col = Math.min(5, Math.floor((1 - P.swing / 0.22) * 6)); }
    else { col = heroAnimRow(state, S.t, 0).col; }
    return { state: state, row: HERO_ANIM.rows[state].y, col: Math.max(0, col) };
  }

  function heroAnimSource(cell) {
    var f = HERO_ANIM.frame;
    return { sx: cell.col * f, sy: cell.row * f, sw: f, sh: f };
  }

  function preloadHeroArt() {
    if (typeof Image === 'undefined') { return; }
    var im = new Image();
    im.onload = function () {
      if (!im.width || !im.height) { return; }
      heroPhoto = im;
      heroPhotoReady = true;
    };
    im.src = HERO_IMG_SRC;
    for (var size in HERO_MIPS) {
      (function (key, src) {
        var s = new Image();
        s.onload = function () {
          if (s.width && s.height) { heroMip[key] = s; }
        };
        s.src = src;
      })(Number(size), HERO_MIPS[size]);
    }
  }

  function heroSprite(size) {
    if (size && heroMip[size]) { return heroMip[size]; }
    return heroPhotoReady ? heroPhoto : null;
  }

  var NPC_IMG_SRC = { lichking: 'assets/npc/lichking.png', garrosh: 'assets/npc/garrosh.png' };
  var NPC_ANIM_SRC = { lichking: 'assets/npc/lichking_anim.png', garrosh: 'assets/npc/garrosh_anim.png' };
  var NPC_ANIM = { frame: 128, cols: 4, fps: 3 };
  var npcAnimImg = {}, npcAnimReady = {};

  function preloadNpcAnim() {
    if (typeof Image === 'undefined') { return; }
    for (var key in NPC_ANIM_SRC) {
      (function (k) {
        var im = new Image();
        im.onload = function () {
          if (!im.width || !im.height) { return; }
          npcAnimImg[k] = im;
          npcAnimReady[k] = true;
        };
        im.src = NPC_ANIM_SRC[k];
      })(key);
    }
  }
  var NPC_IMG_H = { lichking: 124, garrosh: 124 };
  var NPC_IMG_TOP = {};

  function measureNpcTop(key, img) {
    try {
      var c = document.createElement('canvas');
      c.width = img.width;
      c.height = img.height;
      var cx = c.getContext('2d');
      if (!cx) { return; }
      cx.drawImage(img, 0, 0);
      var data = cx.getImageData(0, 0, img.width, img.height).data;
      for (var y = 0; y < img.height; y++) {
        for (var x = 0; x < img.width; x++) {
          if (data[(y * img.width + x) * 4 + 3] > 24) {
            NPC_IMG_TOP[key] = y / img.height;
            return;
          }
        }
      }
    } catch (e) { NPC_IMG_TOP[key] = 0; }
  }
  var npcImg = {}, npcReady = {};

  function preloadNpcArt() {
    if (typeof Image === 'undefined') { return; }
    for (var key in NPC_IMG_SRC) {
      (function (k) {
        var im = new Image();
        im.onload = function () {
          if (!im.width || !im.height) { return; }
          npcImg[k] = im;
          npcReady[k] = true;
          measureNpcTop(k, im);
          delete npcPhotoCanvas[k];
          if (S.mode === 'station' && HUB.open) { renderStation(HUB.open); }
        };
        im.src = NPC_IMG_SRC[k];
      })(key);
    }
  }

  var HUB_PROP_SRC = {
    fountain: { src: 'assets/hub/fountain.png', w: 112, h: 72 },
    gate: { src: 'assets/hub/gate.png', w: 128, h: 116 },
    throne: { src: 'assets/hub/throne.png', w: 112, h: 124 },
    armory: { src: 'assets/hub/armory.png', w: 124, h: 112 },
    statue: { src: 'assets/hub/statue.png', w: 92, h: 124 },
    brazier: { src: 'assets/hub/brazier.png', w: 36, h: 50 },
    torch: { src: 'assets/hub/torch.png', w: 26, h: 54 },
    codex: { src: 'assets/hub/codex.png', w: 84, h: 80 },
    banner: { src: 'assets/hub/banner.png', w: 36, h: 60 },
    crate: { src: 'assets/hub/crate.png', w: 30, h: 30 },
    barrel: { src: 'assets/hub/barrel.png', w: 28, h: 34 },
    crystal: { src: 'assets/hub/crystal.png', w: 34, h: 44 },
    trophy: { src: 'assets/hub/trophy.png', w: 30, h: 52 },
    vine: { src: 'assets/hub/vine.png', w: 30, h: 58 },
    rug: { src: 'assets/hub/rug.png', w: 96, h: 152, oy: 72 }
  };
  var hubPropImg = {}, hubPropReady = {};

  var TILE_KEYS = {
    floor: ['floor0', 'floor1', 'floor2', 'floor3', 'floor4', 'floor5'],
    path: ['path0', 'path1', 'path2'],
    wall: ['brick0', 'brick1']
  };
  var hubTileImg = {}, hubTileReady = {};

  function preloadHubTiles() {
    if (typeof Image === 'undefined') { return; }
    for (var group in TILE_KEYS) {
      for (var i = 0; i < TILE_KEYS[group].length; i++) {
        (function (k) {
          var im = new Image();
          im.onload = function () {
            if (!im.width || !im.height) { return; }
            hubTileImg[k] = im;
            hubTileReady[k] = true;
          };
          im.src = 'assets/hub/tile_' + k + '.png';
        })(TILE_KEYS[group][i]);
      }
    }
  }

  function hubTile(group, h) {
    var keys = TILE_KEYS[group];
    var idx;
    if (group === 'wall') { idx = h > 0.5 ? 1 : 0; }
    else if (group === 'path') { idx = h > 0.72 ? 0 : (h > 0.36 ? 1 : 2); }
    else {
      idx = h < 0.34 ? 0 : (h < 0.62 ? 1 : (h < 0.74 ? 2 : (h < 0.84 ? 3 :
        (h < 0.93 ? 4 : 5))));
    }
    var key = keys[idx];
    return hubTileReady[key] ? hubTileImg[key] : null;
  }

  function preloadHubProps() {
    if (typeof Image === 'undefined') { return; }
    for (var key in HUB_PROP_SRC) {
      (function (k) {
        var im = new Image();
        im.onload = function () {
          if (!im.width || !im.height) { return; }
          hubPropImg[k] = im;
          hubPropReady[k] = true;
        };
        im.src = HUB_PROP_SRC[k].src;
      })(key);
    }
  }

  function hubPropDraw(key, x, y) {
    var def = HUB_PROP_SRC[key];
    if (!def || !hubPropReady[key]) { return false; }
    var w = def.w, h = def.h;
    var left = Math.round(x - w / 2), top = Math.round(y - h + 5 + (def.oy || 0));
    if (left > W || left + w < 0 || top > H || top + h < 0) { return true; }
    var smooth = g2.imageSmoothingEnabled;
    g2.imageSmoothingEnabled = false;
    g2.drawImage(hubPropImg[key], left, top, w, h);
    g2.imageSmoothingEnabled = smooth;
    return true;
  }

  var npcPhotoCanvas = {};
  function npcSprite(key) {
    if (npcPhotoCanvas[key]) { return npcPhotoCanvas[key]; }
    if (!npcReady[key] || !npcImg[key]) { return null; }
    var im = npcImg[key];
    var cw = 96;
    var ratio = im.height / im.width;
    var c = document.createElement('canvas');
    c.width = cw;
    c.height = Math.max(1, Math.round(cw * ratio));
    var cx = c.getContext('2d');
    if (!cx) { return null; }
    cx.imageSmoothingEnabled = true;
    cx.imageSmoothingQuality = 'high';
    cx.drawImage(im, 0, 0, c.width, c.height);
    npcPhotoCanvas[key] = c;
    return c;
  }

  var HUB_NPC_ART = {
    lichking: {
      w: 40, h: 54,
      pal: { K: '#07080f', M: '#7d93b0', m: '#4a5b74', d: '#2c3a4e', i: '#a8d8f8', I: '#dff4ff', E: '#8ff0ff', W: '#ffffff', c: '#161d2c', C: '#232c3d', b: '#c3d2e0', B: '#8f9fb4', G: '#c9a94a', g: '#8a6f2a', s: '#5f7fa4', k: '#0b0e16' },
      rows: [
        '...................K....................',
        '..................KIK...................',
        '.................KKIKK..................',
        '................KIKIKIKK................',
        '...............KiiiiiiiiK...............',
        '..............KbbbbbbbbbbK..............',
        '..............KKmMMMMMMmKK..............',
        '.............KBbmMMMMMMmbBK.............',
        '............KBbKddddddddKbBK...KKKKKKKKK',
        '...........KBbKKddddddddKKbBK.KGGGGGGGGG',
        '........KKKBbK.KddddddddK.KbBKKggggggggg',
        '.......KIiBbK..KkWWkkWWkK..KbBKKKbbbbbbK',
        '.....KKKIiKK..KKkEEkkEEkK.K.KK..KbkbbkbK',
        '....KIiKIiK..KBKkkkkkkkkKKBK....KbbbbbbK',
        '....KIiKKK...KBKbbbbbbbbKKBK....KbBBBBbK',
        '....KIiK.....KBKbkkbbkkbKKBK.....KMbbMK.',
        '.....KKKKKKKKKBKbbbkkbbbKKBKKKKKKKMIBMK.',
        '....KbbbbbbbbbBKbbbiibbbKKBbbbbbbbMIBMK.',
        '....KMmmmmmmmMBKbBBBBBBbKKBMmmmmmmMIBMK.',
        '....KMmmmmmmmMKKKKKKKKKKKKKMmmmmmmMEBMK.',
        '....KMmbbbbbmMCCCCCCCCCCCCCMmbbbbbMIBMK.',
        '....KMmbkkkbmMcmddddddddmccMmbkkkbMIBMK.',
        '....KMmbkkkbmMcmddddddddmccMmbkkkbMIBMK.',
        '....KMmbbbbbmMcmMMMMMMMMmccMmbbbbbMIBMK.',
        '....KMmbkbkbmMcmMGGGGGGMmccMmbbbbbMIBMK.',
        '....KMmbBBBbmMcmMMMGGMMMmccMmbbbbbMEBMK.',
        '....KMMMMmmmmmcmMddddddMmccmmmmmMMMIBMK.',
        '.....KKCCmMMMmcmMEiiiiEMmccmMMMmCCMIBMK.',
        '......KCCmMMMmcmMdiWWidMmccmMMMmCCMIBMK.',
        '......KCCmMMMmcmMdiiiidMmccmMMMmCCMIBMK.',
        '......KCCmMMMmcmMEddddEMmccmMMMmCCMIBMK.',
        '......KCCdddddcmMMMMMMMMmccdddddCCMEBMK.',
        '......KCCdddddcmMMMMMMMMmccdddddCCMIBMK.',
        '......KCCmMMMmcmMMMMMMMMmccmMMMmCCMIBMK.',
        '......KCCmMMMmckkkkkkkkkkccmMMMmCCMIBMK.',
        '......KCCmMMMmckddbbbbddkccmMMMmCCMIBMK.',
        '......KCCmmmmmdkkkkkkkkkkddmmmmmCCMIBMK.',
        '......KCCMMMMMdkkkkkkkkkkddMMMMMCCMEBMK.',
        '......KCCMdddMmmmdccccdmmmdMdddMCCMIBMK.',
        '......KCCMdddMmmmdccccdmmmdMdddMCCMIBMK.',
        '......KCCMdddMmmmdccccdmmmdMdddMCCMIBMK.',
        '......KCCMMMMMmmmdccccdmmmdMMMMMCCMIBMK.',
        '......KCCccccdmmmdccccdmmmdcccccCCMbbMK.',
        '......KCCccccdmmmdccccdmmmdcccccCCMMMMK.',
        '......KCCccccdmmmdccccdmmmdcccccCCGGGGK.',
        '.....KcccccccdmmmdccccdmmmdcccccccGkkGK.',
        '......KccccccdddddccccdddddccccccKGGGGK.',
        '......KccccmMMMMMMmccmMMMMMMmccccKKKKK..',
        '.....KcccccmmmmmmmmccmmmmmmmmcccccK.....',
        '......KccccmmmmmmmmccmmmmmmmmccccK......',
        '.......KcccmmmmmmmmccmmmmmmmmcccK.......',
        '........KKkkkkkkkkkkkkkkkkkkkkKK........',
        '.........KkkkkkkkkkkkkkkkkkkkkK.........',
        '..........KKKKKKKKKKKKKKKKKKKK..........'
      ]
    },
    garrosh: {
      w: 40, h: 54,
      pal: { K: '#0a0705', s: '#7d9a46', S: '#97b556', t: '#4f6626', h: '#141110', A: '#6b5334', a: '#8a6a42', o: '#d0ab4a', k: '#241a11', d: '#3a2a1c', g: '#4f6d28', E: '#ffd24a', T: '#f7f1de', B: '#9db0c2', b: '#cbd8e6', f: '#5a4630', F: '#2c2218' },
      rows: [
        '...................KK...................',
        '..................KFFK..................',
        '.................KhhhhK.................',
        '.................KhhhhK............KKKKK',
        '.................KhhhhK...........KBBBBB',
        '.................KhhhhK..........KbbbbbB',
        '.................KhhhhK..........KbbbbEB',
        '................KKhhhhKKK........KbbbbbB',
        '...............KsSSSSSSSsK.......KBBBBBB',
        '...............KtssssssstK......KbbbbbbB',
        '.............K.KtttttttttKK.....KbbbbbEB',
        '............KoKKtEEsssEEtKoK....KbbbbbbB',
        '.......K...K.KhhtEEsssEEthhK.....KBBBBBB',
        '......KTK.KTKKhhtsssssssthhK....Kkkkkkkk',
        '.....KTK.KTKKKhhTsssssssThhKKK..KAkkkkkk',
        '....KTKKKThFFFhhTsssssssThhFFhKKKaaKKKKK',
        '...KhhFhFhFhhFhhssssssssshhhhFhFhaBBBBBB',
        '...KFFFFFFFFFFhhsskkkkksshhFFFFFFbbbbbbB',
        '...KhhFhFhFhhFhhsTsssssTshhhhFhFhbbbbbEB',
        '...KFFFFFFFFFFhhFFFFFFFFFhhFFFFFFbbbbbbB',
        '...KBBBBBBBBBBFFFFFFFFFFFFFBBBBBBbbbbbbB',
        '...KBbbbbbbbbBtsSSSSSSSSsstBbbbbbbbbbbbB',
        '...KBbbbbbbbbBtsSSSSSSSSsstBbbbbbbbbbbEB',
        '...KBbBBBBBBbBtssssssssssstBbBBBBbbbbbbB',
        '...KBbBBBBBBbBtsSSSSsSSSSstBbBBBBbbbbbbB',
        '...KBbbbbbbbbBtsSttSsSSSSstBbbbbbbbbbbbB',
        '...KBttssssssBtsSSSSsSSSSstBsssssABBBBBB',
        '...KBttssssssBtsSSSSsSSSSstBsssskkkkBKKK',
        '....KttssssssttsSSSSsSSSSsttsssskookK...',
        '....KttsssssskkkkkkookkkkkktsssskkkkK...',
        '....KttsssssstAAAAAAAAAAAAttsssskkkkK...',
        '....KggggggggttsssttsttsssttgggggaagK...',
        '....KggggggggttsssttsttsssttgggggAagK...',
        '....KttssssssttsssttsttsssttsssssaatK...',
        '....KttssssssttsssttsttsssttsssssaatK...',
        '....KttsssssskkkkkkkkkkkkkkAsssssAatK...',
        '....KttssssssAAooATTTTAooAAAsssssaatK...',
        '....KttssssssAAAAAkAAkAAAAAAsssssaatK...',
        '....KooooooooAAAAAAAAAAAAAAAAAAAAAaAK...',
        '....KAAAAAAAAAAAAAAKKAAAAAAKAAAAAaaAK...',
        '....KAaaaaaaAAAAAAAKKAAAAAAKAaaaaaaAK...',
        '....KAaaaaaaAAAAAAAKKAAAAAAKAaaaaAaAK...',
        '....KAaaaaaaAkddddkKKkddddkKAaaaaaaAK...',
        '.....KssssssKkddddkKKkddddkKKsssssssK...',
        '.....KttssttKkddddkKKkddddkKttstssstK...',
        '.....KssssssKkddddkKKkddddkKKsssssssK...',
        '......KKKKKAoooooooAAoooooooAKKsssssK...',
        '..........KAAAAAAAAAAAAAAAAAAK.KKAaK....',
        '..........KAAAAAAAAAAAAAAAAAAK..KaaK....',
        '..........KAAAAAAAAAAAAAAAAAAK..KaaK....',
        '..........KAAAAAAAAAAAAAAAAAAK..KaaK....',
        '.........KkkkkkkkkkkkkkkkkkkkkK..KK.....',
        '.........KkkkkkkkkkkkkkkkkkkkkK.........',
        '..........KKKKKKKKKKKKKKKKKKKK..........'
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
    MUSIC.boss = false;
    musicSet('hub');
    hideEl($station);
    hideEl($over);
    hideEl($levelup);
    initAudio();
  }

  function hubRespawn() {
    HUB.x = 300;
    HUB.y = 768;
    HUB.face = 1;
    hubEnter();
  }

  function hubNearest() {
    var best = null, bestD = 1e9;
    for (var i = 0; i < HUB_STATIONS.length; i++) {
      var st = HUB_STATIONS[i];
      var dx = st.ax - HUB.x, dy = st.ay - HUB.y;
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d < 124 && d < bestD) { best = st; bestD = d; }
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
      var px = HUB.x, py = HUB.y;
      var nx = px + mx * HUB_SPEED * dt;
      var ny = py + my * HUB_SPEED * dt;
      var r = 11;
      for (var i = 0; i < HUB_SOLIDS.length; i++) {
        var s = HUB_SOLIDS[i];
        var boxL = s.x - s.w / 2, boxR = s.x + s.w / 2;
        var boxT = s.y - s.h, boxB = s.y;
        if (nx + r <= boxL || nx - r >= boxR || ny + r <= boxT || ny - r >= boxB) { continue; }
        if (px + r <= boxL) { nx = boxL - r; }
        else if (px - r >= boxR) { nx = boxR + r; }
        else if (py + r <= boxT) { ny = boxT - r; }
        else if (py - r >= boxB) { ny = boxB + r; }
        else { nx = px; ny = py; }
      }
      HUB.x = hubClamp(nx, HUB_WALL + 14, HUB_W - HUB_WALL - 14);
      HUB.y = hubClamp(ny, HUB_WALL + 34, HUB_H - 46);
    }

    HUB.near = hubNearest();
    HUB.hintT += dt;
    if (HUB.tapLock > 0) { HUB.tapLock -= dt; }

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
    g2.ellipse(x, y, w, w * 0.4, 0, 0, TAU);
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
    var tile = 46;
    g2.fillStyle = '#07090f';
    g2.fillRect(0, 0, W, H);

    var x0 = Math.floor(camx / tile) - 1, y0 = Math.floor(camy / tile) - 1;
    var cols = Math.ceil(W / tile) + 3, rows = Math.ceil(H / tile) + 3;
    var tones = ['#3b3642', '#332f3c', '#443e4b', '#2f2b37'];
    for (var ty = 0; ty < rows; ty++) {
      for (var tx = 0; tx < cols; tx++) {
        var gx = x0 + tx, gy = y0 + ty;
        var wx = gx * tile, wy = gy * tile;
        var sx = Math.round(wx - camx), sy = Math.round(wy - camy);
        var h = hash2(gx, gy);
        var inRoom = wx >= HUB_WALL - tile && wx < HUB_W - HUB_WALL &&
          wy >= HUB_WALL - tile && wy < HUB_H - HUB_WALL;
        if (!inRoom) {
          g2.fillStyle = h > 0.5 ? '#1d1a26' : '#181622';
          g2.fillRect(sx, sy, tile, tile);
          g2.fillStyle = 'rgba(0,0,0,0.42)';
          g2.fillRect(sx, sy + tile - 5, tile, 5);
          g2.fillStyle = 'rgba(255,226,190,0.05)';
          g2.fillRect(sx + 1, sy + 1, tile - 2, 2);
          continue;
        }
        var path = Math.abs(wx + tile / 2 - 300) < 62 || Math.abs(wy + tile / 2 - 600) < 58;
        var img = hubTile(path ? 'path' : 'floor', h);
        if (img) {
          g2.drawImage(img, sx, sy, tile, tile);
        } else {
          g2.fillStyle = path ? (h > 0.5 ? '#494252' : '#514a59') : tones[(h * 4) | 0];
          g2.fillRect(sx, sy, tile, tile);
          g2.fillStyle = 'rgba(0,0,0,0.32)';
          g2.fillRect(sx, sy + tile - 2, tile, 2);
          g2.fillRect(sx + tile - 2, sy, 2, tile);
          g2.fillStyle = path ? 'rgba(255,232,196,0.10)' : 'rgba(255,232,196,0.05)';
          g2.fillRect(sx, sy, tile - 2, 1);
          g2.fillRect(sx, sy, 1, tile - 2);
        }
        var d = hash2(gx * 5 + 3, gy * 11 + 7);
        if (d > 0.96) {
          g2.fillStyle = 'rgba(181,139,255,0.16)';
          g2.fillRect(sx + 18, sy + 10, 3, 3);
        }
      }
    }

    var lights = [];
    for (var di = 0; di < HUB_DECOR.length; di++) {
      var dd = HUB_DECOR[di];
      if (dd.kind === 'torch') { lights.push({ x: dd.x, y: dd.y, r: 78, c: '255,178,92', a: 0.12 }); }
      else if (dd.kind === 'brazier') { lights.push({ x: dd.x, y: dd.y, r: 88, c: '150,240,90', a: 0.09 }); }
    }
    for (var si2 = 0; si2 < HUB_STATIONS.length; si2++) {
      var ss = HUB_STATIONS[si2];
      var lc = ss.id === 'armory' ? '255,140,70' : (ss.id === 'forge' ? '150,220,255' :
        (ss.id === 'gate' ? '170,120,255' : '120,235,200'));
      lights.push({ x: ss.x, y: ss.y + 24, r: ss.id === 'gate' ? 124 : 100, c: lc, a: 0.10 });
    }
    for (var li = 0; li < lights.length; li++) {
      var lp = lights[li];
      var gx2 = lp.x - camx, gy2 = lp.y - camy;
      if (gx2 < -200 || gy2 < -200 || gx2 > W + 200 || gy2 > H + 200) { continue; }
      var ringsN = 4;
      for (var rg = ringsN; rg >= 1; rg--) {
        var rr = lp.r * (rg / ringsN);
        g2.fillStyle = 'rgba(' + lp.c + ',' + (lp.a * (1 - (rg - 1) / ringsN) * 0.6).toFixed(3) + ')';
        g2.beginPath(); g2.arc(gx2, gy2, rr, 0, TAU); g2.fill();
      }
    }

    var ccx = 220 - camx, ccy = 470 - camy;
    g2.strokeStyle = 'rgba(124,235,58,0.16)';
    g2.lineWidth = 2;
    g2.beginPath(); g2.arc(ccx, ccy, 66, 0, TAU); g2.stroke();
    g2.strokeStyle = 'rgba(181,139,255,0.12)';
    g2.beginPath(); g2.arc(ccx, ccy, 82, 0, TAU); g2.stroke();
    for (var k = 0; k < 16; k++) {
      var a = (k / 16) * TAU;
      g2.fillStyle = k % 2 ? 'rgba(124,235,58,0.22)' : 'rgba(181,139,255,0.18)';
      g2.fillRect(Math.round(ccx + Math.cos(a) * 74) - 1, Math.round(ccy + Math.sin(a) * 74) - 1, 3, 3);
    }

    var lx = HUB_WALL - camx, rx = HUB_W - HUB_WALL - camx;
    var ty2 = HUB_WALL - camy, by2 = HUB_H - HUB_WALL - camy;

    if (ty2 > -40) {
      g2.fillStyle = '#0e111a';
      g2.fillRect(0, 0, W, Math.max(0, ty2));
      for (var rowI = 0; rowI < 3; rowI++) {
        var rowY = ty2 - 20 - rowI * 20;
        if (rowY > -24) {
          for (var bx = -46; bx < W + 46; bx += 46) {
            var off = (rowI % 2) ? 23 : 0;
            var shade = hash2(Math.floor((bx + camx) / 46), rowI);
            var brick = hubTile('wall', shade);
            if (brick) {
              g2.drawImage(brick, bx + off, rowY, 44, 18);
            } else {
              g2.fillStyle = shade > 0.5 ? '#1b202c' : '#171b25';
              g2.fillRect(bx + off, rowY, 44, 18);
              g2.fillStyle = 'rgba(255,255,255,0.04)';
              g2.fillRect(bx + off, rowY, 44, 1);
            }
          }
        }
      }
      g2.fillStyle = '#2c3346';
      g2.fillRect(0, ty2 - 3, W, 3);
      g2.fillStyle = 'rgba(124,235,58,0.20)';
      g2.fillRect(0, ty2, W, 1);
    }
    if (by2 < H) {
      g2.fillStyle = 'rgba(4,6,12,0.66)';
      g2.fillRect(0, by2, W, H - by2);
      g2.fillStyle = 'rgba(124,235,58,0.14)';
      g2.fillRect(0, by2, W, 1);
    }
    if (lx > -40) {
      g2.fillStyle = 'rgba(5,7,13,0.55)';
      g2.fillRect(0, 0, Math.max(0, lx), H);
      g2.fillStyle = 'rgba(124,235,58,0.12)';
      g2.fillRect(Math.max(0, lx - 2), 0, 2, H);
    }
    if (rx < W + 40) {
      g2.fillStyle = 'rgba(5,7,13,0.55)';
      g2.fillRect(Math.min(W, rx), 0, W - Math.min(W, rx), H);
      g2.fillStyle = 'rgba(124,235,58,0.12)';
      g2.fillRect(Math.min(W - 1, rx), 0, 2, H);
    }

    var path = 220 - camx;
    g2.fillStyle = 'rgba(124,235,58,0.05)';
    g2.fillRect(path - 38, 0, 76, H);
    g2.fillStyle = 'rgba(124,235,58,0.10)';
    g2.fillRect(path - 38, 0, 1, H);
    g2.fillRect(path + 37, 0, 1, H);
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
    g2.fillStyle = 'rgba(120,230,255,0.05)';
    g2.beginPath(); g2.ellipse(x, y + 12, 64, 22, 0, 0, TAU); g2.fill();
    hubShadow(x, y + 14, 48);

    g2.fillStyle = '#10161d';
    g2.beginPath(); g2.ellipse(x, y + 2, 54, 24, 0, 0, TAU); g2.fill();
    g2.fillStyle = '#6d7482';
    g2.beginPath(); g2.ellipse(x, y, 52, 22, 0, 0, TAU); g2.fill();
    g2.fillStyle = '#8d95a6';
    g2.beginPath(); g2.ellipse(x, y - 3, 50, 20, 0, 0, TAU); g2.fill();
    g2.fillStyle = '#a8b0c0';
    g2.beginPath(); g2.ellipse(x, y - 5, 46, 17, 0, 0, TAU); g2.fill();

    g2.fillStyle = '#123041';
    g2.beginPath(); g2.ellipse(x, y - 4, 40, 14, 0, 0, TAU); g2.fill();
    g2.fillStyle = '#1d6f96';
    g2.beginPath(); g2.ellipse(x, y - 5, 37, 12, 0, 0, TAU); g2.fill();
    g2.fillStyle = '#2fa8cf';
    g2.beginPath(); g2.ellipse(x, y - 5, 32, 10, 0, 0, TAU); g2.fill();
    g2.fillStyle = '#6ee6ff';
    g2.beginPath(); g2.ellipse(x, y - 6, 24, 7, 0, 0, TAU); g2.fill();
    g2.fillStyle = '#c8f8ff';
    g2.beginPath(); g2.ellipse(x, y - 6, 14, 4, 0, 0, TAU); g2.fill();

    g2.fillStyle = 'rgba(220,252,255,0.55)';
    for (var i = 0; i < 4; i++) {
      var rw = 10 + i * 8 + Math.sin(hubT * 1.5 + i) * 2;
      g2.fillRect(x - rw, y - 8 + i * 3, rw * 2, 1);
    }
    for (var s2 = 0; s2 < 8; s2++) {
      var st2 = (hubT * 0.5 + s2 * 0.13) % 1;
      var a2 = s2 * 2.39;
      g2.fillStyle = 'rgba(200,250,255,' + (0.7 * (1 - st2)).toFixed(2) + ')';
      g2.fillRect(x + Math.cos(a2) * (8 + st2 * 24), y - 8 - st2 * 22, 2, 2);
    }

    g2.fillStyle = '#8d95a6';
    g2.fillRect(x - 46, y - 14, 6, 16);
    g2.fillRect(x + 40, y - 14, 6, 16);
    for (var r = 0; r < 10; r++) {
      var ra = (r / 10) * TAU;
      g2.fillStyle = r % 2 ? 'rgba(127,232,255,0.5)' : 'rgba(201,169,74,0.35)';
      g2.fillRect(Math.round(x + Math.cos(ra) * 43) - 1, Math.round(y - 6 + Math.sin(ra) * 16) - 1, 2, 2);
    }

    g2.fillStyle = '#3a2a18';
    g2.fillRect(x - 30, y - 58, 6, 52);
    g2.fillRect(x + 24, y - 58, 6, 52);
    g2.fillStyle = '#6a4c14';
    g2.fillRect(x - 32, y - 62, 10, 6);
    g2.fillRect(x + 22, y - 62, 10, 6);
    g2.fillStyle = '#4a3520';
    g2.fillRect(x - 30, y - 64, 60, 5);
    g2.fillStyle = '#7fe8ff';
    g2.fillRect(x - 7, y - 74, 14, 12);
    g2.fillStyle = '#0a0e14';
    g2.fillRect(x - 3, y - 72, 6, 8);
    g2.fillStyle = '#d8f8ff';
    g2.fillRect(x - 6, y - 73, 3, 3);
    g2.fillStyle = 'rgba(127,232,255,0.18)';
    g2.beginPath(); g2.arc(x, y - 68, 22 + Math.sin(hubT * 2) * 2, 0, TAU); g2.fill();
  }

  function drawHubForge(x, y) {
    hubShadow(x, y + 6, 40);
    g2.fillStyle = '#0c1016';
    g2.fillRect(x - 38, y - 44, 76, 50);
    g2.fillStyle = '#26313f';
    g2.fillRect(x - 36, y - 42, 72, 46);
    g2.fillStyle = '#34414f';
    g2.fillRect(x - 34, y - 40, 68, 5);
    g2.fillStyle = '#131a22';
    g2.fillRect(x - 21, y - 31, 42, 27);
    var fl = Math.sin(hubT * 7) * 2 + Math.sin(hubT * 12.7) * 1.4;
    g2.fillStyle = '#1d5d8a';
    g2.fillRect(x - 17, y - 17 + fl * 0.3, 34, 13);
    g2.fillStyle = '#48b6e8';
    g2.fillRect(x - 13, y - 22 - Math.abs(fl), 26, 11);
    g2.fillStyle = '#c8f2ff';
    g2.fillRect(x - 7, y - 18 - Math.abs(fl) * 1.3, 14, 6);
    g2.fillStyle = 'rgba(90,200,255,0.12)';
    g2.beginPath(); g2.arc(x, y - 18, 36 + Math.abs(fl) * 2, 0, TAU); g2.fill();

    g2.fillStyle = '#0c1016';
    g2.fillRect(x - 12, y - 74, 24, 32);
    g2.fillStyle = '#222b38';
    g2.fillRect(x - 10, y - 72, 20, 28);
    for (var i = 0; i < 4; i++) {
      var t = (hubT * 0.5 + i * 0.25) % 1;
      g2.fillStyle = 'rgba(150,210,255,' + (0.26 * (1 - t)).toFixed(2) + ')';
      g2.fillRect(x - 2 + Math.sin((t + i) * 6) * 6, y - 78 - t * 34, 4, 4);
    }

    g2.fillStyle = '#0e1119';
    g2.fillRect(x + 24, y - 20, 30, 16);
    g2.fillStyle = '#3a4457';
    g2.fillRect(x + 26, y - 22, 26, 14);
    g2.fillStyle = '#4f5c74';
    g2.fillRect(x + 28, y - 24, 22, 4);
    g2.fillStyle = '#8fb8d8';
    g2.fillRect(x + 33, y - 34, 4, 12);
    g2.fillStyle = '#d8f8ff';
    g2.fillRect(x + 28, y - 39, 14, 6);
    g2.fillStyle = '#7fe8ff';
    g2.fillRect(x - 46, y - 14, 5, 34);
    g2.fillStyle = '#c8f2ff';
    g2.fillRect(x - 48, y - 20, 9, 8);
    for (var k = 0; k < 3; k++) {
      var hh = 8 + ((k * 5 + Math.floor(hubT * 5)) % 14);
      g2.fillStyle = 'rgba(127,232,255,0.35)';
      g2.fillRect(x - 50 + k * 5, y - 34, 2, hh);
    }
  }

  function drawHubThrone(x, y) {
    g2.fillStyle = 'rgba(110,200,255,0.10)';
    g2.beginPath(); g2.ellipse(x, y + 10, 58, 20, 0, 0, TAU); g2.fill();
    hubShadow(x, y + 12, 44);

    g2.fillStyle = '#0a0e14';
    g2.fillRect(x - 40, y - 4, 80, 14);
    g2.fillStyle = '#26313f';
    g2.fillRect(x - 38, y - 6, 76, 12);
    g2.fillStyle = '#3b4a5c';
    g2.fillRect(x - 36, y - 8, 72, 4);

    g2.fillStyle = '#101922';
    g2.fillRect(x - 34, y - 86, 68, 80);
    g2.fillStyle = '#26313f';
    g2.fillRect(x - 32, y - 84, 64, 76);
    g2.fillStyle = '#33414f';
    g2.fillRect(x - 28, y - 80, 56, 68);
    g2.fillStyle = '#1a2531';
    g2.fillRect(x - 24, y - 76, 48, 60);

    for (var i = 0; i < 4; i++) {
      var hh = 14 + ((i * 9 + Math.floor(hubT * 5)) % 20);
      g2.fillStyle = 'rgba(127,232,255,0.26)';
      g2.fillRect(x - 20 + i * 13, y - 74, 3, hh);
    }

    g2.fillStyle = '#2b3a4a';
    g2.fillRect(x - 34, y - 94, 68, 10);
    g2.fillStyle = '#3f5266';
    g2.fillRect(x - 30, y - 98, 60, 6);
    var spikes = [[-32, -104], [-22, -112], [-12, -108], [0, -116], [12, -108], [22, -112], [32, -104]];
    for (var k = 0; k < spikes.length; k++) {
      g2.fillStyle = '#8fb8d8';
      g2.fillRect(x + spikes[k][0] - 2, y + spikes[k][1], 4, 14);
      g2.fillStyle = '#d8f8ff';
      g2.fillRect(x + spikes[k][0] - 1, y + spikes[k][1], 2, 9);
    }
    g2.fillStyle = 'rgba(127,232,255,0.20)';
    g2.beginPath(); g2.arc(x, y - 108, 18 + Math.sin(hubT * 2) * 3, 0, TAU); g2.fill();

    g2.fillStyle = '#2b3a4a';
    g2.fillRect(x - 40, y - 34, 12, 30);
    g2.fillRect(x + 28, y - 34, 12, 30);
    g2.fillStyle = '#3f5266';
    g2.fillRect(x - 42, y - 38, 16, 7);
    g2.fillRect(x + 26, y - 38, 16, 7);
    g2.fillStyle = '#8fb8d8';
    g2.fillRect(x - 44, y - 40, 4, 8);
    g2.fillRect(x + 40, y - 40, 4, 8);

    for (var f = 0; f < 10; f++) {
      var ft = (hubT * 0.12 + f * 0.1) % 1;
      g2.fillStyle = 'rgba(220,246,255,' + (0.5 * (1 - ft)).toFixed(2) + ')';
      g2.fillRect(x - 34 + ((f * 37) % 68), y - 34 + ft * 34, 2, 2);
    }
  }

  function drawHubArmory(x, y) {
    hubShadow(x, y + 6, 40);
    g2.fillStyle = '#3a2a18';
    g2.fillRect(x - 34, y - 6, 68, 6);
    g2.fillStyle = '#5a3d22';
    g2.fillRect(x - 32, y - 8, 64, 5);

    g2.fillStyle = '#1a1208';
    g2.fillRect(x - 30, y - 62, 5, 58);
    g2.fillRect(x + 25, y - 62, 5, 58);
    g2.fillStyle = '#5a3d22';
    g2.fillRect(x - 28, y - 60, 3, 56);
    g2.fillRect(x + 27, y - 60, 3, 56);
    g2.fillStyle = '#6d4a2a';
    g2.fillRect(x - 28, y - 50, 56, 4);
    g2.fillRect(x - 28, y - 26, 56, 4);

    g2.fillStyle = '#122e0c'; g2.fillRect(x - 22, y - 60, 3, 34);
    g2.fillStyle = '#7ceb3a'; g2.fillRect(x - 24, y - 66, 7, 10);
    g2.fillStyle = '#ceff82'; g2.fillRect(x - 22, y - 64, 3, 6);
    g2.fillStyle = '#2a2a38'; g2.fillRect(x - 6, y - 58, 3, 30);
    g2.fillStyle = '#b8c4d4'; g2.fillRect(x - 8, y - 64, 7, 9);
    g2.fillStyle = '#6c7a90'; g2.fillRect(x - 10, y - 28, 14, 4);
    g2.fillStyle = '#3c2a52'; g2.fillRect(x + 14, y - 58, 3, 32);
    g2.fillStyle = '#b58bff'; g2.fillRect(x + 11, y - 66, 9, 9);
    g2.fillStyle = '#ecdcff'; g2.fillRect(x + 14, y - 64, 3, 5);

    g2.fillStyle = '#0e1119';
    g2.fillRect(x + 30, y - 46, 20, 42);
    g2.fillStyle = '#4d5360';
    g2.fillRect(x + 32, y - 44, 16, 38);
    g2.fillStyle = '#8b98ac';
    g2.fillRect(x + 34, y - 40, 12, 3);
    g2.fillStyle = '#c9a94a';
    g2.fillRect(x + 37, y - 32, 6, 10);
    g2.fillStyle = '#8b98ac';
    g2.fillRect(x + 31, y - 50, 8, 7);
    g2.fillRect(x + 43, y - 50, 8, 7);
    g2.fillStyle = '#e8eef8';
    g2.fillRect(x + 33, y - 49, 4, 3);

    g2.fillStyle = '#6a1a12';
    g2.fillRect(x - 52, y - 28, 18, 26);
    g2.fillStyle = '#8f2222';
    g2.fillRect(x - 50, y - 26, 14, 22);
    g2.fillStyle = '#c9a94a';
    g2.fillRect(x - 47, y - 20, 8, 8);
  }

  function drawHubTrophy(x, y) {
    g2.fillStyle = '#3a2a18';
    g2.fillRect(x - 9, y - 4, 18, 5);
    g2.fillStyle = '#8f7434';
    g2.fillRect(x - 7, y - 30, 14, 27);
    g2.fillStyle = '#c9a94a';
    g2.fillRect(x - 6, y - 28, 12, 24);
    g2.fillStyle = '#f0d98a';
    g2.fillRect(x - 4, y - 26, 4, 20);
    g2.fillStyle = '#6a4c14';
    g2.fillRect(x - 11, y - 40, 22, 12);
    g2.fillStyle = '#c9a94a';
    g2.fillRect(x - 9, y - 38, 18, 8);
    g2.fillStyle = '#fff0b8';
    g2.fillRect(x - 3, y - 36, 3, 4);
    g2.fillStyle = 'rgba(255,215,107,0.16)';
    g2.beginPath(); g2.arc(x, y - 30, 16, 0, TAU); g2.fill();
  }

  function drawHubVine(x, y) {
    g2.fillStyle = '#1f3a16';
    g2.fillRect(x - 1, y - 40, 3, 40);
    g2.fillStyle = '#2f5a1e';
    g2.fillRect(x, y - 38, 2, 36);
    for (var i = 0; i < 6; i++) {
      var ly = y - 6 - i * 7;
      var side = i % 2 ? 1 : -1;
      g2.fillStyle = '#356b22';
      g2.fillRect(x + (side > 0 ? 2 : -6), ly, 5, 3);
      g2.fillStyle = '#7ceb3a';
      g2.fillRect(x + (side > 0 ? 3 : -5), ly + 1, 2, 1);
    }
    g2.fillStyle = '#2a1240';
    g2.fillRect(x - 5, y - 2, 12, 3);
  }

  function drawHubGate(x, y) {
    g2.fillStyle = 'rgba(124,235,58,0.08)';
    g2.beginPath(); g2.ellipse(x, y + 4, 88, 32, 0, 0, TAU); g2.fill();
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
      g2.ellipse(x, y - 44, 32 * (0.3 + t * 0.7), 38 * (0.3 + t * 0.7), 0, 0, TAU);
      g2.fill();
    }
    g2.globalAlpha = 1;
    g2.fillStyle = 'rgba(200,255,180,0.7)';
    g2.beginPath(); g2.ellipse(x, y - 44, 11 + Math.sin(hubT * 3) * 2, 21, 0, 0, TAU); g2.fill();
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

  function drawHubRug(x, y) {
    g2.fillStyle = 'rgba(34,16,54,0.6)';
    g2.fillRect(x - 48, y - 96, 96, 152);
    g2.fillStyle = 'rgba(70,30,104,0.45)';
    g2.fillRect(x - 44, y - 92, 88, 144);
    g2.fillStyle = 'rgba(201,169,74,0.22)';
    g2.fillRect(x - 44, y - 92, 88, 2);
    g2.fillRect(x - 44, y + 50, 88, 2);
    g2.fillRect(x - 44, y - 92, 2, 144);
    g2.fillRect(x + 42, y - 92, 2, 144);
    g2.fillStyle = 'rgba(124,235,58,0.12)';
    for (var i = 0; i < 5; i++) {
      g2.fillRect(x - 12, y - 66 + i * 26, 24, 2);
    }
    g2.fillStyle = 'rgba(181,139,255,0.16)';
    g2.fillRect(x - 18, y - 20, 36, 2);
  }

  function drawHubCodex(x, y) {
    g2.fillStyle = 'rgba(6,5,12,0.42)';
    g2.beginPath(); g2.arc(x, y + 6, 30, 0, TAU); g2.fill();

    g2.fillStyle = '#2b3350';
    g2.fillRect(x - 24, y + 2, 48, 12);
    g2.fillStyle = '#3c4668';
    g2.fillRect(x - 20, y - 4, 40, 8);
    g2.fillStyle = '#4d5980';
    g2.fillRect(x - 16, y - 8, 32, 5);

    g2.fillStyle = '#8f7ad8';
    g2.fillRect(x - 13, y - 26, 26, 18);
    g2.fillStyle = '#b58bff';
    g2.fillRect(x - 11, y - 24, 22, 14);
    g2.fillStyle = '#2a1f45';
    g2.fillRect(x - 10, y - 22, 20, 10);

    var pulse = 0.5 + 0.5 * Math.sin(hubT * 2.4);
    g2.globalAlpha = 0.35 + pulse * 0.5;
    g2.fillStyle = '#e6d7ff';
    g2.fillRect(x - 7, y - 20, 14, 1);
    g2.fillRect(x - 5, y - 18, 10, 1);
    g2.fillRect(x - 6, y - 16, 12, 1);
    g2.globalAlpha = 1;

    g2.fillStyle = 'rgba(181,139,255,0.18)';
    g2.fillRect(x - 20, y + 14, 40, 2);
  }

  function hubDrawProp(d) {
    var x = d.x - HUB.cx, y = d.y - HUB.cy;
    if (x < -140 || y < -170 || x > W + 140 || y > H + 140) { return; }
    if (hubPropDraw(d.kind, x, y)) { return; }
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
      case 'armory': drawHubArmory(x, y); break;
      case 'frost': drawHubForge(x, y); break;
      case 'trophy': drawHubTrophy(x, y); break;
      case 'vine': drawHubVine(x, y); break;
      case 'rug': drawHubRug(x, y); break;
      case 'codex': drawHubCodex(x, y); break;
      default: break;
    }
  }

  function drawHubNpc(st) {
    var img = npcCanvas[st.npc];
    if (!img) { return; }
    var def = HUB_NPC_ART[st.npc];
    var x = (st.nx === undefined ? st.ax : st.nx) - HUB.cx;
    var y = (st.ny === undefined ? st.ay : st.ny) - HUB.cy;
    if (x < -90 || y < -110 || x > W + 90 || y > H + 90) { return; }
    var bob = Math.sin(hubT * 1.8 + st.ax) * 1;
    hubShadow(x, y + 2, 16);
    if (HUB.near && HUB.near.id === st.id) {
      g2.fillStyle = 'rgba(124,235,58,0.30)';
      g2.beginPath(); g2.ellipse(x, y + 2, 22, 8, 0, 0, TAU); g2.fill();
    }
    var npcScale = st.npc ? 2.4 : SPRITE_SCALE;
    var w = def.w * npcScale, h = def.h * npcScale;
    var photo = st.npc ? npcSprite(st.npc) : null;
    if (st.npc && npcAnimReady[st.npc]) {
      var af = NPC_ANIM.frame;
      var acol = Math.floor(hubT * NPC_ANIM.fps) % NPC_ANIM.cols;
      h = NPC_IMG_H[st.npc] || 128;
      w = h;
      g2.drawImage(npcAnimImg[st.npc], acol * af, 0, af, af,
        Math.round(x - w / 2), Math.round(y - h + 2), w, h);
    } else if (photo) {
      h = NPC_IMG_H[st.npc] || 128;
      w = Math.round(h * (photo.width / photo.height));
      g2.drawImage(photo, Math.round(x - w / 2), Math.round(y - h + 2 + bob), w, h);
    } else {
      g2.drawImage(img, Math.round(x - w / 2), Math.round(y - h + 2 + bob), w, h);
    }

    var near = HUB.near && HUB.near.id === st.id;
    var label = st.npcName || st.name;
    var lw = textW(label, 2);
    var pad = 9;
    var plateW = lw + pad * 2;
    var bx2 = Math.round(hubClamp(x - plateW / 2, 3, W - plateW - 3));
    var artTop = (NPC_IMG_TOP[st.npc] !== undefined ? NPC_IMG_TOP[st.npc] : 0);
    var headY = y - h + 2 + Math.round(h * artTop);
    var by2 = Math.round(headY - 26);
    if (by2 + 22 > headY) { by2 = Math.round(headY - 22); }
    if (by2 < 6) { by2 = 6; }
    g2.fillStyle = 'rgba(4,7,14,0.94)';
    g2.fillRect(bx2, by2, plateW, 19);
    g2.fillStyle = near ? 'rgba(124,235,58,0.95)' : 'rgba(160,180,220,0.62)';
    g2.fillRect(bx2, by2, plateW, 2);
    g2.fillRect(bx2, by2 + 17, plateW, 2);
    g2.fillRect(bx2, by2, 2, 19);
    g2.fillRect(bx2 + plateW - 2, by2, 2, 19);
    g2.fillStyle = near ? 'rgba(124,235,58,0.30)' : 'rgba(150,170,210,0.16)';
    g2.fillRect(bx2 + 2, by2 + 2, plateW - 4, 1);
    g2.fillStyle = near ? '#7ceb3a' : 'rgba(160,180,220,0.62)';
    g2.fillRect(Math.round(x) - 4, by2 + 19, 8, 2);
    g2.fillRect(Math.round(x) - 2, by2 + 21, 4, 2);
    g2.fillRect(Math.round(x), by2 + 23, 2, 2);
    pxText(label, bx2 + pad + 1, by2 + 6, 'rgba(2,4,10,0.95)', 2);
    pxText(label, bx2 + pad, by2 + 5, near ? '#f4ffe4' : '#e8f0ff', 2);

    if (st.npc === 'lichking') {
      g2.fillStyle = 'rgba(127,232,255,0.16)';
      g2.beginPath(); g2.arc(x, y - h / 2, 26 + Math.sin(hubT * 2) * 3, 0, TAU); g2.fill();
      g2.fillStyle = 'rgba(127,232,255,0.30)';
      g2.beginPath(); g2.ellipse(x, y + 2, 30, 9, 0, 0, TAU); g2.fill();
    } else if (st.npc === 'garrosh') {
      g2.fillStyle = 'rgba(255,150,70,0.16)';
      g2.beginPath(); g2.ellipse(x, y + 2, 30, 9, 0, 0, TAU); g2.fill();
    }
  }


  function drawHubHero() {
    var x = HUB.x - HUB.cx, y = HUB.y - HUB.cy;
    g2.fillStyle = 'rgba(3,5,12,0.5)';
    g2.beginPath(); g2.arc(x, y + 14, 15, 0, TAU); g2.fill();
    g2.fillStyle = 'rgba(124,235,58,0.10)';
    g2.beginPath(); g2.arc(x, y, 24, 0, TAU); g2.fill();
    if (heroAnimReady) {
      var hcell = heroAnimRow(HUB.moving ? 'walk' : 'idle', HUB.t, 0);
      var hf = HERO_ANIM.frame;
      var hdh = 96, hdw = 96;
      var hpy = Math.round(y - hdh + 42);
      if (HUB.face < 0) {
        g2.save();
        g2.translate(x * 2, 0);
        g2.scale(-1, 1);
        g2.drawImage(heroAnimSheet, hcell.col * hf, hcell.row * hf, hf, hf,
          Math.round(x - hdw / 2), hpy, hdw, hdh);
        g2.restore();
      } else {
        g2.drawImage(heroAnimSheet, hcell.col * hf, hcell.row * hf, hf, hf,
          Math.round(x - hdw / 2), hpy, hdw, hdh);
      }
      return;
    }
    var bob = HUB.moving ? (Math.floor(HUB.t * 9) % 2) * SPRITE_SCALE : 0;
    var photo = heroSprite(96);
    if (photo) {
      var ph = 96, pw = Math.round(ph * (photo.width / photo.height));
      if (HUB.face < 0) {
        g2.save();
        g2.translate(x * 2, 0);
        g2.scale(-1, 1);
        g2.drawImage(photo, Math.round(x - pw / 2), Math.round(y - ph + 42 + bob), pw, ph);
        g2.restore();
      } else {
        g2.drawImage(photo, Math.round(x - pw / 2), Math.round(y - ph + 42 + bob), pw, ph);
      }
      return;
    }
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

  function defeatedChampions() {
    var out = [];
    var b = meta.bestiary || {};
    for (var id in BOSS_ROSTER) {
      var rec = b[id];
      if (rec && rec.wins > 0) { out.push({ id: id, wins: rec.wins, def: BOSS_ROSTER[id] }); }
    }
    out.sort(function (a, c) { return c.wins - a.wins; });
    return out;
  }

  function hubTrophySpot(i, total) {
    var span = Math.min(520, 90 * total);
    var t = total <= 1 ? 0.5 : i / (total - 1);
    return { x: -span / 2 + span * t, y: HUB.y - 210 };
  }

  function drawHubTrophies() {
    var won = defeatedChampions();
    if (!won.length) { return; }
    var total = won.length;
    for (var i = 0; i < total; i++) {
      var spot = hubTrophySpot(i, total);
      var x = spot.x - HUB.cx, y = spot.y - HUB.cy;
      if (x < -120 || y < -140 || x > W + 120 || y > H + 120) { continue; }
      g2.fillStyle = 'rgba(0,0,0,0.40)';
      g2.fillRect(x - 22, y + 16, 44, 8);
      g2.fillStyle = '#2b2f3d';
      g2.fillRect(x - 20, y + 8, 40, 12);
      g2.fillStyle = '#3f4658';
      g2.fillRect(x - 24, y + 4, 48, 6);
      g2.fillStyle = '#ffd76b';
      g2.fillRect(x - 14, y + 10, 28, 2);
      var art = enemyPhoto(won[i].def.art) || enemyCanvas[won[i].def.art];
      if (art) {
        g2.drawImage(art, Math.round(x - 17), Math.round(y - 34), 34, 40);
      } else {
        g2.fillStyle = won[i].def.col || '#8a8fa0';
        g2.fillRect(x - 9, y - 30, 18, 36);
      }
      g2.fillStyle = 'rgba(255,215,107,0.20)';
      g2.fillRect(x - 26, y - 40, 52, 3);
      var wins = won[i].wins;
      if (wins > 1) {
        for (var s = 0; s < Math.min(wins, 3); s++) {
          g2.fillStyle = '#ffd76b';
          g2.fillRect(x - 10 + s * 8, y + 24, 5, 3);
        }
      }
    }
  }

  function renderHubWorld() {
    g2.setTransform(1 / ART, 0, 0, 1 / ART, 0, 0);
    g2.imageSmoothingEnabled = false;
    hubT = HUB.t;

    hubFloor();

    var list = [];
    for (var i = 0; i < HUB_DECOR.length; i++) {
      if (HUB_DECOR[i].kind === 'rug') { hubDrawProp(HUB_DECOR[i]); }
      else { list.push({ y: HUB_DECOR[i].y, kind: 'decor', d: HUB_DECOR[i] }); }
    }
    for (var s = 0; s < HUB_STATIONS.length; s++) {
      var st = HUB_STATIONS[s];
      list.push({ y: st.y, kind: 'prop', d: { kind: st.kind, x: st.x, y: st.y } });
      if (st.npc) { list.push({ y: st.ay, kind: 'npc', d: st }); }
    }
    list.push({ y: HUB.y, kind: 'hero', d: null });
    list.sort(function (a, b) { return a.y - b.y; });

    drawHubTrophies();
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

    for (var ls = 0; ls < HUB_STATIONS.length; ls++) {
      var lst = HUB_STATIONS[ls];
      if (lst.npc) { continue; }
      var lift2 = lst.id === 'gate' ? 128 : 96;
      var tag = lst.id === 'fountain' ? 'MOONWELL'
        : (lst.id === 'codex' ? 'CAMPIONI' : (lst.id === 'gate' ? 'PORTALE' : lst.name.split(' ')[0]));
      var lw = textW(tag, 2) + 8;
      var lx = Math.round(lst.x - HUB.cx);
      lx = Math.max(Math.round(lw / 2) + 3, Math.min(W - Math.round(lw / 2) - 3, lx));
      var ly = Math.round(lst.y - HUB.cy - lift2);
      var isNear = HUB.near && HUB.near.id === lst.id;
      g2.fillStyle = isNear ? 'rgba(18,34,16,0.94)' : 'rgba(6,9,18,0.86)';
      g2.fillRect(lx - Math.round(lw / 2), ly, lw, 14);
      g2.fillStyle = isNear ? 'rgba(124,235,58,0.85)' : 'rgba(120,140,180,0.4)';
      g2.fillRect(lx - Math.round(lw / 2), ly + 14, lw, 1);
      g2.fillRect(lx - Math.round(lw / 2), ly - 3, 1, 3);
      pxText(tag, lx - Math.round(textW(tag, 2) / 2), ly + 4, isNear ? '#ceff82' : '#cfe0ff', 2);
    }

    var near = HUB.near;

    g2.setTransform(1, 0, 0, 1, 0, 0);
    var title = 'IL CROCEVIA';
    var tw = textW(title, 1) + 8;
    g2.fillStyle = 'rgba(7,10,18,0.72)';
    g2.fillRect(0, 0, tw, 13);
    g2.fillStyle = 'rgba(124,235,58,0.45)';
    g2.fillRect(0, 12, tw, 1);
    pxText(title, 4, 4, '#dfe9ff', 1);

    var shTxt = String(meta.shards);
    var sw = textW(shTxt, 1) + 12;
    g2.fillStyle = 'rgba(7,10,18,0.72)';
    g2.fillRect(AW - sw, 0, sw, 13);
    g2.fillStyle = '#ffd76b';
    g2.fillRect(AW - sw + 3, 4, 4, 4);
    g2.fillRect(AW - sw + 4, 3, 2, 6);
    pxText(shTxt, AW - sw + 10, 4, '#ffd76b', 1);

    var abx = AW - sw - 17, aby = 0;
    HUB_AUDIO.x = abx;
    HUB_AUDIO.y = aby;
    HUB_AUDIO.w = 15;
    HUB_AUDIO.h = 13;
    g2.fillStyle = 'rgba(7,10,18,0.72)';
    g2.fillRect(abx, aby, 15, 13);
    g2.fillStyle = S.muted ? '#b03a4a' : 'rgba(124,235,58,0.8)';
    g2.fillRect(abx + 3, aby + 5, 3, 4);
    g2.fillRect(abx + 6, aby + 3, 2, 8);
    if (!S.muted) {
      g2.fillRect(abx + 9, aby + 5, 1, 4);
      g2.fillRect(abx + 11, aby + 3, 1, 8);
    } else {
      g2.fillRect(abx + 9, aby + 9, 4, 1);
    }
    if (S.debug) {
      pxText('FPS ' + Math.round(S.fps), AW - sw - 26, 4, S.fps < 45 ? '#ff5c7a' : '#3f5a44', 1);
    }

    var bw = Math.min(AW - 12, 176), bh = 28;
    var bx = Math.round((AW - bw) / 2), by = AH - bh - 8;
    HUB_BTN.x = bx;
    HUB_BTN.y = by;
    HUB_BTN.w = bw;
    HUB_BTN.h = bh;
    var holding = hubPress.on && hubPress.moved < 14;
    g2.fillStyle = near ? (holding ? 'rgba(38,72,28,0.96)' : 'rgba(12,24,16,0.94)') : 'rgba(9,12,22,0.86)';
    g2.fillRect(bx, by, bw, bh);
    g2.strokeStyle = near ? (holding ? '#ceff82' : '#7ceb3a') : '#28324c';
    g2.lineWidth = 1;
    g2.strokeRect(bx + 0.5, by + 0.5, bw - 1, bh - 1);
    if (near) {
      g2.fillStyle = 'rgba(124,235,58,' + (holding ? '0.5' : '0.22') + ')';
      g2.fillRect(bx + 1, by + 1, bw - 2, 1);
      pxText(cutText(near.name.toUpperCase(), bw - 10, 1), Math.round(AW / 2 - textW(cutText(near.name.toUpperCase(), bw - 10, 1), 1) / 2), by + 6, '#ceff82', 1);
      var act = near.id === 'gate' ? 'TOCCA PER ENTRARE' : 'TOCCA PER APRIRE';
      pxText(act, Math.round(AW / 2 - textW(act, 1) / 2), by + 17, '#8fa2c4', 1);
    } else {
      var idle = 'AVVICINATI A UN BANCO';
      pxText(idle, Math.round(AW / 2 - textW(idle, 1) / 2), by + 6, '#6f7fa4', 1);
      var idle2 = 'O TOCCA UN EDIFICIO';
      pxText(idle2, Math.round(AW / 2 - textW(idle2, 1) / 2), by + 17, '#4e5980', 1);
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
      var reach = st.id === 'gate' ? 46 : 34;
      var top = st.id === 'gate' ? 70 : 96;
      if (Math.abs(ax - x) < reach && ay < y + 18 && ay > y - top) { return st; }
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
    if (!$stBody || !$stTitle) { return; }
    if ($hubShards) { $hubShards.textContent = String(meta.shards); }
    $stTitle.textContent = st.name;
    if ($stSub) { $stSub.textContent = st.sub; }
    if ($stIco) {
      $stIco.innerHTML = '';
      var port = st.npc ? npcSprite(st.npc) : null;
      if (port && port.toDataURL) {
        var pim = document.createElement('img');
        pim.className = 'npc-port';
        pim.src = port.toDataURL();
        $stIco.appendChild(pim);
      } else {
        var ico = iconEl(st.icon);
        if (ico) { ico.className = 'shop-ico big'; $stIco.appendChild(ico); }
      }
    }
    $stBody.innerHTML = '';
    stationTiles = [];

    if (id === 'forge') {
      $stBody.appendChild(stSection('ARMI · COMPRI UNA VOLTA, RESTA'));
      var rackGrid = document.createElement('div');
      rackGrid.className = 'grid2';
      for (var ri = 0; ri < RACK_ORDER.length; ri++) {
        rackGrid.appendChild(rackRow(RACK_ORDER[ri]));
      }
      $stBody.appendChild(rackGrid);
      $stBody.appendChild(stSection('FUCINA · DANNO PERMANENTE'));
      var upGrid = document.createElement('div');
      upGrid.className = 'grid2';
      upGrid.appendChild(shopRow('wflame', 'Tempra del Re Lich',
        '+' + (Math.min(ARM_MAX, meta.weapon + 1) * 5) + '% danno permanenti',
        meta.weapon, ARM_MAX, weaponCost(), function () { meta.weapon++; }));
      upGrid.appendChild(shopRow('shard', 'Frammenti in tasca', String(meta.shards) + ' da spendere',
        0, 0, 0, function () { }, true, { plain: true }));
      $stBody.appendChild(upGrid);
      $stBody.appendChild(stNote('Danno attuale: <b>+' + (meta.weapon * 5 + (meta.talents.force || 0) * 6) + '%</b>.'));
    } else if (id === 'armory') {
      var gearOwned = gearCount();
      $stBody.appendChild(stSection('OTTO PEZZI · OGNUNO RESTA PER SEMPRE'));
      var gearGrid = document.createElement('div');
      gearGrid.className = 'grid2';
      for (var gi = 0; gi < GEAR_ORDER.length; gi++) {
        (function (gid) {
          var g = GEAR[gid];
          var owned = (meta.gear || {})[gid] ? 1 : 0;
          gearGrid.appendChild(shopRow(g.icon, g.name, g.desc, owned, 1,
            owned ? 0 : g.cost, function () {
              meta.gear = meta.gear || {};
              meta.gear[gid] = 1;
            }, owned === 1));
        })(GEAR_ORDER[gi]);
      }
      $stBody.appendChild(gearGrid);
      $stBody.appendChild(stSection('FUCINA DELL_ACCIAIO · POTENZIAMENTI'));
      var armGrid = document.createElement('div');
      armGrid.className = 'grid2';
      armGrid.appendChild(shopRow('armor', 'Corazza di Garrosh',
        '+' + (Math.min(ARM_MAX, meta.armor + 1) * 10) + ' vita, -' +
        (Math.min(ARM_MAX, meta.armor + 1) * 2) + '% danni subiti',
        meta.armor, ARM_MAX, armorCost(), function () { meta.armor++; }));
      armGrid.appendChild(shopRow('vitality', 'Vita di partenza', String(100 + metaMods().hp) + ' PV',
        0, 0, 0, function () { }, true, { plain: true }));
      $stBody.appendChild(armGrid);
      var setTxt = 'Set ' + gearOwned + '/8';
      for (var si2 = 0; si2 < GEAR_SET.length; si2++) {
        var sb = GEAR_SET[si2];
        setTxt += ' &middot; ' + sb.need + ' pezzi: ' + (gearOwned >= sb.need ? '<b>' : '') +
          sb.text + (gearOwned >= sb.need ? '</b>' : '');
      }
      $stBody.appendChild(stNote(setTxt));
    } else if (id === 'fountain') {
      var pst = paragonState();
      $stBody.appendChild(stSection('PARAGON DEL TRADITORE · GRADO INFINITO'));
      var parGrid = document.createElement('div');
      parGrid.className = 'grid2';
      parGrid.appendChild(shopRow('evo_glaive', 'Paragon grado ' + pst.grade,
        '+' + pst.grade + '% danno, +' + Math.round(pst.grade * 0.5) + '% area',
        0, 0, paragonCost(), function () { paragonBuy(); }, meta.shards < paragonCost()));
      if (pst.pending > 0) {
        parGrid.appendChild(shopRow('shard', 'Perk da scegliere',
          'Hai ' + pst.pending + ' scelta/e in sospeso', 0, 0, 0,
          function () { }, true, { plain: true }));
      } else {
        var toNext = PARAGON_PERK_EVERY - (pst.grade % PARAGON_PERK_EVERY);
        parGrid.appendChild(shopRow('shard', 'Prossimo perk',
          'Tra ' + toNext + ' grado/i', 0, 0, 0, function () { }, true, { plain: true }));
      }
      $stBody.appendChild(parGrid);
      if (pst.pending > 0) {
        $stBody.appendChild(stSection('SCEGLI IL PERK · NE RESTANO ' + pst.pending));
        var perkGrid = document.createElement('div');
        perkGrid.className = 'grid3';
        for (var pk = 0; pk < PARAGON_ORDER.length; pk++) {
          (function (pid) {
            var perk = PARAGON_PERKS[pid];
            var lv = (paragonState().perks || {})[pid] || 0;
            var room = paragonPerkRoom(pid);
            perkGrid.appendChild(shopRow(perk.icon, perk.name, perk.desc, lv, perk.max,
              room > 0 ? 0 : -1, function () { paragonPick(pid); }, room <= 0));
          })(PARAGON_ORDER[pk]);
        }
        $stBody.appendChild(perkGrid);
      }
      $stBody.appendChild(stSection('TALENTI · RESTANO DOPO LA MORTE'));
      var talGrid = document.createElement('div');
      talGrid.className = 'grid3';
      for (var ti = 0; ti < TALENT_TIERS.length; ti++) {
        (function (tier, tierIdx) {
          var open = tierUnlocked(tierIdx);
          tier.ids.forEach(function (tid) {
            var t = META_TALENTS[tid];
            var lvl = meta.talents[tid] || 0;
            var cost = lvl >= t.max ? 0 : t.cost[lvl];
            talGrid.appendChild(shopRow(t.icon, t.name, t.desc, lvl, t.max, cost, function () {
              meta.talents[tid] = lvl + 1;
            }, !open));
          });
        })(TALENT_TIERS[ti], ti);
      }
      $stBody.appendChild(talGrid);
      $stBody.appendChild(stSection('CHI SEI DIVENTATO'));
      var rk = RACK[meta.pick] || RACK.glaive;
      $stBody.appendChild(stStat('Arma equipaggiata', rk.name));
      $stBody.appendChild(stStat('Abilita iniziale', WEAPONS[rk.ability].name));
      $stBody.appendChild(stStat('Vita di partenza', String(rk.hp + metaMods().hp)));
      $stBody.appendChild(stStat('Danno permanente', '+' + Math.round((metaMods().dmg - 1) * 100) + '%'));
      $stBody.appendChild(stStat('Armatura permanente', '-' + Math.round(metaMods().armor * 100) + '% danni'));
      $stBody.appendChild(stStat('Ferro indossato', gearCount() + ' / 8'));
      $stBody.appendChild(stStat('Paragon', 'grado ' + paragonState().grade));
      $stBody.appendChild(stStat('Talenti comprati', talentCount() + ' / ' + talentMax()));
      $stBody.appendChild(stStat('Record', fmtTime(best)));
      $stBody.appendChild(stNote('Frammenti: <b>' + meta.shards + '</b>. Li guadagni uccidendo e sopravvivendo, li spendi qui.'));
    } else if (id === 'codex') {
      var beaten = 0;
      var total = 0;
      for (var cid in BOSS_ROSTER) {
        total++;
        var brec = meta.bestiary[cid];
        if (brec && brec.wins > 0) { beaten++; }
      }
      $stBody.appendChild(stSection('CAMPIONI DI AZEROTH · ' + beaten + ' / ' + total + ' SCONFITTI'));
      var codexGrid = document.createElement('div');
      codexGrid.className = 'grid3';
      for (var bi = 0; bi < BOSS_ORDER.length; bi++) {
        codexGrid.appendChild(codexRow(BOSS_ORDER[bi]));
      }
      $stBody.appendChild(codexGrid);
      if (BOSS_ROSTER.aman) {
        $stBody.appendChild(stSection('SEGRETO · IL PANTHEON'));
        var pantGrid = document.createElement('div');
        pantGrid.className = 'grid3';
        pantGrid.appendChild(codexRow('aman'));
        $stBody.appendChild(pantGrid);
      }
      var rb = recordBook();
      $stBody.appendChild(stSection('I TUOI RECORD'));
      $stBody.appendChild(stStat('Sfida del giorno',
        rb.dailySecs > 0 ? fmtTime(rb.dailySecs) + ' (giorno ' + rb.dailyDate + ')' : 'mai giocata'));
      $stBody.appendChild(stStat('Giorni di fila', String(rb.dailyStreak || 0)));
      $stBody.appendChild(stStat('Assedio migliore',
        rb.rushBest > 0 ? fmtTime(rb.rushBest) : 'mai corso'));
      $stBody.appendChild(stStat('Assedi vinti', String(rb.rushWins || 0)));
      $stBody.appendChild(stNote('Vinci la storia per sbloccare nuovi campioni. Qui restano i tuoi record: la sfida del giorno cambia all alba UTC.'));
      $stBody.appendChild(stNote('Campioni sconfitti: ' + beaten + ' / ' + total + '.'));
      var relFound = 0;
      for (var rk = 0; rk < RELICS.length; rk++) {
        if (meta.relics && meta.relics[RELICS[rk].id]) { relFound++; }
      }
      $stBody.appendChild(stSection('RELIQUIE · ' + relFound + ' / ' + RELICS.length +
        ' TROVATE'));
      var relGrid = document.createElement('div');
      relGrid.className = 'grid3';
      for (var rk2 = 0; rk2 < RELICS.length; rk2++) {
        relGrid.appendChild(relicRow(RELICS[rk2]));
      }
      $stBody.appendChild(relGrid);
      $stBody.appendChild(stNote('Le reliquie si trovano nelle Rovine e addosso alle elite. ' +
        'Ne porti al massimo otto per partita, e ognuna cambia le regole invece di alzare un numero.'));
    } else if (id === 'gate') {
      $stBody.appendChild(stSection('SCEGLI LA MODALITA'));
      var modes = document.createElement('div');
      modes.className = 'grid2';

      function modeCard(iconId, title, sub, locked, pick) {
        var card = document.createElement('div');
        card.className = 'tile mode-card' + (locked ? ' locked' : '');
        var ic = iconEl(iconId);
        if (ic) { ic.className = 'shop-ico'; card.appendChild(ic); }
        var b = document.createElement('b');
        b.textContent = title;
        card.appendChild(b);
        var em = document.createElement('em');
        em.textContent = sub;
        card.appendChild(em);
        var go = document.createElement('button');
        go.className = locked ? 'buy off' : 'buy';
        go.textContent = locked ? 'BLOCCATA' : 'PARTI';
        go.addEventListener('click', function (ev) {
          if (ev && ev.stopPropagation) { ev.stopPropagation(); }
          if (locked) { return; }
          startRun('illidan', pick);
        });
        card.appendChild(go);
        return tileInfo(card, { name: title, desc: sub, lvl: locked ? 0 : 1, max: 1,
          cost: 0, locked: !!locked, plain: true });
      }

      modes.appendChild(modeCard('glaive', 'STORIA', '10:00 · tre campioni', false, 'story'));
      modes.appendChild(modeCard('shadow', 'ENDLESS', endlessUnlocked ? 'mondi in rotazione' : 'vinci la storia prima',
        !endlessUnlocked, 'endless'));
      modes.appendChild(modeCard('whirlwind', 'ASSEDIO', endlessUnlocked ? 'cinque campioni, uno dopo l altro'
        : 'vinci la storia prima', !endlessUnlocked, 'boss'));
      var dBest = dailyBest();
      modes.appendChild(modeCard('holynova', 'SFIDA DEL GIORNO',
        dBest > 0 ? 'oggi: ' + fmtTime(dBest) : 'stessa sfida per tutti', false, 'daily'));
      $stBody.appendChild(modes);
      $stBody.appendChild(stNote(endlessUnlocked
        ? 'ASSEDIO: cinque campioni di fila, senza respiro. SFIDA DEL GIORNO: ordine dei campioni deciso dalla data, uguale per tutti.'
        : 'Vinci la storia una volta per sbloccare Endless e Assedio. La sfida del giorno e sempre aperta.'));
      if (!meta.pacts) { meta.pacts = {}; }
      var pmul = pactMulOf(meta.pacts);
      $stBody.appendChild(stSection('PATTO DEL TRADITORE · x' +
        pmul.toFixed(2).replace('.', ',')));
      var pactGrid = document.createElement('div');
      pactGrid.className = 'grid2';
      for (var pi = 0; pi < PACTS.length; pi++) { pactGrid.appendChild(pactRow(PACTS[pi])); }
      $stBody.appendChild(pactGrid);
      $stBody.appendChild(stNote('Ogni patto rende la corsa piu dura e alza i frammenti che ' +
        'porti a casa: il moltiplicatore qui sopra si applica alla ricompensa finale. ' +
        'La sfida del giorno ignora i patti, perche deve restare uguale per tutti.'));

      var rk2 = RACK[meta.pick] || RACK.glaive;
      $stBody.appendChild(stSection('PARTI CON'));
      $stBody.appendChild(stStat('Arma', rk2.name));
      $stBody.appendChild(stStat('Vita', rk2.hp + metaMods().hp));
      $stBody.appendChild(stStat('Frammenti', String(meta.shards)));
    }
    restoreStationInfo();
  }

  function pactRow(def) {
    var on = !!(meta.pacts && meta.pacts[def.id]);
    var row = document.createElement('div');
    row.className = 'tile pact-row' + (on ? ' on' : '');
    var ic = iconEl(def.icon);
    if (ic) { ic.className = 'shop-ico pact-ico'; row.appendChild(ic); }
    var b = document.createElement('b');
    b.textContent = def.name;
    row.appendChild(b);
    var em = document.createElement('em');
    em.textContent = def.line;
    row.appendChild(em);
    var tag = document.createElement('span');
    tag.className = 'pact-tag';
    tag.textContent = on ? 'ATTIVO' : '+' + (def.w * 16) + '%';
    row.appendChild(tag);
    row.addEventListener('click', function () {
      if (!meta.pacts) { meta.pacts = {}; }
      if (meta.pacts[def.id]) { delete meta.pacts[def.id]; }
      else { meta.pacts[def.id] = 1; }
      saveMeta();
      renderStation('gate');
    });
    return row;
  }

  function relicRow(def) {
    var found = !!(meta.relics && meta.relics[def.id]);
    var row = document.createElement('div');
    row.className = 'tile relic-row' + (found ? ' on' : '');
    var ic = iconEl(def.id);
    if (ic) {
      ic.className = 'shop-ico relic-ico' + (found ? '' : ' unknown');
      row.appendChild(ic);
    }
    var b = document.createElement('b');
    b.textContent = found ? def.name : '? ? ?';
    b.style.color = found ? def.col : '#8c99b8';
    row.appendChild(b);
    var em = document.createElement('em');
    em.textContent = found ? def.line : 'NON ANCORA TROVATA';
    em.style.color = found ? '#c8d2e8' : '#7b86a0';
    row.appendChild(em);
    return row;
  }

  function codexRow(id) {
    var def = BOSS_ROSTER[id];
    var rec = meta.bestiary[id] || { seen: 0, wins: 0 };
    var known = rec.wins > 0;
    var seen = rec.seen > 0;
    var lore = BOSS_LORE[id] || { lore: '', reward: '' };

    var row = document.createElement('div');
    row.className = 'tile boss-row' + (known ? ' on' : '');

    var art = BOSS_ART[id];
    var src = enemyCanvas[id];
    if (art && src) {
      var pc = document.createElement('canvas');
      pc.width = art.w;
      pc.height = art.h;
      var pctx = pc.getContext('2d');
      if (pctx) {
        pctx.imageSmoothingEnabled = false;
        pctx.drawImage(src, 0, 0);
      }
      pc.className = 'tile-port' + (seen ? '' : ' unknown');
      row.appendChild(pc);
    }

    var b = document.createElement('b');
    b.textContent = seen ? def.name : '? ? ?';
    b.style.color = known ? '#ffe066' : '#c8d2e8';
    row.appendChild(b);

    var em = document.createElement('em');
    em.textContent = known ? ('SCONFITTO x' + rec.wins) : (seen ? 'INCONTRATO' : 'MAI AFFRONTATO');
    em.style.color = known ? '#7ceb3a' : (seen ? '#ffb340' : '#8c99b8');
    row.appendChild(em);

    var em2 = document.createElement('em');
    em2.textContent = seen ? def.title : 'SAGOMA SCONOSCIUTA';
    row.appendChild(em2);

    if (known && lore.reward) {
      var em3 = document.createElement('em');
      em3.textContent = lore.reward;
      em3.style.color = '#8fd7ff';
      row.appendChild(em3);
    }
    return tileInfo(row, { name: seen ? def.name : 'SAGOMA SCONOSCIUTA',
      desc: seen ? (def.title + ' · ' + lore.lore) : 'Non lo hai ancora incontrato.',
      lvl: rec.wins, max: 0, cost: 0, locked: !seen });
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

  var stationFitTries = 0;

  function fitStation() {
    if (!$stBody) { return null; }
    var sh = Number($stBody.scrollHeight) || 0;
    var ch = Number($stBody.clientHeight) || 0;
    if (!sh || !ch) { return { scroll: sh, client: ch, level: stationFitTries, unknown: true }; }
    var level = 0;
    if (sh > ch + 2) {
      $stBody.classList.add('tight');
      level = 1;
      sh = Number($stBody.scrollHeight) || 0;
      if (sh > ch + 2) {
        $stBody.classList.add('tighter');
        level = 2;
      }
    } else {
      $stBody.classList.remove('tight');
      $stBody.classList.remove('tighter');
    }
    stationFitTries = level;
    return { scroll: sh, client: ch, level: level, unknown: false };
  }

  function openStation(id) {
    HUB.open = id;
    HUB.near = hubStation(id);
    renderStation(id);
    showEl($station);
    S.mode = 'station';
    setTimeout(function () { fitStation(); }, 0);
    joystick.active = false;
    joystick.id = null;
    sfx.pick();
  }

  function closeStation() {
    hideEl($station);
    S.mode = 'hub';
    HUB.open = null;
    HUB.tapLock = 0.25;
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
  if ($pauseClose) { $pauseClose.addEventListener('click', function () { togglePause(); }); }
  if ($audioClose) { $audioClose.addEventListener('click', closeAudio); }
  if ($pauseQuit) {
    $pauseQuit.addEventListener('click', function () {
      hideEl($pause);
      S.paused = false;
      endRun(false);
    });
  }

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
  var rafPending = false;
  var lastTickAt = 0;
  var loopErrors = 0;

  function scheduleFrame() {
    if (rafPending) { return; }
    rafPending = true;
    requestAnimationFrame(frame);
  }

  var frameCount = 0;
  var loopErrorStreak = 0;
  var loopErrorLog = {};
  var throwNextFrame = false;
  var renderFault = null;
  var lvlGuard = { since: 0, tries: 0 };

  function logLoopError(err) {
    var key = String((err && (err.message || err)) || 'errore');
    var seen = loopErrorLog[key] || 0;
    loopErrorLog[key] = seen + 1;
    if (seen < 2 && window.console && console.error) {
      console.error('Azeroth frame error (' + key + ')', err);
    }
  }

  function frame(now) {
    rafPending = false;
    lastTickAt = Date.now();
    try {
      if (throwNextFrame) { throwNextFrame = false; throw new Error('frame di prova'); }
      frameInner(now);
      frameCount++;
      loopErrorStreak = 0;
    } catch (err) {
      frameCount++;
      loopErrors++;
      loopErrorStreak++;
      logLoopError(err);
      if (loopErrorStreak >= 30) { reportCrash(err); }
    }
    scheduleFrame();
  }

  function frameInner(now) {
    if (!last) { last = now; }
    var dt = (now - last) / 1000;
    last = now;
    if (dt > 0.05) { dt = 0.05; }
    if (dt < 0) { dt = 0; }
    S.fpsAcc = (S.fpsAcc || 0) * 0.92 + (dt > 0 ? 1 / dt : 0) * 0.08;
    S.fps = S.fpsAcc;
    if (S.mode === 'play' && S.fps > 0 && S.fps < 46) {
      S.lowT = (S.lowT || 0) + dt;
      if (S.lowT > 1.5 && !S.lowFxAuto) { S.lowFx = true; S.lowFxAuto = true; }
      if (S.lowT > 4 && !S.lowFxDeep) {
        S.lowFxDeep = true;
        S.shakeOff = true;
      }
    } else {
      S.lowT = 0;
    }
    if (S.mode === 'hub') { updateHub(dt); }
    musicTick();
    if (S.hitstop > 0 && S.mode === 'play') {
      S.hitstop -= dt;
      safeRender();
      return;
    }
    update(dt);
    lvlWatchdog();
    safeRender();
  }

  function lvlWatchdog() {
    if (S.mode !== 'levelup') { lvlGuard.since = 0; lvlGuard.tries = 0; return; }
    var visible = $levelup && $levelup.classList && !$levelup.classList.contains('hidden');
    var cards = ($cards && $cards.children) ? $cards.children.length : 0;
    var flat = 0;
    if (cards) {
      for (var i = 0; i < cards; i++) {
        var kid = $cards.children[i];
        if (kid && typeof kid.offsetHeight === 'number' && kid.offsetHeight === 0) { flat++; }
      }
    }
    var broken = !visible || cards === 0 || (flat > 0 && flat === cards);
    if (!broken) { lvlGuard.since = 0; lvlGuard.tries = 0; return; }
    if (!lvlGuard.since) { lvlGuard.since = Date.now(); return; }
    if (Date.now() - lvlGuard.since < 800) { return; }
    if (lvlGuard.tries >= 2) {
      var opts = levelUpOptions();
      if (opts.length) { applyUpgrade(opts[(Math.random() * opts.length) | 0]); }
      else { S.pendingLevels = 0; hideEl($levelup); S.mode = 'play'; }
      lvlGuard.since = 0;
      lvlGuard.tries = 0;
      return;
    }
    lvlGuard.tries++;
    lvlGuard.since = Date.now();
    try { openLevelUp(); } catch (e) { logLoopError(e); }
  }

  function safeRender() {
    try {
      render();
      renderFault = null;
    } catch (err) {
      logLoopError(err);
      renderFault = String((err && (err.message || err)) || 'errore di disegno');
      try { renderFaultFrame(); } catch (e2) { logLoopError(e2); }
    }
  }

  function renderFaultFrame() {
    g2.setTransform(1, 0, 0, 1, 0, 0);
    g2.globalAlpha = 1;
    g2.fillStyle = '#0a0c18';
    g2.fillRect(0, 0, AW, AH);
    try { drawHud(); } catch (e) { logLoopError(e); }
    try { drawHudButtons(); } catch (e) { logLoopError(e); }
    var l1 = 'ERRORE DI DISEGNO';
    pxText(l1, Math.round(AW / 2 - textW(l1) / 2), Math.round(AH / 2) - 20, '#ff5c7a');
    var msg = String(renderFault || '').toUpperCase().slice(0, 26);
    if (msg) { pxText(msg, Math.round(AW / 2 - textW(msg) / 2), Math.round(AH / 2) - 4, '#c8b6ff'); }
    var l2 = 'RICARICA LA PAGINA';
    pxText(l2, Math.round(AW / 2 - textW(l2) / 2), Math.round(AH / 2) + 14, '#8fa2c4');
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(art, 0, 0, AW * ART, AH * ART);
  }

  if (typeof setInterval === 'function') {
    setInterval(function () {
      if (typeof document !== 'undefined' && document.hidden) { return; }
      if (Date.now() - lastTickAt > 2500) {
        last = 0;
        scheduleFrame();
      }
    }, 1200);
  }

  function boot() {
    heroCanvas = buildHeroCanvas();
    buildEnemyArt();
    buildProjArt();
    hubBuildArt();
    preloadIcons();
    preloadNpcArt();
    preloadNpcAnim();
    preloadHubProps();
    preloadHubTiles();
    preloadEnemyArt();
    preloadChampAnim();
    preloadChampAtk();
    preloadWalkArt();
    preloadAtkArt();
    preloadUiArt();
    preloadWeaponIcons();
    preloadHeroArt();
    preloadHeroAnim();
    S.debug = String(location.search).indexOf('debug') >= 0;
    try { S.muted = localStorage.getItem('azeroth.muted') === '1'; } catch (e) { S.muted = false; }
    try { S.shakeOff = localStorage.getItem('azeroth.shake') === '0'; } catch (e) { S.shakeOff = false; }
    try { S.lowFx = localStorage.getItem('azeroth.lowfx') === '1'; } catch (e) { S.lowFx = false; }
    try { S.colorblind = localStorage.getItem('azeroth.colorblind') === '1'; } catch (e) { S.colorblind = false; }
    try { S.lowLight = localStorage.getItem('azeroth.lowlight') === '1'; } catch (e2) { S.lowLight = false; }
    try { S.bigText = localStorage.getItem('azeroth.bigtext') === '1'; } catch (e) { S.bigText = false; }
    if (S.bigText) { setBigText(true); }
    try {
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
      S.calm = !!(calm && calm.matches);
      if (S.calm) {
        try {
          if (localStorage.getItem('azeroth.lowfx') === null) { S.lowFx = true; }
          if (localStorage.getItem('azeroth.shake') === null) { S.shakeOff = true; }
        } catch (e2) {}
      }
    } catch (e3) { S.calm = false; }
    var tutDone = false;
    try { tutDone = localStorage.getItem('azeroth.tutorial') === '1'; } catch (e) { tutDone = false; }
    S.tutorial = 0;
    S.tut = (tutDone || S.debug || S.noTut) ? null
      : { step: 1, t: 0, moved: 0, gems: 0, done: false };
    S.tutSeen = tutDone;
    refreshEndlessButton();
    resize();
    if (HUB_STATIONS && HUB_STATIONS.length) { hubRespawn(); } else { S.mode = 'play'; }
    cam.x = -W / 2;
    cam.y = -H / 2;
    scheduleFrame();
  }

  if (String(location.search).indexOf('debug') >= 0) {
    window.__AZ = {
      S: S,
      P: P,
      joystick: function () {
        return { active: joystick.active, id: joystick.id, ox: joystick.ox, oy: joystick.oy,
          x: joystick.x, y: joystick.y, resume: S.stickResume || null };
      },
      weapons: function () { return WEAPONS; },
      stationFit: function () { return fitStation(); },
      stationTiles: function () {
        return stationTiles.map(function (r) { return r.__info; });
      },
      pickStationTile: function (i) {
        var r = stationTiles[i];
        if (!r) { return null; }
        r.click();
        return $stInfo ? $stInfo.innerHTML : null;
      },
      stationInfo: function () { return $stInfo ? $stInfo.innerHTML : null; },
      buyStationTile: function (i) {
        var r = stationTiles[i];
        if (!r || !r.children || !r.children.length) { return null; }
        var btn = r.children[r.children.length - 1];
        if (!btn || !btn.click) { return null; }
        btn.click();
        return $stInfo ? $stInfo.innerHTML : null;
      },
      armMax: function () { return ARM_MAX; },
      iconDistinct: function () {
        var a = iconEl('vitality');
        var b = iconEl('vitality');
        return !!a && !!b && a !== b;
      },
      talents: function () {
        var out = [];
        for (var id in META_TALENTS) {
          var t = META_TALENTS[id];
          out.push({ id: id, name: t.name, max: t.max, tier: t.tier,
            cost: t.cost.slice(), level: (meta.talents || {})[id] || 0, mech: !!t.mech });
        }
        return out;
      },
      tiers: function () { return TALENT_TIERS; },
      buyTalent: function (id) {
        var t = META_TALENTS[id];
        if (!t) { return false; }
        meta.talents = meta.talents || {};
        var lv = meta.talents[id] || 0;
        if (lv >= t.max) { return false; }
        meta.talents[id] = lv + 1;
        return true;
      },
      paragon: function () {
        var st = paragonState();
        return { grade: st.grade, pending: st.pending || 0, cost: paragonCost(),
          perks: st.perks || {},
          every: PARAGON_PERK_EVERY, base: PARAGON_BASE, step: PARAGON_STEP,
          list: PARAGON_ORDER.map(function (id) {
            return { id: id, name: PARAGON_PERKS[id].name, max: PARAGON_PERKS[id].max,
              room: paragonPerkRoom(id) };
          }) };
      },
      buyParagon: function () { return paragonBuy(); },
      runReward: function (kills, seconds, win, stage) {
        return runReward(kills, seconds, win, stage || 0);
      },
      talentBill: function () {
        var total = 0;
        for (var id in META_TALENTS) {
          var t = META_TALENTS[id];
          for (var i = 0; i < t.cost.length; i++) { total += t.cost[i]; }
        }
        return total;
      },
      pickParagonPerk: function (id) { return paragonPick(id); },
      gear: function () {
        var out = [];
        for (var i = 0; i < GEAR_ORDER.length; i++) {
          var id = GEAR_ORDER[i];
          out.push({ id: id, name: GEAR[id].name, cost: GEAR[id].cost, mods: GEAR[id].mods,
            owned: !!((meta.gear || {})[id]) });
        }
        return out;
      },
      buyGear: function (id) { meta.gear = meta.gear || {}; meta.gear[id] = 1; return gearCount(); },
      gearSet: function () { return GEAR_SET; },
      npcLabels: function () {
        var out = [];
        for (var i = 0; i < HUB_STATIONS.length; i++) {
          var st = HUB_STATIONS[i];
          if (!st.npc) { continue; }
          out.push({ id: st.id, label: st.npcName || st.name,
            top: NPC_IMG_TOP[st.npc] === undefined ? null : NPC_IMG_TOP[st.npc] });
        }
        return out;
      },
      eventTable: function () {
        return WORLD_EVENTS.map(function (e) {
          return { id: e.id, name: e.name, life: e.life };
        });
      },
      currentEvent: function () {
        if (!worldEvent) { return null; }
        return { id: worldEvent.id, name: worldEvent.def.name, t: worldEvent.t,
          done: !!worldEvent.done, x: worldEvent.x, y: worldEvent.y };
      },
      triggerEvent: function (id) {
        var ev = startWorldEvent(id);
        return { id: ev.id, t: ev.t };
      },
      moveToEvent: function () {
        if (!worldEvent || !worldEvent.x) { return false; }
        P.x = worldEvent.x;
        P.y = worldEvent.y;
        return true;
      },
      caravan: function () {
        if (!worldEvent || !worldEvent.car) { return null; }
        return { dir: worldEvent.car.dir, wagons: worldEvent.car.wagons.map(function (w) {
          return { x: w.ox, y: w.oy, looted: !!w.looted };
        }) };
      },
      moveToCaravan: function () {
        if (!worldEvent || !worldEvent.car) { return false; }
        var w0 = worldEvent.car.wagons[0];
        P.x = w0.ox;
        P.y = w0.oy;
        return true;
      },
      eventAnnounce: function () {
        if (!S.announce) { return null; }
        return { text: S.announce.text, sub: S.announce.sub, col: S.announce.col,
          t: S.announce.t };
      },
      eventMarker: function () {
        if (!worldEvent || worldEvent.done) { return null; }
        if (worldEvent.id !== 'altar' && worldEvent.id !== 'merchant' &&
          worldEvent.id !== 'forge' && worldEvent.id !== 'ruin' && worldEvent.id !== 'pact' &&
          worldEvent.id !== 'caravan') {
          return null;
        }
        var m = eventMarkerInfo(worldEvent);
        return { onScreen: m.onScreen, mx: Math.round(m.mx), my: Math.round(m.my),
          dist: m.dist, col: worldEvent.def.col };
      },
      stormTint: function () { return S.slowField > 0; },
      forgeSmith: function () { return forgeUpgrade(); },
      weaponLevels: function () {
        var out = {};
        for (var i = 0; i < P.weapons.length; i++) { out[P.weapons[i].id] = P.weapons[i].lvl; }
        return out;
      },
      portal: function () {
        if (!portal) { return null; }
        return { state: portal.state, x: portal.x, y: portal.y,
          t: portal.t, img: portalReady, hero: portalHeroReady };
      },
      openPortal: function () { openWorldPortal(); return portal ? portal.state : null; },
      enterPortal: function () {
        if (!portal) { return false; }
        if (portal.state === 'igniting') { portal.state = 'open'; }
        return beginWarp();
      },
      moveToPortal: function () {
        if (!portal) { return false; }
        P.x = portal.x;
        P.y = portal.y;
        return true;
      },
      warp: function () { return S.warp ? S.warp.t : 0; },
      worldIndex: function () { return S.stage; },
      arena: function () {
        if (!arena) { return null; }
        return { world: arena.world, name: arena.name, x0: arena.x0, x1: arena.x1,
          y0: arena.y0, y1: arena.y1, w: arena.w, h: arena.h, props: arena.props.length,
          kind: arena.feature.kind, fx: arena.feature.x, fy: arena.feature.y, fr: arena.feature.r,
          cam: { x: cam.x, y: cam.y } };
      },
      setPos: function (x, y) { P.x = x; P.y = y; return { x: P.x, y: P.y }; },
      playerPos: function () { return { x: P.x, y: P.y }; },
      setChampionHp: function (frac) {
        for (var i = 0; i < enemies.length; i++) {
          if (enemies[i].boss && !enemies[i].dead) {
            enemies[i].hp = enemies[i].maxHp * clamp(frac, 0, 1);
            return true;
          }
        }
        return false;
      },
      trophies: function () {
        return defeatedChampions().map(function (t) { return { id: t.id, wins: t.wins }; });
      },
      grantWin: function (id) {
        if (!meta.bestiary[id]) { meta.bestiary[id] = { seen: 1, wins: 0 }; }
        meta.bestiary[id].wins = (meta.bestiary[id].wins || 0) + 1;
        saveMeta();
        return meta.bestiary[id].wins;
      },
      trophySpots: function () {
        var won = defeatedChampions();
        return won.map(function (t, i) { return hubTrophySpot(i, won.length); });
      },
      roomFx: function () {
        if (!roomFx) { return null; }
        return { kind: roomFx.kind, champion: roomFx.champion, t: roomFx.t,
          patches: roomFx.patches.length, columns: roomFx.columns.length };
      },
      roomEffectFor: function (id) { var f = roomEffect(id); return f.kind; },
      clearRoomFx: function () { roomFx = null; return true; },
      inRoomPatch: function () { return inRoomPatch(P.x, P.y); },
      siege: function () {
        if (!siege) { return null; }
        return { t: siege.t, integrity: siege.integrity, bx: siege.bx, by: siege.by,
          allies: siege.allies.length, shots: siege.shots };
      },
      triggerSiege: function () { siegeTimer = 0; return !!startSiege(); },
      setSiegeTime: function (n) { if (siege) { siege.t = n; } return siege ? siege.t : 0; },
      setSiegeIntegrity: function (n) { if (siege) { siege.integrity = n; } return siege ? siege.integrity : 0; },
      spawnAtBreach: function () {
        if (!siege) { return false; }
        var e = spawnEnemyAt(siege.bx + 20, siege.by + 10, pickEnemyType(), 1);
        if (e) { e.spd = 0; }
        return !!e;
      },
      duel: function () {
        if (!duel) { return null; }
        return { r: duel.r, minR: duel.minR, cx: duel.cx, cy: duel.cy,
          foeHp: duel.foe ? duel.foe.hp : 0, foeMax: duel.foe ? duel.foe.maxHp : 0,
          foeDead: !duel.foe || !!duel.foe.dead, hits: duel.hits };
      },
      triggerDuel: function (type) { duelTimer = 0; return !!startDuel(type); },
      setDuelTimer: function (n) { duelTimer = n; return duelTimer; },
      setDuelRing: function (r) {
        if (!duel) { return 0; }
        duel.r = Math.max(duel.minR, r);
        return duel.r;
      },
      parkDuelFoe: function () {
        if (!duel || !duel.foe) { return false; }
        duel.foe.x = duel.cx + 900;
        duel.foe.y = duel.cy + 900;
        duel.foe.spd = 0;
        return true;
      },
      enemiesInField: function () { return dbgEnemyCount(); },
      killDuelFoe: function () {
        if (!duel || !duel.foe) { return false; }
        duel.foe.hp = 0;
        duel.foe.dead = true;
        updateDuel(0.016);
        return true;
      },
      escape: function () {
        if (!escape) { return null; }
        return { dir: escape.dir, pos: escape.pos, speed: escape.speed,
          age: escape.age, hits: escape.hits };
      },
      triggerEscape: function (dir) { escapeTimer = 0; return !!startEscape(dir); },
      inEscapeDanger: function () { return !!escape && escapeDanger(P.x, P.y); },
      zones: function () {
        return { buff: S.zoneBuff || 0, slow: S.zoneSlow || 0, burn: S.zoneBurn || 0,
          curse: S.zoneCurse || 0, moon: S.zoneMoon || 0,
          blight: S.zoneBlight || 0, gust: S.zoneGust || 0, pacts: S.curse || 0 };
      },
      levelInfo: function () {
        return { lvl: P.lvl, max: MAX_LEVEL, ascend: P.ascend || 0, xp: P.xp,
          xpNext: P.xpNext, cap: atLevelCap(), pending: S.pendingLevels,
          weapons: weaponCount(), weaponSlots: WEAPON_SLOTS,
          passives: passiveCount(), passiveSlots: PASSIVE_SLOTS,
          autoAscend: !!meta.autoAscend, ascendSeen: meta.ascendSeen || 0,
          earned: Math.round(S.xpEarned || 0) };
      },
      setLevel: function (n) {
        P.lvl = clamp(n | 0, 1, MAX_LEVEL);
        P.xp = 0;
        P.xpNext = xpForLevel(P.lvl);
        return P.lvl;
      },
      setAutoAscend: function (v) { meta.autoAscend = !!v; saveMeta(); return meta.autoAscend; },
      fillBuild: function () {
        for (var id in WEAPONS) {
          if (!hasWeapon(id) && P.weapons.length < WEAPON_SLOTS) {
            P.weapons.push({ id: id, lvl: 12, cd: 0.2 });
          }
        }
        for (var i = 0; i < P.weapons.length; i++) {
          P.weapons[i].lvl = WEAPONS[P.weapons[i].id].max;
          P.weapons[i].evo = true;
        }
        var n = 0;
        for (var pid in PASSIVES) {
          if (n >= PASSIVE_SLOTS) { break; }
          P.pass[pid] = PASSIVES[pid].max;
          n++;
        }
        recalc();
        return { weapons: weaponCount(), passives: passiveCount() };
      },
      options: function () {
        return lastOptions.map(function (o) { return o.kind + ':' + o.id + ':' + o.lvl; });
      },
      pool: function () {
        return upgradePool().map(function (o) { return o.kind + ':' + o.id; });
      },
      ascendCost: function () { return ascendCost(); },
      setWorld: function (n) {
        S.stage = clamp(n | 0, 0, STAGES.length - 1);
        S.worldStart = S.t;
        S.nextBossAt = S.t + 0.2;
        useArena(S.stage);
        briefArena();
        return S.stage;
      },
      enemyList: function () {
        var out = [];
        for (var i = 0; i < enemies.length; i++) {
          if (enemies[i].dead) { continue; }
          out.push({ x: enemies[i].x, y: enemies[i].y, r: enemies[i].r,
            type: enemies[i].type, champion: enemies[i].champion || null,
            hp: enemies[i].hp, boss: !!enemies[i].boss });
        }
        return out;
      },
      worlds: function () { return STAGES.length; },
      worldInfo: function () {
        return STAGES.map(function (st) {
          return { name: st.name, pool: st.pool.slice(), accent: st.accent, amb: st.amb };
        });
      },
      pactTable: function () {
        return PACTS.map(function (p) {
          return { id: p.id, name: p.name, line: p.line, w: p.w };
        });
      },
      pacts: function () { return S.pacts || {}; },
      pactMul: function () { return S.pactMul || 1; },
      pactOn: function (id) { return pactOn(id); },
      setPact: function (id, on) {
        if (!meta.pacts) { meta.pacts = {}; }
        if (on) { meta.pacts[id] = 1; } else { delete meta.pacts[id]; }
        saveMeta();
        return !!(meta.pacts[id]);
      },
      pactWeight: function () { return pactWeight(meta.pacts); },
      setLowLight: function (v) {
        S.lowLight = !!v;
        try { localStorage.setItem('azeroth.lowlight', S.lowLight ? '1' : '0'); } catch (e) {}
        return S.lowLight;
      },
      forceTutorial: function () {
        S.noTut = false;
        S.tutSeen = false;
        S.tut = { step: 1, t: 0, moved: 0, gems: 0, done: false };
        return true;
      },
      tutorial: function () {
        return S.tut ? { step: S.tut.step, moved: Math.round(S.tut.moved), gems: S.tut.gems } : null;
      },
      tutSeen: function () { return !!S.tutSeen; },
      runSummary: function () {
        return {
          world: $ovWorld ? $ovWorld.textContent : '',
          cause: $ovCause ? $ovCause.textContent : '',
          champs: $ovChamps ? $ovChamps.textContent : '',
          relics: $ovRelics ? $ovRelics.children.length : 0,
          record: $ovRecord ? $ovRecord.textContent : ''
        };
      },
      relicTable: function () {
        return RELICS.map(function (r) { return { id: r.id, name: r.name, tip: r.tip, col: r.col }; });
      },
      relics: function () { return P.relics.slice(); },
      relicMax: function () { return RELIC_MAX; },
      spawnRelic: function (id) {
        var d = spawnRelicDrop(P.x + 44, P.y, id || null);
        return d ? d.id : null;
      },
      relicDrops: function () {
        return relicDrops.map(function (d) { return { id: d.id, x: d.x, y: d.y }; });
      },
      acquireRelic: function (id) {
        var r = acquireRelic(id);
        return r ? r.id : null;
      },
      relicState: function () {
        return {
          count: P.relics.length, max: RELIC_MAX, mirror: S.mirrorCd || 0,
          rage: P.rage || 0, vortexes: vortexes.length, drops: relicDrops.length,
          bell: S.bellT === undefined ? -1 : S.bellT, chest: S.chestT === undefined ? -1 : S.chestT
        };
      },
      ambient: function () {
        var minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9, front = 0, i;
        for (i = 0; i < ambParts.length; i++) {
          var p = ambParts[i];
          if (p.x < minX) { minX = p.x; }
          if (p.x > maxX) { maxX = p.x; }
          if (p.y < minY) { minY = p.y; }
          if (p.y > maxY) { maxY = p.y; }
          if (p.front) { front++; }
        }
        return { kind: ambKind, n: ambParts.length, front: front, wind: ambWind,
          minX: minX, maxX: maxX, minY: minY, maxY: maxY,
          sample: ambParts[0] ? { x: ambParts[0].x, y: ambParts[0].y } : null };
      },
      ambKinds: function () { return Object.keys(AMB_KINDS); },
      championAlive: function () { return !!S.championAlive; },
      xpCurve: function () {
        var out = [];
        for (var i = 1; i <= MAX_LEVEL; i++) { out.push(xpForLevel(i)); }
        return out;
      },
      hazards: function () {
        var out = [];
        for (var i = 0; i < hazards.length; i++) {
          out.push({ id: hazards[i].def.id, x: hazards[i].x, y: hazards[i].y,
            r: hazards[i].r, armed: !hazards[i].fired, t: hazards[i].t });
        }
        return out;
      },
      triggerHazard: function (world) { spawnHazard(world); return hazards.length; },
      triggerHazardAt: function (world, x, y) {
        var def = hazardFor(world);
        hazards.push({ def: def, x: x, y: y, seed: Math.random() * 97.3,
          t: def.warn, warn: def.warn, r: def.r,
          fired: 0, dmg: 120 * (1 + S.t / 150) });
        return hazards.length;
      },
      spawnAt: function (type, dx, dy) { return spawnEnemyAt(P.x + dx, P.y + dy, type, 1); },
      forgeOrbs: function () {
        return forgeOrbs.map(function (o) {
          return { x: o.x, y: o.y, id: o.opt.id, kind: o.opt.kind, label: o.label, t: o.t };
        });
      },
      forgeOpen: function (x, y) { return spawnForgeChoice(x || P.x, y || P.y); },
      ruinChests: function () {
        return ruinChests.map(function (c) {
          return { x: c.x, y: c.y, kind: c.kind, t: c.t };
        });
      },
      ruinWager: function (x, y) { return openRuinWager(x || P.x, y || P.y); },
      hazardTable: function () {
        return HAZARDS.map(function (h) { return { id: h.id, warn: h.warn, r: h.r }; });
      },
      giveEvo: function (id) {
        for (var i = 0; i < P.weapons.length; i++) {
          if (P.weapons[i].id === id) { P.weapons[i].evo = true; P.weapons[i].lvl = 7; return true; }
        }
        P.weapons.push({ id: id, lvl: 7, cd: 0.05, evo: true });
        return true;
      },
      passives: function () { return PASSIVES; },
      upgradePool: function () { return upgradePool(); },
      boons: function () { return BOONS; },
      levelUpOptions: function () { return levelUpOptions(); },
      extraPicks: function () { return S.extraPicks || 0; },
      nextBossIn: function () { return S.nextBossAt - S.t; },
      champAnimArt: function () {
        var out = {};
        for (var k in CHAMP_ANIM.frame) {
          out[k] = { file: 'assets/enemies/' + k + '_anim.png', frame: CHAMP_ANIM.frame[k],
            cols: CHAMP_ANIM.cols, ready: !!champAnimReady[k] };
        }
        return out;
      },
      stubChampAnim: function (k, w, h) { champAnimImg[k] = { width: w, height: h }; champAnimReady[k] = true; },
      champAtkArt: function () {
        var out = {};
        for (var k in CHAMP_ANIM.frame) {
          out[k] = { file: 'assets/enemies/' + k + '_atk.png', frame: CHAMP_ANIM.frame[k],
            cols: CHAMP_ATK.cols, hold: CHAMP_ATK.hold, ready: !!champAtkReady[k] };
        }
        return out;
      },
      stubChampAtk: function (k, w, h) { champAtkImg[k] = { width: w, height: h }; champAtkReady[k] = true; },
      bossStrike: function () {
        for (var i = 0; i < enemies.length; i++) {
          var e = enemies[i];
          if (e.boss && !e.dead && e.def && e.def.attacks && e.def.attacks.length) {
            fireBossAttack(e, e.def.attacks[0]);
            return { champion: e.champion, atk: e.atk, animated: !!champAtkReady[e.champion] };
          }
        }
        return null;
      },
      atkArt: function () {
        var out = {};
        for (var k in ENEMY_WALK.keys) {
          out[k] = { file: 'assets/enemies/' + k + '_atk.png',
            cols: ENEMY_ATK.cols, fps: ENEMY_ATK.fps, ready: !!atkReady[k] };
        }
        return out;
      },
      stubAtk: function (k, w, h) { atkImg[k] = { width: w, height: h }; atkReady[k] = true; },
      strike: function (e) { if (e) { e.atk = ENEMY_ATK.hold; } return e ? e.atk : 0; },
      walkArt: function () {
        var out = {};
        for (var k in ENEMY_WALK.keys) {
          out[k] = { file: 'assets/enemies/' + k + '_walk.png',
            cols: ENEMY_WALK.cols, fps: ENEMY_WALK.fps, ready: !!walkReady[k] };
        }
        return out;
      },
      stubWalk: function (k, w, h) { walkImg[k] = { width: w, height: h }; walkReady[k] = true; },
      uiArt: function () {
        var out = {};
        for (var k in UI_ART) { out[k] = { file: UI_ART[k], ready: !!uiReady[k] }; }
        return out;
      },
      stubUiArt: function (k, w, h) { uiImg[k] = { width: w, height: h, height2: h }; uiReady[k] = true; },
      championArt: function () {
        var out = [];
        for (var i = 0; i < enemies.length; i++) {
          if (enemies[i].type === 'champion') {
            out.push({ id: enemies[i].champion, artMul: enemies[i].artMul || 1,
              hp: enemies[i].hp, maxHp: enemies[i].maxHp, r: enemies[i].r });
          }
        }
        return out;
      },
      hub: HUB,
      stations: HUB_STATIONS,
      openStation: openStation,
      closeStation: closeStation,
      hubInteract: hubInteract,
      hubButton: function () { return { x: HUB_BTN.x, y: HUB_BTN.y, w: HUB_BTN.w, h: HUB_BTN.h }; },
      hubTapAt: hubTapAt,
      startRun: startRun,
      audio: function () {
        return {
          track: MUSIC.id,
          boss: MUSIC.boss,
          beat: MUSIC.beat,
          notes: MUSIC.notes,
          hasContext: !!ac,
          muted: S.muted,
          paused: S.paused,
          mix: { master: MIX.master, music: MIX.music, sfx: MIX.sfx },
          gains: {
            master: master ? master.gain.value : null,
            music: musicBus ? musicBus.gain.value : null,
            sfx: sfxBus ? sfxBus.gain.value : null
          }
        };
      },
      setMix: setMix,
      openAudio: openAudio,
      closeAudio: closeAudio,
      togglePause: togglePause,
      musicSet: musicSet,
      mixKeys: function () { return Object.keys(MIX); },
      mixRowKeys: function () {
        var out = [];
        var walk = function (el) {
          if (!el || !el.children) { return; }
          for (var i = 0; i < el.children.length; i++) {
            var kid = el.children[i];
            var k = kid.getAttribute && kid.getAttribute('data-mix');
            if (k) { out.push(k); }
            walk(kid);
          }
        };
        walk($audioBody);
        return out;
      },
      mixInput: function (key) {
        var found = null;
        var walk = function (el) {
          if (!el || !el.children || found) { return; }
          for (var i = 0; i < el.children.length; i++) {
            var kid = el.children[i];
            if (kid.getAttribute && kid.getAttribute('data-mix') === key) { found = kid; return; }
            walk(kid);
          }
        };
        walk($audioBody);
        return found;
      },
      endRun: endRun,
      exportSave: exportSave,
      importSave: importSave,
      saveMeta: saveMeta,
      crit: function () { return P.crit; },
      hurt: function (d) { hurtPlayer(d); },
      meta: meta,
      metaMods: metaMods,
      saveMeta: saveMeta,
      counts: function () {
        var evoProj = 0, evoZone = 0, evoRing = 0, evoPulse = 0, evoBolt = 0;
        for (var ep = 0; ep < proj.length; ep++) { if (proj[ep].evo) { evoProj++; } }
        for (var ez = 0; ez < zones.length; ez++) { if (zones[ez].rune) { evoZone++; } }
        for (var er = 0; er < rings.length; er++) { if (rings[er].evo) { evoRing++; } }
        for (var eu = 0; eu < pulses.length; eu++) { if (pulses[eu].spokes) { evoPulse++; } }
        for (var eb = 0; eb < bolts.length; eb++) { if (bolts[eb].evo) { evoBolt++; } }
        return { enemies: enemies.length, proj: proj.length, eproj: eproj.length,
          gems: gems.length, zones: zones.length,
          evo: { proj: evoProj, zone: evoZone, ring: evoRing, pulse: evoPulse, bolt: evoBolt } };
      },
      loopErrors: function () { return loopErrorLog; },
      frameStats: function () {
        return { ticks: frameCount, errors: loopErrors, streak: loopErrorStreak, audioFaults: audioFaults, gemCap: GEM_CAP };
      },
      throwNextFrame: function () { throwNextFrame = true; },
      crashShown: function () { return crashShown; },
      pushGem: pushGem,
      npcSprite: function (k) { return npcSprite(k); },
      heroSprite: function (size) { return heroSprite(size); },
      enemyPhotoArt: function () {
        var out = {};
        for (var k in ENEMY_IMG_SRC) { out[k] = { src: ENEMY_IMG_SRC[k], ready: !!enemyPhotoReady[k] }; }
        return out;
      },
      enemyPhoto: function (k) { return enemyPhoto(k); },
      weaponIcons: function () {
        var out = {};
        for (var k in WEAPON_ICON_SRC) { out[k] = { src: WEAPON_ICON_SRC[k], ready: !!weaponIconImg[k] }; }
        return out;
      },
      weaponIcon: function (k) { return weaponIconImg[k] || null; },
      stubWeaponIcon: function (k, w, h) { weaponIconImg[k] = { width: w, height: h }; delete iconCache[k]; },
      stubEnemyPhoto: function (k, w, h) {
        enemyPhotoImg[k] = { width: w, height: h };
        enemyPhotoReady[k] = true;
        enemyPhotoFlat[k] = null;
      },
      heroArt: function () { return { src: HERO_IMG_SRC, ready: !!heroPhotoReady, mips: HERO_MIPS }; },
      heroAnimArt: function () {
        return { src: HERO_ANIM.src, ready: !!heroAnimReady, frame: HERO_ANIM.frame,
          cols: HERO_ANIM.cols, rows: HERO_ANIM.rows };
      },
      heroAnimCell: function () { return heroAnimCell(); },
      setMoving: function (v) { P.moving = !!v; },
      setSwing: function (v) { P.swing = v || 0; },
      stubHeroAnim: function (w, h) { heroAnimSheet = { width: w, height: h }; heroAnimReady = true; },
      stubHeroPhoto: function (w, h) { heroPhoto = { width: w, height: h }; heroPhotoReady = true; },
      stubNpc: function (k, w, h) {
        npcImg[k] = { width: w, height: h };
        npcReady[k] = true;
        delete npcPhotoCanvas[k];
      },
      npcArt: function () {
        var out = {};
        for (var k in NPC_IMG_SRC) { out[k] = { ready: !!npcReady[k], src: NPC_IMG_SRC[k], h: NPC_IMG_H[k] }; }
        return out;
      },
      hubPropArt: function () {
        var out = {};
        for (var k in HUB_PROP_SRC) {
          out[k] = { ready: !!hubPropReady[k], src: HUB_PROP_SRC[k].src,
            w: HUB_PROP_SRC[k].w, h: HUB_PROP_SRC[k].h };
        }
        return out;
      },
      stubHubProp: function (k, w, h) { hubPropImg[k] = { width: w, height: h }; hubPropReady[k] = true; },
      enemies: function () { return enemies; },
      enemyRoster: ENEMIES,
      enemyArtKeys: function () { return Object.keys(ENEMY_ART); },
      artRows: function (key) { return (ENEMY_ART[key] && ENEMY_ART[key].rows) || []; },
      artRows2: function (key) { return (ENEMY_ART[key] && ENEMY_ART[key].rows2) || []; },
      artScale: function (key) { return ENEMY_ART[key] ? ENEMY_ART[key].scale : undefined; },
      artInk: function (key) {
        var c = enemyCanvas[key];
        if (!c) { return -1; }
        var d = c._canvas ? c._canvas.getData() : null;
        if (!d) { return -1; }
        var n = 0;
        for (var i = 3; i < d.length; i += 4) { if (d[i] > 8) { n++; } }
        return n;
      },
      bossRoster: BOSS_ROSTER,
      phaseNames: function () { return BOSS_PHASE; },
      bossLore: function () { return BOSS_LORE; },
      bossOrder: BOSS_ORDER,
      giveXp: function (v) { addXp(v || 40); return S.pendingLevels; },
      mode: function () { return S.mode; },
      renderFault: function () { return renderFault; },
      lvlGuard: function () { return { since: lvlGuard.since, tries: lvlGuard.tries }; },
      reopenLevelUp: function () { openLevelUp(); },
      spawnWave: function (n, kind) {
        var made = 0;
        for (var i = 0; i < n; i++) {
          var ang = (i / Math.max(1, n)) * Math.PI * 2;
          var rad = 140 + (i % 7) * 26;
          spawnEnemyAt(P.x + Math.cos(ang) * rad, P.y + Math.sin(ang) * rad,
            kind || 'footman', 1 + (i % 5) * 0.2);
          made++;
        }
        return made;
      },
      killChampion: function () {
        var hit = 0;
        for (var i = 0; i < enemies.length; i++) {
          if (enemies[i].boss && !enemies[i].dead) {
            for (var k = 0; k < 80 && !enemies[i].dead; k++) {
              damageEnemy(enemies[i], enemies[i].maxHp, enemies[i].x, enemies[i].y);
            }
            hit++;
          }
        }
        return hit;
      },
      spawnChampion: function (id) {
        var e = spawnChampion(id, P.x + 120, P.y);
        return e;
      },
      runMode: function () { return S.runMode; },
      bossQueue: function () { return (S.bossQueue || []).slice(); },
      nextBossAt: function () { return S.nextBossAt; },
      dailyOrder: function () { return dailyOrder(BOSS_ORDER); },
      dayStamp: function () { return dayStamp(); },
      dailyBest: function () { return dailyBest(); },
      records: function () { return recordBook(); },
      noteRecords: function (seconds) {
        return { daily: noteDaily(seconds), rush: noteRush(false, seconds) };
      },
      colorblind: function () { return !!S.colorblind; },
      setColorblind: function (on) { S.colorblind = !!on; return S.colorblind; },
      bigText: function () { return !!S.bigText; },
      setBigText: function (on) { return setBigText(on); },
      killChampions: function () {
        var n = 0;
        for (var i = 0; i < enemies.length; i++) {
          var e = enemies[i];
          if (e.type === 'champion' && !e.dead) {
            damageEnemy(e, e.hp + 1, e.x, e.y, '#ffffff');
            n++;
          }
        }
        return n;
      },
      gateCards: function () {
        var out = [];
        for (var i = 0; i < stationTiles.length; i++) {
          var inf = stationTiles[i].__info;
          if (inf) { out.push(inf.name); }
        }
        return out;
      },
      telegraphs: function () { return telegraphs; },
      elementFx: function () { return ELEMENT_FX; },
      stateDump: function () {
        return JSON.stringify({
          v: 75, mode: S.mode, runMode: S.runMode, t: Math.round(S.t), stage: S.stage,
          hp: Math.round(P.hp), maxHp: Math.round(P.maxHp), lvl: P.lvl,
          weapons: P.weapons.map(function (w) { return w.id + ':' + w.lvl; }),
          passives: P.pass, kills: S.kills, enemies: dbgEnemyCount(),
          parts: parts.length, rings: rings.length, zones: zones.length, gems: gems.length,
          fps: Math.round(S.fps), w: W, h: H, dpr: DPR,
          ua: (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : 'mock'
        });
      },
      tracks: function () { return TRACKS; },
      stageTheme: function (i) { musicStage(i); return MUSIC.id; },
      elementOf: function (col, fb) { return elementOf(col, fb); },
      burst: function (x, y, el, power) { burstParts(x, y, el, power || 1); return parts.length; },
      parts: function () { return parts; },
      drawTelegraphs: function () { drawTelegraphs(); },
      hurtEnemy: function (e, d) { damageEnemy(e, d || 0, undefined, undefined, null); },
      bestiary: function () { return meta.bestiary; },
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

  function safeBoot() {
    try { boot(); } catch (e) { reportCrash(e); }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', safeBoot);
  } else {
    safeBoot();
  }
})();
