# Quy trình nhận định sơ bộ và đối thoại xác minh

Phiên bản: 0.1.0  
Trạng thái: bộ điều phối sơ bộ đã có mã; chưa có mô-đun luận giải hoàn chỉnh.

## Giai đoạn 1 — Intake
PWA hỏi từng câu về mục tiêu, cách ứng xử, công việc, ổn định và gia đình. Câu trả lời chỉ được tóm tắt như dữ liệu tự khai báo.

## Giai đoạn 2 — Nhận định sơ bộ
Bộ tạo báo cáo chỉ tiếp nhận các claim do mô-đun tri thức cung cấp. Mỗi claim phải có:
- loại nhận định;
- domain/method/version;
- căn cứ và giả định;
- giới hạn;
- trạng thái và câu hỏi cần xác minh.

Nếu không có claim hợp lệ, hệ thống trả về `awaiting_domain_results` và không bịa nhận định.

## Giai đoạn 3 — Đối thoại xác minh
Bộ điều phối lấy câu hỏi tiếp theo từ `next_question_ids`, mỗi lượt một câu. Phản hồi của người dùng được ghi nhận:
- đồng ý;
- đồng ý một phần;
- không đồng ý;
- chưa rõ;
- bỏ qua.

Khi người dùng không đồng ý, claim chuyển thành `disputed`; không tự sửa lời người dùng hoặc coi claim là sự thật.

## Giai đoạn 4 — Tổng hợp
Chỉ tổng hợp sau khi có kết quả từ mô-đun và đã cho người dùng cơ hội xác minh. Các loại claim được giữ tách biệt: tự khai báo, tính toán, nghiên cứu, truyền thống, giả thuyết và chiêm nghiệm.

## Giai đoạn 5 — Định hướng
Chỉ đưa gợi ý hành động phù hợp với dữ liệu đã xác minh; không chẩn đoán, tiên đoán chắc chắn hoặc quyết định thay người dùng.

## Giới hạn hiện tại
- Bộ tạo nhận định sơ bộ không tự tạo nội dung chuyên môn; nó chỉ tổ chức claim từ adapter.
- Chưa có engine Tử Vi, Bát Tự, Phật Số Học, Bói Kiều hoặc Bói bài Tây đủ chuẩn để phát sinh claim.
- Chưa tích hợp bước này vào giao diện PWA.
- Bộ kiểm thử Node được cung cấp; cần chạy tại máy phát triển trước khi nghiệm thu.
