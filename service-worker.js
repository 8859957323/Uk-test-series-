// UK Test Series service worker
// Cache only public app-shell files; never cache Firebase/API or signed-in student data.
const CACHE_NAME = "uk-test-series-shell-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./style.css?v=20261201-reports1",
  "./app.js?v=20261202-bankcheck1",
  "./config.js",
  "./junior-assistant-questions.js",
  "./uksssc-scaler-questions.js",
  "./manifest.webmanifest",
  "./icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith("uk-test-series-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  // Always use the network for navigations so login, payment and student data stay current.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() => caches.match("./index.html"))
    );
    return;
  }
  // Only cache the explicit public shell assets listed above.
  const isShellAsset = APP_SHELL.some((asset) => {
    const assetUrl = new URL(asset, self.registration.scope);
    return assetUrl.href === url.href;
  });
  if (!isShellAsset) return;
  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((response) => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
      }
      return response;
    }))
  );
});
