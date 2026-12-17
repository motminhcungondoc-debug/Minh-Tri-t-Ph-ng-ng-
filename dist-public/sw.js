const CACHE = 'minh-triet-approved-public-20f84df2d7d2';
const CORE = ['/', '/index.html', '/all-in-one-offline.html', '/bang-gia.html', '/dat-dich-vu/', '/xuong-so/', '/hieu-dao-tang-le/', '/minh-triet-phuong-dong/', '/preview-site/', '/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html', '/bien-khao/bat-tu-tu-tru-dan-nhap.html', '/bien-khao/tu-vi-dau-so-dan-nhap.html', '/bien-khao/phat-so-hoc-dan-nhap.html', '/bien-khao/kinh-dich-ung-dung-dan-nhap.html', '/bien-khao/phong-thuy-dan-nhap.html', '/bien-khao/than-so-hoc-pythagoras-dan-nhap.html', '/bien-khao/sinh-trac-van-tay-dan-nhap.html', '/robots.txt', '/sitemap.xml', '/manifest.webmanifest'];
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(CORE.map(path => new Request(path,{cache:'reload'})));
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
    if (request.mode === 'navigate') {
      try { const fresh=await fetch(new Request(request,{cache:'no-cache'})); if(fresh.ok) await cache.put(request,fresh.clone()); return fresh; }
      catch { return (await cache.match(request,{ignoreSearch:true})) || (await cache.match(new URL(request.url).pathname)) || (await cache.match('/')) || new Response('Không thể tải nội dung lúc này.',{status:503}); }
    }
    const cached=await cache.match(request,{ignoreSearch:true}); if(cached)return cached;
    try{return await fetch(request);}catch{return new Response('Không thể tải nội dung lúc này.',{status:503});}
  })());
});
