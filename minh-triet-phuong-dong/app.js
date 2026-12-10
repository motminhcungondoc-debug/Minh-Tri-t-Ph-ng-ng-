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
const services=[['Phong thủy','Từ 1–2 triệu; chuyên sâu/khảo sát 2–5 triệu.'],['Tử vi','500.000–2 triệu.'],['Bát tự','500.000–2 triệu.'],['Thần số học','500.000–2 triệu.'],['Phật số học','500.000–2 triệu.'],['Duyên khởi số học','500.000–2 triệu.'],['Sinh trắc học dấu vân tay','500.000–2 triệu; có giới hạn khoa học và yêu cầu bảo vệ dữ liệu.'],['Khoa cúng trực tiếp','Từ 1 triệu; đi lại, lễ vật, nhân sự và địa điểm tính riêng.']];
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
if('serviceWorker'in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
