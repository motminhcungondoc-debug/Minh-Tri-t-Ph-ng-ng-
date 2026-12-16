(() => {
  'use strict';
  const config = window.MINH_TRIET_AD_CONFIG;
  if (!config || !Array.isArray(config.allowedPaths)) return;

  const path = window.location.pathname.replace(/\\/+/g, '/');
  const allowed = new Set(config.allowedPaths);
  // Defense in depth: a route must be explicitly allowlisted AND mark itself as a free reading page.
  if (!allowed.has(path) || !document.querySelector('[data-free-reading-page="true"]')) return;

  const slots = [...document.querySelectorAll('[data-ad-slot]')];
  if (!slots.length) return;
  const validPublisher = /^ca-pub-\\d+$/.test(config.publisherId || '');
  let adsensePromise;

  const loadAdsense = () => {
    if (!adsensePromise) {
      adsensePromise = new Promise((resolve, reject) => {
        const existing = document.querySelector('script[data-mt-adsense]');
        if (existing) { resolve(); return; }
        const script = document.createElement('script');
        script.async = true;
        script.crossOrigin = 'anonymous';
        script.dataset.mtAdsense = 'true';
        script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(config.publisherId);
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }
    return adsensePromise;
  };

  const runAdsterraBanner = (host) => {
    const code = String(config.adsterraBannerCode || '').trim();
    if (!code || /pop.?under|social.?bar|interstitial|smart.?link|window\\.open/i.test(code)) return false;
    const template = document.createElement('template');
    template.innerHTML = code;
    const fragment = template.content;
    // Recreate scripts so a pasted, publisher-issued banner tag can execute.
    [...fragment.querySelectorAll('script')].forEach(oldScript => {
      const script = document.createElement('script');
      [...oldScript.attributes].forEach(attr => script.setAttribute(attr.name, attr.value));
      script.textContent = oldScript.textContent;
      oldScript.replaceWith(script);
    });
    host.appendChild(fragment);
    return true;
  };

  slots.forEach(async slot => {
    const position = slot.dataset.adSlot;
    if (!['mid', 'end'].includes(position)) return;
    const host = document.createElement('section');
    host.className = 'mt-ad-slot';
    host.setAttribute('aria-label', 'Quảng cáo');
    host.innerHTML = '<span class="mt-ad-label">Quảng cáo</span><div class="mt-ad-content"></div>';
    const content = host.querySelector('.mt-ad-content');
    let active = false;

    if (config.provider === 'adsense' && validPublisher && /^\\d+$/.test(config.adsenseSlots?.[position] || '')) {
      try {
        const ad = document.createElement('ins');
        ad.className = 'adsbygoogle';
        ad.style.display = 'block';
        ad.style.width = '100%';
        ad.dataset.adClient = config.publisherId;
        ad.dataset.adSlot = config.adsenseSlots[position];
        ad.dataset.adFormat = 'auto';
        ad.dataset.fullWidthResponsive = 'true';
        content.appendChild(ad);
        await loadAdsense();
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        active = true;
      } catch { content.replaceChildren(); }
    } else if (config.provider === 'adsterra') {
      active = runAdsterraBanner(content);
    }

    if (active) {
      slot.replaceWith(host);
    } else {
      slot.remove();
    }
  });

  const style = document.createElement('style');
  style.textContent = '.mt-ad-slot{display:block;clear:both;width:100%;max-width:100%;margin:28px auto;padding:10px 0;text-align:center;overflow:hidden;contain:layout paint}.mt-ad-label{display:block;margin:0 0 7px;color:#73766f;font-size:11px;line-height:1.3;font-weight:600}.mt-ad-content{width:100%;max-width:100%;min-width:0;overflow:hidden}.mt-ad-content ins,.mt-ad-content iframe,.mt-ad-content img{max-width:100%!important}.mt-ad-content iframe{display:block;margin-inline:auto}';
  document.head.appendChild(style);
})();
