const C = "edzesnaplo-v12";
const CORE = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
// Hálózat először (mindig a legfrissebb), net nélkül a tárolt példány
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const cp = r.clone(); const u = new URL(e.request.url); u.search = ""; caches.open(C).then(c => c.put(u.href, cp)); }
    return r;
  }).catch(() => { const u = new URL(e.request.url); u.search = ""; return caches.match(u.href).then(m => m || caches.match("index.html")); }));
});
