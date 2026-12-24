# Phật Số Học — phương pháp và engine v0.2

Ngày: 21/12/2026  
Trạng thái: **DRAFT — nội bộ — chưa thẩm định độc lập — chưa nghiệm thu production**

## 1. Ranh giới học thuật

“Phật Số Học” là tên sản phẩm do dự án sử dụng cho một khung học tập/chiêm nghiệm hiện đại. Không tuyên bố đây là hệ thống số học thống nhất được kinh điển Phật giáo xác lập.

Tách riêng bốn lớp:
1. Phép toán chữ số theo ngày Gregorian.
2. Lạc Thư — biểu tượng số học truyền thống Trung Hoa, không phải giáo lý Phật giáo.
3. Văn bản/giáo lý Phật học có cấu trúc số, như Tứ Diệu Đế, Ngũ Uẩn, Thập Nhị Nhân Duyên, Thất Giác Chi và 37 Phẩm Trợ Đạo.
4. Câu hỏi tự phản tư do dự án biên soạn.

Không gộp Pythagoras, Chaldean, Tử Vi, Bát Tự, Phong thủy hoặc các trường phái khác vào một công thức.

## 2. Phép tính S/R/D/M/Y

Engine: `src/phat-so-hoc/engine.js`, version 0.2.0.

- Chuỗi ngày: `YYYYMMDD`.
- **S:** tổng tất cả chữ số của chuỗi ngày.
- **R:** rút gọn S bằng cách cộng chữ số lặp lại đến 1–9.
- **D:** rút gọn chữ số ngày sinh.
- **M:** rút gọn chữ số tháng sinh.
- **Y:** rút gọn chữ số năm sinh.
- Số 0 được đếm và hiển thị riêng; không tự gán ý nghĩa.

Đây là phép toán xác định, có thể tái lập. Nó không chứng minh các con số dự báo tính cách, trí tuệ, sức khỏe, nghề nghiệp, tài chính hoặc số phận. Không gọi S/R/D/M/Y là chỉ số khoa học hay giáo lý kinh điển.

## 3. Lạc Thư

Bố cục cố định: `4 9 2 / 3 5 7 / 8 1 6`.

- Mỗi ô hiển thị số Lạc Thư và tần suất chữ số tương ứng trong ngày nhập.
- Số 0 được báo riêng.
- Test bất biến: mỗi hàng, cột và hai đường chéo của bố cục đều có tổng 15.
- Đây là lớp biểu tượng tách biệt; không tự dùng để dự báo khách hàng.

## 4. 12 trục quán chiếu — bản thử nghiệm, không phải 12 căn cơ kinh điển

Engine hiện có 12 câu hỏi tự đánh giá: Chánh niệm, Từ bi, Trí tuệ, Tinh tấn, Nhẫn nại, Tự điều chỉnh, Học hỏi, Phụng sự, Kết nối, Cân bằng, Trách nhiệm và Chuyển hóa.

- Đây là taxonomy phản tư do dự án thiết kế.
- Người dùng tự chấm 1–5; cần ít nhất 8/12 câu trả lời để hiển thị ba chủ đề điểm cao.
- Không suy điểm từ ngày sinh, tên, giới tính, vân tay, chỉ tay hoặc nhân tướng.
- Không gọi đây là “12 căn cơ của Phật giáo” hoặc một chẩn đoán tâm lý.
- Chưa được Founder/reviewer độc lập duyệt; không coi là mô hình cuối cùng.

## 5. Phân biệt thuật ngữ “căn cơ”

Không đồng nhất:
- 12 xứ (āyatana): sáu căn và sáu trần.
- 12 nhân duyên (nidāna): cấu trúc giáo lý về duyên khởi.
- “Căn cơ” trong các văn cảnh Phật học: thuật ngữ có nhiều cách dùng theo văn bản/truyền thống, không mặc nhiên là một bảng 12 loại người.

Không có căn cứ để lấy ngày sinh rồi phân loại người dùng vào 12 nhóm và gán kết quả đó cho Đức Phật hoặc kinh điển. Trước khi đặt tên chính thức “engine 12 căn cơ”, cần một hồ sơ nghiên cứu văn bản và reviewer Phật học độc lập.

## 6. Báo cáo khách hàng

Chỉ hiển thị:
- Dữ liệu ngày nhập và phép tính S/R/D/M/Y có thể kiểm tra lại.
- Tần suất chữ số và bảng Lạc Thư theo version.
- Kết quả tự đánh giá nếu khách tự trả lời đủ câu.
- Câu hỏi phản tư và giới hạn phương pháp.

Không hiển thị:
- Dự báo bệnh tật, tuổi thọ, tai họa, hôn nhân, sinh con, nghề nghiệp hoặc thành công tài chính.
- Chẩn đoán y tế/tâm lý, kết luận IQ hoặc năng lực.
- Nội dung giả danh kinh điển.
- URL, citations, nguồn nghiên cứu hoặc metadata nội bộ.

## 7. Cổng kiểm thử

- Ngày Gregorian hợp lệ, năm nhuận, ngày sai, định dạng sai.
- S/R/D/M/Y, số 0, tần suất và Lạc Thư.
- 12 ID duy nhất; thiếu dữ liệu; điểm ngoài 1–5; đồng hạng.
- Test độc lập phải có expected values do người khác lập, không lấy lại chính thuật toán làm oracle.
- QA mobile, in/PDF, xóa dữ liệu, quyền riêng tư và reviewer học thuật.

## 8. Trạng thái

- Engine v0.2: đã viết; chờ CI mới nhất.
- S/R/D/M/Y: có test số học; chưa chứng minh giá trị dự báo.
- Lạc Thư: có bố cục và invariant test; cần rà soát lịch sử/biến thể.
- 12 trục quán chiếu: có API và bảng hỏi; chưa phải engine 12 căn cơ cuối cùng.
- Nội dung Phật học: các block hiện là bản nháp nội bộ, cần chuyên gia độc lập.
- Production: **chưa nghiệm thu**.
