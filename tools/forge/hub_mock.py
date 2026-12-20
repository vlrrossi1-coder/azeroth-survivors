"""Compose a 1:1 mock of the Crossroads from the hub data and the forged props.

The sandbox canvas is a mock, so this is the closest thing to a screenshot: real
prop PNGs at the coordinates the game uses, over a hint of the floor tiles.
"""

import json
import os
import re
import sys

from PIL import Image, ImageDraw

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
GAME = os.path.join(ROOT, 'game.js')

DRAWN = {
    'fountain': (112, 72), 'gate': (128, 116), 'throne': (112, 124), 'armory': (124, 112),
    'statue': (92, 124), 'brazier': (36, 50), 'torch': (26, 54), 'codex': (84, 80),
    'banner': (36, 60), 'crate': (30, 30), 'barrel': (28, 34), 'crystal': (34, 44),
    'trophy': (30, 52), 'vine': (30, 58), 'rug': (96, 152),
}
OY = {'rug': 72}

PROP_NATIVE = {}
for key in DRAWN:
    PROP_NATIVE[key] = Image.open(os.path.join(ROOT, 'assets', 'hub', key + '.png')).convert('RGBA')


def parse():
    src = open(GAME).read()
    st = src.index('var HUB_STATIONS = [')
    en = src.index('var HUB_SOLIDS')
    block = src[st:en]
    rows = re.findall(r"\{ kind: '(\w+)', x: (\d+), y: (\d+) \}", block)
    stations = re.findall(
        r"\{ id: '(\w+)', icon: '\w+', name: '[^']*', kind: '(\w+)',.*?x: (\d+), y: (\d+),.*?npc: '(\w+)'",
        block, re.S)
    decor = [(k, int(x), int(y)) for k, x, y in rows]
    return [(s[1], int(s[2]), int(s[3]), s[4]) for s in stations], decor


def main(out, zoom=2):
    stations, decor = parse()
    W, H = 600, 980
    img = Image.new('RGBA', (W, H), (7, 9, 15, 255))
    d = ImageDraw.Draw(img)
    tile = 46
    for ty in range(0, H, tile):
        for tx in range(0, W, tile):
            c = '#161a26' if ((tx // tile) + (ty // tile)) % 2 else '#10141d'
            d.rectangle([tx, ty, tx + tile - 1, ty + tile - 1], fill=c)
    d.rectangle([54, 54, W - 54, H - 54], outline='#2a3040', width=3)

    items = []
    for kind, x, y, npc in stations:
        items.append((y, 'prop', kind, x, y))
        if npc:
            items.append((y + 1, 'npc', npc, x, y))
    for kind, x, y in decor:
        if kind == 'rug':
            w, h = DRAWN['rug']
            im = PROP_NATIVE['rug'].resize((w, h), Image.LANCZOS)
            img.alpha_composite(im, (int(x - w / 2), int(y - h + 5 + OY['rug'])))
        elif kind in DRAWN:
            items.append((y, 'prop', kind, x, y))
    items.sort()

    for _, what, key, x, y in items:
        if what == 'prop':
            w, h = DRAWN[key]
            im = PROP_NATIVE[key].resize((w, h), Image.LANCZOS)
            img.alpha_composite(im, (int(x - w / 2), int(y - h + 5 + OY.get(key, 0))))
        else:
            im = Image.open(os.path.join(ROOT, 'assets', 'npc', key + '.png')).convert('RGBA')
            hh = 124
            ww = int(round(hh * im.width / im.height))
            im = im.resize((ww, hh), Image.LANCZOS)
            img.alpha_composite(im, (int(x - ww / 2), int(y - hh + 8)))

    hero = Image.open(os.path.join(ROOT, 'assets', 'sprites', 'hero_illidan.png')).convert('RGBA')
    hh = 96
    ww = int(round(hh * hero.width / hero.height))
    hero = hero.resize((ww, hh), Image.LANCZOS)
    img.alpha_composite(hero, (int(226 - ww / 2), int(604 - hh + 6)))

    bg = Image.new('RGB', img.size, '#080a10')
    bg.paste(img, (0, 0), img)
    bg.save(out)
    big = bg.resize((bg.width * zoom, bg.height * zoom), Image.NEAREST)
    big.crop((0, 0, big.width, big.height // 2)).save(out.replace('.png', '-top.png'))
    big.crop((0, big.height // 2, big.width, big.height)).save(out.replace('.png', '-bottom.png'))
    print(out, bg.size)


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else '/tmp/hub_mock.png')
