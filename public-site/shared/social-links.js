(()=>{'use strict';
const allowed={tiktok:['tiktok.com','www.tiktok.com'],youtube:['youtube.com','www.youtube.com','youtu.be'],facebook:['facebook.com','www.facebook.com','fb.watch'],zalo:['zalo.me','oa.zalo.me']};
const labels={tiktok:'TikTok',youtube:'YouTube',facebook:'Facebook',zalo:'Zalo'};
fetch('/shared/social-channels.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(data=>{
 if(!data||!data.channels)return;
 const links=[];
 for(const key of Object.keys(allowed)){
  const raw=data.channels[key]&&data.channels[key].url;
  if(typeof raw!=='string'||!raw.trim())continue;
  try{const u=new URL(raw);if(u.protocol==='https:'&&allowed[key].includes(u.hostname.toLowerCase()))links.push({label:labels[key],url:u.href})}catch(_){}
 }
 if(!links.length)return;
 const style=document.createElement('style');
 style.textContent='.mt-social-links{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:9px;padding:16px 20px;margin:18px auto;border:1px solid #d8cebb;border-radius:14px;background:#f3eee3;color:#756d60;font:700 10px/1.6 system-ui,sans-serif;letter-spacing:.12em}.mt-social-links a{padding:8px 13px;border:1px solid #c9bea8;border-radius:999px;color:#304b3a;text-decoration:none;font-size:12px;letter-spacing:0}.mt-social-links a:hover{background:#304b3a;color:#fffaf0}';
 document.head.append(style);
 const nav=document.createElement('nav');nav.className='mt-social-links';nav.setAttribute('aria-label','Kênh chính thức Minh Triết Phương Đông');
 const title=document.createElement('span');title.textContent='THEO DÕI MINH TRIẾT';nav.append(title);
 links.forEach(item=>{const a=document.createElement('a');a.href=item.url;a.textContent=item.label;a.target='_blank';a.rel='noopener noreferrer';nav.append(a)});
 const footer=document.querySelector('footer');if(footer)footer.insertAdjacentElement('beforebegin',nav);else document.body.append(nav);
}).catch(()=>{});
})();
