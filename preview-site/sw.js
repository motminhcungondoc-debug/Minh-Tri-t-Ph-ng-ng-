const CACHE_NAME='minh-triet-preview-v0.5.5';
const CACHE_PREFIX='minh-triet-preview-';
const CORE_ASSETS=['./','./index.html','./research/thuy-luc-chu-khoa.html','./manifest.json','./icons/icon.svg','./icons/icon-192.png','./icons/icon-512.png','./data/module-registry.json','./data/snapshot-manifest.json','./data/knowledge-domains.json','./data/source-register.json','./data/algorithm-registry.json','./data/assessment-catalog.json','./data/intake-v1.json','./data/han-dictionary.json','./data/nom-dictionary.json','./fonts/HanaMinA-ProjectSubset.woff2','./fonts/HanaMinB-ProjectSubset.woff2','./fonts/font-coverage.json','./data/calligraphy-collection.json','./data/ritual-research.json','./data/traditions-timeline.json','./data/reading-library.json','./data/app-preferences.json','./data/schemas/dictionary-entry.schema.json','./data/schemas/classical-text-record.schema.json','./data/translation-pipeline-sample.json','./data/translation-pipeline-nom-sample.json','./data/ritual-monograph-thuy-luc.json','./data/prayer-library.json','./tho-mai-gia-le.html'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(CORE_ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(CACHE_PREFIX)&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request;if(request.method!=='GET')return;
 const url=new URL(request.url);if(url.origin!==self.location.origin)return;
 event.respondWith((async()=>{
  if(request.mode==='navigate'){
   try{const response=await fetch(request);if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put('./index.html',copy));}return response}
   catch(error){return (await caches.match('./index.html'))||new Response('Trang xem trước chưa có trong bộ nhớ ngoại tuyến.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}
  }
  const cached=await caches.match(request);if(cached)return cached;
  try{const response=await fetch(request);if(response.ok&&response.type==='basic'){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));}return response}
  catch(error){return new Response('Tài nguyên này chưa có trong bộ nhớ ngoại tuyến.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}
 })());
});
