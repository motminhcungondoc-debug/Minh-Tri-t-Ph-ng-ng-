/* Compact the public ritual catalogue without deleting source material. */
(function(){
  const body=document.body;
  if(!document.querySelector('.atlas-wrap'))return;
  body.classList.add('ritual-library');
  const norm=s=>String(s||'').toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').trim();
  const sections=Array.from(document.querySelectorAll('main.atlas-wrap>.atlas-section'));
  const editorialHints=['doc danh muc nhu the nao','quy trinh xuat ban','nguon doi chieu','tu lieu chua cao linh','phuong phap bien muc'];
  sections.forEach(section=>{
    const h=section.querySelector(':scope>h2');
    if(!h)return;
    const title=norm(h.textContent);
    if(editorialHints.some(k=>title.includes(k))){
      section.classList.add('ritual-editorial');
      const bodyWrap=document.createElement('div');
      bodyWrap.className='ritual-editorial-body';
      Array.from(section.children).filter(el=>el!==h).forEach(el=>bodyWrap.append(el));
      const details=document.createElement('details');
      details.className='ritual-extra ritual-editorial-toggle';
      const summary=document.createElement('summary');
      summary.textContent='Thông tin biên tập và căn cứ nghiên cứu';
      const content=document.createElement('div');
      content.className='ritual-extra-content';
      content.append(bodyWrap);
      details.append(summary,content);
      section.append(details);
    }
    const lead=section.querySelector(':scope>.atlas-lead');
    if(lead && lead.textContent.trim().length>180){
      const details=document.createElement('details');
      details.className='ritual-extra';
      const summary=document.createElement('summary');
      summary.textContent='Giới thiệu nhóm nghi lễ';
      const content=document.createElement('div');
      content.className='ritual-extra-content';
      content.append(lead.cloneNode(true));
      details.append(summary,content);
      lead.replaceWith(details);
    }
    section.querySelectorAll(':scope>.atlas-grid>.atlas-card').forEach(card=>{
      const list=card.querySelector(':scope>ul');
      const note=card.querySelector(':scope>p');
      if(!list && !note)return;
      const details=document.createElement('details');
      details.className='ritual-extra';
      const summary=document.createElement('summary');
      summary.textContent='Xem các đầu mục';
      const content=document.createElement('div');
      content.className='ritual-extra-content';
      if(list)content.append(list);
      if(note)content.append(note);
      details.append(summary,content);
      card.append(details);
    });
  });
  const mapTitle=document.querySelector('.atlas-map-head h2');
  if(mapTitle)mapTitle.textContent='Chọn nhóm nội dung';
  const mapLead=document.querySelector('.atlas-map-head p');
  if(mapLead)mapLead.textContent='Chọn nhóm để xem các khoa và hồ sơ bên trong.';
  const top=document.querySelector('.atlas-top');
  if(top&&!top.querySelector('[data-ritual-sources]')){
    const link=document.createElement('a');link.href='/research/ritual-sources.html';link.textContent='Nguồn đối chiếu';link.dataset.ritualSources='true';top.insertBefore(link,top.querySelector('.so-launch')||null);
  }
  const searchLabel=document.querySelector('.atlas-search-box label');
  if(searchLabel)searchLabel.textContent='Tìm nhanh trong thư viện';
  const searchInput=document.getElementById('atlasSearchInput');
  if(searchInput)searchInput.placeholder='Nhập tên khoa, sớ, điệp hoặc nghi lễ…';
})();
