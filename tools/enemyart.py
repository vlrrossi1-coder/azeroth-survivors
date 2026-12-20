#!/usr/bin/env python3
"""Draws the twelve enemy archetypes (plus the legacy boss art) into game.js.

The sprites are 16x18 so a humanoid keeps a readable head, torso and weapon at
the 32x36 the game paints them, and every archetype gets its own palette,
weapon and silhouette: helm and shield for the footman, tusks and axe for the
orc, hood and bow for the sentinel, and so on.
"""
import re

W, H = 16, 18
K = 'K'


def blank(w=W, h=H):
    return [['.'] * w for _ in range(h)]


def rect(g, x0, y0, x1, y1, ch):
    for y in range(max(0, y0), min(len(g) - 1, y1) + 1):
        for x in range(max(0, x0), min(len(g[0]) - 1, x1) + 1):
            g[y][x] = ch


def put(g, pts, ch):
    for x, y in pts:
        if 0 <= y < len(g) and 0 <= x < len(g[0]):
            g[y][x] = ch


def outline(g, skip=None):
    out = [r[:] for r in g]
    h = len(g)
    w = len(g[0])
    for y in range(h):
        for x in range(w):
            if g[y][x] != '.':
                continue
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = x + dx, y + dy
                if 0 <= nx < w and 0 <= ny < h and g[ny][nx] != '.':
                    out[y][x] = skip or K
                    break
    return out


def shade_right(g, x0, x1, y0, y1, src, dst):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            if g[y][x] == src:
                g[y][x] = dst


def legs(g, cloth='c', boot='k', top=13):
    rect(g, 5, top, 7, 16, cloth)
    rect(g, 8, top, 10, 16, cloth)
    rect(g, 5, 17, 7, 17, boot)
    rect(g, 8, 17, 10, 17, boot)


def torso(g, cloth='C', belt='M', top=7, bot=12, wide=False):
    if wide:
        rect(g, 3, top, 12, bot, cloth)
    else:
        rect(g, 4, top, 11, bot, cloth)
    rect(g, 4, bot, 11, bot, belt)


def head(g, skin='S', y=2):
    rect(g, 6, y, 9, y + 4, skin)
    rect(g, 5, y + 1, 5, y + 3, skin)
    rect(g, 10, y + 1, 10, y + 3, skin)
    rect(g, 7, y + 5, 8, y + 5, skin)


def eyes(g, y=4, xs=(6, 9), ch='E'):
    put(g, [(x, y) for x in xs], ch)


def shield(g, x=2, face='M', rim='m', y=8):
    rect(g, x, y, x + 2, y + 4, rim)
    rect(g, x, y + 1, x + 2, y + 3, face)
    put(g, [(x + 1, y + 2)], rim)


def sword(g, x=13, blade='W', hilt='G', y=6):
    rect(g, x, y, x, y + 7, blade)
    put(g, [(x - 1, y + 7), (x + 1, y + 7)], hilt)


def axe(g, x=13, edge='m', haft='h', y=5):
    rect(g, x, y, x, y + 8, haft)
    rect(g, x - 2, y, x + 1, y + 3, edge)
    put(g, [(x - 2, y + 4), (x + 1, y + 4)], edge)


def bow(g, x=1, wood='h', y=6):
    rect(g, x + 1, y, x + 1, y + 8, wood)
    put(g, [(x, y + 1), (x, y + 7), (x + 2, y + 1), (x + 2, y + 7)], wood)


def rifle(g, x=11, wood='h', steel='m', y=9):
    rect(g, x, y, x + 4, y, steel)
    rect(g, x + 1, y + 1, x + 2, y + 2, wood)
    put(g, [(x + 5, y)], steel)


def staff(g, x=13, shaft='h', top='G', y=3):
    rect(g, x, y, x, y + 9, shaft)
    put(g, [(x - 1, y - 1), (x, y - 1), (x + 1, y - 1), (x - 1, y), (x + 1, y)], top)


