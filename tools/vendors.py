#!/usr/bin/env python3
"""Arthas and Garrosh, drawn a row at a time like Illidan.

Both are 26x36 so the three characters share a scale, and both get their real
silhouette: a crown of ice and a runed greatsword for the Lich King, tusks,
mane and a double bit axe for the orc.
"""
W, H = 26, 36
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


def mirror_span(g, y, x0, x1, ch):
    span(g, y, x0, x1, ch)
    span(g, y, W - 1 - x1, W - 1 - x0, ch)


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


# --------------------------------------------------------------------- Arthas
ARTHAS_PAL = ("{ K: '#080a12', M: '#63799a', m: '#39465c', i: '#a8d8f8', I: '#d8f0ff', "
              "E: '#8ff0ff', c: '#141d2e', C: '#233149', b: '#cddaea', B: '#7f93ad', "
              "s: '#5c7fa8', g: '#e8f6ff' }")


def arthas():
    g = grid()

    # cape behind everything
    for y in range(14, 33):
        w = 10 - max(0, (y - 26))
        mirror_span(g, y, 12 - w, 12 + w - 1, 'c')
    for y in range(30, 34):
        mirror_span(g, y, 6, 17, 'C')
    dot(g, 33, [6, 7, 17, 18], 'C')

    # greaves
    for y in range(26, 33):
        span(g, y, 9, 11, 'm')
        span(g, y, 14, 16, 'm')
    span(g, 33, 8, 12, 'M')
    span(g, 33, 13, 17, 'M')
    span(g, 34, 7, 12, 'M')
    span(g, 34, 13, 18, 'M')

    # plate torso with an icy core
    for y in range(15, 26):
        span(g, y, 10, 15, 'M')
    for y in range(15, 26):
        span(g, y, 10, 10, 'm')
        span(g, y, 15, 15, 'm')
    span(g, 15, 11, 14, 'I')
    dot(g, 16, [12, 13], 'E')
    span(g, 18, 11, 14, 'i')
    span(g, 19, 11, 14, 'M')
    span(g, 23, 10, 15, 'i')
    span(g, 24, 10, 15, 'I')
    dot(g, 24, [12, 13], 'E')

    # arms
    for y in range(16, 22):
        span(g, y, 8, 9, 'M')
        span(g, y, 16, 17, 'M')
    for y in range(22, 26):
        span(g, y, 7, 9, 'm')
        span(g, y, 16, 18, 'm')
    dot(g, 19, [8, 9], 'i')

    # pauldrons with spikes
    span(g, 13, 5, 10, 'm')
    span(g, 13, 15, 20, 'm')
    dot(g, 14, [6, 8, 17, 19], 'M')
    span(g, 14, 5, 19, 'M')
    span(g, 12, 6, 9, 'M')
    span(g, 12, 16, 19, 'M')
    dot(g, 11, [6, 7, 18, 19], 'i')
    dot(g, 10, [5, 20], 'I')
    dot(g, 9, [4, 21], 'E')
    span(g, 15, 9, 16, 'i')

    # Frostmourne, point down at his right
    for y in range(13, 30):
        span(g, y, 21, 22, 'b')
        span(g, y, 23, 23, 'B')
    for y in (15, 19, 23):
        dot(g, y, [22], 'E')
    span(g, 29, 21, 22, 'K')
    span(g, 11, 20, 22, 'I')
    dot(g, 10, [19, 23], 'E')
    span(g, 12, 20, 22, 'M')
    dot(g, 12, [21], 'i')

    # helm: dark visor band with burning eyes, jaw guard
    for y in range(5, 13):
        span(g, y, 9, 16, 'M')
    span(g, 6, 9, 16, 'm')
    span(g, 8, 10, 15, 'm')
    dot(g, 8, [11, 12, 14, 15], 'E')
    span(g, 7, 10, 15, 'M')
    span(g, 11, 11, 14, 'm')
    span(g, 12, 10, 15, 'I')
    dot(g, 12, [12, 13], 'm')

    # crown of ice: three spikes each side, tallest in the middle
    for i, (x0, top) in enumerate(((10, 4), (8, 2), (6, 1))):
        span_top = top
        for y in range(span_top, 6):
            mirror_span(g, y, x0, x0 + 1, 'I')
    span(g, 0, 12, 13, 'g')
    for y in range(1, 6):
        span(g, y, 12, 13, 'g')
    dot(g, 2, [12, 13], 'E')
    dot(g, 4, [10, 15], 'E')
    dot(g, 1, [8, 17], 'i')

    return g


# --------------------------------------------------------------------- Garrosh
GARROSH_PAL = ("{ K: '#0b0906', s: '#6d8a3c', S: '#8bab4f', t: '#4a6224', h: '#121010', "
               "A: '#4a3a26', a: '#6b5334', o: '#c9a94a', k: '#2b1f14', d: '#3a2a1c', "
               "g: '#3f5a20', E: '#ffd24a', T: '#f4eeda', B: '#93a6b8', b: '#c3d2e0', "
               "f: '#7a6444' }")


