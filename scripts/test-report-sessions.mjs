import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('dist-public');
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.mjs':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8', '.svg':'image/svg+xml', '.webmanifest':'application/manifest+json' };
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', 'http://127.0.0.1');
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.endsWith('/')) pathname += 'index.html';
    const file = resolve(root, '.' + pathname);
    if (!file.startsWith(root + sep) && file !== resolve(root, 'index.html')) { res.writeHead(403).end(); return; }
    const info = await stat(file);
    if (!info.isFile()) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'content-type': mime[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404).end('Not found');
  }
});
await new Promise(resolveListen => server.listen(0, '127.0.0.1', resolveListen));
const address = server.address();
const base = `http://127.0.0.1:${address.port}`;
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1365, height: 900 }, acceptDownloads: true });
  await page.goto(base + '/minh-triet-phuong-dong/', { waitUntil: 'networkidle' });
  await page.locator('[data-select-service="Tử Vi"]').click();
  const form = page.locator('#reportBuilderForm');
  await form.waitFor({ state: 'visible' });
  await form.locator('[name="alias"]').fill('QA hồ sơ thử nghiệm');
  await form.locator('[name="package"]').selectOption('basic');
  await form.locator('[name="birthDate"]').fill('2000-01-01');
  await form.locator('[name="question"]').fill('Kiểm tra khả năng tạo hồ sơ và lưu checkpoint.');
  await form.locator('[name="localConsent"]').check();
  await form.locator('button[type="submit"]').click();
  await page.locator('#reportSessions').getByText('Tử Vi').waitFor();
  await page.locator('#reportDone').click();
  assert.match(await page.locator('#reportSessions').innerText(), /Đã lưu đầu vào · chờ kiểm tra quy tắc và nguồn/);\n  assert.match(await page.locator('#reportSessions').innerText(), /Thanh toán: chưa cấu hình/);
  assert.match(await page.locator('#reportSessions').innerText(), /500\.000đ/);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('minh-triet-report-sessions-v1') || '[]'));
  assert.equal(saved.length, 1, 'one local report session must be saved');
  assert.equal(saved[0].paymentStatus, 'not_configured', 'no payment must be fabricated');
  assert.equal(saved[0].checkpoints.length, 6, 'the session must retain all six workflow checkpoints');
  assert.equal(saved[0].checkpoints[0].status, 'complete');
  assert.ok(saved[0].checkpoints.slice(1).every(x => x.status === 'pending'), 'uncompleted work must remain pending');
  const templateDownload = page.waitForEvent('download');
  await page.locator('[data-export-report-template]').click();
  const template = await templateDownload;
  assert.match(template.suggestedFilename(), /\.md$/, 'report template must export as Markdown');
  await mkdir(resolve('test-artifacts'), { recursive: true });
  const markdownPath = resolve('test-artifacts', template.suggestedFilename());
  await template.saveAs(markdownPath);
  const markdown = await readFile(markdownPath, 'utf8');
  assert.match(markdown, /Mười hai cung/);
  assert.match(markdown, /Tứ Hóa/);
  assert.match(markdown, /Chưa có dữ liệu/);
  const jsonDownload = page.waitForEvent('download');
  await page.locator('[data-export-report]').click();
  const json = await jsonDownload;
  assert.match(json.suggestedFilename(), /\.json$/, 'session must export as JSON');
  await page.locator('[data-resume-report]').click();
  assert.equal(await page.locator('#reportBuilderForm [name="alias"]').inputValue(), 'QA hồ sơ thử nghiệm', 'resume must restore the saved alias');
  assert.equal(await page.locator('#reportBuilderForm [name="question"]').inputValue(), 'Kiểm tra khả năng tạo hồ sơ và lưu checkpoint.', 'resume must restore the saved question');
  await page.locator('#modalClose2').click();

  await page.locator('[data-select-service="Khoa nghi & sớ sách"]').click();
  const ritualForm = page.locator('#reportBuilderForm');
  assert.equal(await ritualForm.locator('[name="package"] option').count(), 3, 'Khoa nghi must use the approved report price packages');
  await page.locator('#modalClose2').click();

  await page.locator('[data-select-service="Hán văn – Hán Nôm"]').click();
  assert.equal(await page.locator('#reportBuilderForm [name="package"] option').count(), 3, 'Hán Nôm research must use the approved report price packages');
  await page.locator('#modalClose2').click();

  await page.locator('[data-select-service="Phong thủy"]').click();
  assert.equal(await page.locator('#reportBuilderForm [name="onsite"]').isVisible(), true, 'Feng Shui service must expose the on-site survey option');
  assert.match(await page.locator('#reportBuilder').innerText(), /2\.000\.000đ/);
  await page.locator('#modalClose2').click();

  const numerology = await browser.newPage({ viewport: { width: 900, height: 800 } });
  await numerology.goto(base + '/research/than-so-hoc.html', { waitUntil: 'networkidle' });
  await numerology.locator('#numberCalcForm [name="fullName"]').fill('Nguyễn Thị Ánh');
  await numerology.locator('#numberCalcForm [name="birthDate"]').fill('2000-01-01');
  await numerology.locator('#numberCalcForm [name="targetYear"]').fill('2026');
  await numerology.locator('#numberCalcForm button[type="submit"]').click();
  const numberResult = numerology.locator('#numberCalcResult');
  assert.equal(await numberResult.isVisible(), true, 'free numerology calculator must show results');
  assert.match(await numberResult.innerText(), /Đường đời/);
  assert.match(await numberResult.innerText(), /Biểu đạt/);
  assert.match(await numberResult.innerText(), /11/);
  await numerology.locator('#numberCalcForm button[type="reset"]').click();
  assert.equal(await numberResult.isVisible(), false, 'calculator reset must clear displayed personal data');
  await numerology.close();

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await mobile.goto(base + '/minh-triet-phuong-dong/', { waitUntil: 'networkidle' });
  await mobile.locator('[data-select-service="Bát Tự"]').tap();
  await mobile.locator('#reportBuilderForm').waitFor({ state: 'visible' });
  assert.equal(await mobile.locator('#reportBuilderForm [name="question"]').isVisible(), true, 'report intake must remain usable on mobile');
  await mobile.close();
  await page.close();
  console.log('PASS: report intake, local persistence, six checkpoints, package pricing, JSON/Markdown exports, Khoa nghi, Hán Nôm and Feng Shui on-site selection');
} finally {
  await browser.close();
  await new Promise(resolveClose => server.close(resolveClose));
}
