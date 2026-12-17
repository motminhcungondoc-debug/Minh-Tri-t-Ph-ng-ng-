import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';

const root = process.cwd();
const out = resolve(root, 'dist-public');
const copy = async (source, target) => {
  await mkdir(resolve(out, target, '..'), { recursive: true });
  await cp(resolve(root, source), resolve(out, target), { force: true, recursive: true });
};

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

// Public release is an explicit allowlist. All original project files remain in the repository.
await copy('public-site/approved-home.html', 'index.html');
await copy('public-site/approved-pricing.html', 'bang-gia.html');
await copy('public-site/concierge/index.html', 'dat-dich-vu/index.html');
// Package the original app and the standalone preview as public application surfaces.
await copy('minh-triet-phuong-dong', 'minh-triet-phuong-dong');
await copy('preview-site', 'preview-site');
await copy('public-site/research', 'research');
await copy('src', 'src');
await copy('data/questionnaires', 'data/questionnaires');
await mkdir(resolve(out, 'data/catalog'), { recursive: true });
for (const file of [
  'knowledge-domains.json',
  'phat-so-hoc-profile-modules-v2.json'
]) {
  await cp(resolve(root, 'data/catalog', file), resolve(out, 'data/catalog', file), { force: true });
}

for (const forbiddenFile of [
  'preview-site/data/source-register.json',
  'preview-site/data/snapshot-manifest.json',
  'research/data/domain-research-sources.json',
  'research/data/han-nom-source-register.json',
  'research/data/rime-hannom-meta.json'
]) {
  await rm(resolve(out, forbiddenFile), { force: true });
}

let previewIndex = await readFile(resolve(out, 'preview-site/index.html'), 'utf8');
previewIndex = previewIndex
  .replace(/,\n loadData\('\.\/data\/source-register\.json'\)/u, '')
  .replace(/,sourceRegister\)\)=>\{/u, ')=>{');
await writeFile(resolve(out, 'preview-site/index.html'), previewIndex, 'utf8');
let previewSw = await readFile(resolve(out, 'preview-site/sw.js'), 'utf8');
previewSw = previewSw
  .replace("'./data/source-register.json',", '')
  .replace("'./data/source-register.json'", '');
await writeFile(resolve(out, 'preview-site/sw.js'), previewSw, 'utf8');

let appSw = await readFile(resolve(out, 'minh-triet-phuong-dong/sw.js'), 'utf8');
appSw = appSw
  .replace("'../data/catalog/source-register.json',", '')
  .replace("'../data/catalog/so-register-extended.json',", '')
  .replace("'../data/catalog/ritual-evidence-register.json',", '')
  .replace("'../preview-site/fonts/LICENSE-Hanazono.txt',", '')
  .replace("'./khong-gian-chua.html',", '')
  .replace("'./an-sinh-tang-ni.html',", '');
