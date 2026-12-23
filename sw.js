/* DIJ-apprentissage — service worker v15
   Stratégie : network-first pour les pages HTML (contenu toujours à jour),
   cache-first pour les assets statiques (CSS, JS, images, fonts). */
var CACHE = 'dij-v15';
var PRECACHE = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './i18n.js',
  './i18n-es.js',
  './plieuse.js',
  './gabarits.js',
  './manifest.webmanifest',
  './manifest-en.webmanifest',
  './manifest-es.webmanifest',
  './postes/habillages.html',
  './postes/decoupe-plasma.html',
  './postes/decoupe-cisaille.html',
  './postes/plieuse-colonne.html',
  './assets/logo-dijeau.png',
  './assets/app-icon-192.png',
  './assets/app-icon-512.png',
  './assets/app-icon-maskable-512.png',
  './assets/apple-touch-icon.png',
  './assets/plasma-vue-ensemble.jpg',
  './assets/reference-gabarit-exemple.png',
  './assets/reference-gabarit-exemple.pdf',
  './assets/reference-gabarit-exemple-en.png',
  './assets/reference-gabarit-exemple-en.pdf',
  './assets/reference-gabarit-exemple-es.png',
  './assets/reference-gabarit-exemple-es.pdf',
  './assets/guide-habillages-fr.pdf',
  './assets/guide-habillages-en.pdf',
  './assets/guide-habillages-es.pdf',
  './assets/guide-decoupe-plasma-fr.pdf',
  './assets/guide-decoupe-plasma-en.pdf',
  './assets/guide-decoupe-plasma-es.pdf',
  './assets/guide-decoupe-cisaille-fr.pdf',
  './assets/guide-decoupe-cisaille-en.pdf',
  './assets/guide-decoupe-cisaille-es.pdf',
  './assets/guide-plieuse-colonne-fr.pdf',
  './assets/guide-plieuse-colonne-en.pdf',
  './assets/guide-plieuse-colonne-es.pdf'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(PRECACHE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  // Pages HTML : réseau d'abord, repli sur le cache
  var isCode = url.pathname.endsWith('/app.js') || url.pathname.endsWith('/i18n.js') || url.pathname.endsWith('/i18n-es.js') || url.pathname.endsWith('/plieuse.js') || url.pathname.endsWith('/gabarits.js') || url.pathname.endsWith('/sw.js') || url.pathname.endsWith('.webmanifest');
  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || isCode) {
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (r) { return r || caches.match('./index.html'); });
      })
    );
    return;
  }

  // Assets même origine : cache d'abord
  if (url.origin === location.origin) {
    e.respondWith(
      caches.match(req).then(function (r) {
        if (r) return r;
        return fetch(req).then(function (res) {
          if (res && res.ok) {
            var copy = res.clone();
            caches.open(CACHE).then(function (c) { c.put(req, copy); });
          }
          return res;
        });
      })
    );
    return;
  }

  // Cross-origin (Google Fonts) : réseau d'abord, repli cache
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () { return caches.match(req); })
  );
});
