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
const has = path => files.includes(path);
const requireFiles = [
  'index.html', 'robots.txt', 'sitemap.xml', 'manifest.webmanifest', 'sw.js',
  'minh-triet-phuong-dong/index.html',
  'minh-triet-phuong-dong/app.js',
  'minh-triet-phuong-dong/styles.css',
  'minh-triet-phuong-dong/manifest.webmanifest',
  'minh-triet-phuong-dong/sw.js',
  'preview-site/index.html', 'preview-site/manifest.json', 'preview-site/sw.js',
  'preview-site/data/module-registry.json',
  'preview-site/data/han-dictionary.json',
  'preview-site/data/nom-dictionary.json',
  'minh-triet-phuong-dong/khoa-nghi-so-sach.html',
  'minh-triet-phuong-dong/cam-nang-gia-dinh.html',
  'preview-site/tho-mai-gia-le.html',
  'preview-site/fonts/HanaMinA-ProjectSubset.woff2',
  'preview-site/fonts/HanaMinB-ProjectSubset.woff2',
  'src/calendar/sexagenary-day-hour.js',
  'src/human-understanding/adaptive-interview.js',
  'src/human-understanding/preliminary-report.js',
  'src/phat-so-hoc/birth-reading.js',
  'data/catalog/knowledge-domains.json',
  'data/catalog/phat-so-hoc-profile-modules-v2.json',
  'data/catalog/ritual-collections.json',
  'data/questionnaires/intake-v1.json',
  'ban-doc-mau/phat-so-hoc-001.html',
  'ban-doc-mau/phat-so-hoc-002.html',
  'ban-doc-mau/phat-so-hoc-003.html',
  'xuong-so/index.html', 'bang-gia.html',
  'bien-khao/index.html',
  'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html',
  'bien-khao/kinh-dich-ung-dung-dan-nhap.html',
  'bien-khao/bat-tu-tu-tru-dan-nhap.html',
  'bien-khao/tu-vi-dau-so-dan-nhap.html',
  'bien-khao/phat-so-hoc-dan-nhap.html',
  'bien-khao/phong-thuy-dan-nhap.html',
  'bien-khao/than-so-hoc-pythagoras-dan-nhap.html',
  'bien-khao/sinh-trac-van-tay-dan-nhap.html',
  'hieu-dao-tang-le/index.html',
  'metadata/author-metadata.json',
  'tools/minh-triet-all-in-one-offline.html',
  'data/zhouyi/received-text-mit.json',
  'data/zhouyi/NOTICE.md'
];
for (const path of requireFiles) assert.ok(has(path), 'Missing required public artifact: ' + path);

assert.ok(!files.some(path => path.endsWith('/so-sach-thu-vien.html') || path === 'so-sach-thu-vien.html'),
  'Internal library file must not be published.');
assert.ok(!files.some(path => path.split('/').includes('research-private')),
  'Private research directory must never be copied into dist-public.');
assert.ok(!files.some(path => /(^|\/)(?:node_modules|\.git|seed)(\/|$)/.test(path)),
  'Internal development or raw seed directory found in public output.');
assert.ok(!files.some(path => /(^|\/)(?:tien-do\.html|so-sach-thu-vien\.html|progress|status-reports?)(\/|$)/i.test(path)),
  'Internal progress/status artifact found in public output.');

const app = await readFile(resolve(root, 'minh-triet-phuong-dong/index.html'), 'utf8');
const appSw = await readFile(resolve(root, 'minh-triet-phuong-dong/sw.js'), 'utf8');
assert.notEqual(app, await readFile(resolve(root, 'index.html'), 'utf8'),
  'The original app must not be replaced by the public landing page.');
assert.match(app, /27 lĩnh vực tri thức/u);
assert.match(app, /Phật Số Học/u);
assert.match(app, /Khoa nghi|Sớ sách/u);
assert.match(app, /\.{2}\/preview-site\//u,
  'Original app must retain its link to the standalone Hán-Nôm library.');
