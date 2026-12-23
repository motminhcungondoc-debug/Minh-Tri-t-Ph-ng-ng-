import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const port = Number(process.env.PORT || 4173);
const baseUrl = `http://127.0.0.1:${port}/preview-site/`;
const server = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], { stdio: 'ignore' });
const screens = ['home','understand','library','lookup','tools','modules','calligraphy','research','reading','digitize','profile'];
const failures = [];
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function waitForServer() {
  for (let i = 0; i < 40; i++) {
    try { const response = await fetch(baseUrl); const ready = response.ok; await response.arrayBuffer(); if (ready) return; } catch {}
    await wait(250);
  }
  throw new Error('Static preview server did not start.');
}
async function noHorizontalOverflow(page, width, screen) {
  const metrics = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    main: document.querySelector('.main')?.scrollWidth,
    offenders: [...document.querySelectorAll('body *')].map(el => {
      const r = el.getBoundingClientRect();
      return {tag:el.tagName,id:el.id,cls:String(el.className||'').slice(0,90),left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width),scroll:el.scrollWidth,client:el.clientWidth,text:(el.textContent||'').trim().slice(0,90)};
    }).filter(x => x.right > window.innerWidth + 1 || x.left < -1 || x.scroll > x.client + 2).slice(0,18)
  }));
  if (metrics.document > width + 1 || metrics.body > width + 1) {
    await page.screenshot({path:`test-artifacts/overflow-${width}-${screen}.png`,fullPage:true});
  }
  assert.ok(metrics.document <= width + 1, `Horizontal overflow at ${width}px on ${screen}: ${JSON.stringify(metrics)}`);
  assert.ok(metrics.body <= width + 1, `Body overflow at ${width}px on ${screen}: ${JSON.stringify(metrics)}`);
}

