#!/usr/bin/env python3
"""Replaces the hub scene block inside game.js with /tmp/hub_scene.js."""
import sys

GAME = '/workspace/azeroth-survivors/game.js'
SRC = sys.argv[1] if len(sys.argv) > 1 else '/tmp/hub_scene.js'

s = open(GAME).read()
src = open(SRC).read()

start = s.index('  // ===================================================================\n  //  IL CROCEVIA')
end = s.index('  function refreshEndlessButton() {')
s = s[:start] + src.rstrip() + '\n\n' + s[end:]
open(GAME, 'w').write(s)
print('hub block replaced:', len(src.splitlines()), 'lines')
