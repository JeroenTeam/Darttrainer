// Darttraining service worker: zorgt dat de app offline werkt.
// Verhoog VERSION als je een nieuwe versie van de app online zet.
const VERSION = 'darttraining-v5';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.ico',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-192.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png'
];
// Externe bestanden die de app gebruikt (lettertype, PDF-maker, houdingsherkenning).
// Ze worden bewaard zodra ze één keer online geladen zijn.
const EXTERNAL = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com', 'cdn.jsdelivr.net'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'no-cache' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // De app zelf: eerst online proberen (zodat updates binnenkomen), anders de bewaarde versie.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then(res => {
          if (!res.ok) return caches.match('./index.html').then(hit => hit || res);
          const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Eigen bestanden en externe bibliotheken: eerst uit de cache, anders ophalen en bewaren.
  if (url.origin === location.origin || EXTERNAL.includes(url.hostname)) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(req, copy));
        }
        return res;
      }))
    );
  }
});
