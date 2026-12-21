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
    assert.equal(await page.locator('.card').count(),3);
    let metrics=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    assert.ok(metrics.scroll<=metrics.client+1,'Homepage horizontal overflow at '+width+': '+JSON.stringify(metrics));
    await page.goto(base+'/phong-thuy/',{waitUntil:'networkidle'});
    assert.match(await page.title(),/Phong Thủy/u);
    await page.locator('#p-name').fill('Hồ sơ thử nghiệm');
    await page.locator('#profile-form button[type="submit"]').click();
    assert.ok(await page.locator('#m-floors').innerText().then(t=>t==='2'));
    await page.locator('#rotate-house').click();
    assert.ok(await page.locator('.house').getAttribute('style').then(s=>s.includes('rotateY')));
    await page.locator('[data-tab="survey"]').click();
    await page.locator('#bearing').fill('90');
    await page.locator('#apply-bearing').click();
    assert.equal(await page.locator('#dir-name').innerText(),'ĐÔNG');
    await page.locator('#floor-select').selectOption('2');
    await page.locator('#room-length').fill('4');
    await page.locator('#room-width').fill('3');
    await page.locator('#save-room').click();
    assert.match(await page.locator('#room-area').innerText(),/12\.00 m²/u);
    await page.locator('[data-tab="report"]').click();
    assert.ok(await page.locator('#report').innerText().then(t=>t.includes('12 m²')));
    await page.locator('[data-tab="owner"]').click();
    await page.locator('#consent-save').check();
    await page.locator('#profile-form button[type="submit"]').click();
    assert.ok(await page.evaluate(()=>localStorage.getItem('mt-phong-thuy-v1')!==null));
    await page.locator('#clear').click();
    assert.ok(await page.evaluate(()=>localStorage.getItem('mt-phong-thuy-v1')===null));
    metrics=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    assert.ok(metrics.scroll<=metrics.client+1,'Phong Thuy horizontal overflow at '+width+': '+JSON.stringify(metrics));
    if(width===390)await page.screenshot({path:'test-artifacts/phong-thuy-390.png',fullPage:true});
    assert.equal(errors.length,0,'Phong Thuy JS errors at width '+width+': '+errors.join('; '));
    await page.goto(base+'/',{waitUntil:'networkidle'});
    await page.locator('a[href="/bang-gia.html"]').click();
    await page.waitForURL('**/bang-gia.html');
    assert.equal(await page.locator('.offer').count(),8);
    assert.equal(await page.locator('.offer a[href="/dat-dich-vu/"]').count(),8);
    metrics=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    assert.ok(metrics.scroll<=metrics.client+1,'Pricing horizontal overflow at '+width+': '+JSON.stringify(metrics));
    await page.goto(base+'/dat-dich-vu/',{waitUntil:'networkidle'});
    assert.match(await page.locator('h1').innerText(),/Bạn muốn bắt đầu ở không gian nào/u);
    assert.equal(await page.locator('#screen .choice').count(),4);
    await page.locator('#screen .choice').filter({hasText:'Mệnh Lý & Phật Số Học'}).click();
    await page.locator('#next').click();
    assert.match(await page.locator('h1').innerText(),/Bạn đang muốn soi chiếu vấn đề nào/u);
    await page.locator('#answer').fill('Tôi muốn cân nhắc thay đổi công việc.');
    await page.locator('#next').click();
    await page.locator('#answer').fill('Giáo dục');
    await page.locator('#next').click();
    await page.locator('#screen .choice').filter({hasText:'Phân vân trước lựa chọn'}).click();
    await page.locator('#next').click();
    await page.locator('#answer').fill('Khách thử nghiệm');
    await page.locator('#next').click();
    await page.locator('#next').click();
    await page.locator('.tier[data-value="t1"]').click();
    await page.locator('#next').click();
    assert.match(await page.locator('h1').innerText(),/Đơn của bạn đã sẵn sàng/u);
    metrics=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    assert.ok(metrics.scroll<=metrics.client+1,'Intake horizontal overflow at '+width+': '+JSON.stringify(metrics));
    await page.goto(base+'/xuong-so/',{waitUntil:'networkidle'});
    await page.locator('#owner').fill('Nguyễn Văn An');
    await page.locator('#ritualDate').fill('2026-12-20');
    await page.locator('#ritualTime').fill('09:00');
    await page.locator('#generate').click();
    assert.ok(await page.locator('#doc').innerText().then(t=>t.includes('Can Chi ngày')));
    assert.equal(await page.locator('#print').isEnabled(),true);
    await page.goto(base+'/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html',{waitUntil:'networkidle'});
    assert.match(await page.locator('h1').innerText(),/Kinh Dịch và Triết học ra quyết định/u);
    for (const path of ['/minh-triet-phuong-dong/','/data/catalog/','/minh-triet-phuong-dong/tien-do.html']) {
      const response = await page.goto(base + path, {waitUntil:'networkidle'});
      assert.equal(response.status(),404,'Quarantined public path must return 404: '+path+' at '+width);
    }
    assert.equal(errors.length,0,'Browser JS errors at width '+width+': '+errors.join('; '));
    if(width===390){
      await page.goto(base+'/',{waitUntil:'networkidle'});await page.screenshot({path:'test-artifacts/public-home-390.png',fullPage:true});
      await page.goto(base+'/bang-gia.html',{waitUntil:'networkidle'});await page.screenshot({path:'test-artifacts/public-pricing-390.png',fullPage:true});
      await page.goto(base+'/dat-dich-vu/',{waitUntil:'networkidle'});await page.screenshot({path:'test-artifacts/public-intake-390.png',fullPage:true});
    }
    await page.close();
  }
  console.log('PASS: desktop and 360/390/412px customer homepage, pricing, one-question intake, Sớ PDF preview and biographical essay; no overflow or JS errors.');
} finally { await browser.close(); await new Promise(resolveClose=>server.close(resolveClose)); }