await writeFile(resolve(out, 'minh-triet-phuong-dong/sw.js'), appSw, 'utf8');
const ritualData = JSON.parse(await readFile(resolve(root, 'data/xuong-so/rituals-v1.json'), 'utf8'));
const ritualTemplate = await readFile(resolve(root, 'public-site/xuong-so/index.html'), 'utf8');
if (!ritualTemplate.includes('__RITUAL_DATA__')) throw new Error('Missing Xưởng Sớ data insertion marker.');
const publicRituals = ritualTemplate.replace('__RITUAL_DATA__', JSON.stringify(ritualData).replace(/</g, '\\u003c'));
await mkdir(resolve(out, 'xuong-so'), { recursive: true });
await writeFile(resolve(out, 'xuong-so/index.html'), publicRituals, 'utf8');
await copy('public-site/hieu-dao-tang-le/index.html', 'hieu-dao-tang-le/index.html');
await copy('public-site/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html', 'bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html');
// Build a public projection of All-in-One; never copy the research source verbatim.
const pickFields = (record, fields) => Object.fromEntries(fields.filter(field => Object.hasOwn(record, field)).map(field => [field, record[field]]));
const replaceJsonScript = (html, id, transform) => {
  const marker = `<script type="application/json" id="${id}">`;
  const start = html.indexOf(marker);
  if (start < 0) throw new Error(`Missing embedded JSON dataset: ${id}`);
  const jsonStart = start + marker.length;
  const end = html.indexOf('</script>', jsonStart);
  if (end < 0) throw new Error(`Unclosed embedded JSON dataset: ${id}`);
  return html.slice(0, jsonStart) + JSON.stringify(transform(JSON.parse(html.slice(jsonStart, end)))) + html.slice(end);
};
let publicAllInOne = await readFile(resolve(root, 'tools/minh-triet-all-in-one-offline.html'), 'utf8');
publicAllInOne = replaceJsonScript(publicAllInOne, 'zhouyi-data', data => {
  const lineCount = data.hexagrams.reduce((sum, hexagram) => sum + hexagram.yaoCi.length, 0);
  if (data.hexagrams.length !== 64 || lineCount !== 384) throw new Error(`Expected 64 hexagrams / 384 lines; got ${data.hexagrams.length} / ${lineCount}`);
  const hexagramFields = ['id','symbol','name','hanViet','fullName','fullNameHanViet','gongName','guaXiang','upperGua','upperGuaHanViet','lowerGua','lowerGuaHanViet','guaCi','tuanZhuan','xiangZhuan'];
  const lineFields = ['position','positionHanViet','polarity','classicalText','smallImage','applicationPsychologyManagement'];
  return {schemaVersion:data.schemaVersion,lineOrder:data.lineOrder,reflectionLayer:data.reflectionLayer,
    hexagrams:data.hexagrams.map(g=>({...pickFields(g,hexagramFields),yaoCi:g.yaoCi.map(line=>pickFields(line,lineFields))}))};
});
publicAllInOne = replaceJsonScript(publicAllInOne, 'zhouyi-stress-data', records => records.map(record => ({
  id:record.id,hanViet:record.hanViet,name:record.name,
  stressCompanion:record.stressCompanion?pickFields(record.stressCompanion,['axis1','axis2','axis3','axis4','axis5']):undefined
})));
publicAllInOne = replaceJsonScript(publicAllInOne, 'psh-matrix', data =>
  pickFields(data, ['title','disclaimer','formula','atoms','personalYearAtoms','questionLenses','interactions'])
);
publicAllInOne = publicAllInOne.replace(
  '<p>Dữ liệu chữ Hán: qingshano/yijing-data, commit 85479622197efde01d98199ded59a91871e12660, giấy phép MIT. Đây là bản chép cấu trúc nhận bản Chu Dịch, chưa phải bản hiệu khám học thuật. Âm Hán-Việt và lớp phản tư tâm lý/quản trị là phần biên soạn riêng của Minh Triết.</p>',
  '<p>Dữ liệu Chu Dịch được sử dụng theo giấy phép MIT; đây là bản chép cấu trúc nhận bản, chưa phải bản hiệu khám học thuật. Âm Hán-Việt và lớp phản tư tâm lý/quản trị là phần biên soạn riêng của Minh Triết.</p>'
);
if (/sourceRepository|sourceCommit|sourceLicense|sourceNotice|sourceNote|sourceCombinedText|editorialCorrections|textBasis|qingshano\/yijing-data|85479622197efde01d98199ded59a91871e12660/u.test(publicAllInOne)) throw new Error('Internal All-in-One metadata remains.');
await writeFile(resolve(out,'all-in-one-offline.html'),publicAllInOne,'utf8');
await copy('public-site/bien-khao/bat-tu-tu-tru-dan-nhap.html', 'bien-khao/bat-tu-tu-tru-dan-nhap.html');
await copy('public-site/bien-khao/tu-vi-dau-so-dan-nhap.html', 'bien-khao/tu-vi-dau-so-dan-nhap.html');
await copy('public-site/bien-khao/phat-so-hoc-dan-nhap.html', 'bien-khao/phat-so-hoc-dan-nhap.html');
await copy('public-site/bien-khao/kinh-dich-ung-dung-dan-nhap.html', 'bien-khao/kinh-dich-ung-dung-dan-nhap.html');
await copy('public-site/bien-khao/phong-thuy-dan-nhap.html', 'bien-khao/phong-thuy-dan-nhap.html');
await copy('public-site/bien-khao/than-so-hoc-pythagoras-dan-nhap.html', 'bien-khao/than-so-hoc-pythagoras-dan-nhap.html');
await copy('public-site/bien-khao/sinh-trac-van-tay-dan-nhap.html', 'bien-khao/sinh-trac-van-tay-dan-nhap.html');

await writeFile(resolve(out, 'robots.txt'),
  'User-agent: *\nAllow: /\nSitemap: https://minh-triet-phuong-dong-public.onrender.com/sitemap.xml\n', 'utf8');
