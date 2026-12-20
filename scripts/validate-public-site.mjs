import { readdir, readFile } from 'node:fs/promises';
import { resolve, relative, extname } from 'node:path';
import assert from 'node:assert/strict';

const root = resolve('dist-public');
const walk = async dir => {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map(entry => entry.isDirectory()
    ? walk(resolve(dir, entry.name))
    : [relative(root, resolve(dir, entry.name)).replaceAll('\\', '/')]));
  return nested.flat();
};
const files = (await walk(root)).sort();
const expected = [
  'ban-doc-mau/phat-so-hoc-001.html',
  'ban-doc-mau/phat-so-hoc-002.html',
  'ban-doc-mau/phat-so-hoc-003.html',
  'bang-gia.html',
  'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html',
  'dat-dich-vu/index.html',
  'icon-192.svg',
  'icon-512.svg',
  'index.html',
  'manifest.webmanifest',
  'minh-triet-phuong-dong/index.html',
  'robots.txt',
  'sitemap.xml',
  'sw.js',
  'thu-vien-tu-dong.html',
  'xuong-so/index.html'
].sort();
assert.deepEqual(files, expected, 'Public artifact must contain only the approved allowlist.');

const forbiddenTerms = [
  /\bDRAFT\b/i, /\bTODO\b/i, /\bNOT VERIFIED\b/i, /Metadata nội bộ/iu,
  /Tự kiểm tra chất lượng/iu, /source-register/iu, /thư viện nguồn/iu,
  /danh mục nguồn/iu, /nguồn tư liệu và quyền sử dụng/iu,
  /nguồn tham khảo/iu, /tài liệu tham khảo/iu, /bibliography/iu, /references/iu
];
const allowedExternal = [
  /^https:\/\/minh-triet-phuong-dong-public\.onrender\.com(?:[/?#]|$)/i,
  /^https:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9$/i,
  /^http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9$/i,
  /^http:\/\/www\.w3\.org\/2000\/svg$/i,
  /^https:\/\/schema\.org$/i
];
for (const file of files) {
  const ext = extname(file).toLowerCase();
  if (!['.html', '.js', '.css', '.json', '.xml', '.txt', '.webmanifest', '.svg'].includes(ext)) continue;
  const content = await readFile(resolve(root, file), 'utf8');
  const visibleContent = content.replace(/<script\b[\s\S]*?<\/script>/giu, '').replace(/<style\b[\s\S]*?<\/style>/giu, '');
  for (const term of forbiddenTerms) assert.doesNotMatch(visibleContent, term, 'Public source/reference text or internal draft metadata found in ' + file);
  assert.doesNotMatch(content, /zalo\\.me/iu, 'Unverified contact destination must not be public.');
  const urls = content.match(/https?:\/\/[^\s"'<>]+/giu) || [];
  for (const url of urls) assert.ok(allowedExternal.some(rule => rule.test(url)), 'Unapproved external URL in ' + file + ': ' + url);
}
const home = await readFile(resolve(root, 'index.html'), 'utf8');
const alias = await readFile(resolve(root, 'minh-triet-phuong-dong/index.html'), 'utf8');
assert.equal(alias, home, 'The legacy route must match the app shell exactly.');
for (const id of ['001','002','003']) {
  const page = await readFile(resolve(root, 'ban-doc-mau/phat-so-hoc-' + id + '.html'), 'utf8');
  assert.match(page, /Dữ liệu hoàn toàn giả lập/u);
  assert.match(page, /199\.000đ/u);
  assert.match(page, /canonical/u);
}
assert.match(home, /phat-so-hoc-002\.html/u);
assert.match(home, /phat-so-hoc-003\.html/u);

const library = await readFile(resolve(root, 'thu-vien-tu-dong.html'), 'utf8');
assert.match(library, /public-library\.json/u);
assert.match(library, /FOUNDER_APPROVED/u);
assert.match(library, /public_content/u);
assert.doesNotMatch(library, /contents["']?,\s*["']data/u, 'Library must never enumerate the data directory.');
assert.match(library, /beforeinstallprompt/u);
assert.match(library, /serviceWorker\.register/u);
const manifest = JSON.parse(await readFile(resolve(root, 'manifest.webmanifest'), 'utf8'));
assert.ok(manifest.icons.some(icon => icon.src === '/icon-192.svg'));
assert.ok(manifest.icons.some(icon => icon.src === '/icon-512.svg'));
assert.match(home, /beforeinstallprompt/u);
assert.match(home, /Thêm vào Màn hình chính/u);
const sitemap = await readFile(resolve(root, 'sitemap.xml'), 'utf8');
const sw = await readFile(resolve(root, 'sw.js'), 'utf8');
assert.ok(sitemap.includes('/thu-vien-tu-dong.html'), 'Library missing from sitemap.');
assert.ok(sw.includes('/thu-vien-tu-dong.html'), 'Library missing from service worker cache.');
assert.ok(sw.includes('/icon-192.svg') && sw.includes('/icon-512.svg'), 'PWA icons missing from service worker cache.');

const intake = await readFile(resolve(root, 'dat-dich-vu/index.html'), 'utf8');
assert.doesNotMatch(intake, /zalo\\.me/iu, 'Unverified contact destination must not be public.');
console.log('PASS: exact public allowlist, no-source scan, sanitized library gate, PWA manifest/icons and install flow.');
