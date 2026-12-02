// My Plan — offline cache. Bump VERSION on every app update.
const VERSION = 'my-plan-v2';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png',
  './img/around-the-world-0.jpg',
  './img/around-the-world-1.jpg',
  './img/bent-over-row-0.jpg',
  './img/bent-over-row-1.jpg',
  './img/calf-raise-0.jpg',
  './img/calf-raise-1.jpg',
  './img/cat-cow-0.jpg',
  './img/cat-cow-1.jpg',
  './img/dumbbell-bicep-curl-0.jpg',
  './img/dumbbell-bicep-curl-1.jpg',
  './img/dumbbell-rdl-0.jpg',
  './img/dumbbell-rdl-1.jpg',
  './img/dumbbell-shoulder-press-0.jpg',
  './img/dumbbell-shoulder-press-1.jpg',
  './img/floor-press-0.jpg',
  './img/floor-press-1.jpg',
  './img/glute-bridge-0.jpg',
  './img/glute-bridge-1.jpg',
  './img/overhead-tricep-0.jpg',
  './img/overhead-tricep-1.jpg',
  './img/pushups-0.jpg',
  './img/pushups-1.jpg',
  './img/reverse-lunge-0.jpg',
  './img/reverse-lunge-1.jpg',
  './img/side-lateral-raise-0.jpg',
  './img/side-lateral-raise-1.jpg',
  './img/squat-to-chair-0.jpg',
  './img/squat-to-chair-1.jpg',
  './img/sumo-squat-0.jpg',
  './img/sumo-squat-1.jpg',
  './img/tricep-dips-0.jpg',
  './img/tricep-dips-1.jpg',
  './img/tricep-kickback-0.jpg',
  './img/tricep-kickback-1.jpg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('my-plan-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first (to get updates), cache when offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