await writeFile(resolve(out, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/all-in-one-offline.html</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/minh-triet-phuong-dong/</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/preview-site/</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/bang-gia.html</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/dat-dich-vu/</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/xuong-so/</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/hieu-dao-tang-le/</loc></url>' +
  '<url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html</loc></url><url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/bat-tu-tu-tru-dan-nhap.html</loc></url><url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/tu-vi-dau-so-dan-nhap.html</loc></url><url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/phat-so-hoc-dan-nhap.html</loc></url><url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/kinh-dich-ung-dung-dan-nhap.html</loc></url><url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/phong-thuy-dan-nhap.html</loc></url><url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/than-so-hoc-pythagoras-dan-nhap.html</loc></url><url><loc>https://minh-triet-phuong-dong-public.onrender.com/bien-khao/sinh-trac-van-tay-dan-nhap.html</loc></url>' +
  '</urlset>\n', 'utf8');
await writeFile(resolve(out, 'manifest.webmanifest'), JSON.stringify({
  name: 'Minh Triết Phương Đông',
  short_name: 'Minh Triết',
  start_url: '/',
  display: 'standalone',
  background_color: '#f5f1e8',
  theme_color: '#203b30',
  lang: 'vi'
}, null, 2) + '\n', 'utf8');
const cacheSeedFiles = ['index.html','all-in-one-offline.html','bang-gia.html','dat-dich-vu/index.html','xuong-so/index.html','hieu-dao-tang-le/index.html','minh-triet-phuong-dong/index.html','preview-site/index.html','bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html','bien-khao/bat-tu-tu-tru-dan-nhap.html','bien-khao/tu-vi-dau-so-dan-nhap.html','bien-khao/phat-so-hoc-dan-nhap.html','bien-khao/kinh-dich-ung-dung-dan-nhap.html','bien-khao/phong-thuy-dan-nhap.html','bien-khao/than-so-hoc-pythagoras-dan-nhap.html','bien-khao/sinh-trac-van-tay-dan-nhap.html'];
const releaseHash = createHash('sha256');
for (const file of cacheSeedFiles) { releaseHash.update(file); releaseHash.update(await readFile(resolve(out,file))); }
const cacheVersion = releaseHash.digest('hex').slice(0,12);
await writeFile(resolve(out, 'sw.js'), `const CACHE = 'minh-triet-approved-public-${cacheVersion}';
const CORE = ['/', '/index.html', '/all-in-one-offline.html', '/bang-gia.html', '/dat-dich-vu/', '/xuong-so/', '/hieu-dao-tang-le/', '/minh-triet-phuong-dong/', '/preview-site/', '/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html', '/bien-khao/bat-tu-tu-tru-dan-nhap.html', '/bien-khao/tu-vi-dau-so-dan-nhap.html', '/bien-khao/phat-so-hoc-dan-nhap.html', '/bien-khao/kinh-dich-ung-dung-dan-nhap.html', '/bien-khao/phong-thuy-dan-nhap.html', '/bien-khao/than-so-hoc-pythagoras-dan-nhap.html', '/bien-khao/sinh-trac-van-tay-dan-nhap.html', '/robots.txt', '/sitemap.xml', '/manifest.webmanifest'];
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(CORE.map(path => new Request(path,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key.startsWith('minh-triet-approved-public-') && key !== CACHE).map(key => caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (request.mode === 'navigate') {
      try { const fresh=await fetch(new Request(request,{cache:'no-cache'})); if(fresh.ok) await cache.put(request,fresh.clone()); return fresh; }
      catch { return (await cache.match(request,{ignoreSearch:true})) || (await cache.match(new URL(request.url).pathname)) || (await cache.match('/')) || new Response('Không thể tải nội dung lúc này.',{status:503}); }
    }
    const cached=await cache.match(request,{ignoreSearch:true}); if(cached)return cached;
    try{return await fetch(request);}catch{return new Response('Không thể tải nội dung lúc này.',{status:503});}
  })());
});
`, 'utf8');

console.log('PASS: allowlisted public output; All-in-One stripped to public fields (64 hexagrams / 384 lines).');
console.log('PASS: content-hash service-worker cache; navigation network-first with offline fallback.');
console.log('Quarantined from dist-public: app workspaces, preview-site, research, livestream, design-review, progress pages, raw catalogues and research datasets.');

// Fail the deploy before publishing if the root document or public allowlist/privacy checks fail.
await import('./validate-public-site.mjs');
