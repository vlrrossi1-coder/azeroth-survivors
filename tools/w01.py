#!/usr/bin/env python3
"""Wave W01 polish pass on the Crossroads scene (anchored, asserted edits)."""
import shutil

GAME = '/workspace/azeroth-survivors/game.js'
shutil.copyfile(GAME, '/tmp/game_backup.js')
s = open(GAME).read()


def rep(old, new):
    global s
    assert s.count(old) == 1, 'anchor %d matches: %r' % (s.count(old), old[:70])
    s = s.replace(old, new, 1)


def replace_func(name, body):
    global s
    marker = '  function ' + name + '('
    i = s.index(marker)
    j = s.index('\n  function ', i + 1)
    s = s[:i] + body.rstrip('\n') + '\n\n' + s[j + 1:]


# ---------------------------------------------------------------- stations
old_st = s[s.index('  var HUB_STATIONS = ['):s.index('  var HUB_DECOR = [')]
rep(old_st, """  var HUB_STATIONS = [
    { id: 'forge', icon: 'wblade', name: 'FUCINA DELLE LAME', kind: 'frost',
      sub: 'L ombra del Re Lich forgia lame nel ghiaccio: le armi che compri non si perdono.',
      x: 100, y: 268, ax: 104, ay: 336, npc: 'lichking',
      talk: 'Ogni lama ha gia scelto il suo padrone.' },
    { id: 'armory', icon: 'armor', name: 'ARMERIA', kind: 'armory',
      sub: 'Garrosh vende ferro da guerra: piu vita, piu armatura, meno pieta.',
      x: 344, y: 268, ax: 340, ay: 336, npc: 'garrosh',
      talk: 'Chi non ha corazza non ha futuro.' },
    { id: 'fountain', icon: 'vitality', name: 'FONTANA FEL', kind: 'fountain',
      sub: 'L acqua ricorda ogni caduta: qui compri i talenti che restano per sempre.',
      x: 220, y: 470, ax: 220, ay: 528, npc: null, talk: '' },
    { id: 'gate', icon: 'glaive', name: 'PORTALE DEL FEL', kind: 'gate', gate: true,
      sub: 'Oltre il varco scegli la modalita e parti per Azeroth.',
      x: 220, y: 742, ax: 220, ay: 656, npc: null, talk: '' }
  ];

""")

old_dec = s[s.index('  var HUB_DECOR = ['):s.index('  var HUB_SOLIDS = [')]
rep(old_dec, """  var HUB_DECOR = [
    { kind: 'statue', x: 220, y: 148 },
    { kind: 'banner', x: 84, y: 64 }, { kind: 'banner', x: 220, y: 64 }, { kind: 'banner', x: 356, y: 64 },
    { kind: 'torch', x: 56, y: 200 }, { kind: 'torch', x: 396, y: 200 },
    { kind: 'torch', x: 56, y: 470 }, { kind: 'torch', x: 396, y: 470 },
    { kind: 'torch', x: 152, y: 64 }, { kind: 'torch', x: 288, y: 64 },
    { kind: 'brazier', x: 132, y: 754 }, { kind: 'brazier', x: 308, y: 754 },
    { kind: 'crate', x: 66, y: 556 }, { kind: 'crate', x: 98, y: 572 },
    { kind: 'barrel', x: 384, y: 560 }, { kind: 'barrel', x: 408, y: 542 },
    { kind: 'crystal', x: 58, y: 396 }, { kind: 'crystal', x: 86, y: 384 },
    { kind: 'crystal', x: 366, y: 396 }, { kind: 'crystal', x: 394, y: 384 },
    { kind: 'trophy', x: 356, y: 176 }, { kind: 'trophy', x: 296, y: 176 },
    { kind: 'vine', x: 56, y: 300 }, { kind: 'vine', x: 396, y: 300 },
    { kind: 'vine', x: 56, y: 620 }, { kind: 'vine', x: 396, y: 620 },
    { kind: 'rug', x: 220, y: 470 }
  ];

""")

