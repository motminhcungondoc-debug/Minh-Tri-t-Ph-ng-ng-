const modules=[
 ['01','Minh Triết','Phật – Đạo – Nho, Kinh Dịch, triết học và văn hóa phương Đông.'],
 ['02','Mệnh học','Tử vi, Bát tự, phong thủy và hồ sơ tư vấn.'],
 ['03','Số học','Thần số học, Phật số học, Duyên khởi số học.'],
 ['04','Sinh trắc học','Nghiên cứu và dịch vụ dấu vân tay; dữ liệu cần bảo vệ riêng.'],
 ['05','Khoa cúng','Khoa nghi phổ thông, chuyên sâu và đại đàn.'],
 ['06','Sớ sách Hán Nôm','Nguyên bản, phiên âm, dịch nghĩa và chú giải.'],
 ['07','Phần mềm viết sớ','Chọn mẫu, nhập liệu, xem trước và xuất bản in.'],
 ['08','Tư vấn & dịch vụ','Đặt lịch, báo giá và theo dõi yêu cầu.'],
 ['09','Thành viên & thư viện','Tài khoản, quyền truy cập, nội dung miễn phí và trả phí.']
];
const rituals=[
 {name:'Nghi thức gia tiên phổ thông',level:'MẪU MIỄN PHÍ',desc:'Giới thiệu cấu trúc một nghi thức gia tiên thông dụng.',preview:'Phần xem trước: mục đích, thời điểm và nguyên tắc chuẩn bị. Nội dung mẫu đang chờ biên soạn, đối chiếu nguồn.'},
 {name:'Khoa cầu an',level:'XEM TRƯỚC',desc:'Mô tả khái quát, phân loại và nguồn tư liệu cần kiểm chứng.',preview:'Phần xem trước: giới thiệu ý nghĩa và phạm vi tham khảo. Văn bản đầy đủ chỉ đăng sau khi xác minh nguồn.'},
 {name:'Đàn Mông Sơn',level:'ĐẠI ĐÀN · BÁO GIÁ RIÊNG',desc:'Danh mục tham khảo khoa đàn chuyên sâu.',preview:'Chỉ hiển thị thông tin giới thiệu. Nội dung chuyên sâu, điều kiện thực hành và quyền truy cập được quản lý riêng.'},
 {name:'Đàn Du già',level:'ĐẠI ĐÀN · BÁO GIÁ RIÊNG',desc:'Danh mục tham khảo khoa đàn chuyên sâu.',preview:'Chỉ hiển thị thông tin giới thiệu. Cần xác minh truyền thống, văn bản và trình tự trước khi công bố.'},
 {name:'Dẫn đàn giải oan kết',level:'CHUYÊN SÂU · BÁO GIÁ RIÊNG',desc:'Danh mục tham khảo, không phải hướng dẫn hành lễ.',preview:'Phần xem trước chỉ giới thiệu chủ đề. Tư liệu và nội dung đầy đủ được cung cấp theo phạm vi riêng.'},
 {name:'Khoa nghi khác',level:'ĐANG BỔ SUNG',desc:'Danh mục mở để bổ sung các truyền thống và khoa nghi khác.',preview:'Có thể thêm loại khoa nghi, nguồn, dị bản và cấp độ bất cứ lúc nào.'}
];
const services=[['Phong thủy','500.000–2.000.000đ; thông thường từ 1.000.000đ; chuyên sâu/khảo sát 2.000.000–5.000.000đ.'],['Tử vi','500.000–2 triệu.'],['Bát tự','500.000–2 triệu.'],['Thần số học','500.000–2 triệu.'],['Phật số học','500.000–2 triệu.'],['Duyên khởi số học','500.000–2 triệu.'],['Sinh trắc học dấu vân tay','500.000–2 triệu; có giới hạn khoa học và yêu cầu bảo vệ dữ liệu.'],['Khoa cúng trực tiếp','Từ 1 triệu; đi lại, lễ vật, nhân sự và địa điểm tính riêng.']];
const $=s=>document.querySelector(s);
$('#modules').innerHTML=modules.map(m=>`<article class="module-card"><div class="module-icon">${m[0]}</div><div><h3>${m[1]}</h3><p>${m[2]}</p></div></article>`).join('');
$('#rituals').innerHTML=rituals.map((r,i)=>`<article class="content-card"><span class="pill ${r.level.includes('MIỄN PHÍ')?'green':'amber'}">${r.level}</span><h4>${r.name}</h4><p>${r.desc}</p><div class="preview">${r.preview}</div>${i<2?'<span class="tiny muted">Nội dung xem trước</span>':'<button class="btn outline" data-locked="'+r.name+'">Xem quyền truy cập</button>'}</article>`).join('');
$('#services').innerHTML=services.map(s=>`<article class="service-card"><h3>${s[0]}</h3><p>${s[1]}</p></article>`).join('');
$('#year').textContent=new Date().getFullYear();
const modal=$('#modal');function showModal(title){$('#modalTitle').textContent=title;modal.hidden=false}function hideModal(){modal.hidden=true}
document.addEventListener('click',e=>{const b=e.target.closest('[data-locked]');if(b)showModal(b.dataset.locked);const t=e.target.closest('[data-toast]');if(t)toast(t.dataset.toast)});
$('#closeModal').onclick=hideModal;$('#modalClose2').onclick=hideModal;$('#modalPay').onclick=hideModal;$('#menuBtn').onclick=()=>$('#nav').classList.toggle('open');$('#nav').addEventListener('click',e=>{if(e.target.tagName==='A')$('#nav').classList.remove('open')});
function toast(s){const el=$('#toast');el.textContent=s;el.classList.add('show');clearTimeout(window.__toastTimer);window.__toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
$('#payBtn').onclick=()=>toast('QR chưa thể tạo: cần cấu hình ngân hàng và số tài khoản nhận tiền.');
$('#copyMemo').onclick=()=>{navigator.clipboard?.writeText('MINHTRIET KNG-1990').then(()=>toast('Đã sao chép nội dung chuyển khoản mẫu.')).catch(()=>toast('Nội dung mẫu: MINHTRIET KNG-1990'))};

async function loadKnowledgeLibrary(){
 const catalogUrl='../data/catalog/knowledge-domains.json';
 const sourceUrl='../data/catalog/source-register.json';
 const search=$('#domainSearch'),filter=$('#domainFilter'),grid=$('#domainCatalog'),count=$('#domainCount'),sourceList=$('#sourceList');
 const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const statusLabel={catalogue_seed:'Khung danh mục — chưa đồng nghĩa đã có toàn văn',design_required:'Cần thiết kế và kiểm thử',education_only_no_raw_biometrics:'Chỉ nội dung giáo dục; không thu thập vân tay'};
 const rightsLabel={
  public_domain_work_cc_by_sa_transcription:'Tác phẩm công cộng; bản chép cần ghi công/chia sẻ tương tự',
  public_domain_claim_rights_review:'Tác phẩm cổ; bản chép/ảnh cần rà soát riêng',
  public_access_rights_unknown:'Có thể tra cứu; quyền tái phân phối chưa rõ',
  open_metadata_cc_by_sa_source_files_linked:'Metadata CC BY-SA; kiểm tra quyền từng tệp',
  public_with_item_level_terms:'Có điều kiện theo từng văn bản',
  link_only_bulk_download_prohibited:'Chỉ liên kết; không tải tự động hàng loạt',
  bibliographic_reference_only:'Chỉ dùng thông tin thư mục/trích dẫn',
  not_verified_do_not_import:'Chưa xác minh; chưa nhập dữ liệu'
 };
 try{
  const [catalogResponse,sourceResponse]=await Promise.all([fetch(catalogUrl,{cache:'no-cache'}),fetch(sourceUrl,{cache:'no-cache'})]);
  if(!catalogResponse.ok||!sourceResponse.ok)throw new Error('Không tải được dữ liệu catalog.');
  const catalog=await catalogResponse.json(),sourceData=await sourceResponse.json();
  const domains=Array.isArray(catalog.domains)?catalog.domains:[];
  const sources=Array.isArray(sourceData.sources)?sourceData.sources:[];
  function renderDomains(){
   const q=(search.value||'').trim().toLocaleLowerCase('vi'),status=filter.value;
   const rows=domains.filter(d=>(status==='all'||d.status===status)&&[d.id,d.slug,d.name,...(d.subdomains||[])].join(' ').toLocaleLowerCase('vi').includes(q));
   count.textContent='Hiển thị '+rows.length+' / '+domains.length+' lĩnh vực';
   grid.innerHTML=rows.map(d=>'<article class="domain-card"><div class="domain-meta"><span>'+esc(d.id)+'</span><span class="domain-status">'+esc(statusLabel[d.status]||d.status)+'</span></div><h3>'+esc(d.name)+'</h3><p class="domain-slug">'+esc(d.slug)+'</p><div class="domain-tags">'+(d.subdomains||[]).map(s=>'<span>'+esc(s)+'</span>').join('')+'</div></article>').join('')||'<p class="muted">Không tìm thấy lĩnh vực phù hợp.</p>';
  }
  search.addEventListener('input',renderDomains);filter.addEventListener('change',renderDomains);renderDomains();
  const selected=sources.filter(s=>/WIKISOURCE-KIEU-1911|NOMFOUNDATION-KIEU|NATIONAL-DIGITAL-CULTURE-KIEU|CBETA-TERMS-2026|CTEXT-FAQ|BOI-KIEU-RESEARCH|BOI-BAY-TAY-OPEN/.test(s.id));
  sourceList.innerHTML=selected.map(s=>'<article class="source-item"><h4>'+esc(s.name)+'</h4><p>'+esc(s.use||'')+'</p><small>'+esc(rightsLabel[s.access_status]||s.access_status||'Chưa phân loại quyền')+'</small>'+(s.url?'<a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">Mở nguồn tham khảo</a>':'<small>Chưa có nguồn được xác minh</small>')+'</article>').join('');
 }catch(error){
  count.textContent='Chưa nạp được kho dữ liệu. Hãy mở ứng dụng qua máy chủ tĩnh từ thư mục gốc repository.';
  grid.innerHTML='<p class="muted">Danh mục không bị mất; tệp chuẩn nằm trong data/catalog/.</p>';
  sourceList.innerHTML='<p class="muted">Chưa tải được danh mục nguồn.</p>';
 }
}
loadKnowledgeLibrary();

if('serviceWorker'in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});


