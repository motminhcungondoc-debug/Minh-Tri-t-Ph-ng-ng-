const CACHE='minh-triet-approved-public-v2';
const CORE=['/','/index.html','/bang-gia.html','/hieu-dao-tang-le/','/robots.txt','/sitemap.xml','/manifest.webmanifest'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(CORE);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('minh-triet-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;event.respondWith((async()=>{const cache=await caches.open(CACHE);const hit=await cache.match(req,{ignoreSearch:true});if(hit)return hit;try{return await fetch(req)}catch{return (await cache.match('/'))||new Response('Không thể tải nội dung lúc này.',{status:503})}})())});
