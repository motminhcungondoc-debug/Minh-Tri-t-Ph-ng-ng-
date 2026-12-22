const CACHE_NAME = 'minh-triet-co-trang-v2';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Tự động khoác áo Cổ Trang (/co-trang.css) cho mọi trang con HTML
  if (
    event.request.mode === 'navigate' &&
    url.origin === self.location.origin &&
    url.pathname !== '/' &&
    url.pathname !== '/index.html' &&
    url.pathname !== '/khong-gian-3d.html'
  ) {
    event.respondWith(
      fetch(event.request)
        .then(async (res) => {
          const contentType = res.headers.get('content-type') || '';
          if (!contentType.includes('text/html')) return res;
          let html = await res.text();
          html = html.replace('</head>', '<link rel="stylesheet" href="/co-trang.css"></head>');
          return new Response(html, {
            status: res.status,
            statusText: res.statusText,
            headers: res.headers,
          });
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
