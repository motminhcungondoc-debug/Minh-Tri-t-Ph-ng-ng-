const $=s=>document.querySelector(s);
const rituals=[{"title":"Thủy Lục chư khoa 水陸諸科","level":"PHẬT GIÁO NGHI LỄ · DANH MỤC ĐANG ĐỐI CHIẾU","desc":"Khung phân loại do dự án biên tập để định hướng nghiên cứu; chưa phải mục lục nguyên bản và chưa đối chiếu toàn văn từng bản.","groups":[{"name":"Khai đàn và thỉnh mời","items":["Nghinh sư duyệt định khoa","Phát tấu nghi","Thỉnh Phật khoa","Thỉnh Mục Liên khoa","Thỉnh Địa Tạng khoa","Thỉnh Thánh khoa","Thụ phướn khoa"]},{"name":"Độ linh và phá ngục","items":["Tiếp linh khoa","Triệu linh khoa","Phá ngục khoa","Giải uế khoa","Giải kết khoa","Mộc dục khoa"]},{"name":"Cúng dường và thí thực","items":["Thập cúng khoa","Chúc thực khoa","Mông Sơn thí thực khoa","Du Già thí thực khoa","Thăng bảo đài khoa","Tịnh trù khoa"]},{"name":"Hoàn mãn","items":["Tạ quá khoa","Mãn tán tạ khóa nghi","Tiễn linh khoa"]}]},{"title":"Tạp Tiếu chư khoa 雜醮諸科","level":"NGHI LỄ ĐẠO GIÁO/DÂN GIAN · CẦN ĐỐI CHIẾU TRUYỀN BẢN","desc":"Danh mục nghiên cứu nội bộ; các truyền bản và dị bản chưa được đối chiếu đầy đủ. Không dùng như hướng dẫn hành lễ.","groups":[{"name":"Thiên đình và tinh tú","items":["Thỉnh Phật giản khoa","Lễ Thiên đế giáng sinh khoa","Lễ Thiên thì khoa","Kỳ thiên khoa","Nhương tinh khoa","Nam Tào Bắc Đẩu khoa","Dự cáo nghi khoa"]},{"name":"Bản cảnh và gia tiên","items":["Đương niên đương cảnh khoa","Nghênh triệu Thành hoàng khoa","Sám tạ Thành hoàng khoa","Lễ sám Tiên sư khoa","Lễ sám Thổ công khoa","Tạ phần mộ khoa","Đền hoàn long mạch khoa"]},{"name":"Cầu an, giải hạn và bản mệnh","items":["Lễ giải vô thường khoa","Thỉnh Phật Quan Âm cứu bệnh khoa","Di cung hoán số khoa","An bản mệnh khoa","Lễ Tam phủ thục mệnh / đối khám khoa","Trả nợ Tào Quan khoa","Lễ giải oan thưởng mệnh","Lễ bảo đồng bảo thai khoa","Thỉnh Phật trừ ôn nghi"]},{"name":"Tứ phủ và Trần triều","items":["Cúng Tứ phủ tiến căn trình đồng khoa","Cúng Thánh Mẫu khoa","Cúng Trần Triều khoa","Cúng Sơn Trang khoa","Khao luyện Sơn Trang Ngũ Hổ"]}]},{"title":"Thiền môn nhật khóa và tang chế 禪門日課","level":"PHẬT GIÁO VIỆT NAM · PHÂN HỆ THEO CHÙA/HỆ PHÁI","desc":"Các đầu mục được giữ riêng theo tự viện, tông phái và ấn bản; chưa xác lập một trình tự chung cho mọi truyền thống.","groups":[{"name":"Nhật khóa","items":["Công phu khuya","Lăng Nghiêm","Thập Chú","Công phu chiều","Di Đà","Mông Sơn","Cúng Ngọ","Quá đường","Sám hối Hồng Danh"]},{"name":"Tang chế và tưởng niệm","items":["Nhập quan","Thành phục","Triệu linh","Chúc thực","Cúng thất thất (49 ngày)","Bách nhật (100 ngày)","Tiểu tường","Đại tường","Nghi thức liên quan trùng tang"]}]},{"title":"Pháp Sự Khoa Nghi 法事科儀","level":"PHẬT GIÁO · TƯ LIỆU ẤN HÀNH VÀ SOẠN DỊCH","desc":"Danh mục nhiều tập cần kiểm tra trang tên sách, lời nói đầu, tác giả/soạn dịch và từng bản nghi trước khi xác nhận.","groups":[{"name":"Tập I · Lễ tiết và ngày vía","items":["Nghi cúng lễ Giao Thừa","Nghi cúng lễ Niết Bàn","Nghi cúng vía Đức Quan Âm","Nghi cúng lễ Phật Đản","Nghi cúng vía Phật A Di Đà","Nghi cúng lễ Phật Thành Đạo","Bài tụng lễ Khánh Đản","Bài tụng lễ Phật xuất gia","Bài tụng lễ Phật Thành Đạo","Bài tụng lễ Phật Niết Bàn","Kinh Vu Lan Bồn","Bài tụng lễ Thánh Đán Bồ-tát Địa Tạng"]},{"name":"Tập II · Nghi giáo phẩm","items":["Nghi Thiết linh sàng","Nghi Thành phục","Nghi Rước linh mô yết Phật","Nghi Triều tổ","Nghi Di Kim quan","Nghi Nhập tháp","Nghi Thượng chân dung","Nghi Thiết linh sàng (Ni)","Nghi Thành phục (Ni)"]},{"name":"Tập III · Phật tử tại gia","items":["Nghi Thiết linh sàng / Nghi Cúng Linh","Nghi Thành phục","Nghi Triều tổ","Nghi Rước linh mô lễ Phật","Nghi Phát dẫn","Nghi Hạ huyệt","Trà tỳ – hỏa táng","Nghi Phản khốc","Các lời thỉnh"]},{"name":"Văn sớ, thiếp và điệp lễ cầu siêu","items":["Sớ cúng Phật lễ Vu Lan","Thiếp thỉnh linh lễ Vu Lan","Điệp cấp linh lễ Vu Lan","Sớ cúng Phật kỳ siêu","Thiếp thỉnh linh tuần thất","Điệp cất linh tuần thất","Thiếp thỉnh linh trong lễ cải táng","Văn sớ cúng Phật lễ cải táng (3 bản)","Thiếp an linh sau cải táng","Văn sớ cầu an","Thiếp thỉnh Tiên linh","Điệp cấp Tiên linh"]}]},{"title":"Nghi thức và văn bản liên quan khác","level":"DANH MỤC MỞ · KHÔNG TỰ GÁN TRUYỀN THỐNG","desc":"Đầu mối nghiên cứu mở; chỉ đưa toàn văn vào thư viện sau khi định danh bản chứng, quyền sử dụng và người thẩm định.","groups":[{"name":"Kinh nhật tụng và nghi thức sám lễ","items":["諸經日誦集要 · Chư Kinh Nhật Tụng Tập Yếu","集諸經禮懺儀 · Tập Chư Kinh Lễ Sám Nghi","Nghi lễ tụng niệm tại gia","Nghi thức hồi hướng và phục nguyện"]},{"name":"Các bộ cần xác minh thêm","items":["Tạp Tiếu Công Văn Yếu Tập 雜醮公文要集","Thiền Môn Nhật Tụng 禪門日誦","Sát Thổ Tổng Hợp Chư Khoa","Văn bản Tứ Phủ theo từng bản hội/vùng miền","Văn bản Trần Triều theo từng truyền bản"]}]}];
const services=[
 ['Tử Vi','Luận giải theo hệ phái và bộ quy tắc được công khai; không định mệnh hóa.','500.000–2.500.000đ'],
 ['Bát Tự','Đối chiếu lịch pháp, tiết khí, giờ sinh và trường phái trước khi lập luận.','500.000–2.500.000đ'],
 ['Phong thủy','Báo cáo từ xa theo hồ sơ không gian; khảo sát tại nhà từ 2.000.000đ, khách tự thanh toán taxi/di chuyển.','Từ 500.000đ · Tại nhà từ 2.000.000đ + taxi'],
 ['Bát Trạch','Xác định quái mệnh, tọa-hướng và quy tắc trường phái; công bố cách tính và giới hạn.','500.000–2.500.000đ'],
 ['Địa lý Tả Ao','Biên khảo hình thế, long-huyệt-sa-thủy theo văn bản và khảo sát có căn cứ.','500.000–2.500.000đ'],
 ['Phật Số Học','Trao đổi về phương pháp nghiên cứu riêng của dự án, công thức và mức độ kiểm chứng.','500.000–2.500.000đ'],
 ['Duyên Khởi Số Học','Chọn phạm vi nghiên cứu, mô hình quan hệ và nội dung cần giải thích.','500.000–2.500.000đ'],
 ['Thần số học','Chọn hệ quy đổi và phương pháp; trình bày rõ tính chất tham khảo.','500.000–2.500.000đ'],
 ['Sinh trắc học','Báo cáo kiến thức/giáo dục về sinh trắc và bảo mật dữ liệu; không luận trí tuệ, tính cách hay nghề nghiệp từ vân tay.','500.000–2.500.000đ · Báo cáo giáo dục'],
 ['Tâm lý học','Báo cáo tự phản tư và kiến thức tâm lý có nguồn; không thay thế chẩn đoán hoặc trị liệu.','500.000–2.500.000đ'],
 ['Hán văn – Hán Nôm','Phiên âm, âm Hán-Việt, Pinyin khi có căn cứ, bộ thủ, dị thể, dịch nghĩa và đối chiếu bản chứng; chỉ nhận tư liệu có quyền cung cấp.','500.000–2.500.000đ'],
 ['Khoa nghi & sớ sách','Biên khảo, phiên chép, dịch nghĩa và chú giải theo truyền bản, bản chứng và quyền sử dụng.','500.000–2.500.000đ · tùy độ dài và truyền bản']
];


