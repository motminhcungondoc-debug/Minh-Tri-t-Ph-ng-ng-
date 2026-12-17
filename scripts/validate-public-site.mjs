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
  'all-in-one-offline.html','bang-gia.html',
  'ban-doc-mau/phat-so-hoc-001.html','ban-doc-mau/phat-so-hoc-002.html','ban-doc-mau/phat-so-hoc-003.html',
  'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html',
  'bien-khao/bat-tu-tu-tru-dan-nhap.html','bien-khao/bat-tu-tong-quan.html',
  'bien-khao/tu-vi-dau-so-dan-nhap.html','bien-khao/phat-so-hoc-dan-nhap.html',
  'bien-khao/kinh-dich-ung-dung-dan-nhap.html','bien-khao/phong-thuy-dan-nhap.html',
  'bien-khao/than-so-hoc-pythagoras-dan-nhap.html','bien-khao/sinh-trac-van-tay-dan-nhap.html',
  'bien-khao/sinh-trac-van-tay-tong-quan.html',
  'dat-dich-vu/index.html','hieu-dao-tang-le/index.html','index.html','manifest.webmanifest','robots.txt','sitemap.xml','sw.js','xuong-so/index.html'
].sort();
assert.deepEqual(files, expected, 'Public artifact must contain only the explicitly approved allowlist.');

