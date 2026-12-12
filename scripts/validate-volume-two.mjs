import { access, readFile } from 'node:fs/promises';
import vm from 'node:vm';

const pagePath = 'minh-triet-phuong-dong/thu-vien-tri-thuc.html';
const appPath = 'minh-triet-phuong-dong/index.html';
const swPath = 'minh-triet-phuong-dong/sw.js';
const buildPath = 'scripts/build-public-site.mjs';

const page = await readFile(pagePath, 'utf8');
const app = await readFile(appPath, 'utf8');
const sw = await readFile(swPath, 'utf8');
const build = await readFile(buildPath, 'utf8');

const requiredChapters = Array.from({ length: 16 }, (_, i) => `id="chuong-${String(i + 1).padStart(2, '0')}"`);
for (const marker of requiredChapters) {
  if (!page.includes(marker)) throw new Error(`Missing chapter anchor: ${marker}`);
}
if (!app.includes('href="./thu-vien-tri-thuc.html"><span>03</span>Quyển II · Thư viện tri thức')) {
  throw new Error('Main navigation does not link to the standalone Volume II page.');
}
if (!app.includes('href="./tro-ly.html">Trợ lý tiếp đón ↗')) {
  throw new Error('The separate Trợ lý tiếp đón navigation link must remain.');
}
if (!page.includes('https://chatgpt.com/') || !page.includes('Đối thoại phản tư cùng ChatGPT')) {
  throw new Error('ChatGPT reflection step is missing.');
}
if (!page.includes('Trợ lý tiếp đón vẫn là phân hệ riêng')) {
  throw new Error('The page does not explicitly preserve the separate reception assistant.');
}
if (!sw.includes("'./thu-vien-tri-thuc.html'")) {
  throw new Error('The Volume II page is missing from the app offline cache.');
}
if (!build.includes("'thu-vien-tri-thuc.html'")) {
  throw new Error('The public build allowlist does not copy the Volume II page.');
}

for (const match of page.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) {
  new vm.Script(match[1], { filename: pagePath });
}

await import('./build-public-site.mjs');
const builtPage = 'dist-public/minh-triet-phuong-dong/thu-vien-tri-thuc.html';
await access(builtPage);
const built = await readFile(builtPage, 'utf8');
if (!built.includes('Quyển II') || !built.includes('chuong-16')) {
  throw new Error('The built public page is incomplete.');
}
await access('dist-public/data/catalog/source-register.json');
console.log('PASS: Volume II page, 16 chapters, inline JavaScript, app navigation, separate reception assistant, ChatGPT step, offline cache, source registry and public build.');
