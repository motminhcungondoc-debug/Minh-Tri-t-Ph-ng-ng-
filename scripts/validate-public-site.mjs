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
  'robots.txt',
  'sitemap.xml',
  'tro-ly/index.html',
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
  /^https:\/\/minh-triet-phuong-dong-public\.onrender\.com(?:[/?#]|$)/i,
  /^https:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9$/i,
  /^https:\/\/schema\.org$/i
];
for (const file of files) {
  const ext = extname(file).toLowerCase();
  if (!['.html', '.js', '.css', '.json', '.xml', '.txt', '.webmanifest'].includes(ext)) continue;
  const content = await readFile(resolve(root, file), 'utf8');
  for (const term of forbiddenTerms) assert.doesNotMatch(content, term, 'Internal draft metadata found in ' + file);
  const urls = content.match(/https?:\/\/[^\s"'<>]+/giu) || [];
  for (const url of urls) {
    if (file === 'sitemap.xml' && url === 'http://www.sitemaps.org/schemas/sitemap/0.9') continue;
    assert.ok(allowedExternal.some(rule => rule.test(url)), 'Unapproved external URL in ' + file + ': ' + url);
  }
  assert.doesNotMatch(content, /zalo\.me/iu, 'Unverified contact destination found in ' + file);
}
const assistant = await readFile(resolve(root, 'tro-ly/index.html'), 'utf8');
assert.match(assistant, /meta name="mt-ai-endpoint"/u, 'AI assistant endpoint must be configurable without embedding credentials');
assert.match(assistant, /AI chưa được kích hoạt/u, 'The public assistant must not pretend to be live before configuration');
assert.doesNotMatch(assistant, /zalo\.me|0988559920|answers=\[|function reply\(/iu, 'No unverified contact or scripted fake AI replies may be published');
assert.match(assistant, /draft_new_han_text/u, 'Assistant must support the Han-text mode');

const soworkshop = await readFile(resolve(root, 'xuong-so/index.html'), 'utf8');
assert.match(soworkshop, /function isHanOnlyText/u, 'Public Sớ workshop must reject Quốc ngữ and Latin sớ text');
assert.match(soworkshop, /id="print" type="button" disabled/u, 'Public Sớ printing must remain locked pending internal review');
assert.match(soworkshop, /Không nhập văn sớ Quốc ngữ/u, 'Public Sớ workshop must state the Han-only rule');
assert.doesNotMatch(soworkshop, /VĂN SỚ LỄ PHỔ THÔNG|BẢN MẪU PHỔ THÔNG|function makeVietnameseSow/u, 'No Quốc ngữ sớ generator may be published');

const home = await readFile(resolve(root, 'index.html'), 'utf8');
const alias = await readFile(resolve(root, 'minh-triet-phuong-dong/index.html'), 'utf8');
assert.equal(alias, home, 'The legacy route must match the root app shell exactly.');
for (const id of ['001','002','003']) {
  const page = await readFile(resolve(root, 'ban-doc-mau/phat-so-hoc-' + id + '.html'), 'utf8');
  assert.match(page, /Dữ liệu hoàn toàn giả lập/u);
  assert.match(page, /href="\/dat-dich-vu\/"/u);
  assert.match(page, /199\.000đ/u);
  assert.match(page, /canonical/u);
}
assert.match(home, /phat-so-hoc-002\.html/u);
assert.match(home, /phat-so-hoc-003\.html/u);
const sitemap = await readFile(resolve(root, 'sitemap.xml'), 'utf8');
const sw = await readFile(resolve(root, 'sw.js'), 'utf8');
for (const id of ['001','002','003']) {
  const path = '/ban-doc-mau/phat-so-hoc-' + id + '.html';
  assert.ok(sitemap.includes(path), 'Missing sample from sitemap: ' + path);
  assert.ok(sw.includes(path), 'Missing sample from service worker cache: ' + path);
}
const intake = await readFile(resolve(root, 'dat-dich-vu/index.html'), 'utf8');
