#!/usr/bin/env python3
"""Illidan, drawn a row at a time.

The procedural pass produced rectangles; this one places every span by hand so
the horns curve, the wings taper and the face keeps its shape at 2x on a phone.
Each row is built from explicit spans, then the whole grid goes through an
outline pass that only paints transparent pixels next to solid ones.
"""
import re

W, H = 26, 36
K = 'K'

PAL = ("{ K: '#0e0a16', s: '#9d8cb8', S: '#bcabd6', t: '#6d5e88', h: '#1d1529', "
       "H: '#31233f', g: '#7ceb3a', G: '#ceff82', w: '#251536', W: '#4a2f66', "
       "v: '#6a4691', d: '#191322', k: '#33261a', o: '#c9a94a', b: '#cddaea', "
       "B: '#8b9cb5', e: '#f2f7ff' }")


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


def illidan():
    g = grid()

    # --- wings, drawn first so the body sits on top of them
    # left wing: a tapered membrane from the shoulder blade out to the far edge
    wing = [
        (12, 11, 10, 'w'), (13, 9, 12, 'w'), (14, 7, 13, 'W'), (15, 5, 14, 'W'),
        (16, 3, 14, 'W'), (17, 2, 13, 'W'), (18, 1, 12, 'W'), (19, 0, 11, 'W'),
        (20, 0, 10, 'W'), (21, 1, 9, 'w'), (22, 2, 8, 'w'), (23, 4, 7, 'w')
    ]
    for y, x0, x1, ch in wing:
        span(g, y, x0, x1, ch)
    for y, x0, x1, ch in wing:                      # mirror to the right
        span(g, y, W - 1 - x1, W - 1 - x0, ch)
    for y in (16, 18, 20):                          # membrane veins
        for x in (4, 6, 8):
            dot(g, y, [x], 'v')
            dot(g, y, [W - 1 - x], 'v')
    for x in (2, 5, 8, 11):                         # scalloped bottom
        dot(g, 23, [x], 'W')
        dot(g, 23, [W - 1 - x], 'W')

    # --- legs and hooves
    span(g, 26, 9, 11, 'd')
    span(g, 26, 14, 16, 'd')
    for y in range(27, 32):
        span(g, y, 9, 11, 'd')
        span(g, y, 14, 16, 'd')
    span(g, 32, 8, 11, 'k')
    span(g, 32, 14, 17, 'k')
    span(g, 33, 8, 11, 'k')
    span(g, 33, 14, 17, 'k')
    dot(g, 34, [9, 15], 'o')

    # --- torso with the fel tattoos
    span(g, 15, 10, 15, 's')
    for y in range(16, 25):
        x0 = 10 if y < 22 else 10
        x1 = 15 if y < 22 else 15
        span(g, y, x0, x1, 's')
    for y in range(15, 25):
        span(g, y, 10, 10, 't')
        span(g, y, 15, 15, 't')
    span(g, 24, 10, 15, 'k')
    span(g, 25, 10, 15, 'd')
    dot(g, 24, [12, 13], 'o')
    span(g, 16, 11, 14, 'S')
    dot(g, 18, [12, 13], 'g')
    dot(g, 19, [11, 14], 'g')
    dot(g, 20, [12, 13], 'g')
    dot(g, 21, [11, 14], 'g')
    dot(g, 22, [12, 13], 'g')

    # --- arms: upper arm, forearm, fist
    for y in range(16, 21):
        span(g, y, 8, 9, 's')
        span(g, y, 16, 17, 's')
    for y in range(21, 25):
        span(g, y, 7, 9, 's')
        span(g, y, 16, 18, 's')
    dot(g, 19, [8, 9, 16, 17], 'g')
    span(g, 25, 6, 9, 'k')
    span(g, 25, 16, 19, 'k')
    span(g, 26, 6, 9, 's')
    span(g, 26, 16, 19, 's')

    # --- warglaives, blades angled up and out of the fists
    for side in (0, 1):
        base_x = 7 if side == 0 else 18
        for i in range(7):
            y = 24 - i
            x = base_x - 1 - i if side == 0 else base_x + 1 + i
            if side == 0:
                span(g, y, x, x + 1, 'b')
                dot(g, y - 1, [x], 'B')
            else:
                span(g, y, x - 1, x, 'b')
                dot(g, y - 1, [x], 'B')
        tipx = 0 if side == 0 else W - 1
        dot(g, 17, [tipx, tipx + (1 if side == 0 else -1)], 'G')

    # --- shoulders and harness
    span(g, 14, 8, 17, 'v')
    span(g, 13, 9, 16, 'v')
    dot(g, 12, [8, 9, 16, 17], 'W')
    dot(g, 13, [7, 18], 'W')
    span(g, 15, 9, 16, 'k')
    dot(g, 15, [12, 13], 'o')

    # --- head: hair mass, face, horns
    for y, x0, x1 in ((8, 10, 15), (9, 9, 16), (10, 9, 16), (11, 9, 16), (12, 9, 16), (13, 10, 15)):
        span(g, y, x0, x1, 'h')
    for y, x0, x1 in ((10, 10, 15), (11, 10, 15), (12, 10, 15), (13, 10, 15)):
        span(g, y, x0, x1, 's')
    span(g, 10, 11, 14, 'S')
    span(g, 11, 10, 15, 'S')
    dot(g, 11, [10, 11, 14, 15], 'G')     # burning eyes
    dot(g, 11, [12, 13], 'g')
    dot(g, 13, [12, 13], 't')             # mouth
    dot(g, 12, [10, 15], 't')
    span(g, 14, 11, 14, 't')              # jaw in shadow
    # thin fel bandana across the brow
    span(g, 9, 9, 16, 'g')
    dot(g, 9, [11, 12, 14, 15], 'G')
    dot(g, 8, [10, 11, 14, 15], 'H')
    # long hair down the back and over the shoulders
    for y in range(13, 18):
        span(g, y, 8, 9, 'h')
        span(g, y, 16, 17, 'h')
    span(g, 18, 8, 9, 'h')
    span(g, 18, 16, 17, 'h')
    # horns sweeping out from the temples
    for i in range(6):
        y = 7 - i
        span(g, y, 9 - i, 10 - i, 'H')
        span(g, y, 15 + i, 16 + i, 'H')
    dot(g, 1, [3, 4, 21, 22], 's')
    dot(g, 2, [4, 21], 's')

    return g


def to_rows(g):
    out = []
    for row in g:
        line = ''.join(row)
        out.append(line)
    return out


g = illidan()
rows = to_rows(g)
rows = to_rows(outline(g))
for r in rows:
    assert len(r) == W, (len(r), r)

path = '/workspace/azeroth-survivors/game.js'
s = open(path).read()
js_rows = ',\n'.join("    '%s'" % r for r in rows)
hero_js = ("  var HERO_SPRITE = [\n%s\n  ];\n  var HERO_W = %d;\n  var HERO_H = %d;\n  var HERO_PAL = %s;\n"
           % (js_rows, W, H, PAL))
start = s.index('  var HERO_SPRITE = [')
end = s.index('  var BOSS_ART = {', start)
s = s[:start] + hero_js + '\n' + s[end:]
open(path, 'w').write(s)
print('illidan redrawn', W, 'x', H)
