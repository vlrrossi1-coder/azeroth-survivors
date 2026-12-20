#!/usr/bin/env python3
"""The twelve enemy archetypes, hand drawn on an 18x22 grid, two frames each.

One shared humanoid skeleton keeps the roster coherent:

    y2        helmet crest / hair
    y3..y7    head      x7..x10
    y9..y14   torso     x6..x11   (shoulders reach x5..x12)
    y9..y13   arms      x4..x5 / x12..x13
    y15..y19  legs      x6..x7 / x10..x11
    y20       boots
    x0..x3    shield or off-hand
    x14..x17  weapon

Every class replaces parts of that skeleton: the dwarf is short and bearded,
the orc is broad and bare-armed, the casters wear robes instead of legs, the
knight carries a lance and the treant ignores the skeleton entirely. The
second frame swaps the stride so a walking enemy animates.
"""
W, H = 18, 22
K = 'K'


def grid():
    return [['.'] * W for _ in range(H)]


def span(g, y, x0, x1, ch):
    for x in range(x0, x1 + 1):
        if 0 <= x < W and 0 <= y < H:
            g[y][x] = ch


def dot(g, y, xs, ch):
    for x in xs:
        if 0 <= x < W and 0 <= y < H:
            g[y][x] = ch


def outline(g):
    out = [r[:] for r in g]
    for y in range(H):
        for x in range(W):
            if g[y][x] != '.':
                continue
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = x + dx, y + dy
                if 0 <= nx < W and 0 <= ny < H and g[ny][nx] != '.':
                    out[y][x] = K
                    break
    return out


def legs(g, frame, cloth='c', boot='K', top=15, lx=6, rx=10, w=2):
    off = 0 if frame == 0 else 1
    for y in range(top, H - 2):
        span(g, y, lx - off, lx - off + w - 1, cloth)
        span(g, y, rx + off, rx + off + w - 1, cloth)
    span(g, H - 2, lx - off - 1, lx - off + w - 1, boot)
    span(g, H - 2, rx + off, rx + off + w, boot)


def torso(g, cloth='C', belt='M', top=9, bot=14, x0=6, x1=11):
    for y in range(top, bot):
        span(g, y, x0, x1, cloth)
    span(g, bot, x0, x1, belt)


def arms(g, cloth='C', hand='S', top=9):
    for y in range(top, top + 4):
        span(g, y, 4, 5, cloth)
        span(g, y, 12, 13, cloth)
    if hand:
        span(g, top + 4, 4, 5, hand)
        span(g, top + 4, 12, 13, hand)


def head(g, top=3, x0=7, x1=10, skin='S', eye='E', hair=None):
    for y in range(top, top + 5):
        span(g, y, x0, x1, skin)
    if hair:
        span(g, top, x0, x1, hair)
    dot(g, top + 2, [x0, x1], eye)


def robe(g, frame, cloth='C', hem=None, belt=None, top=9, bot=18):
    hem = hem or cloth
    s = 1 if frame else 0
    for y in range(top, bot + 1):
        if y < top + 3:
            f = 0
        elif y < bot - 2:
            f = 1
        else:
            f = 2
        sh = s if y > top + 4 else 0
        span(g, y, 6 - f + sh, 11 + f + sh, cloth)
    if belt:
        span(g, top + 4, 6, 11, belt)
    span(g, bot, 4 + s, 13 + s, hem)
    span(g, H - 2, 4 + s, 6 + s, 'K')
    span(g, H - 2, 9 - s, 11 - s, 'K')


