// FOV Planner service worker: makes the installed app open instantly and keeps working with a weak signal at the site.
// - the page itself: network first (so an update is live as soon as it's uploaded), the saved copy when offline
// - map libraries (versioned CDN files) and icons: cache first
// - sky-survey tiles: cache first, the most recent ~600 kept, so recently viewed targets still show offline
// - weather forecast: network first, the last answer when offline
// Everything else (APIs, uploads, sync, AI) goes straight to the network.
const V = 'fovp-v1';
const PAGE = `${V}-page`, LIB = `${V}-lib`, TILE = `${V}-tiles`, WX = `${V}-wx`;
const TILE_MAX = 600;

self.addEventListener('install', (e) => {
  e.waitUntil(Promise.all([
    caches.open(PAGE).then((c) => c.addAll(['/', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png'])).catch(() => {}),
    // the sky map and satellite libraries, so the installed app also opens without a signal (same versions as index.html)
    caches.open(LIB).then((c) => c.addAll(['https://cdn.jsdelivr.net/npm/aladin-lite@3.8.2/dist/aladin.js',
      'https://cdnjs.cloudflare.com/ajax/libs/satellite.js/5.0.0/satellite.min.js'])).catch(() => {}),
  ]));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (!k.startsWith(V)) await caches.delete(k);   // old versions
    await self.clients.claim();
  })());
});

async function networkFirst(req, cacheName, key, ms = 5000) {
  const cache = await caches.open(cacheName);
  try {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms);
    const res = await fetch(req, { signal: ctl.signal }); clearTimeout(t);
    if (res.ok) cache.put(key || req, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(key || req);
    if (hit) return hit;
    throw err;
  }
}
async function cacheFirst(req, cacheName, max) {
  const cache = await caches.open(cacheName), hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) {   // never store opaque responses (they count heavily against the storage quota)
    await cache.put(req, res.clone());
    if (max) { const keys = await cache.keys(); for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]); }
  }
  return res;
}

self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url), same = url.origin === self.location.origin;
  if (req.mode === 'navigate' && same && !url.pathname.startsWith('/api/') && !url.pathname.startsWith('/g/')) {
    e.respondWith(networkFirst(req, PAGE, url.pathname.startsWith('/tools/') ? url.pathname : '/', 6000)); return;   // one page for every address (#targets live after the #); each tool keeps its own saved copy
  }
  if (same && (url.pathname.startsWith('/icons/') || url.pathname === '/manifest.webmanifest' || url.pathname === '/apple-touch-icon.png')) { e.respondWith(cacheFirst(req, PAGE)); return; }
  if (same && url.pathname.startsWith('/hips/')) { e.respondWith(cacheFirst(req, TILE, TILE_MAX)); return; }
  if (url.hostname === 'cdn.jsdelivr.net' || url.hostname === 'cdnjs.cloudflare.com') { e.respondWith(cacheFirst(req, LIB)); return; }
  if (/\/Norder\d+\/Dir\d+\/Npix\d+\.(jpg|png)$/.test(url.pathname)) { e.respondWith(cacheFirst(req, TILE, TILE_MAX)); return; }   // other survey servers
  if (url.hostname === 'api.open-meteo.com' || url.hostname === 'air-quality-api.open-meteo.com') { e.respondWith(networkFirst(req, WX, null, 12000)); return; }
});
