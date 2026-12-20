#!/usr/bin/env python3
"""Arthas and Garrosh, redrawn at 40x54 for the crossroads.

The old pair was 26x36: enough for a silhouette, not enough for a throne room.
At 40x54 there is room for a crown of five ice spikes, a horned helm with a
burning visor, skull pauldrons, a runed greatsword, a torn cape, tusks, a fur
mane, brass buckles and a two-headed axe. Both are drawn from the same
primitives so they keep one scale and one outline style.
"""
W, H = 40, 54
K = 'K'
CX = 19.5


def grid():
    return [['.'] * W for _ in range(H)]


def span(g, y, x0, x1, ch):
    for x in range(x0, x1 + 1):
        if 0 <= x < W and 0 <= y < H:
            g[y][x] = ch


def rect(g, y0, y1, x0, x1, ch):
    for y in range(y0, y1 + 1):
        span(g, y, x0, x1, ch)


def dot(g, y, xs, ch):
    for x in xs:
        if 0 <= x < W and 0 <= y < H:
            g[y][x] = ch


def mr(g, y, x0, x1, ch):
    span(g, y, x0, x1, ch)
    span(g, y, int(2 * CX) - x1 + 1, int(2 * CX) - x0 + 1, ch)


def mrect(g, y0, y1, x0, x1, ch):
    for y in range(y0, y1 + 1):
        mr(g, y, x0, x1, ch)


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


def shade(g, y0, y1, x0, x1, ch):
    """darken the outer columns of a plate block"""
    for y in range(y0, y1 + 1):
        dot(g, y, [x0, x1], ch)


# --------------------------------------------------------------------- Arthas
LICH_PAL = ("{ K: '#07080f', M: '#7d93b0', m: '#4a5b74', d: '#2c3a4e', "
            "i: '#a8d8f8', I: '#dff4ff', E: '#8ff0ff', W: '#ffffff', "
            "c: '#161d2c', C: '#232c3d', b: '#c3d2e0', B: '#8f9fb4', "
            "G: '#c9a94a', g: '#8a6f2a', s: '#5f7fa4', k: '#0b0e16' }")