def hammer(g, x=12, head_c='M', haft='h', y=4):
    rect(g, x, y, x, y + 9, haft)
    rect(g, x - 2, y, x + 2, y + 2, head_c)
    put(g, [(x - 2, y + 3), (x + 2, y + 3)], head_c)


def hood(g, hood_c='H', face='S', eyes_c='E', y=1):
    rect(g, 4, y, 11, y + 2, hood_c)
    rect(g, 5, y + 1, 10, y + 6, hood_c)
    rect(g, 6, y + 2, 9, y + 5, K)
    rect(g, 6, y + 3, 9, y + 5, face)
    put(g, [(6, y + 3), (9, y + 3)], eyes_c)
    put(g, [(5, y + 2), (10, y + 2)], hood_c)


def helm(g, steel='M', plume=None, y=1):
    rect(g, 6, y + 1, 9, y + 5, steel)
    rect(g, 7, y + 3, 8, y + 4, K)
    put(g, [(7, y + 3), (8, y + 3)], 'E')
    rect(g, 5, y, 10, y + 1, steel)
    rect(g, 5, y + 2, 5, y + 4, steel)
    rect(g, 10, y + 2, 10, y + 4, steel)
    if plume:
        rect(g, 7, y - 1, 8, y - 1, plume)
        put(g, [(7, y - 2), (8, y - 2)], plume)


def build(fn):
    g = fn()
    for row in g:
        assert len(row) == W, (len(row), ''.join(row))
    return outline(g)


# --------------------------------------------------------------------- footman
def footman():
    g = blank()
    legs(g)
    torso(g)
    rect(g, 4, 7, 11, 7, 'M')
    put(g, [(4, 8), (11, 8)], 'M')
    head(g)
    helm(g, 'M', 'P')
    rect(g, 3, 7, 4, 9, 'M')
    rect(g, 11, 7, 12, 9, 'M')
    shield(g, 1, 'M', 'm', 8)
    sword(g, 13, 'W', 'G', 7)
    shade_right(g, 9, 11, 7, 12, 'C', 'c')
    return g


# ----------------------------------------------------------------------- grunt
def grunt():
    g = blank()
    legs(g, 'c', 'k')
    torso(g, 'C', 'M', 6, 12, wide=True)
    head(g, 'S', 1)
    rect(g, 5, 0, 10, 1, 'H')
    put(g, [(6, 6), (9, 6)], 'T')
    eyes(g, 3, (6, 9), 'E')
    rect(g, 2, 6, 4, 10, 'S')
    rect(g, 11, 6, 13, 10, 'S')
    put(g, [(2, 5), (3, 5), (12, 5), (13, 5)], 'M')
    axe(g, 14, 'm', 'h', 4)
    rect(g, 5, 11, 10, 11, 'M')
    shade_right(g, 9, 12, 6, 12, 'S', 's')
    return g


# -------------------------------------------------------------------- sentinel
def sentinel():
    g = blank()
    legs(g, 'c', 'k')
    torso(g, 'C', 'M', 7, 12)
    head(g, 'S', 2)
    hood(g, 'H', 'S', 'E', 1)
    put(g, [(4, 2), (3, 3), (4, 3), (11, 2), (12, 3), (11, 3)], 'S')
    bow(g, 0, 'h', 6)
    put(g, [(11, 6), (12, 7), (12, 8)], 'c')
    rect(g, 4, 8, 11, 8, 'M')
    shade_right(g, 8, 11, 7, 12, 'C', 'c')
    return g


# -------------------------------------------------------------------- rifleman
def rifleman():
    g = blank()
    rect(g, 4, 13, 6, 16, 'c')
    rect(g, 9, 13, 11, 16, 'c')
    rect(g, 4, 17, 6, 17, 'k')
    rect(g, 9, 17, 11, 17, 'k')
    torso(g, 'C', 'M', 7, 12, wide=True)
    head(g, 'S', 3)
    rect(g, 5, 2, 10, 2, 'H')
    rect(g, 6, 5, 9, 7, 'B')
    eyes(g, 5, (6, 9), 'E')
    rect(g, 2, 7, 3, 10, 'C')
    rect(g, 12, 7, 13, 10, 'C')
    rifle(g, 10, 'h', 'm', 9)
    shade_right(g, 9, 12, 7, 12, 'C', 'c')
    return g


