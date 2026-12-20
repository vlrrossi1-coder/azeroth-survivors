#!/usr/bin/env python3
"""Redraws the three faces of the game: Illidan, Arthas and Garrosh.

Illidan is the player, Arthas keeps the forge and Garrosh keeps the armory, so
they get the largest grids in the project and hand tuned palettes: fel green
tattoos and membrane wings for the Betrayer, ice blue plate and Frostmourne for
the Lich King, tusks, black mane and Gorehowl for the orc.
"""
import re

K = 'K'


def make(w, h):
    return [['.'] * w for _ in range(h)]


def rect(g, x0, y0, x1, y1, ch):
    for y in range(max(0, y0), min(len(g) - 1, y1) + 1):
        for x in range(max(0, x0), min(len(g[0]) - 1, x1) + 1):
            g[y][x] = ch


def put(g, pts, ch):
    for x, y in pts:
        if 0 <= y < len(g) and 0 <= x < len(g[0]):
            g[y][x] = ch


def outline(g, ch=K):
    out = [r[:] for r in g]
    h, w = len(g), len(g[0])
    for y in range(h):
        for x in range(w):
            if g[y][x] != '.':
                continue
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = x + dx, y + dy
                if 0 <= nx < w and 0 <= ny < h and g[ny][nx] != '.':
                    out[y][x] = ch
                    break
    return out


def diag(g, x0, y0, x1, y1, ch):
    dx = abs(x1 - x0); dy = -abs(y1 - y0)
    sx = 1 if x0 < x1 else -1
    sy = 1 if y0 < y1 else -1
    err = dx + dy
    x, y = x0, y0
    while True:
        put(g, [(x, y)], ch)
        if x == x1 and y == y1:
            break
        e2 = 2 * err
        if e2 >= dy:
            err += dy
            x += sx
        if e2 <= dx:
            err += dx
            y += sy


def blob(g, cx, cy, rx, ry, ch):
    for y in range(int(cy - ry), int(cy + ry) + 1):
        for x in range(int(cx - rx), int(cx + rx) + 1):
            ux = (x - cx) / max(0.5, rx)
            uy = (y - cy) / max(0.5, ry)
            if ux * ux + uy * uy <= 1.0:
                put(g, [(x, y)], ch)


def arc(g, cx, cy, r, a0, a1, ch, step=0.16):
    import math
    a = a0
    while a <= a1:
        put(g, [(int(round(cx + math.cos(a) * r)), int(round(cy + math.sin(a) * r)))], ch)
        a += step


def fill_between(g, cx, cy, r_in, r_out, a0, a1, ch, step=0.06):
    import math
    r = r_in
    while r <= r_out:
        arc(g, cx, cy, r, a0, a1, ch, step)
        r += 0.6


def check(g):
    w = len(g[0])
    for row in g:
        assert len(row) == w, ''.join(row)
    return g


