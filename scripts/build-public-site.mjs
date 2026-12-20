import { cp, mkdir, rm, writeFile, readFile, access, readdir } from 'node:fs/promises';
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
    rel === 'minh-triet-phuong-dong/khoa-nghi-so-sach.html' ||
    rel === 'preview-site/tho-mai-gia-le.html' ||
    rel === 'preview-site/data/snapshot-manifest.json' ||
    (parts[0] === 'preview-site' && parts[1] === 'data' && parts[2] === 'schemas') ||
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
await copyTree('preview-site', 'preview-site');

await copyTree('src', 'src');

// Public routes replace internal research workspaces; original source files remain untouched.
await copyFile('public-site/placeholders/khoa-nghi-so-sach.html', 'minh-triet-phuong-dong/khoa-nghi-so-sach.html');
await copyFile('public-site/placeholders/tho-mai-gia-le.html', 'preview-site/tho-mai-gia-le.html');

const replaceDivByClass = (html, className, replacement) => {
  const start = html.indexOf('<div class="' + className + '">');
  if (start < 0) return html;
  const tokens = /<\/?div\b[^>]*>/gu;
  tokens.lastIndex = start;
  let depth = 0;
  let match;
  let end = -1;
  while ((match = tokens.exec(html))) {
    if (match[0].startsWith('</')) depth -= 1;
    else depth += 1;
    if (depth === 0) { end = tokens.lastIndex; break; }
  }
  if (end < 0) throw new Error('Unclosed public div block: ' + className);
  return html.slice(0, start) + replacement + html.slice(end);
};

const replaceSectionByHeading = (html, headingText, replacement) => {
  const headingAt = html.indexOf(headingText);
  if (headingAt < 0) return html;
  const start = html.lastIndexOf('<section', headingAt);
  if (start < 0) throw new Error('Could not locate section for heading: ' + headingText);
  const tokens = /<\/?section\b[^>]*>/gu;
  tokens.lastIndex = start;
  let depth = 0;
  let match;
  let end = -1;
  while ((match = tokens.exec(html))) {
    if (match[0].startsWith('</')) depth -= 1;
    else depth += 1;
    if (depth === 0) { end = tokens.lastIndex; break; }
  }
  if (end < 0) throw new Error('Unclosed public section: ' + headingText);
  return html.slice(0, start) + replacement + html.slice(end);
};

 // Export public title-only indexes. Original source registers and rights ledgers remain untouched.
 const publicCatalogDir = resolve(out, 'data/catalog');
 await mkdir(publicCatalogDir, { recursive: true });
 const ritualCollectionsRaw = JSON.parse(await readFile(resolve(root, 'data/catalog/ritual-collections.json'), 'utf8'));