def lich():
    g = grid()

    # cape
    rect(g, 20, 47, 9, 30, 'c')
    rect(g, 22, 48, 7, 32, 'c')
    for y in range(45, 51):
        span(g, y, 6 + (y % 3), 33 - (y % 3), 'c')
    mrect(g, 22, 44, 7, 8, 'C')
    span(g, 20, 10, 29, 'C')

    # legs
    rect(g, 36, 47, 13, 17, 'd')
    rect(g, 36, 47, 22, 26, 'd')
    rect(g, 38, 45, 14, 16, 'm')
    rect(g, 38, 45, 23, 25, 'm')
    rect(g, 47, 50, 11, 18, 'm')
    rect(g, 47, 50, 21, 28, 'm')
    span(g, 47, 12, 17, 'M')
    span(g, 47, 22, 27, 'M')
    rect(g, 51, 52, 10, 19, 'k')
    rect(g, 51, 52, 20, 29, 'k')

    # torso, narrower than the shoulders so the pauldrons read
    rect(g, 21, 35, 15, 24, 'M')
    shade(g, 21, 35, 15, 24, 'm')
    rect(g, 23, 33, 17, 22, 'M')
    rect(g, 21, 22, 16, 23, 'd')
    rect(g, 26, 30, 17, 22, 'd')
    rect(g, 27, 29, 18, 21, 'i')
    dot(g, 28, [19, 20], 'W')
    dot(g, 27, [17, 22], 'E')
    dot(g, 30, [17, 22], 'E')
    span(g, 24, 17, 22, 'G')
    dot(g, 25, [19, 20], 'G')
    span(g, 34, 16, 23, 'G')
    rect(g, 34, 37, 15, 24, 'k')
    span(g, 35, 16, 23, 'd')
    span(g, 35, 18, 21, 'b')

    # pauldrons: plate, then a skull with sockets
    mrect(g, 17, 26, 5, 13, 'M')
    mrect(g, 18, 25, 6, 12, 'm')
    mrect(g, 17, 17, 5, 13, 'b')
    mrect(g, 20, 25, 7, 11, 'b')
    mrect(g, 21, 22, 8, 10, 'k')
    dot(g, 24, [8, 10], 'k')
    span(g, 25, 8, 10, 'B')
    # thick curved spikes
    for sx, sy, dx in ((5, 13, 0), (8, 11, 0)):
        for k in range(3):
            dot(g, sy + k, [sx], 'I')
            dot(g, sy + k, [sx + 1], 'i')

    # arms
    mrect(g, 26, 36, 9, 13, 'm')
    mrect(g, 27, 35, 10, 12, 'M')
    mrect(g, 31, 32, 9, 13, 'd')
    mrect(g, 37, 41, 9, 13, 'M')
    mrect(g, 38, 40, 10, 12, 'd')

    # Frostmourne: steel blade, dark fuller, gold guard
    rect(g, 14, 43, 34, 37, 'M')
    rect(g, 15, 42, 35, 36, 'b')
    span(g, 14, 34, 37, 'b')
    for y in range(16, 42):
        dot(g, y, [35], 'I')
        dot(g, y, [36], 'B')
    for y in (19, 25, 31, 37):
        dot(g, y, [35], 'E')
    # skull guard
    rect(g, 11, 14, 33, 38, 'b')
    dot(g, 12, [34, 37], 'k')
    span(g, 14, 34, 37, 'B')
    # cross guard
    rect(g, 9, 10, 31, 39, 'G')
    span(g, 10, 31, 39, 'g')
    # pommel
    rect(g, 44, 46, 34, 37, 'G')
    dot(g, 45, [35, 36], 'k')

    # helm: tapered, dark visor, thick horns
    rect(g, 6, 18, 16, 23, 'M')
    shade(g, 6, 18, 16, 23, 'm')
    rect(g, 8, 10, 16, 23, 'd')
    # crown of ice
    for cx, top in ((17, 3), (19, 1), (21, 3)):
        for y in range(top, 6):
            dot(g, y, [cx], 'I')
    span(g, 4, 16, 23, 'i')
    span(g, 5, 15, 24, 'b')
    # horns: two pixels thick, sweeping out and down
    for k in range(5):
        dot(g, 7 + k, [15 - k], 'b')
        dot(g, 7 + k, [14 - k], 'B')
        dot(g, 7 + k, [24 + k], 'b')
        dot(g, 7 + k, [25 + k], 'B')
    # visor
    rect(g, 11, 13, 16, 23, 'k')
    rect(g, 11, 12, 17, 18, 'E')
    rect(g, 11, 12, 21, 22, 'E')
    dot(g, 11, [17, 18, 21, 22], 'W')
    # skull jaw
    rect(g, 14, 18, 16, 23, 'b')
    dot(g, 15, [17, 18, 21, 22], 'k')
    span(g, 16, 19, 20, 'k')
    span(g, 18, 17, 22, 'B')
    dot(g, 17, [19, 20], 'i')
    mrect(g, 13, 18, 14, 14, 'B')
    return g


GARROSH_PAL = ("{ K: '#0a0705', s: '#7d9a46', S: '#97b556', t: '#4f6626', "
               "h: '#141110', A: '#6b5334', a: '#8a6a42', o: '#d0ab4a', "
               "k: '#241a11', d: '#3a2a1c', g: '#4f6d28', E: '#ffd24a', "
               "T: '#f7f1de', B: '#9db0c2', b: '#cbd8e6', f: '#5a4630', "
               "F: '#2c2218' }")


