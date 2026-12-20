#!/usr/bin/env python3
"""Second pass on the champion sprites.

Each champion is painted with its own routine instead of a shared body, so the
silhouettes read differently at 48x64 on screen: hood and warglaives for Maiev,
antlers for Malfurion, hammer and white beard for Uther, orc shoulders for Thrall,
cosmic crown and floating shards for Aman'Thul.
"""
import re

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


def outline(g):
    out = [r[:] for r in g]
    for y in range(H):
        for x in range(W):
            if g[y][x] != '.':
                continue
            touch = False
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = x + dx, y + dy
                if 0 <= nx < W and 0 <= ny < H and g[ny][nx] not in ('.',):
                    touch = True
                    break
            if touch:
                out[y][x] = K
    return out


def legs(g, cloth='c', boot='m', top=23, split=True):
    if split:
        rect(g, 8, top, 11, 29, cloth)
        rect(g, 12, top, 15, 29, cloth)
        rect(g, 7, 30, 11, 31, boot)
        rect(g, 12, 30, 16, 31, boot)
    else:
        rect(g, 7, top, 16, 31, cloth)


def robe(g, body='C', trim='m', top=21):
    rect(g, 7, top, 16, 31, body)
    rect(g, 6, top + 1, 6, 30, body)
    rect(g, 17, top + 1, 17, 30, body)
    put(g, [(7, 31), (8, 30), (16, 31), (15, 30)], trim)


def torso(g, cloth='C', belt='m', top=12, bot=22, wide=False):
    if wide:
        rect(g, 6, top, 17, bot, cloth)
    else:
        rect(g, 8, top, 15, bot, cloth)
    rect(g, 8, bot - 1, 15, bot, belt)


def arms(g, sleeve='c', hand='s', top=13, bot=24, out=4):
    rect(g, out, top, out + 1, bot, sleeve)
    rect(g, W - 1 - out - 1, top, W - 1 - out, bot, sleeve)
    rect(g, out, bot + 1, out + 1, bot + 2, hand)
    rect(g, W - 1 - out - 1, bot + 1, W - 1 - out, bot + 2, hand)


def glowing_eyes(g, y=6, xs=(10, 11, 13, 14), ch='E'):
    put(g, [(x, y) for x in xs], ch)


def head(g, skin='S', hair=None, hair_top=0, jaw=None):
    rect(g, 9, 3, 14, 10, skin)
    rect(g, 8, 4, 8, 9, skin)
    rect(g, 15, 4, 15, 9, skin)
    rect(g, 13, 4, 14, 10, 's')
    put(g, [(11, 11), (12, 11)], skin)
    if hair:
        rect(g, 8, 1, 15, 2, hair)
    if jaw:
        rect(g, 9, 9, 14, 10, jaw)


# ----------------------------------------------------------------------------- maiev
def maiev():
    g = blank()
    robe(g, 'C', 'm', 22)
    torso(g, 'C', 'm', 13, 22)
    arms(g, 'c', 's', 13, 23, 4)
    head(g, 'S', hair='H', hair_top=1)
    rect(g, 6, 1, 17, 11, 'H')
    rect(g, 8, 4, 15, 10, K)
    rect(g, 9, 5, 14, 9, 'S')
    glowing_eyes(g, 6, (10, 11, 13, 14), 'E')
    put(g, [(9, 9), (10, 9), (13, 9), (14, 9)], 'H')
    rect(g, 5, 11, 8, 14, 'M')
    rect(g, 15, 11, 18, 14, 'M')
    put(g, [(4, 11), (3, 10), (19, 11), (20, 10)], 'M')
    put(g, [(2, 8), (1, 7), (21, 8), (22, 7)], 'M')
    put(g, [(0, 6), (1, 6), (0, 5), (23, 6), (22, 6), (23, 5)], 'W')
    put(g, [(3, 15), (20, 15), (3, 16), (20, 16), (3, 17), (20, 17)], 'W')
    rect(g, 4, 20, 5, 27, 'W')
    rect(g, 18, 20, 19, 27, 'W')
    put(g, [(7, 26), (8, 26), (15, 26), (16, 26)], 'G')
    return g, "{ K: '#0a0d14', S: '#cbb3dc', H: '#241536', E: '#7fe8ff', " \
              "C: '#2e2244', c: '#1b142a', M: '#5d6b7a', m: '#2c333d', " \
              "W: '#b9c6d8', G: '#7ceb3a' }"


