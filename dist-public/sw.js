const CACHE = 'minh-triet-approved-public-v3';
const CORE = ["/","/minh-triet-phuong-dong/","/ban-doc-mau/phat-so-hoc-001.html","/ban-doc-mau/phat-so-hoc-002.html","/ban-doc-mau/phat-so-hoc-003.html","/bang-gia.html","/dat-dich-vu/","/xuong-so/","/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html","/bien-khao/phat-so-hoc-phuong-phap-nghien-cuu.html","/robots.txt","/sitemap.xml","/manifest.webmanifest"];
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(CORE);
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key.startsWith('minh-triet-') && key !== CACHE).map(key => caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    try { return await fetch(request); }
    catch { return (await cache.match('/')) || new Response('Không thể tải nội dung lúc này.', { status: 503 }); }
  })());
});
