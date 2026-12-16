import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const out = resolve(root, 'dist-public');
const copy = async (source, target) => {
  await mkdir(resolve(out, target, '..'), { recursive: true });
  await cp(resolve(root, source), resolve(out, target), { force: true });
};

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

// Public release is an explicit allowlist. All original project files remain in the repository.
await copy('public-site/approved-home.html', 'index.html');
await copy('public-site/approved-home.html', 'minh-triet-phuong-dong/index.html');
await copy('public-site/approved-samples/phat-so-hoc-001.html', 'ban-doc-mau/phat-so-hoc-001.html');
await copy('public-site/chinh-sach-bao-mat.html', 'chinh-sach-bao-mat.html');
await copy('public-site/dieu-khoan-su-dung.html', 'dieu-khoan-su-dung.html');
await copy('public-site/lien-he.html', 'lien-he.html');
await copy('public-site/ads/ad-config.js', 'ads/ad-config.js');
await copy('public-site/ads/ad-slot.js', 'ads/ad-slot.js');
await copy('public-site/approved-pricing.html', 'bang-gia.html');
await copy('public-site/concierge/index.html', 'dat-dich-vu/index.html');
await copy('public-site/xuong-so/index.html', 'xuong-so/index.html');
await copy('public-site/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html', 'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html');

await writeFile(resolve(out, 'robots.txt'),
  'User-agent: *\nAllow: /\nSitemap: https://minh-triet-phuong-dong-public.onrender.com/sitemap.xml\n', 'utf8');
await writeFile(resolve(out, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/minh-triet-phuong-dong/</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/ban-doc-mau/phat-so-hoc-001.html</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/chinh-sach-bao-mat.html</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/dieu-khoan-su-dung.html</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/lien-he.html</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/bang-gia.html</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/dat-dich-vu/</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/xuong-so/</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html</loc></url>' +
  '</urlset>\n', 'utf8');
await writeFile(resolve(out, 'manifest.webmanifest'), JSON.stringify({
  name: 'Minh Triết Phương Đông',
  short_name: 'Minh Triết',
  start_url: '/',
  display: 'standalone',
  background_color: '#f5f1e8',
  theme_color: '#203b30',
  lang: 'vi'
}, null, 2) + '\n', 'utf8');
await writeFile(resolve(out, 'sw.js'), `const CACHE = 'minh-triet-approved-public-v1';
const CORE = ['/', '/index.html', '/minh-triet-phuong-dong/', '/ban-doc-mau/phat-so-hoc-001.html', '/chinh-sach-bao-mat.html', '/dieu-khoan-su-dung.html', '/lien-he.html', '/ads/ad-config.js', '/ads/ad-slot.js', '/bang-gia.html', '/dat-dich-vu/', '/xuong-so/', '/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html', '/robots.txt', '/sitemap.xml', '/manifest.webmanifest'];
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
`, 'utf8');

console.log('PASS: public allowlist assembled with app-like homepage (also at /minh-triet-phuong-dong/), one sanitized Phật Số Học sample, pricing, concierge intake, Sớ workshop and one approved essay.');
console.log('Quarantined from dist-public: app workspaces, preview-site, research, livestream, design-review, progress pages, raw catalogues and research datasets.');
