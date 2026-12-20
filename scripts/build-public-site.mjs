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

// Strict public allowlist. Internal seed files and research drafts are never copied.
const pages = [
  ['public-site/approved-home.html', 'index.html'],
  ['public-site/approved-home.html', 'minh-triet-phuong-dong/index.html'],
  ['public-site/approved-samples/phat-so-hoc-001.html', 'ban-doc-mau/phat-so-hoc-001.html'],
  ['public-site/approved-samples/phat-so-hoc-002.html', 'ban-doc-mau/phat-so-hoc-002.html'],
  ['public-site/approved-samples/phat-so-hoc-003.html', 'ban-doc-mau/phat-so-hoc-003.html'],
  ['public-site/approved-pricing.html', 'bang-gia.html'],
  ['public-site/concierge/index.html', 'dat-dich-vu/index.html'],
  ['public-site/xuong-so/index.html', 'xuong-so/index.html'],
  ['public-site/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html', 'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html'],
  ['thu-vien-tu-dong.html', 'thu-vien-tu-dong.html'],
  ['public-site/icon-192.svg', 'icon-192.svg'],
  ['public-site/icon-512.svg', 'icon-512.svg']
];
for (const [source, target] of pages) await copy(source, target);

const urls = [
  '/', '/minh-triet-phuong-dong/',
  '/ban-doc-mau/phat-so-hoc-001.html',
  '/ban-doc-mau/phat-so-hoc-002.html',
  '/ban-doc-mau/phat-so-hoc-003.html',
  '/bang-gia.html', '/dat-dich-vu/', '/xuong-so/',
  '/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html',
  '/thu-vien-tu-dong.html'
];
const origin = 'https://minh-triet-phuong-dong-public.onrender.com';
await writeFile(resolve(out, 'robots.txt'),
  'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n', 'utf8');
await writeFile(resolve(out, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  urls.map(path => '<url><loc>' + origin + path + '</loc></url>').join('') +
  '</urlset>\n', 'utf8');
await writeFile(resolve(out, 'manifest.webmanifest'), JSON.stringify({
  name: 'Minh Triết Phương Đông', short_name: 'Minh Triết',
  start_url: '/', scope: '/', display: 'standalone',
  background_color: '#f5f1e8', theme_color: '#203b30', lang: 'vi',
  icons: [
    { src: '/icon-192.svg', sizes: '192x192', type: 'image/svg+xml', purpose: 'any maskable' },
    { src: '/icon-512.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'any maskable' }
  ]
}, null, 2) + '\n', 'utf8');
const cache = urls.concat(['/robots.txt', '/sitemap.xml', '/manifest.webmanifest', '/icon-192.svg', '/icon-512.svg']);
const sw = [
  "const CACHE = 'minh-triet-approved-public-v3';",
  'const CORE = ' + JSON.stringify(cache) + ';',
  "self.addEventListener('install', event => event.waitUntil((async () => {",
  '  const cache = await caches.open(CACHE);',
  '  await cache.addAll(CORE);',
  '  await self.skipWaiting();',
  '})()));',
  "self.addEventListener('activate', event => event.waitUntil((async () => {",
  '  const keys = await caches.keys();',
  "  await Promise.all(keys.filter(key => key.startsWith('minh-triet-approved-public-') && key !== CACHE).map(key => caches.delete(key)));",
  '  await self.clients.claim();',
  '})()));',
  "self.addEventListener('fetch', event => {",
  '  const request = event.request;',
  "  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;",
  '  event.respondWith((async () => {',
  '    const cache = await caches.open(CACHE);',
  '    if (request.mode === "navigate") {',
  '      try { const fresh = await fetch(new Request(request, { cache: "no-cache" })); if (fresh.ok) await cache.put(request, fresh.clone()); return fresh; }',
  '      catch { return (await cache.match(request, { ignoreSearch: true })) || (await cache.match(new URL(request.url).pathname)) || (await cache.match("/")) || new Response("Không thể tải nội dung lúc này.", { status: 503 }); }',
  '    }',
  '    const cached = await cache.match(request, { ignoreSearch: true });',
  '    if (cached) return cached;',
  '    try { return await fetch(request); } catch { return new Response("Không thể tải nội dung lúc này.", { status: 503 }); }',
  '  })());',
  '});',
  ''
].join('\n');
await writeFile(resolve(out, 'sw.js'), sw, 'utf8');
console.log('PASS: 10 approved HTML routes, 2 app icons, manifest and service worker generated.');
