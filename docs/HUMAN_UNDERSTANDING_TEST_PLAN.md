# Human Understanding Core — kế hoạch kiểm thử

Phiên bản: 0.1.0  
Trạng thái: tiêu chí đề xuất cho prototype; chưa có kết quả chạy thực tế.

## 1. Kiểm thử luồng hội thoại
- Người dùng bỏ qua câu hỏi: hệ thống không lặp lại câu hỏi nhạy cảm và không tự suy diễn.
- Người dùng không đồng ý: nhận định chuyển trạng thái disputed; không ép xác nhận.
- Thiếu dữ liệu: hệ thống ghi rõ chưa đủ căn cứ và hỏi tối đa một câu làm rõ mỗi lượt.
- Người dùng chọn dừng: không tiếp tục tạo báo cáo.
- Người dùng chỉ chọn một mô-đun: không tự chạy các mô-đun khác.

## 2. Kiểm thử phân loại chứng cứ
- Mỗi nhận định có đúng một claim_type.
- Phép tính tái lập được phải lưu method_version và calculation_trace.
- Diễn giải truyền thống phải có trường phái/nguồn tham chiếu và cảnh báo giới hạn.
- Nhận định nghiên cứu phải có trích dẫn, phạm vi và giới hạn.
- Không có điểm tổng hợp giả tạo về “độ chính xác tính cách”.

## 3. Kiểm thử quyền riêng tư
- Không lưu hồ sơ thật trong Git.
- Không thu ảnh vân tay thô trong bản đầu.
- Từ chối lưu hồ sơ nếu chưa có consent.profile_storage.
- Dữ liệu nhạy cảm không được hỏi khi chưa opt-in.
- Kiểm thử xuất, sửa, xóa hồ sơ trước khi có đồng bộ đám mây.

## 4. Kiểm thử mô-đun
Mỗi mô-đun phải có bộ kiểm thử riêng cho phép tính và dữ liệu. Không dùng việc “câu trả lời nghe hợp lý” làm tiêu chí xác nhận thuật toán.
- Tử Vi/Bát Tự: giờ sinh, múi giờ, ngày ranh tiết khí, tháng nhuận, quy ước trường phái.
- Phong thủy: hướng, phân cung, vận, trường phái và dữ liệu lịch.
- Số học: quy tắc chuẩn hóa tên, dấu tiếng Việt, số chủ, ví dụ đối chiếu.
- Bói Kiều: ấn bản, số câu, dị bản, chọn câu tái lập và bảo toàn nguyên văn.
- Bói bài Tây: đủ 52 lá, rút không hoàn lại, seed tái lập, mapping vị trí.
- Phật Số Học/Duyên Khởi Số Học: phiên bản phương pháp, ví dụ tính tay, phân biệt khung do dự án tạo với kinh điển.
- Dấu vân tay: chỉ kiểm tra nội dung giáo dục và quyền riêng tư; không kiểm tra suy luận tính cách.

## 5. Điều kiện nghiệm thu prototype
- Schema JSON hợp lệ.
- Câu hỏi có thể bỏ qua và không có câu hỏi bắt buộc về thông tin nhạy cảm.
- Luồng năm giai đoạn được điều phối đúng.
- Nhận định sơ bộ luôn ghi rõ nguồn và giới hạn.
- Không có hồ sơ cá nhân thật trong repository.
- Chạy được trên trình duyệt Android cấu hình thấp; đo hiệu năng trên thiết bị thật trước khi tuyên bố đạt.
