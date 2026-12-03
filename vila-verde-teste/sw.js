const CACHE_PREFIX = "vila-verde-talentos-";
const CACHE = CACHE_PREFIX + "v2";
const SHELL = [
  "./index.html", "./estilo.css", "./app.js", "./catalogo.js", "./capa.jpg",
  "./logo-vila-verde-com-voz.webp", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png",
  "./imagens/icones/pesquisar.svg", "./imagens/icones/avancar.svg",
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || !url.href.startsWith(self.registration.scope)) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(() => caches.open(CACHE).then(cache => cache.match("./index.html"))));
  } else if (SHELL.some(asset => new URL(asset, self.registration.scope).href === url.href)) {
    event.respondWith(caches.open(CACHE).then(cache => cache.match(request)).then(saved => saved || fetch(request)));
  }
});
