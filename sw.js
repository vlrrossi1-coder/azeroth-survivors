const CACHE = 'azeroth-survivors-v89';
const ASSETS = ['./', './index.html', './game.js', './assets/icons/abilities/glaive.png', './assets/icons/abilities/fireball.png', './assets/icons/abilities/whirlwind.png', './assets/icons/abilities/holynova.png', './assets/icons/abilities/chain.png', './assets/icons/abilities/shadow.png', './assets/icons/abilities/conse.png', './assets/icons/weapons/wglaive.png', './assets/icons/weapons/wchaos.png', './assets/icons/weapons/wflame.png', './assets/icons/weapons/wmoon.png', './assets/icons/weapons/wvoid.png', './assets/icons/weapons/wsoul.png', './assets/icons/weapons/wlight.png', './assets/icons/passives/might.png', './assets/icons/passives/haste.png', './assets/icons/passives/area.png', './assets/icons/passives/velocity.png', './assets/icons/passives/magnet.png', './assets/icons/passives/armor.png', './assets/icons/passives/vitality.png', './assets/icons/passives/wisdom.png', './assets/icons/passives/regen.png', './assets/icons/evolutions/evo_glaive.png', './assets/icons/evolutions/evo_fireball.png', './assets/icons/evolutions/evo_whirlwind.png', './assets/icons/evolutions/evo_holynova.png', './assets/icons/evolutions/evo_chain.png', './assets/icons/evolutions/evo_shadow.png', './assets/icons/evolutions/evo_conse.png', './assets/icons/icons.js', './hero.png',
  './assets/icons/relics/r_ago.png',
  './assets/icons/relics/r_braciere.png',
  './assets/icons/relics/r_calice.png',
  './assets/icons/relics/r_campana.png',
  './assets/icons/relics/r_catene.png',
  './assets/icons/relics/r_corona.png',
  './assets/icons/relics/r_cuore.png',
  './assets/icons/relics/r_lama.png',
  './assets/icons/relics/r_moneta.png',
  './assets/icons/relics/r_occhio.png',
  './assets/icons/relics/r_piuma.png',
  './assets/icons/relics/r_polvere.png',
  './assets/icons/relics/r_pozzo.png',
  './assets/icons/relics/r_scheggia.png',
  './assets/icons/relics/r_scia.png',
  './assets/icons/relics/r_seme.png',
  './assets/icons/relics/r_specchio.png',
  './assets/icons/relics/r_teschio.png',
  './assets/icons/relics/r_vena.png',
  './assets/icons/relics/r_zanna.png',
  './assets/sprites/hero_illidan.png', './assets/sprites/hero_illidan_96.png',
  './assets/sprites/hero_illidan_62.png', './assets/npc/lichking.png', './assets/npc/garrosh.png',
  './assets/npc/lichking_anim.png', './assets/npc/garrosh_anim.png',
  './assets/enemies/footman.png', './assets/enemies/grunt.png',
  './assets/enemies/sentinel.png', './assets/enemies/rifleman.png', './assets/enemies/kirintor.png',
  './assets/enemies/druid.png', './assets/enemies/priest.png', './assets/enemies/huntress.png',
  './assets/enemies/maiev.png', './assets/enemies/tyrande.png', './assets/enemies/jaina.png',
  './assets/enemies/treant.png', './assets/enemies/elemental.png',
  './assets/enemies/knight.png', './assets/enemies/paladin.png',
  './assets/enemies/malfurion.png', './assets/enemies/thrall.png', './assets/enemies/varian.png',
  './assets/enemies/uther.png', './assets/enemies/anduin.png', './assets/enemies/khadgar.png',
  './assets/enemies/velen.png', './assets/enemies/aman.png',
  './assets/enemies/imp.png', './assets/enemies/geist.png', './assets/enemies/bogbeast.png',
  './assets/enemies/xavius.png', './assets/enemies/xavius_anim.png',
  './assets/enemies/xavius_atk.png',
  './assets/enemies/sylvanas.png', './assets/enemies/sylvanas_anim.png',
  './assets/enemies/sylvanas_atk.png',
  './assets/enemies/grommash.png', './assets/enemies/grommash_anim.png',
  './assets/enemies/grommash_atk.png',
  './assets/enemies/maiev_anim.png',
  './assets/enemies/tyrande_anim.png',
  './assets/enemies/malfurion_anim.png',
  './assets/enemies/jaina_anim.png',
  './assets/enemies/thrall_anim.png',
  './assets/enemies/varian_anim.png',
  './assets/enemies/uther_anim.png',
  './assets/enemies/anduin_anim.png',
  './assets/enemies/khadgar_anim.png',
  './assets/enemies/velen_anim.png',
  './assets/enemies/aman_anim.png',
  './assets/enemies/maiev_atk.png', './assets/enemies/tyrande_atk.png',
  './assets/enemies/malfurion_atk.png', './assets/enemies/jaina_atk.png',
  './assets/enemies/thrall_atk.png', './assets/enemies/varian_atk.png',
  './assets/enemies/uther_atk.png', './assets/enemies/anduin_atk.png',
  './assets/enemies/khadgar_atk.png', './assets/enemies/velen_atk.png',
  './assets/enemies/xavius_atk.png', './assets/enemies/aman_atk.png',
  './assets/enemies/footman_walk.png',
  './assets/ui/plate.png',
  './assets/ui/plate_gold.png',
  './assets/ui/plate_thin.png',
  './assets/ui/plate_thin_gold.png',
  './assets/ui/rail.png',
  './assets/ui/rail_hud.png',
  './assets/ui/ornament.png',
  './assets/enemies/grunt_walk.png',
  './assets/enemies/sentinel_walk.png',
  './assets/enemies/rifleman_walk.png',
  './assets/enemies/kirintor_walk.png',
  './assets/enemies/druid_walk.png',
  './assets/enemies/priest_walk.png',
  './assets/enemies/huntress_walk.png',
  './assets/enemies/knight_walk.png',
  './assets/enemies/paladin_walk.png',
  './assets/enemies/treant_walk.png',
  './assets/enemies/elemental_walk.png',
  './assets/enemies/imp_walk.png',
  './assets/enemies/geist_walk.png',
  './assets/enemies/bogbeast_walk.png',
  './assets/enemies/footman_atk.png',
  './assets/enemies/grunt_atk.png',
  './assets/enemies/sentinel_atk.png',
  './assets/enemies/rifleman_atk.png',
  './assets/enemies/kirintor_atk.png',
  './assets/enemies/druid_atk.png',
  './assets/enemies/priest_atk.png',
  './assets/enemies/huntress_atk.png',
  './assets/enemies/knight_atk.png',
  './assets/enemies/paladin_atk.png',
  './assets/enemies/treant_atk.png',
  './assets/enemies/elemental_atk.png',
  './assets/enemies/imp_atk.png',
  './assets/enemies/geist_atk.png',
  './assets/enemies/bogbeast_atk.png',
  './assets/weapons/wglaive.png', './assets/weapons/wglaive_56.png',
  './assets/weapons/wchaos.png', './assets/weapons/wchaos_56.png',
  './assets/weapons/wflame.png', './assets/weapons/wflame_56.png',
  './assets/weapons/wmoon.png', './assets/weapons/wmoon_56.png',
  './assets/weapons/wvoid.png', './assets/weapons/wvoid_56.png',
  './assets/weapons/wsoul.png', './assets/weapons/wsoul_56.png',
  './assets/weapons/wlight.png', './assets/weapons/wlight_56.png',
  './assets/hub/fountain.png', './assets/hub/gate.png', './assets/hub/throne.png',
  './assets/hub/armory.png', './assets/hub/statue.png', './assets/hub/brazier.png',
  './assets/hub/torch.png', './assets/hub/codex.png',
  './assets/hub/banner.png', './assets/hub/crate.png', './assets/hub/barrel.png',
  './assets/hub/crystal.png', './assets/hub/trophy.png', './assets/hub/vine.png',
  './assets/hub/rug.png',
  './assets/hub/tile_floor0.png', './assets/hub/tile_floor1.png', './assets/hub/tile_floor2.png',
  './assets/hub/tile_floor3.png', './assets/hub/tile_floor4.png', './assets/hub/tile_floor5.png',
  './assets/hub/tile_path0.png', './assets/hub/tile_path1.png', './assets/hub/tile_path2.png',
  './assets/hub/tile_brick0.png', './assets/hub/tile_brick1.png',
  './assets/sprites/hero_anim.png',
  './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const fresh = req.mode === 'navigate' || url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.html') || url.pathname === self.registration.scope;

  if (fresh) {
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
