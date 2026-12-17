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

// Exact allowlist: only reviewed customer-facing pages and the offline app.
const pages = [
  ['public-site/approved-home.html', 'index.html'],
  ['public-site/approved-pricing.html', 'bang-gia.html'],
  ['public-site/concierge/index.html', 'dat-dich-vu/index.html'],
  ['public-site/xuong-so/index.html', 'xuong-so/index.html'],
  ['public-site/hieu-dao-tang-le/index.html', 'hieu-dao-tang-le/index.html'],
  ['tools/minh-triet-all-in-one-offline.html', 'all-in-one-offline.html'],
  ['public-site/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html', 'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html'],
  ['public-site/bien-khao/bat-tu-tu-tru-dan-nhap.html', 'bien-khao/bat-tu-tu-tru-dan-nhap.html'],
  ['public-site/bien-khao/tu-vi-dau-so-dan-nhap.html', 'bien-khao/tu-vi-dau-so-dan-nhap.html'],
  ['public-site/bien-khao/phat-so-hoc-dan-nhap.html', 'bien-khao/phat-so-hoc-dan-nhap.html'],
  ['public-site/bien-khao/kinh-dich-ung-dung-dan-nhap.html', 'bien-khao/kinh-dich-ung-dung-dan-nhap.html'],
  ['public-site/bien-khao/phong-thuy-dan-nhap.html', 'bien-khao/phong-thuy-dan-nhap.html'],
  ['public-site/bien-khao/than-so-hoc-pythagoras-dan-nhap.html', 'bien-khao/than-so-hoc-pythagoras-dan-nhap.html'],
  ['public-site/bien-khao/sinh-trac-van-tay-dan-nhap.html', 'bien-khao/sinh-trac-van-tay-dan-nhap.html'],
  ['public-site/bien-khao/bat-tu-tong-quan.html', 'bien-khao/bat-tu-tong-quan.html'],
  ['public-site/bien-khao/sinh-trac-van-tay-tong-quan.html', 'bien-khao/sinh-trac-van-tay-tong-quan.html'],
  ['public-site/approved-samples/phat-so-hoc-001.html', 'ban-doc-mau/phat-so-hoc-001.html'],
  ['public-site/approved-samples/phat-so-hoc-002.html', 'ban-doc-mau/phat-so-hoc-002.html'],
  ['public-site/approved-samples/phat-so-hoc-003.html', 'ban-doc-mau/phat-so-hoc-003.html']
];
for (const [source, target] of pages) await copy(source, target);

const urls = [
  '/', '/all-in-one-offline.html', '/bang-gia.html', '/dat-dich-vu/', '/xuong-so/', '/hieu-dao-tang-le/',
  ...pages.slice(5).map(([, target]) => '/' + target)
];
await writeFile(resolve(out, 'robots.txt'),
  'User-agent: *\nAllow: /\nSitemap: https://minh-triet-phuong-dong-public.onrender.com/sitemap.xml\n', 'utf8');
await writeFile(resolve(out, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  urls.map(path => '<url><loc>https://minh-triet-phuong-dong-public.onrender.com' + path + '</loc></url>').join('') +
  '</urlset>\n', 'utf8');
await writeFile(resolve(out, 'manifest.webmanifest'), JSON.stringify({
  name: 'Minh Triết Phương Đông', short_name: 'Minh Triết',
  start_url: '/', display: 'standalone', background_color: '#f5f1e8',
  theme_color: '#203b30', lang: 'vi'
}, null, 2) + '\n', 'utf8');
const core = ['/', '/index.html', '/all-in-one-offline.html', '/bang-gia.html', '/dat-dich-vu/', '/xuong-so/', ...urls.slice(5), '/robots.txt', '/sitemap.xml', '/manifest.webmanifest'];
await writeFile(resolve(out, 'sw.js'), `const CACHE = 'minh-triet-approved-public-v3';
const CORE = ${JSON.stringify(core)};
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE); await cache.addAll(CORE); await self.skipWaiting();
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
    const cache = await caches.open(CACHE), cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    try { return await fetch(request); }
    catch { return (await cache.match('/')) || new Response('Không thể tải nội dung lúc này.', { status: 503 }); }
  })());
});
`, 'utf8');

console.log('PASS: exact customer-facing allowlist assembled; private research, matrices, license generator and admin materials are excluded.');
