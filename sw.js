const CACHE_NAME = "fruit-pop-v38";
const APP_FILES = ["./", "./index.html", "./manifest.json", "./icon.svg", "./privacy.html", "./terms.html"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  const indexUrl = new URL("./index.html", self.registration.scope).href;
  const isPageRequest = event.request.mode === "navigate" ||
    requestUrl.pathname.endsWith("/index.html");

  if (isPageRequest) {
    // Always check the network first so new game releases are not hidden by an old cache.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const fresh = await fetch(event.request);
        if (fresh && fresh.ok) {
          await cache.put(event.request, fresh.clone());
          await cache.put(indexUrl, fresh.clone());
        }
        return fresh;
      } catch (error) {
        return (await cache.match(event.request)) ||
          (await cache.match(indexUrl)) ||
          Response.error();
      }
    })());
    return;
  }

  // Keep small app assets available offline.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(event.request);
    if (cached) return cached;
    try {
      const response = await fetch(event.request);
      if (response && response.ok) await cache.put(event.request, response.clone());
      return response;
    } catch (error) {
      return (await cache.match(indexUrl)) || Response.error();
    }
  })());
});