function setupHumanUnderstandingInterview(){
 const start=$('#startInterview'),panel=$('#interviewPanel'),mount=$('#questionMount'),progress=$('#interviewProgress'),summary=$('#interviewSummary');
 if(!start||!window.HumanUnderstandingInterview)return;
 let questionnaire=null,answers={},skippedIds=[],current=null,questionIndex=0;
 const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 async function loadQuestionnaire(){
  const response=await fetch('../data/questionnaires/intake-v1.json',{cache:'no-cache'});
  if(!response.ok)throw new Error('Không tải được bộ câu hỏi.');
  return response.json();
 }
 function answerControl(q){
  if(q.type==='single_select')return '<select id="interviewAnswer" class="interview-select"><option value="">Chọn câu trả lời (có thể bỏ qua)</option>'+(q.options||[]).map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join('')+'</select>';
  if(q.type==='multi_select')return '<div class="interview-options">'+(q.options||[]).map((v,i)=>'<label><input type="checkbox" name="interviewMulti" value="'+esc(v)+'"><span>'+esc(v)+'</span></label>').join('')+'</div>';
  if(q.type==='scale')return '<div class="interview-scale">'+Array.from({length:q.max-q.min+1},(_,i)=>q.min+i).map(v=>'<label><input type="radio" name="interviewScale" value="'+v+'"><span>'+v+'</span></label>').join('')+'</div><small class="muted">'+esc(q.labels?.[String(q.min)]||'')+' — '+esc(q.labels?.[String(q.max)]||'')+'</small>';
  return '<textarea id="interviewAnswer" rows="3" maxlength="1200" placeholder="Chia sẻ trong phạm vi bạn thấy thoải mái..."></textarea>';
 }
 function render(q){
  current=q;questionIndex++;
  progress.textContent='Câu hỏi '+questionIndex+' · '+(questionnaire.stages.find(s=>s.id===q.stage)?.title||'Tìm hiểu');
  mount.innerHTML='<article class="interview-question"><span class="pill green">'+esc(q.stage)+'</span><h3>'+esc(q.prompt)+'</h3>'+answerControl(q)+'</article>';
  summary.innerHTML='';
 }
 function next(){
  current=window.HumanUnderstandingInterview.getNextQuestion(questionnaire,answers,{sensitiveOptIn:$('#sensitiveOptIn').checked,skippedIds:skippedIds});
  if(current)render(current);else showSummary();
 }
 function readAnswer(){
  if(current.type==='multi_select')return Array.from(mount.querySelectorAll('input[name="interviewMulti"]:checked')).map(el=>el.value);
  if(current.type==='scale')return mount.querySelector('input[name="interviewScale"]:checked')?.value ? Number(mount.querySelector('input[name="interviewScale"]:checked').value) : undefined;
  const el=$('#interviewAnswer');return el?el.value.trim():undefined;
 }
 function showSummary(){
  panel.hidden=false;mount.innerHTML='';progress.textContent='Đã hoàn thành phần tìm hiểu ban đầu';
  const result=window.HumanUnderstandingInterview.buildIntakeSummary(questionnaire,answers);
  const preliminary=window.HumanUnderstandingReport?window.HumanUnderstandingReport.buildPreliminaryReport({intakeSummary:result,claims:[]}):null;
  const stageTwo=preliminary&&preliminary.status==='awaiting_domain_results'?'<article class="preliminary-wait"><span class="pill amber">GIAI ĐOẠN 2 · ĐANG CHỜ DỮ LIỆU</span><h3>Chưa thể đưa ra nhận định sơ bộ</h3><p>Hiện chưa có mô-đun tri thức nào cung cấp kết quả có nguồn, phiên bản phương pháp và giới hạn để đối chiếu với câu trả lời của bạn. Ứng dụng sẽ không tự đoán tính cách hoặc tạo kết luận cho đủ bước.</p><a class="text-link" href="#thu-vien-tri-thuc">Xem danh mục tri thức</a></article>':'';
  summary.innerHTML='<article class="interview-summary"><h3>Tóm tắt câu trả lời của bạn</h3><p>'+result.answered_count+' câu đã trả lời. Chưa tạo kết luận về tính cách hoặc dự đoán.</p>'+(result.answers.length?result.answers.map(a=>'<div class="summary-answer"><b>'+esc(a.prompt)+'</b><p>'+esc(Array.isArray(a.answer)?a.answer.join(', '):a.answer)+'</p></div>').join(''):'<p class="muted">Bạn chưa cung cấp câu trả lời nào.</p>')+'<p class="tiny muted">'+esc(result.notice)+'</p><button id="restartInterview" class="btn outline" type="button">Bắt đầu lại</button></article>'+stageTwo;
  $('#restartInterview').onclick=()=>{answers={};skippedIds=[];questionIndex=0;summary.innerHTML='';$('#submitAnswer').hidden=false;$('#skipQuestion').hidden=false;next()};
  $('#submitAnswer').hidden=true;$('#skipQuestion').hidden=true;
 }
 start.addEventListener('click',async()=>{
  if(!$('#interviewConsent').checked){toast('Hãy xác nhận đồng ý xử lý câu trả lời trong phiên trước khi bắt đầu.');return}
  start.disabled=true;start.textContent='Đang chuẩn bị...';
  try{questionnaire=await loadQuestionnaire();answers={};skippedIds=[];questionIndex=0;panel.hidden=false;$('#submitAnswer').hidden=false;$('#skipQuestion').hidden=false;next();}
  catch(error){toast('Chưa tải được bộ câu hỏi. Hãy chạy ứng dụng qua static server.');}
  finally{start.disabled=false;start.textContent='Bắt đầu lại cuộc đối thoại'}
 });
 $('#submitAnswer').addEventListener('click',()=>{if(!current)return;const value=readAnswer();if(value!==undefined&&value!==''&&(!Array.isArray(value)||value.length))answers[current.id]=value;next()});
 $('#skipQuestion').addEventListener('click',()=>{if(current){skippedIds.push(current.id);next()}});
}
setupHumanUnderstandingInterview();