# ------------------------------------------------------------------------ Illidan
def illidan():
    import math
    g = make(26, 34)

    # wings: two feathered membranes spreading from the shoulders
    for side in (-1, 1):
        cx = 12.5 + side * 13.2
        for k in range(4):
            fill_between(g, cx, 15 + k * 0.4, 6.4 - k * 0.9, 9.4 - k * 0.9,
                         -0.62 + k * 0.30 + (0 if side > 0 else math.pi),
                         0.30 + k * 0.30 + (0 if side > 0 else math.pi), 'W')
        diag(g, 8 if side < 0 else 17, 11, 1 if side < 0 else 24, 21, 'w')
        diag(g, 9 if side < 0 else 16, 12, 2 if side < 0 else 23, 24, 'w')
        for k in range(3):
            diag(g, 7 if side < 0 else 18, 14 + k * 3, 2 if side < 0 else 23, 19 + k * 3, 'v')

    # legs with hooves
    rect(g, 10, 23, 12, 30, 'd')
    rect(g, 14, 23, 16, 30, 'd')
    put(g, [(10, 30), (11, 30), (15, 30), (16, 30)], 'K')
    rect(g, 9, 31, 12, 32, 'k')
    rect(g, 14, 31, 17, 32, 'k')
    put(g, [(10, 32), (15, 32)], 'o')

    # torso with fel tattoos
    blob(g, 13, 18, 4.4, 6.2, 's')
    rect(g, 11, 12, 15, 15, 's')
    rect(g, 12, 12, 14, 14, 'S')
    rect(g, 10, 22, 16, 23, 'k')
    put(g, [(13, 22)], 'o')
    put(g, [(12, 17), (14, 17), (12, 19), (14, 19), (13, 21)], 'g')
    put(g, [(11, 18), (15, 18), (11, 20), (15, 20)], 'g')

    # arms
    diag(g, 8, 14, 7, 24, 's')
    diag(g, 9, 14, 8, 24, 's')
    diag(g, 18, 14, 19, 24, 's')
    diag(g, 17, 14, 18, 24, 's')
    rect(g, 6, 24, 9, 26, 'k')
    rect(g, 17, 24, 20, 26, 'k')
    put(g, [(8, 19), (9, 19), (17, 19), (18, 19)], 'g')

    # warglaives held low, blades angled out
    for side in (-1, 1):
        gx = 8 if side < 0 else 17
        tipx = 2 if side < 0 else 23
        rect(g, gx, 25, gx, 27, 'k')
        diag(g, gx, 25, tipx, 17, 'b')
        diag(g, gx + (1 if side > 0 else -1), 25, tipx + (1 if side > 0 else -1), 18, 'B')
        put(g, [(tipx, 16), (tipx + (1 if side > 0 else -1), 17)], 'G')

    # shoulders
    blob(g, 9, 13, 2.6, 2.2, 'v')
    blob(g, 17, 13, 2.6, 2.2, 'v')
    put(g, [(7, 12), (8, 12), (18, 12), (19, 12), (6, 13), (20, 13)], 'W')
    rect(g, 10, 11, 16, 12, 'k')

    # head, hair, horns and glowing eyes
    blob(g, 13, 8, 3.6, 4.2, 's')
    blob(g, 13, 6, 4.2, 3.2, 'h')
    rect(g, 9, 5, 9, 11, 'h')
    rect(g, 17, 5, 17, 11, 'h')
    rect(g, 10, 9, 16, 13, 'h')
    put(g, [(11, 8), (12, 8), (13, 8), (14, 8), (15, 8)], 'K')
    put(g, [(11, 9), (12, 9), (14, 9), (15, 9)], 'G')
    put(g, [(13, 9)], 'g')
    rect(g, 10, 7, 16, 7, 'h')
    put(g, [(11, 7), (12, 7), (14, 7), (15, 7)], 'g')
    diag(g, 10, 4, 6, 0, 'H')
    diag(g, 11, 4, 7, 0, 'h')
    diag(g, 16, 4, 20, 0, 'H')
    diag(g, 15, 4, 19, 0, 'h')
    put(g, [(6, 0), (7, 0), (20, 0), (19, 0)], 'H')

    pal = "{ K: '#100c1a', s: '#8f7fa8', S: '#a89ac0', t: '#6a5c80', h: '#241a33', H: '#3a2b4d', " \
          "g: '#7ceb3a', G: '#ceff82', w: '#2e1c44', W: '#583a7a', v: '#452a63', d: '#241b2e', " \
          "k: '#3a2c1e', b: '#c8d8e8', B: '#8fa2bd', o: '#c9a94a' }"
    return check(g), pal


