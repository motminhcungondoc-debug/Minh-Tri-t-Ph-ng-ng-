import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const port = Number(process.env.PORT || 4174);
const base = \`http://127.0.0.1:\${port}/minh-triet-phuong-dong/khoa-nghi-so-sach.html\`;
const server = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], { stdio: 'ignore' });
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

try {
  let ready = false;
  for (let i = 0; i < 40; i++) {
    try { const r = await fetch(base); if (r.ok) { await r.arrayBuffer(); ready = true; break; } } catch {}
    await wait(250);
  }
  assert.ok(ready, 'Static reader server did not start.');
  const browser = await chromium.launch({ headless: true });
  try {
    for (const viewport of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
      const page = await browser.newPage({ viewport });
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(base, { waitUntil: 'networkidle' });
      await page.locator('#soLoadModernSample').click();
      await page.locator('#soPreview').click();
      await page.locator('#soReader').waitFor({ state: 'visible' });
      const total = await page.locator('#soPageCount').innerText();
      const pageTotal = Number(total.match(/Trang 1\/(\d+)/)?.[1] || 0);
      assert.ok(pageTotal > 1, 'Reader sample must contain multiple pages.');
      await page.locator('#soNextPage').click();
      await page.waitForFunction(() => document.querySelector('#soPageNumber')?.textContent === '2');
      await page.locator('#soReaderPage').focus();
      await page.keyboard.press('ArrowRight');
      await page.waitForFunction(() => document.querySelector('#soPageNumber')?.textContent === '3');
      await page.locator('#soReaderPage').evaluate(el => {
        el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1, pointerType: 'touch', clientX: 300, clientY: 300 }));
        el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1, pointerType: 'touch', clientX: 295, clientY: 200 }));
      });
      assert.equal(await page.locator('#soPageNumber').innerText(), '3', 'Vertical gesture must not flip a page.');
      await page.locator('#soReaderPage').evaluate(el => {
        el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 2, pointerType: 'touch', clientX: 300, clientY: 300 }));
        el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 2, pointerType: 'touch', clientX: 220, clientY: 305 }));
      });
      await page.waitForFunction(() => document.querySelector('#soPageNumber')?.textContent === '4');
      await page.locator('#soPrevPage').click();
      await page.waitForFunction(() => document.querySelector('#soPageNumber')?.textContent === '3');
      assert.deepEqual(errors, [], 'Reader emitted browser errors.');
      await page.close();
    }
  } finally {
    await browser.close();
  }
} finally {
  server.kill('SIGTERM');
}
console.log('PASS: desktop/mobile reader buttons, keyboard arrows, horizontal pointer swipe and vertical-scroll guard.');
