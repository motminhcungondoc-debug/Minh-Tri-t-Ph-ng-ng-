(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const cards=$$('.ed-card');
const search=$('#edSearch');
const categoryButtons=$$('.ed-category-menu button');
const categoryLabel=$('#edCategoryLabel');
let activeCategory='all';
function filterCards(){const q=(search?.value||'').trim().toLocaleLowerCase('vi');let count=0;cards.forEach(card=>{const hay=(card.dataset.search||card.innerText).toLocaleLowerCase('vi');const ok=(activeCategory==='all'||card.dataset.category===activeCategory)&&(!q||hay.includes(q));card.hidden=!ok;if(ok)count++});const empty=$('#edNoResults');if(empty)empty.hidden=count>0}
categoryButtons.forEach(btn=>btn.addEventListener('click',()=>{activeCategory=btn.dataset.category||'all';if(categoryLabel)categoryLabel.textContent=btn.textContent;const d=$('#edCategoryDetails');if(d)d.open=false;filterCards()}));
search?.addEventListener('input',filterCards);
const audioButtons=$$('[data-ed-audio]');
let audioCtx=null, timer=null, step=0, mode='piano';
function note(freq,when,duration,kind){if(!audioCtx)return;const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();const overtone=audioCtx.createOscillator(),g2=audioCtx.createGain();osc.type=kind==='bell'?'sine':'triangle';osc.frequency.setValueAtTime(freq,when);gain.gain.setValueAtTime(.0001,when);gain.gain.exponentialRampToValueAtTime(kind==='bell'?.035:.018,when+.025);gain.gain.exponentialRampToValueAtTime(.0001,when+duration);osc.connect(gain);gain.connect(audioCtx.destination);osc.start(when);osc.stop(when+duration+.04);if(kind==='bell'){overtone.type='sine';overtone.frequency.setValueAtTime(freq*2.01,when);g2.gain.setValueAtTime(.0001,when);g2.gain.exponentialRampToValueAtTime(.009,when+.02);g2.gain.exponentialRampToValueAtTime(.0001,when+duration*.75);overtone.connect(g2);g2.connect(audioCtx.destination);overtone.start(when);overtone.stop(when+duration)}}
const motifs=[[261.63,329.63,392,523.25],[293.66,349.23,440,587.33],[246.94,329.63,369.99,493.88]];
function playMotif(){if(!audioCtx)return;const now=audioCtx.currentTime+.06;const seq=motifs[step%motifs.length];seq.forEach((f,i)=>note(f,now+i*.72,mode==='bell'?2.4:1.05,mode));step++}
function stopAudio(){if(timer){clearInterval(timer);timer=null}if(audioCtx){audioCtx.close().catch(()=>{});audioCtx=null}audioButtons.forEach(b=>{b.setAttribute('aria-pressed','false');b.textContent='♫ Nhạc nền: Tắt'})}
async function toggleAudio(){if(audioCtx){stopAudio();return}const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audioCtx=new AC();if(audioCtx.state==='suspended')await audioCtx.resume();step=0;playMotif();timer=setInterval(playMotif,5200);audioButtons.forEach(b=>{b.setAttribute('aria-pressed','true');b.textContent='♫ Nhạc nền: Bật · chạm để tắt'})}
audioButtons.forEach(b=>b.addEventListener('click',toggleAudio));
const modeSelect=$('#edAudioMode');modeSelect?.addEventListener('change',()=>{mode=modeSelect.value;if(audioCtx){stopAudio();toggleAudio()}});
const printButtons=$$('[data-ed-print]');printButtons.forEach(b=>b.addEventListener('click',()=>window.print()));
if(!document.body.classList.contains('ed-home')&&!$('.ed-reading-cover')){
 const path=location.pathname;
 const covers=[
  {match:'phat-so-hoc',src:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Buddha_statue.jpg/960px-Buddha_statue.jpg',alt:'Tượng Phật trong không gian tĩnh lặng',credit:'Ảnh minh họa · Wikimedia Commons'},
  {match:'triet-hoc-hien-sinh',src:'https://images.metmuseum.org/CRDImages/as/original/DP154491.jpg',alt:'Tranh sơn thủy cổ phương Đông',credit:'Tranh phong cảnh · The Metropolitan Museum of Art'},
  {match:'tu-vi-dau-so',src:'https://ids.si.edu/ids/deliveryService?id=CHSDM-D026CD3425A82-000001',alt:'Trang thư pháp Hán tự cổ',credit:'Tư liệu thư pháp · Smithsonian Institution'},
  {match:'bat-tu-tu-tru',src:'https://theme.npm.edu.tw/exh107/uptheriver/common/images/selection/3/3-4/205-23-min.jpg',alt:'Bút tích thư pháp Hán tự',credit:'Tư liệu thư pháp · National Palace Museum'},
  {match:'cac-truong-phai-phong-thuy',src:'https://images.metmuseum.org/CRDImages/as/original/DP165245.jpg',alt:'Tranh sơn thủy cổ với núi non và địa thế',credit:'Tranh phong cảnh · The Metropolitan Museum of Art'}
 ];
 const cover=covers.find(x=>path.includes(x.match));
 if(cover){const figure=document.createElement('figure');figure.className='ed-reading-cover';const img=document.createElement('img');img.src=cover.src;img.alt=cover.alt;img.loading='eager';img.decoding='async';const cap=document.createElement('figcaption');cap.textContent=cover.credit+' · Hình minh họa chủ đề, không phải chứng cứ cho nội dung bài.';figure.append(img,cap);const top=$('.top');if(top)top.insertAdjacentElement('afterend',figure)}
}
if(!$('.ed-toolsbar')&&!document.body.classList.contains('ed-home')){const top=$('.top');if(top){const bar=document.createElement('div');bar.className='ed-toolsbar';bar.innerHTML='<span>GÓC ĐỌC NGHIÊN CỨU · CÓ THỂ IN HOẶC LƯU PDF</span><div><button type="button" data-ed-print>In / Lưu PDF</button> <button type="button" data-ed-audio aria-pressed="false">♫ Nhạc nền: Tắt</button> <select class="ed-select" id="edAudioMode" aria-label="Chọn âm thanh"><option value="piano">Piano nhẹ</option><option value="bell">Chuông thiền</option></select></div>';top.insertAdjacentElement('afterend',bar);bar.querySelector('[data-ed-print]').addEventListener('click',()=>window.print());const dynamicAudio=bar.querySelector('[data-ed-audio]');audioButtons.push(dynamicAudio);dynamicAudio.addEventListener('click',toggleAudio);bar.querySelector('#edAudioMode').addEventListener('change',e=>{mode=e.target.value;if(audioCtx){stopAudio();toggleAudio()}})}}
window.addEventListener('pagehide',stopAudio);
})();
