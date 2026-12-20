#!/usr/bin/env python3
"""Downloads the WoW icon set locally, validates every file and writes a registry.

Every icon is fetched from the Wowhead/Zamimg CDN once, verified (HTTP status,
JPEG signature, decodable header, dimensions, byte size, sha256) and written to
assets/icons/<category>/<id>.jpg. Nothing is loaded from a CDN at runtime.
"""
import hashlib
import json
import os
import struct
import sys
import urllib.error
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://wow.zamimg.com/images/wow/icons/large/'
FALLBACK_BASES = ['https://wow.zamimg.com/images/wow/icons/medium/']

MANIFEST = {
    'abilities': {
        'glaive': 'ability_demonhunter_throwglaive',
        'fireball': 'spell_fire_fireball02',
        'whirlwind': 'ability_whirlwind',
        'holynova': 'spell_holy_holynova',
        'chain': 'spell_nature_chainlightning',
        'shadow': 'spell_shadow_shadowbolt',
        'conse': 'spell_holy_innerfire',
    },
    'weapons': {
        'glaive': 'inv_weapon_glave_01',
        'chaos': 'inv_sword_2h_ashbringer_corrupt',
        'flame': 'inv_staff_13',
        'moon': 'inv_weapon_shortblade_05',
        'void': 'inv_misc_book_11',
        'soul': 'inv_staff_31',
        'light': 'inv_hammer_04',
    },
    'passives': {
        'might': 'spell_nature_strength',
        'haste': 'ability_warrior_flurry',
        'area': 'spell_arcane_blast',
        'velocity': 'ability_rogue_sprint',
        'magnet': 'spell_arcane_blink',
        'armor': 'inv_shield_06',
        'vitality': 'spell_holy_wordfortitude',
        'wisdom': 'spell_holy_magicalsentry',
        'regen': 'spell_nature_rejuvenation',
    },
    'evolutions': {
        'glaive': 'ability_demonhunter_bladedance',
        'fireball': 'spell_fire_meteorstorm',
        'whirlwind': 'ability_warrior_bladestorm',
        'holynova': 'spell_holy_divinehymn',
        'chain': 'spell_nature_lightningoverload',
        'shadow': 'spell_shadow_seedofdestruction',
        'conse': 'spell_holy_holysmite',
    },
}

# used when the requested art is missing on the CDN
ALTERNATIVES = {
    'ability_warrior_flurry': ['ability_warrior_flurry', 'spell_nature_bloodlust', 'ability_hunter_rapidkilling'],
    'inv_weapon_glave_01': ['inv_weapon_glaive_01', 'inv_glaive_1h_demonhunter_b_01'],
    'inv_sword_2h_ashbringer_corrupt': ['inv_sword_2h_ashbringercorrupt', 'inv_sword_2h_ashbringer'],
    'inv_staff_31': ['inv_staff_31', 'inv_staff_29', 'inv_staff_15'],
    'inv_hammer_04': ['inv_hammer_04', 'inv_hammer_07', 'inv_mace_2h_hammer_02'],
    'inv_misc_book_11': ['inv_misc_book_11', 'inv_misc_book_10', 'inv_misc_book_06'],
    'inv_staff_13': ['inv_staff_13', 'inv_staff_2h_eredar_b_01'],
    'inv_weapon_shortblade_05': ['inv_weapon_shortblade_05', 'inv_sword_1h_shortblade_05'],
    'inv_shield_06': ['inv_shield_06', 'inv_shield_04'],
    'spell_holy_innerfire': ['spell_holy_innerfire', 'spell_holy_searinglight'],
    'spell_holy_divinehymn': ['spell_holy_divinehymn', 'spell_holy_hymnofhope'],
    'spell_shadow_seedofdestruction': ['spell_shadow_seedofdestruction', 'spell_shadow_seedofcorruption'],
    'spell_nature_lightningoverload': ['spell_nature_lightningoverload', 'spell_nature_lightningbolt'],
    'spell_fire_meteorstorm': ['spell_fire_meteorstorm', 'spell_mage_meteor'],
    'ability_demonhunter_bladedance': ['ability_demonhunter_bladedance', 'ability_demonhunter_glavedance'],
    'spell_holy_holysmite': ['spell_holy_holysmite', 'spell_holy_holysmite03'],
}


