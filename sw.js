// Service worker: caches the app shell and Firebase SDK files so the app opens offline.
// Data itself is cached by Firestore offline persistence (see index.html).
const CACHE = "invoice-shell-v3";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Page navigations: network first, fall back to cached shell when offline.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put("./index.html", copy));
        return res;
      }).catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Same-origin files and Firebase SDK modules: stale-while-revalidate.
  const isShell = url.origin === location.origin;
  const isSdk = url.hostname === "www.gstatic.com" && url.pathname.startsWith("/firebasejs/");
  if (isShell || isSdk) {
    e.respondWith(
      caches.open(CACHE).then(async c => {
        const cached = await c.match(req);
        const net = fetch(req).then(res => {
          if (res && res.status === 200) c.put(req, res.clone());
          return res;
        }).catch(() => cached);
        return cached || net;
      })
    );
  }
  // Everything else (Firestore/Auth API calls) goes straight to the network.
});
