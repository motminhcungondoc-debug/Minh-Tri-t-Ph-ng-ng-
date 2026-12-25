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
const guanyinSeed = JSON.parse(await readFile(resolve('data/seed/guanyin-original-reflections-batch-01.json'), 'utf8'));
assert.equal(guanyinSeed.records.length, 20, 'original Quan Am reflection seed must contain exactly 20 project-authored records');
assert.equal(guanyinSeed.authorship, 'Biên soạn độc lập bởi Minh Triết Phương Đông; không sao chép nguyên văn hoặc diễn giải lại một thẻ xăm có bản quyền cụ thể.');
assert.ok(guanyinSeed.records.every(record => record.source_text === null && record.hanzi_original === null && record.historical_status === 'not_a_historical_lot' && record.public_allowed === false), 'original reflections must not be misrepresented as canonical ancient lots or published directly');
assert.doesNotMatch(JSON.stringify(guanyinSeed), /ctc\.org|Hong Kong Chinese Temples Committee/iu, 'independent Quan Am seed must not reuse restricted-source witness data');
assert.match(home, /Minh Triết Phương Đông/u);
assert.match(home, /Mệnh Lý &amp; Thấu Hiểu Bản Thân/u);
assert.match(home, /Kinh Dịch &amp; Biến Dịch Học/u);
assert.match(home, /Quẻ Quan Âm/u);
assert.ok(home.includes('href="/dat-dich-vu/"') && home.includes('href="/xuong-so/"'));
assert.equal((pricing.match(/class="offer(?: special)?"/g) || []).length, 8, 'six paid tiers plus two separate entry offers');
for (const [price, pages] of [['500.000đ','06'],['1.000.000đ','11'],['1.500.000đ','16'],['2.000.000đ','22'],['2.500.000đ','27'],['3.000.000đ','32']]) {
  assert.ok(pricing.includes(price) && pricing.includes(pages + ' trang'));
}
assert.match(pricing, /199\.000đ[\s\S]*?03 đơn hàng đầu tiên/u);
assert.match(pricing, /Gói Sơ Tâm/u);
assert.ok(pricing.includes('href="/dat-dich-vu/"'));
assert.match(intake, /BƯỚC /u);
assert.match(intake, /Sao chép nội dung yêu cầu/u);
assert.ok(!home.includes('zalo.me') && !home.includes('09885599920'));
assert.ok(!intake.includes('zalo.me') && !intake.includes('09885599920'));
assert.ok(!so.includes('zalo.me') && !so.includes('09885599920'));
assert.match(so, /function ganzhi/u);
assert.match(so, /window\.print\(\)/u);
assert.match(essay, /Kinh Dịch và Triết học ra quyết định/u);
assert.equal(manifest.name, 'Minh Triết Phương Đông');
console.log('PASS: customer pages, three independent realms, six tiers, order handoff, Sớ PDF and essay.');
