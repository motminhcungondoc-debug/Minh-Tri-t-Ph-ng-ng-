import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';

const root = resolve('dist-public');
const home = await readFile(resolve(root, 'index.html'), 'utf8');
const pricing = await readFile(resolve(root, 'bang-gia.html'), 'utf8');
const intake = await readFile(resolve(root, 'dat-dich-vu/index.html'), 'utf8');
const so = await readFile(resolve(root, 'xuong-so/index.html'), 'utf8');
const essay = await readFile(resolve(root, 'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html'), 'utf8');
const manifest = JSON.parse(await readFile(resolve(root, 'manifest.webmanifest'), 'utf8'));
const author = JSON.parse(await readFile(resolve(root, 'metadata/author-metadata.json'), 'utf8'));
const allInOne = await readFile(resolve(root, 'tools/minh-triet-all-in-one-offline.html'), 'utf8');
const guanyinSeed = JSON.parse(await readFile(resolve('data/seed/guanyin-original-reflections-batch-01.json'), 'utf8'));
assert.equal(guanyinSeed.records.length, 20, 'original Quan Am reflection seed must contain exactly 20 project-authored records');
assert.equal(guanyinSeed.authorship, 'Biên soạn độc lập bởi Minh Triết Phương Đông; không sao chép nguyên văn hoặc diễn giải lại một thẻ xăm có bản quyền cụ thể.');
assert.ok(guanyinSeed.records.every(record => record.source_text === null && record.hanzi_original === null && record.historical_status === 'not_a_historical_lot' && record.public_allowed === false), 'original reflections must not be misrepresented as canonical ancient lots or published directly');
assert.doesNotMatch(JSON.stringify(guanyinSeed), /ctc\.org|Hong Kong Chinese Temples Committee/iu, 'independent Quan Am seed must not reuse restricted-source witness data');
assert.match(home, /Minh Triết Phương Đông/u);
assert.match(home, /class="wrap"/u, 'Classic landing layout must be retained.');
assert.doesNotMatch(home, /class="app-nav"|role="tablist"/u, 'Rejected tab-based interface must not be used.');
assert.equal(author.author.research_editor, 'Viễn Phương');
assert.equal(author.author.courtesy_name, 'Hàn Viễn');
assert.equal(author.author.literary_pen_name, 'Lâm Mộc Lan');
assert.match(allInOne, /Phiếu Thấu Hiểu/u);
assert.doesNotMatch(allInOne, /-----BEGIN (?:EC )?PRIVATE KEY-----/u);
for (const path of [
  '/minh-triet-phuong-dong/', '/preview-site/',
  '/ban-doc-mau/phat-so-hoc-001.html',
  '/ban-doc-mau/phat-so-hoc-002.html',
  '/ban-doc-mau/phat-so-hoc-003.html',
  '/bien-khao/',
  '/bien-khao/bat-tu-tu-tru-dan-nhap.html',
  '/bien-khao/tu-vi-dau-so-dan-nhap.html',
  '/bien-khao/phat-so-hoc-dan-nhap.html',
  '/bien-khao/kinh-dich-ung-dung-dan-nhap.html',
  '/bien-khao/phong-thuy-dan-nhap.html',
  '/bien-khao/than-so-hoc-pythagoras-dan-nhap.html',
  '/bien-khao/sinh-trac-van-tay-dan-nhap.html',
  '/tools/minh-triet-all-in-one-offline.html', '/phong-thuy/',
]) assert.ok(home.includes(path), 'Public homepage must link to ' + path);
assert.ok(home.includes('href="/dat-dich-vu/"') && home.includes('href="/xuong-so/"'));
assert.equal((pricing.match(/class="offer(?: special)?"/g) || []).length, 8, 'six paid tiers plus two separate entry offers');
for (const [price, pages] of [['500.000đ','06'],['1.000.000đ','11'],['1.500.000đ','16'],['2.000.000đ','22'],['2.500.000đ','27'],['3.000.000đ','32']]) {
  assert.ok(pricing.includes(price) && pricing.includes(pages + ' trang'));
}
assert.match(pricing, /199\.000đ[\s\S]*?03 đơn hàng đầu tiên/u);
assert.match(pricing, /Gói Sơ Tâm/u);
assert.ok(pricing.includes('href="/dat-dich-vu/"'));
assert.match(intake, /BƯỚC /u);
assert.match(intake, /Sao chép nội dung đơn/u);
assert.doesNotMatch(intake, /zalo\.me|Mở Zalo/iu);
assert.match(so, /id="hanNomText"/u);
assert.match(so, /const latin=\/\[A-Za-zÀ-ỹ\]\/u/u);
assert.match(so, /window\.print\(\)/u);
assert.doesNotMatch(so, /function ganzhi|VĂN SỚ LỄ PHỔ THÔNG|Kính mong được soi xét/u);
assert.match(essay, /Kinh Dịch và Triết học ra quyết định/u);
assert.equal(manifest.name, 'Minh Triết Phương Đông');
console.log('PASS: classic public layout, author metadata, seven essays, original app, Hán-Nôm library, samples, pricing and Sớ PDF.');
