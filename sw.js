/* RsLive Go - Service Worker v93 */
const CACHE_NAME = 'rslive-v93';
const CORE = ['/', '/index.html', '/app.js', '/player.html', '/manifest.json'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(CORE).catch(()=>{})).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => {
    if (k.startsWith('rslive') && k !== CACHE_NAME) return caches.delete(k);
  }))).then(()=>self.clients.claim()));
});
self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const path = url.pathname;
  if (path === '/api/playlists') {
    e.respondWith((async () => {
      try {
        const res = await fetch('https://raw.githubusercontent.com/rsbd80/RsLive-Go/main/data/config.json?t=' + Date.now(), { cache: 'no-store' });
        const cfg = await res.json();
        return new Response(JSON.stringify(Array.isArray(cfg.playlists) ? cfg.playlists : []), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
      } catch (err) { return new Response(JSON.stringify([]), { headers: { 'Content-Type': 'application/json' } }); }
    })());
    return;
  }
  if (path.includes('/config.json') || path.includes('/notifications.json') || path.includes('/matches') || url.hostname === 'raw.githubusercontent.com') {
    e.respondWith(fetch(req, { cache: 'no-store' }).catch(() => caches.match(req)));
    return;
  }
  if (path.endsWith('.m3u') || path.endsWith('.m3u8') || path.endsWith('.ts') || path.includes('.m3u')) {
    e.respondWith(fetch(req));
    return;
  }
  e.respondWith((async () => {
    try {
      const res = await fetch(req, { cache: 'no-store' });
      if (res && res.ok) { const c = await caches.open(CACHE_NAME); c.put(req, res.clone()); }
      return res;
    } catch (err) {
      const cached = await caches.match(req);
      if (cached) return cached;
      return new Response('Offline', { status: 503 });
    }
  })());
});
