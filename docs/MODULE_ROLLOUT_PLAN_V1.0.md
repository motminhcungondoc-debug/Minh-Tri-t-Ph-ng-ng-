# KẾ HOẠCH TRIỂN KHAI MÔ-ĐUN TRI THỨC THEO PHỤ THUỘC
Phiên bản: 1.0.0  
Ngày: 10/12/2026  
Mục tiêu: xây từng mô-đun có tính toán/tra cứu thực, nguồn kiểm chứng và điều kiện nghiệm thu; không chạy theo số lượng.

## 1. Hai luồng triển khai song song
### Luồng nền tảng kỹ thuật
1. JDN/lịch Gregory và quy đổi múi giờ.
2. Điểm sóc, âm lịch Việt Nam, tháng nhuận.
3. 24 tiết khí và thời điểm chuyển tiết.
4. Can Chi năm/tháng/ngày/giờ theo từng quy ước.
5. Bát Tự/Tứ Trụ.
6. Tử Vi Đẩu Số.
7. Bát Trạch, Huyền Không và các hệ phong thủy khác.
8. Thần số học Pythagoras và Chaldean tách riêng.
9. Bói Kiều và Bói bài Tây sau khi đủ corpus/phương pháp.
10. Các phương pháp dự án định nghĩa sau khi được duyệt.

### Luồng tri thức và tư liệu
- Xây source register có metadata/rights.
- Phân loại ngành khoa học, triết học, văn bản cổ, truyền thống và phương pháp.
- Thu thập tư liệu, đối chiếu dị bản, dịch thuật và chú giải.
- Thiết kế phỏng vấn thích ứng và nghiên cứu thang đo tâm lý.
- Việc nghiên cứu có thể song song, nhưng không bật engine khi chưa đạt cổng.

## 2. Thứ tự module kỹ thuật
### M00 — Calendar Foundation
- JDN, Gregorian, timezone, kiểm thử ngày nhuận và biên.
- Trạng thái hiện tại: đã có JDN và Can Chi ngày/giờ một phần; test Node chưa chạy trên checkout thật.

### M01 — Vietnamese Lunar Calendar
- Tính thời điểm sóc bằng thuật toán thiên văn có nguồn.
- Xác định ngày đầu tháng theo múi giờ Việt Nam UTC+7.
- Xác định trung khí và tháng nhuận theo quy tắc được đặc tả.
- Đối chiếu bảng lịch chính thức/độc lập trên nhiều năm và ca gần nửa đêm.
- Không copy code không rõ licence; clean-room từ công thức công bố hoặc dùng thư viện có licence phù hợp và giữ attribution.

### M02 — Solar Terms
- Tính kinh độ biểu kiến Mặt Trời và thời điểm 24 tiết khí.
- Ghi rõ thuật toán thiên văn, delta-T, độ chính xác, timezone.
- Test thời điểm chuyển tiết và ca sát ranh giới.

### M03 — Full Can Chi
- Can Chi năm theo từng convention (Tết hoặc Lập Xuân) và tháng theo tiết khí.
- Can Chi ngày và giờ; quy ước giờ Tý 23:00/00:00 được chọn tường minh.
- Ghi nguồn và trường phái; không tự chọn ngầm.

### M04 — Bát Tự
- Chỉ sau M01–M03.
- Tách quy tắc lập trụ, tàng can, thập thần, đại vận và dụng thần theo trường phái.
- Không tuyên bố dự đoán đã được khoa học xác nhận.

### M05 — Tử Vi Đẩu Số
- Xác định trường phái, quy tắc lịch, tháng nhuận, giờ sinh, an cung/an sao, Tứ Hóa và hạn.
- Có bộ lá số chuẩn đối chiếu độc lập trước khi viết engine.

