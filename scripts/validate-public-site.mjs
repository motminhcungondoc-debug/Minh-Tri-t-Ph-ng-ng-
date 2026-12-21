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
  'index.html',
  'manifest.webmanifest',
  'minh-triet-phuong-dong/index.html',
  'phong-thuy/index.html',
  'robots.txt',
  'sitemap.xml',
  'sw.js',
  'xuong-so/index.html'
].sort();
assert.deepEqual(files, expected, 'Public artifact must contain only the approved allowlist.');

const forbiddenTerms = [
  /\bDRAFT\b/i, /\bTODO\b/i, /\bNOT VERIFIED\b/i, /Metadata nội bộ/iu,
  /Tự kiểm tra chất lượng/iu, /source-register/iu, /thư viện nguồn/iu,
  /danh mục nguồn/iu, /nguồn tư liệu và quyền sử dụng/iu
];
const allowedExternal = [
  /^https:\/\/zalo\.me\/09885599920(?:[/?#]|$)/i,
  /^https:\/\/minh-triet-phuong-dong-public\.onrender\.com(?:[/?#]|$)/i,
  /^https:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9$/i,
  /^http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9$/i,
  /^https:\/\/schema\.org$/i
];
for (const file of files) {
  const ext = extname(file).toLowerCase();
  if (!['.html', '.js', '.css', '.json', '.xml', '.txt', '.webmanifest'].includes(ext)) continue;
  const content = await readFile(resolve(root, file), 'utf8');
  for (const term of forbiddenTerms) assert.doesNotMatch(content, term, 'Internal draft metadata found in ' + file);
  const urls = content.match(/https?:\/\/[^\s"'<>]+/giu) || [];
  for (const url of urls) assert.ok(allowedExternal.some(rule => rule.test(url)), 'Unapproved external URL in ' + file + ': ' + url);
}
const home = await readFile(resolve(root, 'index.html'), 'utf8');
const alias = await readFile(resolve(root, 'minh-triet-phuong-dong/index.html'), 'utf8');
assert.equal(alias, home, 'The legacy route must match the root app shell exactly.');
for (const id of ['001','002','003']) {
  const page = await readFile(resolve(root, 'ban-doc-mau/phat-so-hoc-' + id + '.html'), 'utf8');
  assert.match(page, /Dữ liệu(?: hoàn toàn)? giả lập/u);
  assert.match(page, /https:\/\/zalo\.me\/09885599920/u);
  assert.match(page, /199\.000đ/u);
  assert.match(page, /canonical/u);
}
assert.match(home, /phat-so-hoc-002\.html/u);
assert.match(home, /phat-so-hoc-003\.html/u);
const phongThuy = await readFile(resolve(root, 'phong-thuy/index.html'), 'utf8');
assert.match(phongThuy, /Hồ sơ gia chủ/u);
assert.match(phongThuy, /Không gian Thầy/u);
assert.match(phongThuy, /Học viện/u);
assert.match(phongThuy, /localStorage/u);
assert.match(phongThuy, /Bát Trạch/u);
assert.match(phongThuy, /Huyền Không/u);
assert.match(phongThuy, /In \/ Lưu PDF/u);
assert.doesNotMatch(phongThuy, /zalo\.me|checkout|payment intent/iu);
assert.ok(phongThuy.includes('DeviceOrientationEvent'));
assert.ok(phongThuy.includes('rotate-house'));
assert.ok(phongThuy.includes('roomDimensions'));
assert.ok(phongThuy.includes('room-length'));
assert.ok(phongThuy.includes('floor-select'));
assert.ok(phongThuy.includes('Kích thước các khu vực'));
assert.ok(home.includes('href="/phong-thuy/"'));
const sitemap = await readFile(resolve(root, 'sitemap.xml'), 'utf8');
assert.ok(sitemap.includes('/phong-thuy/'), 'Missing Phong Thuy app from sitemap.');
const sw = await readFile(resolve(root, 'sw.js'), 'utf8');
assert.ok(sw.includes('/phong-thuy/'), 'Missing Phong Thuy app from service worker cache.');
for (const id of ['001','002','003']) {
  const path = '/ban-doc-mau/phat-so-hoc-' + id + '.html';
  assert.ok(sitemap.includes(path), 'Missing sample from sitemap: ' + path);
  assert.ok(sw.includes(path), 'Missing sample from service worker cache: ' + path);
}
const intake = await readFile(resolve(root, 'dat-dich-vu/index.html'), 'utf8');
assert.ok(!intake.includes('zalo.me'));
assert.ok(!home.includes('zalo.me'));
console.log('PASS: exact allowlist, privacy scan, SEO metadata, sample links, sitemap, PWA cache and verified-contact boundary.');