# ----------------------------------------------------------------------- druid
def druid():
    g = blank()
    rect(g, 4, 13, 11, 17, 'C')
    rect(g, 5, 8, 10, 6, 'C')
    rect(g, 4, 7, 11, 12, 'C')
    head(g, 'S', 2)
    rect(g, 5, 1, 10, 1, 'H')
    put(g, [(4, 1), (3, 0), (11, 1), (12, 0)], 'H')
    put(g, [(3, 0), (12, 0)], 'G')
    eyes(g, 4, (6, 9), 'E')
    rect(g, 5, 6, 10, 7, 'B')
    rect(g, 3, 8, 4, 11, 'C')
    rect(g, 11, 8, 12, 11, 'C')
    staff(g, 13, 'h', 'G', 3)
    rect(g, 5, 12, 10, 12, 'G')
    shade_right(g, 8, 11, 7, 12, 'C', 'c')
    return g


# --------------------------------------------------------------------- kirintor
def kirintor():
    g = blank()
    rect(g, 4, 13, 11, 17, 'C')
    rect(g, 4, 7, 11, 12, 'C')
    hood(g, 'H', 'S', 'E', 1)
    rect(g, 3, 8, 4, 11, 'C')
    rect(g, 11, 8, 12, 11, 'C')
    staff(g, 12, 'h', 'O', 3)
    put(g, [(1, 6), (2, 5), (3, 6), (2, 7), (2, 6)], 'O')
    rect(g, 5, 12, 10, 12, 'O')
    shade_right(g, 8, 11, 7, 12, 'C', 'c')
    return g


# ---------------------------------------------------------------------- priest
def priest():
    g = blank()
    rect(g, 4, 13, 11, 17, 'C')
    rect(g, 4, 7, 11, 12, 'C')
    head(g, 'S', 2)
    rect(g, 5, 1, 10, 1, 'H')
    rect(g, 5, 0, 10, 0, 'G')
    put(g, [(4, 0), (11, 0)], 'G')
    eyes(g, 4, (6, 9), 'E')
    rect(g, 3, 8, 4, 11, 'C')
    rect(g, 11, 8, 12, 11, 'C')
    staff(g, 13, 'h', 'G', 3)
    rect(g, 4, 12, 11, 12, 'M')
    put(g, [(7, 9), (8, 9), (7, 10), (8, 10)], 'G')
    shade_right(g, 8, 11, 7, 12, 'C', 'c')
    return g


# --------------------------------------------------------------------- paladin
def paladin():
    g = blank()
    legs(g, 'M', 'm')
    torso(g, 'M', 'G', 6, 12, wide=True)
    head(g, 'S', 2)
    helm(g, 'M', None, 1)
    rect(g, 2, 6, 4, 11, 'M')
    rect(g, 11, 6, 13, 11, 'M')
    put(g, [(2, 5), (13, 5)], 'G')
    shield(g, 1, 'W', 'G', 8)
    hammer(g, 12, 'M', 'h', 3)
    rect(g, 5, 9, 10, 10, 'G')
    shade_right(g, 9, 12, 6, 12, 'M', 'm')
    return g


# -------------------------------------------------------------------- huntress
def huntress():
    g = blank()
    legs(g, 'c', 'k')
    torso(g, 'C', 'M', 7, 12)
    head(g, 'S', 2)
    rect(g, 5, 0, 10, 1, 'H')
    rect(g, 4, 1, 4, 4, 'H')
    rect(g, 11, 1, 11, 4, 'H')
    eyes(g, 4, (6, 9), 'E')
    put(g, [(3, 2), (2, 3), (12, 2), (13, 3)], 'S')
    rect(g, 3, 8, 4, 11, 'C')
    rect(g, 11, 8, 12, 11, 'C')
    put(g, [(1, 5), (1, 6), (1, 7), (1, 8), (0, 6), (0, 7)], 'W')
    put(g, [(14, 5), (14, 6), (14, 7), (14, 8), (15, 6), (15, 7)], 'W')
    rect(g, 5, 12, 10, 12, 'M')
    shade_right(g, 8, 11, 7, 12, 'C', 'c')
    return g