assert.doesNotMatch(appSw, /tien-do\.html|so-sach-thu-vien\.html|research-private|source-register|so-register-extended|ritual-evidence-register/u,
  'Original app service worker must not precache excluded internal progress or research registers.');

const preview = await readFile(resolve(root, 'preview-site/index.html'), 'utf8');
const previewManifest = JSON.parse(await readFile(resolve(root, 'preview-site/manifest.json'), 'utf8'));
assert.match(preview, /Điều hướng chính/u);
assert.equal(previewManifest.start_url, './');
assert.equal(previewManifest.scope, './');

const home = await readFile(resolve(root, 'index.html'), 'utf8');
assert.match(home, /class="wrap"/u, 'Public homepage must retain the classic layout.');
assert.doesNotMatch(home, /class="app-nav"|role="tablist"/u, 'Rejected tab-based interface must not be published.');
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
  '/tools/minh-triet-all-in-one-offline.html',
  '/xuong-so/', '/bang-gia.html'
]) assert.ok(home.includes(path), 'Homepage navigation missing ' + path);

for (const id of ['001', '002', '003']) {
  const path = 'ban-doc-mau/phat-so-hoc-' + id + '.html';
  const page = await readFile(resolve(root, path), 'utf8');
  assert.match(page, /Dữ liệu hoàn toàn giả lập/u);
  assert.match(page, /199\.000đ/u);
  assert.match(page, /canonical/u);
}

const author = JSON.parse(await readFile(resolve(root, 'metadata/author-metadata.json'), 'utf8'));
assert.equal(author.author.research_editor, 'Viễn Phương');
assert.equal(author.author.courtesy_name, 'Hàn Viễn');
assert.equal(author.author.literary_pen_name, 'Lâm Mộc Lan');

const tool = await readFile(resolve(root, 'tools/minh-triet-all-in-one-offline.html'), 'utf8');
assert.match(tool, /Phiếu Thấu Hiểu/u);
assert.doesNotMatch(tool, /-----BEGIN (?:EC )?PRIVATE KEY-----/u);
const notice = await readFile(resolve(root, 'data/zhouyi/NOTICE.md'), 'utf8');
assert.match(notice, /MIT License/u);
assert.ok(notice.includes('Copyright (c) 2026 guan'));
const pricing = await readFile(resolve(root, 'bang-gia.html'), 'utf8');

assert.match(pricing, /199\.000đ/u);
const workshop = await readFile(resolve(root, 'xuong-so/index.html'), 'utf8');
assert.match(workshop, /Xưởng Soạn Sớ/u);

for (const path of [
  'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html',
  'bien-khao/kinh-dich-ung-dung-dan-nhap.html'
]) assert.match(await readFile(resolve(root, path), 'utf8'), /Kinh Dịch/u);

const sitemap = await readFile(resolve(root, 'sitemap.xml'), 'utf8');
const rootSw = await readFile(resolve(root, 'sw.js'), 'utf8');
for (const path of [
  '/minh-triet-phuong-dong/', '/preview-site/',
  '/ban-doc-mau/phat-so-hoc-001.html',
  '/ban-doc-mau/phat-so-hoc-002.html',
  '/ban-doc-mau/phat-so-hoc-003.html',
  '/xuong-so/', '/bang-gia.html', '/bien-khao/',
  '/bien-khao/kinh-dich-ung-dung-dan-nhap.html',
  '/bien-khao/bat-tu-tu-tru-dan-nhap.html',
  '/bien-khao/tu-vi-dau-so-dan-nhap.html',
  '/bien-khao/phat-so-hoc-dan-nhap.html',
  '/bien-khao/phong-thuy-dan-nhap.html',
  '/bien-khao/than-so-hoc-pythagoras-dan-nhap.html',
  '/bien-khao/sinh-trac-van-tay-dan-nhap.html',
  '/tools/minh-triet-all-in-one-offline.html'
]) {
  assert.ok(sitemap.includes(path), 'Missing route from sitemap: ' + path);
  assert.ok(rootSw.includes(path), 'Missing route from service-worker cache: ' + path);
}