function setupCanChiCalculator(){
 const form=document.querySelector('#canChiForm');
 const result=document.querySelector('#canChiResult');
 if(!form||!window.MinTrietSexagenary)return;
 const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 form.addEventListener('submit',event=>{
  event.preventDefault();
  const date=document.querySelector('#canChiDate').value;
  const time=document.querySelector('#canChiTime').value;
  const policy=document.querySelector('#canChiBoundary').value;
  if(!date||!time){result.innerHTML='<p class="muted">Cần nhập đủ ngày và giờ.</p>';return;}
  try{
   const hour=Number(time.split(':')[0]);
   const day=window.MinTrietSexagenary.dayPillar(date,policy);
   const hourPillar=window.MinTrietSexagenary.hourPillar(date,hour,policy);
   result.innerHTML='<article class="calendar-result-card"><div class="eyebrow">KẾT QUẢ TÍNH TOÁN · '+esc(window.MinTrietSexagenary.version)+'</div><div class="calendar-result-grid"><div><small>Can Chi ngày</small><strong>'+esc(day.name)+'</strong><span>JDN '+esc(day.jdn)+'</span></div><div><small>Can Chi giờ</small><strong>'+esc(hourPillar.name)+'</strong><span>Địa chi giờ '+esc(hourPillar.branch)+'</span></div></div><p class="tiny muted">Quy ước: '+(policy==='zi_hour_start'?'Giờ Tý 23:00 tính sang ngày kế tiếp':'Ngày đổi lúc 00:00')+'. Ngày dùng để tính can giờ: '+esc(hourPillar.effective_day_for_hour_stem)+'.</p></article>';
  }catch(error){result.innerHTML='<p class="error-text">'+esc(error.message||'Không thể tính dữ liệu này.')+'</p>';}
 });
}
setupCanChiCalculator();
