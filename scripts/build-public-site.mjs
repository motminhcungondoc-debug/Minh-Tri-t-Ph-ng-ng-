import { cp, mkdir, rm, writeFile, readFile, access } from 'node:fs/promises';
import { dirname, resolve, relative, sep } from 'node:path';

const root = process.cwd();
const out = resolve(root, 'dist-public');
const origin = 'https://minh-triet-phuong-dong-public.onrender.com';

const copyFile = async (source, target) => {
  const sourcePath = resolve(root, source);
  const targetPath = resolve(out, target);
  await mkdir(dirname(targetPath), { recursive: true });
  await cp(sourcePath, targetPath, { force: true });
};

const isPrivateOrInternal = path => {
  const rel = relative(root, path).split(sep).join('/');
  const parts = rel.split('/');
  return parts.includes('research-private') ||
    parts.includes('node_modules') ||
    parts.includes('.git') ||
    parts.includes('dist-public') ||
    parts.includes('seed') ||
    parts.includes('source-register.json') ||
    ['tien-do.html', 'so-sach-thu-vien.html'].includes(parts.at(-1));
};

const copyTree = async (source, target) => {
  const sourcePath = resolve(root, source);
  const targetPath = resolve(out, target);
  await mkdir(dirname(targetPath), { recursive: true });
  await cp(sourcePath, targetPath, {
    recursive: true,
    force: true,
    filter: path => !isPrivateOrInternal(path)
  });
};

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

// Public entry page and approved product pages.
const pages = [
  ['public-site/approved-home.html', 'index.html'],
  ['public-site/phong-thuy/index.html', 'phong-thuy/index.html'],
  ['public-site/approved-samples/phat-so-hoc-001.html', 'ban-doc-mau/phat-so-hoc-001.html'],
  ['public-site/approved-samples/phat-so-hoc-002.html', 'ban-doc-mau/phat-so-hoc-002.html'],
  ['public-site/approved-samples/phat-so-hoc-003.html', 'ban-doc-mau/phat-so-hoc-003.html'],
  ['public-site/approved-pricing.html', 'bang-gia.html'],
  ['public-site/concierge/index.html', 'dat-dich-vu/index.html'],
  ['public-site/xuong-so/index.html', 'xuong-so/index.html'],
  ['tools/minh-triet-all-in-one-offline.html', 'tools/minh-triet-all-in-one-offline.html'],
  ['public-site/hieu-dao-tang-le/index.html', 'hieu-dao-tang-le/index.html'],
  ['public-site/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html', 'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html'],
  ['public-site/bien-khao/bat-tu-tu-tru-dan-nhap.html', 'bien-khao/bat-tu-tu-tru-dan-nhap.html'],
  ['public-site/bien-khao/tu-vi-dau-so-dan-nhap.html', 'bien-khao/tu-vi-dau-so-dan-nhap.html'],
  ['public-site/bien-khao/phat-so-hoc-dan-nhap.html', 'bien-khao/phat-so-hoc-dan-nhap.html'],
  ['public-site/bien-khao/kinh-dich-ung-dung-dan-nhap.html', 'bien-khao/kinh-dich-ung-dung-dan-nhap.html'],
  ['public-site/bien-khao/phong-thuy-dan-nhap.html', 'bien-khao/phong-thuy-dan-nhap.html'],
  ['public-site/bien-khao/than-so-hoc-pythagoras-dan-nhap.html', 'bien-khao/than-so-hoc-pythagoras-dan-nhap.html'],
  ['public-site/bien-khao/sinh-trac-van-tay-dan-nhap.html', 'bien-khao/sinh-trac-van-tay-dan-nhap.html']
];


for (const [source, target] of pages) await copyFile(source, target);

// Upgrade the existing learning-path page as the tenth space; do not create a duplicate course corpus.
await copyFile('public-site/research/lo-trinh-hoc-tap.html', 'hoc-vien/index.html');
const academyPath = resolve(out, 'hoc-vien/index.html');
let academyHtml = await readFile(academyPath, 'utf8');
academyHtml = academyHtml
  .replace(/<title>[^<]*<\/title>/u, '<title>Học viện Minh Triết Phương Đông 東方明哲 · Hệ thống học tập</title>')
  .replace('<h1>Lộ trình học từ sơ đến chuyên</h1>', '<h1>Học viện Minh Triết</h1>')
  .replace('Lộ trình học từ sơ đến chuyên', 'Học viện Minh Triết')
  .replace('Khóa học Minh Triết Phương Đông từ sơ học đến nghiên cứu chuyên sâu.', 'Học viện Minh Triết Phương Đông — lộ trình học tập từ nhập môn đến nghiên cứu chuyên sâu.');
