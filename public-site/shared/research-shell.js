(()=>{'use strict';
const main=document.querySelector('.research-layout main');
const sidebar=document.querySelector('.research-sidebar');
if(!main||!sidebar)return;
const sections=[...main.querySelectorAll(':scope > .section')];
if(!sections.length)return;
const nav=document.getElementById('rsSectionNav');
const labels=sections.map((s,i)=>{const h=s.querySelector('h2');return (h?.textContent||('Chuyên mục '+(i+1))).replace(/\s+/g,' ').trim()});
sections.forEach((s,i)=>{if(!s.id)s.id='research-section-'+String(i+1).padStart(2,'0')});
nav.innerHTML=sections.map((s,i)=>'<a href="#'+s.id+'" data-rs-index="'+i+'"><span>'+String(i+1).padStart(2,'0')+'</span><b>'+labels[i].replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))+'</b></a>').join('');
const links=[...nav.querySelectorAll('a')],count=document.getElementById('rsSectionCount');
let active=0;
const backdrop=document.querySelector('.rs-backdrop');
const menuButtons=[...document.querySelectorAll('[data-rs-menu]')];
const closeButton=document.querySelector('[data-rs-close]');
function setMenu(open){const wasOpen=document.body.classList.contains('rs-menu-open');document.body.classList.toggle('rs-menu-open',open);if(backdrop)backdrop.hidden=!open;menuButtons.forEach(b=>b.setAttribute('aria-expanded',String(open)));if(open&&closeButton)closeButton.focus();else if(!open&&wasOpen&&menuButtons[0]&&menuButtons[0].getClientRects().length)menuButtons[0].focus({preventScroll:true})}
function show(index,update=true){active=Math.max(0,Math.min(sections.length-1,index));sections.forEach((s,i)=>s.hidden=i!==active);links.forEach((a,i)=>{if(i===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});if(count)count.textContent=(active+1)+' / '+sections.length+' · '+labels[active];const prev=document.querySelector('[data-rs-prev]'),next=document.querySelector('[data-rs-next]');if(prev)prev.disabled=active===0;if(next)next.disabled=active===sections.length-1;if(update){history.pushState({section:active},'','#'+sections[active].id);window.scrollTo({top:0,behavior:'auto'})}setMenu(false)}
links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();show(Number(a.dataset.rsIndex))}));
menuButtons.forEach(b=>b.addEventListener('click',()=>setMenu(!document.body.classList.contains('rs-menu-open'))));
document.querySelectorAll('[data-rs-close]').forEach(b=>b.addEventListener('click',()=>setMenu(false)));
document.querySelectorAll('[data-rs-prev]').forEach(b=>b.addEventListener('click',()=>show(active-1)));
document.querySelectorAll('[data-rs-next]').forEach(b=>b.addEventListener('click',()=>show(active+1)));
document.querySelectorAll('[data-rs-top]').forEach(b=>b.addEventListener('click',()=>{window.scrollTo({top:0,behavior:'smooth'});setMenu(false)}));
window.addEventListener('popstate',()=>{const idx=sections.findIndex(s=>'#'+s.id===location.hash);if(idx>=0)show(idx,false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const initial=location.hash?sections.findIndex(s=>'#'+s.id===location.hash):0;
show(initial>=0?initial:0,false);
})();

/* Touch gestures: move between focused research pages without a long scroll. */
(()=>{const main=document.querySelector('.research-layout main');if(!main)return;let start=null;
main.addEventListener('touchstart',e=>{const t=e.changedTouches?.[0];if(!t||e.target.closest('input,textarea,select,button,a,[contenteditable="true"]')){start=null;return;}start={x:t.clientX,y:t.clientY};},{passive:true});
main.addEventListener('touchend',e=>{if(!start)return;const t=e.changedTouches?.[0],dx=t.clientX-start.x,dy=t.clientY-start.y;start=null;if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.25)return;const button=document.querySelector(dx<0?'[data-rs-next]':'[data-rs-prev]');if(button&&!button.disabled)button.click();},{passive:true});
})();
