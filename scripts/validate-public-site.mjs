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
  'preview-site/fonts/HanaMinA-ProjectSubset.woff2',
  'preview-site/fonts/HanaMinB-ProjectSubset.woff2',
  'src/calendar/sexagenary-day-hour.js',
  'src/human-understanding/adaptive-interview.js',
  'src/human-understanding/preliminary-report.js',
  'src/phat-so-hoc/birth-reading.js',
  'data/catalog/knowledge-domains.json',
  'data/catalog/phat-so-hoc-profile-modules-v2.json',
  'data/catalog/so-register-extended.json',
  'data/catalog/ritual-evidence-register.json',
  'data/catalog/ritual-collections.json',
  'data/catalog/source-register.json',
  'data/questionnaires/intake-v1.json',
  'preview-site/data/source-register.json',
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
  'bien-khao/phat-so-hoc-phuong-phap-nghien-cuu.html',
  'hieu-dao-tang-le/index.html',
  'tools/minh-triet-all-in-one-offline.html',
  'data/zhouyi/NOTICE.md'
];
for (const path of requireFiles) assert.ok(has(path), 'Missing required public artifact: ' + path);

assert.ok(!files.some(path => path.split('/').includes('research-private')),
  'Private research directory must never be copied into dist-public.');
assert.ok(!files.some(path => /(^|\/)(?:node_modules|\.git|seed)(\/|$)/.test(path)),
  'Internal development or raw seed directory found in public output.');
assert.ok(!files.some(path => /(^|\/)(?:tien-do\.html|progress|status-reports?)(\/|$)/i.test(path)),
  'Internal progress/status artifact found in public output.');

for (const path of [
  'data/catalog/source-register.json',
  'preview-site/data/source-register.json'
]) {
  const data = JSON.parse(await readFile(resolve(root, path), 'utf8'));
  assert.deepEqual(data.sources, [],
    'Public source-register endpoint must be an empty compatibility stub; internal source data must not be exposed.');
}

const app = await readFile(resolve(root, 'minh-triet-phuong-dong/index.html'), 'utf8');
const appSw = await readFile(resolve(root, 'minh-triet-phuong-dong/sw.js'), 'utf8');
const classicHome = await readFile(resolve(root, 'index.html'), 'utf8');
assert.match(classicHome, /class="wrap"/u);
assert.match(classicHome, /BA KHÔNG GIAN TÌM HIỂU/u);
for (const author of ['Viễn Phương', 'Hàn Viễn', 'Lâm Mộc Lan']) assert.ok(classicHome.includes(author), 'Missing author metadata: ' + author);
assert.doesNotMatch(classicHome, /role="tablist"|class="app-nav"|class="tab"/u,
  'Rejected tab-based homepage interface must not be shipped.');
assert.notEqual(app, await readFile(resolve(root, 'index.html'), 'utf8'),
  'The original app must not be replaced by the public landing page.');
assert.match(app, /27 lĩnh vực tri thức/u);
assert.match(app, /Phật Số Học/u);
assert.match(app, /Khoa nghi|Sớ sách/u);
assert.match(app, /\.{2}\/preview-site\//u,
  'Original app must retain its link to the standalone Hán-Nôm library.');
assert.doesNotMatch(appSw, /tien-do\.html|research-private/u,
  'Original app service worker must not precache private research or internal progress pages.');

const preview = await readFile(resolve(root, 'preview-site/index.html'), 'utf8');
const previewManifest = JSON.parse(await readFile(resolve(root, 'preview-site/manifest.json'), 'utf8'));
assert.match(preview, /Điều hướng chính/u);
assert.equal(previewManifest.start_url, './');
assert.equal(previewManifest.scope, './');

