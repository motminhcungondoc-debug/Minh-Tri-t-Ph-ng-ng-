import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const out = resolve(root, 'dist-public');
const copy = async (source, target) => {
  await mkdir(resolve(target, '..'), { recursive: true });
  await cp(resolve(root, source), resolve(out, target), { recursive: true, force: true });
};

const makeIndexable = html => {
  const tag = '<meta name="robots" content="index,follow">';
  if (/<meta name="robots" content="[^"]+">/i.test(html)) {
    return html.replace(/<meta name="robots" content="[^"]+">/i, tag);
  }
  return html.replace(/<meta charset="[^"]+">/i, match => match + '\n  ' + tag);
};

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

// Only explicitly approved public assets are copied. Internal API, admin, backups,
// docs, Git metadata, secrets and development-only files are never published.
await copy('public-site/index.html', 'index.html');
await copy('public-site/heritage.css', 'heritage.css');
await copy('public-site/release.json', 'release.json');
await copy('public-site/shared', 'shared');
await copy('public-site/manifest.webmanifest', 'manifest.webmanifest');
await copy('public-site/sw.js', 'sw.js');
await copy('public-site/offline.html', 'offline.html');
await copy('public-site/bien-khao', 'bien-khao');
await copy('public-site/sitemap.xml', 'sitemap.xml');
await copy('public-site/icon-192.svg', 'icon-192.svg');
await copy('public-site/icon-512.svg', 'icon-512.svg');
await copy('public-site/design-review', 'design-review');
await copy('public-site/research', 'research');
await copy('public-site/livestream', 'livestream');
for (const file of ['index.html','styles.css','heritage-app.css','design-system.css','app.js','manifest.webmanifest','sw.js','icon.svg','tro-ly.html','tien-do.html','bang-gia.html','khoa-nghi-so-sach.html','cam-nang-gia-dinh.html']) {
  await copy('minh-triet-phuong-dong/' + file, 'minh-triet-phuong-dong/' + file);
}
await copy('minh-triet-phuong-dong/images', 'minh-triet-phuong-dong/images');
await copy('preview-site', 'preview-site');
await copy('data/catalog', 'data/catalog');
const profileModules = JSON.parse(await readFile(resolve(root, 'data/catalog/phat-so-hoc-profile-modules-v2.json'), 'utf8'));
const profileModuleCount = (profileModules.groups || []).reduce((sum, group) => sum + (group.modules || []).length, 0);
if (profileModuleCount < 60) throw new Error('Phat So Hoc profile library must contain at least 60 independently described modules.');
await copy('data/questionnaires', 'data/questionnaires');
await copy('src/calendar', 'src/calendar');
await copy('src/human-understanding', 'src/human-understanding');
await copy('src/phat-so-hoc', 'src/phat-so-hoc');

// Compact, reader-first presentation for the public ritual catalogue.
const ritualPagePath = resolve(out, 'minh-triet-phuong-dong/khoa-nghi-so-sach.html');
let ritualPage = await readFile(ritualPagePath, 'utf8');
if (!ritualPage.includes('/shared/ritual-library.css')) ritualPage = ritualPage.replace('</head>', '  <link rel="stylesheet" href="/shared/ritual-library.css">\\n</head>');
if (!ritualPage.includes('/shared/ritual-library.js')) ritualPage = ritualPage.replace('</body>', '  <script defer src="/shared/ritual-library.js"></script>\\n</body>');
await writeFile(ritualPagePath, ritualPage, 'utf8');

const appIndexPath = resolve(out, 'minh-triet-phuong-dong/index.html');
let appIndex = await readFile(appIndexPath, 'utf8');
appIndex = makeIndexable(appIndex);
const contactPattern = /<div class="contact-card">[\s\S]*?<\/section>/i;
if (!contactPattern.test(appIndex)) throw new Error('Public safety check: contact block was not found; refusing to publish without a verified contact block.');
if (!appIndex.includes('0988 559 9920') || !appIndex.includes('https://zalo.me/09885599920')) {
  throw new Error('Public safety check: verified Zalo contact details are missing; refusing to publish an unverified contact link.');
}
// The project owner previously approved this exact public Zalo number and link. Preserve the source block.
await writeFile(appIndexPath, appIndex, 'utf8');

const researchIndexPath = resolve(out, 'preview-site/index.html');
let researchIndex = await readFile(researchIndexPath, 'utf8');
researchIndex = makeIndexable(researchIndex);
await writeFile(researchIndexPath, researchIndex, 'utf8');

const landingPath = resolve(out, 'index.html');
let landing = await readFile(landingPath, 'utf8');
landing = makeIndexable(landing);
await writeFile(landingPath, landing, 'utf8');

// Shared tools are injected into each public surface without changing source content.
for (const relative of ['index.html','minh-triet-phuong-dong/index.html','preview-site/index.html']) {
  const page = resolve(out, relative);
  let html = await readFile(page, 'utf8');
  if (!html.includes('/shared/toolbar.css')) html = html.replace('</head>', '  <link rel="stylesheet" href="/shared/toolbar.css">\n</head>');
  if (!html.includes('/shared/toolbar.js')) html = html.replace('</body>', '  <script defer src="/shared/toolbar.js"></script>\n</body>');
  await writeFile(page, html, 'utf8');
}

await writeFile(resolve(out, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: https://minh-triet-phuong-dong-public.onrender.com/sitemap.xml\n', 'utf8');
console.log('PASS: allowlisted public site assembled at dist-public/.');
console.log('Included: public landing, main PWA, Hán-Nôm research PWA, livestream studio, public catalog data and required engines.');
console.log('Excluded: api/, admin/, backups/, docs/, .github/, repository metadata and secrets.');

const unifiedIntakePath = resolve(out, 'bien-khao/bo-cong-cu-luan-giai.html');
const unifiedIntake = await readFile(unifiedIntakePath, 'utf8');
const unifiedSchema = JSON.parse(await readFile(resolve(root, 'data/questionnaires/unified-reading-form-v1.json'), 'utf8'));
if (!unifiedIntake.includes('id="intake"') || !unifiedIntake.includes('id="outputPanel"')) {
  throw new Error('Public build validation: unified AI intake form or output panel is missing.');
}
for (const domain of ['tu_vi','bat_tu','phong_thuy','sinh_trac_hoc','than_so_hoc','phat_so_hoc','quan_am_100','kinh_dich_64']) {
  if (!unifiedSchema.domains.includes(domain) || !unifiedIntake.includes('value="' + domain + '"')) {
    throw new Error('Public build validation: missing intake domain ' + domain);
  }
}
if (!unifiedIntake.includes('browser_only_not_uploaded') || !unifiedIntake.includes('INTAKE_ONLY_ENGINE_NOT_CONNECTED')) {
  throw new Error('Public build validation: intake privacy and engine-status labels are required.');
}
console.log('PASS: unified AI intake form, eight domain choices, privacy boundary and questionnaire schema.');
