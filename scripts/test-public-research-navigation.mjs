import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('dist-public');
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8', '.xml':'application/xml; charset=utf-8', '.svg':'image/svg+xml' };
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
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  await desktop.goto(base + '/research/', { waitUntil: 'networkidle' });
  assert.equal(await desktop.locator('.research-sidebar').isVisible(), true, 'desktop left navigation must be visible');
  assert.ok(await desktop.locator('#rsSectionNav a').count() >= 5, 'research index must expose section tabs');
  assert.equal(await desktop.locator('.research-layout main > .section').first().isVisible(), true);
  await desktop.locator('#rsSectionNav a[data-rs-index="1"]').click();
  assert.equal(await desktop.locator('.research-layout main > .section').nth(1).isVisible(), true, 'desktop tab click must switch section');
  assert.equal(await desktop.locator('.research-layout main > .section').first().isVisible(), false, 'inactive desktop section must be hidden');
  await desktop.goto(base + '/research/dao-mau.html', { waitUntil: 'networkidle' });
  assert.equal(await desktop.locator('.research-sidebar').isVisible(), true, 'domain page must retain desktop navigation');

  for (const width of [360, 375, 390, 412]) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true });
    await page.goto(base + '/research/', { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.rs-bottom-nav').isVisible(), true, `mobile bottom navigation must be visible at ${width}px`);
    assert.equal(await page.locator('.rs-mobilebar [data-rs-menu]').isVisible(), true, 'mobile menu button must be visible');
    const menuSize = await page.locator('.rs-mobilebar [data-rs-menu]').boundingBox();
    assert.ok(menuSize.height >= 44 && menuSize.width >= 44, 'mobile menu touch target must be at least 44px');
    const bottomButtonSize = await page.locator('.rs-bottom-nav [data-rs-next]').boundingBox();
    assert.ok(bottomButtonSize.height >= 44, 'mobile bottom controls must be at least 44px high');
    await page.locator('.rs-mobilebar [data-rs-menu]').tap();
    assert.equal(await page.locator('body').evaluate(el => el.classList.contains('rs-menu-open')), true, 'menu button must open drawer');
    assert.equal(await page.locator('.rs-backdrop').isVisible(), true, 'drawer backdrop must appear');
    await page.locator('.rs-backdrop').click({ position: { x: width - 10, y: 200 } });
    assert.equal(await page.locator('body').evaluate(el => el.classList.contains('rs-menu-open')), false, 'backdrop must close drawer');
    await page.locator('.rs-bottom-nav [data-rs-next]').tap();
    assert.equal(await page.locator('.research-layout main > .section').nth(1).isVisible(), true, 'mobile next control must switch section');
    const dimensions = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    assert.ok(dimensions.scroll <= dimensions.width + 1, `horizontal overflow at ${width}px: ${JSON.stringify(dimensions)}`);
    await page.goto(base + '/research/dao-mau.html', { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.rs-bottom-nav').isVisible(), true, 'domain page mobile controls must be visible');
    const bottomMenuHit = await page.locator('.rs-bottom-nav [data-rs-menu]').evaluate(el => {
      const r = el.getBoundingClientRect();
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      const hit = document.elementFromPoint(x, y);
      return { rect: { x:r.x, y:r.y, width:r.width, height:r.height }, viewport: { width:innerWidth, height:innerHeight }, scrollY, hit: hit?.outerHTML?.slice(0,240), target: el.outerHTML };
    });
    assert.ok(await page.locator('.rs-bottom-nav [data-rs-menu]').evaluate(el => {
      const r = el.getBoundingClientRect(), hit = document.elementFromPoint(r.left+r.width/2, r.top+r.height/2);
      return hit === el || el.contains(hit);
    }), `bottom menu must receive taps: ${JSON.stringify(bottomMenuHit)}`);
    const bottomMenuBox = await page.locator('.rs-bottom-nav [data-rs-menu]').boundingBox();
    await page.touchscreen.tap(bottomMenuBox.x + bottomMenuBox.width / 2, bottomMenuBox.y + bottomMenuBox.height / 2);
    assert.equal(await page.locator('body').evaluate(el => el.classList.contains('rs-menu-open')), true);
    await page.locator('.rs-section-nav a[data-rs-index="1"]').tap();
    assert.equal(await page.locator('.research-layout main > .section').nth(1).isVisible(), true, 'domain page drawer tab must switch section');
    await page.close();
  }
  const calligraphyPage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await calligraphyPage.goto(base + '/research/thu-phap.html', { waitUntil: 'networkidle' });
  await calligraphyPage.locator('#status').waitFor({ state: 'visible' });
  await calligraphyPage.waitForFunction(() => document.querySelector('#status')?.textContent?.includes('Đã nạp 26 hồ sơ'), null, { timeout: 30000 });
  assert.equal(await calligraphyPage.locator('#gallery .work').count(), 26, 'calligraphy gallery must render all 26 curated museum records');
  assert.equal(await calligraphyPage.locator('#gallery .work img').count(), 0, 'calligraphy gallery must not load images from third-party sites');
  assert.ok((await calligraphyPage.locator('#status').textContent()).includes('không gọi API ngoài'), 'calligraphy gallery must use the internal metadata catalogue only');
  for (const [style, expected] of [['kaishu',6],['xingshu',6],['caoshu',6],['lishu',2],['zhuanshu',4],['mixed',2]]) {
    await calligraphyPage.locator('[data-style="' + style + '"]').click();
    assert.equal(await calligraphyPage.locator('#gallery .work').count(), expected, 'calligraphy filter ' + style + ' must show its curated records');
  }
  await calligraphyPage.close();
  const hanNomPage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await hanNomPage.goto(base + '/research/tu-dien-han-nom.html', { waitUntil: 'networkidle' });
  await hanNomPage.locator('#loadRimeIndex').click();
  await hanNomPage.locator('#rimeResults .rime-entry').first().waitFor({ timeout: 30000 });
  assert.match(await hanNomPage.locator('#rimeStatus').innerText(), /45\.608/);
  await hanNomPage.locator('#rimeQuery').fill('nguwowif');
  assert.match(await hanNomPage.locator('#rimeResults').innerText(), /𠊚|𠊛/, 'Rime input index must search by Telex and display Nôm glyphs');
  await hanNomPage.close();
  console.log('PASS: desktop sidebar, section tabs, mobile drawer, bottom controls, touch-sized controls and 360/375/390/412px overflow checks.');
} finally {
  await browser.close();
  await new Promise(resolveClose => server.close(resolveClose));
}