# ---------------------------------------------------------------------- knight
def knight():
    g = blank()
    legs(g, 'M', 'm')
    torso(g, 'C', 'G', 6, 12, wide=True)
    head(g, 'S', 2)
    helm(g, 'M', 'P', 1)
    rect(g, 2, 6, 4, 10, 'M')
    rect(g, 11, 6, 13, 10, 'M')
    put(g, [(2, 5), (3, 5), (12, 5), (13, 5)], 'G')
    sword(g, 14, 'W', 'G', 5)
    rect(g, 6, 8, 9, 11, 'M')
    put(g, [(7, 9), (8, 9)], 'G')
    shade_right(g, 9, 12, 6, 12, 'M', 'm')
    return g


# ---------------------------------------------------------------------- treant
def treant():
    g = blank()
    rect(g, 4, 8, 11, 17, 'B')
    rect(g, 3, 9, 3, 16, 'b')
    rect(g, 12, 9, 12, 16, 'b')
    rect(g, 5, 2, 10, 7, 'B')
    rect(g, 6, 3, 9, 6, 'b')
    put(g, [(6, 3), (9, 3)], 'E')
    put(g, [(7, 5), (8, 5)], 'K')
    rect(g, 3, 2, 5, 4, 'L')
    rect(g, 10, 1, 13, 4, 'L')
    put(g, [(2, 3), (14, 2), (7, 0), (8, 0), (11, 0)], 'l')
    rect(g, 6, 9, 9, 12, 'b')
    put(g, [(5, 13), (10, 13), (6, 15), (9, 15)], 'b')
    rect(g, 1, 11, 2, 15, 'B')
    rect(g, 13, 10, 14, 14, 'B')
    put(g, [(0, 12), (15, 11)], 'L')
    return g


# ------------------------------------------------------------------- elemental
def elemental():
    g = blank()
    rect(g, 4, 6, 11, 14, 'C')
    rect(g, 3, 8, 12, 13, 'C')
    rect(g, 5, 3, 10, 8, 'C')
    rect(g, 5, 15, 10, 16, 'c')
    rect(g, 3, 14, 4, 15, 'c')
    rect(g, 11, 14, 12, 15, 'c')
    put(g, [(6, 5), (9, 5)], 'E')
    put(g, [(7, 4), (8, 4), (6, 6), (9, 6)], 'W')
    rect(g, 6, 9, 9, 11, 'W')
    put(g, [(5, 1), (10, 1), (6, 0), (9, 0), (7, 2), (8, 2)], 'W')
    put(g, [(4, 7), (11, 8), (5, 12), (10, 12)], 'w')
    shade_right(g, 9, 12, 8, 13, 'C', 'c')
    return g


SPRITES = {
    'footman': (footman, 1.0),
    'grunt': (grunt, 1.12),
    'sentinel': (sentinel, 1.0),
    'rifleman': (rifleman, 1.0),
    'druid': (druid, 1.0),
    'kirintor': (kirintor, 1.0),
    'priest': (priest, 1.0),
    'paladin': (paladin, 1.16),
    'huntress': (huntress, 1.0),
    'knight': (knight, 1.12),
    'treant': (treant, 1.5),
    'elemental': (elemental, 1.28),
}

