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
assert.match(home, /Mệnh Lý &amp; Dịch Lý/u);
assert.match(intake, /Kinh Dịch & Biến Dịch Học/u);
assert.match(intake, /Quẻ Quan Âm/u);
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
assert.doesNotMatch(intake, /zalo\.me|0988559920|0988 559 920/iu);
assert.match(home, /href="\/tro-ly\//u);
assert.match(home, /Mở Trợ lý AI/u);
const assistant = await readFile(resolve(root, "tro-ly/index.html"), "utf8");
assert.match(assistant, /draft_new_han_text/u);
assert.doesNotMatch(assistant, /zalo\.me|0988559920|answers=\[|function reply\(/iu);
assert.match(so, /function isHanOnlyText/u);
assert.match(so, /id="print" type="button" disabled/u);
assert.doesNotMatch(so, /VĂN SỚ LỄ PHỔ THÔNG|BẢN MẪU PHỔ THÔNG/u);
assert.match(essay, /Kinh Dịch và Triết học ra quyết định/u);
assert.equal(manifest.name, 'Minh Triết Phương Đông');

const internalAppHtml = await readFile(resolve("minh-triet-phuong-dong/index.html"), "utf8");
const internalAppJs = await readFile(resolve("minh-triet-phuong-dong/app.js"), "utf8");
assert.doesNotMatch(internalAppHtml, /zalo\.me|0988559920|class="source-panel"|id="sourceList"|ncbi\.nlm|motivationalinterviewing|hannom\.vass|dazangjing|quangduc|commons\.wikimedia|research\/thien-mon/iu, "The app UI must not expose source-reference panels or unverified Zalo destinations");
assert.doesNotMatch(internalAppJs, /zalo|gemini|chatgpt|copilot|deepseek|sourceList|sourceUrl|sourceData|rightsUrlByStatus|ritual-source-list/iu, "The app must not ship Zalo actions, external AI handoffs or source-link rendering");
assert.match(internalAppHtml, /href="\.\/tro-ly\.html"/u, "The existing sidebar must lead to the internal AI assistant");
console.log('PASS: customer pages, three independent realms, six tiers, order handoff, Sớ PDF and essay.');
