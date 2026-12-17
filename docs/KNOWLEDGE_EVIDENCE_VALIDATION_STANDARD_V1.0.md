# QUY CHUẨN TRI THỨC, NGUỒN, CHỨNG CỨ VÀ KIỂM CHỨNG
Phiên bản: 1.0.0  
Ngày: 10/12/2026  
Phạm vi: áp dụng cho mọi dữ liệu, văn bản, phép tính, mô-đun và báo cáo của Minh Triết Phương Đông.

## 1. Mục đích
Ngăn nội dung không rõ xuất xứ, công thức không tái lập, bản dịch sai, diễn giải vượt chứng cứ và sự nhầm lẫn giữa khoa học với truyền thống. Quy chuẩn này là cổng bắt buộc trước khi bất kỳ mô-đun nào được tham gia báo cáo cá nhân.

## 2. Phân tầng loại tri thức
Mỗi nguồn, dữ liệu và claim phải có một hoặc nhiều nhãn:
- EMPIRICAL_RESEARCH: nghiên cứu thực nghiệm, tổng quan hệ thống, phân tích gộp hoặc nghiên cứu quan sát.
- PROFESSIONAL_STANDARD: chuẩn nghề nghiệp, hướng dẫn thực hành, tiêu chuẩn đánh giá.
- PRIMARY_TEXT: văn bản gốc, bản khắc/in/scan hoặc nguồn sơ cấp.
- SCHOLARLY_SECONDARY: nghiên cứu học thuật phân tích văn bản, lịch sử hoặc truyền thống.
- HISTORICAL_CULTURAL: tư liệu lịch sử, văn hóa, dân tộc học.
- DETERMINISTIC_METHOD: quy tắc tính có thể tái lập.
- TRADITIONAL_SCHOOL: diễn giải theo trường phái/truyền thống.
- PROJECT_DEFINED: phương pháp do dự án xây dựng.
- REFLECTIVE: câu hỏi chiêm nghiệm, không khẳng định sự thật.
- UNVERIFIED: chưa xác minh; không được dùng làm căn cứ kết luận.

Không suy ra tính đúng khoa học từ tuổi đời, mức độ phổ biến, uy tín người truyền bá hoặc độ chính xác của phép tính.

## 3. Thứ bậc và đối chiếu nguồn
Ưu tiên phù hợp theo câu hỏi:
1. Văn bản gốc/ấn bản gốc hoặc dữ liệu chính thức có thẩm quyền.
2. Tiêu chuẩn chuyên môn, tài liệu kỹ thuật chính thức, nghiên cứu bình duyệt.
3. Sách chuyên khảo học thuật, ấn bản phê bình, nghiên cứu lịch sử đáng tin.
4. Cơ sở dữ liệu học thuật hoặc thư viện có metadata rõ.
5. Nguồn phổ thông có biên tập.
6. Blog, diễn đàn, mạng xã hội: chỉ là đầu mối tìm kiếm, không đủ làm nguồn chuẩn duy nhất.

Một nguồn chính thức vẫn có thể sai hoặc không phù hợp phạm vi; phải đối chiếu độc lập khi có hệ quả lớn, tranh luận hoặc dị bản.

## 4. Hồ sơ nguồn bắt buộc
Mỗi nguồn trong source register cần có:
- source_id ổn định;
- tên chính xác, tác giả/tổ chức, người biên tập/dịch nếu có;
- năm, phiên bản, ấn bản, nhà xuất bản;
- URL hoặc mã thư viện/DOI/ISBN/ký hiệu lưu trữ;
- loại nguồn, ngôn ngữ, phạm vi nội dung;
- vị trí trích dẫn: trang, chương, mục, câu, số hiệu hoặc timestamp;
- quyền tác giả, giấy phép, quyền dữ liệu số, quyền ảnh/scan và điều kiện sử dụng;
- ngày truy cập/xác minh gần nhất;
- người rà soát và trạng thái xác minh;
- ghi chú mâu thuẫn, hạn chế và nguồn đối chiếu.

Không ghi “public domain” chỉ vì tác giả đã mất lâu; phải kiểm tra quyền của bản dịch, bản biên tập, ảnh scan, dữ liệu số và luật áp dụng.

## 5. Chuẩn dữ liệu và văn bản
- Bảo tồn nguyên bản bất biến; không sửa trực tiếp bản gốc.
- Tách lớp: ảnh/scan, transcription, phiên âm, dịch sát, dịch diễn nghĩa, chú giải, hiệu đính và metadata.
- Mỗi đoạn phải có định danh và liên kết về vị trí trong nguồn.
- Ghi dị bản song song, không âm thầm chọn một bản.
- OCR chỉ là bản nháp; ký tự Hán Nôm, tên riêng, số câu, dấu câu và chữ dị thể cần người kiểm tra.
- Ghi rõ phần mất, mờ, không đọc được hoặc phỏng đoán; không tự lấp chỗ trống.
- Dịch thuật phải giữ đủ câu/đoạn, đánh dấu chỗ không chắc và giải thích thuật ngữ.

