# TIÊU CHUẨN ĐẶC TẢ VÀ NGHIỆM THU MÔ-ĐUN TRI THỨC
Phiên bản: 1.0.0  
Ngày: 10/12/2026  
Áp dụng: tất cả mô-đun khoa học, triết học, lịch pháp, huyền học, văn bản và nghi lễ.

## 1. Mục đích
Tạo một mẫu duy nhất để nghiên cứu, đặc tả, lập trình, kiểm thử, thẩm định và kết nối từng mô-đun với HUMAN UNDERSTANDING CORE. Mỗi mô-đun có hồ sơ riêng; không dùng một đoạn mô tả chung thay cho phương pháp thực tế.

## 2. Mẫu hồ sơ mô-đun
### A. Định danh
- module_id, tên tiếng Việt, tên nguyên ngữ, slug.
- nhóm tri thức, phân ngành, trường phái.
- module_version, method_version, data_version.
- owner/reviewer, ngày cập nhật, trạng thái.

### B. Mục tiêu và ranh giới
- câu hỏi mô-đun trả lời;
- người dùng mục tiêu;
- phạm vi hỗ trợ;
- trường hợp không hỗ trợ;
- rủi ro khi hiểu sai.

### C. Lịch sử và học thuật
- nguồn gốc và niên đại;
- tác giả, người biên soạn, dịch giả, truyền thừa nếu xác minh được;
- ấn bản và dị bản;
- tranh luận học thuật;
- thuật ngữ chuẩn và bảng đối chiếu.

### D. Phương pháp
- trường phái/phiên bản;
- tiên đề và quy tắc;
- đầu vào/đầu ra;
- công thức, bảng tra hoặc thủ tục;
- quy ước và giả định;
- ví dụ làm tay;
- ngoại lệ và lỗi.

### E. Dữ liệu và quyền
- nguồn từng trường dữ liệu;
- schema và định dạng;
- licence, attribution, quyền tái phân phối;
- dữ liệu gốc có được giữ bất biến không;
- chính sách cập nhật và sửa lỗi.

### F. Kiến trúc phần mềm
- engine thuần, adapter, UI, data files;
- phụ thuộc;
- API nội bộ;
- xử lý offline;
- chi phí/bộ nhớ/hiệu năng;
- không truyền dữ liệu cá nhân mặc định.

### G. Đầu ra và giải thích
- kết quả xác định được;
- diễn giải riêng theo trường phái;
- calculation trace;
- nguồn gắn với từng claim;
- cảnh báo, giả định và giới hạn;
- câu hỏi xác minh tiếp theo.

### H. Kiểm thử
- unit tests;
- golden/reference cases;
- boundary cases;
- invalid input;
- regression;
- đối chiếu nguồn độc lập;
- kiểm thử thiết bị yếu và offline khi có UI.

### I. An toàn và đạo đức
- loại dữ liệu cá nhân;
- consent và khả năng bỏ qua;
- rủi ro định kiến/nhãn hóa;
- ranh giới với tư vấn chuyên môn;
- phương án xử lý đầu ra gây hại hoặc không chắc chắn.

### J. Nghiệm thu
- nguồn được xác minh;
- quyền được rà soát;
- đặc tả được duyệt;
- engine chạy;
- test kỹ thuật đạt;
- review độc lập đạt;
- UI/thiết bị đạt;
- được phép tham gia báo cáo ở mức nào.

## 3. Hợp đồng adapter thống nhất
Mỗi adapter trả về một object có các trường khái niệm:
- schema_version;
- module_id, method_id, school_id, method_version, data_version;
- claim_id, claim_type;
- inputs_used (chỉ tên trường hoặc reference, không chứa giá trị nhạy cảm trong log);
- deterministic_output;
- traditional_interpretation;
- evidence_refs;
- rights_status;
- assumptions;
- calculation_trace;
- limitations;
- uncertainty_profile;
- warnings;
- follow_up_questions;
- reproducibility (seed, algorithm version nếu có).

Adapter không được tự ghi hồ sơ cá nhân hay gọi API ngoài. HUMAN UNDERSTANDING CORE là lớp duy nhất quyết định giai đoạn hội thoại và cách trình bày claim.

## 4. Cổng cho phép tham gia báo cáo
- Chỉ tra cứu: cho phép hiển thị tài liệu nguồn.
- Chỉ tính: cho phép hiển thị kết quả xác định, chưa cá nhân hóa.
- Diễn giải có giới hạn: cho phép hiển thị diễn giải đúng trường phái, có cảnh báo.
- Được tham gia đối chiếu: claim có thể đưa vào bảng so sánh, không tự quyết định kết luận.
- Được tham gia báo cáo cá nhân: chỉ khi phương pháp, nguồn, giới hạn, quyền và an toàn đã qua review; luôn gắn nhãn.
- Bị khóa: không xuất hiện trong kết luận nếu có lỗi nguồn, lỗi thuật toán, rủi ro hoặc tranh chấp quyền.

## 5. Quy tắc đặt tên và phiên bản
- module_id ổn định, không tái sử dụng.
- method_id khác module_id khi có nhiều phương pháp.
- school_id tách biệt, không gom các trường phái.
- phiên bản theo MAJOR.MINOR.PATCH; thay đổi công thức hoặc quy ước làm tăng MAJOR/MINOR tùy mức ảnh hưởng.
- dữ liệu nguồn có phiên bản độc lập với mã.
- mọi kết quả cũ phải có thể truy ra phiên bản đã tạo ra nó.

## 6. Checklist review chuyên môn
- Có ít nhất một người rà chuyên môn đúng lĩnh vực.
- Người review phải khai báo nguồn và xung đột lợi ích nếu có.
- Review không được thay thế bằng việc hỏi một mô hình AI tự xác nhận chính nó.
- Các sai khác phải ghi lại; không được che giấu bất đồng.
