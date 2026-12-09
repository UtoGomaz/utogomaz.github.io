/* Service worker : rend le site utilisable hors connexion.
   Généré automatiquement — version 2bff80935055. */
const VERSION = '2bff80935055';
const PREFIXE = 'outils-jeux-';
const CACHE = PREFIXE + VERSION;
const MARQUE = '__hors-connexion-complet';
const BASE = self.registration.scope;               // ex. https://utogomaz.github.io/
const ESSENTIEL = ["", "manifest.webmanifest", "assets/css/site.css", "assets/fonts/archivo-latin-400-normal.woff2", "assets/fonts/archivo-latin-600-normal.woff2", "assets/fonts/archivo-latin-800-normal.woff2", "assets/fonts/fonts.css", "assets/icons/favicon.svg", "assets/icons/icon-192.png", "assets/img/bataille-elysee.webp", "assets/img/conquete.webp", "assets/img/front-1916.webp", "assets/img/hall-b.webp", "assets/img/km-effort.webp", "assets/img/quel-agent-public.webp", "assets/img/schuss.webp", "assets/img/voie-libre.webp", "assets/js/outil.js", "assets/js/stats.js"];                          // accueil, styles, icônes, vignettes
const TOUT = ["", "manifest.webmanifest", "assets/css/site.css", "assets/fonts/archivo-black-latin-400-normal.woff2", "assets/fonts/archivo-latin-400-normal.woff2", "assets/fonts/archivo-latin-500-normal.woff2", "assets/fonts/archivo-latin-600-normal.woff2", "assets/fonts/archivo-latin-700-normal.woff2", "assets/fonts/archivo-latin-800-normal.woff2", "assets/fonts/archivo-narrow-latin-500-normal.woff2", "assets/fonts/archivo-narrow-latin-600-normal.woff2", "assets/fonts/archivo-narrow-latin-700-normal.woff2", "assets/fonts/barlow-condensed-latin-500-normal.woff2", "assets/fonts/barlow-condensed-latin-600-normal.woff2", "assets/fonts/barlow-condensed-latin-700-normal.woff2", "assets/fonts/barlow-latin-400-normal.woff2", "assets/fonts/barlow-latin-500-normal.woff2", "assets/fonts/barlow-latin-600-normal.woff2", "assets/fonts/barlow-latin-700-normal.woff2", "assets/fonts/fonts.css", "assets/fonts/ibm-plex-mono-latin-400-normal.woff2", "assets/fonts/ibm-plex-mono-latin-500-normal.woff2", "assets/fonts/ibm-plex-mono-latin-600-normal.woff2", "assets/fonts/ibm-plex-sans-latin-400-normal.woff2", "assets/fonts/ibm-plex-sans-latin-500-normal.woff2", "assets/fonts/ibm-plex-sans-latin-600-normal.woff2", "assets/fonts/source-sans-3-latin-400-italic.woff2", "assets/fonts/source-sans-3-latin-400-normal.woff2", "assets/fonts/source-sans-3-latin-600-normal.woff2", "assets/fonts/source-sans-3-latin-700-normal.woff2", "assets/fonts/spectral-latin-600-normal.woff2", "assets/fonts/spectral-latin-700-normal.woff2", "assets/icons/favicon.svg", "assets/icons/icon-192.png", "assets/img/bataille-elysee.webp", "assets/img/conquete.webp", "assets/img/front-1916.webp", "assets/img/hall-b.webp", "assets/img/km-effort.webp", "assets/img/quel-agent-public.webp", "assets/img/schuss.webp", "assets/img/voie-libre.webp", "assets/js/outil.js", "assets/js/stats.js", "assets/lib/three.min.js", "jeux/bataille-elysee/", "jeux/bataille-elysee/assets/index-d165c9b9.js", "jeux/conquete/", "jeux/front-1916/", "jeux/hall-b/", "jeux/quel-agent-public-es-tu/", "jeux/schuss/", "outils/km-effort/"];                                // tout le site (≈ 4,0 Mo)
const A_MOI = ['assets/', 'outils/', 'jeux/'];       // le reste du domaine (ex. /voie-libre/) n'est pas touché
const abs = (p) => new URL(p, BASE).href;

function cle(url) {
  // /jeux/schuss/index.html et /jeux/schuss/ -> même entrée
  let rel = url.slice(BASE.length).split('#')[0].split('?')[0];
  if (rel.endsWith('index.html')) rel = rel.slice(0, -10);
  const dernier = rel.split('/').pop();
  if (rel && !rel.endsWith('/') && !dernier.includes('.')) rel += '/';
  return abs(rel);
}
function estAMoi(url) {
  if (!url.startsWith(BASE)) return false;
  const rel = url.slice(BASE.length).split('?')[0];
  return rel === '' || rel === 'index.html' || rel === 'manifest.webmanifest' || rel === '404.html' ||
    A_MOI.some((p) => rel.startsWith(p));
}
async function diffuser(msg) {
  const clients = await self.clients.matchAll({ includeUncontrolled: true });
  clients.forEach((c) => c.postMessage(msg));
}
async function toutMettreEnCache(cache) {
  let fait = 0;
  for (const p of TOUT) {
    const u = abs(p);
    if (!(await cache.match(u))) {
      const r = await fetch(u, { cache: 'reload' });
      if (!r.ok) throw new Error(u + ' ' + r.status);
      await cache.put(u, r);
    }
    fait += 1;
    if (fait % 4 === 0 || fait === TOUT.length) diffuser({ type: 'avance', fait, total: TOUT.length });
  }
  await cache.put(abs(MARQUE), new Response(VERSION));
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ESSENTIEL.map(abs));
    // si l'ancienne version était entièrement hors connexion, la nouvelle l'est aussi
    for (const k of await caches.keys()) {
      if (k !== CACHE && k.startsWith(PREFIXE) && (await (await caches.open(k)).match(abs(MARQUE)))) {
        await toutMettreEnCache(cache).catch(() => {});
        break;
      }
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith(PREFIXE) && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'tout-telecharger') {
    e.waitUntil(caches.open(CACHE).then(toutMettreEnCache)
      .then(() => diffuser({ type: 'fini' }))
      .catch(() => diffuser({ type: 'erreur' })));
  }
});

async function reseauDabord(req) {
  const k = cle(req.url);
  try {
    const r = await Promise.race([
      fetch(req),
      new Promise((_, non) => setTimeout(() => non(new Error('délai')), 5000)),
    ]);
    if (r.ok) (await caches.open(CACHE)).put(k, r.clone());
    return r;
  } catch (err) {
    const c = await caches.match(k);
    if (c) return c;
    const accueil = await caches.match(abs(''));
    return accueil || new Response('<h1>Hors connexion</h1>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
}
async function cacheDabord(req) {
  const c = await caches.match(req.url);
  if (c) return c;
  const r = await fetch(req);
  if (r.ok && r.type === 'basic') (await caches.open(CACHE)).put(req.url, r.clone());
  return r;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !estAMoi(req.url)) return;
  e.respondWith(req.mode === 'navigate' ? reseauDabord(req) : cacheDabord(req));
});