# ---------------------------------------------------------------------- Lich King
def lichking():
    g = make(26, 34)

    # cape
    rect(g, 5, 12, 20, 30, 'c')
    rect(g, 3, 14, 5, 28, 'c')
    rect(g, 20, 14, 22, 28, 'c')
    put(g, [(4, 29), (5, 30), (20, 30), (21, 29), (12, 30), (13, 30)], 'C')

    # legs
    rect(g, 10, 25, 12, 31, 'm')
    rect(g, 14, 25, 16, 31, 'm')
    rect(g, 9, 32, 12, 33, 'M')
    rect(g, 14, 32, 17, 33, 'M')

    # torso, breastplate and belt
    rect(g, 10, 14, 16, 25, 'M')
    rect(g, 12, 15, 15, 17, 'I')
    put(g, [(13, 16)], 'E')
    rect(g, 11, 18, 15, 18, 'I')
    rect(g, 10, 23, 16, 24, 'I')
    rect(g, 10, 14, 10, 25, 'm')
    rect(g, 16, 14, 16, 25, 'm')

    # arms
    rect(g, 7, 15, 9, 26, 'M')
    rect(g, 17, 15, 19, 26, 'M')
    put(g, [(8, 20), (9, 20), (17, 20), (18, 20)], 'I')
    rect(g, 6, 26, 9, 28, 'm')
    rect(g, 17, 26, 20, 28, 'm')

    # spiked pauldrons
    rect(g, 5, 12, 10, 16, 'M')
    rect(g, 16, 12, 21, 16, 'M')
    put(g, [(5, 11), (6, 11), (19, 11), (20, 11)], 'I')
    put(g, [(4, 10), (7, 10), (18, 10), (21, 10)], 'I')
    put(g, [(5, 9), (20, 9)], 'E')
    rect(g, 9, 12, 17, 13, 'I')

    # Frostmourne, held point down
    rect(g, 21, 4, 22, 29, 'B')
    rect(g, 21, 6, 21, 27, 's')
    rect(g, 22, 4, 22, 29, 'K')
    put(g, [(20, 3), (21, 3), (22, 3), (23, 3)], 'I')
    put(g, [(20, 4), (23, 4)], 'E')
    rect(g, 18, 20, 24, 21, 'I')
    put(g, [(19, 19), (23, 19), (19, 22), (23, 22)], 'E')
    put(g, [(21, 10), (22, 13), (21, 16), (22, 19)], 'E')

    # helm with horns and burning eyes
    rect(g, 10, 3, 16, 13, 'M')
    rect(g, 11, 6, 15, 12, 'm')
    put(g, [(12, 8), (13, 8), (14, 8), (11, 8)], 'E')
    put(g, [(13, 9)], 'E')
    rect(g, 9, 4, 10, 12, 'I')
    rect(g, 16, 4, 17, 12, 'I')
    rect(g, 10, 2, 16, 4, 'I')
    # crown of ice: three stepped spikes each side
    for i, h in enumerate((6, 4, 2)):
        rect(g, 9 - i * 2, h, 10 - i * 2, 6, 'I')
        rect(g, 16 + i * 2, h, 17 + i * 2, 6, 'I')
    put(g, [(9, 5), (17, 5)], 'E')
    rect(g, 10, 1, 16, 2, 'I')
    put(g, [(12, 0), (13, 0), (14, 0)], 'E')
    put(g, [(11, 1), (15, 1)], 's')
    # jaw guard
    rect(g, 10, 12, 16, 13, 'I')
    put(g, [(12, 13), (13, 13), (14, 13)], 'm')

    pal = "{ K: '#080b14', M: '#6a7f9e', m: '#3d4a60', I: '#a8d8f8', E: '#8ff0ff', " \
          "c: '#1a2438', C: '#2b3a52', B: '#dfeaf8', s: '#5a7fa8' }"
    return check(g), pal