const forbiddenPaths = [
  '/preview-site/','/research/','/livestream/','/design-review/','/minh-triet-phuong-dong/',
  '/data/catalog/','/tien-do.html','source-register','source-register.json','domain-research-sources',
  'han-nom-source-register','ritual-evidence-register','so-register-extended'
];
const forbiddenTerms = [
  /\bDRAFT\b/i,/\bSPEC\b/i,/\bTODO\b/i,/\bNOT VERIFIED\b/i,
  /\bSOURCE ONLY\b/i,/\bINCLUDED IN BUILD\b/i,/\bVISIBLE IN UI\b/i,/\bLIVE VERIFIED\b/i,
  /đang xây dựng/iu,/đang chuẩn hóa/iu,/đang nạp/iu,/chưa hoàn thành/iu,/chờ xác minh/iu,
  /thư viện nguồn/iu,/danh mục nguồn/iu,/nguồn tư liệu và quyền sử dụng/iu,
  /bibliography/iu,/shelfmark/iu,/source-register/iu,
  /ctext\.org/iu,/cbeta/iu,/jstor/iu,/oxfordacademic/iu,/cambridge\.org/iu,/archive\.org/iu,/googleapis\.com/iu,
  /sourceRepository|sourceCommit|sourceLicense|sourceNotice/iu,
  /-----BEGIN (?:RSA )?PRIVATE KEY-----|-----END (?:RSA )?PRIVATE KEY-----/iu
];
for (const file of files) {
  assert.ok(!forbiddenPaths.some(term => file.includes(term)), 'Forbidden public path: ' + file);
  const ext = extname(file).toLowerCase();
  if (!['.html','.js','.css','.json','.xml','.txt','.webmanifest'].includes(ext)) continue;
  const content = await readFile(resolve(root, file), 'utf8');
  for (const term of forbiddenTerms) assert.doesNotMatch(content, term, 'Internal content/source material detected in ' + file + ': ' + term);
  assert.doesNotMatch(content, /https?:\/\/(?!minh-triet-phuong-dong-public\.onrender\.com(?:[/:?#"' \t]|$)|www\.sitemaps\.org\/schemas\/sitemap\/0\.9(?:[?#"' \t]|$))/iu,
    'External URL detected in public artifact: ' + file);
  assert.doesNotMatch(content, /(?:href|src|action|poster)\s*=\s*["']\s*\/\//iu,
    'Protocol-relative external link detected in public artifact: ' + file);
  const domainScan = content
    .replace(/https?:\/\/minh-triet-phuong-dong-public\.onrender\.com[^\s"'<>]*/giu, ' ')
    .replace(/https?:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9[^\s"'<>]*/giu, ' ');
  assert.doesNotMatch(domainScan, /\b(?:[a-z0-9-]+\.)+(?:com|org|net|edu|gov|io|vn|info|biz)\b/iu,
    'External domain name detected in public artifact: ' + file);
  assert.doesNotMatch(content, /\b(?:pubmed|pmc\.ncbi|ncbi\.nlm|nih\.gov|google scholar|apa psycnet|nist\.gov|iso\.org|wikipedia|jstor|oxford academic|cambridge\.org|doi\.org|arxiv\.org|chinese text project|stanford encyclopedia|journal of analytical psychology|tài liệu tham chiếu học thuật|tài liệu tham khảo|nguồn tham khảo)\b/iu,
    'External research source name/domain detected in public artifact: ' + file);
  const visibleText = content.replace(/<!--[\s\S]*?-->/gu,' ')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/giu,' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/giu,' ')
    .replace(/<[^>]+>/gu,' ');
  assert.doesNotMatch(visibleText, /(?:\[\s*(?:\d{1,3}|source|citation|reference|nguồn)\s*\]|【\s*(?:\d{1,3}|来源)\s*】|［\s*\d{1,3}\s*］)/iu,
    'Automatic citation marker detected in visible public text: ' + file);
  assert.doesNotMatch(content, /<sup\b[^>]*>\s*\d+\s*<\/sup>/iu,
    'Superscript citation marker detected in public artifact: ' + file);
  assert.doesNotMatch(visibleText, /\b(?:PMID|PMCID|DOI|ISBN|ISSN|arXiv)\b/iu,
    'Bibliographic identifier detected in visible public text: ' + file);
}
const home = await readFile(resolve(root,'index.html'),'utf8');
const pricing = await readFile(resolve(root,'bang-gia.html'),'utf8');
const intake = await readFile(resolve(root,'dat-dich-vu/index.html'),'utf8');
const so = await readFile(resolve(root,'xuong-so/index.html'),'utf8');
const funeral = await readFile(resolve(root,'hieu-dao-tang-le/index.html'),'utf8');
const app = await readFile(resolve(root,'all-in-one-offline.html'),'utf8');
const essay = await readFile(resolve(root,'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html'),'utf8');
const sw = await readFile(resolve(root,'sw.js'),'utf8');
assert.ok(home.includes('href="/all-in-one-offline.html"'));
assert.ok(home.includes('href="/hieu-dao-tang-le/"'),'Homepage must expose the Hiếu Đạo feature card and quick navigation.');
assert.ok(funeral.includes('Việc cần làm trong 24 giờ đầu') && funeral.includes('24 giờ đầu'));
assert.ok(funeral.includes('không quá 10 vòng') && funeral.includes('06:00') && funeral.includes('22:00'));
assert.ok(funeral.includes('48 giờ') && funeral.includes('7 ngày') && funeral.includes('24 giờ'));
assert.ok(funeral.includes('Trợ lý An Tâm Tang Quyến') && funeral.includes('Công ty Cổ phần Phục vụ Mai táng Hải Phòng'));
assert.ok(app.includes('data-tab="mem"') && app.includes('id="mem"') && app.includes('memTask'));
for (const phrase of ['Bài vị tưởng niệm','Điếu văn','Sớ cầu siêu','Sớ tuần thất 49 ngày','Sớ bách nhật 100 ngày','Văn tưởng niệm giỗ đầu']) assert.ok(so.includes(phrase),'Missing funeral document template: '+phrase);
assert.ok(home.includes('/bien-khao/bat-tu-tong-quan.html') && home.includes('/bien-khao/sinh-trac-van-tay-tong-quan.html'));
for (const phrase of ['Minh Triết Quản Trị','Chuẩn Hóa Nghi Lễ','Cố Vấn Văn Hóa','3.000.000đ','12.000.000đ','15.000.000đ','20.000.000đ','50–200 USD']) assert.ok(home.includes(phrase),'Homepage missing commercial offer: '+phrase);
assert.ok(home.includes('5.000.000đ–20.000.000đ'));
for (const [price,pages] of [['500.000đ','06'],['1.000.000đ','11'],['1.500.000đ','16'],['2.000.000đ','22'],['2.500.000đ','27'],['3.000.000đ','32']]) assert.ok(pricing.includes(price)&&pricing.includes(pages+' trang'),'Missing service tier: '+price);
assert.ok(intake.includes('BƯỚC ')&&intake.includes('Sao chép đơn & thông tin liên hệ'));
assert.ok(intake.includes('09885599920')&&!intake.includes('https://'));
assert.ok(so.includes('function ganzhi')&&so.includes('window.print()'));
assert.ok(essay.includes('Kinh Dịch và Triết học ra quyết định'));
assert.match(app,/crypto\.subtle\.verify/u);assert.match(app,/MTPD3/u);assert.match(app,/partnerBrand/u);
const zhouyiMatch=app.match(/<script type="application\/json" id="zhouyi-data">([\s\S]*?)<\/script>/u);
assert.ok(zhouyiMatch,'Missing embedded 64-hexagram dataset');
const zhouyi=JSON.parse(zhouyiMatch[1]);
assert.equal(zhouyi.hexagrams.length,64,'All 64 hexagrams must be present');
assert.ok(zhouyi.hexagrams.every(g=>Array.isArray(g.yaoCi)&&g.yaoCi.length===6),'Every hexagram must contain six lines');
for (const file of ['bien-khao/bat-tu-tong-quan.html','bien-khao/sinh-trac-van-tay-tong-quan.html']) {
 const page=await readFile(resolve(root,file),'utf8');
 assert.ok(page.includes('Viễn Phương')&&page.includes('Hàn Viễn'),'Missing editor attribution: '+file);
 assert.ok(page.includes('Lâm Mộc Lan'),'Missing literary pen-name metadata: '+file);
}
for(const file of ['ban-doc-mau/phat-so-hoc-001.html','ban-doc-mau/phat-so-hoc-002.html','ban-doc-mau/phat-so-hoc-003.html']){
 const page=await readFile(resolve(root,file),'utf8');
 assert.match(page,/giả lập|minh họa/iu,'Sample report must identify simulated data: '+file);
}
assert.match(sw,/minh-triet-approved-public-v3/u);
assert.ok(sw.includes('/hieu-dao-tang-le/'),'Offline cache must include funeral support page.');
assert.ok(sw.includes('/bien-khao/bat-tu-tong-quan.html')&&sw.includes('/bien-khao/sinh-trac-van-tay-tong-quan.html'));
assert.doesNotMatch(sw,/preview-site|\/research\/|livestream|design-review|source-register|tien-do/i);
assert.ok(!files.some(file=>file.includes('key-generator-private')||file.startsWith('data/')||file.includes('research-private')),'Private generator, matrix and research log must remain outside public build.');
const keygen = await readFile(resolve('tools/key-generator-private.html'), 'utf8');
const pshMatrix = JSON.parse(await readFile(resolve('data/matrix/phat-so-hoc.json'), 'utf8'));
const ichingMatrix = JSON.parse(await readFile(resolve('data/matrix/kinh-dich-64.json'), 'utf8'));
assert.match(app, /ACTIVE_LICENSE/u);
assert.match(app, /MTPD3/u);
assert.match(app, /partnerBrand/u);
assert.match(app, /disabled=!licensed/u);
assert.match(keygen, /crypto\.subtle\.sign/u);
assert.match(keygen, /testPair/u);
assert.match(keygen, /MTPD3/u);
const appKey = app.match(/const LICENSE_PUBLIC_KEY_B64="([^"]+)"/u)?.[1];
const generatorKey = keygen.match(/const APP_PUBLIC_KEY_B64=("[^"]+")/u)?.[1];
assert.ok(appKey && generatorKey && appKey === JSON.parse(generatorKey), 'App and private generator public keys must match.');
assert.equal(pshMatrix.atoms.length, 9);
assert.equal(pshMatrix.personalYearAtoms.length, 9);
assert.equal(pshMatrix.questionLenses.length, 5);
assert.equal(pshMatrix.interactions.length, 81);
assert.equal(ichingMatrix.hexagrams.length, 64);
assert.equal(ichingMatrix.hexagrams.reduce((n, g) => n + g.lineAtoms.length, 0), 384);
assert.ok(!app.includes('BEGIN PRIVATE KEY'), 'Private key material must never enter the client app.');
console.log('PASS: exact public allowlist, 9 research monographs, 3 simulated samples, B2B offers, 64 hexagrams × 6 lines, ECDSA licensing and clean-public privacy scan and funeral support module.');
