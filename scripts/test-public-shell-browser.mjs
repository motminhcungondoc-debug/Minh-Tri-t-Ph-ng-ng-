import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('dist-public');
await mkdir('test-artifacts', {recursive:true});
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
    assert.equal(await page.locator('[role="tab"][data-tab]').count(),5,'The approved classic app must keep its five tabs');
    let metrics=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    assert.ok(metrics.scroll<=metrics.client+1,'Homepage horizontal overflow at '+width+': '+JSON.stringify(metrics));

    for (const tab of ['psh','menh','so','intake','price']) {
      await page.locator('#tab-'+tab).click();
      await page.locator('#screen-'+tab).waitFor({state:'visible'});
    }
    await page.locator('#tab-so').click();
    await page.locator('#screen-so').waitFor({state:'visible'});
    assert.equal(await page.locator('#screen-so a[href="/xuong-so/"]').count(),1,'The Sớ tab must open the Han-only workshop');
    await page.locator('#tab-intake').click();
    await page.locator('#screen-intake').waitFor({state:'visible'});
    assert.equal(await page.locator('#screen-intake a[href="/dat-dich-vu/"]').count(),1,'The intake tab must open the first-party form');
    await page.locator('#tab-price').click();
    await page.locator('#screen-price').waitFor({state:'visible'});
    assert.equal(await page.locator('#screen-price .price-item').count(),8,'The existing price tab must preserve all eight tiers');
    metrics=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    assert.ok(metrics.scroll<=metrics.client+1,'Price tab horizontal overflow at '+width+': '+JSON.stringify(metrics));

    await page.goto(base+'/xuong-so/',{waitUntil:'networkidle'});
    await page.locator('#generate').click();
    assert.match(await page.locator('#status').innerText(),/BLOCKED/u,'Public Xưởng Sớ must block non-approved content');
    assert.equal(await page.locator('#copy').isDisabled(),true);
    assert.equal(await page.locator('#print').isDisabled(),true);
    metrics=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    assert.ok(metrics.scroll<=metrics.client+1,'Han-only Sớ editor horizontal overflow at '+width+': '+JSON.stringify(metrics));

    await page.goto(base+'/minh-triet-phuong-dong/',{waitUntil:'networkidle'});
    assert.equal(await page.title(),'Minh Triết Phương Đông','The preserved legacy app alias must remain reachable');
    for (const path of ['/data/catalog/','/minh-triet-phuong-dong/tien-do.html']) {
      const response=await page.goto(base+path,{waitUntil:'networkidle'});
      assert.equal(response.status(),404,'Internal-only path must return 404: '+path+' at '+width);
    }
    assert.equal(errors.length,0,'Browser JS errors at width '+width+': '+errors.join('; '));
    if(width===390){
      await page.goto(base+'/',{waitUntil:'networkidle'});await page.screenshot({path:'test-artifacts/public-home-390.png',fullPage:true});
      await page.goto(base+'/xuong-so/',{waitUntil:'networkidle'});await page.screenshot({path:'test-artifacts/public-so-390.png',fullPage:true});
      await page.goto(base+'/bang-gia.html',{waitUntil:'networkidle'});await page.screenshot({path:'test-artifacts/public-pricing-390.png',fullPage:true});
    }
    await page.close();
  }
  console.log('PASS: approved five-tab classic UI, eight price tiers, first-party intake, Han-only sớ preview, preserved app alias, internal-path quarantine and no overflow/JS errors.');
} finally { await browser.close(); await new Promise(resolveClose=>server.close(resolveClose)); }
