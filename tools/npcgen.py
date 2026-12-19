#!/usr/bin/env python3
"""Generates the two crossroads vendor sprites into game.js.

Body parts are painted as rectangles, then an outline pass turns every filled
pixel that touches empty space into the outline colour, which keeps the
silhouette readable at 2x while staying reproducible.
"""
import shutil

W, H = 24, 30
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


def outline(g):
    out = [row[:] for row in g]
    for y in range(H):
        for x in range(W):
            if g[y][x] in ('.', OUTLINE):
                continue
            edge = False
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = x + dx, y + dy
                if nx < 0 or ny < 0 or nx >= W or ny >= H or g[ny][nx] == '.':
                    edge = True
            if edge:
                out[y][x] = OUTLINE
    return out


def garrosh():
    g = blank()
    rect(g, 7, 1, 16, 9, 'S')
    rect(g, 7, 1, 16, 3, 'H')
    rect(g, 6, 4, 6, 7, 'H')
    rect(g, 17, 4, 17, 7, 'H')
    g[2][7] = 'h'; g[2][16] = 'h'
    g[4][9] = 'E'; g[4][10] = 'E'
    g[4][13] = 'E'; g[4][14] = 'E'
    rect(g, 10, 6, 13, 6, 'K')
    g[7][10] = 'T'; g[7][13] = 'T'
    rect(g, 8, 8, 15, 8, 's')
    # neck
    rect(g, 10, 9, 13, 10, 'M')
    # shoulders
    rect(g, 5, 10, 18, 12, 'M')
    rect(g, 6, 9, 9, 9, 'M')
    rect(g, 14, 9, 17, 9, 'M')
    # torso
    rect(g, 6, 11, 17, 20, 'C')
    rect(g, 7, 12, 16, 13, 'M')
    rect(g, 9, 14, 14, 15, 'G')
    rect(g, 10, 16, 13, 18, 'c')
    rect(g, 11, 16, 12, 17, 'G')
    rect(g, 6, 19, 17, 20, 'c')
    # arms
    rect(g, 2, 13, 4, 20, 'M')
    rect(g, 19, 13, 21, 20, 'M')
    rect(g, 2, 21, 4, 22, 'S')
    rect(g, 19, 21, 21, 22, 'S')
    # legs
    rect(g, 6, 21, 9, 26, 'c')
    rect(g, 14, 21, 17, 26, 'c')
    rect(g, 6, 27, 9, 28, 'm')
    rect(g, 14, 27, 17, 28, 'm')
    shade(g, 15, 1, 16, 9, 'S', 's')
    shade(g, 16, 11, 17, 20, 'C', 'c')
    shade(g, 3, 13, 4, 20, 'M', 'm')
    return outline(g)


def lich():
    g = blank()
    # helm
    rect(g, 8, 1, 15, 9, 'M')
    rect(g, 9, 3, 14, 3, 'm')
    rect(g, 8, 5, 15, 7, 'K')
    g[6][10] = 'E'; g[6][11] = 'E'
    g[6][13] = 'E'
    rect(g, 7, 8, 16, 9, 'M')
    g[1][7] = 'G'; g[1][16] = 'G'
    g[2][6] = 'G'; g[2][17] = 'G'
    # shoulders with spikes
    rect(g, 5, 11, 18, 13, 'M')
    g[10][6] = 'I'; g[10][7] = 'I'; g[10][16] = 'I'; g[10][17] = 'I'
    g[9][6] = 'M'; g[9][17] = 'M'
    # torso
    rect(g, 6, 14, 17, 21, 'I')
    rect(g, 9, 15, 14, 20, 'M')
    rect(g, 10, 16, 13, 19, 'm')
    rect(g, 11, 17, 12, 18, 'G')
    # hips, legs, boots
    rect(g, 6, 22, 17, 23, 'm')
    rect(g, 6, 24, 9, 27, 'i')
    rect(g, 14, 24, 17, 27, 'i')
    rect(g, 6, 28, 9, 28, 'M')
    rect(g, 14, 28, 17, 28, 'M')
    # arms
    rect(g, 3, 14, 5, 21, 'M')
    rect(g, 18, 14, 20, 21, 'M')
    rect(g, 3, 22, 5, 23, 'i')
    rect(g, 18, 22, 20, 23, 'i')
    shade(g, 16, 14, 17, 21, 'I', 'i')
    shade(g, 4, 14, 5, 21, 'M', 'm')
    return outline(g)


def to_js(name, grid, pal):
    rows = ',\n'.join("        '%s'" % ''.join(r) for r in grid)
    return ("    %s: {\n      w: %d, h: %d,\n      pal: %s,\n      rows: [\n%s\n      ]\n    }"
            % (name, W, H, pal, rows))


GARROSH_PAL = ("{ K: '#0d1109', S: '#6d8a3c', s: '#4d6526', H: '#171714', h: '#0b0b09',\n"
               "        C: '#932323', c: '#541111', M: '#4d5360', m: '#2a2e37', G: '#c9a94a',\n"
               "        T: '#e8e8d8', E: '#ff7a4a' }")
LICH_PAL = ("{ K: '#080c12', M: '#4a5468', m: '#28303e', I: '#93bcd8', i: '#4d7088',\n"
            "        G: '#7fe8ff', E: '#e0fbff' }")

s = open('/workspace/azeroth-survivors/game.js').read()
start = s.index('  var HUB_NPC_ART = {')
end = s.index('  var npcCanvas = {};')
block = ('  var HUB_NPC_ART = {\n' + to_js('garrosh', garrosh(), GARROSH_PAL) + ',\n'
         + to_js('lichking', lich(), LICH_PAL) + '\n  };\n\n')
s = s[:start] + block + s[end:]
shutil.copyfile('/workspace/azeroth-survivors/game.js', '/tmp/game_backup.js')
open('/workspace/azeroth-survivors/game.js', 'w').write(s)
print('sprites regenerated')
for name, grid in (('garrosh', garrosh()), ('lichking', lich())):
    print(name)
    for r in grid:
        print('  ' + ''.join(r))
