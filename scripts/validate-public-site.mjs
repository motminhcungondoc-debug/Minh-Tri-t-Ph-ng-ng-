import { readdir, readFile } from 'node:fs/promises';
import { resolve, relative, extname } from 'node:path';
import assert from 'node:assert/strict';

const root = resolve('dist-public');
const walk = async dir => {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map(entry => entry.isDirectory()
    ? walk(resolve(dir, entry.name))
    : [relative(root, resolve(dir, entry.name)).replaceAll('\\\\', '/')]));
  return nested.flat();
};
const files = (await walk(root)).sort();
const expected = [
  'bang-gia.html',
  'index.html',
  'manifest.webmanifest',
  'robots.txt',
  'sitemap.xml',
  'sw.js'
].sort();
assert.deepEqual(files, expected, 'Public artifact must contain only the explicitly approved allowlist.');

const forbiddenPaths = [
  '/preview-site/', '/research/', '/livestream/', '/design-review/',
  '/minh-triet-phuong-dong/', '/data/catalog/', '/tien-do.html',
  'source-register', 'source-register.json', 'domain-research-sources',
  'han-nom-source-register', 'ritual-evidence-register', 'so-register-extended'
];
const forbiddenTerms = [
  /\\bDRAFT\\b/i, /\\bSPEC\\b/i, /\\bTODO\\b/i, /\\bNOT VERIFIED\\b/i,
  /\\bSOURCE ONLY\\b/i, /\\bINCLUDED IN BUILD\\b/i, /\\bVISIBLE IN UI\\b/i,
  /\\bLIVE VERIFIED\\b/i, /đang xây dựng/iu, /đang chuẩn hóa/iu,
  /đang nạp/iu, /chưa hoàn thành/iu, /chờ xác minh/iu,
  /thư viện nguồn/iu, /danh mục nguồn/iu, /nguồn tư liệu và quyền sử dụng/iu,
  /bibliography/iu, /shelfmark/iu, /source-register/iu,
  /ctext\\.org/iu, /cbeta/iu, /jstor/iu, /oxfordacademic/iu,
  /stanford encyclopedia/iu, /cambridge\\.org/iu,
  /archive\\.org/iu, /googleapis\\.com/iu
];
for (const file of files) {
  assert.ok(!forbiddenPaths.some(term => file.includes(term)), 'Forbidden public path: ' + file);
  const ext = extname(file).toLowerCase();
  if (!['.html', '.js', '.css', '.json', '.xml', '.txt', '.webmanifest'].includes(ext)) continue;
  const content = await readFile(resolve(root, file), 'utf8');
  for (const term of forbiddenTerms) {
    assert.doesNotMatch(content, term, 'Internal content/source material detected in ' + file + ': ' + term);
  }
  assert.doesNotMatch(content, /https?:\\/\\/(?!zalo\\.me\\/09885599920|minh-triet-phuong-dong-public\\.onrender\\.com)/iu,
    'Unapproved external URL detected in ' + file);
}
const home = await readFile(resolve(root, 'index.html'), 'utf8');
const pricing = await readFile(resolve(root, 'bang-gia.html'), 'utf8');
assert.match(home, /Minh Triết Phương Đông/u);
assert.match(home, /href="\\/bang-gia\\.html"/u);
assert.match(pricing, /500\\.000đ[\\s\\S]*?06 trang/u);
assert.match(pricing, /1\\.000\\.000đ[\\s\\S]*?11 trang/u);
assert.match(pricing, /1\\.500\\.000đ[\\s\\S]*?16 trang/u);
assert.match(pricing, /2\\.000\\.000đ[\\s\\S]*?22 trang/u);
assert.match(pricing, /2\\.500\\.000đ[\\s\\S]*?27 trang/u);
assert.match(pricing, /3\\.000\\.000đ[\\s\\S]*?32 trang trở lên/u);
assert.match(pricing, /199\\.000đ[\\s\\S]*?03 đơn hàng đầu tiên/u);
assert.match(pricing, /Bản đọc khởi điểm miễn phí/u);
const sw = await readFile(resolve(root, 'sw.js'), 'utf8');
assert.match(sw, /minh-triet-approved-public-v1/u);
assert.doesNotMatch(sw, /preview-site|research|livestream|design-review|source-register|tien-do/i);
console.log('PASS: exact public allowlist, internal/source leakage scan, URL allowlist, six-tier pricing and clean service-worker cache.');