try {
  await waitForServer();
  await mkdir('test-artifacts', { recursive: true });
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [360, 390, 412]) {
      const context = await browser.newContext({
        viewport: { width, height: width === 360 ? 800 : width === 390 ? 844 : 915 },
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 2
      });
      const page = await context.newPage();
      const pageErrors = [];
      page.on('pageerror', error => pageErrors.push(error.message));
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.waitForFunction(() => document.querySelector('#lookupStatus')?.textContent.includes('mục chữ Hán mẫu'));
      await page.waitForFunction(() => { const statuses=[...document.querySelectorAll('.screen-status')]; return statuses.length===11 && statuses.every(el=>el.dataset.state==='ready'); }, { timeout: 20000 });
      await page.waitForFunction(() => [...document.querySelectorAll('[data-status-for]')].length === 11 && [...document.querySelectorAll('[data-status-for]')].every(node => node.dataset.state === 'ready'));
      assert.equal(await page.locator('#libraryGrid .card').count(), 27, 'Library should render the 27-domain catalog.');
      assert.equal(await page.locator('#algorithmRegistry .listrow').count(), 12, 'Tools should render all 12 algorithm records.');
      assert.equal(await page.locator('[data-status-for]').count(), 11);
      assert.equal(await page.title(), 'Minh Triết Phương Đông — Thư viện nghiên cứu');
      assert.equal(await page.locator('.bottom button[data-screen]').count(), 11);
      await noHorizontalOverflow(page, width, 'home');

      if (width === 390) {
        const han = await page.evaluate(() => ({
          glyphFont: getComputedStyle(document.querySelector('.glyph')).fontFamily,
          synthesis: getComputedStyle(document.querySelector('.glyph')).fontSynthesis,
          hanEntries: document.querySelector('#lookupStatus').textContent
        }));
        assert.ok(han.glyphFont.includes('Noto Serif CJK SC') && han.glyphFont.includes('Nom Na Tong') && han.glyphFont.includes('Han-Nom A') && han.glyphFont.includes('Han-Nom B'), 'Hán-Nôm font fallback chain is incomplete.');
        assert.ok(han.hanEntries.includes('mục chữ Hán mẫu'));

        for (const id of screens) {
          const navButton = page.locator(`.bottom button[data-screen="${id}"]`);
          await navButton.click();
          await page.waitForFunction(id => document.querySelector('.screen.active')?.id === id, id);
          assert.equal(await page.locator(`#${id}`).isVisible(), true, `Screen ${id} did not become visible.`);
          await noHorizontalOverflow(page, width, id);
          const box = await navButton.boundingBox();
          assert.ok(box && box.height >= 52, `Navigation touch target too short: ${id}`);
          await page.screenshot({ path: `test-artifacts/mobile-390-${id}.png`, fullPage: true });
        }

        // Home and cross-screen journeys.
        await page.locator('.bottom button[data-screen="home"]').click();
        await page.locator('[data-go="understand"]').first().click();
        assert.equal(await page.locator('#understand').isVisible(), true);
        await page.locator('[data-goal]').first().click();
        await page.locator('#answers button').first().click();
        await page.locator('#nextQuestion').click();
        assert.ok((await page.locator('#interviewDemo').innerText()).includes('Cảm ơn bạn đã chia sẻ'));

        // Search and separate Han / Han-Nom dictionaries.
        await page.locator('.bottom button[data-screen="lookup"]').click();
        await page.locator('#lookupQuery').fill('天');
        assert.ok((await page.locator('#lookupResults').innerText()).includes('thiên'));
        await page.locator('[data-dict="nom"]').click();
        await page.locator('#lookupQuery').fill('𡗶');
        assert.ok((await page.locator('#lookupResults').innerText()).includes('trời'));
        assert.ok((await page.locator('#lookupQueryCodepoints').innerText()).includes('U+215F6'));
        const nomFonts = await page.evaluate(() => ({
          hanaMinB: document.fonts.check('48px "HanaMin B Subset"', '𡗶'),
          hanaMinA: document.fonts.check('48px "HanaMin A Subset"', '天')
        }));
        assert.deepEqual(nomFonts, { hanaMinB: true, hanaMinA: true }, `Local Hanazono font subsets did not load: ${JSON.stringify(nomFonts)}`);
        const nomGlyph = await page.locator('#lookupResults .glyph').evaluate(el => ({ text: el.textContent.trim(), available: el.dataset.glyphAvailable }));
        assert.deepEqual(nomGlyph, { text: '𡗶', available: 'true' }, `HanaMin subset must render Nôm U+215F6 directly: ${JSON.stringify(nomGlyph)}`);
        assert.ok(!(await page.locator('#lookupResults .entry .meta').innerText()).includes('/'));
        await page.locator('#lookupQuery').fill('U+215F6');
        assert.ok((await page.locator('#lookupResults').innerText()).includes('trời'));
        assert.ok((await page.locator('#lookupQueryCodepoints').innerText()).includes('U+215F6'));
        await page.screenshot({ path: 'test-artifacts/mobile-390-lookup-nom.png', fullPage: true });

        // The library, calligraphy, timeline and reading modules are data-backed.
        await page.locator('.bottom button[data-screen="library"]').click();
        await page.locator('#searchModules').fill('Kinh Dịch');
        assert.equal(await page.locator('#libraryGrid .card:visible').count(), 1);
        await page.locator('.bottom button[data-screen="calligraphy"]').click();
        assert.equal(await page.locator('#calligraphyStyles button').count(), 4, 'The four primary calligraphy styles must be visible.');
        assert.equal(await page.locator('#calligraphyAdvancedStyles button').count(), 2, 'Running and wild cursive must remain available as advanced styles.');
        assert.deepEqual(await page.locator('#calligraphyStyles button').evaluateAll(nodes => nodes.map(node => node.dataset.style)), ['kaishu','caoshu','lishu','zhuanshu']);
        await page.locator('#calligraphyStyles button[data-style="lishu"]').click();
        assert.ok((await page.locator('#calligraphyStyleName').innerText()).includes('Lệ thư'));
        assert.equal(await page.locator('#calligraphyArtworks .card').count(), 2, 'Two museum artwork cards must render.');
        const artworkCards = await page.locator('#calligraphyArtworks .card').evaluateAll(cards => cards.map(card => ({
          image: card.querySelector('img')?.getAttribute('src') || '',
          alt: card.querySelector('img')?.getAttribute('alt') || '',
          title: card.querySelector('h3')?.textContent || '',
          link: card.querySelector('a')?.getAttribute('href') || '',
          text: card.innerText
        })));
        assert.ok(artworkCards.every(card => card.image.startsWith('https://collectionapi.metmuseum.org/') && card.link.startsWith('https://www.metmuseum.org/') && card.alt && card.title), 'Artwork cards must use official Met images, catalogue links and accessible alt text.');
        assert.ok(artworkCards.some(card => card.text.includes('1989.363.1') && card.text.includes('After Huaisu')));
        assert.ok(artworkCards.some(card => card.text.includes('1977.375.50a, b') && card.text.includes('Rubbing')));
        await page.waitForFunction(() => [...document.querySelectorAll('#calligraphyArtworks img')].every(img => img.complete && img.naturalWidth > 0), { timeout: 20000 });
        await page.screenshot({ path: 'test-artifacts/mobile-390-calligraphy-artworks.png', fullPage: true });
        await page.locator('.bottom button[data-screen="research"]').click();
        assert.ok(await page.locator('#ritualStages li').count() >= 8);
        assert.ok(await page.locator('#buddhismTimeline .timeline-item').count() >= 5);
        assert.ok(await page.locator('#christianityTimeline .timeline-item').count() >= 4);
        await page.locator('.bottom button[data-screen="reading"]').click();
        await page.locator('#readingSearch').fill('triết');
        assert.ok(await page.locator('#readingCategories .card').count() >= 1);

        // Digitization: local save, Nôm/Pinyin guard and JSON export.
        await page.locator('.bottom button[data-screen="digitize"]').click();
        await page.locator('#digitizeTitle').fill('Bản ghi kiểm thử Hán Nôm');
        await page.locator('#digitizeScript').selectOption('nom');
        assert.equal(await page.locator('#digitizePinyin').isDisabled(), true);
        await page.locator('#digitizeOriginal').fill('𡗶');
        await page.locator('#digitizeSource').fill('Bản ghi kiểm thử tự tạo');
        await page.locator('#classicalRecordForm button[type="submit"]').click();
        assert.ok((await page.locator('#digitizeStatus').innerText()).includes('Đã lưu hồ sơ'));
        assert.ok((await page.locator('#digitizeRecords').innerText()).includes('Bản ghi kiểm thử Hán Nôm'));
        const downloadPromise = page.waitForEvent('download');
        await page.locator('#digitizeExport').click();
        const download = await downloadPromise;
        assert.equal(download.suggestedFilename(), 'minh-triet-classical-records.json');

        await page.locator('.bottom button[data-screen="profile"]').click();
        assert.ok((await page.locator('#connectionStatus').innerText()).includes('kết nối mạng'));
        assert.equal(await page.locator('#installApp').isVisible(), false);

        // Verify the PWA can reopen its cached shell and dictionary data offline.
        await page.evaluate(async () => { await navigator.serviceWorker.ready; });
        await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller), { timeout: 15000 });
        await context.setOffline(true);
        await page.reload({ waitUntil: 'domcontentloaded' });
        await page.waitForFunction(() => document.querySelector('#lookupStatus')?.textContent.includes('mục chữ Hán mẫu'), { timeout: 10000 });
        await page.locator('.bottom button[data-screen="lookup"]').click();
        await page.locator('[data-dict="nom"]').click();
        await page.locator('#lookupQuery').fill('U+215F6');
        assert.ok((await page.locator('#lookupResults').innerText()).includes('trời'));
        const offlineNomGlyph = await page.locator('#lookupResults .glyph').evaluate(el => ({ text: el.textContent.trim(), available: el.dataset.glyphAvailable }));
        assert.deepEqual(offlineNomGlyph, { text: '𡗶', available: 'true' }, 'Bundled Nôm font must remain available offline');
        await page.locator('.bottom button[data-screen="profile"]').click();
        assert.ok((await page.locator('#connectionStatus').innerText()).includes('ngoại tuyến'));
        await context.setOffline(false);

        // Also test the primary PWA shell that contains the live interview and Can Chi engine.
        const mainPage = await context.newPage();
        const mainErrors = [], mainConsoleErrors = [], mainFailedRequests = [];
        mainPage.on('pageerror', error => mainErrors.push(error.message));
        mainPage.on('console', message => { if (message.type() === 'error') mainConsoleErrors.push(message.text()); });
        mainPage.on('requestfailed', request => mainFailedRequests.push(request.url() + ' — ' + (request.failure()?.errorText || 'failed')));
        await mainPage.goto(`http://127.0.0.1:${port}/minh-triet-phuong-dong/`, { waitUntil: 'domcontentloaded', timeout: 10000 });
        await mainPage.waitForFunction(() => {
          const count = document.querySelector('#moduleCount')?.textContent || '';
          return count.includes('lĩnh vực') || count.includes('Chưa nạp được kho dữ liệu');
        }, { timeout: 6000 }).catch(() => {});
        const moduleCountText = await mainPage.locator('#moduleCount').textContent().catch(() => null);
        assert.ok(moduleCountText?.includes('lĩnh vực'), `Primary app module catalogue failed to load: ${moduleCountText}; page errors: ${mainErrors.join('; ')}; console: ${mainConsoleErrors.join('; ')}; failed requests: ${mainFailedRequests.join('; ')}`);
        await noHorizontalOverflow(mainPage, width, 'primary-app-home');
        if (width === 390) await mainPage.screenshot({ path: 'test-artifacts/mobile-390-primary-home.png', fullPage: true });
        assert.ok(await mainPage.locator('#modules .module-card').count() >= 9);
        await mainPage.locator('#menuBtn').click();
        assert.ok((await mainPage.locator('#mtSidebar').getAttribute('class') || '').includes('open'));
        await mainPage.locator('#nav a[href="./?space=cong-cu-can-chi"]').click();
        await mainPage.waitForFunction(() => new URLSearchParams(location.search).get('space') === 'cong-cu-can-chi');
        assert.ok(!(await mainPage.locator('#mtSidebar').getAttribute('class') || '').includes('open'));
        await mainPage.locator('#canChiDate').fill('1990-01-01');
        await mainPage.locator('#canChiTime').fill('12:00');
        await mainPage.locator('#canChiForm button[type="submit"]').click();
        assert.ok((await mainPage.locator('#canChiResult').innerText()).includes('Can Chi ngày'));
        await noHorizontalOverflow(mainPage, width, 'primary-app-calendar');
        if (width === 390) await mainPage.screenshot({ path: 'test-artifacts/mobile-390-primary-calendar.png', fullPage: true });
        if (width === 390) {
          await mainPage.locator('#menuBtn').click();
          await mainPage.locator('#nav a[href="./?space=thau-hieu"]').click();
          await mainPage.waitForFunction(() => new URLSearchParams(location.search).get('space') === 'thau-hieu');
          await mainPage.locator('#interviewConsent').check();
          await mainPage.locator('#startInterview').click();
          await mainPage.locator('#questionMount .interview-question').waitFor({ state: 'visible' });
          assert.ok((await mainPage.locator('#interviewProgress').innerText()).includes('Câu hỏi'));
          await mainPage.screenshot({ path: 'test-artifacts/mobile-390-primary-interview.png', fullPage: true });
          await mainPage.locator('#skipQuestion').click();
          await mainPage.locator('#questionMount .interview-question').waitFor({ state: 'visible' });
        }
        if (width === 390) {
          // Founder acceptance: the Phật Số Học atlas must show real images and open real modules on mobile.
          await mainPage.locator('#menuBtn').click();
          await mainPage.locator('#nav a[href="./?space=phat-so-hoc"]').click();
          await mainPage.waitForFunction(() => new URLSearchParams(location.search).get('space') === 'phat-so-hoc');
          await mainPage.waitForFunction(() => document.querySelector('#pshModuleCount')?.textContent.includes('60 mô-đun'), { timeout: 10000 });
          assert.equal(await mainPage.locator('#pshModuleLibrary .psh-module-group').count(), 10, 'Profile atlas must render all 10 module families.');
          assert.equal(await mainPage.locator('#pshModuleLibrary .psh-module-card').count(), 60, 'Profile atlas must render all 60 independent modules.');
          const visualState = await mainPage.evaluate(() => ({
            coverImageLoaded: (document.querySelector('.psh-atlas-cover img')?.naturalWidth || 0) > 0,
            groupImagesLoaded: [...document.querySelectorAll('.psh-module-group-head img')].every(img => img.complete && img.naturalWidth > 0),
            dockPosition: getComputedStyle(document.querySelector('.mt-mobile-dock')).position,
            tocOpen: document.querySelector('.psh-toc-details')?.open
          }));
          assert.ok(visualState.coverImageLoaded && visualState.groupImagesLoaded, 'Profile illustrations must load as real image assets on mobile.');
          assert.equal(visualState.dockPosition, 'relative', 'Mobile navigation dock must not be fixed over the content.');
          assert.equal(visualState.tocOpen, false, 'Phật Số Học table of contents must start collapsed on mobile.');
          const firstModule = mainPage.locator('#pshModuleLibrary .psh-module-card').first();
          await firstModule.locator('summary').click();
          assert.equal(await firstModule.evaluate(el => el.open), true, 'Tapping a profile module must reveal its content.');
          await firstModule.locator('[data-module-select]').click();
          assert.equal(await firstModule.locator('[data-module-select]').getAttribute('aria-pressed'), 'true', 'Module selection must respond to tap.');
          await mainPage.locator('.psh-toc-details > summary').click();
          assert.equal(await mainPage.locator('.psh-toc-details').evaluate(el => el.open), true, 'Mobile table of contents must open on tap.');
          await noHorizontalOverflow(mainPage, width, 'primary-app-phat-so-hoc');
          await mainPage.screenshot({ path: 'test-artifacts/mobile-390-primary-phat-so-hoc.png', fullPage: true });
        }
        // Unified AI intake: inclusive profile, biometrics opt-in, life guidance and export.
        const intakePage = await context.newPage();
        const intakeErrors = [];
        intakePage.on('pageerror', error => intakeErrors.push(error.message));
        await intakePage.goto(`http://127.0.0.1:${port}/dist-public/bien-khao/bo-cong-cu-luan-giai.html`, { waitUntil: 'domcontentloaded' });
        await intakePage.locator('#question').waitFor({ state: 'visible' });
        await intakePage.locator('[name="domain"][value="tu_vi"]').check();
        await intakePage.locator('[name="domain"][value="sinh_trac_hoc"]').check();
        assert.equal(await intakePage.locator('#identityPanel').isVisible(), true);
        assert.equal(await intakePage.locator('#faceVoicePanel').isVisible(), true);
        assert.equal(await intakePage.locator('#bodyPanel').isVisible(), true);
        assert.equal(await intakePage.locator('#bioPanel').isVisible(), true);
        await intakePage.locator('#genderIdentity').selectOption('trans_man');
        await intakePage.locator('#genderExpression').selectOption('masculine');
        await intakePage.locator('#transitionStatus').selectOption('social_transition');
        await intakePage.locator('#relationshipRole').selectOption('top');
        await intakePage.locator('#heightCm').fill('170');
        await intakePage.locator('#weightKg').fill('65');
        await intakePage.locator('#leftHand').selectOption('loop');
        await intakePage.locator('#rightHand').selectOption('whorl');
        await intakePage.locator('#lifeStage').fill('Đang định hướng nghề nghiệp');
        await intakePage.locator('#goal7').fill('Hoàn thành một việc nhỏ');
        await intakePage.locator('#readingPeriod').selectOption('month');
        await intakePage.locator('#question').fill('Tôi muốn tìm điểm mạnh và hướng nghề nghiệp phù hợp.');
        await intakePage.locator('#bioConsent').check();
        await intakePage.locator('#localConsent').check();
        await intakePage.locator('#intake button[type="submit"]').click();
        const packetText = await intakePage.locator('#output').innerText();
        assert.ok(packetText.includes('"gender_identity": "trans_man"'));
        assert.ok(packetText.includes('"relationship_role": "top"'));
        assert.ok(packetText.includes('"height_cm": 170'));
        assert.ok(packetText.includes('"period": "month"'));
        assert.ok(packetText.includes('NOT_IMPLEMENTED_NO_RAW_MEDIA_COLLECTED'));
        await noHorizontalOverflow(intakePage, width, 'unified-ai-intake');
        if (width === 390) await intakePage.screenshot({ path: 'test-artifacts/mobile-390-unified-ai-intake.png', fullPage: true });
        const intakeDownloadPromise = intakePage.waitForEvent('download');
        await intakePage.locator('#downloadBtn').click();
        const intakeDownload = await intakeDownloadPromise;
        assert.equal(intakeDownload.suggestedFilename(), 'minh-triet-reading-intake.json');
        assert.deepEqual(intakeErrors, [], `Unified intake JavaScript errors: ${intakeErrors.join('; ')}`);
        await intakePage.close();

        assert.deepEqual(mainErrors, [], `Primary app JavaScript errors: ${mainErrors.join('; ')}`);
        await mainPage.close();
        assert.deepEqual(pageErrors, [], `Browser JavaScript errors: ${pageErrors.join('; ')}`);
      } else {
        await page.screenshot({ path: `test-artifacts/mobile-${width}-home.png`, fullPage: true });
        // Verify all 11 navigation targets at the narrower and wider device widths.
        for (const id of screens) {
          await page.locator(`.bottom button[data-screen="${id}"]`).click();
          await page.waitForFunction(id => document.querySelector('.screen.active')?.id === id, id);
          await noHorizontalOverflow(page, width, id);
        }
      }
      assert.deepEqual(pageErrors, [], `Browser JavaScript errors at ${width}px: ${pageErrors.join('; ')}`);
      await context.close();
      console.log(`PASS mobile viewport ${width}px — 11 screens, no horizontal overflow.`);
    }
    console.log('PASS: mobile UI interactions, Hán/Nôm lookup, reading, calligraphy, ritual research, local digitization and JSON export.');
  } finally {
    await browser.close();
  }
} finally {
  server.kill('SIGTERM');
}
