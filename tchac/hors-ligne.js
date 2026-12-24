// Garde l'appli dans le téléphone. Une nouvelle version change la clé : elle est prise à l'ouverture suivante.
const C = 'tchac-bb5692851c', F = ["./","tchac.js","tchac-scene.js","manifeste.json","tchac-192.png","../a/brico-500.woff2","../a/brico-700.woff2","../a/brico-800.woff2"];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('tchac-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(caches.match(e.request, { ignoreSearch: e.request.mode === 'navigate' }).then(r => r || fetch(e.request))); });
