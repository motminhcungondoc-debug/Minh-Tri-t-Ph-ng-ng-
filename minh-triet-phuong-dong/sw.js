const CACHE='minh-triet-app-shell-v56';
const FILES=[
  './',
  './index.html',
  './styles.css',
  './heritage-app.css',
  './design-system.css',
  './app.js',
  './manifest.webmanifest',
  './icon.svg',
  './khong-gian-chua.html',
  './tro-ly.html',
  './an-sinh-tang-ni.html',
  './tien-do.html',
  './bang-gia.html',
  './khoa-nghi-so-sach.html',
  './cam-nang-gia-dinh.html',
  './thu-vien-tri-thuc.html',
  '../research/vi-sao-co-so-sach.html',
  '../src/calendar/sexagenary-day-hour.js',
  '../src/human-understanding/adaptive-interview.js',
  '../src/human-understanding/preliminary-report.js',
  '../src/calendar/sexagenary-day-hour.js',
  '../src/vendor/astronomy-engine.browser.min.js',
  '../src/calendar/solar-terms.js',
  '../src/calendar/vietnamese-lunar.js',
  '../src/phat-so-hoc/engine.js',
  '../src/phat-so-hoc/birth-reading.js',
  '../data/catalog/knowledge-domains.json',
  '../data/catalog/so-register-extended.json',
  '../data/catalog/ritual-evidence-register.json',
  '../data/catalog/ritual-collections.json',
  '../data/catalog/phat-so-hoc-profile-modules-v2.json',
  './images/psh-profile-map.svg',
  './images/psh-bazi-calendar.svg',
  './images/psh-ziwei-chart.svg',
  './images/psh-iching-hexagrams.svg',
  './images/psh-five-elements.svg',
  './images/psh-human-map.svg',
  './images/psh-lifecycle.svg',
  './images/psh-reflection.svg',
  '../preview-site/fonts/HanaMinA-ProjectSubset.woff2',
  '../preview-site/fonts/HanaMinB-ProjectSubset.woff2',
  '../preview-site/fonts/LICENSE-Hanazono.txt',
  '../data/questionnaires/intake-v1.json'
];

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(key=>key.startsWith('minh-triet-app-shell-')&&key!==CACHE).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const requestUrl=new URL(request.url);
  if(requestUrl.origin!==self.location.origin)return;

  event.respondWith(
    caches.match(request,{ignoreSearch:true}).then(cached=>{
      if(cached)return cached;
      return fetch(request).then(response=>{
        if(response.ok&&response.type==='basic'){
          const copy=response.clone();
          caches.open(CACHE).then(cache=>cache.put(request,copy));
        }
        return response;
      }).catch(()=>{
        if(request.mode==='navigate')return caches.match('./index.html');
        return new Response('Tài nguyên này chưa có trong bộ nhớ ngoại tuyến.',{
          status:503,
          headers:{'Content-Type':'text/plain; charset=utf-8'}
        });
      });
    })
  );
});