# --------------------------------------------------------------------------- tyrande
def tyrande():
    g = blank()
    robe(g, 'C', 'M', 21)
    torso(g, 'C', 'M', 13, 21)
    arms(g, 'C', 'S', 13, 22, 4)
    head(g, 'S', hair='H', hair_top=1)
    rect(g, 6, 2, 7, 16, 'H')
    rect(g, 16, 2, 17, 16, 'H')
    rect(g, 7, 0, 16, 2, 'H')
    glowing_eyes(g, 6, (10, 11, 13, 14), 'E')
    rect(g, 7, 1, 16, 1, 'M')
    put(g, [(9, 0), (10, 0), (13, 0), (14, 0)], 'G')
    put(g, [(11, -1) if False else (11, 0), (12, 0)], 'G')
    rect(g, 4, 12, 6, 13, 'M')
    rect(g, 17, 12, 19, 13, 'M')
    rect(g, 1, 9, 2, 26, 'm')
    put(g, [(0, 11), (0, 12), (3, 11), (3, 12), (0, 24), (3, 24)], 'm')
    put(g, [(1, 8), (2, 8)], 'G')
    put(g, [(9, 13), (14, 13), (10, 14), (13, 14)], 'M')
    put(g, [(11, 20), (12, 20), (11, 21), (12, 21)], 'G')
    return g, "{ K: '#0d1224', S: '#e6d4f4', H: '#bfe8ff', E: '#ffffff', " \
              "C: '#33456e', c: '#1d2740', M: '#cbdcf6', m: '#6b7a96', G: '#ffd76b' }"


# ------------------------------------------------------------------------- malfurion


def malfurion():
    g = blank()
    robe(g, 'C', 'B', 21)
    torso(g, 'C', 'B', 13, 21)
    arms(g, 'C', 'S', 13, 22, 4)
    head(g, 'S', hair='H', hair_top=1, jaw='B')
    rect(g, 7, 1, 16, 3, 'H')
    glowing_eyes(g, 6, (10, 11, 13, 14), 'E')
    rect(g, 8, 9, 15, 12, 'B')
    put(g, [(9, 4), (14, 4), (8, 3), (15, 3)], 'H')
    rect(g, 3, 1, 4, 6, 'H')
    rect(g, 1, 0, 2, 3, 'H')
    rect(g, 19, 1, 20, 6, 'H')
    rect(g, 21, 0, 22, 3, 'H')
    put(g, [(0, 0), (23, 0), (5, 0), (18, 0)], 'G')
    rect(g, 20, 8, 21, 30, 'm')
    put(g, [(18, 5), (19, 4), (20, 3), (21, 4), (22, 5), (23, 6), (19, 6), (21, 6)], 'B')
    put(g, [(20, 2), (21, 2)], 'G')
    put(g, [(9, 15), (10, 15), (13, 15), (14, 15)], 'G')
    return g, "{ K: '#0b1408', S: '#c9a882', H: '#2f6a20', E: '#ffe066', " \
              "C: '#3d5c22', c: '#22340f', B: '#5aa83a', M: '#7a5a2a', m: '#3f2e12', " \
              "G: '#7ceb3a' }"


# ----------------------------------------------------------------------------- jaina
def jaina():
    g = blank()
    robe(g, 'C', 'M', 21)
    torso(g, 'C', 'M', 13, 21)
    arms(g, 'C', 'S', 13, 22, 4)
    head(g, 'S', hair='H', hair_top=1)
    rect(g, 6, 2, 7, 14, 'H')
    rect(g, 16, 2, 17, 14, 'H')
    rect(g, 6, 0, 17, 2, 'H')
    glowing_eyes(g, 6, (10, 11, 13, 14), 'E')
    put(g, [(11, 0), (12, 0)], 'M')
    rect(g, 2, 9, 3, 30, 'm')
    rect(g, 0, 4, 5, 8, 'M')
    put(g, [(2, 3), (3, 3)], 'E')
    put(g, [(1, 9), (0, 9), (4, 9), (5, 9)], 'H')
    put(g, [(9, 14), (14, 14), (11, 15), (12, 15)], 'M')
    put(g, [(8, 24), (15, 24), (9, 25), (14, 25)], 'M')
    return g, "{ K: '#0a1020', S: '#f2dcc4', H: '#f0e8cc', E: '#8fd7ff', " \
              "C: '#27407a', c: '#16244a', M: '#d6e6ff', m: '#6a86b8', G: '#8fd7ff' }"


