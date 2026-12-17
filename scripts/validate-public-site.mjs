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
  'all-in-one-offline.html',
  'bang-gia.html',
  'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html',
  'bien-khao/bat-tu-tu-tru-dan-nhap.html',
  'bien-khao/tu-vi-dau-so-dan-nhap.html',
  'bien-khao/phat-so-hoc-dan-nhap.html',
  'bien-khao/kinh-dich-ung-dung-dan-nhap.html',
  'bien-khao/phong-thuy-dan-nhap.html',
  'bien-khao/than-so-hoc-pythagoras-dan-nhap.html',
  'bien-khao/sinh-trac-van-tay-dan-nhap.html',
  'dat-dich-vu/index.html',
  'hieu-dao-tang-le/index.html',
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
  assert.doesNotMatch(content, /09885599920/u, 'Obsolete Zalo number detected in ' + file);
  assert.doesNotMatch(content, /https?:\/\/(?!zalo\.me\/0988559920|minh-triet-phuong-dong-public\.onrender\.com|www\.sitemaps\.org\/schemas\/sitemap\/0\.9)/iu,
    'Unapproved external URL detected in ' + file);
}
const allInOne = await readFile(resolve(root, 'all-in-one-offline.html'), 'utf8');
assert.match(allInOne, /crypto\.subtle\.verify/u);
assert.match(allInOne, /position:sticky;top:8px/u, 'Desktop sticky module tabs missing.');
assert.match(allInOne, /position:fixed;left:0;right:0;bottom:0/u, 'Mobile fixed module tabs missing.');
assert.match(allInOne, /data-tab\s*=\s*(?:"ich"|'ich'|ich)(?=\s|>)/u, 'I Ching module navigation missing.');
assert.match(allInOne, /<dialog id="numDialog" class="moduleDialog">/u, 'Numerology input modal missing.');
assert.match(allInOne, /<dialog id="budDialog" class="moduleDialog">/u, 'Buddhist self-reflection modal missing.');
assert.match(allInOne, /<dialog id="ichDialog" class="moduleDialog">/u, 'I Ching input modal missing.');
assert.match(allInOne, /<dialog id="licenseDialog" class="moduleDialog">/u, 'License verification modal missing.');
assert.match(allInOne, /<dialog id="memDialog" class="moduleDialog">/u, 'Funeral companion modal missing.');
assert.equal((allInOne.match(/data-close-dialog=/gu) || []).length, 5, 'Every modal must expose a close control.');
assert.match(allInOne, /dialog::backdrop/u, 'Modal backdrop styling missing.');
assert.match(allInOne, /prefers-reduced-motion/u, 'Reduced-motion support missing.');

assert.match(allInOne, /MTPD3/u);
assert.match(allInOne, /MTPD2/u, 'Legacy license compatibility must remain.');
assert.match(allInOne, /stressCompanionHtml/u, 'Five-axis report helper missing.');
const pshStart = allInOne.indexOf('<script type="application/json" id="psh-matrix">');
assert.ok(pshStart >= 0, 'Embedded Phật Số Học matrix missing.');
const pshBodyStart = pshStart + '<script type="application/json" id="psh-matrix">'.length;
const pshEnd = allInOne.indexOf('</script>', pshBodyStart);
const pshMatrix = JSON.parse(allInOne.slice(pshBodyStart, pshEnd));
assert.equal(pshMatrix.interactions.length, 81, 'Expected 81 Phật Số Học pairings.');
assert.equal(pshMatrix.questionLenses.length, 5, 'Expected five Phật Số Học lenses.');
assert.ok(!('editor' in pshMatrix) && !('courtesyName' in pshMatrix) && !('status' in pshMatrix),
  'Internal PSH editorial metadata must not ship in All-in-One.');
assert.ok(!['schemaVersion','editor','courtesyName','status'].some(key => Object.hasOwn(pshMatrix, key)),
  'Internal PSH schema/editorial metadata must not ship in All-in-One.');
