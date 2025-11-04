const CACHE_VERSION = "v1.2"; // versiyon arttırın: SW değiştiğinde güncellenir
const CACHE_NAME = `ikra-cache-${CACHE_VERSION}`;
const URLS_TO_CACHE = [
  "./",
  "./index.html",
  "./tavsiye.html",
  "./data/hadisler.json",
  "./logo.png",
  "./favicon.ico",
  "./manifest.json",
];

// Kurulumda önbelleği hazırla ve beklemeden aktif ol
self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(URLS_TO_CACHE)));
});

// Eski cache'leri temizle ve kontrolü devral
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// İstekleri yanıtlama stratejileri
self.addEventListener("fetch", (event) => {
  const { request } = event;

  // HTML/manifest için network-first (güncellemeler hızla yansısın)
  const isDoc = request.mode === "navigate" || request.destination === "document" || request.url.endsWith("index.html") || request.url.endsWith("tavsiye.html");
  const isManifest = request.url.endsWith("manifest.json");

  if (isDoc || isManifest) {
    event.respondWith(
      fetch(request)
        .then((networkResp) => {
          const respClone = networkResp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, respClone));
          return networkResp;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Diğer statikler için stale-while-revalidate
  event.respondWith(
    caches.match(request).then((cached) => {
      const fetchPromise = fetch(request)
        .then((networkResp) => {
          // Başarılı yanıtlarda cache'i güncelle
          if (networkResp && networkResp.status === 200 && networkResp.type !== "opaque") {
            const respClone = networkResp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, respClone));
          }
          return networkResp;
        })
        .catch(() => cached || Response.error())

      return cached || fetchPromise;
    })
  );
});
