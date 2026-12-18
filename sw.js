/* 옐리노트 — 루트 도메인 이전 안내용 서비스 워커
 * 예전 /sequence/ 경로에 남아 있던 캐시를 비우고 새 주소(/)로 보낸다. */
const NEW_URL = 'https://wellness-yoga-association.github.io/';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
    } catch (e) {}
    try {
      await self.registration.unregister();
    } catch (e) {}
    try {
      const clients = await self.clients.matchAll({ type: 'window' });
      await Promise.all(clients.map((client) => {
        try { return client.navigate(NEW_URL).catch(() => {}); } catch (e) { return null; }
      }));
    } catch (e) {}
  })());
});

self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') {
    event.respondWith(Response.redirect(NEW_URL, 302));
  }
});
