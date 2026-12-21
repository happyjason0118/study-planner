var V = 'planner-v2-87';
var SHELL = ['./GmarketSans.woff2', './CookieRun_Bold.otf', './Pretendard.woff2', './', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
    var net = fetch(e.request).then(function (r) {
      if (r && (r.ok || r.type === 'opaque')) {
        var cp = r.clone();
        caches.open(V).then(function (c) { return c.put(e.request, cp); }).catch(function () {});
      }
      return r;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});
