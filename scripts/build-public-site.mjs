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
await copy('public-site/approved-pricing.html', 'bang-gia.html');
await copy('public-site/concierge/index.html', 'dat-dich-vu/index.html');
await copy('public-site/xuong-so/index.html', 'xuong-so/index.html');
await copy('public-site/hieu-dao-tang-le/index.html', 'hieu-dao-tang-le/index.html');
await copy('public-site/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html', 'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html');
await copy('tools/minh-triet-all-in-one-offline.html', 'all-in-one-offline.html');
await copy('public-site/bien-khao/bat-tu-tu-tru-dan-nhap.html', 'bien-khao/bat-tu-tu-tru-dan-nhap.html');
await copy('public-site/bien-khao/tu-vi-dau-so-dan-nhap.html', 'bien-khao/tu-vi-dau-so-dan-nhap.html');
await copy('public-site/bien-khao/phat-so-hoc-dan-nhap.html', 'bien-khao/phat-so-hoc-dan-nhap.html');
await copy('public-site/bien-khao/kinh-dich-ung-dung-dan-nhap.html', 'bien-khao/kinh-dich-ung-dung-dan-nhap.html');
await copy('public-site/bien-khao/phong-thuy-dan-nhap.html', 'bien-khao/phong-thuy-dan-nhap.html');
await copy('public-site/bien-khao/than-so-hoc-pythagoras-dan-nhap.html', 'bien-khao/than-so-hoc-pythagoras-dan-nhap.html');
await copy('public-site/bien-khao/sinh-trac-van-tay-dan-nhap.html', 'bien-khao/sinh-trac-van-tay-dan-nhap.html');

await writeFile(resolve(out, 'robots.txt'),
  'User-agent: *\nAllow: /\nSitemap: https://minh-triet-phuong-dong-public.onrender.com/sitemap.xml\n', 'utf8');
await writeFile(resolve(out, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/all-in-one-offline.html</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/bang-gia.html</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/dat-dich-vu/</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/xuong-so/</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/hieu-dao-tang-le/</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html</loc></url><url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/bat-tu-tu-tru-dan-nhap.html</loc></url><url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/tu-vi-dau-so-dan-nhap.html</loc></url><url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/phat-so-hoc-dan-nhap.html</loc></url><url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/kinh-dich-ung-dung-dan-nhap.html</loc></url><url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/phong-thuy-dan-nhap.html</loc></url><url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/than-so-hoc-pythagoras-dan-nhap.html</loc></url><url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/sinh-trac-van-tay-dan-nhap.html</loc></url>' +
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
await writeFile(resolve(out, 'sw.js'), `const CACHE = 'minh-triet-approved-public-v2';
const CORE = ['/', '/index.html', '/all-in-one-offline.html', '/bang-gia.html', '/dat-dich-vu/', '/xuong-so/', '/hieu-dao-tang-le/', '/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html', '/bien-khao/bat-tu-tu-tru-dan-nhap.html', '/bien-khao/tu-vi-dau-so-dan-nhap.html', '/bien-khao/phat-so-hoc-dan-nhap.html', '/bien-khao/kinh-dich-ung-dung-dan-nhap.html', '/bien-khao/phong-thuy-dan-nhap.html', '/bien-khao/than-so-hoc-pythagoras-dan-nhap.html', '/bien-khao/sinh-trac-van-tay-dan-nhap.html', '/robots.txt', '/sitemap.xml', '/manifest.webmanifest'];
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

console.log('PASS: public allowlist assembled with approved homepage, pricing, concierge intake, Sớ workshop and one approved essay.');
console.log('Quarantined from dist-public: app workspaces, preview-site, research, livestream, design-review, progress pages, raw catalogues and research datasets.');
