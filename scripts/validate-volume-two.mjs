import { access, readFile } from 'node:fs/promises';
import vm from 'node:vm';

const pagePath = 'minh-triet-phuong-dong/thu-vien-tri-thuc.html';
const appPath = 'minh-triet-phuong-dong/index.html';
const swPath = 'minh-triet-phuong-dong/sw.js';
const buildPath = 'scripts/build-public-site.mjs';

const page = await readFile(pagePath, 'utf8');
const app = await readFile(appPath, 'utf8');
const sw = await readFile(swPath, 'utf8');
const publicSw = await readFile('public-site/sw.js', 'utf8');
const build = await readFile(buildPath, 'utf8');
const ritualPage = await readFile('minh-triet-phuong-dong/khoa-nghi-so-sach.html', 'utf8');
const sRegister = JSON.parse(await readFile('data/catalog/so-register-extended.json', 'utf8'));
const ritualEvidence = JSON.parse(await readFile('data/catalog/ritual-evidence-register.json', 'utf8'));
const sourceRegister = JSON.parse(await readFile('data/catalog/source-register.json', 'utf8'));


const requiredChapters = Array.from({ length: 16 }, (_, i) => `id="chuong-${String(i + 1).padStart(2, '0')}"`);
if (sRegister.records.length !== 181 || new Set(sRegister.records.map(record => record.title)).size !== 181) {
  throw new Error('The sớ register must retain 181 unique source-labelled titles.');
}
if (!sRegister.records.every(record => record.editorial_status?.full_text_status === 'not_transcribed' && record.editorial_status?.rights_status === 'review_required' && record.editorial_status?.commercial_publication === 'not_cleared')) {
  throw new Error('Every sớ record must disclose that full text and commercial rights are not yet cleared.');
}
if (ritualEvidence.ritual_entries.length !== 50 || ritualEvidence.work_witnesses.length !== 21 || sourceRegister.sources.length !== 65) {
  throw new Error('Ritual evidence and source-register counts have changed; review before claiming completeness.');
}
if (!ritualPage.includes('atlasEvidenceResults') || !ritualPage.includes('ritual-evidence-register.json') || !ritualPage.includes('source-register.json')) {
  throw new Error('The single atlas search must include all evidence, witness and source registries.');
}
if (!sw.includes('../data/catalog/ritual-evidence-register.json') || !sw.includes('../data/catalog/ritual-collections.json') || !publicSw.includes('/data/catalog/ritual-evidence-register.json') || !publicSw.includes('/data/catalog/ritual-collections.json')) {
  throw new Error('App and public service workers must cache all ritual evidence datasets.');
}
if (!ritualPage.includes('atlas-record-stage') || !ritualPage.includes('AES-GCM-256') || !ritualPage.includes('PBKDF2-SHA-256')) {
  throw new Error('Ritual atlas must display editorial status and encrypted portable vault controls.');
}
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
await import('./validate-so-workshop.mjs');
const builtPage = 'dist-public/minh-triet-phuong-dong/thu-vien-tri-thuc.html';
await access(builtPage);
const built = await readFile(builtPage, 'utf8');
if (!built.includes('Quyển II') || !built.includes('chuong-16')) {
  throw new Error('The built public page is incomplete.');
}
await access('dist-public/data/catalog/source-register.json');
console.log('PASS: Volume II page, 16 chapters, inline JavaScript, app navigation, separate reception assistant, ChatGPT step, offline cache, source registry and public build.');
