#!/usr/bin/env python3
"""Generates the ten champion boss sprites (plus Aman'Thul) into game.js.

Each boss is painted part by part on a 24x32 grid from a small parameter set
(palette + silhouette features), then an outline pass keeps the silhouette
readable at game scale. Bodies are humanoid, so proportions stay consistent with
Illidan and with the hubs vendors.
"""
import shutil

W, H = 24, 32
K = 'K'


def blank():
    return [['.'] * W for _ in range(H)]


def rect(g, x0, y0, x1, y1, ch):
    for y in range(max(0, y0), min(H - 1, y1) + 1):
        for x in range(max(0, x0), min(W - 1, x1) + 1):
            g[y][x] = ch


def put(g, pts, ch):
    for x, y in pts:
        if 0 <= x < W and 0 <= y < H:
            g[y][x] = ch


def shade(g, x0, y0, x1, y1, src, dst):
    for y in range(max(0, y0), min(H - 1, y1) + 1):
        for x in range(max(0, x0), min(W - 1, x1) + 1):
            if g[y][x] == src:
                g[y][x] = dst


def outline(g):
    out = [r[:] for r in g]
    for y in range(H):
        for x in range(W):
            if g[y][x] in ('.', K):
                continue
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = x + dx, y + dy
                if nx < 0 or ny < 0 or nx >= W or ny >= H or g[ny][nx] == '.':
                    out[y][x] = K
                    break
    return out


def body(g, skin='S', cloth='C', cloth2='c', metal='M', metal2='m',
         robe=False, skirt=False, wide=False):
    """Shared champion skeleton: head, shoulders, torso, arms, legs or robe."""
    rect(g, 8, 2, 15, 10, skin)
    rect(g, 8, 2, 15, 3, skin)
    rect(g, 7, 4, 7, 8, skin)
    rect(g, 16, 4, 16, 8, skin)
    # shoulders
    if wide:
        rect(g, 4, 11, 19, 15, metal)
    else:
        rect(g, 6, 11, 17, 14, metal)
    # torso
    rect(g, 8, 12, 15, 22, cloth)
    rect(g, 9, 13, 14, 14, metal)
    # arms
    rect(g, 5, 13, 7, 22, cloth2 if not robe else cloth)
    rect(g, 16, 13, 18, 22, cloth2 if not robe else cloth)
    rect(g, 5, 23, 7, 25, metal2)
    rect(g, 16, 23, 18, 25, metal2)
    if robe:
        rect(g, 7, 22, 16, 30, cloth)
        rect(g, 8, 23, 15, 29, cloth)
        rect(g, 9, 26, 9, 30, metal2)
        rect(g, 14, 26, 14, 30, metal2)
    elif skirt:
        rect(g, 7, 21, 16, 26, cloth)
        rect(g, 8, 27, 10, 30, cloth2)
        rect(g, 13, 27, 15, 30, cloth2)
    else:
        rect(g, 8, 23, 11, 29, cloth2)
        rect(g, 12, 23, 15, 29, cloth2)
        rect(g, 7, 30, 11, 30, metal2)
        rect(g, 12, 30, 16, 30, metal2)
    shade(g, 14, 2, 15, 10, skin, skin.lower() if skin.isupper() else skin)


def head_hood(g, hood='H', eye='E'):
    rect(g, 7, 1, 16, 9, 'H')
    rect(g, 8, 3, 15, 8, K)
    rect(g, 9, 5, 14, 7, 'S')
    put(g, [(10, 5), (11, 5), (12, 5), (13, 5)], eye)


def head_helm(g, metal='M', eye='E', spikes=True):
    rect(g, 8, 1, 15, 9, metal)
    rect(g, 9, 4, 14, 7, K)
    put(g, [(10, 5), (11, 5), (13, 5), (14, 5)], eye)
    if spikes:
        put(g, [(8, 0), (7, 1), (15, 0), (16, 1)], metal)


def head_crown(g, hair='H', skin='S', eye='E', crown='G'):
    rect(g, 7, 2, 16, 10, hair)
    rect(g, 8, 4, 15, 9, skin)
    put(g, [(10, 5), (11, 5), (13, 5), (14, 5)], eye)
    rect(g, 7, 1, 16, 2, crown)
    put(g, [(8, 0), (12, 0), (16, 0)], crown)