# ----------------------------------------------------------------------------- thrall
def thrall():
    g = blank()
    legs(g, 'c', 'm', 23)
    torso(g, 'C', 'M', 12, 22, wide=True)
    arms(g, 'S', 'S', 13, 24, 3)
    head(g, 'S', hair='H', hair_top=1, jaw='H')
    rect(g, 7, 1, 16, 2, 'H')
    glowing_eyes(g, 6, (10, 11, 13, 14), 'E')
    rect(g, 8, 9, 15, 11, 'H')
    put(g, [(6, 3), (5, 4), (17, 3), (18, 4)], 'S')
    rect(g, 3, 11, 6, 14, 'M')
    rect(g, 17, 11, 20, 14, 'M')
    put(g, [(2, 10), (1, 9), (21, 10), (22, 9)], 'G')
    put(g, [(4, 8), (5, 8), (18, 8), (19, 8)], 'G')
    rect(g, 19, 6, 20, 30, 'm')
    rect(g, 17, 3, 22, 7, 'M')
    put(g, [(18, 2), (19, 2), (20, 2), (21, 2), (17, 6), (22, 6)], 'G')
    put(g, [(9, 16), (10, 16), (13, 16), (14, 16), (9, 17), (14, 17)], 'G')
    return g, "{ K: '#0b1009', S: '#6d8a3c', s: '#4d6526', H: '#1b1b18', E: '#ffd24a', " \
              "C: '#2a3a52', c: '#16202e', M: '#5a6478', m: '#3a2a18', G: '#c9a94a' }"


# ----------------------------------------------------------------------------- varian
def varian():
    g = blank()
    legs(g, 'M', 'm', 23)
    torso(g, 'C', 'G', 12, 22, wide=True)
    arms(g, 'M', 'M', 13, 24, 3)
    head(g, 'S', hair='H', hair_top=1)
    rect(g, 7, 1, 16, 3, 'M')
    rect(g, 6, 2, 6, 8, 'M')
    rect(g, 17, 2, 17, 8, 'M')
    glowing_eyes(g, 6, (10, 11, 13, 14), 'E')
    rect(g, 8, 8, 15, 10, 'H')
    rect(g, 3, 10, 6, 14, 'M')
    rect(g, 17, 10, 20, 14, 'M')
    put(g, [(2, 9), (1, 8), (21, 9), (22, 8)], 'M')
    put(g, [(4, 16), (5, 16), (18, 16), (19, 16), (4, 17), (19, 17)], 'M')
    rect(g, 0, 12, 1, 28, 'W')
    rect(g, 22, 12, 23, 28, 'W')
    put(g, [(0, 11), (1, 11), (1, 29), (0, 29), (22, 11), (23, 11), (23, 29), (22, 29)], 'G')
    put(g, [(2, 28), (3, 28), (20, 28), (21, 28)], 'G')
    put(g, [(10, 15), (13, 15), (11, 20), (12, 20)], 'G')
    return g, "{ K: '#0a0e16', S: '#d8a882', H: '#4a3a2a', E: '#8fd7ff', " \
              "C: '#22406a', c: '#132039', M: '#aab6c8', m: '#566072', " \
              "W: '#c8d4e4', G: '#c9a94a' }"


