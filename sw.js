// Offline-Cache: App-Dateien und CDN-Bibliotheken
const CACHE = 'hybrid-v8';
const LOCAL = ['./', 'index.html', 'food.js', 'foods.json', 'manifest.json', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const CDN = [
  'https://cdn.tailwindcss.com/3.4.17',
  'https://cdn.jsdelivr.net/npm/lucide@0.468.0/dist/umd/lucide.min.js',
  'https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(LOCAL.map(u => new Request(u, { cache: 'reload' })));
    await Promise.all(CDN.map(async u => c.put(u, await fetch(u, { mode: 'no-cors' }))));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('hybrid-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const isCdn = CDN.includes(req.url);
  if (!isCdn && new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req, { ignoreSearch: !isCdn });
    // App-Dateien nie ungeprüft aus dem Browser-Cache nehmen, sonst kommen Updates verspätet an
    const net = fetch(req, isCdn ? {} : { cache: 'no-cache' }).then(res => {
      if (res.ok || res.type === 'opaque') c.put(req, res.clone());
      return res;
    });
    // Bibliotheken sind versioniert: Cache zuerst. App-Dateien: Netz zuerst, damit Updates ankommen.
    if (isCdn) return hit || net;
    return net.catch(() => hit || c.match('index.html'));
  })());
});