def garrosh():
    g = grid()

    # legs
    for y in range(27, 33):
        span(g, y, 9, 11, 'd')
        span(g, y, 14, 16, 'd')
    span(g, 33, 8, 12, 'k')
    span(g, 33, 13, 17, 'k')
    span(g, 34, 7, 12, 'k')
    span(g, 34, 13, 18, 'k')
    dot(g, 33, [9, 15], 'o')

    # massive torso
    for y in range(15, 28):
        span(g, y, 9, 16, 's')
    for y in range(15, 28):
        span(g, y, 9, 9, 't')
        span(g, y, 16, 16, 't')
    span(g, 15, 10, 15, 'S')
    span(g, 16, 11, 14, 'S')
    # chest scars and harness
    dot(g, 18, [11, 14], 'g')
    dot(g, 20, [12, 13], 'g')
    span(g, 21, 10, 15, 'k')
    span(g, 22, 10, 15, 'k')
    dot(g, 21, [12, 13], 'o')
    # belt
    span(g, 26, 9, 16, 'k')
    span(g, 27, 10, 15, 'A')
    dot(g, 26, [12, 13], 'o')

    # arms: heavy, scarred
    for y in range(16, 23):
        span(g, y, 6, 8, 's')
        span(g, y, 17, 19, 's')
    for y in range(23, 27):
        span(g, y, 5, 8, 's')
        span(g, y, 17, 20, 's')
    span(g, 27, 5, 8, 'k')
    span(g, 27, 17, 20, 'k')
    dot(g, 20, [7, 18], 't')
    dot(g, 24, [6, 19], 't')

    # huge spiked pauldrons with fur
    span(g, 12, 2, 8, 'A')
    span(g, 12, 17, 23, 'A')
    span(g, 13, 2, 23, 'A')
    span(g, 14, 3, 22, 'a')
    span(g, 11, 4, 7, 'A')
    span(g, 11, 18, 21, 'A')
    dot(g, 10, [4, 5, 20, 21], 'o')
    dot(g, 9, [3, 22], 'o')
    dot(g, 15, [3, 4, 21, 22], 'f')
    dot(g, 16, [2, 23], 'f')
    span(g, 15, 9, 16, 'A')

    # Gorehowl resting on the right shoulder
    for i in range(16):
        span(g, 8 + i, 22 + (i // 5), 22 + (i // 5), 'k')
    span(g, 6, 20, 24, 'B')
    span(g, 7, 19, 25, 'B')
    span(g, 8, 18, 26, 'b')
    span(g, 9, 19, 25, 'B')
    dot(g, 5, [20, 21, 23, 24], 'B')
    dot(g, 6, [21, 22, 23], 'a')
    dot(g, 8, [20, 24], 'a')
    dot(g, 9, [21, 23], 'a')

    # head: heavy jaw, tusks, mane
    for y in range(6, 15):
        span(g, y, 9, 16, 's')
    span(g, 7, 10, 15, 'S')
    span(g, 6, 10, 15, 'h')
    span(g, 5, 9, 16, 'h')
    dot(g, 4, [10, 11, 14, 15], 'h')
    dot(g, 3, [12, 13], 'h')
    # mane falling behind the jaw
    for y in range(7, 16):
        dot(g, y, [7, 8], 'h')
        dot(g, y, [17, 18], 'h')
    # brow, eyes, tusks
    span(g, 8, 10, 15, 't')
    dot(g, 9, [11, 12, 14, 15], 'E')
    span(g, 11, 11, 14, 'h')
    span(g, 12, 11, 14, 's')
    dot(g, 12, [11, 14], 'K')
    span(g, 13, 11, 14, 't')
    dot(g, 13, [12, 13], 'K')
    dot(g, 11, [10], 'T')
    dot(g, 10, [10], 'T')
    dot(g, 11, [15], 'T')
    dot(g, 10, [15], 'T')
    # topknot
    for y in range(0, 5):
        span(g, y, 11, 14, 'h')
    dot(g, 1, [9, 16], 'h')

    return g


def emit(name, grid_rows):
    rows = ',\n'.join("        '%s'" % ''.join(r) for r in grid_rows)
    return ("    %s: {\n      w: %d, h: %d,\n      pal: %s,\n      rows: [\n%s\n      ]\n    }"
            % (name, W, H, ARTHAS_PAL if name == 'lichking' else GARROSH_PAL, rows))


def fix(g):
    for row in g:
        assert len(row) == W
    return outline(g)


lich = fix(arthas())
garr = fix(garrosh())

path = '/workspace/azeroth-survivors/game.js'
s = open(path).read()
start = s.index('  var HUB_NPC_ART = {')
end = s.index('\n  };', start) + len('\n  };')
body = '  var HUB_NPC_ART = {\n' + emit('lichking', lich) + ',\n' + emit('garrosh', garr) + '\n  };'
s = s[:start] + body + s[end:]
open(path, 'w').write(s)
print('arthas and garrosh redrawn', W, 'x', H)