PALETTES = {
    'footman': "{ K: '#0d1220', S: '#c8a888', s: '#a8876a', C: '#33527e', c: '#1b2a44', "
               "M: '#93a6c0', m: '#5d6b7a', W: '#eef4ff', G: '#c9a94a', P: '#3f6ad0', "
               "E: '#8fd7ff', h: '#2a2018', T: '#e6c9a0' }",
    'grunt': "{ K: '#0f1408', S: '#6d8a3c', s: '#4d6526', H: '#1b1b18', C: '#6b3d24', "
              "c: '#3a2013', M: '#7a6a4a', m: '#c8d0dc', W: '#eef4ff', G: '#c9a94a', "
              "E: '#ffd24a', T: '#f0ecd8', h: '#4a3418', P: '#7a2a1a' }",
    'sentinel': "{ K: '#0a0d1a', S: '#b39ad0', s: '#8d76ab', C: '#33456e', c: '#1d2740', "
                 "H: '#2a1f4a', M: '#a8b6d0', m: '#5a6478', W: '#cfe0ff', G: '#ffd76b', "
                 "E: '#c8ffff', h: '#6b4a26', T: '#d8c8e8' }",
    'rifleman': "{ K: '#120e0a', S: '#d8a882', s: '#a87c58', H: '#7a5530', C: '#8a5f30', "
                 "c: '#4a3018', M: '#a07a3c', m: '#6a7078', W: '#eef4ff', G: '#c9a94a', "
                 "E: '#ffd24a', B: '#e8dcc0', h: '#5a3c1c', T: '#c8b088' }",
    'druid': "{ K: '#0b1408', S: '#c9a882', s: '#9c7c56', C: '#3d5c22', c: '#22340f', "
              "H: '#2f6a20', M: '#7a5a2a', m: '#3f2e12', B: '#5aa83a', G: '#7ceb3a', "
              "E: '#ffe066', h: '#6a4c22', T: '#8ab84a' }",
    'kirintor': "{ K: '#0c0d18', S: '#e0c0a0', s: '#b89e80', C: '#4a2f7a', c: '#2a1a4a', "
                 "H: '#33204f', M: '#8f7ad8', m: '#4a3a8a', O: '#b58bff', G: '#b58bff', "
                 "E: '#d8b8ff', h: '#5a4a22', W: '#e8dcff' }",
    'priest': "{ K: '#12100c', S: '#f0d0b0', s: '#c8ac90', C: '#f0eee2', c: '#b8b6a8', "
               "H: '#d8cba4', M: '#ffd76b', m: '#a07c20', G: '#ffe89a', E: '#8fd7ff', "
               "h: '#8a7a4a', W: '#ffffff' }",
    'paladin': "{ K: '#11100c', S: '#e6c09a', s: '#bc9a76', C: '#2b4568', c: '#152741', "
                "M: '#dfe6f0', m: '#8a94a4', W: '#ffffff', G: '#ffd76b', E: '#ffe066', "
                "P: '#c9a94a', h: '#7a5a30', T: '#c8d0dc' }",
    'huntress': "{ K: '#0a0c16', S: '#b39ad0', s: '#8d76ab', C: '#3c2a5a', c: '#241a38', "
                 "H: '#2e2350', M: '#a8b6d0', m: '#5a6478', W: '#d8f0ff', G: '#ffd76b', "
                 "E: '#bffcff', h: '#5a3c1c', T: '#cbb8e0' }",
    'knight': "{ K: '#0c1018', S: '#d8b090', s: '#b08c70', C: '#22406a', c: '#0f1e33', "
               "M: '#a8b6c8', m: '#5a6472', W: '#eef4ff', G: '#c9a94a', P: '#c8384a', "
               "E: '#8fd7ff', h: '#5a3c1c', T: '#c8d4e0' }",
    'treant': "{ K: '#0c1206', B: '#5a4030', b: '#3a2a1e', L: '#4a8a32', l: '#7ceb3a', "
               "E: '#ffe066', m: '#2c3020', G: '#c9a94a', W: '#e8f0d0' }",
    'elemental': "{ K: '#0a1420', C: '#3a7ab8', c: '#24507a', W: '#a8e8ff', w: '#6ec8ff', "
                  "E: '#ffffff', m: '#1a3a5c', G: '#bff0ff' }",
}


def footman(frame):
    g = grid()
    legs(g, frame, 'c', 'K')
    arms(g, 'C', None)
    torso(g, 'C', 'M')
    head(g, 3, 7, 10, 'S', 'E')
    span(g, 2, 6, 11, 'M')
    for y in (3, 4, 5, 6, 7):
        dot(g, y, [6, 11], 'M')
    span(g, 5, 8, 9, 'M')
    span(g, 9, 5, 12, 'M')
    span(g, 10, 7, 10, 'M')
    dot(g, 11, [8, 9], 'G')
    for y in range(8, 16):
        span(g, y, 0, 3, 'M')
    for y in range(9, 15):
        span(g, y, 1, 2, 'c')
    span(g, 11, 1, 2, 'G')
    dot(g, 10, [1, 2], 'G')
    dot(g, 12, [1, 2], 'G')
    span(g, 4, 16, 16, 'W')
    for y in range(5, 10):
        span(g, y, 15, 16, 'W')
    span(g, 10, 14, 17, 'G')
    span(g, 11, 15, 16, 'h')
    span(g, 13, 4, 5, 'S')
    span(g, 13, 12, 13, 'S')
    return g


