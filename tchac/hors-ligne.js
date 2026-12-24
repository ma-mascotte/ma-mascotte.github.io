// Garde l'appli dans le téléphone. Avec du réseau, la page et ses programmes viennent du site : la dernière version tout de suite. Sans réseau, ou s'il traîne plus de 2,5 s, la copie gardée.
const C = 'tchac-b6e236779f', F = ["./","tchac.js","tchac-scene.js","manifeste.json","tchac-192.png","../a/brico-500.woff2","../a/brico-700.woff2","../a/brico-800.woff2"];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('tchac-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(servir(e.request)); });
async function servir(q) {
  const la = await caches.match(q, { ignoreSearch: q.mode === 'navigate' });
  if (!la) return fetch(q);
  if (q.mode !== 'navigate' && !/\.js$/.test(new URL(q.url).pathname)) return la;
  return Promise.race([fetch(q, { cache: 'no-cache' }).then(r => r.ok ? r : la, () => la), new Promise(f => setTimeout(f, 2500, la))]);
}
