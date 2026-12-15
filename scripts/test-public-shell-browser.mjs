import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('dist-public');
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.webmanifest':'application/manifest+json'};
const server = createServer(async (req,res)=>{
  try {
    const url = new URL(req.url || '/', 'http://127.0.0.1');
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.endsWith('/')) pathname += 'index.html';
    const file = resolve(root, '.' + pathname);
    if (!file.startsWith(root + sep) && file !== resolve(root,'index.html')) { res.writeHead(403).end(); return; }
    const info = await stat(file);
    if (!info.isFile()) { res.writeHead(404).end(); return; }
    res.writeHead(200, {'content-type':mime[extname(file)] || 'text/html; charset=utf-8'});
    res.end(await readFile(file));
  } catch { res.writeHead(404).end('Not found'); }
});
await new Promise(resolveListen=>server.listen(0,'127.0.0.1',resolveListen));
const base = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch({headless:true});
try {
  for (const width of [360,390,412,1440]) {
    const page = await browser.newPage({viewport:{width,height:900},isMobile:width<600,hasTouch:width<600});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto(base+'/',{waitUntil:'networkidle'});
    assert.equal(await page.title(),'Minh Triết Phương Đông');
    assert.equal(await page.locator('.card').count(),3);
    const metrics=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    assert.ok(metrics.scroll<=metrics.client+1,'Homepage horizontal overflow at '+width+': '+JSON.stringify(metrics));
    await page.locator('a[href="/bang-gia.html"]').click();
    await page.waitForURL('**/bang-gia.html');
    assert.equal(await page.locator('.offer').count(),6);
    assert.equal(await page.locator('a[href^="https://zalo.me/09885599920"]').count(),6);
    const priceMetrics=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    assert.ok(priceMetrics.scroll<=priceMetrics.client+1,'Pricing horizontal overflow at '+width+': '+JSON.stringify(priceMetrics));
    assert.deepEqual(errors,[]);
    if(width===390){await page.screenshot({path:'test-artifacts/public-home-390.png',fullPage:true});await page.screenshot({path:'test-artifacts/public-pricing-390.png',fullPage:true});}
    await page.close();
  }
  console.log('PASS: desktop and 360/390/412px mobile public homepage/pricing, six package links, no overflow or JS errors.');
} finally { await browser.close(); await new Promise(resolveClose=>server.close(resolveClose)); }