### M06 — Phong thủy
- Bát Trạch, Huyền Không, Loan đầu, Tam hợp là các module/method riêng.
- Ghi rõ la bàn, tọa/hướng, vận, năm biên, cách đo và trường phái.
- Không nhập kết quả môi trường thành chẩn đoán sức khỏe hoặc bảo đảm tài lộc.

### M07 — Thần số học
- Pythagoras và Chaldean là hai method riêng.
- Công bố bảng chữ, xử lý tên tiếng Việt/dấu, tên khai sinh/tên thường dùng, master number và cách rút gọn.
- Tính đúng không chứng minh khả năng dự đoán nhân cách.

### M08 — Phật Số Học và Duyên Khởi Số Học
- Là phương pháp PROJECT_DEFINED.
- Trước khi code: người dùng duyệt mục tiêu, khái niệm, công thức, nguồn Phật học và giới hạn.
- Không gán công thức mới cho kinh điển.

### M09 — Bói Kiều
- Chọn một ấn bản làm corpus chuẩn, đủ 3.254 câu theo cấu trúc ấn bản đó.
- Đối chiếu ảnh scan, đếm câu tự động và review thủ công.
- Tách rút câu, văn bản gốc, chú giải văn học và diễn giải chiêm nghiệm.
- Chưa đủ quyền thì chỉ lưu metadata/link, không nhúng toàn văn.

### M10 — Bói bài Tây
- Bộ bài 52 lá, thuật toán xào/rút, seed tái lập, trải bài.
- Mỗi hệ nghĩa lá và trải bài là một school pack riêng.
- Không trộn nghĩa hoặc khẳng định dự đoán chắc chắn.

### M11 — Dấu vân tay
- Chỉ giáo dục về sinh học vân da, lịch sử phân loại và quyền riêng tư.
- Không có engine tính cách/trí thông minh/nghề nghiệp.
- Không thu ảnh vân tay trong bản đầu.

### M12 — Psychology & Personality
- Intake hiện tại là tự phản ánh, không phải thang đo chuẩn hóa.
- Xây thư viện khái niệm có nguồn và công cụ tự quan sát.
- Thang đo chuẩn hóa chỉ tích hợp sau rà quyền, dịch/thích nghi, pilot và kiểm định phù hợp.
- Tách mô tả nhóm khỏi chẩn đoán cá nhân.

### M13 — Philosophy & Reflection
- Thư viện trường phái, khái niệm, lập luận, câu hỏi chiêm nghiệm và bài tập.
- Trích dẫn đúng bản dịch/ấn bản; không biến triết học thành bài test tính cách.

### M14 — Hán Nôm, nghi lễ và văn bản
- Corpus theo từng bản/ấn bản, lớp nguyên bản/phiên âm/dịch/chú giải.
- Có metadata người viết, biên soạn, chép, dịch, chú giải với bằng chứng.
- Kiểm tra quyền từng lớp dữ liệu.

## 3. Cổng cho phép module tham gia HUMAN UNDERSTANDING CORE
- GATE 0: chỉ có tên trong danh mục.
- GATE 1: có nguồn và phạm vi.
- GATE 2: có đặc tả và quyền.
- GATE 3: engine hoặc quy trình tra cứu hoạt động.
- GATE 4: test kỹ thuật và đối chiếu độc lập.
- GATE 5: review chuyên môn, giới hạn và an toàn.
- GATE 6: được phép tham gia báo cáo với nhãn và phạm vi giới hạn.

Module không đạt gate không được phát claim cá nhân hóa.

## 4. Việc làm ngay
1. Chốt tài liệu nền và hồ sơ module.
2. Rà registry và source register để mỗi mục có trạng thái trung thực.
3. Tiếp tục M01 âm lịch Việt Nam.
4. Hoàn thiện M02 tiết khí và M03 Can Chi.
5. Chỉ sau đó triển khai Bát Tự.
6. Xây các gói tư liệu tâm lý, triết học, Hán Nôm song song, không giả lập thang đo hoặc engine.
