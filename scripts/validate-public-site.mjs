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
  'ads/ad-config.js',
  'ads/ad-slot.js',
  'ban-doc-mau/phat-so-hoc-001.html',
  'chinh-sach-bao-mat.html',
  'dieu-khoan-su-dung.html',
  'lien-he.html',
  'bang-gia.html',
  'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html',
  'dat-dich-vu/index.html',
  'index.html',
  'minh-triet-phuong-dong/index.html',
  'manifest.webmanifest',
  'robots.txt',
  'sitemap.xml',
  'sw.js',
  'xuong-so/index.html'
].sort();
assert.deepEqual(files, expected, 'Public artifact must contain only the explicitly approved allowlist.');

const forbiddenPaths = [
  '/preview-site/', '/research/', '/livestream/', '/design-review/',
  '/data/catalog/', '/tien-do.html',
  'source-register', 'source-register.json', 'domain-research-sources',
  'han-nom-source-register', 'ritual-evidence-register', 'so-register-extended'
];
const forbiddenTerms = [
  /\bDRAFT\b/i, /\bSPEC\b/i, /\bTODO\b/i, /\bNOT VERIFIED\b/i,
  /\bSOURCE ONLY\b/i, /\bINCLUDED IN BUILD\b/i, /\bVISIBLE IN UI\b/i,
  /\bLIVE VERIFIED\b/i, /đang xây dựng/iu, /đang chuẩn hóa/iu,
  /đang nạp/iu, /chưa hoàn thành/iu, /chờ xác minh/iu,
  /thư viện nguồn/iu, /danh mục nguồn/iu, /nguồn tư liệu và quyền sử dụng/iu,
  /bibliography/iu, /shelfmark/iu, /source-register/iu,
  /ctext\.org/iu, /cbeta/iu, /jstor/iu, /oxfordacademic/iu,
  /cambridge\.org/iu, /archive\.org/iu, /googleapis\.com/iu
];
for (const file of files) {
  assert.ok(!forbiddenPaths.some(term => file.includes(term)), 'Forbidden public path: ' + file);
  const ext = extname(file).toLowerCase();
  if (!['.html', '.js', '.css', '.json', '.xml', '.txt', '.webmanifest'].includes(ext)) continue;
  const content = await readFile(resolve(root, file), 'utf8');
  for (const term of forbiddenTerms) {
    assert.doesNotMatch(content, term, 'Internal content/source material detected in ' + file + ': ' + term);
  }
  assert.doesNotMatch(content, /https?:\\/\\/(?!zalo\\.me\\/09885599920|minh-triet-phuong-dong-public\\.onrender\\.com|www\\.sitemaps\\.org\\/schemas\\/sitemap\\/0\\.9|policies\\.google\\.com\\/technologies\\/partner-sites|www\\.google\\.com\\/settings\\/ads|www\\.aboutads\\.info\\/choices\\/|adsterra\\.com\\/|pagead2\\.googlesyndication\\.com\\/pagead\\/js\\/adsbygoogle\\.js)/iu,
    'Unapproved external URL detected in ' + file);
}
const home = await readFile(resolve(root, 'index.html'), 'utf8');
const pricing = await readFile(resolve(root, 'bang-gia.html'), 'utf8');
const intake = await readFile(resolve(root, 'dat-dich-vu/index.html'), 'utf8');
const so = await readFile(resolve(root, 'xuong-so/index.html'), 'utf8');
const essay = await readFile(resolve(root, 'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html'), 'utf8');
const sw = await readFile(resolve(root, 'sw.js'), 'utf8');
const alias = await readFile(resolve(root, 'minh-triet-phuong-dong/index.html'), 'utf8');
const sample = await readFile(resolve(root, 'ban-doc-mau/phat-so-hoc-001.html'), 'utf8');
const privacy = await readFile(resolve(root, 'chinh-sach-bao-mat.html'), 'utf8');
const terms = await readFile(resolve(root, 'dieu-khoan-su-dung.html'), 'utf8');
const contact = await readFile(resolve(root, 'lien-he.html'), 'utf8');
const adConfig = await readFile(resolve(root, 'ads/ad-config.js'), 'utf8');
const adSlot = await readFile(resolve(root, 'ads/ad-slot.js'), 'utf8');
assert.equal(alias, home, 'The legacy /minh-triet-phuong-dong/ route must serve the exact same app shell as /.');
assert.match(home, /role="tablist"/u);
assert.match(home, /data-tab="psh"/u);
assert.match(home, /aria-selected="true"/u);
assert.match(home, /id="screen-psh"/u);
assert.match(home, /PSH-SAMPLE-001/u);
assert.match(sample, /Bản luận giải mẫu minh họa \(Dữ liệu giả lập\)/u);
assert.doesNotMatch(sample, /DRAFT_COMPLETE_FOR_FOUNDER_REVIEW|APPROVED_PUBLIC_SAMPLE|public_allowed|commercial_allowed|Metadata nội bộ|Tự kiểm tra chất lượng/iu);

