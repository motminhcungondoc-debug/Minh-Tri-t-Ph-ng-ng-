import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('dist-public');
await mkdir('test-artifacts', {recursive:true});
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.webmanifest':'application/manifest+json','.svg':'image/svg+xml'};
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
    assert.equal(await page.locator('.tab').count(),5,'Approved classic home must retain its five original tabs');
    assert.equal(await page.locator('.tab[aria-selected="true"]').count(),1);
    let metrics=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    assert.ok(metrics.scroll<=metrics.client+1,'Homepage horizontal overflow at '+width+': '+JSON.stringify(metrics));

    await page.locator('#tab-intake').click();
    await page.locator('#screen-intake').waitFor({state:'visible'});
    assert.ok(await page.locator('#screen-intake a[href^="/tro-ly/"]').count()>=1,'Intake screen must link to the internal AI assistant');
    await page.locator('#tab-so').click();
    await page.locator('#screen-so').waitFor({state:'visible'});
    assert.ok(await page.locator('#screen-so a[href^="/tro-ly/?module=han_nom"]').count()>=1,'Sớ screen must deep-link to the Han-text assistant');
    await page.locator('#tab-price').click();
    await page.locator('#screen-price').waitFor({state:'visible'});
    assert.equal(await page.locator('#screen-price .price-item').count(),8,'The existing price tab must show all eight tiers');
    await page.goto(base+'/bang-gia.html',{waitUntil:'networkidle'});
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
    await page.locator('#birthdate').fill('1985-04-12');
    await page.locator('#birthtime').fill('09:00');
    await page.locator('#next').click();
    await page.locator('.tier[data-value="t1"]').click();
    await page.locator('#next').click();
    assert.match(await page.locator('h1').innerText(),/Đơn của bạn đã sẵn sàng/u);
    assert.equal(await page.locator('#send').isDisabled(),true,'Order copy requires explicit consent');
    await page.locator('#consent').check();
    assert.equal(await page.locator('#send').isEnabled(),true);
    metrics=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    assert.ok(metrics.scroll<=metrics.client+1,'Intake horizontal overflow at '+width+': '+JSON.stringify(metrics));

    await page.goto(base+'/xuong-so/',{waitUntil:'networkidle'});
    assert.match(await page.locator('h1').innerText(),/Biên tập lòng sớ Hán văn/u);
    await page.locator('#hanText').fill('謹疏\n伏願明理行善，家門和順，長幼康寧。');
    await page.locator('#generate').click();
    assert.match(await page.locator('#doc').innerText(),/謹疏/u);
    assert.equal(await page.locator('#copy').isEnabled(),true);
    assert.equal(await page.locator('#print').isDisabled(),true,'Public official printing must stay locked pending internal review');
    await page.locator('#hanText').fill('Kính dâng Tam Bảo, cúi xin chứng giám.');
    await page.locator('#generate').click();
    assert.match(await page.locator('#status').innerText(),/BLOCKED/u);
    assert.equal(await page.locator('#copy').isDisabled(),true);
    assert.equal(await page.locator('#print').isDisabled(),true);
    metrics=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    assert.ok(metrics.scroll<=metrics.client+1,'Han-only sớ editor horizontal overflow at '+width+': '+JSON.stringify(metrics));

    await page.goto(base+'/tro-ly/?module=han_nom&task=draft_new_han_text',{waitUntil:'networkidle'});
    assert.match(await page.locator('#aiModeLabel').innerText(),/Biên tập Hán văn/u);
    assert.match(await page.locator('#aiStatus').innerText(),/AI chưa được kích hoạt/u);
    assert.equal(await page.locator('#sendButton').isDisabled(),true,'AI send must remain disabled until the server endpoint is configured');
    metrics=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    assert.ok(metrics.scroll<=metrics.client+1,'AI assistant horizontal overflow at '+width+': '+JSON.stringify(metrics));

    await page.goto(base+'/bien-khao/kinh-dich-va-triet-hoc-ra-quyet-dinh.html',{waitUntil:'networkidle'});
    assert.match(await page.locator('h1').innerText(),/Kinh Dịch và Triết học ra quyết định/u);
    const aliasResponse = await page.goto(base+'/minh-triet-phuong-dong/',{waitUntil:'networkidle'});
    assert.equal(aliasResponse.status(),200,'The preserved legacy app alias must remain reachable at '+width);
    assert.match(await page.title(),/Minh Triết/u,'The legacy app alias must serve the approved app shell');
    for (const path of ['/data/catalog/','/minh-triet-phuong-dong/tien-do.html']) {
      const response = await page.goto(base + path, {waitUntil:'networkidle'});
      assert.equal(response.status(),404,'Internal-only path must return 404: '+path+' at '+width);
    }
    assert.equal(errors.length,0,'Browser JS errors at width '+width+': '+errors.join('; '));
    if(width===390){
      await page.goto(base+'/',{waitUntil:'networkidle'});await page.screenshot({path:'test-artifacts/public-home-390.png',fullPage:true});
      await page.goto(base+'/bang-gia.html',{waitUntil:'networkidle'});await page.screenshot({path:'test-artifacts/public-pricing-390.png',fullPage:true});
      await page.goto(base+'/dat-dich-vu/',{waitUntil:'networkidle'});await page.screenshot({path:'test-artifacts/public-intake-390.png',fullPage:true});
      await page.goto(base+'/xuong-so/',{waitUntil:'networkidle'});await page.screenshot({path:'test-artifacts/public-so-390.png',fullPage:true});
      await page.goto(base+'/tro-ly/',{waitUntil:'networkidle'});await page.screenshot({path:'test-artifacts/public-ai-390.png',fullPage:true});
    }
    await page.close();
  }
  console.log('PASS: approved five-tab classic UI, pricing, consent-based intake, Han-only sớ preview, disabled-until-configured AI assistant and research essay; no overflow or JS errors.');
} finally { await browser.close(); await new Promise(resolveClose=>server.close(resolveClose)); }