def grunt(frame):
    g = grid()
    legs(g, frame, 'c', 'K', lx=5, rx=10)
    torso(g, 'C', 'M', top=9)
    head(g, 2, 6, 11, 'S', 'E')
    span(g, 1, 6, 11, 'H')
    dot(g, 2, [6, 11], 'H')
    span(g, 6, 6, 11, 's')
    dot(g, 6, [6, 11], 'T')
    dot(g, 7, [6, 11], 'T')
    for y in (9, 10, 11, 12):
        span(g, y, 3, 4, 'S')
        span(g, y, 13, 14, 'S')
    span(g, 13, 3, 4, 's')
    span(g, 13, 13, 14, 's')
    span(g, 8, 5, 12, 'M')
    span(g, 9, 7, 10, 'M')
    for y in range(9, 18):
        span(g, y, 16, 16, 'h')
    for y, (a, b) in ((3, (16, 17)), (4, (15, 17)), (5, (14, 17)),
                      (6, (14, 17)), (7, (15, 17)), (8, (16, 17))):
        span(g, y, a, b, 'm')
    for y in range(5, 8):
        dot(g, y, [14], 'W')
    dot(g, 4, [15], 'W')
    return g


def sentinel(frame):
    g = grid()
    legs(g, frame, 'c', 'K')
    torso(g, 'C', 'M')
    head(g, 3, 7, 10, 'S', 'E')
    span(g, 2, 6, 11, 'H')
    dot(g, 3, [6, 11], 'H')
    dot(g, 6, [6, 11], 'H')
    dot(g, 4, [5, 12], 'S')
    for y in range(9, 13):
        span(g, y, 12, 13, 'C')
    span(g, 13, 12, 13, 'S')
    span(g, 9, 6, 11, 'M')
    span(g, 5, 2, 3, 'h')
    span(g, 6, 1, 2, 'h')
    for y in range(7, 13):
        dot(g, y, [1], 'h')
    span(g, 13, 1, 2, 'h')
    span(g, 14, 2, 3, 'h')
    for y in range(6, 14):
        dot(g, y, [3], 'T')
    dot(g, 11, [4], 'S')
    return g


def rifleman(frame):
    g = grid()
    legs(g, frame, 'c', 'K', top=16, lx=6, rx=10)
    torso(g, 'C', 'M', top=9, bot=16, x0=5, x1=12)
    head(g, 4, 6, 11, 'S', 'E')
    span(g, 3, 6, 11, 'H')
    dot(g, 3, [5, 12], 'H')
    span(g, 8, 6, 11, 'B')
    span(g, 9, 6, 10, 'B')
    dot(g, 9, [7, 8, 9], 'T')
    span(g, 9, 4, 4, 'S')
    span(g, 10, 3, 4, 'S')
    span(g, 9, 13, 14, 'S')
    span(g, 10, 13, 14, 'S')
    span(g, 12, 10, 14, 'h')
    span(g, 11, 10, 14, 'm')
    span(g, 11, 13, 17, 'm')
    span(g, 12, 14, 16, 'm')
    span(g, 10, 15, 16, 'M')
    dot(g, 11, [17], 'W')
    return g


def druid(frame):
    g = grid()
    robe(g, frame, 'C', 'c', 'M')
    head(g, 3, 7, 10, 'S', 'E')
    span(g, 2, 6, 11, 'H')
    dot(g, 3, [6, 11], 'H')
    dot(g, 6, [7, 8, 9], 'H')
    span(g, 1, 3, 4, 'H')
    span(g, 0, 2, 3, 'H')
    span(g, 1, 13, 14, 'H')
    span(g, 0, 15, 16, 'H')
    span(g, 9, 5, 5, 'C')
    span(g, 10, 4, 4, 'C')
    span(g, 9, 12, 12, 'C')
    span(g, 10, 13, 13, 'C')
    span(g, 11, 3, 4, 'S')
    for y in range(4, 15):
        span(g, y, 16, 16, 'M')
    span(g, 3, 15, 17, 'G')
    dot(g, 2, [16], 'G')
    dot(g, 4, [15], 'B')
    return g


