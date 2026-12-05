/* Making, Right. service worker. Versioned cache; data in localStorage/IndexedDB is never touched. */
const VERSION = '2.5.0';
const CACHE = 'print-tuner-' + VERSION;
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL);
    // First install only: take over now so the app works offline without a second visit.
    if (!self.registration.active) self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  const data = event.data;
  if (data === 'SKIP_WAITING' || (data && data.type === 'SKIP_WAITING')) self.skipWaiting();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(event.request, {ignoreSearch: true});
    if (cached) return cached;
    try {
      const res = await fetch(event.request);
      if (res && res.ok) await cache.put(event.request, res.clone());
      return res;
    } catch (err) {
      if (event.request.mode === 'navigate') {
        return (await cache.match('./index.html')) || (await cache.match('./'));
      }
      throw err;
    }
  })());
});
