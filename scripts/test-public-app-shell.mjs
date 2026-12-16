import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const root = 'dist-public';
const home = await readFile(root + '/index.html', 'utf8');
const alias = await readFile(root + '/minh-triet-phuong-dong/index.html', 'utf8');
const sample = await readFile(root + '/ban-doc-mau/phat-so-hoc-001.html', 'utf8');
const pricing = await readFile(root + '/bang-gia.html', 'utf8');
const intake = await readFile(root + '/dat-dich-vu/index.html', 'utf8');

assert.equal(alias, home, 'Both public home URLs must serve the same app shell.');
for (const label of ['Phật Số Học', 'Mệnh Lý &amp; Dịch Lý', 'Xưởng Soạn Sớ', 'Phiếu Tiếp Nhận', 'Bảng Giá']) {
  assert.ok(home.includes(label), 'Missing app navigation tab: ' + label);
}
assert.match(home, /role="tablist"/u);
assert.match(home, /id="tab-psh"[^>]*aria-selected="true"/u);
assert.match(home, /id="screen-psh"[^>]*role="tabpanel"/u);
assert.match(home, /position:sticky;top:0/u, 'Desktop navigation must stay at the top.');
assert.match(home, /position:fixed;top:auto;bottom:0/u, 'Mobile navigation must stay at the bottom.');
assert.match(home, /href="https:\/\/zalo\.me\/09885599920"/u);
assert.match(home, /id="birth-form"/u);
assert.match(home, /id="birth-result"/u);
assert.match(home, /BẢN ĐỌC KHỞI ĐIỂM/iu);
assert.match(sample, /Bản luận giải mẫu minh họa \(Dữ liệu giả lập\)/u);
assert.match(sample, /Bản đồ tần suất chữ số 1–9/u);
assert.match(sample, /Năm cá nhân 2026/u);
assert.match(sample, /Duyên khởi số học|Duyên Khởi Số Học/u);
assert.doesNotMatch(sample, /DRAFT_COMPLETE_FOR_FOUNDER_REVIEW|APPROVED_PUBLIC_SAMPLE|public_allowed|commercial_allowed|Metadata nội bộ|Tự kiểm tra chất lượng/iu);
assert.equal((pricing.match(/class="offer(?: special)?"/g) || []).length, 8, 'Exactly eight pricing offers must remain visible.');
const move = intake.match(/function move\(n\)\{[^}]+\}/u)?.[0] || '';
assert.ok(move, 'Could not locate the intake move(n) function.');
assert.match(move, /n>0&&q\.type==="birth"/u, 'Optional birth-step skip must apply only when moving forward.');
assert.doesNotMatch(move, /q\.type==="birth"&&answers\.division!=="menh"\)\{step\+\+/u, 'The old bidirectional skip bug must be absent.');
console.log('PASS: app-like five-tab shell, PSH-first default, mobile/desktop navigation, Zalo, public sample privacy, eight prices and intake back navigation.');