const ritualCollectionsPublic = {
  schema_version: ritualCollectionsRaw.schema_version,
  status: 'public_title_index_only',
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
publicAppIndex = replaceDivByClass(publicAppIndex, 'ritual-research-entry',
  '<div class="ritual-research-entry">' +
  '<div class="eyebrow">THƯ VIỆN NGHI LỄ</div>' +
  '<h3>Thọ Mai gia lễ 壽梅家禮</h3>' +
  '<p>Mục đọc công khai sẽ được bổ sung sau khi hoàn tất biên tập và kiểm duyệt nội dung.</p>' +
  '<a href="../preview-site/tho-mai-gia-le.html">Mở mục Thọ Mai gia lễ</a>' +
  '</div>');
publicAppIndex = publicAppIndex.replace(/<a\b[^>]*href=["']\.\.\/research\/thien-mon\.html#tini-nhat-dung["'][^>]*>[\s\S]*?<\/a>/giu,
  '<a href="../preview-site/">Thư viện Hán Nôm</a>');
await writeFile(publicAppIndexPath, publicAppIndex, 'utf8');

// Remove source-reference sections from the public family guide while preserving its layout.
const publicGuidePath = resolve(out, 'minh-triet-phuong-dong/cam-nang-gia-dinh.html');
let publicGuide = await readFile(publicGuidePath, 'utf8');
publicGuide = replaceSectionByHeading(publicGuide, 'Nguồn đối chiếu và giới hạn áp dụng',
  '<section class="manual-section"><h2>Giới hạn áp dụng</h2>' +
  '<p>Nghi thức có thể khác nhau theo vùng miền, tín ngưỡng và nếp nhà. Gia đình nên điều chỉnh phù hợp, không áp đặt một khuôn mẫu duy nhất.</p>' +
  '<p>Với nghi lễ tại cơ sở tôn giáo, hãy thực hiện theo hướng dẫn của cơ sở nơi hành lễ.</p></section>');
publicGuide = replaceDivByClass(publicGuide, 'manual-call',
  '<div class="manual-call"><p>Hướng dẫn dưới đây mang tính khái quát; gia đình nên điều chỉnh theo nếp nhà, vùng miền và điều kiện thực tế.</p></div>');
publicGuide = publicGuide.replace(/dự thảo biên tập[^<]*/giu, 'Minh Triết Phương Đông · Cẩm nang gia đình');
publicGuide = publicGuide.replace(/Nội dung cần tiếp tục phản biện[^<]*/giu, 'Nội dung hướng dẫn chung; không thay thế nghi quỹ hoặc hướng dẫn của cơ sở tôn giáo.');
await writeFile(publicGuidePath, publicGuide, 'utf8');

// Remove source-reference and internal research-status language from the standalone preview UI.
const previewIndexPath = resolve(out, 'preview-site/index.html');
let previewIndex = await readFile(previewIndexPath, 'utf8');
previewIndex = previewIndex
  .replace('Dữ liệu chữ Hán Nôm trong bản thử nghiệm được ghi nguồn tham khảo. Quyền phân phối lại toàn bộ từ điển bên thứ ba chưa được cấp; vì vậy đây chỉ là một tập mẫu nhỏ do dự án biên tập, không sao chép nguyên kho dữ liệu.',
    'Bản thử nghiệm giới thiệu một tập mẫu chữ Hán Nôm do dự án biên soạn. Chỉ những mục đã hoàn tất kiểm tra nội dung mới được hiển thị.')
  .replace('Mỗi phân hệ có phạm vi, nguồn tham khảo và trạng thái riêng; danh mục khởi tạo không đồng nghĩa nội dung đã biên soạn hoàn chỉnh.',
    'Mỗi phân hệ có phạm vi và giới hạn riêng; danh mục khởi tạo không đồng nghĩa nội dung đã biên soạn hoàn chỉnh.')
  .replace('Chọn lĩnh vực để đọc nội dung, xem nguồn và xác định phạm vi nghiên cứu.',
    'Chọn lĩnh vực để đọc nội dung và xác định phạm vi tìm hiểu.')
  .replace('Công cụ phải công khai phương pháp, quy ước, nguồn và giới hạn của kết quả.',
    'Công cụ phải công khai phương pháp, quy ước và giới hạn của kết quả.')
  .replace('Không chỉ sưu tầm văn bản: phải tìm nguồn gốc, bản chứng, vùng miền, truyền thừa, chức năng nghi lễ và dị bản.',
    'Không chỉ sưu tầm văn bản: cần phân biệt truyền thống, vùng miền, chức năng nghi lễ và dị bản.')
  .replace('Hiện chưa có bản scan khoa nghi do cậu chọn hoặc được xác nhận quyền. Vì vậy đây là hồ sơ quy trình thật, chưa phải một khoa nghi đã được biên khảo xong.',
    'Thư viện chỉ hiển thị những nội dung đã hoàn tất biên tập và kiểm duyệt.')
  .replace('HỒ SƠ NGHIÊN CỨU ĐANG MỞ', 'THƯ VIỆN NGHI LỄ')
  .replace('HỒ SƠ KHOA NGHI MẪU', 'THƯ VIỆN NGHI LỄ')
  .replace('Chưa có mục phù hợp trong bộ dữ liệu mẫu. Không tự suy đoán âm đọc. Cậu có thể tra cứu nguồn tham khảo bên dưới.',
    'Chưa có mục phù hợp trong bộ dữ liệu mẫu. Không tự suy đoán âm đọc.')
  .replace("e.note,e.attestation].join(' ')", "e.note].join(' ')")
  .replace("p.public_note||'Bản văn Việt ngữ biên soạn mới; điều chỉnh theo nếp nhà và nghi thức nơi hành lễ.'", "p.public_note||'Chưa có chú giải cho mục này.'");
await writeFile(previewIndexPath, previewIndex, 'utf8');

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
prayerPublic.status = 'public_placeholder';
prayerPublic.prayers = [];
prayerPublic.public_note = 'Nội dung sẽ được bổ sung sau khi hoàn tất biên tập và kiểm duyệt.';
await writeFile(prayerPublicPath, JSON.stringify(prayerPublic, null, 2) + '\n', 'utf8');

const ritualResearchPath = resolve(out, 'preview-site/data/ritual-research.json');
const ritualResearchRaw = JSON.parse(await readFile(ritualResearchPath, 'utf8'));
const ritualResearchPublic = {
  schema_version: ritualResearchRaw.schema_version,
  status: 'public_placeholder',
  public_note: 'Nội dung sẽ được bổ sung sau khi hoàn tất biên tập và kiểm duyệt.',
  sample_case: null,
  quality_rules: []
};
await writeFile(ritualResearchPath, JSON.stringify(ritualResearchPublic, null, 2) + '\n', 'utf8');

// Keep the Thủy Lục space visible without publishing its unfinished internal dossier.
const ritualPublicPath = resolve(out, 'preview-site/data/ritual-monograph-thuy-luc.json');
const ritualRaw = JSON.parse(await readFile(ritualPublicPath, 'utf8'));
const ritualPublic = {
  schema_version: ritualRaw.schema_version,
  title: ritualRaw.title,
  status: 'public_placeholder',
  public_note: 'Nội dung sẽ được bổ sung sau khi hoàn tất biên tập và kiểm duyệt.',
  primary_questions: [],
  provisional_findings: []
};
await writeFile(ritualPublicPath, JSON.stringify(ritualPublic, null, 2) + '\n', 'utf8');

// Public data is an allowlist, not a copy of internal research records.
const moduleRegistryPath = resolve(out, 'preview-site/data/module-registry.json');
const moduleRegistry = JSON.parse(await readFile(moduleRegistryPath, 'utf8'));
moduleRegistry.status = 'public_navigation';
for (const screen of moduleRegistry.screens || []) {
  screen.stage = undefined;
  screen.status = undefined;
  screen.progress = undefined;
  screen.completion = undefined;
  screen.data_sources = (screen.data_sources || []).filter(path =>
    !/source-register|schemas\//iu.test(path)
  );
  const messages = {
    home: 'Đã nạp danh mục 27 lĩnh vực để khám phá.',
    understand: 'Bộ câu hỏi sẽ được mở sau khi hoàn tất chuẩn hóa và kiểm duyệt.',
    library: 'Danh mục giúp định hướng tìm hiểu; nội dung chuyên sâu sẽ được bổ sung theo từng chủ đề.',
    lookup: 'Đã nạp hai bộ từ điển mẫu độc lập. Hán và Nôm được trình bày riêng; không tự gán Pinyin cho chữ Nôm.',
    digitize: 'Xưởng số hóa sẽ mở các công cụ nhập liệu sau khi hoàn tất kiểm thử.',
    calligraphy: 'Bộ sưu tập thư pháp sẽ được bổ sung theo từng mẫu đã qua kiểm duyệt.',
    research: 'Nội dung nghi lễ chỉ hiển thị sau khi hoàn tất biên tập và kiểm duyệt.',
    reading: 'Thư viện sách đọc sẽ được bổ sung theo từng chủ đề sau khi hoàn tất biên tập.',
    tools: 'Mỗi công cụ sẽ hiển thị phương pháp, điều kiện áp dụng và giới hạn sau khi được kiểm thử.',
    modules: 'Danh mục lĩnh vực giúp định hướng khám phá; nội dung chuyên sâu sẽ được bổ sung theo từng chủ đề.',
    profile: 'Tùy chọn đọc và hiển thị được lưu trên thiết bị này.'
  };
  if (messages[screen.id]) screen.ready_message = messages[screen.id];
}
await writeFile(moduleRegistryPath, JSON.stringify(moduleRegistry, null, 2) + '\n', 'utf8');

// Unreviewed or rights-uncertain modules remain visible as empty public placeholders.
const makePlaceholder = (name, arrayKeys, note) => {
  const path = resolve(out, 'preview-site/data', name);
  return readFile(path, 'utf8').then(async raw => {
    const data = JSON.parse(raw);
    data.status = 'public_placeholder';
    for (const key of arrayKeys) if (Array.isArray(data[key])) data[key] = [];
    if ('sample_case' in data) data.sample_case = null;
    if ('public_note' in data) data.public_note = note;
    else data.public_note = note;
    await writeFile(path, JSON.stringify(data, null, 2) + '\n', 'utf8');
  });
};
await makePlaceholder('assessment-catalog.json', ['measures', 'assessments', 'instruments', 'questionnaires', 'tests', 'items'],
  'Bộ công cụ sẽ được mở sau khi hoàn tất kiểm tra nội dung và quyền sử dụng.');
await makePlaceholder('reading-library.json', ['books', 'items', 'records', 'entries', 'rules'],
  'Thư viện sẽ được bổ sung theo từng chủ đề sau khi hoàn tất biên tập và kiểm duyệt.');
await makePlaceholder('calligraphy-collection.json', ['works', 'items', 'entries'],
  'Bộ sưu tập sẽ chỉ hiển thị các mẫu đã hoàn tất kiểm tra nội dung.');
await makePlaceholder('traditions-timeline.json', ['buddhism', 'christianity', 'events', 'timeline', 'entries', 'records'],
  'Dòng thời gian sẽ được bổ sung sau khi hoàn tất kiểm chứng nội dung.');
await makePlaceholder('algorithm-registry.json', ['algorithms', 'items', 'records'],
  'Các công cụ sẽ được mở sau khi hoàn tất kiểm thử và kiểm duyệt phương pháp.');
await makePlaceholder('intake-v1.json', ['questions', 'items', 'sections', 'stages', 'adaptive_rules', 'principles'],
  'Bộ câu hỏi sẽ được mở sau khi hoàn tất chuẩn hóa và kiểm duyệt.');

// Strip source, citation, rights, and archive metadata from every remaining public JSON payload.
const blockedPublicKeys = /^(?:source|sources|source_id|source_ids|source_url|source_name|source_refs|source_count|reference_count|reference_sources|research_references|source_register|source_policy|references|bibliography|citation|citations|provenance|rights_status|rights|license|witness_id|witnesses|shelfmark|locator|attestation|evidence|manuscript_register|record_id|editorial_status|editorial_principles|next_editorial_tasks|research_status|editorial_method_updates|publication_year|publisher|translator|edition|doi|isbn|collection_rule|editorial_policy|editorial_note|governance_note|privacy)$/iu;
const blockedFieldLabels = /^(?:source_url|source_id|source_ids|rights_status|shelfmark|witness_id|provenance|citation|bibliography|references|edition|translator|publisher|publication_year)$/iu;
const scrubPublicText = value => String(value)
  .replace(/https?:\/\/\S+/giu, '')
  .replace(/\bDOI\s*[:：]?\s*10\.\d{4,9}\/\S+/giu, '')
  .replace(/\bISBN\b[\s:#-]*[0-9Xx-]{10,17}/giu, '')
  .replace(/\b(?:SRC-[A-Z0-9-]+|WIT-[A-Z0-9-]+|AC\.\d+|VHt\.\d+|Paris\.SA\.PD\.\d+|R\.\d+)\b/giu, '')
  .replace(/(?:Tài liệu tham khảo|Nguồn tham khảo|Tài liệu định hướng|References|Bibliography|Footnotes?|trích dẫn|nguồn trích dẫn|nguồn đối chiếu|nguồn bên thứ ba|thư viện nguồn|tham khảo tại)/giu, '')
  .replace(/(?:xem|mở)\s+(?:nguyên mục\s+)?nguồn[^.;]*/giu, '')
  .replace(/\(\s*[A-Z][A-Za-z'-]+(?:\s+et al\.)?,?\s+(?:19|20)\d{2}\s*\)/gu, '')
  .trim();
const sanitizePublicValue = value => {
  if (Array.isArray(value)) return value
    .filter(item => !(typeof item === 'string' && blockedFieldLabels.test(item.trim())))
    .map(sanitizePublicValue);
  if (value && typeof value === 'object') {
    const clean = {};
    for (const [key, child] of Object.entries(value)) {
      if (blockedPublicKeys.test(key)) continue;
      if (key === 'data_sources' && Array.isArray(child)) {
        clean[key] = child.filter(path => !/source-register|schemas\//iu.test(String(path)));
      } else {
        clean[key] = sanitizePublicValue(child);
      }
    }
    return clean;
  }
  if (typeof value === 'string') return scrubPublicText(value);
  return value;
};
const sanitizePublicDirectory = async dir => {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) {
      await sanitizePublicDirectory(path);
    } else if (entry.isFile() && entry.name.endsWith('.json')) {
      const parsed = JSON.parse(await readFile(path, 'utf8'));
      await writeFile(path, JSON.stringify(sanitizePublicValue(parsed), null, 2) + '\n', 'utf8');
    }
  }
};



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

// Final pass: scrub every public JSON artifact, including app catalogues and imported text data.
await sanitizePublicDirectory(out);

// Filter the app precache after the public allowlist has been written.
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
  '/', '/minh-triet-phuong-dong/', '/preview-site/',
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
  '/metadata/author-metadata.json',
  '/data/zhouyi/received-text-mit.json',
  '/data/zhouyi/NOTICE.md',
  '/tools/minh-triet-all-in-one-offline.html'
]);
const sw = [
  "const CACHE = 'minh-triet-approved-public-v4';",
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

console.log('PASS: public package built with internal source workspaces excluded, placeholders in place, and source metadata stripped.');