rep("""    { x: 340, y: 250, w: 66, h: 32 },
    { x: 100, y: 246, w: 60, h: 32 },
    { x: 220, y: 452, w: 92, h: 44 },
    { x: 220, y: 722, w: 112, h: 30 },
    { x: 220, y: 150, w: 50, h: 26 },
    { x: 72, y: 564, w: 26, h: 20 }, { x: 104, y: 580, w: 24, h: 18 },
    { x: 378, y: 568, w: 24, h: 20 }, { x: 402, y: 550, w: 24, h: 20 },
    { x: 132, y: 754, w: 26, h: 18 }, { x: 308, y: 754, w: 26, h: 18 }""",
    """    { x: 344, y: 254, w: 68, h: 32 },
    { x: 100, y: 250, w: 62, h: 32 },
    { x: 220, y: 454, w: 94, h: 44 },
    { x: 220, y: 728, w: 114, h: 30 },
    { x: 220, y: 148, w: 50, h: 26 },
    { x: 66, y: 564, w: 26, h: 20 }, { x: 98, y: 580, w: 24, h: 18 },
    { x: 384, y: 568, w: 24, h: 20 }, { x: 408, y: 550, w: 24, h: 20 },
    { x: 132, y: 760, w: 26, h: 18 }, { x: 308, y: 760, w: 26, h: 18 }""")

# ---------------------------------------------------------------- floor
replace_func('hubFloor', """  function hubFloor() {
    var camx = HUB.cx, camy = HUB.cy;
    var tile = 46;
    g2.fillStyle = '#07090f';
    g2.fillRect(0, 0, W, H);

    var x0 = Math.floor(camx / tile) - 1, y0 = Math.floor(camy / tile) - 1;
    var cols = Math.ceil(W / tile) + 3, rows = Math.ceil(H / tile) + 3;
    var tones = ['#242732', '#1f222b', '#282b38', '#1c1f27'];
    for (var ty = 0; ty < rows; ty++) {
      for (var tx = 0; tx < cols; tx++) {
        var gx = x0 + tx, gy = y0 + ty;
        var wx = gx * tile, wy = gy * tile;
        var sx = Math.round(wx - camx), sy = Math.round(wy - camy);
        var h = hash2(gx, gy);
        var inRoom = wx >= HUB_WALL - tile && wx < HUB_W - HUB_WALL &&
          wy >= HUB_WALL - tile && wy < HUB_H - HUB_WALL;
        if (!inRoom) {
          g2.fillStyle = h > 0.5 ? '#171b26' : '#13161f';
          g2.fillRect(sx, sy, tile, tile);
          g2.fillStyle = 'rgba(0,0,0,0.45)';
          g2.fillRect(sx, sy + tile - 4, tile, 4);
          g2.fillStyle = 'rgba(255,255,255,0.03)';
          g2.fillRect(sx + 1, sy + 1, tile - 2, 2);
          continue;
        }
        g2.fillStyle = tones[(h * 4) | 0];
        g2.fillRect(sx, sy, tile, tile);
        g2.fillStyle = 'rgba(0,0,0,0.34)';
        g2.fillRect(sx, sy + tile - 2, tile, 2);
        g2.fillRect(sx + tile - 2, sy, 2, tile);
        g2.fillStyle = 'rgba(255,255,255,0.035)';
        g2.fillRect(sx, sy, tile - 2, 1);
        var d = hash2(gx * 5 + 3, gy * 11 + 7);
        if (d > 0.88) {
          g2.fillStyle = 'rgba(0,0,0,0.26)';
          g2.fillRect(sx + 7, sy + 13, 18, 2);
          g2.fillRect(sx + 13, sy + 27, 13, 2);
        } else if (d < 0.14) {
          g2.fillStyle = 'rgba(124,235,58,0.14)';
          g2.fillRect(sx + 7, sy + 17, 6, 2);
          g2.fillRect(sx + 15, sy + 21, 4, 2);
        }
        if (d > 0.95) {
          g2.fillStyle = 'rgba(181,139,255,0.16)';
          g2.fillRect(sx + 18, sy + 10, 3, 3);
        }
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
            g2.fillStyle = shade > 0.5 ? '#1b202c' : '#171b25';
            g2.fillRect(bx + off, rowY, 44, 18);
            g2.fillStyle = 'rgba(255,255,255,0.04)';
            g2.fillRect(bx + off, rowY, 44, 1);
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
  }""")

