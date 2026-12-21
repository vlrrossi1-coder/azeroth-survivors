"""Idle animation for the two Crossroads vendors.

Same technique as the protagonist: the generator is called once per pose and the
head and torso layers shift by whole pixels, so the figure breathes instead of
being a frozen picture. Four frames, 128 px each, on a single strip.
"""

import json
import os

import arthas
import garrosh

FRAME = 128
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'assets', 'npc')
POSES = [0.0, -0.8, 0.0, 0.9]
BUILDERS = {'lichking': arthas.build, 'garrosh': garrosh.build}


def main():
    from PIL import Image
    os.makedirs(OUT, exist_ok=True)
    meta = {'frame': FRAME, 'cols': len(POSES), 'fps': 3, 'sheets': {}}
    for key, build in BUILDERS.items():
        sheet = Image.new('RGBA', (FRAME * len(POSES), FRAME), (0, 0, 0, 0))
        for i, bob in enumerate(POSES):
            art = build(FRAME, pose={'bob': bob})
            sheet.paste(art.image(), (i * FRAME, 0))
        name = key + '_anim.png'
        sheet.save(os.path.join(OUT, name))
        meta['sheets'][key] = name
        build(FRAME, pose={'bob': 0.0}).image().save(os.path.join(OUT, key + '.png'))
        print(name, sheet.size)
    with open(os.path.join(OUT, 'npc_anim.json'), 'w') as fh:
        json.dump(meta, fh, indent=2)
        fh.write('\n')


if __name__ == '__main__':
    main()