# ------------------------------------------------------------------------------ uther
def uther():
    g = blank()
    legs(g, 'M', 'm', 23)
    torso(g, 'M', 'G', 12, 22, wide=True)
    arms(g, 'M', 's', 13, 24, 3)
    head(g, 'S', hair='H', hair_top=1, jaw='H')
    rect(g, 7, 1, 16, 2, 'M')
    put(g, [(7, 1), (8, 0), (9, 0), (10, 1), (13, 1), (14, 0), (15, 0), (16, 1)], 'G')
    glowing_eyes(g, 6, (10, 11, 13, 14), 'E')
    rect(g, 8, 9, 15, 13, 'H')
    put(g, [(9, 9), (14, 9), (11, 10), (12, 10)], 'B')
    rect(g, 3, 11, 6, 15, 'M')
    rect(g, 17, 11, 20, 15, 'M')
    put(g, [(6, 12), (7, 12), (16, 12), (17, 12)], 'G')
    rect(g, 18, 4, 19, 28, 'm')
    rect(g, 14, 1, 23, 5, 'M')
    put(g, [(15, 0), (16, 0), (21, 0), (22, 0), (14, 4), (23, 4)], 'G')
    put(g, [(10, 16), (11, 16), (12, 16), (13, 16), (11, 17), (12, 17)], 'G')
    put(g, [(9, 26), (14, 26)], 'B')
    return g, "{ K: '#100f0c', S: '#e6c09a', H: '#eef2ff', E: '#ffe066', " \
              "C: '#c9a94a', c: '#8a7020', M: '#e8eef8', m: '#8a94a4', " \
              "B: '#f6f9ff', G: '#ffd76b' }"


# ----------------------------------------------------------------------------- anduin
def anduin():
    g = blank()
    robe(g, 'C', 'M', 21)
    torso(g, 'C', 'M', 13, 21)
    arms(g, 'C', 'S', 13, 22, 4)
    head(g, 'S', hair='H', hair_top=1)
    rect(g, 6, 2, 7, 12, 'H')
    rect(g, 16, 2, 17, 12, 'H')
    rect(g, 7, 0, 16, 2, 'H')
    glowing_eyes(g, 6, (10, 11, 13, 14), 'E')
    put(g, [(9, 0), (10, 0), (13, 0), (14, 0)], 'M')
    rect(g, 2, 8, 3, 30, 'M')
    rect(g, 0, 3, 5, 7, 'G')
    put(g, [(2, 2), (3, 2)], 'B')
    put(g, [(9, 13), (14, 13), (10, 14), (13, 14)], 'M')
    put(g, [(11, 24), (12, 24), (11, 25), (12, 25)], 'G')
    return g, "{ K: '#0d1118', S: '#f2d4b4', H: '#e2ca74', E: '#8fd7ff', " \
              "C: '#e8eef8', c: '#a8b4c8', M: '#ffd76b', m: '#a07c20', " \
              "B: '#fff8dd', G: '#ffe89a' }"


# ---------------------------------------------------------------------------- khadgar
def khadgar():
    g = blank()
    robe(g, 'C', 'G', 20)
    torso(g, 'C', 'G', 12, 20)
    arms(g, 'c', 'S', 13, 22, 4)
    head(g, 'S', hair='H', hair_top=1, jaw='H')
    rect(g, 7, 1, 16, 3, 'H')
    glowing_eyes(g, 6, (10, 11, 13, 14), 'E')
    rect(g, 8, 9, 15, 12, 'H')
    rect(g, 6, 12, 7, 15, 'M')
    rect(g, 16, 12, 17, 15, 'M')
    rect(g, 1, 8, 2, 30, 'm')
    put(g, [(1, 4), (2, 3), (3, 3), (4, 4), (4, 6), (3, 7), (1, 6)], 'G')
    put(g, [(2, 5), (3, 5)], 'E')
    put(g, [(20, 4), (21, 4), (22, 5), (22, 6), (21, 7), (20, 7), (19, 6), (19, 5)], 'G')
    put(g, [(20, 5), (21, 5)], 'B')
    put(g, [(9, 15), (10, 15), (13, 15), (14, 15), (11, 16), (12, 16)], 'G')
    return g, "{ K: '#0c0d16', S: '#e8c8a8', H: '#dcdcf0', E: '#c8a2ff', " \
              "C: '#4a2f7a', c: '#2a1a4a', M: '#8f7ad8', m: '#4a3a8a', " \
              "B: '#ffffff', G: '#b58bff' }"


