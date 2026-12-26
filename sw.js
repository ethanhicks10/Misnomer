// Lets Misnomer open with no signal. Online, always use the newest files and
// keep a copy; offline (or if the network stalls), use the saved copy.
// If you add a file the game needs, list it in FILES.
const CACHE = 'misnomer';
const FILES = ['./', 'style.css', 'bank.js', 'game.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-180.png'];
const STALL_MS = 4000;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: 'no-cache' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const fresh = fetch(request.url, { cache: 'no-cache' }).then(async response => {
    if (response.ok) await (await caches.open(CACHE)).put(request.url, response.clone());
    return response;
  });
  event.waitUntil(fresh.catch(() => {}));
  event.respondWith((async () => {
    const saved = await caches.match(request.url, { ignoreSearch: true });
    if (!saved) return fresh;
    const stalled = new Promise(resolve => setTimeout(resolve, STALL_MS, saved));
    return Promise.race([fresh.catch(() => saved), stalled]);
  })());
});