const home = await readFile(resolve(root, 'index.html'), 'utf8');
for (const path of [
  '/minh-triet-phuong-dong/', '/preview-site/',
  '/ban-doc-mau/phat-so-hoc-001.html',
  '/ban-doc-mau/phat-so-hoc-002.html',
  '/ban-doc-mau/phat-so-hoc-003.html',
  '/bien-khao/kinh-dich-ung-dung-dan-nhap.html',
  '/bien-khao/phat-so-hoc-phuong-phap-nghien-cuu.html',
  '/bien-khao/tu-vi-dau-so-dan-nhap.html',
  '/bien-khao/bat-tu-tu-tru-dan-nhap.html',
  '/bien-khao/phat-so-hoc-dan-nhap.html',
  '/bien-khao/phong-thuy-dan-nhap.html',
  '/bien-khao/than-so-hoc-pythagoras-dan-nhap.html',
  '/bien-khao/sinh-trac-van-tay-dan-nhap.html',
  '/xuong-so/', '/bang-gia.html', '/tools/minh-triet-all-in-one-offline.html'
]) assert.ok(home.includes(path), 'Homepage navigation missing ' + path);

for (const id of ['001', '002', '003']) {
  const path = 'ban-doc-mau/phat-so-hoc-' + id + '.html';
  const page = await readFile(resolve(root, path), 'utf8');
  assert.match(page, /Dữ liệu hoàn toàn giả lập/u);
  assert.match(page, /199\.000đ/u);
  assert.match(page, /canonical/u);
}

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
  '/xuong-so/', '/bang-gia.html',
  '/bien-khao/kinh-dich-ung-dung-dan-nhap.html',
  '/tools/minh-triet-all-in-one-offline.html'
]) {
  assert.ok(sitemap.includes(path), 'Missing route from sitemap: ' + path);
  assert.ok(rootSw.includes(path), 'Missing route from service-worker cache: ' + path);
}