# ------------------------------------------------------------------------------ velen
def velen():
    g = blank()
    robe(g, 'C', 'G', 20)
    torso(g, 'C', 'G', 12, 20)
    arms(g, 'C', 'S', 13, 22, 4)
    head(g, 'S', hair='H', hair_top=1, jaw='H')
    rect(g, 7, 0, 16, 2, 'H')
    glowing_eyes(g, 6, (10, 11, 13, 14), 'E')
    rect(g, 8, 9, 15, 12, 'H')
    put(g, [(6, 1), (6, 2), (5, 3), (17, 1), (17, 2), (18, 3)], 'H')
    put(g, [(10, 0), (13, 0)], 'G')
    rect(g, 1, 7, 2, 30, 'm')
    put(g, [(0, 3), (1, 2), (2, 2), (3, 3), (3, 5), (2, 6), (0, 5)], 'G')
    put(g, [(1, 4), (2, 4)], 'E')
    put(g, [(4, 10), (19, 10), (4, 18), (19, 18)], 'E')
    put(g, [(9, 14), (14, 14), (10, 15), (13, 15), (11, 16), (12, 16)], 'G')
    put(g, [(8, 24), (15, 24), (9, 25), (14, 25)], 'G')
    return g, "{ K: '#0a1018', S: '#9fc0ee', H: '#eef4ff', E: '#d4ffff', " \
              "C: '#dfe6f6', c: '#9aa8c8', M: '#c8a24a', m: '#6a5a2a', G: '#8ff0ff' }"


# ------------------------------------------------------------------------------- aman
def aman():
    g = blank()
    robe(g, 'C', 'M', 20)
    torso(g, 'C', 'M', 11, 20, wide=True)
    arms(g, 'C', 'S', 12, 23, 3)
    head(g, 'S', hair='H', hair_top=1)
    rect(g, 6, 0, 17, 2, 'M')
    put(g, [(7, -1) if False else (7, 0), (11, 0), (12, 0), (16, 0)], 'G')
    glowing_eyes(g, 6, (10, 11, 13, 14), 'E')
    rect(g, 4, 1, 5, 4, 'M')
    rect(g, 18, 1, 19, 4, 'M')
    rect(g, 3, 11, 5, 13, 'M')
    rect(g, 18, 11, 20, 13, 'M')
    put(g, [(2, 10), (21, 10), (1, 9), (22, 9)], 'G')
    rect(g, 0, 5, 1, 14, 'm')
    rect(g, 22, 5, 23, 14, 'm')
    put(g, [(0, 3), (1, 3), (22, 3), (23, 3)], 'G')
    put(g, [(11, 14), (12, 14), (11, 15), (12, 15)], 'G')
    put(g, [(9, 23), (14, 23), (10, 24), (13, 24)], 'G')
    return g, "{ K: '#08080f', S: '#dfffff', H: '#f2f8ff', E: '#ffffff', " \
              "C: '#2a3a6a', c: '#16203c', M: '#e8d47a', m: '#8a7430', G: '#ffe066' }"


SPRITES = {
    'maiev': maiev, 'tyrande': tyrande, 'malfurion': malfurion, 'jaina': jaina,
    'thrall': thrall, 'varian': varian, 'uther': uther, 'anduin': anduin,
    'khadgar': khadgar, 'velen': velen, 'aman': aman,
}

BLOCKS = []
for name, fn in SPRITES.items():
    grid, pal = fn()
    grid = outline(grid)
    rows = ',\n'.join("        '%s'" % ''.join(r) for r in grid)
    BLOCKS.append("    %s: {\n      w: %d, h: %d,\n      pal: %s,\n      rows: [\n%s\n      ]\n    }"
                  % (name, W, H, pal, rows))

js = '  var BOSS_ART = {\n' + ',\n'.join(BLOCKS) + '\n  };\n'

path = '/workspace/azeroth-survivors/game.js'
s = open(path).read()
start = s.index('  var BOSS_ART = {')
end = s.index('  var ENEMY_ART = {')
s = s[:start] + js + '\n' + s[end:]
open(path, 'w').write(s)
print('wrote %d champion sprites' % len(SPRITES))
