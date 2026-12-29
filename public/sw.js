// Dibuat otomatis oleh tools/halaman.mjs. Jangan diubah langsung.
const V = '116', C = 'siap-tka-' + V, AWAL = ['/offline', '/img/ikon-pasang-192.png', '/css/app.css?v=' + V];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(AWAL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((K) => Promise.all(K.filter((k) => k.startsWith('siap-tka-') && k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
const simpan = (u) => /^\/(js|css|fonts|img|vendor)\//.test(u.pathname) && !/\.(mp4|webm|glb|gltf|bin|hdr)$/i.test(u.pathname);
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (/^\/(api|f|cdn-cgi)\//.test(u.pathname) || u.pathname === '/sw.js') return; // data dan file pribadi selalu dari server
  if (r.mode === 'navigate') { e.respondWith(fetch(r).then((res) => { if (res.ok && res.type === 'basic') { const k = res.clone(); caches.open(C).then((c) => c.put(r, k)); } return res; }).catch(() => caches.match(r, { ignoreSearch: true }).then((m) => m || caches.match('/offline')))); return; }
  if (simpan(u)) e.respondWith(caches.open(C).then((c) => c.match(r).then((m) => { const baru = fetch(r).then((res) => { if (res.ok && res.type === 'basic') c.put(r, res.clone()); return res; }).catch(() => m); return m || baru; })));
});
