// Light Waves · funciona sin conexión después de la primera visita
// Creado por Vibarachokit (Ibar Araya) · Estudio Creativo Vibarachokit
const CACHE = 'light-waves-v3';
const ICONS = ['cargar','reproducir','pausar','detener','canciones','acordes','ajustes','sinte','melodia','instrumento','visual','luces','intensidad','config','reel'];
const CORE = ['./', 'index.html', 'manifest.json', 'assets/logo.webp', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/favicon.png', 'assets/vb-badge.webp', 'assets/vb-full.webp', ...ICONS.map(n => `assets/ic/${n}.webp`)];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== location.origin){
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)); return res; })));
    return;
  }
  e.respondWith(fetch(req).then(res => { if (res.ok){ const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return res; })
    .catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
});