PALETTES = {
    'footman': "{ K: '#0d1220', S: '#c8a888', C: '#2f4a72', c: '#1b2a44', M: '#8ea2bd', "
               "m: '#5d6b7a', W: '#dfe8f4', G: '#c9a94a', P: '#3f6ad0', E: '#8fd7ff', T: '#e8eef8' }",
    'grunt': "{ K: '#0f1408', S: '#6d8a3c', s: '#4d6526', H: '#1b1b18', C: '#5a3320', "
              "c: '#3a2013', M: '#7a6a4a', m: '#c8d0dc', W: '#dfe8f4', G: '#c9a94a', E: '#ffd24a', T: '#f0ecd8' }",
    'sentinel': "{ K: '#0a0d1a', S: '#b39ad0', C: '#3a4a72', c: '#232f4c', H: '#2a1f4a', "
                 "M: '#a8b6d0', m: '#5a6478', W: '#cfe0ff', G: '#ffd76b', E: '#c8ffff' }",
    'rifleman': "{ K: '#120e0a', S: '#d8a882', s: '#a87c58', H: '#6a4a2a', C: '#6a4a2a', "
                 "c: '#3d2a18', M: '#8a7038', m: '#5a6478', W: '#dfe8f4', G: '#c9a94a', "
                 "E: '#ffd24a', B: '#e8e0c8', h: '#7a5a30' }",
    'druid': "{ K: '#0b1408', S: '#c9a882', C: '#3d5c22', c: '#22340f', H: '#2f6a20', "
              "M: '#7a5a2a', m: '#3f2e12', B: '#5aa83a', G: '#7ceb3a', E: '#ffe066', h: '#5a4a22' }",
    'kirintor': "{ K: '#0c0d18', S: '#e0c0a0', C: '#4a2f7a', c: '#2a1a4a', H: '#33204f', "
                 "M: '#8f7ad8', m: '#4a3a8a', O: '#b58bff', G: '#b58bff', E: '#d8b8ff', h: '#5a4a22' }",
    'priest': "{ K: '#12100c', S: '#f0d0b0', C: '#dbe4f2', c: '#94a2ba', H: '#d8cba4', "
               "M: '#ffd76b', m: '#a07c20', G: '#ffe89a', E: '#8fd7ff', h: '#8a7a4a' }",
    'paladin': "{ K: '#11100c', S: '#e6c09a', C: '#243a5e', c: '#152741', M: '#d5dce8', "
                "m: '#8a94a4', W: '#ffffff', G: '#ffd76b', E: '#ffe066', P: '#c9a94a', h: '#7a5a30' }",
    'huntress': "{ K: '#0a0c16', S: '#b39ad0', C: '#3c2a5a', c: '#241a38', H: '#2e2350', "
                 "M: '#a8b6d0', m: '#5a6478', W: '#d8f0ff', G: '#ffd76b', E: '#bffcff' }",
    'knight': "{ K: '#0c1018', S: '#d8b090', C: '#1d3557', c: '#0f1e33', M: '#93a2b6', "
               "m: '#566072', W: '#dfe8f4', G: '#c9a94a', P: '#c03a4a', E: '#8fd7ff' }",
    'treant': "{ K: '#0c1206', B: '#5a4030', b: '#3a2a1e', L: '#4a8a32', l: '#7ceb3a', "
               "E: '#ffe066' }",
    'elemental': "{ K: '#0a1420', C: '#3a7ab8', c: '#24507a', W: '#a8e8ff', w: '#6ec8ff', "
                  "E: '#ffffff' }",
}

BLOCKS = []
for name, (fn, scale) in SPRITES.items():
    grid = build(fn)
    rows = ',\n'.join("      '%s'" % ''.join(r) for r in grid)
    scale_txt = (', scale: %.2f' % scale).rstrip('0').rstrip('.')
    BLOCKS.append("    %s: {\n      w: %d, h: %d%s,\n      pal: %s,\n      rows: [\n%s\n      ]\n    }"
                  % (name, W, H, scale_txt, PALETTES[name], rows))

path = '/workspace/azeroth-survivors/game.js'
s = open(path).read()
start = s.index('  var ENEMY_ART = {')
end = s.index('  var ICON_ART = {')
old = s[start:end]
boss_block = re.search(r"    boss: \{.*?\n    \}\n", old, re.S)
js = '  var ENEMY_ART = {\n' + ',\n'.join(BLOCKS)
if boss_block:
    js += ',\n' + boss_block.group(0).rstrip('\n')
js += '\n  };\n\n'
s = s[:start] + js + s[end:]
open(path, 'w').write(s)
print('wrote %d enemy sprites' % len(SPRITES))
