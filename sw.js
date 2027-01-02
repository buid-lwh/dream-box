const CACHE = "dreambox-v18";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "el-bottari.png", "fonts/PretendardVariable.woff2"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("dreambox-") && k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url), key = url.origin + url.pathname;
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  const fresh = () => fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(key, copy)); } return r; });
  e.respondWith(/\.(woff2|webp)$/.test(url.pathname) ? caches.match(key).then((r) => r || fresh()) : fresh().catch(() => caches.match(key)));
});
