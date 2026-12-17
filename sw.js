/* Service worker de Block of the Dead: permite instalar el juego y jugar sin conexión.
   Estrategia "red primero" con tiempo límite: con conexión siempre se sirve lo más nuevo (y se guarda
   una copia); si la red no contesta en NET_TIMEOUT_MS (conexión mala) o no hay conexión, se usa la
   copia guardada. La caché lleva la versión del juego en el nombre. */
importScripts('js/config.js', 'js/precache.js');

const CACHE = 'botd-' + self.BOTD.VERSION;
const FONT_HOSTS = /(^|\.)fonts\.(googleapis|gstatic)\.com$/;
const NET_TIMEOUT_MS = 3500;

self.addEventListener('install', e => {
  // cache: 'reload' salta la caché HTTP del navegador: la caché nueva nunca guarda archivos de la versión anterior
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(self.BOTD_PRECACHE.map(u => new Request(u, { cache: 'reload' })))));
});

// Al activarse, borra las cachés de versiones anteriores
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('botd-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// La página pide activar la nueva versión cuando el jugador pulsa "Actualizar"
self.addEventListener('message', e => {
  if (e.data === 'skipWaiting') self.skipWaiting();
});

function fromCache(req) {
  return caches.match(req, { ignoreSearch: true })
    .then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : undefined))
    .catch(() => undefined);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin && !FONT_HOSTS.test(url.hostname)) return;

  // La copia nueva se guarda aunque la respuesta ya haya salido de la caché por el tiempo límite
  let saved = Promise.resolve();
  const network = fetch(req).then(res => {
    if (res && (res.ok || res.type === 'opaque')) {
      const copy = res.clone();
      saved = caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
    }
    return res;
  });
  e.waitUntil(network.then(() => saved, () => {}));

  e.respondWith(new Promise(resolve => {
    let done = false;
    const finish = res => { if (!done) { done = true; resolve(res); } };
    // Conexión mala: si la red tarda, se sirve la copia guardada (si la hay; si no, se sigue esperando a la red)
    const timer = setTimeout(() => { fromCache(req).then(hit => { if (hit) finish(hit); }); }, NET_TIMEOUT_MS);
    network
      .then(res => { clearTimeout(timer); finish(res); })
      .catch(() => { clearTimeout(timer); fromCache(req).then(hit => finish(hit || Response.error())); });
  }));
});