def garrosh():
    g = grid()

    # mane first, narrow, only at the shoulders
    rect(g, 15, 27, 11, 28, 'F')
    for y in range(15, 27, 2):
        dot(g, y, [10, 29], 'h')

    # legs
    rect(g, 38, 47, 13, 18, 'd')
    rect(g, 38, 47, 21, 26, 'd')
    shade(g, 38, 47, 13, 18, 'k')
    shade(g, 38, 47, 21, 26, 'k')
    rect(g, 39, 41, 13, 18, 'A')
    rect(g, 39, 41, 21, 26, 'A')
    rect(g, 46, 50, 11, 19, 'A')
    rect(g, 46, 50, 20, 28, 'A')
    rect(g, 51, 52, 10, 20, 'k')
    rect(g, 51, 52, 19, 29, 'k')
    span(g, 46, 12, 18, 'o')
    span(g, 46, 21, 27, 'o')

    # torso
    rect(g, 21, 37, 13, 26, 's')
    mrect(g, 21, 37, 13, 14, 't')
    rect(g, 21, 22, 16, 23, 'S')
    mrect(g, 24, 28, 16, 19, 'S')
    span(g, 25, 17, 18, 't')
    mrect(g, 30, 34, 18, 19, 't')
    span(g, 29, 13, 26, 'k')
    span(g, 30, 14, 25, 'A')
    dot(g, 29, [19, 20], 'o')
    rect(g, 35, 38, 12, 27, 'A')
    span(g, 35, 13, 26, 'k')
    span(g, 36, 18, 21, 'T')
    dot(g, 37, [18, 21], 'k')
    dot(g, 36, [15, 16, 23, 24], 'o')

    # pauldrons: fur first so the spikes grow out of it
    mrect(g, 16, 20, 4, 13, 'F')
    for y in (16, 18, 20):
        dot(g, y, [4, 5, 7, 9, 11, 12, 27, 28, 30, 32, 34, 35], 'h')
    mrect(g, 20, 27, 4, 13, 'B')
    mrect(g, 21, 26, 5, 12, 'b')
    mrect(g, 23, 24, 6, 11, 'B')
    # tusks on the shoulder plates
    for sx in (5, 9):
        for k in range(3):
            dot(g, 15 - k, [sx + k], 'T')
    dot(g, 11, [13, 26], 'o')

    # arms
    mrect(g, 26, 37, 5, 12, 's')
    mrect(g, 26, 37, 5, 6, 't')
    mrect(g, 31, 32, 5, 12, 'g')
    mrect(g, 38, 42, 5, 12, 'A')
    span(g, 38, 5, 12, 'o')
    mrect(g, 40, 42, 6, 11, 'a')
    mrect(g, 43, 45, 6, 11, 's')
    dot(g, 44, [6, 7, 10, 11, 28, 29, 32, 33], 't')

    # Gorehowl: wooden haft, iron double bit
    rect(g, 14, 50, 33, 34, 'a')
    for y in range(14, 50, 3):
        dot(g, y, [33], 'A')
    rect(g, 4, 8, 35, 39, 'B')
    rect(g, 5, 7, 34, 38, 'b')
    rect(g, 8, 12, 34, 39, 'B')
    rect(g, 9, 11, 33, 38, 'b')
    rect(g, 16, 26, 34, 39, 'B')
    rect(g, 17, 25, 33, 38, 'b')
    for y in (6, 10, 18, 22):
        dot(g, y, [38], 'E')
    span(g, 13, 33, 39, 'k')
    span(g, 14, 34, 39, 'k')
    rect(g, 27, 30, 32, 35, 'k')
    dot(g, 28, [33, 34], 'o')
    rect(g, 43, 46, 31, 35, 's')
    dot(g, 44, [31, 35], 't')

    # head: heavy brow, big tusks, topknot
    rect(g, 8, 18, 16, 24, 's')
    shade(g, 9, 18, 16, 24, 't')
    span(g, 8, 17, 23, 'S')
    span(g, 10, 17, 23, 't')
    rect(g, 11, 12, 17, 18, 'E')
    rect(g, 11, 12, 22, 23, 'E')
    span(g, 14, 19, 21, 't')
    rect(g, 14, 18, 16, 24, 's')
    # tusks: big, pointing up from the jaw
    for k in range(4):
        dot(g, 17 - k, [15 + k // 2], 'T')
        dot(g, 17 - k, [25 - k // 2], 'T')
    span(g, 17, 18, 22, 'k')
    dot(g, 18, [17, 23], 'T')
    # topknot
    rect(g, 2, 7, 18, 21, 'h')
    span(g, 1, 19, 20, 'F')
    rect(g, 12, 19, 14, 15, 'h')
    rect(g, 12, 19, 25, 26, 'h')
    return g


def emit(name, rows):
    pal = LICH_PAL if name == 'lichking' else GARROSH_PAL
    body = ',\n'.join("        '%s'" % ''.join(r) for r in rows)
    return ('    %s: {\n      w: %d, h: %d,\n      pal: %s,\n      rows: [\n%s\n      ]\n    }'
            % (name, W, H, pal, body))


def fix(g):
    for row in g:
        assert len(row) == W, (len(row), ''.join(row))
    return outline(g)


lich_rows = fix(lich())
garr_rows = fix(garrosh())

path = '/workspace/azeroth-survivors/game.js'
s = open(path).read()
start = s.index('  var HUB_NPC_ART = {')
end = s.index('\n  };', start) + len('\n  };')
body = '  var HUB_NPC_ART = {\n' + emit('lichking', lich_rows) + ',\n' + emit('garrosh', garr_rows) + '\n  };'
s = s[:start] + body + s[end:]
open(path, 'w').write(s)
print('arthas and garrosh redrawn', W, 'x', H)