# ---------------------------------------------------------------- fountain
replace_func('drawHubFountain', """  function drawHubFountain(x, y) {
    for (var gl = 3; gl > 0; gl--) {
      g2.fillStyle = 'rgba(124,235,58,' + (0.026 * gl).toFixed(3) + ')';
      g2.beginPath(); g2.ellipse(x, y - 4, 20 * gl, 11 * gl); g2.fill();
    }
    hubShadow(x, y + 12, 54);

    g2.fillStyle = '#0b0e15';
    g2.fillRect(x - 52, y - 12, 104, 26);
    g2.fillStyle = '#2d3142';
    g2.fillRect(x - 50, y - 14, 100, 24);
    g2.fillStyle = '#3d4357';
    g2.fillRect(x - 46, y - 17, 92, 5);
    g2.fillStyle = '#4c5468';
    g2.fillRect(x - 44, y - 16, 88, 2);
    g2.fillStyle = '#1e2231';
    g2.fillRect(x - 43, y - 11, 86, 15);
    g2.fillStyle = '#17624a';
    g2.fillRect(x - 41, y - 10, 82, 13);
    g2.fillStyle = '#2fbf7e';
    g2.fillRect(x - 39, y - 9, 78, 10);
    g2.fillStyle = 'rgba(210,255,230,0.5)';
    for (var i = 0; i < 6; i++) {
      var ph = Math.sin(hubT * 1.7 + i * 1.1);
      g2.fillRect(x - 31 + i * 12 + Math.sin(hubT + i) * 2, y - 6 + ph * 2, 5, 1);
    }
    g2.fillStyle = '#333a4c';
    g2.fillRect(x - 50, y + 7, 100, 6);
    g2.fillStyle = '#1a1d29';
    g2.fillRect(x - 46, y + 13, 92, 3);

    g2.fillStyle = '#22283a';
    g2.fillRect(x - 8, y - 34, 16, 24);
    g2.fillStyle = '#39415a';
    g2.fillRect(x - 6, y - 34, 5, 24);
    g2.fillStyle = '#0d1017';
    g2.fillRect(x - 19, y - 40, 38, 8);
    g2.fillStyle = '#3a4155';
    g2.fillRect(x - 17, y - 39, 34, 6);
    g2.fillStyle = '#4c5468';
    g2.fillRect(x - 15, y - 38, 30, 3);
    g2.fillStyle = 'rgba(124,235,58,0.6)';
    g2.fillRect(x - 13, y - 38, 26, 1);

    g2.fillStyle = '#1d4a12';
    g2.fillRect(x - 6, y - 56, 12, 17);
    g2.fillStyle = '#7ceb3a';
    g2.fillRect(x - 5, y - 55, 10, 15);
    g2.fillStyle = '#ceff82';
    g2.fillRect(x - 2, y - 53, 4, 10);
    g2.fillStyle = 'rgba(200,255,180,0.4)';
    g2.fillRect(x - 1, y - 59, 2, 4);

    for (var j = 0; j < 4; j++) {
      var dir = j < 2 ? -1 : 1;
      var spread = j % 2 ? 24 : 38;
      for (var t2 = 0; t2 < 6; t2++) {
        var k2 = ((hubT * 1.5 + t2 / 6 + j * 0.12) % 1);
        var wx2 = x + dir * spread * k2;
        var wy2 = y - 36 + 30 * k2 * k2 + (j % 2 ? 3 : 0);
        g2.fillStyle = 'rgba(180,255,214,' + (0.7 - 0.5 * k2).toFixed(2) + ')';
        g2.fillRect(Math.round(wx2), Math.round(wy2), 2, 3);
      }
    }
  }""")

# ---------------------------------------------------------------- cold forge (Lich)
replace_func('drawHubForge', """  function drawHubForge(x, y) {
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
  }""")

# ---------------------------------------------------------------- armory (Garrosh)
rep("""  function drawHubGate(x, y) {""",
    """  function drawHubArmory(x, y) {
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

  function drawHubGate(x, y) {""")

rep("""      case 'crystal': drawHubCrystal(x, y); break;""",
    """      case 'crystal': drawHubCrystal(x, y); break;
      case 'armory': drawHubArmory(x, y); break;
      case 'frost': drawHubForge(x, y); break;
      case 'trophy': drawHubTrophy(x, y); break;
      case 'vine': drawHubVine(x, y); break;
      case 'rug': drawHubRug(x, y); break;""")

rep("""  function hubDrawProp(d) {""",
    """  function drawHubRug(x, y) {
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

  function hubDrawProp(d) {""")

open(GAME, 'w').write(s)
print('scene polish applied,', len(s.splitlines()), 'lines')
