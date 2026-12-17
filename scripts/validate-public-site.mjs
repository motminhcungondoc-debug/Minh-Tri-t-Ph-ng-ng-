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
  'bang-gia.html',
  'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html',
  'dat-dich-vu/index.html',
  'index.html',
  'manifest.webmanifest',
  'robots.txt',
  'sitemap.xml',
  'sw.js',
  'xuong-so/index.html'
].sort();
assert.deepEqual(files, expected, 'Public artifact must contain only the explicitly approved allowlist.');

const forbiddenPaths = [
  '/preview-site/', '/research/', '/livestream/', '/design-review/',
  '/minh-triet-phuong-dong/', '/data/catalog/', '/tien-do.html',
  'source-register', 'source-register.json', 'domain-research-sources',
  'han-nom-source-register', 'ritual-evidence-register', 'so-register-extended'
];
const forbiddenTerms = [
  /\bDRAFT\b/i, /\bSPEC\b/i, /\bTODO\b/i, /\bNOT VERIFIED\b/i,
  /\bSOURCE ONLY\b/i, /\bINCLUDED IN BUILD\b/i, /\bVISIBLE IN UI\b/i,
  /\bLIVE VERIFIED\b/i, /đang xây dựng/iu, /đang chuẩn hóa/iu,
  /đang nạp/iu, /chưa hoàn thành/iu, /chờ xác minh/iu,
  /thư viện nguồn/iu, /danh mục nguồn/iu, /nguồn tư liệu và quyền sử dụng/iu,
  /bibliography/iu, /shelfmark/iu, /source-register/iu, /tài liệu tham chiếu học thuật/iu, /tài liệu tham khảo/iu,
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
  // Strict clean-public gate: only first-party URLs and the sitemap namespace may remain.
  assert.doesNotMatch(content, /https?:\/\/(?!minh-triet-phuong-dong-public\.onrender\.com(?:[/:?#"' \t]|$)|www\.sitemaps\.org\/schemas\/sitemap\/0\.9(?:[?#"' \t]|$))/iu,
    'External URL detected in public artifact: ' + file);
  assert.doesNotMatch(content, /(?:href|src|action|poster)\s*=\s*["']\s*\/\//iu,
    'Protocol-relative external link detected in public artifact: ' + file);
  const domainScan = content
    .replace(/https?:\/\/minh-triet-phuong-dong-public\.onrender\.com[^\s"'<>]*/giu, ' ')
    .replace(/https?:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9[^\s"'<>]*/giu, ' ');
  assert.doesNotMatch(domainScan, /\b(?:[a-z0-9-]+\.)+(?:com|org|net|edu|gov|io|vn|info|biz)\b/iu,
    'External domain name detected in public artifact: ' + file);
  assert.doesNotMatch(content, /\b(?:pubmed|pmc\.ncbi|ncbi\.nlm|nih\.gov|google scholar|apa psycnet|nist\.gov|iso\.org|wikipedia|jstor|oxford academic|cambridge\.org|doi\.org|arxiv\.org|chinese text project|stanford encyclopedia|journal of analytical psychology|princeton university press|tài liệu tham chiếu học thuật|tài liệu tham khảo|nguồn tham khảo)\b/iu,
    'External research source name/domain detected in public artifact: ' + file);
  const visibleText = content
    .replace(/<!--[\s\S]*?-->/gu, ' ')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/giu, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/giu, ' ')
    .replace(/<[^>]+>/gu, ' ');
  assert.doesNotMatch(visibleText, /(?:\[\s*(?:\d{1,3}|source|citation|reference|nguồn)\s*\]|【\s*(?:\d{1,3}|来源)\s*】|［\s*\d{1,3}\s*］)/iu,
    'Automatic citation marker detected in visible public text: ' + file);
  assert.doesNotMatch(content, /<sup\b[^>]*>\s*\d+\s*<\/sup>/iu,
    'Superscript citation marker detected in public artifact: ' + file);
  assert.doesNotMatch(visibleText, /\b(?:PMID|PMCID|DOI|ISBN|ISSN|arXiv)\b/iu,
    'Bibliographic identifier detected in visible public text: ' + file);
}
const home = await readFile(resolve(root, 'index.html'), 'utf8');
const pricing = await readFile(resolve(root, 'bang-gia.html'), 'utf8');
const intake = await readFile(resolve(root, 'dat-dich-vu/index.html'), 'utf8');
const so = await readFile(resolve(root, 'xuong-so/index.html'), 'utf8');
const essay = await readFile(resolve(root, 'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html'), 'utf8');
const sw = await readFile(resolve(root, 'sw.js'), 'utf8');
assert.match(home, /Minh Triết Phương Đông/u);
assert.ok(home.includes('href="/bang-gia.html"') && home.includes('href="/dat-dich-vu/"') && home.includes('href="/xuong-so/"'));
for (const [price, pages] of [['500.000đ','06'],['1.000.000đ','11'],['1.500.000đ','16'],['2.000.000đ','22'],['2.500.000đ','27'],['3.000.000đ','32']]) {
  assert.ok(pricing.includes(price) && pricing.includes(pages + ' trang'), 'Missing tier: ' + price + ' / ' + pages + ' pages');
}
assert.match(pricing, /199\.000đ[\s\S]*?03 đơn hàng đầu tiên/u);
assert.match(pricing, /Gói Sơ Tâm/u);
assert.ok(pricing.includes('href="/dat-dich-vu/"'));
assert.ok(intake.includes('BƯỚC ') && intake.includes('Sao chép đơn & thông tin liên hệ'));
assert.ok(intake.includes('Quyền truy cập cộng đồng tương ứng được cấp trọn đời'));
assert.ok(intake.includes('09885599920') && !intake.includes('https://'));
assert.ok(so.includes('function ganzhi') && so.includes('window.print()'));
assert.ok(so.includes('VIỄN PHƯƠNG · HIỆU HÀN VIỄN'));
assert.ok(essay.includes('Kinh Dịch và Triết học ra quyết định'));
assert.ok(essay.includes('Synchronicity'));
assert.ok(essay.includes('Biên khảo bởi Tác giả: Viễn Phương · Hiệu: Hàn Viễn'));
assert.match(sw, /minh-triet-approved-public-v1/u);
assert.ok(sw.includes('/dat-dich-vu/') && sw.includes('/xuong-so/'));
assert.doesNotMatch(sw, /preview-site|\/research\/|livestream|design-review|source-register|tien-do/i);
console.log('PASS: exact public allowlist, privacy scan, six-tier pricing, concierge intake, Sớ PDF workshop, approved essay and PWA cache.');

// Research drafts and internal logs must never be part of the public artifact.
assert.ok(!files.some(file => file.startsWith('research-drafts/') || file.startsWith('research-private/')),
  'Private research drafts/logs must never enter dist-public.');
