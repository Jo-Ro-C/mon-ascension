/* Rend le jeu utilisable sans internet.
   En ligne : la dernière version publiée est toujours chargée. Hors ligne : la dernière copie connue.
   VERSION est mis à jour par outils/version.mjs. */
const VERSION = 'ascension-4.8';
const FICHIERS = ['./', 'style.css', 'route.js', 'montagnes.js', 'ciel.js', 'meteo.js', 'grimpeur.js', 'vol.js', 'camp.js', 'boutique.js', 'grades.js', 'ambiance.js', 'app.js', 'vendor/nuage.js', 'confidentialite.html', 'manifest.webmanifest', 'fonts/lilita-one.woff2', 'fonts/figtree.woff2', 'icons/icone.svg', 'icons/icone-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('ascension-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const copie = () => cache.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? cache.match('./') : undefined));
    if (/\/(fonts|icons)\//.test(u.pathname)) { const m = await copie(); if (m) return m; }
    try {
      const rep = await fetch(r, { cache: 'no-cache' });
      if (rep.ok) cache.put(u.origin + u.pathname, rep.clone());
      return rep;
    } catch (err) {
      const m = await copie();
      if (m) return m;
      throw err;
    }
  })());
});