def kirintor(frame):
    g = grid()
    robe(g, frame, 'C', 'c', 'M')
    head(g, 3, 7, 10, 'S', 'E')
    span(g, 2, 6, 11, 'H')
    dot(g, 3, [6, 11], 'H')
    dot(g, 4, [6, 11], 'H')
    span(g, 9, 4, 5, 'C')
    span(g, 8, 5, 5, 'C')
    span(g, 9, 12, 13, 'C')
    span(g, 8, 12, 12, 'C')
    dot(g, 7, [4, 13], 'O')
    dot(g, 8, [3, 14], 'O')
    dot(g, 6, [4, 13], 'W')
    span(g, 12, 7, 9, 'M')
    dot(g, 11, [8], 'O')
    dot(g, 6, [16], 'O')
    dot(g, 5, [16], 'O')
    span(g, 4, 16, 17, 'm')
    return g


def priest(frame):
    g = grid()
    robe(g, frame, 'C', 'c', 'M')
    head(g, 3, 7, 10, 'S', 'E')
    span(g, 2, 6, 11, 'H')
    dot(g, 1, [7, 8, 9, 10], 'G')
    span(g, 10, 6, 11, 'G')
    span(g, 8, 4, 5, 'C')
    span(g, 8, 12, 13, 'C')
    dot(g, 7, [3, 14], 'G')
    dot(g, 9, [2, 15], 'G')
    span(g, 5, 8, 9, 'M')
    span(g, 6, 8, 9, 'G')
    dot(g, 4, [8, 9], 'G')
    return g


def paladin(frame):
    g = grid()
    legs(g, frame, 'm', 'K')
    torso(g, 'M', 'G')
    head(g, 2, 7, 10, 'M', 'E')
    span(g, 1, 6, 11, 'M')
    dot(g, 2, [6, 11], 'm')
    span(g, 4, 7, 10, 'c')
    span(g, 3, 5, 12, 'M')
    span(g, 9, 4, 5, 'M')
    span(g, 10, 4, 5, 'M')
    span(g, 9, 12, 13, 'M')
    span(g, 10, 12, 13, 'M')
    span(g, 11, 5, 5, 'G')
    span(g, 11, 12, 12, 'G')
    for y in range(10, 14):
        dot(g, y, [6, 11], 'm')
    span(g, 9, 7, 10, 'G')
    for y in range(7, 16):
        span(g, y, 0, 3, 'M')
    for y in range(8, 15):
        span(g, y, 1, 3, 'C')
    span(g, 11, 1, 3, 'G')
    span(g, 9, 2, 2, 'G')
    span(g, 10, 2, 2, 'G')
    span(g, 13, 2, 2, 'G')
    for y in range(6, 15):
        span(g, y, 16, 16, 'h')
    span(g, 4, 14, 17, 'm')
    span(g, 5, 14, 17, 'm')
    span(g, 6, 15, 16, 'm')
    span(g, 4, 14, 14, 'W')
    span(g, 3, 12, 13, 'S')
    span(g, 4, 12, 13, 'S')
    return g


def huntress(frame):
    g = grid()
    legs(g, frame, 'c', 'K')
    arms(g, 'C', None)
    torso(g, 'C', 'M')
    head(g, 3, 7, 10, 'S', 'E')
    span(g, 2, 6, 11, 'H')
    dot(g, 3, [6, 11], 'H')
    dot(g, 6, [5, 12], 'S')
    for y in range(2, 8):
        span(g, y, 11, 12, 'H')
    span(g, 8, 11, 12, 'H')
    span(g, 9, 5, 12, 'M')
    span(g, 13, 4, 5, 'S')
    span(g, 13, 12, 13, 'S')
    for y in range(9, 15):
        dot(g, y, [15], 'h')
    span(g, 5, 15, 16, 'W')
    span(g, 6, 16, 17, 'W')
    span(g, 7, 16, 17, 'W')
    span(g, 8, 15, 16, 'W')
    dot(g, 4, [16], 'W')
    dot(g, 6, [16], 'T')
    return g


