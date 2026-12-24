const CACHE = 'minh-triet-approved-public-v4';
const CORE = ["/","/minh-triet-phuong-dong/","/preview-site/","/ban-doc-mau/phat-so-hoc-001.html","/ban-doc-mau/phat-so-hoc-002.html","/ban-doc-mau/phat-so-hoc-003.html","/bang-gia.html","/dat-dich-vu/","/xuong-so/","/hieu-dao-tang-le/index.html","/tools/minh-triet-all-in-one-offline.html","/bien-khao/","/bien-khao/tu-vi-dau-so-dan-nhap.html","/bien-khao/bat-tu-tu-tru-dan-nhap.html","/bien-khao/phat-so-hoc-dan-nhap.html","/bien-khao/kinh-dich-ung-dung-dan-nhap.html","/bien-khao/phong-thuy-dan-nhap.html","/bien-khao/than-so-hoc-pythagoras-dan-nhap.html","/bien-khao/sinh-trac-van-tay-dan-nhap.html","/bien-khao/phat-so-hoc-phuong-phap-nghien-cuu.html","/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html","/robots.txt","/sitemap.xml","/manifest.webmanifest","/preview-site/icons/icon-192.png","/preview-site/icons/icon-512.png","/data/catalog/knowledge-domains.json","/data/catalog/phat-so-hoc-profile-modules-v2.json","/data/questionnaires/intake-v1.json","/data/catalog/source-register.json"];
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(CORE);
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key.startsWith('minh-triet-approved-public-') && key !== CACHE).map(key => caches.delete(key)));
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
