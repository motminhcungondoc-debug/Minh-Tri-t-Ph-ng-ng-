import { calculateBirthDateNumbers } from './birth-reading-core.mjs';
(() => {
  const form = document.getElementById('pshBirthForm');
  if (!form) return;
  const dateInput = document.getElementById('pshBirthDate');
  const today = new Date();
  dateInput.max = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const mount = document.getElementById('pshBirthResult');
  const esc = value => String(value).replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
  form.addEventListener('submit', event => {
    event.preventDefault();
    try {
      const result = calculateBirthDateNumbers(dateInput.value);
      const date = new Date(0);
      date.setUTCFullYear(result.year, result.month - 1, result.day);
      date.setUTCHours(0, 0, 0, 0);
      const dateText = new Intl.DateTimeFormat('vi-VN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
      const bars = result.counts.map((count, digit) => '<div class="psh-digit"><b>' + digit + '</b><span>xuất hiện ' + count + ' lần</span></div>').join('');
      mount.innerHTML = '<article class="psh-reading-sheet" id="pshPrintableReport">' +
        '<div class="eyebrow">MINH TRIẾT PHƯƠNG ĐÔNG · PHẬT SỐ HỌC 佛數學</div><h4>Bản đọc khởi điểm từ ngày sinh</h4>' +
        '<p><b>Ngày sinh:</b> ' + esc(dateText) + '</p>' +
        '<p>Đây là phép tính số học theo quy ước phương pháp 0.1 của Minh Triết. Các chỉ số chỉ mô tả cấu trúc chữ số của ngày sinh; không phải thang đo tính cách, năng lực, nghiệp hay số phận.</p>' +
        '<div class="psh-reading-stats"><div class="psh-reading-stat"><span>S · Tổng chữ số YYYYMMDD</span><b>' + result.S + '</b></div>' +
        '<div class="psh-reading-stat"><span>R · Căn số của S</span><b>' + result.R + '</b></div>' +
        '<div class="psh-reading-stat"><span>D · Căn số ngày sinh</span><b>' + result.D + '</b></div>' +
        '<div class="psh-reading-stat"><span>M · Căn số tháng sinh</span><b>' + result.M + '</b></div>' +
        '<div class="psh-reading-stat"><span>Y · Căn số năm sinh</span><b>' + result.Y + '</b></div></div>' +
        '<p><b>Quy tắc:</b> S = tổng chữ số của YYYYMMDD; R = 0 nếu S = 0, nếu S lớn hơn 0 thì R = 1 + ((S − 1) mod 9). D, M, Y là căn số của ngày, tháng, năm riêng rẽ. Bản ghi giữ cả tổng gốc và căn số.</p>' +
        '<h4>Bản đồ tần suất chữ số</h4><p>Các chữ số xuất hiện nhiều nhất: <b>' + esc(result.mostFrequent.join(' · ')) + '</b> (' + result.highestFrequency + ' lần). Đây là phép đếm mô tả, không gán ý nghĩa tâm lý hay tiên đoán.</p>' +
        '<div class="psh-digit-grid">' + bars + '</div><h4>Năm lớp tự quán theo Ngũ uẩn</h4>' +
        '<p>Những câu hỏi sau được gợi mở từ khung khái niệm Phật học; chúng không được suy ra từ ngày sinh.</p>' +
        '<ol><li><b>Sắc:</b> Điều gì trong sức khỏe, nhịp sinh hoạt và môi trường vật chất đang ảnh hưởng rõ nhất đến đời sống của tôi?</li>' +
        '<li><b>Thọ:</b> Những cảm giác dễ chịu, khó chịu hoặc trung tính nào thường chi phối phản ứng của tôi?</li>' +
        '<li><b>Tưởng:</b> Tôi đang nhìn sự việc qua ký ức, định kiến hay cách gọi tên nào?</li>' +
        '<li><b>Hành:</b> Thói quen và khuynh hướng hành động nào đang lặp lại; điều kiện nào duy trì chúng?</li>' +
        '<li><b>Thức:</b> Tôi đang nhận biết điều gì, và điều gì mình chưa biết hoặc chưa kiểm chứng?</li></ol>' +
        '<h4>Nhìn theo duyên khởi</h4><p>Hãy chọn một vấn đề đang quan tâm và tự hỏi: (1) những điều kiện nào làm nó phát sinh; (2) điều kiện nào đang duy trì; (3) yếu tố nào nằm trong khả năng thay đổi; (4) ai hoặc điều gì có thể hỗ trợ thay đổi ấy?</p>' +
        '<h4>Gợi ý bước tiếp theo</h4><p>Ngày sinh là một dữ kiện nhỏ trong toàn bộ đời sống. Muốn có hồ sơ luận giải sâu, cần thêm câu hỏi thực tế, dữ liệu phù hợp và đối chiếu riêng từng hệ thống. Không trộn các quy tắc thành một công thức chung khi chưa xác định trường phái.</p>' +
        '<div class="psh-reading-actions"><button type="button" class="btn primary" id="pshPrintReport">In hoặc lưu PDF</button><button type="button" class="btn outline" id="pshClearReport">Xóa bản đọc trên màn hình</button></div></article>';
      document.getElementById('pshPrintReport').addEventListener('click', () => window.print());
      document.getElementById('pshClearReport').addEventListener('click', () => { mount.innerHTML = ''; form.reset(); });
    } catch (error) { mount.textContent = error.message; }
  });
})();