def knight(frame):
    g = grid()
    legs(g, frame, 'm', 'K')
    torso(g, 'C', 'G')
    head(g, 2, 7, 10, 'M', 'E')
    span(g, 1, 6, 11, 'M')
    span(g, 0, 7, 9, 'P')
    dot(g, 0, [8], 'P')
    span(g, 4, 8, 9, 'c')
    span(g, 3, 5, 12, 'M')
    span(g, 9, 4, 5, 'M')
    span(g, 10, 4, 5, 'M')
    span(g, 9, 12, 13, 'M')
    span(g, 10, 12, 13, 'M')
    for y in range(8, 16):
        span(g, y, 1, 3, 'C')
    for y in (8, 15):
        span(g, y, 1, 3, 'M')
    dot(g, 8, [0], 'M')
    dot(g, 15, [0], 'M')
    span(g, 10, 1, 3, 'G')
    span(g, 12, 1, 3, 'G')
    for y in range(8, 17):
        dot(g, y, [16], 'h')
    span(g, 6, 16, 16, 'M')
    span(g, 5, 16, 16, 'M')
    span(g, 4, 16, 17, 'W')
    dot(g, 3, [17], 'W')
    span(g, 9, 15, 15, 'G')
    return g


def treant(frame):
    g = grid()
    for y in range(9, H - 1):
        span(g, y, 5, 12, 'B')
    span(g, 12, 6, 11, 'b')
    for y in range(4, 9):
        span(g, y, 6, 11, 'B')
    dot(g, 6, [7, 10], 'E')
    span(g, 8, 7, 10, 'K')
    span(g, 2, 3, 6, 'L')
    span(g, 3, 2, 7, 'L')
    span(g, 2, 11, 14, 'L')
    span(g, 1, 12, 13, 'l')
    dot(g, 1, [4, 5, 14], 'l')
    for y in (10, 11, 12):
        span(g, y, 1, 3, 'B')
        span(g, y, 14, 16, 'B')
    if frame == 0:
        span(g, 10, 0, 1, 'L')
        span(g, 9, 16, 17, 'L')
    else:
        span(g, 9, 0, 1, 'L')
        span(g, 10, 16, 17, 'L')
    dot(g, 15, [7, 10], 'b')
    return g


def elemental(frame):
    g = grid()
    for y in range(6, 17):
        w = 5 if y < 13 else 4
        span(g, y, 9 - w, 8 + w, 'C')
    span(g, 13, 3, 14, 'C')
    span(g, 14, 4, 13, 'c')
    for y in range(3, 7):
        span(g, y, 6, 11, 'C')
    dot(g, 5, [7, 10], 'E')
    dot(g, 4, [8, 9], 'W')
    span(g, 8, 6, 11, 'W')
    span(g, 10, 5, 12, 'w')
    if frame == 0:
        dot(g, 2, [7, 8, 9, 10], 'W')
        dot(g, 1, [8, 9], 'W')
        span(g, 15, 6, 8, 'c')
    else:
        dot(g, 2, [6, 7, 10, 11], 'W')
        dot(g, 1, [7, 10], 'W')
        span(g, 15, 9, 11, 'c')
    return g


BUILDERS = {
    'footman': footman, 'grunt': grunt, 'sentinel': sentinel, 'rifleman': rifleman,
    'druid': druid, 'kirintor': kirintor, 'priest': priest, 'paladin': paladin,
    'huntress': huntress, 'knight': knight, 'treant': treant, 'elemental': elemental,
}

SCALES = {
    'grunt': 1.12, 'paladin': 1.16, 'knight': 1.12, 'treant': 1.5, 'elemental': 1.28,
}


def emit(name, rows_a, rows_b):
    def block(rows):
        return ',\n'.join("        '%s'" % ''.join(r) for r in rows)
    scale = SCALES.get(name, 1)
    scale_txt = ', scale: %g' % scale
    return ("    %s: {\n      w: %d, h: %d%s,\n      pal: %s,\n      rows: [\n%s\n      ],\n"
            "      rows2: [\n%s\n      ]\n    }"
            % (name, W, H, scale_txt, PALETTES[name], block(rows_a), block(rows_b)))


blocks = []
for name, build in BUILDERS.items():
    a = outline(build(0))
    b = outline(build(1))
    for row in a + b:
        assert len(row) == W, (name, len(row), ''.join(row))
    blocks.append(emit(name, a, b))

path = '/workspace/azeroth-survivors/game.js'
s = open(path).read()
start = s.index('  var ENEMY_ART = {')
end = s.index('  var ICON_ART = {')
s = s[:start] + '  var ENEMY_ART = {\n' + ',\n'.join(blocks) + '\n  };\n\n' + s[end:]
open(path, 'w').write(s)
print('wrote %d enemy sprites with two frames each' % len(blocks))
