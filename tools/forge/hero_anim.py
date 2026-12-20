"""Illidan's animation sheet: idle, walk and attack, posed by the same generator.

Each frame is one call to illidan.build() with a pose dict that shifts the wings,
the two legs, the arms with their warglaives, the torso and the head. The sheet is
six columns by three rows of 64 px frames, which is the size the game draws.
"""

import json
import math
import os

import illidan

FRAME = 64
COLS = 6
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'assets', 'sprites')


def idle_pose(i):
    beat = [0.0, -1.0, 0.0, 1.2][i % 4]
    wing = [0.0, -1.8, 0.0, 1.6][i % 4]
    return {'bob': beat, 'wing': wing, 'armA': beat * 0.6, 'armB': beat * 0.6}


def walk_pose(i):
    t = i / float(COLS)
    swing = math.sin(t * math.tau)
    lift = math.cos(t * math.tau)
    bob = -1.4 * abs(swing)
    return {
        'legA': -3.6 * swing - 0.6,
        'legB': 3.6 * swing - 0.6,
        'legAx': -1.4 * lift,
        'legBx': 1.4 * lift,
        'bob': bob,
        'wing': -2.0 * swing,
        'armA': 2.4 * swing,
        'armB': -2.4 * swing,
    }


ATTACK = [
    {'armA': -3.4, 'armB': -2.4, 'bob': 0.0, 'wing': 3.0, 'legA': 1.4, 'legB': 1.4},
    {'armA': -8.0, 'armB': -6.0, 'bob': -1.6, 'wing': 5.4, 'legA': 1.1, 'legB': 1.1},
    {'armA': -10.2, 'armB': -7.6, 'bob': -2.0, 'wing': 4.2, 'legA': 0.5, 'legB': 0.5},
    {'armA': 5.8, 'armB': 4.0, 'bob': 1.8, 'wing': -2.6, 'legA': -1.1, 'legB': -1.1},
    {'armA': 9.2, 'armB': 6.6, 'bob': 2.4, 'wing': -4.6, 'legA': -1.8, 'legB': -1.8},
    {'armA': 3.4, 'armB': 2.6, 'bob': 0.7, 'wing': -1.8, 'legA': -0.5, 'legB': -0.5},
]

ROWS = [
    {'id': 'idle', 'count': 4, 'fps': 4},
    {'id': 'walk', 'count': 6, 'fps': 10},
    {'id': 'attack', 'count': 6, 'fps': 27},
]


def poses():
    frames = []
    for i in range(4):
        frames.append(('idle', idle_pose(i)))
    for i in range(6):
        frames.append(('walk', walk_pose(i)))
    for p in ATTACK:
        frames.append(('attack', dict(p)))
    return frames


def build_sheet(native=FRAME):
    from PIL import Image
    sheet = Image.new('RGBA', (native * COLS, native * len(ROWS)), (0, 0, 0, 0))
    layout = {}
    for row, info in enumerate(ROWS):
        layout[info['id']] = {'y': row, 'count': info['count'], 'fps': info['fps']}
    idx = {'idle': 0, 'walk': 0, 'attack': 0}
    for state, pose in poses():
        col = idx[state]
        idx[state] += 1
        art = illidan.build(native=native, pose=pose)
        sheet.paste(art.image(), (col * native, layout[state]['y'] * native))
    return sheet, layout


def main():
    os.makedirs(OUT, exist_ok=True)
    sheet, layout = build_sheet()
    png = os.path.join(OUT, 'hero_anim.png')
    sheet.save(png)
    meta = {'frame': FRAME, 'cols': COLS, 'rows': layout}
    with open(os.path.join(OUT, 'hero_anim.json'), 'w') as fh:
        json.dump(meta, fh, indent=2)
        fh.write('\n')
    print(png, sheet.size, json.dumps(layout))


if __name__ == '__main__':
    main()
