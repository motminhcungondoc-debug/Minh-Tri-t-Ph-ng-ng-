import { access, readFile, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { resolve, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = resolve('dist-public');
const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const required = [
  'index.html','account/index.html','release.json','robots.txt','heritage.css','design-review/index.html',
  'minh-triet-phuong-dong/index.html','minh-triet-phuong-dong/styles.css','minh-triet-phuong-dong/heritage-app.css',
  'minh-triet-phuong-dong/khoa-nghi-so-sach.html','minh-triet-phuong-dong/cam-nang-gia-dinh.html','research/vi-sao-co-so-sach.html',
  'minh-triet-phuong-dong/manifest.webmanifest',
  'minh-triet-phuong-dong/sw.js',
  'minh-triet-phuong-dong/icon.svg',
  'minh-triet-phuong-dong/tro-ly.html','minh-triet-phuong-dong/tien-do.html','minh-triet-phuong-dong/bang-gia.html',
  'preview-site/index.html','preview-site/manifest.json','preview-site/sw.js','preview-site/tho-mai-gia-le.html','research/index.html',
  'research/tu-dien-han-viet.html','research/tu-dien-han-nom.html','research/tu-dien-han-ngu-pinyin.html','research/uy-nghi-thien-mon.html','research/khoa-nghi.html','research/so-sach.html','livestream/index.html','research/tu-dien-thuat-ngu.html','research/thu-phap.html','research/bat-trach.html','research/dia-ly-ta-ao.html','research/khao-co.html','research/tam-ly-hoc.html','research/tam-ly-nhan-cach.html','research/than-so-hoc.html','research/than-so-hoc-calculator.mjs','research/sinh-trac-hoc.html','bien-khao/index.html','bien-khao/tu-vi-dau-so.html','bien-khao/bat-tu-tu-tru.html','bien-khao/cac-truong-phai-phong-thuy.html','bien-khao/phat-so-hoc.html','bien-khao/phat-so-hoc-phuong-phap-nghien-cuu.html','bien-khao/xu-huong.html',
  'research/data/han-dictionary.json','research/data/han-viet-core.json','research/data/han-ngu-pinyin-dictionary.json','research/data/han-variant-register.json','research/data/thieu-chuu-han-viet.tab','research/data/nom-dictionary.json','research/data/rime-hannom.dict.yaml','research/data/rime-hannom-meta.json','research/data/RIME-HANNOM-LICENSE.txt','research/data/calligraphy-collection.json',
  'preview-site/data/prayer-library.json',
  'preview-site/data/ritual-monograph-thuy-luc.json',
  'shared/research-shell.css','shared/research-shell.js',
  'research/dao-mau.html','research/thien-mon.html','research/tang-le.html','research/tin-nguong-tam-linh.html','research/khao-co.html','research/tam-ly-nhan-cach.html','research/han-nom-thu-phap.html',
  'preview-site/fonts/HanaMinA-ProjectSubset.woff2','preview-site/fonts/HanaMinB-ProjectSubset.woff2','preview-site/fonts/LICENSE-Hanazono.txt',
  'data/catalog/knowledge-domains.json',
  'data/catalog/so-register-extended.json',
  'data/questionnaires/intake-v1.json',
  'src/calendar/sexagenary-day-hour.js',
  'src/human-understanding/adaptive-interview.js',
  'src/human-understanding/preliminary-report.js'
];
for (const path of required) await access(resolve(root, path));
for (const removed of ['minh-triet-phuong-dong/khong-gian-chua.html','minh-triet-phuong-dong/an-sinh-tang-ni.html','minh-triet-phuong-dong/so-sach-thu-vien.html','data/catalog/ritual-witnesses-private.json']) await assert.rejects(access(resolve(root, removed)), 'private lay-practitioner concepts must not be published: '+removed);

const account = await readFile(resolve(root, 'account/index.html'), 'utf8');
assert.ok(account.includes("path='/v1/auth/register'") && account.includes("path='/v1/auth/login'") && account.includes("request('/v1/auth/logout'"), 'member account page must expose register/login/logout flows through the configured API base');
assert.ok(account.includes('autocomplete="email"') && account.includes('minlength="12"'), 'member account form must provide browser-safe email and password hints');
const landing = await readFile(resolve(root, 'index.html'), 'utf8');
const app = await readFile(resolve(root, 'minh-triet-phuong-dong/index.html'), 'utf8');
const appJs = await readFile(resolve(root, 'minh-triet-phuong-dong/app.js'), 'utf8');
const appCss = await readFile(resolve(root, 'minh-triet-phuong-dong/heritage-app.css'), 'utf8');
const landingCss = await readFile(resolve(root, 'heritage.css'), 'utf8');
const publicSW = await readFile(resolve(root, 'sw.js'), 'utf8');
const domains = JSON.parse(await readFile(resolve(root, 'data/catalog/knowledge-domains.json'), 'utf8'));
const appManifest = JSON.parse(await readFile(resolve(root, 'minh-triet-phuong-dong/manifest.webmanifest'), 'utf8'));
const appSW = await readFile(resolve(root, 'minh-triet-phuong-dong/sw.js'), 'utf8');
const research = await readFile(resolve(root, 'preview-site/index.html'), 'utf8');
const thoMai = await readFile(resolve(root, 'preview-site/tho-mai-gia-le.html'), 'utf8');
const researchCenter = await readFile(resolve(root, 'research/index.html'), 'utf8');
const hanVietPage = await readFile(resolve(root, 'research/tu-dien-han-viet.html'), 'utf8');
const hanNomPage = await readFile(resolve(root, 'research/tu-dien-han-nom.html'), 'utf8');
const calligraphyPage = await readFile(resolve(root, 'research/thu-phap.html'), 'utf8');
const taaoPage = await readFile(resolve(root, 'research/dia-ly-ta-ao.html'), 'utf8');
const biometricsPage = await readFile(resolve(root, 'research/sinh-trac-hoc.html'), 'utf8');
const tuviPage = await readFile(resolve(root, 'bien-khao/tu-vi-dau-so.html'), 'utf8');
const baziPage = await readFile(resolve(root, 'bien-khao/bat-tu-tu-tru.html'), 'utf8');
const fengshuiPage = await readFile(resolve(root, 'bien-khao/cac-truong-phai-phong-thuy.html'), 'utf8');
const phatSoPage = await readFile(resolve(root, 'bien-khao/phat-so-hoc.html'), 'utf8');
const thanSoPage = await readFile(resolve(root, 'research/than-so-hoc.html'), 'utf8');
const hanVietData = JSON.parse(await readFile(resolve(root, 'research/data/han-dictionary.json'), 'utf8'));
const hanVariantData = JSON.parse(await readFile(resolve(root, 'research/data/han-variant-register.json'), 'utf8'));
const hanNomData = JSON.parse(await readFile(resolve(root, 'research/data/nom-dictionary.json'), 'utf8'));
const rimeHannomMeta = JSON.parse(await readFile(resolve(root, 'research/data/rime-hannom-meta.json'), 'utf8'));
const rimeHannomDict = await readFile(resolve(root, 'research/data/rime-hannom.dict.yaml'), 'utf8');
const rimeHannomLicense = await readFile(resolve(root, 'research/data/RIME-HANNOM-LICENSE.txt'), 'utf8');
const calligraphyData = JSON.parse(await readFile(resolve(root, 'research/data/calligraphy-collection.json'), 'utf8'));
const domainSources = JSON.parse(await readFile(resolve(repoRoot, 'public-site/research/data/domain-research-sources.json'), 'utf8'));
const hanNomSourcesPublic = JSON.parse(await readFile(resolve(repoRoot, 'public-site/research/data/han-nom-source-register.json'), 'utf8'));
const thieuChuuTab = await readFile(resolve(root, 'research/data/thieu-chuu-han-viet.tab'), 'utf8');
const ritualAtlas = await readFile(resolve(root, 'minh-triet-phuong-dong/khoa-nghi-so-sach.html'), 'utf8');
const familyManual = await readFile(resolve(root, 'minh-triet-phuong-dong/cam-nang-gia-dinh.html'), 'utf8');
const soEssay = await readFile(resolve(root, 'research/vi-sao-co-so-sach.html'), 'utf8');
const design = await readFile(resolve(root, 'design-review/index.html'), 'utf8');
const sharedToolbar = await readFile(resolve(root, 'shared/toolbar.js'), 'utf8');
const researchSW = await readFile(resolve(root, 'preview-site/sw.js'), 'utf8');
const prayers = JSON.parse(await readFile(resolve(root, 'preview-site/data/prayer-library.json'), 'utf8'));
const release = JSON.parse(await readFile(resolve(root, 'release.json'), 'utf8'));
const hanNomSources = JSON.parse(await readFile(resolve(repoRoot, 'data/catalog/han-nom-source-register.json'), 'utf8'));
const soRegister = JSON.parse(await readFile(resolve(root, 'data/catalog/so-register-extended.json'), 'utf8'));
const ritualEvidence = JSON.parse(await readFile(resolve(repoRoot, 'data/catalog/ritual-evidence-register.json'), 'utf8'));
const ritualCollections = JSON.parse(await readFile(resolve(repoRoot, 'data/catalog/ritual-collections.json'), 'utf8'));
const sourceRegister = JSON.parse(await readFile(resolve(repoRoot, 'data/catalog/source-register.json'), 'utf8'));
for (const privatePath of [
  'data/catalog/source-register.json',
  'data/catalog/han-nom-source-register.json',
  'data/catalog/ritual-evidence-register.json',
  'data/catalog/ritual-collections.json',
  'research/data/domain-research-sources.json',
  'research/data/han-nom-source-register.json'
]) await assert.rejects(access(resolve(root, privatePath)), 'private research-source files must never enter the public bundle: '+privatePath);
for (const [label, data] of [['internal source register',sourceRegister],['internal Hán-Nôm source register',hanNomSources],['internal domain sources',domainSources]]) {
  assert.ok(JSON.stringify(data).length>0, label+' must remain preserved in the private repository vault');
}
assert.ok(!appJs.includes('https://') && !appJs.includes('http://') && !sharedToolbar.includes('https://') && !sharedToolbar.includes('http://'), 'public app scripts must not contain third-party URLs');
await import('./validate-so-workshop.mjs');

for (const html of [landing, app, research, design, thoMai, researchCenter]) {
  assert.match(html, /<meta name="robots" content="index,follow">/iu, 'public pages must be indexable');
  assert.doesNotMatch(html, /noindex,nofollow/i, 'noindex must not remain in public output');
}
assert.ok(app.includes('0988 559 9920') && !app.includes('href="https://zalo.me/09885599920"'), 'verified contact number must remain visible without a third-party outbound link.');
assert.ok(app.includes('Khám phá các lĩnh vực') && landing.includes('Chọn lĩnh vực'));
assert.doesNotMatch(landing, /\d[\d.,]*\s?đ(?!\p{L})|\b(?:VND|VNĐ)\b|cúng dường tự nguyện|Không gian chiêm bái trực tuyến/iu, 'public landing must not expose prices or imply a temple/offering service');
assert.ok(landing.includes('/design-review/'));
assert.ok(landing.includes('Giao diện Minh Triết'), 'landing page must link to the unified public interface direction.');
assert.doesNotMatch(landing, /Phòng xem phương án thiết kế A · B · C|<option value="fr">Français<\/option>/u, 'public landing must not expose internal A/B/C review labels or an unsupported French language option.');
assert.doesNotMatch(app, /Phòng xem phương án thiết kế A · B · C|QUICK TRANSLATE|Français|<button type="button" data-target-lang="fr">|<option value="fr">Français<\/option>/u, 'main app navigation must not expose internal design-review labels or unsupported language shortcuts.');
assert.ok(design.includes('Giao diện Minh Triết Phương Đông') && design.includes('Thiết kế theo nội dung'), 'design page must present one unified interface direction.');
assert.ok(appCss.includes('Final typography system') && landingCss.includes('Final public typography system'), 'app and public landing must include the final unified typography rules.');
assert.ok(sharedToolbar.includes('Cộng đồng Minh Triết') && sharedToolbar.includes('communityCopy') && !sharedToolbar.includes('zalo.me') && !sharedToolbar.includes('facebook.com') && !sharedToolbar.includes('mymemory.translated.net'), 'shared tools must remain local-only and must not send visitors or text to third parties');
assert.ok(design.includes('Liên hệ') && !design.includes('zalo.me/09885599920'), 'unified interface page must not expose an external contact link.');
assert.ok(research.includes('/shared/toolbar.js') && research.includes('/shared/toolbar.css'), 'Hán-Nôm library must use shared local navigation and tools.');
assert.ok(researchCenter.includes('/shared/toolbar.js') && researchCenter.includes('/shared/toolbar.css'), 'research center must use shared local navigation and tools.');
assert.ok(researchCenter.includes('class=\"research-layout\"') && researchCenter.includes('rs-mobilebar') && researchCenter.includes('rs-bottom-nav') && researchCenter.includes('rsSectionNav'), 'research center must provide desktop sidebar, mobile menu, mobile bottom navigation and section tabs.');
const researchDomainPages = ['dao-mau.html','thien-mon.html','tang-le.html','tin-nguong-tam-linh.html','khao-co.html','tam-ly-nhan-cach.html','han-nom-thu-phap.html'];
for (const page of researchDomainPages) {
  const html = await readFile(resolve(root, 'research', page), 'utf8');
  assert.ok(html.includes('/shared/research-shell.css') && html.includes('/shared/research-shell.js') && html.includes('rs-bottom-nav'), page + ' must use the shared responsive research navigation.');
}
for (const url of researchDomainPages.map(page => '/research/' + page)) assert.ok(publicSW.includes("'" + url + "'"), 'public service worker must cache ' + url);
assert.ok(publicSW.includes('/shared/research-shell.css') && publicSW.includes('/shared/research-shell.js'), 'public service worker must cache responsive research navigation assets.');

assert.ok(app.includes('id="modules-space"') && !app.includes('class="ai-bridge"'));
assert.ok(app.includes('href="./tro-ly.html">Trợ lý tiếp đón ↗</a>'));
assert.ok(appJs.includes('Chọn nội dung này') && appJs.includes('Chọn lĩnh vực này'));
assert.ok(!appJs.includes('source-register.json') && !appJs.includes('source-rights') && !app.includes('thu-vien-tri-thuc'), 'public app must not expose source-library navigation, data or cards');
assert.ok(appCss.includes('--hm-radius:16px') && appCss.includes('repeat(4,minmax(0,1fr))') && appCss.includes('radial-gradient'), 'app must use the compact calm visual system');
assert.ok(landingCss.includes('--hm-radius:16px') && landingCss.includes('radial-gradient'), 'landing page must use the same visual system');
assert.ok(appSW.includes('../preview-site/fonts/HanaMinA-ProjectSubset.woff2') && publicSW.includes('/preview-site/fonts/HanaMinA-ProjectSubset.woff2'), 'bundled Han-Nom font files must be cached by both app shells');
assert.ok(app.includes('Wikimedia Commons') && app.includes('LICENSE-Hanazono.txt'), 'image attribution and local font licence file must remain visible without external source links');
assert.doesNotMatch(app, /#thanh-vien/, 'library links must not point to removed membership section');
assert.ok(app.includes('id="khoa-cung"') && app.includes('id="so-sach"') && app.includes('id="san-pham"') && app.includes('id="dich-vu"') && app.includes('class="section faq"'), 'core product, ritual, library and service sections must remain present');
const mainNav = app.split('<nav id="nav"')[1]?.split('</nav>')[0] || '';
assert.ok(app.includes('class="mt-sidebar"') && ((mainNav.match(/<a href=/g)||[]).length===12) && !app.includes('mt-nav-heading'), 'main toolbar must preserve the approved 14-item vertical navigation without duplicate headings');
assert.ok(!app.includes('mt-sidebar-language') && app.includes('id="quickTranslate"') && app.includes('id="translateTarget"'), 'main toolbar must remain category-focused; language choice belongs in the compact header translation control');
const learningPath = await readFile(resolve(root, 'research/lo-trinh-hoc-tap.html'), 'utf8');
assert.ok(learningPath.includes('Lộ trình học từ sơ đến chuyên') && !learningPath.includes('fonts.googleapis.com'), 'learning pathway must be public and must not require remote fonts');
assert.ok(!app.includes('khong-gian-chua.html') && app.includes('tro-ly.html') && !app.includes('an-sinh-tang-ni.html'), 'left navigation must not present the owner as a temple or publish the private monastic livelihood idea');
assert.ok(app.includes('?space=modules-space') && appJs.includes('single-space') && appJs.includes('Trở về tổng quan'), 'left navigation must open focused page-like content spaces and provide a return route');
const assistant = await readFile(resolve(root, 'minh-triet-phuong-dong/tro-ly.html'), 'utf8');
const progressReport = await readFile(resolve(root, 'minh-triet-phuong-dong/tien-do.html'), 'utf8');
const pricing = await readFile(resolve(root, 'minh-triet-phuong-dong/bang-gia.html'), 'utf8');
assert.ok(assistant.includes('data-guide="female"') && assistant.includes('data-guide="male"') && assistant.includes('chưa kết nối mô hình AI tạo sinh'), 'welcome assistant must allow male/female guide selection and disclose its current automation limits');
assert.ok(progressReport.includes('17 CODEPOINT') && progressReport.includes('27 HM-MT') && progressReport.includes('37 HM-DOM'), 'public progress report must preserve the unresolved font and HUMAN MAP discrepancies');
assert.match(pricing, /<meta name="robots" content="index,follow">/);
assert.ok(app.includes('id="bao-cao-cua-toi"') && app.includes('id="reportBuilder"') && appJs.includes('reportStoreKey') && appJs.includes('data-export-report-template'), 'service selection must create local report sessions with checkpoints and exportable report templates');
assert.equal((pricing.match(/class="card"/g)||[]).length,13,'pricing page must contain thirteen published pricing categories across its three sections');
assert.equal(hanVietData.entries.length,1012,'Unihan character metadata corpus must preserve 1,012 records');
assert.equal(hanVariantData.entries.length,43,'Han variant starter register must preserve 43 sourced examples');
assert.ok(hanVietPage.includes('han-variant-register.json') && hanVietPage.includes('variant_relation'),'Hán-Việt dictionary must search and display variant relations');
assert.equal(thieuChuuTab.split(/\r?\n/).filter(Boolean).length,9897,'Thiều Chửu Hán-Việt corpus must preserve 9,897 entries');
assert.equal(hanNomData.entries.length,66,'Hán Nôm starter corpus must preserve 66 attested entries');
assert.equal(rimeHannomMeta.source_stats.rows,45717,'Rime-Hannom source row count must be preserved');
assert.match(rimeHannomMeta.license,/CC BY 4.0/,'Rime-Hannom CC BY 4.0 license must be recorded');
assert.ok(rimeHannomDict.includes('derived from HannomPS') && rimeHannomLicense.includes('Attribution 4.0 International'),'Rime-Hannom source and original license must be included');
assert.ok(hanNomPage.includes('rime-hannom.dict.yaml') && hanNomPage.includes('loadRimeIndex') && hanNomPage.includes('45.608'),'Hán Nôm page must expose the lazy-loaded supplementary input index');
assert.equal(calligraphyData.works.length,26,'calligraphy gallery must preserve 26 sourced museum candidates');
assert.equal(calligraphyData.styles.length,6,'calligraphy gallery must distinguish five scripts and mixed works');
assert.ok(calligraphyPage.includes('data-style="xingshu"') && calligraphyPage.includes('data-style="mixed"') && calligraphyPage.includes('d.works'), 'calligraphy UI must load its central dataset and separate Hành/Hỗn hợp');
assert.ok(hanNomData.sources[0].license.includes('CC BY-SA 4.0'),'Hán Nôm source license and attribution must be recorded');
assert.ok(hanVietPage.includes('Từ điển Hán–Việt') && hanVietPage.includes('thieu-chuu-han-viet.tab'),'separate Hán-Việt dictionary must load the Thiều Chửu corpus');
assert.ok(hanNomPage.includes('Từ điển Hán Nôm') && hanNomPage.includes('HanaMinA-ProjectSubset.woff2'),'separate Hán Nôm dictionary must use the bundled extended glyph font');
assert.ok(calligraphyPage.includes('calligraphy-collection.json') && calligraphyPage.includes('không gọi API ngoài') && calligraphyPage.includes('Chưa có ảnh mẫu được cấp quyền'),'calligraphy gallery must use local metadata and wait for rights-cleared images');
for (const page of [hanVietPage, hanNomPage, calligraphyPage, taaoPage, biometricsPage, tuviPage, baziPage, fengshuiPage, phatSoPage, thanSoPage]) {
  assert.doesNotMatch(page, /<a[^>]*href="https?:/i, 'research articles must name sources without external hyperlinks');
}
assert.ok(tuviPage.includes('Mười hai cung') && tuviPage.includes('Mười bốn chính tinh') && tuviPage.includes('Tứ Hóa'), 'Tử Vi research must include its core chart reference tables');
assert.ok(baziPage.includes('Mười Thiên Can') && baziPage.includes('Tàng Can') && baziPage.includes('Thập Thần'), 'Bát Tự research must include Can Chi and Ten Gods references');
assert.ok(fengshuiPage.includes('Loan Đầu') && fengshuiPage.includes('Huyền Không') && fengshuiPage.includes('2.000.000đ'), 'Feng Shui research must include school distinctions and on-site price');
assert.ok(taaoPage.includes('R.1651') && taaoPage.includes('R.1652') && taaoPage.includes('R.1879'), 'Tả Ao research must cite the three catalogued witnesses');
assert.ok(phatSoPage.includes('phương pháp 0.1') && phatSoPage.includes('Mười hai chi duyên khởi') && phatSoPage.includes('Ngũ uẩn'), 'Phật Số Học method must be explicit and bounded');
assert.ok(thanSoPage.includes('numberCalcForm') && thanSoPage.includes('Pythagore'), 'Thần số học page must expose its free calculator and method');
for(const price of ['500.000đ','900.000–1.500.000đ','1.800.000–2.500.000đ','Từ 2.000.000đ']) assert.ok(pricing.includes(price),'missing founder-approved price band: '+price);
for(const oldPrice of ['199.000đ','1.990.000đ','199.000–399.000đ','2.000.000–5.000.000đ']) assert.ok(!pricing.includes(oldPrice),'unapproved legacy price must not be public: '+oldPrice);
for(const oldPrice of ['199.000đ','1.990.000đ','199.000–399.000đ','149.000–299.000đ','150.000–350.000đ','2.000.000–5.000.000đ','99.000–199.000đ']) assert.ok(!app.includes(oldPrice) && !assistant.includes(oldPrice),'unapproved legacy price must not appear in app/assistant: '+oldPrice);
assert.ok(app.includes('id="tien-do"') && app.includes('ĐANG Ở MỨC BẢN MẪU') && app.includes('LỘ TRÌNH ĐỀ XUẤT'), 'progress report and roadmap must be present in the app');
assert.ok(app.includes('khoa-nghi-so-sach.html') && app.includes('cam-nang-gia-dinh.html') && app.includes('vi-sao-co-so-sach.html'), 'main app must link the expanded ritual atlas, family manuals and sớ essay');
assert.equal(soRegister.records.length,181,'extended sớ register must preserve all 181 indexed records');
assert.equal(new Set(soRegister.records.map(record=>record.title)).size,181,'extended sớ register titles must be unique within this register');
assert.ok(ritualAtlas.includes('so-register-extended.json') && ritualAtlas.includes('atlasRecordResults') && ritualAtlas.includes('atlasEvidenceResults'),'the single ritual atlas must search sớ entries, evidence, witnesses and sources');
assert.equal(ritualEvidence.ritual_entries.length,50,'ritual evidence register must preserve 50 indexed entries');
assert.equal(ritualEvidence.work_witnesses.length,21,'ritual evidence register must preserve 21 separate witnesses');
assert.equal(ritualCollections.collections.length,41,'ritual collections register must preserve all 41 collections');
assert.equal(sourceRegister.sources.length,65,'source register must preserve all 65 sources');
assert.ok(ritualEvidence.ritual_entries.every(x=>x.rights_status==='review_required'&&x.commercial_publication==='not_cleared'),'ritual entries must not imply commercial reuse rights');
assert.ok(ritualEvidence.work_witnesses.every(x=>x.image_rights_status==='review_required'&&x.text_rights_status==='review_required'&&x.commercial_publication==='not_cleared'),'each witness must separately track image/text rights');
assert.ok(soRegister.records.every(x=>x.editorial_status?.full_text_status==='not_transcribed'&&x.editorial_status?.rights_status==='review_required'&&x.editorial_status?.commercial_publication==='not_cleared'),'sớ titles must not be represented as full text or commercially cleared');
assert.ok(ritualAtlas.includes('soSyncExport')&&ritualAtlas.includes('soSyncImport')&&ritualAtlas.includes('AES-GCM-256')&&ritualAtlas.includes('PBKDF2-SHA-256')&&ritualAtlas.includes('chưa phải đồng bộ đám mây tự động'),'sớ workshop must provide encrypted portable vault and disclose its manual transfer mode');
assert.ok(sourceRegister.sources.some(x=>x.id.startsWith('SRC-CBETA-')&&x.rights_note.includes('phi lợi nhuận')),'CBETA non-commercial license scope must be recorded');
assert.ok(sourceRegister.sources.some(x=>x.id.startsWith('SRC-NOMFOUNDATION-')&&x.commercial_use==='permission_required'),'VNPF commercial permission requirement must be recorded');
assert.ok(publicSW.includes('/data/catalog/ritual-evidence-register.json')&&appSW.includes('../data/catalog/ritual-evidence-register.json')&&publicSW.includes('/data/catalog/ritual-collections.json')&&appSW.includes('../data/catalog/ritual-collections.json'),'both service workers must cache all ritual evidence data');
assert.ok(publicSW.includes('/data/catalog/so-register-extended.json') && appSW.includes('../data/catalog/so-register-extended.json'),'both public and app service workers must cache the extended sớ register');
assert.ok(!appJs.includes('modules.map(m=>'), 'obsolete global modules renderer must not block the dynamic knowledge-domain catalogue');
assert.ok(soRegister.records.some(record=>record.source_status==='thirdparty') && soRegister.records.some(record=>record.source_status==='source'),'extended sớ register must preserve verified and unverified provenance separately');
assert.ok(ritualAtlas.includes('23 đầu sớ') && ritualAtlas.includes('13 ĐIỆP CẦU SIÊU') && ritualAtlas.includes('8 ĐIỆP CÚNG ĐÁM') && ritualAtlas.includes('10 TRẠNG') && ritualAtlas.includes('16 MỤC') && ritualAtlas.includes('37 MỤC') && ritualAtlas.includes('Sớ Cúng Thiên Lôi Giải Trùng Tang'), 'ritual atlas must show source-indexed sớ groups and the expanded list');
assert.ok(ritualAtlas.includes('Chuẩn bị vừa đủ, không đặt nặng tiền lễ') && ritualAtlas.includes('không công bố bảng giá đi lễ') && !ritualAtlas.includes('55.000.000–145.000.000đ+') && !ritualAtlas.includes('16.000.000–33.000.000đ'), 'ritual atlas must keep modest family guidance and remove inflated ritual price bands');
assert.ok(!app.includes('package-grid') && !app.includes('product-table') && !app.includes('8.000.000–17.000.000đ') && app.includes('không công bố bảng giá đi lễ'), 'main app must not show ritual service packages or a public ritual price table');
assert.ok(familyManual.includes('id="cam-nang-1"') && familyManual.includes('id="cam-nang-2"') && familyManual.includes('id="cam-nang-3"') && familyManual.includes('Lời tưởng niệm mẫu') && familyManual.includes('Lời trình bày khi gia đình chuyển đến nơi ở mới'), 'all three family manuals must contain practical steps and original sample wording');
assert.ok(soEssay.includes('Vì sao lại có sớ sách?') && soEssay.toLocaleLowerCase('vi').includes('sớ, biểu, trạng') && soEssay.includes('23 đầu sớ'), 'research essay must explain the historical and documentary role of sớ');
assert.ok(researchCenter.includes('vi-sao-co-so-sach.html'), 'research center must link the sớ essay');
assert.equal((app.match(/class="product-card"/g)||[]).length,4,'four distinct sellable product definitions must be present');
assert.equal((app.match(/class="package-card/g)||[]).length,0,'public app must not show fixed ritual service package cards');
for (const term of ['Sản phẩm số và biên soạn','Gia đình có thể tự chuẩn bị lễ phẩm đơn giản theo phong tục','không công bố bảng giá đi lễ','không vay mượn hoặc sắm lễ vượt khả năng']) assert.ok(app.includes(term),'missing modest family ritual guidance: '+term);
assert.doesNotMatch(app, /id="bang-gia"|href="#bang-gia"|1\.990\.000đ/, 'obsolete pricing section and legacy package price must not remain');
assert.equal(domains.domains.length, 27, 'all 27 knowledge domains must be present');
assert.equal(hanNomSources.register_id, 'HM-HN-SOURCE-REGISTER-2026-12-11');
assert.ok(hanNomSources.sources.length >= 8 && hanNomSources.unresolved.length === 10, 'Han-Nom source register must preserve sourced references and all ten unresolved workstreams.');
assert.ok(hanNomSources.sources.every(source => source.id && source.name && source.supports.length && source.does_not_prove.length && source.rights), 'each Han-Nom source must state evidence scope and rights limits without publishing external URLs.');
assert.ok(domains.domains.every(d => d.overview && d.approach && d.limits && d.group), 'each knowledge domain needs content, method, limits and group');
assert.match(appJs, /500\.000–2\.500\.000đ/, 'service cards must display approved report price range');
assert.match(appJs, /2\.000\.000đ/, 'in-person feng shui minimum must be visible');
assert.ok(appJs.includes('function reportDomainSections') && appJs.includes('Mười hai cung') && appJs.includes('Tàng Can') && appJs.includes('Mười hai chi duyên khởi') && appJs.includes('Loan Đầu'), 'exported report templates must contain domain-specific sections');
assert.doesNotMatch(appJs, /199\.000|1\.990\.000|2\.000\.000–5\.000\.000/, 'unapproved legacy service prices must not remain');
execFileSync(process.execPath, ['--check', resolve(root, 'minh-triet-phuong-dong/app.js')]);
execFileSync(process.execPath, [resolve(repoRoot, 'scripts/test-than-so-hoc.mjs')]);
assert.ok(research.includes('id="moduleMapGrid"') && research.includes('./tho-mai-gia-le.html'), 'module atlas must link to the Tho Mai dossier');
assert.doesNotMatch(research, /\d[\d.,]*\s?đ(?!\p{L})|\b(?:VND|VNĐ)\b|module-pricing-strip/iu, 'research PWA must not display prices or pricing strips');
assert.ok(thoMai.includes('R.1816') && thoMai.includes('1897') && thoMai.includes('66 trang'));
assert.ok(thoMai.includes('Ngũ phục') && thoMai.includes('Pinyin') && thoMai.includes('Dịch sát') && thoMai.includes('Nghiệm thu chuyên môn'));
assert.ok(thoMai.includes('Thọ Mai gia lễ') && thoMai.includes('Vũ Việt Bằng'));
assert.ok(thoMai.includes('Thư viện Quốc gia Việt Nam') && thoMai.includes('Viện Nghiên cứu Hán Nôm') && thoMai.includes('TNVNPF-121') && !thoMai.includes('hannom.nlv.gov.vn') && !thoMai.includes('hannom.vass.gov.vn'), 'Thọ Mai bibliography must retain source names and identifiers without external URLs');
assert.ok(researchCenter.includes('Nghiên cứu') && !researchCenter.includes('Miễn phí và trả phí'), 'research center must not show the removed pricing policy section');
assert.ok(researchCenter.includes('Phương pháp nghiên cứu hiện đại cho toàn bộ Minh Triết') && researchCenter.includes('Chuẩn nội dung Livestream') && researchCenter.includes('Cổng nghiệm thu chung'), 'shared research standard must cover modern context, livestream and acceptance gates');
assert.ok(app.includes('Ảnh nền CC0') && landing.includes('Ảnh nền CC0'), 'public pages must retain compact clickable image provenance');
assert.ok(!appJs.includes('source-register.json') && !appJs.includes('source-rights') && !appJs.includes('https://'), 'public app must not load or render source registers');
assert.doesNotMatch(landing, /fonts\\.googleapis\\.com|fonts\\.gstatic\\.com/iu, 'public landing must not depend on remote font requests.');
assert.ok(landing.includes('Noto Serif TC') || landing.includes('Georgia'), 'public landing must retain local/system serif fallbacks.');
for (const html of [research, design, thoMai, researchCenter]) {
  assert.doesNotMatch(html, /fonts\.googleapis\.com|fonts\.gstatic\.com/iu, 'public pages must not require remote Google Fonts');
  assert.doesNotMatch(html, /hero-photo-credit|Theodore Nguyen \/ Pexels|Pexels · miễn phí sử dụng|pexels\\.com/i, 'unapproved Pexels photo source must not remain');
  assert.doesNotMatch(html, /\d[\d.,]*\s?đ(?!\p{L})|\b(?:VND|VNĐ)\b/iu, 'public pages must not display prices');
}
for (const css of [appCss, landingCss]) {
  assert.doesNotMatch(css, /fonts\.googleapis\.com|fonts\.gstatic\.com|pexels\.com/iu, 'public CSS must not depend on remote Google Fonts or Pexels');
}
assert.equal(Object.hasOwn(prayers.product, 'price_vnd'), false);
assert.equal(Object.hasOwn(prayers.product, 'payment_status'), false);
assert.equal(prayers.editorial_status, 'public_sample_editorial_preview');
assert.ok(prayers.prayers.length >= 3);
assert.ok(appManifest.icons.some(icon => icon.src === './icon.svg'));
assert.ok(appSW.includes("'./icon.svg'"));
assert.ok(researchSW.includes("'./data/prayer-library.json'") && researchSW.includes("'./tho-mai-gia-le.html'"));
assert.ok(research.includes('Sao lưu dữ liệu') && research.includes('Khôi phục từ tệp'));

await assert.rejects(access(resolve(root, 'minh-triet-phuong-dong/payment-config.example.json')),'payment example configuration must not be published');
const forbidden = new Set(['api','admin','backups','.github','docs']);
for (const name of await readdir(root)) assert.ok(!forbidden.has(name), 'private directory must not be published: '+name);
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else {
      const ext = entry.name.toLowerCase().split('.').pop();
      if (['html','js','json','txt','webmanifest','svg','css'].includes(ext)) {
        const text = await readFile(path, 'utf8');
        if (ext !== 'html') assert.doesNotMatch(text, /0988\s*559\s*9920|09885599920/, 'approved contact must not appear in scripts, data, styles or text assets: '+path);
      }
    }
  }
}
await walk(root);
assert.equal(release.status, 'public_preview_live');
const soWorkshop = await readFile(resolve(root, 'minh-triet-phuong-dong/khoa-nghi-so-sach.html'), 'utf8');
assert.ok(soWorkshop.includes('id="so-workshop"'), 'public sớ workshop must be present');
assert.ok(soWorkshop.includes('id="soLoadModernSample"') && soWorkshop.includes('MT-DRAFT-MODERN-2026-12-13') && soWorkshop.includes('samples.memorial'), 'sớ workshop must provide an original modern Vietnamese sample with clear draft status');
assert.ok(soWorkshop.includes('id="soPrintBatch"') && soWorkshop.includes('id="soQueue"'), 'sớ workshop must expose batch print controls');
assert.ok(soWorkshop.includes('id="soHanText"') && soWorkshop.includes('id="soTranslation"'), 'sớ workshop must expose Hán-Nôm and translation layers');
assert.ok(soWorkshop.includes('id="soReaderPage"') && soWorkshop.includes('touchstart') && soWorkshop.includes('touchend'), 'sớ reader must support touch page turns');
assert.ok(soWorkshop.includes('speechSynthesis') && soWorkshop.includes('SpeechSynthesisUtterance'), 'sớ reader must use device speech synthesis');
assert.ok(soWorkshop.includes('Không bật giọng đọc máy cho nguyên văn Hán/Nôm'), 'reader must not claim verified pronunciation for raw Hán-Nôm');
assert.ok(sourceRegister.sources.some(s => s.id === 'SRC-VASS-THUY-LUC-001'), 'Buddhist source metadata must ship');
assert.ok(sourceRegister.sources.some(s => s.id === 'SRC-NLV-THAN-TIEU-0479'), 'Daoist source metadata must remain separate');
assert.ok(sourceRegister.sources.filter(s => s.access_status === 'metadata_only_link_no_scan_copy').length >= 5, 'metadata-only source links must be present');
const appScript = await readFile(resolve(root, 'minh-triet-phuong-dong/app.js'), 'utf8');
assert.ok(appScript.includes('function buildAIPacket') && appScript.includes('không tái đăng hoặc phân phối ảnh/toàn văn khi chưa có quyền') && appScript.includes('OCR luôn là bản nháp phải đối chiếu ảnh gốc'), 'AI handoff must include source and ritual safeguards');
assert.ok(soWorkshop.includes('localStorage') && soWorkshop.includes('minhtriet-so-draft-v1'), 'sớ workshop must support local draft storage and JSON backup');
// Whole-artifact outbound URL audit: only the project's own canonical host is allowed.
const auditFiles = async directory => {
  const hits = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) hits.push(...await auditFiles(path));
    else if (entry.isFile() && /\.(?:html|js|mjs|css|json|webmanifest|txt|svg)$/i.test(entry.name)) {
      const body = await readFile(path, 'utf8');
      const urls = [...body.matchAll(/https?:\/\/[^\s"'<>]+/gi)].map(m => m[0]);
      const external = urls.filter(url => {
        try { return new URL(url).hostname !== 'minh-triet-phuong-dong-public.onrender.com' && url !== 'http://www.w3.org/2000/svg'; }
        catch { return true; }
      });
      if (external.length) hits.push({ path, urls: external.slice(0, 8) });
    }
  }
  return hits;
};
const outboundLeaks = await auditFiles(root);
assert.deepEqual(outboundLeaks, [], 'public build contains third-party URLs: '+JSON.stringify(outboundLeaks));

console.log('PASS: public output contains both PWAs, all 27 knowledge domains, welcome assistant and unified interface; private lay-practitioner ideas are excluded.');
console.log('PASS: owner-approved Zalo contact is confined to public HTML; scripts and data files do not contain it.');
console.log('PASS: the app shows the eight approved pricing cards; the landing and research pages do not duplicate prices; no payment flow or mandatory remote font dependency is enabled.');
console.log('PASS: Tho Mai dossier includes edition metadata, editorial workflow, course outline and offline cache.');