const zhouyiMatrix = JSON.parse(await readFile(resolve('data/matrix/kinh-dich-64.json'), 'utf8'));
assert.equal(zhouyiMatrix.hexagrams.length, 64, 'Expected 64 hexagrams in internal matrix.');
assert.equal(zhouyiMatrix.hexagrams.filter(g => g.stressCompanion).length, 64, 'Every hexagram needs five-axis companion data.');
assert.equal(zhouyiMatrix.hexagrams.reduce((sum, g) => sum + g.lineAtoms.length, 0), 384, 'Expected 384 moving-line atoms across 64 hexagrams.');
assert.match(allInOne, /stressCompanionHtml/u);
assert.match(allInOne, /id="psh-matrix"/u);
assert.match(allInOne, /partnerBrand/u);
assert.match(allInOne, /partnerPhone/u);
assert.match(allInOne, /Checklist 24 giờ đầu/u);
assert.match(allInOne, /id="zhouyi-data"/u);
assert.match(allInOne, /Tác giả \/ Chủ biên Khảo cứu (?:&amp;|&) Học thuật/u, 'Research author/editorial heading must be present in HTML-escaped or literal form.');
assert.ok(allInOne.includes('Viễn Phương') && allInOne.includes('Hàn Viễn') && allInOne.includes('Lâm Mộc Lan'));
assert.doesNotMatch(allInOne, /sourceRepository|sourceCommit|sourceLicense|sourceNotice|sourceNote|sourceCombinedText|editorialCorrections|textBasis|qingshano|yijing-data|85479622197efde01d98199ded59a91871e12660/u,
  'Internal editorial/provenance metadata must not ship in All-in-One.');
const zhouyiStart = allInOne.indexOf('<script type="application/json" id="zhouyi-data">');
assert.ok(zhouyiStart >= 0, 'Public I Ching data missing.');
const zhouyiJsonStart = zhouyiStart + '<script type="application/json" id="zhouyi-data">'.length;
const zhouyiEnd = allInOne.indexOf('</script>', zhouyiJsonStart);
const publicZhouyi = JSON.parse(allInOne.slice(zhouyiJsonStart, zhouyiEnd));
assert.ok(!['schemaVersion','textBasis','sourceRepository','sourceCommit','sourceLicense','sourceNotice']
  .some(key => Object.hasOwn(publicZhouyi, key)), 'Internal I Ching provenance metadata must not ship in All-in-One.');
assert.equal(publicZhouyi.hexagrams.length, 64);
assert.equal(publicZhouyi.hexagrams.reduce((sum, hexagram) => sum + hexagram.yaoCi.length, 0), 384);
for (const hexagram of publicZhouyi.hexagrams) {
  for (const line of hexagram.yaoCi) {
    assert.deepEqual(Object.keys(line).sort(),
      ['applicationPsychologyManagement', 'classicalText', 'polarity', 'position', 'positionHanViet', 'smallImage'].sort(),
      'Public line record contains a non-allowlisted field.');
  }
}
const home = await readFile(resolve(root, 'index.html'), 'utf8');
const pricing = await readFile(resolve(root, 'bang-gia.html'), 'utf8');
const intake = await readFile(resolve(root, 'dat-dich-vu/index.html'), 'utf8');
const so = await readFile(resolve(root, 'xuong-so/index.html'), 'utf8');
const funeral = await readFile(resolve(root, 'hieu-dao-tang-le/index.html'), 'utf8');
const essay = await readFile(resolve(root, 'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html'), 'utf8');
const sw = await readFile(resolve(root, 'sw.js'), 'utf8');
assert.match(home, /Minh Triết Phương Đông/u);
assert.match(home, /class="topbar"/u, 'Desktop sticky app header missing.');
assert.match(home, /class="mobilebar"/u, 'Mobile bottom navigation missing.');
assert.match(home, /<dialog id="intakeModal" class="intake-modal"/u, 'Concierge intake modal missing.');
assert.ok(home.includes('data-modal-open="intakeModal"'), 'Primary intake entry must open a modal.');
assert.ok(home.includes('Ba thị trường ứng dụng mới'));
assert.ok(home.includes('3.000.000đ') && home.includes('12.000.000–15.000.000đ/năm') && home.includes('20.000.000đ'));
assert.ok(home.includes('Hiếu Đạo &amp; Nghi Lễ Tang Chế Văn Minh'));
assert.match(home, /<iframe src="\/dat-dich-vu\/" title="Phiếu tiếp nhận Minh Triết Phương Đông"/u, 'Intake modal must retain the original intake route.');
assert.ok(home.includes('data-modal-close'), 'Intake modal must expose a close control.');