academyHtml = academyHtml.replace('/research/', '/bien-khao/').replace('/bien-khao/han-nom-khoa-nghi.html', '/preview-site/');
const priceStart = academyHtml.indexOf('<div class="course-price">');
if (priceStart >= 0) {
  const tags = /<\/?div\b[^>]*>/gu;
  tags.lastIndex = priceStart;
  let depth = 0, match, priceEnd = -1;
  while ((match = tags.exec(academyHtml))) {
    if (match[0].startsWith('</')) depth -= 1;
    else depth += 1;
    if (depth === 0) { priceEnd = tags.lastIndex; break; }
  }
  if (priceEnd > priceStart) {
    const neutralStatus = '<div class="course-price"><div><small>TRẠNG THÁI CHƯƠNG TRÌNH</small><strong>Chưa công bố học phí</strong><p>Học phí, thời lượng, quyền lợi và lịch học chỉ được công bố sau khi Founder duyệt và chương trình được nghiệm thu.</p></div><div><span class="course-status">Đang hoàn thiện giáo trình</span><p class="course-note">Chưa mở đăng ký, chưa thu tiền và chưa kích hoạt thanh toán.</p></div></div>';
    academyHtml = academyHtml.slice(0, priceStart) + neutralStatus + academyHtml.slice(priceEnd);
  }
}
academyHtml = academyHtml.replace(/<a href="https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/[^"]*">PubMed systematic review<\/a>/u, 'Tư liệu kiểm chứng được lưu trong hồ sơ nghiên cứu nội bộ.');
academyHtml = academyHtml.replace(/<a href="https?:\/\/[^"]*"[^>]*>([\s\S]*?)<\/a>/gu, '$1');
if (/https?:\/\//u.test(academyHtml)) throw new Error('External URL remains in the public Academy artifact.');
await writeFile(academyPath, academyHtml, 'utf8');


// Export a clean customer-facing All-in-One page; retain the complete MIT notice without publishing repository internals.
const publicToolPath = resolve(out, 'tools/minh-triet-all-in-one-offline.html');
let publicTool = await readFile(publicToolPath, 'utf8');
publicTool = publicTool.replace(
  /Dữ liệu chữ Hán: qingshano\/yijing-data, commit [^,]+, giấy phép MIT\./u,
  'Dữ liệu chữ Hán theo nhận bản Chu Dịch; giấy phép MIT.'
);
await writeFile(publicToolPath, publicTool, 'utf8');


// Preserve both original applications and the shared public runtime.
await copyTree('minh-triet-phuong-dong', 'minh-triet-phuong-dong');
// Keep the legacy app route stable, but route public Sớ traffic to the Hán/Nôm-only workshop.
// The original legacy source file remains untouched in the repository; only the public artifact is gated.
await writeFile(resolve(out, 'minh-triet-phuong-dong/khoa-nghi-so-sach.html'),
  '<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Xưởng Sớ Hán Nôm | Minh Triết</title><p>Xưởng Sớ đã chuyển sang quy trình Hán/Nôm-only.</p><p><a href="/xuong-so/">Mở Xưởng Sớ Hán Nôm</a></p><script>location.replace("/xuong-so/")</script></html>\n', 'utf8');
await copyTree('preview-site', 'preview-site');

await copyTree('src', 'src');

 // Export public title-only indexes. Original source registers and rights ledgers remain untouched.
 const publicCatalogDir = resolve(out, 'data/catalog');
 await mkdir(publicCatalogDir, { recursive: true });
 const soRaw = JSON.parse(await readFile(resolve(root, 'data/catalog/so-register-extended.json'), 'utf8'));
 const soPublic = {
   schema_version: soRaw.schema_version,
   status: 'public_title_index_not_full_text',
   record_count: (soRaw.records || []).length,
   records: (soRaw.records || []).map(record => ({
     title: record.title || '',
     tradition_label: record.tradition_label || record.tradition || '',
     status_label: 'Tên mục tra cứu; chưa phải toàn văn đã thẩm định',
     public_note: 'Tên mục được giữ để tra cứu; cần đối chiếu bản văn và truyền thống trước khi sử dụng.'
   }))
 };
 await writeFile(resolve(publicCatalogDir, 'so-register-extended.json'), JSON.stringify(soPublic, null, 2) + '\n', 'utf8');

 const ritualEvidenceRaw = JSON.parse(await readFile(resolve(root, 'data/catalog/ritual-evidence-register.json'), 'utf8'));
 const ritualEvidencePublic = {
   schema_version: ritualEvidenceRaw.schema_version,
   status: 'public_title_index_not_source_register',
   ritual_entries: (ritualEvidenceRaw.ritual_entries || []).map(entry => ({
     title: entry.title || '',
     han_title: entry.han_title || '',
     kind: entry.kind || '',
     tradition: entry.tradition || ''
   })),
   work_witnesses: []
 };
 await writeFile(resolve(publicCatalogDir, 'ritual-evidence-register.json'), JSON.stringify(ritualEvidencePublic, null, 2) + '\n', 'utf8');

 const ritualCollectionsRaw = JSON.parse(await readFile(resolve(root, 'data/catalog/ritual-collections.json'), 'utf8'));
 const ritualCollectionsPublic = {
   schema_version: ritualCollectionsRaw.schema_version,
   status: 'public_title_index_not_source_register',
   collections: (ritualCollectionsRaw.collections || []).map(entry => ({
     title: entry.title || '',
     han_title: entry.han_title || '',
     aliases: Array.isArray(entry.aliases) ? entry.aliases : [],
     tradition: entry.tradition || ''
   }))
 };
 await writeFile(resolve(publicCatalogDir, 'ritual-collections.json'), JSON.stringify(ritualCollectionsPublic, null, 2) + '\n', 'utf8');


// Publish a clean app shell without the internal progress report.
const publicAppIndexPath = resolve(out, 'minh-triet-phuong-dong/index.html');
let publicAppIndex = await readFile(publicAppIndexPath, 'utf8');
const progressStart = publicAppIndex.indexOf('<section id="tien-do"');
if (progressStart >= 0) {
  const sectionTokens = /<\/?section\b[^>]*>/gu;
  sectionTokens.lastIndex = progressStart;
  let depth = 0;
  let match;
  let progressEnd = -1;
  while ((match = sectionTokens.exec(publicAppIndex))) {
    if (match[0].startsWith('</')) depth -= 1;
    else depth += 1;
    if (depth === 0) { progressEnd = sectionTokens.lastIndex; break; }
  }
  if (progressEnd > progressStart) publicAppIndex = publicAppIndex.slice(0, progressStart) + publicAppIndex.slice(progressEnd);
}
await writeFile(publicAppIndexPath, publicAppIndex, 'utf8');

// Remove third-party provenance from the public dictionary payload while preserving lookup data.
for (const dictionaryName of ['han-dictionary.json', 'nom-dictionary.json']) {
  const dictionaryPath = resolve(out, 'preview-site/data', dictionaryName);
  const dictionary = JSON.parse(await readFile(dictionaryPath, 'utf8'));
  delete dictionary.sources;
  delete dictionary.source_policy;
  if (dictionary.collection_id === 'HAN-NOM-LOOKUP') dictionary.notice = 'Bộ dữ liệu mẫu có giới hạn; không tự gán Pinyin Quan thoại cho chữ Nôm.';
  for (const entry of dictionary.entries || []) {
    delete entry.source_ids;
    delete entry.source_url;
    delete entry.attestation;
  }
  await writeFile(dictionaryPath, JSON.stringify(dictionary, null, 2) + '\n', 'utf8');
}

// Remove editorial/source ledgers from the public translation and prayer samples.
const translationPublicPath = resolve(out, 'preview-site/data/translation-pipeline-sample.json');
const translationPublic = JSON.parse(await readFile(translationPublicPath, 'utf8'));
for (const key of ['provenance', 'witnesses', 'rights_status', 'editorial_status', 'pipeline_checklist']) delete translationPublic[key];
if (translationPublic.source_text) delete translationPublic.source_text.source_ids;
await writeFile(translationPublicPath, JSON.stringify(translationPublic, null, 2) + '\n', 'utf8');

const prayerPublicPath = resolve(out, 'preview-site/data/prayer-library.json');
const prayerPublic = JSON.parse(await readFile(prayerPublicPath, 'utf8'));
for (const key of ['record_id', 'editorial_status', 'editorial_principles', 'next_editorial_tasks', 'research_status', 'research_references', 'editorial_method_updates']) delete prayerPublic[key];
for (const prayer of prayerPublic.prayers || []) {
  delete prayer.id;
  delete prayer.composition_status;
  delete prayer.source_status;
  delete prayer.review_status;
  prayer.public_note = 'Bản văn Việt ngữ biên soạn mới; điều chỉnh theo nếp nhà và nghi thức nơi hành lễ.';
}
await writeFile(prayerPublicPath, JSON.stringify(prayerPublic, null, 2) + '\n', 'utf8');

const ritualResearchPath = resolve(out, 'preview-site/data/ritual-research.json');
const ritualResearchPublic = JSON.parse(await readFile(ritualResearchPath, 'utf8'));
ritualResearchPublic.status = 'Public editorial framework';
if (ritualResearchPublic.sample_case) {
  for (const key of ['id', 'source_text', 'earliest_attestation', 'manuscripts', 'variants', 'evidence_level', 'rights_status', 'next_action']) delete ritualResearchPublic.sample_case[key];
}
await writeFile(ritualResearchPath, JSON.stringify(ritualResearchPublic, null, 2) + '\n', 'utf8');

// Publish only a reader-facing Thủy Lục summary, never the internal dossier, shelfmarks or rights ledger.
const ritualPublicPath = resolve(out, 'preview-site/data/ritual-monograph-thuy-luc.json');
const ritualRaw = JSON.parse(await readFile(ritualPublicPath, 'utf8'));
const redactPublicText = value => String(value ?? '')
  .replace(/\b(?:AC\.\d+|VHt\.\d+|Paris\.SA\.PD\.\d+|R\.\d+|SRC-[A-Z0-9-]+|WIT-[A-Z0-9-]+)\b/gu, 'một bản tư liệu')
  .replace(/https?:\/\/\S+/gu, '')
  .replace(/\s{2,}/gu, ' ')
  .trim();
const ritualPublic = {
  schema_version: ritualRaw.schema_version,
  title: ritualRaw.title,
  status: 'Bản tóm lược nghiên cứu đang tiếp tục đối chiếu',
  scope: redactPublicText(ritualRaw.scope),
  tradition: redactPublicText(ritualRaw.tradition),
  region: redactPublicText(ritualRaw.region),
  period: redactPublicText(ritualRaw.period),
  primary_questions: (ritualRaw.primary_questions || []).map(redactPublicText),
  provisional_findings: (ritualRaw.provisional_findings || []).map(redactPublicText)
};
await writeFile(ritualPublicPath, JSON.stringify(ritualPublic, null, 2) + '\n', 'utf8');


// Only the data files actually consumed by the original app are copied.
// Internal source registers and raw seed datasets remain outside the release.
for (const path of [
  'data/catalog/knowledge-domains.json',
  'data/catalog/phat-so-hoc-profile-modules-v2.json',
  'data/questionnaires/intake-v1.json',
  'data/zhouyi/received-text-mit.json',
  'data/zhouyi/NOTICE.md'
]) await copyFile(path, path);

// Keep the required MIT copyright and permission notice while omitting upstream repository/commit links from the public site.
const publicNoticePath = resolve(out, 'data/zhouyi/NOTICE.md');
let publicNotice = await readFile(publicNoticePath, 'utf8');
publicNotice = publicNotice
  .replace(/Imported 64 hexagrams and 384 line records from \*\*qingshano\/yijing-data\*\*, source commit [^.]+\./u,
    'Imported 64 hexagrams and 384 line records for the received Zhouyi text.')
  .replace(/Upstream repository: https:\/\/github\.com\/qingshano\/yijing-data\s*/u, '')
  .replace(/Upstream licence: MIT\./u, 'Licence: MIT.');
await writeFile(publicNoticePath, publicNotice, 'utf8');


// Publish the approved author metadata alongside the public editorial content.
await copyFile('config/author-metadata.json', 'metadata/author-metadata.json');

// The apps expect a source-register endpoint. Publish an explicit empty stub,
// not the internal source register or its rights/provenance ledger.
const publicSourceStub = JSON.stringify({
  schema_version: '1.0.0',
  sources: [],
  metadata_policy: 'Internal source registers and rights ledgers are not included in the public package.'
}, null, 2) + '\n';
for (const path of [
  'data/catalog/source-register.json',
  'preview-site/data/source-register.json'
]) {
  const target = resolve(out, path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, publicSourceStub, 'utf8');
}

// Filter the app precache only after every approved public data file and compatibility stub exists.
const appSwPath = resolve(out, 'minh-triet-phuong-dong/sw.js');
let appSw = await readFile(appSwPath, 'utf8');
const appFilesMatch = appSw.match(/const FILES=\[([\s\S]*?)\];/u);
if (appFilesMatch) {
  const declaredFiles = [...appFilesMatch[1].matchAll(/['"]([^'"]+)['"]/gu)].map(match => match[1]);
  const availableFiles = [];
  for (const file of declaredFiles) {
    try { await access(resolve(out, 'minh-triet-phuong-dong', file)); availableFiles.push(file); }
    catch { /* Missing or intentionally excluded assets must not break PWA installation. */ }
  }
  appSw = appSw.replace(appFilesMatch[0], 'const FILES=' + JSON.stringify(availableFiles) + ';');
}
await writeFile(appSwPath, appSw, 'utf8');

// Add a compact index for the seven approved public research pages.
const researchLinks = [
  ['Tử Vi Đẩu Số', 'tu-vi-dau-so-dan-nhap.html'],
  ['Bát Tự Tứ Trụ', 'bat-tu-tu-tru-dan-nhap.html'],
  ['Phật Số Học', 'phat-so-hoc-dan-nhap.html'],
  ['Kinh Dịch ứng dụng', 'kinh-dich-ung-dung-dan-nhap.html'],
  ['Phong thủy', 'phong-thuy-dan-nhap.html'],
  ['Thần số học Pythagoras', 'than-so-hoc-pythagoras-dan-nhap.html'],
  ['Sinh trắc vân tay', 'sinh-trac-van-tay-dan-nhap.html']
];
const researchIndex = '<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Biên khảo · Minh Triết Phương Đông</title><body><main><h1>Thư viện biên khảo</h1><ul>' +
  researchLinks.map(([label, path]) => '<li><a href="/bien-khao/' + path + '">' + label + '</a></li>').join('') +
  '</ul><p><a href="/">Về trang chủ</a></p></main></body></html>';
await writeFile(resolve(out, 'bien-khao/index.html'), researchIndex, 'utf8');

const urls = [
  '/', '/minh-triet-phuong-dong/', '/preview-site/', '/phong-thuy/', '/hoc-vien/',
  '/ban-doc-mau/phat-so-hoc-001.html',
  '/ban-doc-mau/phat-so-hoc-002.html',
  '/ban-doc-mau/phat-so-hoc-003.html',
  '/bang-gia.html', '/dat-dich-vu/', '/xuong-so/',
  '/hieu-dao-tang-le/index.html', '/tools/minh-triet-all-in-one-offline.html',
  '/bien-khao/',
  ...researchLinks.map(([, path]) => '/bien-khao/' + path),
  '/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html'
];
await writeFile(resolve(out, 'robots.txt'),
  'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n', 'utf8');
await writeFile(resolve(out, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  urls.map(path => '<url><loc>' + origin + path + '</loc></url>').join('') +
  '</urlset>\n', 'utf8');
await writeFile(resolve(out, 'manifest.webmanifest'), JSON.stringify({
  name: 'Minh Triết Phương Đông', short_name: 'Minh Triết',
  start_url: '/', display: 'standalone',
  background_color: '#f5f1e8', theme_color: '#203b30', lang: 'vi'
}, null, 2) + '\n', 'utf8');

const cache = urls.concat([
  '/robots.txt', '/sitemap.xml', '/manifest.webmanifest',
  '/data/catalog/knowledge-domains.json',
  '/data/catalog/phat-so-hoc-profile-modules-v2.json',
  '/data/questionnaires/intake-v1.json',
  '/data/catalog/source-register.json',
  '/metadata/author-metadata.json',
  '/data/zhouyi/received-text-mit.json',
  '/data/zhouyi/NOTICE.md',
  '/tools/minh-triet-all-in-one-offline.html'
]);
const sw = [
  "const CACHE = 'minh-triet-approved-public-v3';",
  'const CORE = ' + JSON.stringify(cache) + ';',
  "self.addEventListener('install', event => event.waitUntil((async () => {",
  '  const cache = await caches.open(CACHE);',
  '  await cache.addAll(CORE);',
  '  await self.skipWaiting();',
  '})()));',
  "self.addEventListener('activate', event => event.waitUntil((async () => {",
  '  const keys = await caches.keys();',
  "  await Promise.all(keys.filter(key => key.startsWith('minh-triet-approved-public-') && key !== CACHE).map(key => caches.delete(key)));",
  '  await self.clients.claim();',
  '})()));',
  "self.addEventListener('fetch', event => {",
  '  const request = event.request;',
  "  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;",
  '  event.respondWith((async () => {',
  '    const cache = await caches.open(CACHE);',
  '    const cached = await cache.match(request, { ignoreSearch: true });',
  '    if (cached) return cached;',
  '    try { return await fetch(request); }',
  "    catch { return (await cache.match('/')) || new Response('Không thể tải nội dung lúc này.', { status: 503 }); }",
  '  })());',
  '});',
  ''
].join('\n');
await writeFile(resolve(out, 'sw.js'), sw, 'utf8');

console.log('PASS: original app, Hán-Nôm preview, approved samples, Xưởng Sớ, Kinh Dịch, pricing and research pages packaged; research-private and internal source registers excluded.');
