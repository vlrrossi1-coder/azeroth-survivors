#!/usr/bin/env python3
"""Reference-driven vendor sprites: brown Garrosh, seated Lich King, Moonwell."""
import shutil

W, H = 26, 31
OUTLINE = 'K'


def blank():
    return [['.'] * W for _ in range(H)]


def rect(g, x0, y0, x1, y1, ch):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            if 0 <= x < W and 0 <= y < H:
                g[y][x] = ch


def shade(g, x0, y0, x1, y1, src, dst):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            if g[y][x] == src:
                g[y][x] = dst


def put(g, pts, ch):
    for x, y in pts:
        if 0 <= x < W and 0 <= y < H:
            g[y][x] = ch


def outline(g):
    out = [row[:] for row in g]
    for y in range(H):
        for x in range(W):
            if g[y][x] in ('.', OUTLINE):
                continue
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = x + dx, y + dy
                if nx < 0 or ny < 0 or nx >= W or ny >= H or g[ny][nx] == '.':
                    out[y][x] = OUTLINE
                    break
    return out


def garrosh():
    g = blank()
    # head: brown mag'har skin, black topknot, heavy jaw
    rect(g, 8, 2, 17, 11, 'S')
    rect(g, 8, 2, 17, 5, 'H')
    rect(g, 11, 0, 14, 2, 'H')
    g[0][12] = 'H'; g[0][13] = 'H'
    rect(g, 7, 5, 7, 9, 'H')
    rect(g, 18, 5, 18, 9, 'H')
    g[5][10] = 'E'; g[5][11] = 'E'
    g[5][14] = 'E'; g[5][15] = 'E'
    g[4][12] = 'h'; g[4][13] = 'h'
    rect(g, 11, 8, 14, 8, 'K')
    g[9][10] = 'T'; g[9][15] = 'T'
    rect(g, 9, 10, 16, 11, 's')
    # neck
    rect(g, 11, 12, 14, 13, 's')
    # massive spiked pauldrons with bone spikes
    rect(g, 4, 12, 21, 16, 'M')
    put(g, [(5, 11), (6, 10), (7, 11), (18, 11), (19, 10), (20, 11)], 'B')
    put(g, [(6, 16), (19, 16)], 'G')
    # torso: bare chest with straps
    rect(g, 8, 15, 17, 24, 'S')
    rect(g, 8, 18, 17, 19, 'C')
    rect(g, 10, 15, 10, 24, 'C')
    rect(g, 15, 15, 15, 24, 'C')
    rect(g, 8, 25, 17, 26, 'C')
    rect(g, 12, 25, 13, 26, 'G')
    # arms
    rect(g, 5, 17, 7, 25, 'S')
    rect(g, 18, 17, 20, 25, 'S')
    rect(g, 4, 19, 7, 22, 'C')
    rect(g, 18, 19, 21, 22, 'C')
    rect(g, 4, 23, 7, 26, 'M')
    rect(g, 18, 23, 21, 26, 'M')
    put(g, [(5, 27), (6, 27), (19, 27), (20, 27)], 'S')
    # legs
    rect(g, 7, 27, 11, 29, 'c')
    rect(g, 14, 27, 18, 29, 'c')
    shade(g, 16, 2, 17, 11, 'S', 's')
    shade(g, 16, 15, 17, 24, 'S', 's')
    shade(g, 4, 13, 21, 15, 'M', 'm')
    return outline(g)


def lich_seated():
    g = blank()
    # Frostmourne planted at his left, blade up
    rect(g, 2, 10, 3, 28, 'I')
    rect(g, 1, 14, 4, 15, 'M')
    rect(g, 0, 27, 5, 28, 'm')
    put(g, [(2, 9), (3, 9)], 'G')
    put(g, [(2, 22), (3, 22), (2, 6), (3, 6)], 'G')
    # helm dome, spiked crown, glowing visor
    rect(g, 9, 1, 16, 10, 'M')
    rect(g, 10, 2, 15, 3, 'm')
    put(g, [(8, 2), (7, 1), (8, 0), (17, 2), (18, 1), (17, 0)], 'I')
    rect(g, 9, 5, 16, 8, 'K')
    g[6][11] = 'E'; g[6][12] = 'E'
    g[6][14] = 'E'; g[6][15] = 'E'
    rect(g, 10, 9, 15, 9, 'm')
    # huge spiked pauldrons, wider than the torso
    rect(g, 5, 11, 20, 15, 'M')
    put(g, [(5, 10), (6, 9), (7, 10), (19, 10), (20, 9), (21, 10)], 'I')
    rect(g, 5, 15, 5, 17, 'm')
    rect(g, 20, 15, 20, 17, 'm')
    # chest plate with a frozen gem
    rect(g, 8, 14, 17, 23, 'I')
    rect(g, 10, 16, 15, 22, 'M')
    rect(g, 12, 18, 13, 21, 'G')
    # forearms resting on the armrests
    rect(g, 6, 16, 8, 23, 'M')
    rect(g, 17, 16, 19, 23, 'M')
    rect(g, 5, 24, 9, 25, 'm')
    rect(g, 16, 24, 20, 25, 'm')
    # seated legs: broad thighs, shins down to the floor
    rect(g, 6, 25, 12, 27, 'I')
    rect(g, 13, 25, 19, 27, 'I')
    rect(g, 6, 28, 10, 30, 'i')
    rect(g, 15, 28, 19, 30, 'i')
    shade(g, 16, 1, 17, 10, 'M', 'm')
    shade(g, 16, 14, 17, 23, 'I', 'i')
    return outline(g)


GARROSH_PAL = ("{ K: '#120d09', S: '#a5622c', s: '#7d451c', H: '#171310', h: '#0a0806',\n"
               "        C: '#8f2222', c: '#541111', M: '#4a5160', m: '#282e39', G: '#c9a94a',\n"
               "        B: '#d8cdb4', T: '#f0ecd8', E: '#ffd24a' }")
LICH_PAL = ("{ K: '#070b11', M: '#4a5c70', m: '#26313f', I: '#9ec6e2', i: '#5a7c96',\n"
            "        G: '#7fe8ff', E: '#e6feff' }")


def to_js(name, grid, pal, w, h):
    rows = ',\n'.join("        '%s'" % ''.join(r) for r in grid)
    return ("    %s: {\n      w: %d, h: %d,\n      pal: %s,\n      rows: [\n%s\n      ]\n    }"
            % (name, w, h, pal, rows))


s = open('/workspace/azeroth-survivors/game.js').read()
start = s.index('  var HUB_NPC_ART = {')
end = s.index('  var npcCanvas = {};')
block = ('  var HUB_NPC_ART = {\n'
         + to_js('garrosh', garrosh(), GARROSH_PAL, W, H) + ',\n'
         + to_js('lichking', lich_seated(), LICH_PAL, W, H) + '\n  };\n\n')
s = s[:start] + block + s[end:]
shutil.copyfile('/workspace/azeroth-survivors/game.js', '/tmp/game_backup.js')
open('/workspace/azeroth-survivors/game.js', 'w').write(s)
print('vendors regenerated from references')
