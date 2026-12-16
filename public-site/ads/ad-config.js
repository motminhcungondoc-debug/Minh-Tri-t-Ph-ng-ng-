/* Public configuration: only classic banner units are supported. Keep disabled until a Publisher account is approved. */
window.MINH_TRIET_AD_CONFIG = Object.freeze({
  provider: 'disabled', // 'disabled' | 'adsense' | 'adsterra'
  publisherId: 'ca-pub-REPLACE_WITH_PUBLISHER_ID',
  adsenseSlots: Object.freeze({
    mid: 'REPLACE_WITH_MID_ARTICLE_SLOT_ID',
    end: 'REPLACE_WITH_END_ARTICLE_SLOT_ID'
  }),
  // Paste ONLY the classic Adsterra Banner unit code here. Never use Popunder, Social Bar, Interstitial or Smartlink code.
  adsterraBannerCode: '',
  // Exact public reading routes only. Add a Kinh Dịch route here only after that page is part of the approved public build.
  allowedPaths: Object.freeze([
    '/ban-doc-mau/phat-so-hoc-001.html',
    '/tra-cuu-kinh-dich/',
    '/tra-cuu-kinh-dich/index.html',
    '/kinh-dich/'
  ])
});
