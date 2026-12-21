(()=>{
 const form=document.getElementById('pshBirthForm');if(!form)return;
 const dateInput=document.getElementById('pshBirthDate'),mount=document.getElementById('pshBirthResult');
 const engine=window.MinhTrietPhatSoHoc;
 const today=new Date();dateInput.max=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
 const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 if(!engine){mount.textContent='Chưa tải được bộ tính Phật Số Học. Hãy tải lại trang.';return;}
 form.addEventListener('submit',event=>{
  event.preventDefault();
  try{
   const report=engine.buildReport(dateInput.value,{});
   const a=report.date_analysis;
   const bars=a.frequency.map(item=>'<div class="psh-digit"><b>'+item.digit+'</b><span>xuất hiện '+item.count+' lần</span></div>').join('');
   const grid=report.lo_shu_grid.map(cell=>'<div class="psh-lo-shu-cell"><b>'+cell.digit+'</b><span>'+cell.count+'</span></div>').join('');
   const lenses=engine.lenses.map(item=>'<li><b>'+esc(item.label)+':</b> '+esc(item.description)+'</li>').join('');
   const date=new Date(dateInput.value+'T00:00:00Z');
   const dateText=new Intl.DateTimeFormat('vi-VN',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(date);
   mount.innerHTML='<article class="psh-reading-sheet" id="pshPrintableReport"><div class="eyebrow">MINH TRIẾT PHƯƠNG ĐÔNG · PHẬT SỐ HỌC 佛數學 · PHƯƠNG PHÁP '+esc(a.method_version)+'</div><h4>Bản đọc mô tả chữ số và gợi mở tự quán</h4><p><b>Ngày nhập:</b> '+esc(dateText)+'</p><p>Đây là phép đếm chữ số theo ngày Gregorian. Kết quả chỉ mô tả dữ liệu đầu vào, không phải dự báo số phận, tính cách, trí tuệ, sức khỏe hay tương lai.</p><div class="psh-reading-stats"><div class="psh-reading-stat"><span>Tổng chữ số</span><b>'+a.digit_sum+'</b></div><div class="psh-reading-stat"><span>Tổng rút gọn</span><b>'+a.reduced_digit_sum+'</b></div><div class="psh-reading-stat"><span>Số 0</span><b>'+a.zero_count+'</b></div></div><h4>Bản đồ tần suất chữ số</h4><div class="psh-digit-grid">'+bars+'</div><h4>Lạc Thư · sơ đồ truyền thống</h4><p>Lạc Thư là lớp biểu tượng số học truyền thống Trung Hoa, không phải giáo lý Phật giáo và không phải phép đo khoa học. Bảng dưới đây chỉ đặt tần suất các chữ số 1–9 vào bố cục Lạc Thư đã cố định của dự án; số 0 được báo riêng.</p><div class="psh-lo-shu-grid" style="display:grid;grid-template-columns:repeat(3,minmax(64px,1fr));gap:8px;max-width:320px">'+grid+'</div><p class="tiny muted">Mỗi ô hiển thị số Lạc Thư và số lần chữ số đó xuất hiện trong ngày nhập.</p><h4>12 trục quán chiếu của dự án</h4><p>Đây là bộ câu hỏi phản tư do dự án thiết kế, không phải danh mục “12 căn cơ” được xác lập trong kinh điển. Chưa chấm điểm vì người dùng chưa trả lời bảng hỏi; không suy ra các trục này từ ngày sinh.</p><ol>'+lenses+'</ol><h4>Giới hạn phương pháp</h4><ul>'+a.limitations.map(item=>'<li>'+esc(item)+'</li>').join('')+'</ul><p>Phật học được trình bày như hệ thống giáo lý và thực hành riêng; các phép số Lạc Thư, Pythagoras, Chaldean, Tử Vi và Bát Tự không được gộp thành một công thức.</p><div class="psh-reading-actions"><button type="button" class="btn primary" id="pshPrintReport">In / Lưu PDF</button><button type="button" class="btn outline" id="pshClearReport">Xóa bản đọc</button></div></article>';
   document.getElementById('pshPrintReport').addEventListener('click',()=>window.print());
   document.getElementById('pshClearReport').addEventListener('click',()=>{mount.innerHTML='';form.reset();});
  }catch(error){mount.textContent=error.message||'Không thể tính dữ liệu ngày nhập.';}
 });
})();