def head_beard(g, hair='H', skin='S', eye='E', beard='B'):
    rect(g, 8, 2, 15, 10, skin)
    rect(g, 7, 3, 7, 8, hair)
    rect(g, 16, 3, 16, 8, hair)
    put(g, [(10, 5), (11, 5), (13, 5), (14, 5)], eye)
    rect(g, 8, 8, 15, 12, beard)


def staff(g, x=3, top=None, shaft='m', blade='I'):
    rect(g, x, 8, x + 1, 29, shaft)
    if top:
        rect(g, x - 2, 4, x + 3, 8, top)
        put(g, [(x, 3), (x + 1, 3)], blade)


def sword(g, x=20, blade='B', hilt='G'):
    rect(g, x, 10, x + 1, 26, blade)
    rect(g, x - 2, 24, x + 3, 25, hilt)


def bow(g, x=2, wood='m'):
    rect(g, x, 10, x + 1, 24, wood)
    put(g, [(x - 1, 12), (x - 1, 22), (x + 2, 12), (x + 2, 22)], wood)


BOSSES = {}


def boss(key, palette, head, extra=None, **body_kw):
    g = blank()
    body(g, **body_kw)
    head(g)
    if extra:
        extra(g)
    return outline(g), palette


BOSSES['maiev'] = boss(
    'maiev',
    "{ K: '#0b0f18', S: '#c8b0d8', s: '#9c82ae', H: '#2a1a3e', E: '#8ff0ff', "
    "C: '#2f2340', c: '#1a1327', M: '#5d6b7a', m: '#2c333d', G: '#7ceb3a', W: '#c8b0d8' }",
    lambda g: head_hood(g, eye='E'),
    lambda g: (put(g, [(18, 12), (19, 12), (18, 16), (19, 16), (2, 12), (3, 12)], 'M')),
    cloth='C', cloth2='c', metal='M', metal2='m', skirt=True)

BOSSES['tyrande'] = boss(
    'tyrande',
    "{ K: '#101020', S: '#d8c0e8', s: '#a88cc0', H: '#b8e8ff', E: '#ffffff', "
    "C: '#3a4a6a', c: '#222c44', M: '#c9d8f0', m: '#7f8ca8', G: '#ffd76b', W: '#d8c0e8' }",
    lambda g: head_crown(g, hair='H', eye='E', crown='G'),
    lambda g: bow(g, 2, 'm'),
    cloth='C', cloth2='c', metal='M', metal2='m', robe=True)

BOSSES['malfurion'] = boss(
    'malfurion',
    "{ K: '#0d1408', S: '#c9a882', s: '#9c7c56', H: '#3f7a2a', E: '#ffe066', "
    "C: '#3d5c22', c: '#22340f', M: '#7a5a2a', m: '#3f2e12', B: '#4a8a32', G: '#7ceb3a' }",
    lambda g: head_beard(g, hair='H', beard='B', eye='E'),
    lambda g: staff(g, 3, top='B', blade='G'),
    cloth='C', cloth2='c', metal='M', metal2='m', robe=True)

BOSSES['jaina'] = boss(
    'jaina',
    "{ K: '#0b1220', S: '#f0d8c0', s: '#c0a084', H: '#e8e2c8', E: '#8fd7ff', "
    "C: '#28407a', c: '#152449', M: '#c0d8ff', m: '#6a86b8', G: '#8fd7ff' }",
    lambda g: head_crown(g, hair='H', eye='E', crown='M'),
    lambda g: staff(g, 3, top='G', blade='E'),
    cloth='C', cloth2='c', metal='M', metal2='m', robe=True)

BOSSES['thrall'] = boss(
    'thrall',
    "{ K: '#0d1210', S: '#6d8a3c', s: '#4d6526', H: '#1b1b18', E: '#ffd24a', "
    "C: '#2a3a52', c: '#16202e', M: '#5a6478', m: '#2c3340', G: '#c9a94a' }",
    lambda g: head_beard(g, hair='H', beard='H', eye='E'),
    lambda g: staff(g, 3, top='G', shaft='m', blade='E'),
    cloth='C', cloth2='c', metal='M', metal2='m', wide=True)

BOSSES['varian'] = boss(
    'varian',
    "{ K: '#0c0f16', S: '#d8a882', s: '#a87c58', H: '#4a3a2a', E: '#8fd7ff', "
    "C: '#24406a', c: '#132039', M: '#aab6c8', m: '#5a6478', B: '#c8d4e4', G: '#c9a94a' }",
    lambda g: head_crown(g, hair='H', eye='E', crown='M'),
    lambda g: (sword(g, 20, 'B', 'G'), sword(g, 2, 'B', 'G')),
    cloth='C', cloth2='c', metal='M', metal2='m', wide=True)

