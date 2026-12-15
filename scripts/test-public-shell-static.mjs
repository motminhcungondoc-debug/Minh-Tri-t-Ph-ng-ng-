import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';

const root = resolve('dist-public');
const home = await readFile(resolve(root, 'index.html'), 'utf8');
const pricing = await readFile(resolve(root, 'bang-gia.html'), 'utf8');
const manifest = JSON.parse(await readFile(resolve(root, 'manifest.webmanifest'), 'utf8'));
assert.match(home, /Minh Triết Phương Đông/u);
assert.match(home, /Mệnh Lý &amp; Thấu Hiểu Bản Thân/u);
assert.match(home, /Kinh Dịch &amp; Biến Dịch Học/u);
assert.match(home, /Quẻ Quan Âm/u);
assert.match(home, /href="\/bang-gia\.html"/u);
assert.equal((pricing.match(/class="offer(?: special)?"/g) || []).length, 6, 'Exactly six paid service tiers must be visible.');
for (const [price, pages] of [['500.000đ','06'],['1.000.000đ','11'],['1.500.000đ','16'],['2.000.000đ','22'],['2.500.000đ','27'],['3.000.000đ','32']]) {
  assert.ok(pricing.includes(price) && pricing.includes(pages + ' trang'), 'Missing tier: ' + price + ' / ' + pages + ' pages');
}
assert.match(pricing, /199\.000đ[\s\S]*?03 đơn hàng đầu tiên/u);
assert.match(pricing, /Bản đọc khởi điểm miễn phí/u);
assert.equal(manifest.name, 'Minh Triết Phương Đông');
assert.match(home, /navigator\.serviceWorker\.register\("\/sw\.js"\)/u);
console.log('PASS: customer homepage, three independent realms, six paid tiers, free/introductory offers and PWA manifest.');
