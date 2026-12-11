import { access, readFile, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { resolve, join } from 'node:path';
import assert from 'node:assert/strict';

const root = resolve('dist-public');
const required = [
  'index.html','release.json','robots.txt','design-review/index.html',
  'minh-triet-phuong-dong/index.html',
  'minh-triet-phuong-dong/manifest.webmanifest',
  'minh-triet-phuong-dong/sw.js',
  'minh-triet-phuong-dong/icon.svg',
  'preview-site/index.html','preview-site/manifest.json','preview-site/sw.js',
  'preview-site/data/prayer-library.json',
  'preview-site/data/ritual-monograph-thuy-luc.json',
  'data/catalog/knowledge-domains.json',
  'data/catalog/source-register.json',
  'data/questionnaires/intake-v1.json',
  'src/calendar/sexagenary-day-hour.js',
  'src/human-understanding/adaptive-interview.js',
  'src/human-understanding/preliminary-report.js'
];
for (const path of required) await access(resolve(root, path));

const landing = await readFile(resolve(root, 'index.html'), 'utf8');
const app = await readFile(resolve(root, 'minh-triet-phuong-dong/index.html'), 'utf8');
const appJs = await readFile(resolve(root, 'minh-triet-phuong-dong/app.js'), 'utf8');
const domains = JSON.parse(await readFile(resolve(root, 'data/catalog/knowledge-domains.json'), 'utf8'));
const appManifest = JSON.parse(await readFile(resolve(root, 'minh-triet-phuong-dong/manifest.webmanifest'), 'utf8'));
const appSW = await readFile(resolve(root, 'minh-triet-phuong-dong/sw.js'), 'utf8');
const research = await readFile(resolve(root, 'preview-site/index.html'), 'utf8');
const design = await readFile(resolve(root, 'design-review/index.html'), 'utf8');
const researchSW = await readFile(resolve(root, 'preview-site/sw.js'), 'utf8');
const prayers = JSON.parse(await readFile(resolve(root, 'preview-site/data/prayer-library.json'), 'utf8'));
const release = JSON.parse(await readFile(resolve(root, 'release.json'), 'utf8'));

for (const html of [landing, app, research, design]) {
  assert.match(html, /<meta name="robots" content="index,follow">/i, 'public pages must be indexable');
  assert.doesNotMatch(html, /noindex,nofollow/i, 'noindex must not remain in public output');
}
assert.ok(app.includes('0988 559 9920') && app.includes('https://zalo.me/09885599920'), 'owner-approved public Zalo contact must remain in the app.');
assert.ok(app.includes('Khám phá các phân hệ') && landing.includes('Chọn phân hệ'));
assert.doesNotMatch(landing, /200\.000đ|1\.990\.000đ|500\.000|#bang-gia/i, 'public landing must not expose a price table');
assert.ok(landing.includes('/design-review/'));
assert.ok(app.includes('id="modules-space"') && app.includes('data-ai-provider="gemini"'));
assert.ok(appJs.includes('Chọn nội dung này') && appJs.includes('Chọn lĩnh vực này'));
assert.equal(domains.domains.length, 27, 'all 27 knowledge domains must be present');
assert.ok(domains.domains.every(d => d.overview && d.approach && d.limits && d.group), 'each knowledge domain needs content, method, limits and group');
assert.doesNotMatch(appJs, /500\.000|1\.000\.000|2\.000\.000/, 'service cards must not expose fixed prices');
execFileSync(process.execPath, ['--check', resolve(root, 'minh-triet-phuong-dong/app.js')]);
assert.ok(research.includes('id="moduleMapGrid"') && research.includes('99.000đ · ngày/giờ chuyên sâu') && research.includes('500.000–2.500.000đ · chuyên sâu'), 'module atlas must show contextual prices only in the relevant module cards');
assert.ok(research.includes('Miễn phí · thư viện nghiên cứu') && research.includes('BÁO RIÊNG'), 'module atlas must distinguish free research, paid deep work and custom ritual/funeral quotes');
assert.doesNotMatch(app, /200\.000đ|1\.990\.000đ|500\.000|Báo giá riêng/i, 'main app must not expose numeric pricing');
assert.equal(Object.hasOwn(prayers.product, 'price_vnd'), false);
assert.equal(prayers.product.payment_status, 'Chưa mở thanh toán; chưa nhận tiền.');
assert.ok(prayers.prayers.length >= 3);
assert.ok(appManifest.icons.some(icon => icon.src === './icon.svg'));
assert.ok(appSW.includes("'./icon.svg'"));
assert.ok(researchSW.includes("'./data/prayer-library.json'"));
assert.ok(research.includes('Sao lưu dữ liệu') && research.includes('Khôi phục từ tệp'));

await assert.rejects(access(resolve(root, 'minh-triet-phuong-dong/payment-config.example.json')),'payment example configuration must not be published');
const forbidden = new Set(['api','admin','backups','.github','docs']);
for (const name of await readdir(root)) assert.ok(!forbidden.has(name), 'private directory must not be published: '+name);
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else {
      const ext = entry.name.toLowerCase().split('.').pop();
      if (['html','js','json','txt','webmanifest','svg','css'].includes(ext)) {
        const text = await readFile(path, 'utf8');
        if (ext !== 'html') assert.doesNotMatch(text, /0988\s*559\s*9920|09885599920/, 'approved contact must not appear in scripts, data, styles or text assets: '+path);
      }
    }
  }
}
await walk(root);
assert.equal(release.status, 'public_preview_live');
console.log('PASS: public output contains both PWAs, all 27 knowledge domains, required data, scalable icon and A/B/C design review.');
console.log('PASS: owner-approved Zalo contact is confined to public HTML; scripts and data files do not contain it.');
console.log('PASS: public experience has no numeric price table; users select modules and discuss scope.');
