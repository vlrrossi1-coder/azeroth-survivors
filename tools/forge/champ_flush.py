"""Write the ten champion sprites into assets/enemies from their builders."""

import os

import bosses
import bosses2
import bosses3
import maiev

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'assets', 'enemies')
NATIVE = 192

SOURCES = {
    'maiev': lambda: maiev.build(NATIVE),
    'tyrande': lambda: bosses.build('tyrande', NATIVE),
    'jaina': lambda: bosses.build('jaina', NATIVE),
    'malfurion': lambda: bosses2.build('malfurion', NATIVE),
    'thrall': lambda: bosses2.build('thrall', NATIVE),
    'varian': lambda: bosses2.build('varian', NATIVE),
    'uther': lambda: bosses3.build('uther', NATIVE),
    'anduin': lambda: bosses3.build('anduin', NATIVE),
    'khadgar': lambda: bosses3.build('khadgar', NATIVE),
    'velen': lambda: bosses3.build('velen', NATIVE),
}


def main():
    os.makedirs(OUT, exist_ok=True)
    for key, fn in SOURCES.items():
        art = fn()
        path = os.path.join(OUT, key + '.png')
        art.save(path)
        print(key, art.image().size, 'colors:', art.colors_used())


if __name__ == '__main__':
    main()