// #modules is rendered from the canonical knowledge-domains.json registry below; no stale global `modules` collection.
$('#rituals').innerHTML=rituals.map((r,i)=>`<article class="ritual-collection"><div class="ritual-collection-top"><span class="pill amber">${r.level}</span><h3>${r.title}</h3><p>${r.desc}</p></div>${r.groups.map(g=>`<details class="ritual-accordion" open><summary>${g.name}<span>${g.items.length} mục</span></summary><ol>${g.items.map(item=>`<li>${item}</li>`).join('')}</ol></details>`).join('')}</article>`).join('');
$('#services').innerHTML=services.map(s=>`<article class="service-card"><h3>${s[0]}</h3><div class="service-price">${s[2]}</div><p>${s[1]}</p><button class="btn outline" type="button" data-select-service="${s[0]}">Chọn nội dung này</button></article>`).join('');
$('#year').textContent=new Date().getFullYear();
const modal=$('#modal');function showModal(title){$('#modalTitle').textContent=title;$('#modalPay').hidden=false;modal.hidden=false}function hideModal(){modal.hidden=true;resetReportModal()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-locked]');if(b)showModal(b.dataset.locked);const t=e.target.closest('[data-toast]');if(t)toast(t.dataset.toast)});
$('#closeModal').onclick=hideModal;$('#modalClose2').onclick=hideModal;$('#modalPay').onclick=hideModal;const menuButton=$('#menuBtn'),sideMenu=$('#mtSidebar');
const menuBackdrop=document.createElement('button');menuBackdrop.type='button';menuBackdrop.className='mt-menu-backdrop';menuBackdrop.hidden=true;menuBackdrop.setAttribute('aria-label','Đóng danh mục');document.body.append(menuBackdrop);
function setMobileMenu(open){sideMenu.classList.toggle('open',open);document.body.classList.toggle('mt-menu-open',open&&matchMedia('(max-width:900px)').matches);menuBackdrop.hidden=!open||!matchMedia('(max-width:900px)').matches;menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Đóng danh mục':'Mở danh mục');menuButton.textContent=open?'×':'☰';if(open&&matchMedia('(max-width:900px)').matches){const first=sideMenu.querySelector('nav a');first?.focus({preventScroll:true})}}
menuButton.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();setMobileMenu(!sideMenu.classList.contains('open'))});
menuBackdrop.addEventListener('click',()=>setMobileMenu(false));
$('#nav').addEventListener('click',e=>{if(e.target.closest('a'))setMobileMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMobileMenu(false)});
window.addEventListener('resize',()=>{if(!matchMedia('(max-width:900px)').matches)setMobileMenu(false)});