const publicHtml = files.filter(path => path.toLowerCase().endsWith('.html'));
const linkCheckPaths = [...publicHtml,
  'minh-triet-phuong-dong/index.html',
  'minh-triet-phuong-dong/khoa-nghi-so-sach.html',
  'preview-site/index.html'
];
const allowedPublicHosts = new Set([
  'beacons.ai', 'www.beacons.ai', 'youtube.com', 'www.youtube.com',
  'm.youtube.com', 'youtu.be', 'tiktok.com', 'www.tiktok.com',
  'facebook.com', 'www.facebook.com', 'm.facebook.com',
]);
for (const path of linkCheckPaths) {
  const html = await readFile(resolve(root, path), 'utf8');
  const hosts = [...html.matchAll(/<a\b[^>]*href=["']https?:\/\/([^/"'?#]+)/giu)].map(match => match[1].toLowerCase());
  assert.ok(hosts.every(host => allowedPublicHosts.has(host)), 'Unexpected outbound source link in ' + path + ': ' + hosts.join(', '));
}
const forbiddenTerms = [
  /\bDRAFT\b/i, /\bTODO\b/i, /\bNOT VERIFIED\b/i,
  /Metadata nội bộ/iu, /Tự kiểm tra chất lượng/iu,
  /source-register/iu, /thư viện nguồn/iu,
  /danh mục nguồn/iu, /nguồn tư liệu và quyền sử dụng/iu,
  /Tài liệu tham khảo/iu, /Nguồn tham khảo/iu, /Tài liệu định hướng/iu,
  /Bibliography/iu, /References\b/iu, /Footnotes?\b/iu,
  /\bDOI\s*[:：]?\s*10\./iu, /\bISBN\b/iu,
  /trích dẫn/iu, /tham khảo tại/iu, /nguồn bên thứ ba/iu,
  /dự thảo/iu, /bản nháp/iu, /đang tiếp tục đối chiếu/iu, /chưa thẩm định/iu,
  /source_id|source_ids|source_url|source_name|source_refs|reference_sources|shelfmark|witness_id|provenance|rights_status|citation|bibliography/iu
];
const allowedExternal = [
  /^https:\/\/(?:beacons\.ai|www\.beacons\.ai|youtube\.com|www\.youtube\.com|m\.youtube\.com|youtu\.be|tiktok\.com|www\.tiktok\.com|facebook\.com|www\.facebook\.com|m\.facebook\.com)(?:[/:?#]|$)/i,
  /^https:\/\/minh-triet-phuong-dong-public\.onrender\.com(?:[/?#]|$)/i,
  /^https:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9$/i,
  /^https:\/\/schema\.org(?:\/|$)/i,
  /^https:\/\/fonts\.googleapis\.com(?:\/|$)/i,
  /^https:\/\/fonts\.gstatic\.com(?:\/|$)/i
];
for (const file of publicHtml) {
  const content = await readFile(resolve(root, file), 'utf8');
  for (const term of forbiddenTerms) {
    assert.doesNotMatch(content, term, 'Internal draft metadata found in ' + file);
  }
  assert.doesNotMatch(content, /09885599920|0988559920|0988[\s-]?559[\s-]?920/u, 'Forbidden unverified legacy Zalo number found in ' + file);
  const urls = content.match(/https?:\/\/[^\s"'<>]+/giu) || [];
  for (const url of urls) {
    assert.ok(allowedExternal.some(rule => rule.test(url)),
      'Unapproved external URL in ' + file + ': ' + url);
  }
}


const publicApp = await readFile(resolve(root, 'minh-triet-phuong-dong/index.html'), 'utf8');
assert.doesNotMatch(publicApp, /Tiến độ &amp; kế hoạch hoàn thiện|BÁO CÁO HIỆN TRẠNG/u);
const publicAppSw = await readFile(resolve(root, 'minh-triet-phuong-dong/sw.js'), 'utf8');
for (const route of ['khong-gian-chua.html', 'an-sinh-tang-ni.html', 'thu-vien-tri-thuc.html']) {
  assert.doesNotMatch(publicAppSw, new RegExp(route));
}
for (const name of ['han-dictionary.json', 'nom-dictionary.json']) {
  const dictionary = JSON.parse(await readFile(resolve(root, 'preview-site/data', name), 'utf8'));
  assert.equal(Object.hasOwn(dictionary, 'sources'), false);
  assert.ok((dictionary.entries || []).every(entry => !Object.hasOwn(entry, 'source_ids') && !Object.hasOwn(entry, 'source_url')));
}
const ritualCollections = JSON.parse(await readFile(resolve(root, 'data/catalog/ritual-collections.json'), 'utf8'));
assert.ok(ritualCollections.collections.length >= 1);
assert.ok(ritualCollections.collections.every(entry => !Object.hasOwn(entry, 'evidence') && !Object.hasOwn(entry, 'source_status')));
const publicKhoaPage = await readFile(resolve(root, 'minh-triet-phuong-dong/khoa-nghi-so-sach.html'), 'utf8');
assert.match(publicKhoaPage, /Chưa có bản đọc công khai/u);
assert.doesNotMatch(publicKhoaPage, /rightsLabels|Mở nguồn gốc|Quyền văn bản:|Nguồn đối chiếu:|source_id|source_url|shelfmark/iu);
assert.doesNotMatch(publicAppSw, /source-register|so-register-extended|ritual-evidence-register/u);
const publicRitual = JSON.parse(await readFile(resolve(root, 'preview-site/data/ritual-monograph-thuy-luc.json'), 'utf8'));
assert.equal(Object.hasOwn(publicRitual, 'evidence'), false);
assert.equal(Object.hasOwn(publicRitual, 'manuscript_register'), false);
assert.equal(Object.hasOwn(publicRitual, 'rights_status'), false);
assert.equal(publicRitual.status, 'public_placeholder');
assert.deepEqual(publicRitual.primary_questions, []);
assert.deepEqual(publicRitual.provisional_findings, []);
assert.doesNotMatch(JSON.stringify(publicRitual), /SRC-|WIT-|AC\.\d+|VHt\.\d+|https?:\/\//u);
const rootServiceWorker = await readFile(resolve(root, 'sw.js'), 'utf8');
assert.match(rootServiceWorker, /key\.startsWith\('minh-triet-approved-public-'/u);

const publicTranslation = JSON.parse(await readFile(resolve(root, 'preview-site/data/translation-pipeline-sample.json'), 'utf8'));
assert.equal(Object.hasOwn(publicTranslation, 'provenance'), false);
assert.equal(Object.hasOwn(publicTranslation, 'witnesses'), false);
assert.equal(Object.hasOwn(publicTranslation, 'rights_status'), false);
const publicPrayer = JSON.parse(await readFile(resolve(root, 'preview-site/data/prayer-library.json'), 'utf8'));
assert.equal(Object.hasOwn(publicPrayer, 'research_references'), false);
assert.equal(publicPrayer.status, 'public_placeholder');
assert.deepEqual(publicPrayer.prayers, []);
const publicRitualResearch = JSON.parse(await readFile(resolve(root, 'preview-site/data/ritual-research.json'), 'utf8'));
assert.equal(publicRitualResearch.status, 'public_placeholder');
assert.equal(publicRitualResearch.sample_case, null);
const publicNom = JSON.parse(await readFile(resolve(root, 'preview-site/data/nom-dictionary.json'), 'utf8'));
assert.doesNotMatch(publicNom.notice || '', /quyền tái phân phối|Nom Foundation|https?:\/\//iu);
const publicTool = await readFile(resolve(root, 'tools/minh-triet-all-in-one-offline.html'), 'utf8');
assert.match(publicTool, /MIT License/u);
assert.doesNotMatch(publicTool, /qingshano\/yijing-data|85479622197efde01d98199ded59a91871e12660|github\.com\/qingshano/u);
const publicNotice = await readFile(resolve(root, 'data/zhouyi/NOTICE.md'), 'utf8');
assert.match(publicNotice, /MIT License/u);
assert.match(publicNotice, /Copyright \(c\) 2026 guan/u);
assert.doesNotMatch(publicNotice, /github\.com\/qingshano|85479622197efde01d98199ded59a91871e12660/u);

assert.ok(!files.some(path => /source-register\.json|so-register-extended\.json|ritual-evidence-register\.json|data\/schemas\/|snapshot-manifest\.json/i.test(path)),
  'Internal source registries, schemas, or snapshot manifests must not be published.');

const previewThoMai = await readFile(resolve(root, 'preview-site/tho-mai-gia-le.html'), 'utf8');
assert.match(previewThoMai, /Bản đọc công khai sẽ được bổ sung/u);
assert.doesNotMatch(previewThoMai, /Tài liệu tham khảo|Nguồn tham khảo|DOI|ISBN|source_id|source_url|shelfmark/iu);
const previewApp = await readFile(resolve(root, 'preview-site/index.html'), 'utf8');
assert.doesNotMatch(previewApp, /Tài liệu tham khảo|Nguồn tham khảo|xem nguồn|nguồn tham khảo|e\.attestation|source-register\.json/iu);
const familyGuide = await readFile(resolve(root, 'minh-triet-phuong-dong/cam-nang-gia-dinh.html'), 'utf8');
assert.doesNotMatch(familyGuide, /Tài liệu tham khảo|Nguồn tham khảo|Thư viện Quốc gia Việt Nam|source_url|DOI|ISBN/iu);

assert.ok(!files.some(path => /source-register\\.json|so-register-extended\\.json|ritual-evidence-register\\.json/i.test(path)),
  'No public source-register or research-register endpoint is permitted.');

const jsonFiles = files.filter(path => extname(path).toLowerCase() === '.json' || path.endsWith('.webmanifest'));
const forbiddenJsonKeys = /^(?:source|sources|source_id|source_ids|source_url|source_name|source_refs|reference_sources|references|bibliography|citation|citations|provenance|rights_status|rights|license|witness_id|witnesses|shelfmark|locator|attestation|evidence|manuscript_register|source_register|source_policy|doi|isbn)$/iu;
const hasPayload = value => Array.isArray(value) ? value.length > 0
  : value && typeof value === 'object' ? Object.keys(value).length > 0
  : typeof value === 'string' ? value.trim().length > 0
  : Boolean(value);
const findForbiddenJsonKey = (value, path) => {
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      const found = findForbiddenJsonKey(value[i], path + '[' + i + ']');
      if (found) return found;
    }
    return null;
  }
  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      if (forbiddenJsonKeys.test(key) && hasPayload(child)) return path + '.' + key;
      const found = findForbiddenJsonKey(child, path + '.' + key);
      if (found) return found;
    }
  }
  return null;
};
for (const file of jsonFiles) {
  const data = JSON.parse(await readFile(resolve(root, file), 'utf8'));
  const leak = findForbiddenJsonKey(data, file);
  assert.equal(leak, null, 'Public JSON contains internal source/reference metadata: ' + leak);
  const serialized = JSON.stringify(data);
  assert.doesNotMatch(serialized, /https?:\/\/|\bDOI\s*[:：]?\s*10\.|\bISBN\b|Tài liệu tham khảo|Nguồn tham khảo|References|Bibliography|trích dẫn|tham khảo tại|SRC-[A-Z0-9-]+|WIT-[A-Z0-9-]+|AC\.\d+|VHt\.\d+|Paris\.SA\.PD\.\d+|0988559920/iu,
    'Public JSON contains a source link, citation, or archive identifier: ' + file);
}

console.log('PASS: original app and standalone Hán-Nôm preview are packaged with their required runtime assets.');
console.log('PASS: Phật Số Học 001–003, Xưởng Sớ, Kinh Dịch, pricing and seven approved research pages are present.');
console.log('PASS: research-private, internal source registers, raw seed folders and progress artifacts are excluded.');
console.log('PASS: homepage navigation, sitemap, PWA cache, JSON integrity and approved-page privacy checks.');