assert.match(home, /<nav class="nav" aria-label="Điều hướng chính">[\s\S]*?Phật Số Học[\s\S]*?Kinh Dịch · Gieo quẻ[\s\S]*?Tử Vi[\s\S]*?Bát Tự[\s\S]*?7 biên khảo[\s\S]*?Phiếu tiếp nhận[\s\S]*?Xưởng Soạn Sớ[\s\S]*?Bảng giá/u, 'Desktop app navigation must retain every major division.');
assert.match(home, /<nav class="mobilebar" aria-label="Điều hướng nhanh">[\s\S]*?Phiếu[\s\S]*?Phật Số[\s\S]*?Gieo quẻ[\s\S]*?Tử Vi[\s\S]*?Bát Tự[\s\S]*?7 bài[\s\S]*?Soạn Sớ[\s\S]*?Giá/u, 'Swipeable mobile navigation must retain every major division.');
assert.match(home, /overflow-x:auto/u, 'Mobile bottom navigation must remain horizontally swipeable.');
assert.ok(home.includes('Zalo tư vấn 0đ'), 'Zalo 0đ CTA missing.');
assert.ok(home.includes('Bảng giá · 199.000đ'), '199,000đ pricing CTA missing.');

assert.match(home, /id="tools"/u, 'Primary app actions section missing.');
assert.ok(home.includes('href="/dat-dich-vu/"'), 'Intake route missing from app home.');
assert.ok(home.includes('href="/xuong-so/"'), 'Sớ workshop route missing from app home.');
assert.ok(home.includes('href="/bang-gia.html"'), 'Pricing route missing from app home.');
assert.match(home, /Bảy chuyên khảo dẫn nhập/u, 'Research Bento section missing.');
assert.ok(home.includes('href="/all-in-one-offline.html"'));
assert.ok(home.includes('href="/bang-gia.html"') && home.includes('href="/dat-dich-vu/"') && home.includes('href="/xuong-so/"'));
for (const [price, pages] of [['500.000đ','06'],['1.000.000đ','11'],['1.500.000đ','16'],['2.000.000đ','22'],['2.500.000đ','27'],['3.000.000đ','32']]) {
  assert.ok(pricing.includes(price) && pricing.includes(pages + ' trang'), 'Missing tier: ' + price + ' / ' + pages + ' pages');
}
assert.match(pricing, /199\.000đ[\s\S]*?03 đơn hàng đầu tiên/u);
assert.match(pricing, /Gói Sơ Tâm/u);
assert.ok(pricing.includes('href="/dat-dich-vu/"'));
assert.ok(intake.includes('BƯỚC ') && intake.includes('Sao chép đơn & mở Zalo'));
assert.ok(intake.includes('Quyền truy cập cộng đồng tương ứng được cấp trọn đời'));
assert.ok(intake.includes('https://zalo.me/0988559920'));
assert.ok(intake.includes('MTPD_CLOSE_INTAKE'), 'Iframe Escape close message missing.');
assert.ok(intake.includes('event.key!=="Escape"') && intake.includes('window.parent.postMessage'),
  'Iframe must forward Escape to the parent dialog.');
assert.ok(intake.includes('MÃ YÊU CẦU:') && intake.includes('crypto.getRandomValues'), 'V1 request code generation missing.');
assert.ok(home.includes('window.addEventListener("message"') && home.includes('event.origin!==window.location.origin'),
  'Parent must validate the iframe message origin.');
assert.ok(home.includes('event.source!==intakeFrame?.contentWindow'), 'Parent must validate iframe source.');
assert.ok(so.includes('Xưởng Sớ — Kích vào mở bản văn'));
assert.ok(so.includes('data-region="MIỀN BẮC"') && so.includes('data-region="MIỀN TRUNG"') && so.includes('data-region="MIỀN NAM"'));
assert.ok(so.includes('data-layer="traditional"') && so.includes('data-layer="simplified"') && so.includes('data-layer="pinyin"') && so.includes('data-layer="hanViet"') && so.includes('data-layer="meaning"'));
assert.ok(so.includes('Sao chép &amp; Gửi qua Zalo 0988559920') && so.includes('window.print()'));
assert.ok(so.includes('A3s') && so.includes('Chân / Khải thư') && so.includes('Lệ thư') && so.includes('Triện thư') && so.includes('Thảo / Hành thảo'));
assert.ok(so.includes('https://zalo.me/0988559920'));
assert.ok(so.includes('preview.script-khai') && so.includes('preview.script-le') && so.includes('preview.script-trien') && so.includes('preview.script-thao'), 'Each calligraphy selection needs a distinct preview style.');
assert.ok(so.includes('componentBlocks') && so.includes('selected.components'), 'Ceremony component documents must render in the opened preview.');
assert.ok(so.includes('id="addFamily"') && so.includes('+ Thêm tín chủ'), 'Family intake must allow adding household members.');
assert.ok(so.includes('family-gender') && so.includes('family-role') && so.includes('family-age') && so.includes('family-canchi'), 'Each family row must expose gender, role, lunar age and Can Chi.');
assert.ok(so.includes('id="todayLunar"') && so.includes('solarToLunar'), 'Today button must convert current solar date to Vietnamese lunar date.');
assert.ok(so.includes('id="verticalMode"') && so.includes('writing-mode:vertical-rl') && so.includes('#F7D94C'), 'Golden vertical scroll preview is required.');
assert.ok(so.includes('id="paper"') && so.includes('A4') && so.includes('A3') && so.includes('A3s'), 'A4/A3/A3s paper options must remain visible.');
assert.ok(so.includes('0988559920') && !so.includes('09885599920'), 'The public Zalo number must remain exact.');
assert.doesNotMatch(so, /"(?:editor|courtesyName|status|schemaVersion)"\s*:/u, 'Internal editorial metadata must not be embedded in public Xưởng Sớ.');