assert.match(sample, /data-free-reading-page="true"/u);
assert.equal((sample.match(/data-ad-slot=/g) || []).length, 2, 'PSH sample must have exactly two banner slots.');
assert.match(privacy, /Chính sách bảo mật/u);
assert.match(privacy, /web beacon/iu);
assert.match(privacy, /địa chỉ IP/u);
assert.match(terms, /Điều khoản sử dụng/u);
assert.match(contact, /0988 559 9920/u);
assert.match(adConfig, /provider: 'disabled'/u);
assert.match(adSlot, /data-free-reading-page/u);
assert.match(adSlot, /Quảng cáo/u);
assert.doesNotMatch(home + pricing + intake, /data-ad-slot|adsbygoogle|ad-slot\.js/iu, 'Ads must not load on home, pricing or booking/contact pages.');

assert.equal((pricing.match(/class="offer(?: special)?"/g) || []).length, 8, 'Public pricing must contain exactly eight offers.');

assert.match(home, /Minh Triết Phương Đông/u);
assert.ok(home.includes('href="/bang-gia.html"') && home.includes('href="/dat-dich-vu/"') && home.includes('href="/xuong-so/"'));
assert.ok(sw.includes('/minh-triet-phuong-dong/') && sw.includes('/ban-doc-mau/phat-so-hoc-001.html'));
for (const [price, pages] of [['500.000đ','06'],['1.000.000đ','11'],['1.500.000đ','16'],['2.000.000đ','22'],['2.500.000đ','27'],['3.000.000đ','32']]) {
  assert.ok(pricing.includes(price) && pricing.includes(pages + ' trang'), 'Missing tier: ' + price + ' / ' + pages + ' pages');
}
assert.match(pricing, /199\.000đ[\s\S]*?03 đơn hàng đầu tiên/u);
assert.match(pricing, /Gói Sơ Tâm/u);
assert.ok(pricing.includes('href="/dat-dich-vu/"'));
assert.ok(intake.includes('BƯỚC ') && intake.includes('Sao chép đơn & mở Zalo'));
assert.ok(intake.includes('Quyền truy cập cộng đồng tương ứng được cấp trọn đời'));
assert.ok(intake.includes('https://zalo.me/09885599920'));
assert.ok(so.includes('function ganzhi') && so.includes('window.print()'));
assert.ok(so.includes('VIỄN PHƯƠNG · HIỆU HÀN VIỄN'));
assert.ok(essay.includes('Kinh Dịch và Triết học ra quyết định'));
assert.ok(essay.includes('Synchronicity'));
assert.ok(essay.includes('Biên khảo bởi Tác giả: Viễn Phương · Hiệu: Hàn Viễn'));
assert.match(sw, /minh-triet-approved-public-v1/u);
assert.ok(sw.includes('/dat-dich-vu/') && sw.includes('/xuong-so/'));
assert.doesNotMatch(sw, /preview-site|\/research\/|livestream|design-review|source-register|tien-do/i);
console.log('PASS: exact public allowlist, privacy scan, six-tier pricing, concierge intake, Sớ PDF workshop, approved essay and PWA cache.');
