/* Service worker: l'app si apre anche con rete debole in sala */
const V = 'b4p-app-v1';
const SHELL = ['./', 'index.html', 'app.css', 'app.js', 'config.js', 'store.js', 'manifest.webmanifest', 'icons/icon-192.png', '../foto/logo-big4play.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())) });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())) });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  // rete prima (contenuti sempre aggiornati), cache se offline
  e.respondWith(fetch(r).then(res => { if (res.ok && new URL(r.url).origin === location.origin) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)) } return res })
    .catch(() => caches.match(r)));
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.openWindow('./')) });