## 6. Chuẩn kiểm chứng thuật toán
Mỗi engine phải có:
1. Định nghĩa bài toán và phạm vi hỗ trợ.
2. Trường phái/quy ước được chọn, các quy ước khác và lý do chọn.
3. Nguồn của từng quy tắc/bảng dữ liệu.
4. Kiểu dữ liệu, đơn vị, timezone, lịch, encoding và chuẩn hóa đầu vào.
5. Công thức hoặc thuật toán từng bước.
6. Ví dụ tính tay có kết quả kỳ vọng.
7. Test chuẩn độc lập, test biên, test sai và test hồi quy.
8. So sánh ít nhất hai nguồn độc lập nếu có thể.
9. Calculation trace không chứa dữ liệu riêng tư.
10. Phiên bản phương pháp và phiên bản dữ liệu.
11. Review độc lập và biên bản sai khác.
12. Tài liệu giới hạn, điều kiện không hỗ trợ và cách xử lý lỗi.

Phải kiểm tra các điểm dễ sai như ngày nhuận, năm nhuận, chuyển ngày, giờ biên, múi giờ, độ chính xác số, thứ tự rút ngẫu nhiên, xử lý dấu tiếng Việt, dị bản và thiếu dữ liệu.

## 7. Chuẩn đánh giá nghiên cứu tâm lý
- Xác định cấu trúc cần đo và mục đích sử dụng trước khi chọn thang đo.
- Kiểm tra quyền sử dụng từng bộ câu hỏi, hướng dẫn, khóa chấm và bản dịch.
- Phân biệt độ tin cậy, độ giá trị, tính công bằng, độ phù hợp văn hóa và khả năng khái quát.
- Bản dịch tiếng Việt cần quy trình dịch/thích nghi, rà soát chuyên gia, phỏng vấn nhận thức, pilot và kiểm định trên quần thể mục tiêu.
- Không áp dụng ngưỡng cắt/chẩn đoán nếu công cụ không được xác nhận cho mục đích đó.
- Không coi bài tự phản ánh do dự án viết là thang đo tâm lý chuẩn hóa.
- Không gắn nhãn bệnh lý, rối loạn hoặc nhân cách cố định từ câu trả lời ngắn.

## 8. Chuẩn diễn giải truyền thống
Mỗi diễn giải phải ghi:
- truyền thống, trường phái, thời kỳ và nguồn;
- quy tắc diễn giải gốc và biến thể;
- nội dung nào là mô tả văn bản, nội dung nào là niềm tin/truyền thống;
- không có bằng chứng thực nghiệm hay có nghiên cứu kiểm tra cụ thể;
- không biến biểu tượng thành kết luận chắc chắn về cá nhân;
- không đưa ra quyết định y tế, tài chính, pháp lý hoặc an toàn thay người dùng.

## 9. Phương pháp do dự án sáng tạo
Phật Số Học, Duyên Khởi Số Học hoặc bất kỳ phương pháp mới nào phải được gắn nhãn PROJECT_DEFINED. Hồ sơ cần:
- mục tiêu và câu hỏi mà phương pháp muốn hỗ trợ;
- định nghĩa từng thuật ngữ;
- nguồn truyền thống được tham chiếu, trích dẫn chính xác;
- phần nào là sáng tạo mới;
- công thức, quy tắc và lý do thiết kế;
- ví dụ tính tay, test độc lập, phân tích độ nhạy;
- giới hạn, rủi ro diễn giải và phản biện;
- phê duyệt phiên bản trước khi dùng trong ứng dụng.

Không gán công thức do dự án tạo cho Đức Phật, kinh điển hoặc một truyền thống lịch sử nếu không có chứng cứ văn bản.

## 10. Cổng trạng thái
- DISCOVERY: mới tìm thấy, chưa xác minh.
- SOURCE_REVIEW: đang kiểm tra nguồn/quyền.
- SPECIFIED: đã có đặc tả nhưng chưa có engine.
- IMPLEMENTED_UNVERIFIED: có mã nhưng chưa kiểm chứng đủ.
- TESTED: test kỹ thuật đạt nhưng chưa review độc lập.
- INDEPENDENTLY_REVIEWED: có review độc lập và ghi nhận.
- ACCEPTED_FOR_LIMITED_USE: được dùng trong phạm vi hẹp đã nêu.
- RELEASED: đủ điều kiện phát hành và đã kiểm tra thiết bị.
- DEPRECATED / BLOCKED: ngừng dùng hoặc bị chặn vì lỗi/quyền/an toàn.

Không dùng từ “đã kiểm chứng” khi chỉ có test do chính tác giả viết.

## 11. Mức độ chắc chắn
Không dùng một confidence score chung. Tách:
- computational_reproducibility: phép tính có tái lập không;
- source_quality: nguồn mạnh đến đâu;
- empirical_support: mức hỗ trợ thực nghiệm;
- interpretation_scope: mức độ diễn giải được phép;
- user_context_completeness: bối cảnh người dùng còn thiếu gì.

Độ chắc chắn của phép tính không làm tăng độ chắc chắn của lời luận giải.

## 12. Quyền sử dụng và bảo vệ dữ liệu
- Không tải hàng loạt hoặc sao chép nguồn nếu điều khoản cấm.
- Không dùng nội dung chỉ có quyền xem như thể có quyền phân phối.
- Giữ attribution, licence, share-alike và điều kiện phi thương mại khi áp dụng.
- Không đưa dữ liệu cá nhân, ngày sinh thật, câu trả lời riêng tư, ảnh sinh trắc hoặc thông tin tài khoản vào repository, log hay test fixture.
- Test dùng dữ liệu tổng hợp hoặc dữ liệu đã được phép sử dụng.