def jpeg_size(data):
    i = 2
    while i < len(data) - 9:
        if data[i] != 0xFF:
            i += 1
            continue
        marker = data[i + 1]
        if marker in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
            h, w = struct.unpack('>HH', data[i + 5:i + 9])
            return w, h
        if marker in (0xD8, 0xD9) or 0xD0 <= marker <= 0xD7:
            i += 2
            continue
        seg = struct.unpack('>H', data[i + 2:i + 4])[0]
        i += 2 + seg
    return None


def fetch(name, bases):
    for base in bases:
        url = base + name + '.jpg'
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'azeroth-survivors-icon-fetch/1.0'})
            with urllib.request.urlopen(req, timeout=20) as res:
                status = res.status
                data = res.read()
        except urllib.error.HTTPError as exc:
            if exc.code == 404:
                continue
            raise
        except urllib.error.URLError:
            continue
        if status != 200 or len(data) < 600:
            continue
        if not (data[0] == 0xFF and data[1] == 0xD8 and data[2] == 0xFF):
            continue
        dims = jpeg_size(data)
        if not dims or dims[0] < 32 or dims[1] < 32:
            continue
        return {'url': url, 'bytes': data, 'w': dims[0], 'h': dims[1]}
    return None


def main():
    entries = []
    missing = []
    for category, items in MANIFEST.items():
        out_dir = os.path.join(ROOT, 'assets', 'icons', category)
        os.makedirs(out_dir, exist_ok=True)
        for icon_id, art in items.items():
            candidates = ALTERNATIVES.get(art, [art])
            if art not in candidates:
                candidates = [art] + candidates
            got = fetch(candidates[0] if len(candidates) == 1 else art, [BASE])
            if got:
                used = art
            else:
                got = None
                used = None
                for alt in candidates:
                    got = fetch(alt, [BASE] + FALLBACK_BASES)
                    if got:
                        used = alt
                        break
            if not got:
                missing.append({'category': category, 'id': icon_id, 'art': art})
                print('MISS %-12s %-34s %s' % (category, icon_id, art))
                continue
            rel = os.path.join('assets', 'icons', category, icon_id + '.jpg')
            with open(os.path.join(ROOT, rel), 'wb') as fh:
                fh.write(got['bytes'])
            entries.append({
                'id': icon_id,
                'category': category,
                'art': used,
                'file': rel.replace(os.sep, '/'),
                'source': got['url'],
                'bytes': len(got['bytes']),
                'width': got['w'],
                'height': got['h'],
                'sha256': hashlib.sha256(got['bytes']).hexdigest()[:16],
                'fallback': used != art,
            })
            print('  ok %-12s %-12s %-34s %5d B %dx%d' %
                  (category, icon_id, used, len(got['bytes']), got['w'], got['h']))

    registry = {
        'generatedBy': 'tools/fetch_icons.py',
        'upstream': BASE,
        'license': 'World of Warcraft artwork (c) Blizzard Entertainment, '
                   'served by the Wowhead/Zamimg CDN. Fan project use only: replace '
                   'these files with original art before any commercial release.',
        'count': len(entries),
        'icons': entries,
        'missing': missing,
    }
    os.makedirs(os.path.join(ROOT, 'assets', 'icons'), exist_ok=True)
    with open(os.path.join(ROOT, 'assets', 'icons', 'registry.json'), 'w') as fh:
        json.dump(registry, fh, indent=2)
        fh.write('\n')

    lines = ['# Icon provenance', '',
             'Every file in this folder comes from the Wowhead/Zamimg CDN and is',
             'World of Warcraft artwork (c) Blizzard Entertainment.', '',
             'The game ships them locally: nothing is requested from a CDN at runtime.',
             'These assets are for this fan project only. Replace them with original art',
             'before any commercial release.', '',
             '| category | id | art | file | size | sha256 |', '| --- | --- | --- | --- | --- | --- |']
    for e in entries:
        lines.append('| %s | %s | `%s` | `%s` | %d B | `%s` |' %
                     (e['category'], e['id'], e['art'], e['file'], e['bytes'], e['sha256']))
    if missing:
        lines += ['', '## Missing (needs manual substitution)', '']
        for m in missing:
            lines.append('- %s / %s (asked for `%s`)' % (m['category'], m['id'], m['art']))
    with open(os.path.join(ROOT, 'assets', 'icons', 'PROVENANCE.md'), 'w') as fh:
        fh.write('\n'.join(lines) + '\n')

    print('\n%d icons stored, %d missing -> assets/icons/registry.json' % (len(entries), len(missing)))
    return 1 if missing else 0


if __name__ == '__main__':
    sys.exit(main())
