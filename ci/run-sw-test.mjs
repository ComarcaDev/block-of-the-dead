// Prueba el service worker (sw.js) en Chromium (Playwright) con un servidor local que puede volverse lento:
// 1) la primera visita guarda en caché todo BOTD_PRECACHE;
// 2) con la red colgada ("lie-fi"), la página abre desde la caché en pocos segundos, sin esperar a la red;
// 3) sin conexión, la página abre desde la caché;
// 4) las fuentes se cargan del propio sitio y la página no pide nada a otros dominios.
// Uso (en GitHub Actions o en local con Playwright instalado):  node ci/run-sw-test.mjs
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('.');
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.json': 'application/json',
  '.woff2': 'font/woff2' };
let lento = false;

const server = http.createServer((req, res) => {
  const ruta = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const archivo = path.join(ROOT, ruta.endsWith('/') ? ruta + 'index.html' : ruta);
  if (!archivo.startsWith(ROOT + path.sep)) { res.writeHead(403).end(); return; }
  const responder = () => fs.readFile(archivo, (err, data) => {
    if (err) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(archivo)] || 'application/octet-stream', 'Cache-Control': 'max-age=600' });
    res.end(data);
  });
  if (lento) setTimeout(responder, 20000); else responder();
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;

const fallos = [];
const comprobar = (ok, nombre) => { console.log(`${ok ? 'OK  ' : 'FALLO'} ${nombre}`); if (!ok) fallos.push(nombre); };

const browser = await chromium.launch();
const context = await browser.newContext({ serviceWorkers: 'allow' });
const page = await context.newPage();
const externas = [];
context.on('request', r => { if (!r.url().startsWith(base) && !r.url().startsWith('data:') && !r.url().startsWith('blob:')) externas.push(r.url()); });
try {
  await page.goto(base);
  const fuentes = await page.evaluate(async () => {
    const out = {};
    for (const f of ['"Lilita One"', '"Fredoka"']) out[f] = (await document.fonts.load('24px ' + f, 'Zombi')).length;
    return out;
  });
  comprobar(Object.values(fuentes).every(n => n > 0), `las fuentes propias se cargan (${JSON.stringify(fuentes)})`);
  await page.evaluate(() => navigator.serviceWorker.ready);
  // Espera a que el service worker controle la página (clients.claim)
  await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 20000 });

  // La lista sale de js/precache.js (la página no carga ese archivo; lo usa el service worker)
  const lista = new Function('self', fs.readFileSync(path.join(ROOT, 'js', 'precache.js'), 'utf8') + '; return self.BOTD_PRECACHE;')({});
  const faltan = await page.evaluate(async (lista) => {
    const cache = await caches.open('botd-' + BOTD.VERSION);
    const out = [];
    for (const u of lista) if (!(await cache.match(new URL(u, location.href).href, { ignoreSearch: true }))) out.push(u);
    return out;
  }, lista);
  comprobar(faltan.length === 0, `la primera visita guarda todo el precache${faltan.length ? ' (faltan: ' + faltan.join(', ') + ')' : ''}`);

  lento = true;
  const t0 = Date.now();
  await page.reload({ waitUntil: 'domcontentloaded', timeout: 15000 }).catch(e => fallos.push('recarga lenta: ' + e.message));
  const ms = Date.now() - t0;
  const titulo = await page.title().catch(() => '');
  comprobar(ms < 12000 && titulo === 'Block of the Dead', `con la red colgada abre desde la caché (${ms} ms)`);
  lento = false;

  await context.setOffline(true);
  await page.reload({ waitUntil: 'domcontentloaded', timeout: 15000 }).catch(e => fallos.push('recarga sin conexión: ' + e.message));
  comprobar((await page.title().catch(() => '')) === 'Block of the Dead', 'sin conexión abre desde la caché');
  await context.setOffline(false);
  comprobar(externas.length === 0, `sin peticiones a otros dominios${externas.length ? ' (' + externas.join(', ') + ')' : ''}`);
} catch (e) {
  fallos.push(e.message);
  console.error(e);
} finally {
  await browser.close();
  server.close();
  server.closeAllConnections?.();
}
console.log(fallos.length ? `\n${fallos.length} fallos en el service worker` : '\nService worker: todo bien');
process.exit(fallos.length ? 1 : 0);