# ------------------------------------------------------------------------- Garrosh
def garrosh():
    g = make(26, 34)

    # legs and boots
    rect(g, 10, 25, 12, 31, 'd')
    rect(g, 14, 25, 16, 31, 'd')
    rect(g, 9, 32, 12, 33, 'k')
    rect(g, 14, 32, 17, 33, 'k')
    put(g, [(10, 32), (11, 32), (15, 32), (16, 32)], 'o')

    # torso
    rect(g, 9, 13, 17, 25, 's')
    rect(g, 10, 13, 16, 15, 'S')
    rect(g, 9, 13, 9, 25, 't')
    rect(g, 17, 13, 17, 25, 't')
    rect(g, 9, 23, 17, 25, 'k')
    put(g, [(13, 24)], 'o')
    put(g, [(11, 17), (12, 17), (14, 17), (15, 17), (11, 19), (15, 19)], 'g')

    # arms, big and scarred
    rect(g, 5, 14, 8, 26, 's')
    rect(g, 18, 14, 21, 26, 's')
    rect(g, 5, 14, 5, 26, 't')
    rect(g, 21, 14, 21, 26, 't')
    rect(g, 4, 26, 8, 28, 'k')
    rect(g, 18, 26, 22, 28, 'k')
    put(g, [(6, 20), (7, 20), (19, 20), (20, 20)], 't')

    # spiked pauldrons with tusks
    rect(g, 3, 11, 9, 16, 'A')
    rect(g, 17, 11, 23, 16, 'A')
    rect(g, 4, 12, 8, 14, 'a')
    rect(g, 18, 12, 22, 14, 'a')
    put(g, [(3, 10), (4, 10), (21, 10), (22, 10), (2, 9), (23, 9)], 'o')
    put(g, [(5, 16), (7, 16), (19, 16), (21, 16)], 'o')
    rect(g, 9, 11, 17, 12, 'A')

    # Gorehowl, a heavy double bit axe
    rect(g, 22, 6, 22, 30, 'k')
    rect(g, 18, 6, 26, 12, 'B')
    put(g, [(19, 5), (20, 5), (24, 5), (25, 5), (18, 5), (26, 5)], 'B')
    put(g, [(18, 13), (19, 13), (25, 13), (26, 13), (20, 4), (24, 4)], 'B')
    put(g, [(22, 8), (22, 10)], 'o')
    put(g, [(20, 7), (24, 7), (20, 11), (24, 11)], 'a')

    # head: heavy jaw, tusks, black mane
    rect(g, 10, 4, 16, 13, 's')
    rect(g, 11, 5, 15, 12, 'S')
    rect(g, 10, 2, 16, 4, 'h')
    rect(g, 9, 4, 10, 10, 'h')
    rect(g, 16, 4, 17, 10, 'h')
    put(g, [(11, 1), (12, 1), (14, 1), (15, 1), (13, 0)], 'h')
    put(g, [(12, 6), (13, 6), (14, 6), (11, 7), (15, 7)], 'E')
    rect(g, 11, 10, 15, 12, 'S')
    put(g, [(11, 8), (15, 8)], 't')
    put(g, [(12, 11), (14, 11)], 'T')
    put(g, [(10, 9), (16, 9)], 'T')
    # mane
    put(g, [(8, 6), (8, 8), (9, 5), (9, 7), (18, 6), (18, 8), (17, 5), (17, 7)], 'h')

    pal = "{ K: '#0d0b08', s: '#6d8a3c', S: '#88a850', t: '#4d6526', h: '#141210', " \
          "A: '#4a3a26', a: '#6a5238', o: '#c9a94a', k: '#2e2116', d: '#3a2a1c', " \
          "g: '#3f5a20', E: '#ffd24a', T: '#f2ecd8', B: '#8fa2b4' }"
    return check(g), pal


def js_block(name, grid, pal, w, h, extra=''):
    rows = ',\n'.join("        '%s'" % ''.join(r) for r in grid)
    return ("    %s: {\n      w: %d, h: %d%s,\n      pal: %s,\n      rows: [\n%s\n      ]\n    }"
            % (name, w, h, extra, pal, rows))


illidan_grid, illidan_pal = illidan()
lich_grid, lich_pal = lichking()
garrosh_grid, garrosh_pal = garrosh()

for grid, pal in ((illidan_grid, illidan_pal), (lich_grid, lich_pal), (garrosh_grid, garrosh_pal)):
    grid[:] = outline(grid)

path = '/workspace/azeroth-survivors/game.js'
s = open(path).read()

# hero sprite
hero_rows = ',\n'.join("    '%s'" % ''.join(r) for r in illidan_grid)
hero_js = ("  var HERO_SPRITE = [\n%s\n  ];\n  var HERO_W = %d;\n  var HERO_H = %d;\n  var HERO_PAL = %s;\n"
           % (hero_rows, len(illidan_grid[0]), len(illidan_grid), illidan_pal))
start = s.index('  var HERO_SPRITE = [')
end = s.index('  var EVO_ARM', start) if '  var EVO_ARM' in s[start:start + 9000] else None
if end is None:
    m = re.search(r"\n  var [A-Z_]+ = ", s[start + 20:])
    end = start + 20 + m.start() + 1
s = s[:start] + hero_js + s[end:]
print('hero written', len(illidan_grid[0]), 'x', len(illidan_grid))

# npc sprites
npcs = js_block('lichking', lich_grid, lich_pal, len(lich_grid[0]), len(lich_grid))
npcs += ',\n' + js_block('garrosh', garrosh_grid, garrosh_pal, len(garrosh_grid[0]), len(garrosh_grid))
start = s.index('  var HUB_NPC_ART = {')
end = s.index('\n  };', start) + len('\n  };')
s = s[:start] + '  var HUB_NPC_ART = {\n' + npcs + '\n  };' + s[end:]
open(path, 'w').write(s)
print('npcs written', len(lich_grid[0]), 'x', len(lich_grid))
