const CACHE = 'azeroth-survivors-v30';
const ASSETS = ['./', './index.html', './game.js', './assets/icons/icons.js', './hero.png',
  './assets/sprites/hero_illidan.png', './assets/sprites/hero_illidan_96.png',
  './assets/sprites/hero_illidan_62.png', './assets/npc/lichking.png', './assets/npc/garrosh.png',
  './assets/enemies/footman.png', './assets/enemies/grunt.png',
  './assets/enemies/sentinel.png', './assets/enemies/rifleman.png', './assets/enemies/kirintor.png',
  './assets/enemies/druid.png', './assets/enemies/priest.png', './assets/enemies/huntress.png',
  './assets/enemies/maiev.png',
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