const publicHtml = files.filter(path =>
  path === 'index.html' ||
  path.startsWith('ban-doc-mau/') ||
  path === 'bang-gia.html' ||
  path.startsWith('dat-dich-vu/') ||
  path.startsWith('xuong-so/') ||
  path.startsWith('hieu-dao-tang-le/') ||
  path.startsWith('bien-khao/') ||
  path.startsWith('tools/')
);
const linkCheckPaths = [...publicHtml,
  'minh-triet-phuong-dong/index.html',
  'minh-triet-phuong-dong/khoa-nghi-so-sach.html',
  'preview-site/index.html'
];
const allowedPublicHosts = new Set([
  'beacons.ai', 'www.beacons.ai', 'youtube.com', 'www.youtube.com',
  'm.youtube.com', 'youtu.be', 'tiktok.com', 'www.tiktok.com',
  'facebook.com', 'www.facebook.com', 'm.facebook.com',
  'minh-triet-phuong-dong-public.onrender.com'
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
  /danh mục nguồn/iu, /nguồn tư liệu và quyền sử dụng/iu
];
const allowedExternal = [
  /^https:\/\/minh-triet-phuong-dong-public\.onrender\.com(?:[/?#]|$)/i,
  /^https:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9$/i,
  /^https:\/\/schema\.org(?:\/|$)/i
];
for (const file of publicHtml) {
  const content = await readFile(resolve(root, file), 'utf8');
  for (const term of forbiddenTerms) {
    assert.doesNotMatch(content, term, 'Internal draft metadata found in ' + file);
  }
  assert.doesNotMatch(content, /09885599920|0988559920|zalo\.me/iu, 'Unverified Zalo destination or phone number found in ' + file);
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
const soIndex = JSON.parse(await readFile(resolve(root, 'data/catalog/so-register-extended.json'), 'utf8'));
assert.ok(soIndex.records.length >= 1);
assert.ok(soIndex.records.every(record => !Object.hasOwn(record, 'source_refs') && !Object.hasOwn(record, 'source_note') && !Object.hasOwn(record, 'editorial_status')));
const ritualIndex = JSON.parse(await readFile(resolve(root, 'data/catalog/ritual-evidence-register.json'), 'utf8'));
assert.ok(ritualIndex.ritual_entries.length >= 1);
assert.equal(ritualIndex.work_witnesses.length, 0);
assert.ok(ritualIndex.ritual_entries.every(entry => !Object.hasOwn(entry, 'source_refs') && !Object.hasOwn(entry, 'rights_status')));
const ritualCollections = JSON.parse(await readFile(resolve(root, 'data/catalog/ritual-collections.json'), 'utf8'));
assert.ok(ritualCollections.collections.length >= 1);
assert.ok(ritualCollections.collections.every(entry => !Object.hasOwn(entry, 'evidence') && !Object.hasOwn(entry, 'source_status')));
const publicKhoaPage = await readFile(resolve(root, 'minh-triet-phuong-dong/khoa-nghi-so-sach.html'), 'utf8');
assert.doesNotMatch(publicKhoaPage, /rightsLabels|Mở nguồn gốc|Quyền văn bản:|Nguồn đối chiếu:/u);
assert.ok(['../data/catalog/so-register-extended.json', '../data/catalog/ritual-evidence-register.json', '../data/catalog/ritual-collections.json'].every(path => publicAppSw.includes(path)));
const publicRitual = JSON.parse(await readFile(resolve(root, 'preview-site/data/ritual-monograph-thuy-luc.json'), 'utf8'));
assert.equal(Object.hasOwn(publicRitual, 'evidence'), false);
assert.equal(Object.hasOwn(publicRitual, 'manuscript_register'), false);
assert.equal(Object.hasOwn(publicRitual, 'rights_status'), false);
assert.doesNotMatch(JSON.stringify(publicRitual), /SRC-|WIT-|AC\.\d+|VHt\.\d+|https?:\/\//u);
const rootServiceWorker = await readFile(resolve(root, 'sw.js'), 'utf8');
assert.match(rootServiceWorker, /key\.startsWith\('minh-triet-approved-public-'/u);

const rootHomePwa = await readFile(resolve(root, 'index.html'), 'utf8');
assert.equal((rootHomePwa.match(/id="pwa-install-wrapper"/gu) || []).length, 1,
  'The public home must render exactly one PWA install control.');
assert.match(rootHomePwa, /beforeinstallprompt/u);
assert.match(rootHomePwa, /appinstalled/u);
assert.match(rootHomePwa, /pwa-ios-help/u);
assert.match(rootHomePwa, /rel="apple-touch-icon"[^>]+icon-192\.png/u);
assert.equal((rootHomePwa.match(/serviceWorker\.register\("\/sw\.js"\)/gu) || []).length, 1,
  'The public home must register the root service worker exactly once.');

const rootManifest = JSON.parse(await readFile(resolve(root, 'manifest.webmanifest'), 'utf8'));
assert.equal(rootManifest.start_url, '/minh-triet-phuong-dong/');
assert.equal(rootManifest.scope, '/');
assert.equal(rootManifest.display, 'standalone');
assert.ok(rootManifest.icons.some(icon => icon.sizes === '192x192' && icon.type === 'image/png'));
assert.ok(rootManifest.icons.some(icon => icon.sizes === '512x512' && icon.type === 'image/png'));
assert.ok(files.includes('preview-site/icons/icon-192.png'));
assert.ok(files.includes('preview-site/icons/icon-512.png'));
assert.ok(rootServiceWorker.includes('/preview-site/icons/icon-192.png'));
assert.ok(rootServiceWorker.includes('/preview-site/icons/icon-512.png'));
assert.match(rootServiceWorker, /minh-triet-approved-public-v4/u);

const appHomePwa = await readFile(resolve(root, 'minh-triet-phuong-dong/index.html'), 'utf8');
assert.match(appHomePwa, /rel="apple-touch-icon"[^>]+icon-192\.png/u);
const appManifest = JSON.parse(await readFile(resolve(root, 'minh-triet-phuong-dong/manifest.webmanifest'), 'utf8'));
assert.equal(appManifest.start_url, '/minh-triet-phuong-dong/');
assert.equal(appManifest.scope, '/');
assert.ok(appManifest.icons.some(icon => icon.sizes === '192x192' && icon.type === 'image/png'));
assert.ok(appManifest.icons.some(icon => icon.sizes === '512x512' && icon.type === 'image/png'));
const appServiceWorker = await readFile(resolve(root, 'minh-triet-phuong-dong/sw.js'), 'utf8');
assert.ok(appServiceWorker.includes('../preview-site/icons/icon-192.png'));
assert.ok(appServiceWorker.includes('../preview-site/icons/icon-512.png'));

const publicSourcePages = [
  await readFile(resolve(root, 'preview-site/index.html'), 'utf8'),
  await readFile(resolve(root, 'minh-triet-phuong-dong/index.html'), 'utf8'),
  await readFile(resolve(root, 'minh-triet-phuong-dong/khoa-nghi-so-sach.html'), 'utf8')
].join('\n');
assert.doesNotMatch(publicSourcePages, /phatgiao\.org\.vn|hannom\.vass\.gov\.vn|upload\.wikimedia\.org|Đối chiếu thư mục Viện Nghiên cứu Hán Nôm|Nguồn đối chiếu:|zalo\.me|09885599920|0988559920/iu,
  'Public UI must not expose external source citations or unverified contact destinations.');
const publicAppScript = await readFile(resolve(root, 'minh-triet-phuong-dong/app.js'), 'utf8');
assert.doesNotMatch(publicAppScript, /zalo\.me|09885599920|0988559920|Gửi qua Zalo|Đã mở Zalo|cuộc trò chuyện Zalo/iu,
  'Public app code must not generate an unverified Zalo destination.');

const publicTranslation = JSON.parse(await readFile(resolve(root, 'preview-site/data/translation-pipeline-sample.json'), 'utf8'));
assert.equal(Object.hasOwn(publicTranslation, 'provenance'), false);
assert.equal(Object.hasOwn(publicTranslation, 'witnesses'), false);
assert.equal(Object.hasOwn(publicTranslation, 'rights_status'), false);
const publicPrayer = JSON.parse(await readFile(resolve(root, 'preview-site/data/prayer-library.json'), 'utf8'));
assert.equal(Object.hasOwn(publicPrayer, 'research_references'), false);
assert.ok(publicPrayer.prayers.every(prayer => !Object.hasOwn(prayer, 'source_status') && !Object.hasOwn(prayer, 'review_status')));
const publicRitualResearch = JSON.parse(await readFile(resolve(root, 'preview-site/data/ritual-research.json'), 'utf8'));
assert.equal(Object.hasOwn(publicRitualResearch.sample_case || {}, 'rights_status'), false);
const publicNom = JSON.parse(await readFile(resolve(root, 'preview-site/data/nom-dictionary.json'), 'utf8'));
assert.doesNotMatch(publicNom.notice || '', /quyền tái phân phối|Nom Foundation|https?:\/\//iu);
const publicTool = await readFile(resolve(root, 'tools/minh-triet-all-in-one-offline.html'), 'utf8');
assert.match(publicTool, /MIT License/u);
assert.doesNotMatch(publicTool, /qingshano\/yijing-data|85479622197efde01d98199ded59a91871e12660|github\.com\/qingshano/u);
const publicNotice = await readFile(resolve(root, 'data/zhouyi/NOTICE.md'), 'utf8');
assert.match(publicNotice, /MIT License/u);
assert.match(publicNotice, /Copyright \(c\) 2026 guan/u);
assert.doesNotMatch(publicNotice, /github\.com\/qingshano|85479622197efde01d98199ded59a91871e12660/u);

const jsonFiles = files.filter(path => extname(path).toLowerCase() === '.json' || path.endsWith('.webmanifest'));
for (const file of jsonFiles) JSON.parse(await readFile(resolve(root, file), 'utf8'));

console.log('PASS: original app and standalone Hán-Nôm preview are packaged with their required runtime assets.');
console.log('PASS: Phật Số Học 001–003, Xưởng Sớ, Kinh Dịch, pricing and seven approved research pages are present.');
console.log('PASS: research-private, internal source registers, raw seed folders and progress artifacts are excluded.');
console.log('PASS: homepage navigation, sitemap, PWA cache, JSON integrity and approved-page privacy checks.');
