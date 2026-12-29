// Service Worker: App offline verfügbar machen. Grundgerüst beim Installieren, Aufgaben-Dateien beim ersten Laden.
const STAND = "abi-trainer-10bfe204";
const GRUND = ["./", "index.html", "manifest.webmanifest", "regeln.js", "lizenz.js", "daten/katalog.js", "symbole/symbol-192.png", "symbole/symbol-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(STAND).then(c => c.addAll(GRUND)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(namen => Promise.all(namen.filter(n => n !== STAND).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // Netz zuerst (neue Version), sonst Zwischenspeicher (offline)
  e.respondWith(fetch(e.request).then(antwort => {
    if (antwort.ok) { const kopie = antwort.clone(); caches.open(STAND).then(c => c.put(e.request, kopie)); }
    return antwort;
  }).catch(() => caches.match(e.request).then(t => t || caches.match("index.html"))));
});