BOSSES['uther'] = boss(
    'uther',
    "{ K: '#12120e', S: '#e6c09a', s: '#b8906a', H: '#e8e8f0', E: '#ffe066', "
    "C: '#c9a94a', c: '#8a7020', M: '#e8eef8', m: '#8a94a4', B: '#f4f7ff', G: '#ffd76b' }",
    lambda g: head_beard(g, hair='H', beard='B', eye='E'),
    lambda g: (rect(g, 19, 12, 22, 24, 'M'), rect(g, 18, 10, 23, 14, 'G')),
    cloth='C', cloth2='c', metal='M', metal2='m', wide=True)

BOSSES['anduin'] = boss(
    'anduin',
    "{ K: '#0f1218', S: '#f0d0b0', s: '#c8a888', H: '#e0c870', E: '#8fd7ff', "
    "C: '#e8eef8', c: '#a8b4c8', M: '#ffd76b', m: '#a07c20', G: '#ffe89a' }",
    lambda g: head_crown(g, hair='H', eye='E', crown='M'),
    lambda g: staff(g, 3, top='G', blade='E'),
    cloth='C', cloth2='c', metal='M', metal2='m', robe=True)

BOSSES['khadgar'] = boss(
    'khadgar',
    "{ K: '#0e0f18', S: '#e8c8a8', s: '#c0a080', H: '#d8d8e8', E: '#b58bff', "
    "C: '#4a2f7a', c: '#2a1a4a', M: '#8f7ad8', m: '#4a3a8a', G: '#b58bff' }",
    lambda g: head_beard(g, hair='H', beard='H', eye='E'),
    lambda g: staff(g, 3, top='G', blade='E'),
    cloth='C', cloth2='c', metal='M', metal2='m', robe=True)

BOSSES['velen'] = boss(
    'velen',
    "{ K: '#0b1220', S: '#8fb0e8', s: '#5f80b8', H: '#e8ecfa', E: '#c8ffff', "
    "C: '#dfe6f6', c: '#9aa8c8', M: '#c8a24a', m: '#7a6224', G: '#8ff0ff' }",
    lambda g: (head_hood(g, hood='C', eye='E'), put(g, [(9, 0), (14, 0)], 'G')),
    lambda g: staff(g, 3, top='G', blade='E'),
    cloth='C', cloth2='c', metal='M', metal2='m', robe=True)

BOSSES['aman'] = boss(
    'aman',
    "{ K: '#0a0a14', S: '#cfe8ff', s: '#8fb0d0', H: '#e8f4ff', E: '#ffffff', "
    "C: '#2a3a6a', c: '#16203c', M: '#e8d47a', m: '#8a7430', G: '#ffd76b' }",
    lambda g: (head_crown(g, hair='H', eye='E', crown='M'),
               put(g, [(11, 0), (12, 0), (11, 1), (12, 1)], 'G')),
    lambda g: (rect(g, 1, 6, 22, 8, 'M'), put(g, [(0, 7), (23, 7)], 'G')),
    cloth='C', cloth2='c', metal='M', metal2='m', robe=True, wide=True)


def to_js(name, grid, pal):
    rows = ',\n'.join("        '%s'" % ''.join(r) for r in grid)
    return ("    %s: {\n      w: %d, h: %d,\n      pal: %s,\n      rows: [\n%s\n      ]\n    }"
            % (name, W, H, pal, rows))


blocks = ',\n'.join(to_js(k, *v) for k, v in BOSSES.items())
js = '  var BOSS_ART = {\n' + blocks + '\n  };\n'

s = open('/workspace/azeroth-survivors/game.js').read()
if '  var BOSS_ART = {' in s:
    start = s.index('  var BOSS_ART = {')
    end = s.index('  var bossCanvas', start) if '  var bossCanvas' in s else None
    raise SystemExit('BOSS_ART already present, edit generator instead')
anchor = '  var ENEMY_ART = {'
s = s.replace(anchor, js + '\n' + anchor, 1)
shutil.copyfile('/workspace/azeroth-survivors/game.js', '/tmp/game_backup.js')
open('/workspace/azeroth-survivors/game.js', 'w').write(s)
print('wrote %d boss sprites' % len(BOSSES))
