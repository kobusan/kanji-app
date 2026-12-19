/* PC판 오프라인 동작용 서비스 워커 — 온라인이면 항상 최신 파일(네트워크 우선), 오프라인이면 저장해 둔 파일 */
const CACHE = 'kanken-pc-20261219-233426';
const FILES = ['./', './index.html', './manifest.webmanifest', '../icons/icon-192.png', '../icons/icon-512.png', '../fonts/KleeOne-Regular.woff2', '../fonts/KleeOne-SemiBold.woff2', '../fonts/GowunDodum-Regular.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('kanken-pc-') && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('./index.html'))));
});
