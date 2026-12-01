// UK Test Series service worker
// Public app-shell assets only. Firebase/API responses and student records are never cached.
const CACHE_NAME = "uk-test-series-shell-v7";
const APP_SHELL = [
  "./",
  "./index.html",
  "./style.css?v=20261201-reports1",
  "./config.js?v=20261201-upi2",
  "./junior-assistant-questions.js?v=20261130-ukja100",
  "./uksssc-scaler-questions.js?v=20261201-scaler100",
  "./app.js?v=20261202-vacancybankaudit2",
  "./firebase.js?v=20261201-scaler1",
  "./student-tests.js?v=20261130-list1",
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

  // Navigations always go to the network first; fallback is only the public home page.
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(() => caches.match("./index.html")));
    return;
  }

  // Only explicitly listed public static files may be served from cache.
  const isShellAsset = APP_SHELL.some((asset) =>
    new URL(asset, self.registration.scope).href === url.href
  );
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
