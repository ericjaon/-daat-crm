// DAAT Blueprint™ CRM — Service Worker
// Caches all app files so it works fully offline after first load.

const CACHE = 'daat-crm-v1';
const ASSETS = [
  './',
  './daat-blueprint-dashboard.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
];

// Install: cache everything
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Activate: clear old caches
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: serve from cache, fall back to network
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});
