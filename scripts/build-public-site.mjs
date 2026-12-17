import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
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

const ownHost = 'minh-triet-phuong-dong-public.onrender.com';
const isOwnUrl = value => {
  try { return new URL(value).hostname === ownHost; } catch { return false; }
};
const cleanPublicJson = value => {
  if (Array.isArray(value)) return value.map(cleanPublicJson);
  if (value && typeof value === 'object') {
    const output = {};
    for (const [key, item] of Object.entries(value)) {
      if (typeof item === 'string' && /^https?:\/\//i.test(item) && !isOwnUrl(item)) continue;
      output[key] = cleanPublicJson(item);
    }
    return output;
  }
  if (typeof value === 'string') {
    return value.replace(/https?:\/\/[^\s"'<>]+/gi, url => isOwnUrl(url) ? url : '[đường dẫn lưu trong hồ sơ biên tập nội bộ]');
  }
  return value;
};
const sanitizePublicTree = async directory => {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      await sanitizePublicTree(path);
    } else if (entry.isFile() && entry.name.endsWith('.json')) {
      try {
        const parsed = JSON.parse(await readFile(path, 'utf8'));
        await writeFile(path, JSON.stringify(cleanPublicJson(parsed), null, 2) + '\n', 'utf8');
      } catch (error) {
        if (error instanceof SyntaxError) throw new Error('Public JSON could not be sanitized: ' + path);
        throw error;
      }
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      const html = await readFile(path, 'utf8');
      const clean = html
        .replace(/<a\b(?=[^>]*href=["']https?:\/\/([^/"']+))[^>]*>([\s\S]*?)<\/a>/gi,
          (whole, host, label) => host === ownHost ? whole : label)
        .replace(/\s+(href|src)=["']https?:\/\/(?!minh-triet-phuong-dong-public\.onrender\.com)[^"']+["']/gi, '')
        .replace(/https?:\/\/(?!minh-triet-phuong-dong-public\.onrender\.com)[^\s"'<>]+/gi, '[đường dẫn lưu trong hồ sơ biên tập nội bộ]');
      if (clean !== html) await writeFile(path, clean, 'utf8');
    } else if (entry.isFile() && entry.name.endsWith('.css')) {
      const css = await readFile(path, 'utf8');
      const clean = css.replace(/url\((["']?)https?:\/\/[^)"']+\1\)/gi, 'none');
      if (clean !== css) await writeFile(path, clean, 'utf8');
    } else if (entry.isFile() && entry.name === 'LICENSE-Hanazono.txt') {
      // Keep the complete licence text/copyright notice, but replace outbound
      // reference URLs with their descriptive names in the public copy.
      const notice = await readFile(path, 'utf8');
      const clean = notice
        .replaceAll('https://www.debian.org/doc/packaging-manuals/copyright-format/1.0/', '[Debian copyright-format 1.0 standard]')
        .replaceAll('http://fonts.jp/hanazono/', '[Hanazono Font upstream project]')
        .replaceAll('http://scripts.sil.org/OFL', '[SIL Open Font License FAQ]');
      if (clean !== notice) await writeFile(path, clean, 'utf8');
    } else if (entry.isFile() && entry.name.endsWith('.js')) {
      const js = await readFile(path, 'utf8');
      const external = [...js.matchAll(/https?:\/\/[^\s"'<>]+/g)].map(match => match[0]).filter(url => !isOwnUrl(url));
      if (external.length) throw new Error('Public JavaScript contains third-party URLs: ' + path);
    }
  }
};
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

// Only explicitly approved public assets are copied. Internal API, admin, backups,
// docs, Git metadata, secrets and development-only files are never published.
await copy('public-site/index.html', 'index.html');
await copy('public-site/account', 'account');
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
await copy('preview-site', 'preview-site');
await copy('data/catalog', 'data/catalog');
await copy('data/questionnaires', 'data/questionnaires');
await copy('src/calendar', 'src/calendar');
await copy('src/human-understanding', 'src/human-understanding');
await copy('src/phat-so-hoc', 'src/phat-so-hoc');

// Research-source registers and source-library indexes are private editorial assets.
// Never publish source names, URLs, bibliographic registers, rights notes or witness lists.
for (const privatePath of [
  'data/catalog/source-register.json',
  'data/catalog/han-nom-source-register.json',
  'research/data/domain-research-sources.json',
  'research/data/han-nom-source-register.json',
  'data/catalog/ritual-witnesses-private.json'
]) await rm(resolve(out, privatePath), { force: true });
// Keep the public app limited to authored knowledge modules and application data.
await rm(resolve(out, 'minh-triet-phuong-dong/thu-vien-tri-thuc.html'), { force: true });
await rm(resolve(out, 'research/ritual-sources.html'), { force: true });
await sanitizePublicTree(out);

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
if (!appIndex.includes('0988 559 9920') || appIndex.includes('href="https://zalo.me/09885599920"')) {
  throw new Error('Public safety check: verified contact number must remain visible while third-party outbound links stay disabled.');
}
// Preserve the verified phone number as plain text; public navigation must not link out to Zalo.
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
console.log('Included: public landing, main PWA, curated editorial pages, livestream studio and required application data.');
console.log('Excluded: source libraries/registers/URLs, api/, admin/, backups/, docs/, .github/, repository metadata and secrets.');