function toast(s){const el=$('#toast');el.textContent=s;el.classList.add('show');clearTimeout(window.__toastTimer);window.__toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
let deferredInstallPrompt=null;
const installAppButton=$('#installAppBtn');
window.addEventListener('beforeinstallprompt',event=>{
 event.preventDefault();
 deferredInstallPrompt=event;
 installAppButton?.classList.add('is-install-ready');
});
installAppButton?.addEventListener('click',async()=>{
 if(deferredInstallPrompt){
  deferredInstallPrompt.prompt();
  const choice=await deferredInstallPrompt.userChoice;
  toast(choice?.outcome==='accepted'?'Đã bắt đầu cài ứng dụng Minh Triết.':'Cậu có thể cài ứng dụng sau từ menu trình duyệt.');
  deferredInstallPrompt=null;
  return;
 }
 if(window.matchMedia('(display-mode: standalone)').matches){toast('Minh Triết đã được cài trên thiết bị này.');return;}
 showModal('Cài ứng dụng Minh Triết');
 $('#modalText').textContent='Android: mở menu ⋮ của Chrome rồi chọn “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính”. iPhone/iPad: mở nút Chia sẻ rồi chọn “Thêm vào màn hình chính”. Ứng dụng chạy như một app riêng, không cần Google Play hoặc App Store.';
 $('#modalPay').hidden=true;
});
window.addEventListener('appinstalled',()=>{
 deferredInstallPrompt=null;
 installAppButton?.classList.remove('is-install-ready');
 toast('Đã cài ứng dụng Minh Triết.');
});



const moduleState={domains:[],selected:new Set()};
const statusLabel={
 catalogue_seed:'Có khung danh mục · đang biên soạn',
 design_required:'Cần thiết kế và kiểm thử',
 education_only_no_raw_biometrics:'Giáo dục · không thu thập vân tay',
 research_catalogue_only:'Danh mục nghiên cứu',
 research_and_calculation_foundation:'Nền tảng nghiên cứu và tính toán'
};
const groupOrder=['wisdom','human','calendar','number','texts','rituals','culture','methods'];
const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const reportStoreKey='minh-triet-report-sessions-v1';
const reportPackages=[
 {id:'basic',label:'Một lĩnh vực · 500.000đ',price:'500.000đ'},
 {id:'compare',label:'Phân tích kết hợp hai lĩnh vực · 900.000–1.500.000đ',price:'900.000–1.500.000đ'},
 {id:'deep',label:'Chuyên sâu nhiều hệ · 1.800.000–2.500.000đ',price:'1.800.000–2.500.000đ'}
];
function loadReportSessions(){try{const x=JSON.parse(localStorage.getItem(reportStoreKey)||'[]');return Array.isArray(x)?x:[]}catch{return []}}
function storeReportSessions(rows){try{localStorage.setItem(reportStoreKey,JSON.stringify(rows));return true}catch{return false}}
function reportRequestText(session){return ['MINH TRIẾT PHƯƠNG ĐÔNG — YÊU CẦU BÁO CÁO','Mã hồ sơ: '+session.id,'Lĩnh vực: '+session.domain,'Gói: '+session.packageLabel,'Giá tham khảo: '+session.price,'Trạng thái: '+session.statusLabel,'Tên gọi hồ sơ: '+(session.data.alias||'Không cung cấp'),'Ngày sinh: '+(session.data.birthDate||'Không cung cấp'),'Giờ sinh: '+(session.data.birthTime||'Không cung cấp'),'Địa điểm/múi giờ: '+(session.data.birthPlace||'Không cung cấp'),'Câu hỏi: '+session.data.question,'Ghi chú: '+(session.data.notes||'Không có'),'Thanh toán: chưa cấu hình; chưa có giao dịch','Tiến độ: đã lưu yêu cầu đầu vào; chưa tạo kết quả luận giải.'].join('\n')}
function downloadReportSession(session){const blob=new Blob([JSON.stringify(session,null,2)],{type:'application/json;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='minh-triet-'+session.id+'.json';document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url)}
function reportDomainSections(session){
 const d=String(session.domain||'').toLocaleLowerCase('vi');
 if(d.includes('tử vi'))return ['Lịch pháp, múi giờ, giờ Tý và quy ước lập lá số','Mười hai cung và Mười bốn chính tinh','Phụ tinh, Tứ Hóa và tam phương tứ chính','Đại hạn, Tiểu hạn, Lưu niên và trường phái an sao'];
 if(d.includes('bát tự')||d.includes('tứ trụ'))return ['Bốn trụ và ranh giới tiết khí','Thiên Can, Địa Chi và Tàng Can','Nhật Chủ, Thập Thần và quan hệ ngũ hành','Vượng suy, phương pháp chọn Dụng Thần và dị bản','Đại Vận, Lưu Niên và tuổi khởi vận'];
 if(d.includes('phong thủy'))return ['Loan Đầu và điều kiện địa hình','Lý Khí, trường phái và bảng an bàn','Tọa-Hướng, thiết bị đo, sai số và ngày khảo sát','Mặt bằng, công năng, ánh sáng, thông gió, thoát nước','Khuyến nghị thực tế và phần diễn giải truyền thống'];
 if(d.includes('bát trạch'))return ['Mệnh Quái, Quái Trạch và mốc đổi năm','Tọa-Hướng và phương pháp đo','Bảng tám khí, nguồn và phiên bản','Phân tích khu vực/phòng và công năng'];
 if(d.includes('tả ao')||d.includes('địa lý'))return ['Bản văn/bản chứng Tả Ao và dị bản','Long-Huyệt-Sa-Thủy theo nguồn cụ thể','Minh Đường, Thủy Khẩu, Án Sơn và Triều Sơn','Địa hình, thủy văn, tọa độ và hiện trạng thực địa'];
 if(d.includes('phật số'))return ['Công thức căn số và dữ liệu đầu vào','Mười hai chi duyên khởi theo tự quán','Ngũ Uẩn và trải nghiệm người dùng','Nguồn kinh luận, giới hạn và phiên bản phương pháp'];
 if(d.includes('thần số'))return ['Hệ Pythagore và bảng chữ-số','Chỉ số ngày sinh, tên gọi và số chủ','Năm cá nhân và phép tính tái lập','Quy ước tiếng Việt, trường phái và giới hạn'];
 if(d.includes('tâm lý'))return ['Câu hỏi, phạm vi và dữ liệu tự thuật','Mô hình tâm lý và căn cứ lựa chọn','Nguồn lực, yếu tố bảo vệ, khó khăn và yếu tố kích hoạt','Tự phản tư, giới hạn và chuyển gửi chuyên môn'];
 if(d.includes('sinh trắc'))return ['Phương thức sinh trắc và thiết bị thu nhận','FMR/FNMR/EER/FTE/FTA/PAD và điều kiện thử','Bảo vệ mẫu, đồng thuận, lưu trữ và xóa dữ liệu','Giới hạn suy luận và phạm vi báo cáo'];
 if(d.includes('khoa nghi')||d.includes('sớ'))return ['Tên khoa nghi, nghi lễ và truyền thống','Bản gốc, ấn bản, ký hiệu kho và quyền sử dụng','Phiên chép Hán/Hán Nôm, âm đọc và dị bản','Dịch nghĩa, chú giải, quy trình nghi lễ và giới hạn'];
 if(d.includes('hán nôm')||d.includes('hán-việt'))return ['Bản chứng, xuất xứ và quyền sử dụng','Tự dạng, bộ thủ, số nét và dị thể','Âm Hán-Việt, Pinyin (nếu có căn cứ) và nghĩa theo văn cảnh','Phiên âm, chú giải và mức độ kiểm chứng'];
 return ['Phạm vi chuyên môn và câu hỏi cần giải quyết','Dữ liệu, nguồn và phương pháp','Phân tích, giới hạn và đề xuất'];
}
function buildReportMarkdown(session){
 const d=session.data,sections=reportDomainSections(session);
 return ['# BẢN KHUNG BÁO CÁO MINH TRIẾT PHƯƠNG ĐÔNG','',
 '- Mã hồ sơ: '+session.id,'- Lĩnh vực: '+session.domain,'- Gói: '+session.packageLabel,'- Giá tham khảo: '+session.price,'- Trạng thái: '+session.statusLabel,'- Thanh toán: chưa cấu hình; không có giao dịch','- Tiến độ: '+session.progressLabel,'',
 '## 1. Câu hỏi và mục tiêu','',d.question||'Chưa nhập.','','## 2. Dữ liệu đầu vào','',
 '- Tên gọi hồ sơ: '+(d.alias||'Không cung cấp'),'- Ngày sinh: '+(d.birthDate||'Không áp dụng/chưa cung cấp'),'- Giờ sinh: '+(d.birthTime||'Không áp dụng/chưa cung cấp'),'- Địa điểm/múi giờ: '+(d.birthPlace||'Chưa cung cấp'),'- Ghi chú: '+(d.notes||'Không có'),'',
 '## 3. Khung chuyên biệt theo lĩnh vực: '+session.domain,'',
 ...sections.flatMap((item,i)=>['### 3.'+(i+1)+'. '+item,'','[Chưa có dữ liệu/đối chiếu; chỉ điền sau khi hoàn thành kiểm chứng.]','']),
 '## 4. Trường phái và phiên bản phương pháp','','[Ghi rõ trường phái, ấn bản, bảng quy tắc và phiên bản engine.]','',
 '## 5. Nguồn sơ cấp và nghiên cứu','','[Liệt kê tên nguồn, ấn bản, trang, quyền sử dụng và ngày đối chiếu.]','',
 '## 6. Diễn giải','','[Chưa tạo kết luận tự động. Cần đối chiếu dữ liệu và hiệu đính.]','',
 '## 7. Giới hạn và điều chưa xác minh','','[Ghi rõ bất định, dị bản, dữ liệu thiếu và phạm vi không kết luận.]','',
 '## 8. Kết luận và bước tiếp theo','','[Chờ hoàn thiện các mục trên.]','',
 '## 9. Lịch sử checkpoint','',...(session.checkpoints||[]).map(c=>'- '+c.label+': '+c.status+(c.note?' — '+c.note:'')),''].join('\n');
}
function downloadReportTemplate(session){const blob=new Blob([buildReportMarkdown(session)],{type:'text/markdown;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='khung-bao-cao-'+session.id+'.md';document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url)}

function renderReportSessions(){const root=$('#reportSessions');if(!root)return;const rows=loadReportSessions().sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));if(!rows.length){root.innerHTML='<p class="muted">Chưa có hồ sơ được lưu trên thiết bị này. Chọn một lĩnh vực trong mục Dịch vụ để tạo hồ sơ đầu tiên.</p>';return;}root.innerHTML=rows.map(x=>'<article class="report-session-card"><div><h3>'+esc(x.domain)+' · '+esc(x.id)+'</h3><div class="report-session-meta"><span>'+esc(x.packageLabel)+'</span><span>'+esc(x.progressLabel)+'</span><span>Thanh toán: chưa cấu hình</span><span>Cập nhật: '+esc(new Date(x.updatedAt).toLocaleString('vi-VN'))+'</span></div></div><div class="report-session-actions"><button class="btn outline" type="button" data-resume-report="'+esc(x.id)+'">Tiếp tục</button><button class="btn outline" type="button" data-export-report="'+esc(x.id)+'">Xuất JSON</button><button class="btn outline" type="button" data-export-report-template="'+esc(x.id)+'">Khung báo cáo</button><button class="btn outline" type="button" data-delete-report="'+esc(x.id)+'">Xóa</button></div></article>').join('')}
function openReportBuilder(domain,sessionId=''){const builder=$('#reportBuilder');const modalPay=$('#modalPay');const existing=loadReportSessions().find(x=>x.id===sessionId);$('#modalTitle').textContent=existing?'Tiếp tục hồ sơ báo cáo':'Tạo hồ sơ báo cáo';$('#modalText').textContent='Đây là hồ sơ yêu cầu và checkpoint đầu vào, chưa phải kết quả luận giải. Không nhập mật khẩu, OTP, số tài khoản, hồ sơ y tế hoặc thông tin riêng tư không cần thiết.';modalPay.hidden=true;builder.hidden=false;const data=existing?.data||{};const isFeng=String(domain||existing?.domain||'').toLocaleLowerCase('vi').includes('phong thủy');const isQuoteOnly=/số hóa/i.test(domain||existing?.domain||'');const packageOptions=isQuoteOnly?'<option value="quote">Báo giá sau khi xác định bản chứng và phạm vi</option>':reportPackages.map(p=>'<option value="'+p.id+'" '+(existing?.packageId===p.id?'selected':'')+'>'+p.label+'</option>').join('');builder.innerHTML='<form id="reportBuilderForm" class="report-builder-form"><input type="hidden" name="sessionId" value="'+esc(existing?.id||'')+'"><input type="hidden" name="domain" value="'+esc(existing?.domain||domain)+'"><label>Tên gọi hồ sơ (có thể dùng biệt danh)<input name="alias" maxlength="60" value="'+esc(data.alias||'')+'" placeholder="Ví dụ: Hồ sơ cá nhân"></label><label>Gói báo cáo<select name="package" required>'+packageOptions+'</select></label>'+(isFeng?'<label><span><input type="checkbox" name="onsite" '+(data.onsite?'checked':'')+'> Khảo sát Phong thủy trực tiếp tại nhà (từ 2.000.000đ; khách tự thanh toán taxi/di chuyển)</span></label>':'')+'<div class="report-builder-note">Báo cáo một lĩnh vực: 500.000đ · Đối chiếu hai lĩnh vực: 900.000–1.500.000đ · Chuyên sâu nhiều hệ: 1.800.000–2.500.000đ. Phí khảo sát tại nhà Phong thủy từ 2.000.000đ, taxi do khách tự trả.</div><label>Ngày sinh (nếu lĩnh vực cần)<input type="date" name="birthDate" value="'+esc(data.birthDate||'')+'"></label><label>Giờ sinh (nếu biết)<input type="time" name="birthTime" value="'+esc(data.birthTime||'')+'"></label><label>Địa điểm / múi giờ / nơi khảo sát<input name="birthPlace" maxlength="160" value="'+esc(data.birthPlace||'')+'" placeholder="Không cần ghi địa chỉ nhà đầy đủ ở bước này"></label><label>Câu hỏi hoặc mục tiêu báo cáo<textarea name="question" maxlength="3000" required placeholder="Nêu điều cậu muốn tìm hiểu, phạm vi và câu hỏi chính">'+esc(data.question||'')+'</textarea></label><label>Ghi chú bổ sung<textarea name="notes" maxlength="3000" placeholder="Dữ liệu đầu vào, trường phái mong muốn, điều cần đối chiếu">'+esc(data.notes||'')+'</textarea></label><label style="display:flex;gap:8px;align-items:flex-start;font-weight:400"><input type="checkbox" name="localConsent" required style="width:auto;margin-top:4px">Tôi hiểu hồ sơ chỉ được lưu cục bộ trong trình duyệt trên thiết bị này; chưa gửi cho dự án, chưa thanh toán và chưa tạo kết quả luận giải.</label><div class="report-builder-note">Không nhập họ tên thật nếu không cần, số điện thoại, thông tin tài khoản, hồ sơ bệnh án hoặc dữ liệu sinh trắc. Muốn tiếp tục trên thiết bị khác, hãy xuất JSON và tự giữ tệp an toàn.</div><button class="btn primary" type="submit">Lưu hồ sơ và tạo checkpoint</button></form>';const form=$('#reportBuilderForm');form.addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(form);const packageId=String(fd.get('package')||'basic');const pkg=reportPackages.find(p=>p.id===packageId);const onsite=fd.get('onsite')==='on';const now=new Date().toISOString();const rows=loadReportSessions();const id=String(fd.get('sessionId')||('MT-'+new Date().toISOString().slice(0,10).replaceAll('-','')+'-'+Math.random().toString(36).slice(2,7).toUpperCase()));const old=rows.find(x=>x.id===id);const packageLabel=onsite?'Khảo sát tại nhà Phong thủy · từ 2.000.000đ + taxi':(pkg?.label||'Báo giá sau khi chốt phạm vi');const price=onsite?'Từ 2.000.000đ; taxi/di chuyển do khách tự thanh toán':(pkg?.price||'Chưa niêm yết');const session={id,domain:String(fd.get('domain')),packageId,packageLabel,price,onsite,status:'draft',statusLabel:'Bản nháp · chưa thanh toán',paymentStatus:'not_configured',progress:'intake_saved',progressLabel:'Đã lưu đầu vào · chờ kiểm tra quy tắc và nguồn',checkpoint:'Đã lưu câu hỏi và dữ liệu đầu vào; chưa chạy phép tính/chưa có kết luận.',checkpoints:[{id:'intake_saved',label:'Lưu đầu vào',status:'complete',at:now},{id:'verified_engine',label:'Tính toán theo quy tắc đã kiểm định',status:'pending',note:'Chưa có engine được nghiệm thu cho lĩnh vực này.'},{id:'source_review',label:'Đối chiếu nguồn và trường phái',status:'pending'},{id:'interpretation',label:'Biên soạn diễn giải',status:'pending'},{id:'editorial_review',label:'Hiệu đính và kiểm tra giới hạn',status:'pending'},{id:'delivery',label:'Bàn giao báo cáo',status:'pending'}],createdAt:old?.createdAt||now,updatedAt:now,data:{alias:String(fd.get('alias')||''),birthDate:String(fd.get('birthDate')||''),birthTime:String(fd.get('birthTime')||''),birthPlace:String(fd.get('birthPlace')||''),question:String(fd.get('question')||''),notes:String(fd.get('notes')||''),onsite}};const next=old?rows.map(x=>x.id===id?session:x):[session,...rows];if(!storeReportSessions(next)){toast('Không lưu được. Thiết bị có thể đã tắt bộ nhớ trình duyệt.');return;}renderReportSessions();builder.innerHTML='<div class="report-builder-result"><b>Đã lưu hồ sơ '+esc(id)+'</b><p>Checkpoint: '+esc(session.checkpoint)+'</p><p>Thanh toán: chưa cấu hình · chưa phát sinh giao dịch.</p><p>Hồ sơ chỉ nằm trên thiết bị này. Chưa có phép tính hoặc kết luận nào được tạo tự động.</p><div class="report-session-actions"><button type="button" class="btn outline" data-copy-report="'+esc(id)+'">Sao chép yêu cầu</button><button type="button" class="btn outline" data-export-report="'+esc(id)+'">Xuất JSON</button><button type="button" class="btn outline" data-export-report-template="'+esc(id)+'">Xuất khung báo cáo</button><button type="button" class="btn primary" id="reportDone">Đóng</button></div></div>';$('#reportDone').addEventListener('click',hideModal);toast('Đã lưu hồ sơ và checkpoint cục bộ.');});showModal('Tạo hồ sơ báo cáo')}
function resetReportModal(){const builder=$('#reportBuilder');if(builder){builder.hidden=true;builder.innerHTML=''}const pay=$('#modalPay');if(pay)pay.hidden=false}

function renderModuleSelection(){
 const box=$('#moduleSelection');if(!box)return;
 const chosen=moduleState.domains.filter(d=>moduleState.selected.has(d.id));
 box.hidden=chosen.length===0;
 $('#moduleSelectedNames').textContent=chosen.map(d=>d.name).join(' · ');
 $('#moduleSelectedCount').textContent=chosen.length+' lĩnh vực đã chọn';
}
function renderKnowledgeModules(){
 const grid=$('#modules'),search=$('#moduleSearch'),filter=$('#moduleGroupFilter'),count=$('#moduleCount');
 if(!grid||!moduleState.domains.length)return;
 const q=(search?.value||'').trim().toLocaleLowerCase('vi'),group=filter?.value||'all';
 const rows=moduleState.domains.filter(d=>(group==='all'||d.group===group)&&[d.id,d.name,d.overview,d.approach,...(d.subdomains||[])].join(' ').toLocaleLowerCase('vi').includes(q));
 count.textContent='Đang hiển thị '+rows.length+' / '+moduleState.domains.length+' lĩnh vực · chọn một hoặc nhiều lĩnh vực để tạo yêu cầu tìm hiểu.';
 grid.innerHTML=groupOrder.map(g=>{
  const items=rows.filter(d=>d.group===g);if(!items.length)return '';
  return '<section class="module-cluster"><div class="module-cluster-head"><span>'+esc(items[0].group_label)+'</span><small>'+items.length+' lĩnh vực</small></div><div class="module-cluster-grid">'+items.map(d=>{
   const chosen=moduleState.selected.has(d.id);
   return '<article class="module-card'+(chosen?' is-selected':'')+'"><div class="module-card-top"><span class="module-code">'+esc(d.id)+'</span><span class="module-status">'+esc(statusLabel[d.status]||d.status)+'</span></div><h3>'+esc(d.name)+'</h3><p class="module-overview">'+esc(d.overview)+'</p><details class="module-details"><summary>Khám phá nội dung và phương pháp</summary><div class="module-detail-body"><b>Chủ đề nghiên cứu</b><div class="module-tags">'+(d.subdomains||[]).map(x=>'<span>'+esc(x)+'</span>').join('')+'</div><b>Phương pháp tiếp cận</b><p>'+esc(d.approach)+'</p><b>Giới hạn cần lưu ý</b><p>'+esc(d.limits)+'</p></div></details><button type="button" class="module-select'+(chosen?' selected':'')+'" data-select-module="'+esc(d.id)+'" aria-pressed="'+chosen+'">'+(chosen?'Đã chọn · bỏ chọn':'Chọn lĩnh vực này')+'</button></article>';
  }).join('')+'</div></section>';
 }).join('')||'<p class="muted">Không tìm thấy lĩnh vực phù hợp.</p>';
 renderModuleSelection();
}
function buildInquiryText(){
 const chosen=moduleState.domains.filter(d=>moduleState.selected.has(d.id));
 return 'MINH TRIẾT PHƯƠNG ĐÔNG — YÊU CẦU TÌM HIỂU\n\nTôi muốn tìm hiểu các phân hệ sau:\n'+chosen.map(d=>'• '+d.name+' ('+d.id+')').join('\n')+'\n\nXin trao đổi về nội dung hiện có, phạm vi biên khảo, tình trạng hoàn thiện và cách tiếp cận phù hợp. Chưa xác nhận dịch vụ hoặc chi phí.';
}
function renderDrawerDirectory(){
 const host=$('#mtDirectoryTree'),count=$('#mtDirectoryCount');
 if(!host)return;
 const domains=moduleState.domains||[];
 if(count)count.textContent=domains.length+' lĩnh vực';
 if(!domains.length){host.innerHTML='<p class="mt-directory-loading">Chưa nạp được danh mục. Hãy thử tải lại trang.</p>';return;}
 host.innerHTML=groupOrder.map(group=>{
  const rows=domains.filter(d=>d.group===group);
  if(!rows.length)return '';
  const label=rows[0].group_label||group;
  return '<details class="mt-directory-group"><summary><span>'+esc(label)+'</span><small>'+rows.length+' lĩnh vực</small></summary><div class="mt-directory-group-body">'+rows.map(d=>{
   const topics=Array.isArray(d.subdomains)?d.subdomains:[];
   return '<details class="mt-directory-domain"><summary><span>'+esc(d.name)+'</span><small>'+topics.length+' mục</small></summary><div class="mt-directory-topics"><button type="button" data-menu-topic="'+esc(d.name)+'">Tổng quan lĩnh vực</button>'+topics.map(topic=>'<button type="button" data-menu-topic="'+esc(topic)+'">'+esc(topic)+'</button>').join('')+'</div></details>';
  }).join('')+'</div></details>';
 }).join('');
}
document.addEventListener('click',event=>{
 const topicButton=event.target.closest('[data-menu-topic]');
 if(!topicButton)return;
 const target=new URL('./',location.href);
 target.searchParams.set('space','modules-space');
 target.searchParams.set('topic',topicButton.dataset.menuTopic||'');
 location.assign(target.href);
});
async function loadKnowledgeLibrary(){
 const catalogUrl='../data/catalog/knowledge-domains.json';
 const count=$('#moduleCount');
 try{
  const response=await fetch(catalogUrl,{cache:'no-cache'});
  if(!response.ok)throw new Error('Không tải được danh mục tri thức.');
  const catalog=await response.json();
  moduleState.domains=Array.isArray(catalog.domains)?catalog.domains:[];
  renderKnowledgeModules();
  renderDrawerDirectory();
 }catch(error){
  count.textContent='Chưa nạp được danh mục tri thức.';
  $('#modules').innerHTML='<p class="muted">Danh mục tri thức nội bộ chưa tải được. Hãy thử tải lại trang.</p>';
 }
}
renderReportSessions();
$('#moduleSearch')?.addEventListener('input',renderKnowledgeModules);
$('#moduleGroupFilter')?.addEventListener('change',renderKnowledgeModules);
const requestedTopic=new URLSearchParams(location.search).get('topic');
if(requestedTopic&&$('#moduleSearch'))$('#moduleSearch').value=requestedTopic;
document.addEventListener('click',async e=>{
 const moduleButton=e.target.closest('[data-select-module]');
 if(moduleButton){const id=moduleButton.dataset.selectModule;moduleState.selected.has(id)?moduleState.selected.delete(id):moduleState.selected.add(id);renderKnowledgeModules();}
 const serviceButton=e.target.closest('[data-select-service]');
 if(serviceButton){openReportBuilder(serviceButton.dataset.selectService);}

 const resumeReport=e.target.closest('[data-resume-report]');if(resumeReport){const item=loadReportSessions().find(x=>x.id===resumeReport.dataset.resumeReport);if(item)openReportBuilder(item.domain,item.id);}
 const deleteReport=e.target.closest('[data-delete-report]');if(deleteReport){const rows=loadReportSessions().filter(x=>x.id!==deleteReport.dataset.deleteReport);storeReportSessions(rows);renderReportSessions();toast('Đã xóa hồ sơ cục bộ trên thiết bị này.');}
 const exportReport=e.target.closest('[data-export-report]');if(exportReport){const item=loadReportSessions().find(x=>x.id===exportReport.dataset.exportReport);if(item)downloadReportSession(item);}
 const exportTemplate=e.target.closest('[data-export-report-template]');if(exportTemplate){const item=loadReportSessions().find(x=>x.id===exportTemplate.dataset.exportReportTemplate);if(item)downloadReportTemplate(item);}
 const copyReport=e.target.closest('[data-copy-report]');if(copyReport){const item=loadReportSessions().find(x=>x.id===copyReport.dataset.copyReport);if(item){try{await navigator.clipboard.writeText(reportRequestText(item));toast('Đã sao chép yêu cầu báo cáo.');}catch{toast('Không thể sao chép trên trình duyệt này. Hãy xuất JSON.');}}}
 const refreshReports=e.target.closest('[data-refresh-report-sessions]');if(refreshReports)renderReportSessions();
 const send=e.target.closest('[data-send-module-selection]');if(send){if(!moduleState.selected.size){toast('Hãy chọn ít nhất một phân hệ.');return;}try{await navigator.clipboard.writeText(buildInquiryText());toast('Đã sao chép yêu cầu. Có thể mở Trợ lý tiếp đón để trao đổi tiếp.');}catch{toast('Không thể sao chép trên trình duyệt này; hãy ghi lại các lĩnh vực đã chọn.');}}
 const clear=e.target.closest('[data-clear-module-selection]');if(clear){moduleState.selected.clear();renderKnowledgeModules();}
});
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


/* Each left-navigation destination opens as its own focused content space. */
(()=>{
 const params=new URLSearchParams(location.search),space=params.get('space');
 const navLinks=Array.from(document.querySelectorAll('#nav a'));
 navLinks.forEach(link=>link.removeAttribute('aria-current'));
 if(!space){navLinks.find(link=>link.getAttribute('href')==='./')?.setAttribute('aria-current','page');return;}
 const anchor=document.getElementById(space);
 if(!anchor)return;
 const page=anchor.closest('#app > section');
 if(!page)return;
 document.querySelectorAll('#app > section').forEach(section=>{section.hidden=section!==page;});
 document.body.classList.add('single-space');
 const heading=page.querySelector('h1,h2,h3');
 const title=heading?.textContent?.trim()||'Không gian Minh Triết';
 const back=document.createElement('a');
 back.className='space-back-link';back.href='./';back.textContent='← Trở về tổng quan';
 page.insertBefore(back,page.firstChild);
 document.title=title+' | Minh Triết Phương Đông';
 const active=navLinks.find(link=>new URL(link.href).searchParams.get('space')===space);
 active?.setAttribute('aria-current','page');
})();

/* Inline quick translation: external machine translation, never presented as scholarly translation. */
document.querySelector('#quickTranslate')?.addEventListener('submit',event=>{
 event.preventDefault();
 const text=document.querySelector('#translateText')?.value.trim();
 const target=document.querySelector('#translateTarget')?.value||'en';
 if(!text){document.querySelector('#translateText')?.focus();return;}
 const url='https://translate.google.com/?sl=auto&tl='+encodeURIComponent(target)+'&text='+encodeURIComponent(text)+'&op=translate';
 window.open(url,'_blank','noopener,noreferrer');
});

/* Left-column language shortcuts control the inline translation field. */
document.querySelectorAll('[data-target-lang]').forEach(button=>{
 button.addEventListener('click',()=>{
  const target=document.querySelector('#translateTarget');
  const input=document.querySelector('#translateText');
  if(target){target.value=button.dataset.targetLang;}
  input?.focus();
  document.querySelectorAll('[data-target-lang]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  if(typeof toast==='function')toast('Đã chọn ngôn ngữ dịch: '+button.textContent.trim());
 });
});

/* Mobile navigation: explicit buttons only; no swipe-driven page jumps and no fixed overlay. */
(()=>{const nav=document.querySelector('#nav');if(!nav)return;
const entries=[...nav.querySelectorAll('a')].map(a=>{const u=new URL(a.href,location.href);return{url:u.href,path:u.pathname,space:u.searchParams.get('space'),label:a.textContent.replace(/\\s+/g,' ').trim()};}).filter(x=>x.path===location.pathname&&(x.space||!new URL(x.url).search));
if(entries.length<2)return;
let index=entries.findIndex(x=>x.space===(new URL(location.href)).searchParams.get('space'));
if(index<0)index=0;
const dock=document.createElement('nav');dock.className='mt-mobile-dock';dock.setAttribute('aria-label','Điều hướng nhanh giữa các phân hệ');
const prev=document.createElement('button');prev.type='button';prev.className='mt-mobile-dock-arrow';prev.setAttribute('aria-label','Phân hệ trước');prev.textContent='‹';
const current=document.createElement('div');current.className='mt-mobile-dock-current';current.setAttribute('aria-live','polite');
const count=document.createElement('small'),label=document.createElement('strong');current.append(count,label);
const next=document.createElement('button');next.type='button';next.className='mt-mobile-dock-arrow';next.setAttribute('aria-label','Phân hệ tiếp');next.textContent='›';
dock.append(prev,current,next);
function refresh(){count.textContent=(index+1)+' / '+entries.length;label.textContent=entries[index].label;prev.disabled=index===0;next.disabled=index===entries.length-1;}
function go(step){const target=entries[index+step];if(target)location.assign(target.url);}
prev.addEventListener('click',()=>go(-1));next.addEventListener('click',()=>go(1));refresh();document.body.append(dock);
})();

/* Desktop shows the full table of contents; mobile starts with a compact closed disclosure. */
(()=>{const toc=document.querySelector('.psh-toc-details');if(!toc)return;const media=window.matchMedia('(max-width:900px)');const sync=()=>{toc.open=!media.matches;};sync();media.addEventListener?.('change',sync);})();

/* Phật Số Học: load the expandable, non-fixed profile module library. */
(async()=>{
 const root=document.querySelector('#pshModuleLibrary');if(!root)return;
 const count=document.querySelector('#pshModuleCount'),search=document.querySelector('#pshModuleSearch');
 const bar=document.querySelector('#pshSelectionBar'),selectedCount=document.querySelector('#pshSelectionCount'),selectedNames=document.querySelector('#pshSelectionNames');
 const selected=new Map();
 const escHtml=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 function refreshSelected(){
  const n=selected.size;
  if(count)count.textContent='Thư viện có '+root.querySelectorAll('.psh-module-card').length+' mô-đun · '+root.querySelectorAll('.psh-module-group').length+' nhóm';
  if(bar)bar.hidden=n===0;
  if(selectedCount)selectedCount.textContent=n+' mô-đun đã chọn';
  if(selectedNames)selectedNames.textContent=[...selected.values()].join(' · ')||'Chưa chọn mô-đun nào.';
 }
 try{
  const response=await fetch('../data/catalog/phat-so-hoc-profile-modules-v2.json',{cache:'no-cache'});
  if(!response.ok)throw new Error('Không tải được thư viện mô-đun ('+response.status+').');
  const data=await response.json();
  const groups=Array.isArray(data.groups)?data.groups:[];
  const total=groups.reduce((sum,g)=>sum+(Array.isArray(g.modules)?g.modules.length:0),0);
  root.innerHTML=groups.map(group=>`
   <article class="psh-module-group" data-group-id="${escHtml(group.id)}">
    <header class="psh-module-group-head">
     <img src="./images/${escHtml(group.image)}" alt="Minh họa ${escHtml(group.title)}" width="960" height="520" loading="eager" decoding="async">
     <div><h3>${escHtml(group.title)}</h3><p>${group.modules.length} mô-đun độc lập · có thể mở từng mục</p></div>
    </header>
    <div class="psh-module-list">
     ${group.modules.map(module=>`
      <details class="psh-module-card" data-module-id="${escHtml(module.id)}">
       <summary>${escHtml(module.title)}</summary>
       <div class="psh-module-body">
        <p>${escHtml(module.description)}</p>
        <div class="psh-module-fields">
         <div><b>Dữ liệu cần có</b><span>${escHtml(module.inputs)}</span></div>
         <div><b>Đầu ra</b><span>${escHtml(module.outputs)}</span></div>
        </div>
        <p class="tiny muted">${escHtml(module.interaction)}</p>
        <button type="button" class="psh-module-select" data-module-select="${escHtml(module.id)}" data-module-title="${escHtml(module.title)}" aria-pressed="false">＋ Chọn mô-đun</button>
       </div>
      </details>`).join('')}
    </div>
   </article>`).join('');
  if(count)count.textContent='Thư viện có '+total+' mô-đun · '+groups.length+' nhóm hồ sơ';
  root.addEventListener('click',event=>{
   const button=event.target.closest('[data-module-select]');if(!button)return;
   const id=button.dataset.moduleSelect,title=button.dataset.moduleTitle;
   if(selected.has(id)){selected.delete(id);button.setAttribute('aria-pressed','false');button.textContent='＋ Chọn mô-đun';}
   else{selected.set(id,title);button.setAttribute('aria-pressed','true');button.textContent='✓ Đã chọn';}
   refreshSelected();
  });
  search?.addEventListener('input',()=>{
   const q=search.value.trim().toLocaleLowerCase('vi');
   root.querySelectorAll('.psh-module-group').forEach(group=>{
    let visible=0;
    group.querySelectorAll('.psh-module-card').forEach(card=>{
     const show=!q||card.textContent.toLocaleLowerCase('vi').includes(q);
     card.hidden=!show;if(show)visible++;
    });
    group.hidden=visible===0;
   });
  });
  document.querySelector('#pshClearSelection')?.addEventListener('click',()=>{
   selected.clear();root.querySelectorAll('[data-module-select]').forEach(button=>{button.setAttribute('aria-pressed','false');button.textContent='＋ Chọn mô-đun';});refreshSelected();
  });
  refreshSelected();
 }catch(error){
  root.innerHTML='<p class="error-text">Chưa tải được thư viện hồ sơ. Hãy tải lại trang để thử lại.</p>';
  if(count)count.textContent='Thư viện chưa tải được';
 }
})();