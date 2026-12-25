# Hồ sơ sống và luận giải đối thoại thích ứng — v0.3
Ngày: 15/12/2026

## Quyết định sản phẩm
Thay phiếu khai dài bằng luồng hội thoại có điều phối câu hỏi. Mỗi màn hình chỉ hỏi một câu hoặc một cụm rất ngắn. Câu tiếp theo phụ thuộc câu trả lời trước, lựa chọn chuyên đề, dữ liệu còn thiếu và mục tiêu do người dùng nêu.

## Ba tầng trải nghiệm
1. **Tầng 1 — Làm quen (3–5 câu):** lý do tìm đến, giai đoạn cuộc đời, nhóm tuổi, thay đổi mong muốn. Không yêu cầu ngay ảnh, dấu vân tay, ngày giờ sinh, cân nặng hay thông tin nhạy cảm.
2. **Tầng 2 — Tìm hiểu có mục tiêu:** chọn một hay nhiều lăng kính; chỉ hỏi dữ liệu thực sự cần cho từng mô-đun. Mỗi mô-đun có câu hỏi ngắn, có thể bỏ qua, và mở rộng theo câu trả lời.
3. **Tầng 3 — Đối thoại chuyên sâu:** AI phản hồi tóm tắt, xác nhận hiểu đúng, chọn một điểm cần đào sâu, hỏi tiếp một câu; phát hiện mâu thuẫn thì hỏi làm rõ, không tự phán đoán. Ghi checkpoint sau mỗi chặng.

## Nội dung hồ sơ
- Thông tin tự khai: nhóm tuổi, giai đoạn sống, học tập, kinh nghiệm, kỹ năng, cách học, thói quen giải quyết vấn đề, sở thích, nguồn lực, giới hạn, mục tiêu.
- Hệ truyền thống: Tử Vi, Bát Tự, Phong thủy, Phật Số Học, Thần số học, Kinh Dịch, Quan Âm. Mỗi hệ có edition/school/rule version riêng.
- Sinh trắc học: chỉ được mô tả/đo lường tác vụ cụ thể có căn cứ. Phân loại hoa văn vân tay (loop/whorl/arch) nếu có ảnh ở phiên bản tương lai, phải có đồng ý riêng, xử lý tối thiểu, không lưu ảnh gốc mặc định, không dùng để nhận dạng danh tính, suy đoán IQ, tính cách, năng lực, sức khỏe hoặc số phận.
- Khuôn mặt/ngũ quan: nếu xây dựng phân tích hình thái, phải tách landmark đo được khỏi diễn giải nhân tướng học. Nhân tướng học gắn nhãn TRADITION/CULTURAL_INTERPRETATION, không phải khoa học dự đoán con người. Không nhận dạng danh tính, giới tính, xu hướng tính dục, cảm xúc, trí tuệ hay tính cách từ khuôn mặt.
- Giọng nói: cho phép nhập giọng nói thành văn bản nếu có consent; không nhận dạng người nói hoặc suy luận giới, cảm xúc, trí tuệ, tính cách từ giọng.
- Chiều cao/cân nặng: chỉ theo dõi thay đổi hoặc chỉ số mô tả. BMI người trưởng thành chỉ là công cụ sàng lọc thô, không phải chẩn đoán; với người dưới 18 tuổi không dùng ngưỡng BMI người lớn.
- Tuổi/học vấn: không dùng tuổi để kết luận trình độ tư duy; không dùng bằng cấp để xếp hạng năng lực. Năng lực cần khảo sát qua kỹ năng, kinh nghiệm, tình huống và tự đánh giá có kiểm tra chéo.
- Bản dạng giới/biểu hiện giới/đại từ: tự khai, tùy chọn, không suy đoán. Vai trò quan hệ như top/bottom/vers tách riêng và chỉ hỏi khi thực sự liên quan.

## Bộ hỏi thích ứng
- Tầng khởi đầu chỉ 3–5 câu.
- Tối đa một câu chính trên màn hình; có nút bỏ qua/quay lại; lưu nháp cục bộ.
- Mỗi câu có purpose, domain, sensitivity, required/optional, branch conditions, follow-up triggers, provenance.
- Không hỏi trùng dữ liệu đã có; nếu dữ liệu cũ có thể đã thay đổi thì hỏi xác nhận thay vì hỏi lại từ đầu.
- Không mở đồng thời tất cả mô-đun. Chỉ mở mô-đun người dùng chọn hoặc câu trả lời cho thấy cần thiết.
- Khi người dùng trả lời dài, AI tóm tắt 2–4 ý và hỏi “tớ hiểu đúng chưa?” trước khi đi sâu.
- Hỏi một điểm một lần; không bắn chuỗi câu hỏi dài.
- Không tạo hồ sơ suy luận về IQ, năng lực trí tuệ, bệnh lý hay tính cách cố định.

## Đầu ra mỗi checkpoint
1. Điều người dùng đã nói (USER_REPORT).
2. Dữ kiện đo/nhập (MEASURED / USER_PROVIDED).
3. Diễn giải trường phái (TRADITION + edition/school).
4. Điều chưa rõ hoặc mâu thuẫn (UNKNOWN / NEEDS_CLARIFICATION).
5. Điểm mạnh và nguồn lực do người dùng xác nhận.
6. Một hành động 7 ngày, kế hoạch 30 ngày, hướng 12 tháng.
7. Câu hỏi tiếp theo duy nhất, có lý do hỏi.
8. Lịch sử thay đổi và phiên bản.

## Hệ thống thời gian và hồ sơ
- Mã hồ sơ lâu dài cấp ở server sau khi auth, consent, export/delete và bảo mật được triển khai.
- Mỗi lần luận giải là một session nối vào hồ sơ; lưu input snapshot, domain rule versions, source versions, AI prompt/version, checkpoint và user corrections.
- Tuần/tháng/năm/giai đoạn đời phải xác định date range và calendar convention; tách dự báo truyền thống khỏi kế hoạch hành động và kết quả thực tế.
- Cho phép người dùng sửa, tải xuống và yêu cầu xóa dữ liệu.

## Trạng thái bản thử nghiệm v0.3
- Tạo luồng hỏi từng câu, 4 câu khởi đầu, sau đó hỏi sâu theo lăng kính chọn.
- Sinh mã tạm và JSON tải xuống trong trình duyệt.
- Chưa gọi AI, chưa nhận ảnh vân tay/khuôn mặt, chưa nhận dạng giọng nói, chưa lưu server, chưa cấp mã hồ sơ lâu dài.
- Cần QA mobile, accessibility, branching, dữ liệu bỏ qua, export, privacy copy trước khi public.
