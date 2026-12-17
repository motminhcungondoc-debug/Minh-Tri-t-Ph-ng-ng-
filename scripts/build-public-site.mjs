import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';

const root = process.cwd();
const out = resolve(root, 'dist-public');
const copy = async (source, target) => {
  await mkdir(resolve(out, target, '..'), { recursive: true });
  await cp(resolve(root, source), resolve(out, target), { force: true });
};

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

// Public release is an explicit allowlist. All original project files remain in the repository.
await copy('public-site/approved-home.html', 'index.html');
await copy('public-site/approved-pricing.html', 'bang-gia.html');
await copy('public-site/concierge/index.html', 'dat-dich-vu/index.html');
await mkdir(resolve(out, 'xuong-so'), { recursive: true });
await writeFile(resolve(out, 'xuong-so/index.html'), `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#203b30"><title>Xưởng Soạn Sớ · V2 | Minh Triết Phương Đông</title>
<style>:root{--ink:#27362e;--paper:#f5f1e8;--panel:#fffdf8;--green:#203b30;--gold:#aa8955;--line:#ded7c9}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.65 system-ui}.wrap{max-width:760px;margin:auto;padding:24px 16px}.card{margin-top:22px;padding:clamp(20px,5vw,34px);background:var(--panel);border:1px solid var(--line);border-radius:18px}h1,h2{font-family:Georgia,serif;color:var(--green);font-weight:500;line-height:1.2}h1{font-size:clamp(30px,6vw,44px)}.eyebrow{font-size:11px;letter-spacing:.16em;color:var(--gold);font-weight:800}.notice{padding:14px;background:#eee9de;border-left:3px solid var(--gold);border-radius:8px}.actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}.btn{display:inline-block;padding:12px 18px;border-radius:9px;background:var(--green);color:white;text-decoration:none;font-weight:750}.btn.alt{background:white;color:var(--green);border:1px solid var(--line)}small{color:#68736a}</style></head><body><main class="wrap"><a href="/" style="color:var(--green)">← Trang chủ</a><section class="card"><div class="eyebrow">MINH TRIẾT PHƯƠNG ĐÔNG · LỘ TRÌNH PHÁT HÀNH</div><h1>Xưởng Soạn Sớ · V2</h1><p class="notice"><b>V2 đang hoàn thiện — chưa mở chức năng soạn và xuất bản văn tự động.</b></p><p>Trong V1, Minh Triết chỉ tiếp nhận yêu cầu soạn Sớ qua Phiếu tiếp nhận và xác nhận thủ công qua Zalo. Xưởng Soạn Sớ hoàn chỉnh với PDF A4/A3, lịch âm Việt Nam, Can Chi và tiết khí được chuyển sang V2.</p><p>Danh mục 181 đầu mục Sớ và 50 Khoa nghi chưa phiên chép/đối chiếu toàn văn không được phát hành như văn bản đã chuẩn hóa. Khi đủ chứng cứ và quyền sử dụng, chúng sẽ được mở theo từng đợt.</p><div class="actions"><a class="btn" href="/dat-dich-vu/">Gửi yêu cầu thủ công</a><a class="btn alt" href="https://zalo.me/0988559920" target="_blank" rel="noopener noreferrer">Liên hệ Zalo 0988 559 920</a></div><p><small>V1 không nhận thanh toán tự động, không tạo VietQR đối soát và không cam kết xuất PDF từ trang này.</small></p></section></main></body></html>`, 'utf8');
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
const cacheSeedFiles = ['index.html','all-in-one-offline.html','bang-gia.html','dat-dich-vu/index.html','xuong-so/index.html','hieu-dao-tang-le/index.html','bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html','bien-khao/bat-tu-tu-tru-dan-nhap.html','bien-khao/tu-vi-dau-so-dan-nhap.html','bien-khao/phat-so-hoc-dan-nhap.html','bien-khao/kinh-dich-ung-dung-dan-nhap.html','bien-khao/phong-thuy-dan-nhap.html','bien-khao/than-so-hoc-pythagoras-dan-nhap.html','bien-khao/sinh-trac-van-tay-dan-nhap.html'];
const releaseHash = createHash('sha256');
for (const file of cacheSeedFiles) { releaseHash.update(file); releaseHash.update(await readFile(resolve(out,file))); }
const cacheVersion = releaseHash.digest('hex').slice(0,12);
await writeFile(resolve(out, 'sw.js'), `const CACHE = 'minh-triet-approved-public-${cacheVersion}';
const CORE = ['/', '/index.html', '/all-in-one-offline.html', '/bang-gia.html', '/dat-dich-vu/', '/xuong-so/', '/hieu-dao-tang-le/', '/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html', '/bien-khao/bat-tu-tu-tru-dan-nhap.html', '/bien-khao/tu-vi-dau-so-dan-nhap.html', '/bien-khao/phat-so-hoc-dan-nhap.html', '/bien-khao/kinh-dich-ung-dung-dan-nhap.html', '/bien-khao/phong-thuy-dan-nhap.html', '/bien-khao/than-so-hoc-pythagoras-dan-nhap.html', '/bien-khao/sinh-trac-van-tay-dan-nhap.html', '/robots.txt', '/sitemap.xml', '/manifest.webmanifest'];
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