const ritualDataMatch = so.match(/<script type="application\\/json" id="ritual-data">([\\s\\S]*?)<\\/script>/u);
assert.ok(ritualDataMatch, 'Built Xưởng Sớ page must contain the embedded ritual dataset.');
const ritualData = JSON.parse(ritualDataMatch[1]);
assert.equal(ritualData.length, 22, 'Expected 14 Northern, four Central and four Southern ritual templates.');
const regionCounts = Object.fromEntries(['MIỀN BẮC','MIỀN TRUNG','MIỀN NAM','DÙNG CHUNG 3 MIỀN'].map(region => [region, ritualData.filter(item => item.region === region).length]));
assert.deepEqual(regionCounts, {'MIỀN BẮC':14,'MIỀN TRUNG':4,'MIỀN NAM':4,'DÙNG CHUNG 3 MIỀN':0}, 'Regional ritual filters must contain the expected records.');
const allDocumentTypes = new Set();
for (const record of ritualData) {
  for (const key of ['id','title','region','docType','comboId','traditional','simplified','pinyin','hanViet','meaning','calligraphyGuide']) {
    assert.ok(Object.hasOwn(record, key), 'Missing ritual data field: ' + key + ' / ' + record.id);
  }
  assert.ok(['MIỀN BẮC','MIỀN TRUNG','MIỀN NAM','DÙNG CHUNG 3 MIỀN'].includes(record.region), 'Invalid region label: ' + record.id);
  assert.ok(!['editor','courtesyName','status','schemaVersion'].some(key => Object.hasOwn(record, key)));
  assert.ok(!/TODO|SOURCE|https?:\/\//iu.test(JSON.stringify(record)));
  assert.ok(record.traditional && record.simplified && record.pinyin && record.hanViet && record.meaning);
  for (const variable of ['{{HO_TEN}}','{{TUOI_AM}}','{{CAN_CHI}}','{{DIA_CHI}}','{{NGAY_AM}}']) {
    for (const layer of ['traditional','simplified','pinyin','hanViet','meaning']) {
      assert.ok(record[layer].includes(variable), 'Missing sponsor variable ' + variable + ' in ' + layer + ' / ' + record.id);
    }
  }
  allDocumentTypes.add(record.docType);
  for (const component of record.components || []) {
    for (const key of ['id','title','docType','traditional','simplified','pinyin','hanViet','meaning','calligraphyGuide']) {
      assert.ok(Object.hasOwn(component, key), 'Missing component document field: ' + key + ' / ' + component.id);
    }
    assert.ok(component.traditional && component.simplified && component.pinyin && component.hanViet && component.meaning, 'Incomplete five-layer component: ' + component.id);
    for (const variable of ['{{HO_TEN}}','{{TUOI_AM}}','{{CAN_CHI}}','{{DIA_CHI}}','{{NGAY_AM}}']) {
      for (const layer of ['traditional','simplified','pinyin','hanViet','meaning']) {
        assert.ok(component[layer].includes(variable), 'Missing sponsor variable ' + variable + ' in ' + layer + ' / ' + component.id);
      }
    }
    assert.ok(!['editor','courtesyName','status','schemaVersion'].some(key => Object.hasOwn(component, key)));
    assert.ok(!/TODO|SOURCE|https?:\/\//iu.test(JSON.stringify(component)));
    allDocumentTypes.add(component.docType);
  }
}
for (const type of ['Sớ','Tấu','Điệp','Trạng','Hịch','Kê khai Mã','Văn tế']) assert.ok(allDocumentTypes.has(type), 'Missing document type: ' + type);
for (const id of ['so-nguthat','so-chungthat','giai-oan','mong-son']) {
  const bundle = ritualData.find(item => item.id === id);
  assert.ok(bundle && bundle.components?.length >= 4, 'Major ritual bundle must expose separate component documents: ' + id);
}
for (const id of ['pt-thien','pt-dia','pt-thuy','pt-nhac','pt-congvan','so-sothat','so-nguthat','so-chungthat','giai-oan','mong-son','tu-tu-phu','so-phat','so-tay-phuong','so-phat-am']) {
  assert.ok(ritualData.some(record => record.id === id), 'Missing required ritual template: ' + id);
}
assert.ok(funeral.includes('Quyết định 37/2023/QĐ-UBND') && funeral.includes('Thông tư 21/2021/TT-BYT'));
assert.ok(funeral.includes('không quá 10 vòng') && funeral.includes('06:00') && funeral.includes('22:00'));
assert.ok(funeral.includes('Không rắc vàng mã, tiền âm phủ'));
assert.ok(funeral.includes('Công ty TNHH MTV Phục vụ Mai táng Hải Phòng') && funeral.includes('Công ty Cổ phần Phục vụ Mai táng Hải Phòng'));
assert.doesNotMatch(funeral, /nêu trường hợp người chết do dịch bệnh không để quá 24 giờ/u);
assert.ok(funeral.includes('Quyết định 37/2023/QĐ-UBND') && funeral.includes('Thông tư 21/2021/TT-BYT'));
assert.ok(funeral.includes('không quá 10 vòng') && funeral.includes('06:00') && funeral.includes('22:00'));
assert.ok(funeral.includes('không rắc vàng mã, tiền âm phủ'));
assert.ok(so.includes('Minh Triết Phương Đông'));
assert.ok(essay.includes('Kinh Dịch và Triết học ra quyết định'));
assert.ok(essay.includes('Synchronicity'));
assert.ok(essay.includes('Biên khảo bởi Tác giả: Viễn Phương · Hiệu: Hàn Viễn'));
assert.match(sw, /minh-triet-approved-public-[a-f0-9]{12}/u, 'Service-worker cache must be content-versioned.');
assert.ok(sw.includes('/dat-dich-vu/') && sw.includes('/xuong-so/') && sw.includes('/hieu-dao-tang-le/'));
assert.match(sw, /request.mode === 'navigate'/u, 'Navigation must use network-first behavior.');
assert.ok(sw.includes("cache:'no-cache'"), 'Navigation must bypass stale HTTP cache.');
assert.doesNotMatch(sw, /preview-site|\/research\/|livestream|design-review|source-register|tien-do/i);
const researchPages = [
  'bien-khao/bat-tu-tu-tru-dan-nhap.html',
  'bien-khao/tu-vi-dau-so-dan-nhap.html',
  'bien-khao/phat-so-hoc-dan-nhap.html',
  'bien-khao/kinh-dich-ung-dung-dan-nhap.html',
  'bien-khao/phong-thuy-dan-nhap.html',
  'bien-khao/than-so-hoc-pythagoras-dan-nhap.html',
  'bien-khao/sinh-trac-van-tay-dan-nhap.html'
];
for (const file of researchPages) {
  const page = await readFile(resolve(root, file), 'utf8');
  assert.ok(page.includes('Khung Luận Giải Đồng Hành &amp; Giải Tỏa Stress 5 Trục'), 'Missing five-axis framework in ' + file);
  assert.match(page, /Tác giả \/ Chủ biên Khảo cứu &amp; Học thuật:<\/strong> Viễn Phương/u, 'Missing author byline in ' + file);
  assert.match(page, /Hiệu:<\/strong> Hàn Viễn/u, 'Missing courtesy name in ' + file);
  assert.match(page, /Lâm Mộc Lan/u, 'Missing literary byline in ' + file);
  assert.match(page, /© 2026 Minh Triết Phương Đông/u, 'Missing copyright in ' + file);
}
for (const file of researchPages) assert.ok(home.includes(file.replace('bien-khao/','/bien-khao/')), 'Homepage missing research entry: ' + file);


// Modern App UI regression guards — static source-level checks.
assert.match(home, /\.topbar\{position:sticky;top:0/u, 'Desktop sticky header must remain persistent.');
assert.match(home, /\.bento\{display:grid;grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/u, 'Homepage Bento grid must remain compact.');
assert.match(home, /\.mobilebar\{position:fixed;z-index:30;left:0;right:0;bottom:0/u, 'Mobile bottom navigation must remain fixed.');
assert.match(home, /env\(safe-area-inset-bottom\)/u, 'Mobile navigation must respect the device safe area.');
assert.match(home, /class="hero"[^>]*[\s\S]*?class="hero-side"[^>]*id="tools"/u, 'Hero and primary tool launcher must remain together near the top.');
assert.match(home, /class="bento"/u, 'Homepage must retain Bento card groups.');
assert.match(allInOne, /\.tabs\{position:sticky;top:8px/u, 'Desktop module tabs must remain sticky.');
assert.match(allInOne, /\.tabs\{position:fixed;left:0;right:0;bottom:0/u, 'Mobile module tabs must remain fixed at the bottom.');
assert.match(allInOne, /env\(safe-area-inset-bottom\)/u, 'All-in-One mobile tabs/dialogs must respect safe-area insets.');
for (const id of ['num','bud','ich','license','mem']) {
  assert.match(allInOne, new RegExp('<dialog id="' + id + 'Dialog"', 'u'), 'Missing native modal: ' + id);
  assert.match(allInOne, new RegExp('data-tab="' + id + '"', 'u'), 'Missing modal opener: ' + id);
  assert.match(allInOne, new RegExp('data-close-dialog="' + id + 'Dialog"', 'u'), 'Missing modal close control: ' + id);
}
assert.match(allInOne, /dialog\.showModal\(\)/u, 'Module tabs must open native dialogs.');
assert.match(allInOne, /\[data-close-dialog\].*?\.close\(\)/u, 'Modal close controls must close their dialogs.');
for (const id of ['goNum','goBud','goIch','checkLic','print','copy','reset']) {
  assert.ok(allInOne.includes('id="' + id + '"'), 'Missing core action control: ' + id);
  assert.ok(allInOne.includes('$("' + id + '")'), 'Missing event binding for core action: ' + id);
}


// Modern App UI regression guards — static source-level checks.
assert.match(home, /\.topbar\{position:sticky;top:0/u, 'Desktop sticky header must remain persistent.');
assert.match(home, /\.bento\{display:grid;grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/u, 'Homepage Bento grid must remain compact.');
assert.match(home, /\.mobilebar\{position:fixed;z-index:30;left:0;right:0;bottom:0/u, 'Mobile bottom navigation must remain fixed.');
assert.match(home, /env\(safe-area-inset-bottom\)/u, 'Mobile navigation must respect the device safe area.');
assert.match(home, /class="hero"[^>]*[\s\S]*?class="hero-side"[^>]*id="tools"/u, 'Hero and primary tool launcher must remain together near the top.');
assert.match(home, /class="bento"/u, 'Homepage must retain Bento card groups.');
assert.match(allInOne, /\.tabs\{position:sticky;top:8px/u, 'Desktop module tabs must remain sticky.');
assert.match(allInOne, /\.tabs\{position:fixed;left:0;right:0;bottom:0/u, 'Mobile module tabs must remain fixed at the bottom.');
assert.match(allInOne, /env\(safe-area-inset-bottom\)/u, 'All-in-One mobile tabs/dialogs must respect safe-area insets.');
for (const id of ['num','bud','ich','license','mem']) {
  assert.match(allInOne, new RegExp('<dialog id="' + id + 'Dialog"', 'u'), 'Missing native modal: ' + id);
  assert.match(allInOne, new RegExp('data-tab="' + id + '"', 'u'), 'Missing modal opener: ' + id);
  assert.match(allInOne, new RegExp('data-close-dialog="' + id + 'Dialog"', 'u'), 'Missing modal close control: ' + id);
}
assert.match(allInOne, /dialog\.showModal\(\)/u, 'Module tabs must open native dialogs.');
assert.match(allInOne, /\[data-close-dialog\].*?\.close\(\)/u, 'Modal close controls must close their dialogs.');
for (const id of ['goNum','goBud','goIch','checkLic','print','copy','reset']) {
  assert.ok(allInOne.includes('id="' + id + '"'), 'Missing core action control: ' + id);
  assert.ok(allInOne.includes('$("' + id + '")'), 'Missing event binding for core action: ' + id);
}

console.log('PASS: seven research pages, five-axis framework, matrix, five All-in-One dialogs, B2B tiers, Hải Phòng funeral guide, memorial templates, public allowlist and PWA cache.');
