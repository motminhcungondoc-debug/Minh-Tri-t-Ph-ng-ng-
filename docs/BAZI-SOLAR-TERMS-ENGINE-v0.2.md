# Bát Tự — tiết khí và trụ năm/tháng v0.2

Ngày: 21/12/2026  
Trạng thái: **DRAFT — nội bộ — chưa nghiệm thu toàn bộ Bát Tự**

## 1. Cơ sở lịch pháp

Bát Tự/Tứ Trụ không dùng tháng âm lịch làm tháng trụ. Ranh giới năm và tháng trong phương pháp này được xác định theo các tiết Jie (節), là các mốc kinh độ biểu kiến của Mặt Trời. Engine hiện tính 24 tiết khí, sau đó dùng 12 tiết Jie để xác định trụ tháng.

## 2. Bộ tính thiên văn

- Tệp: `src/calendar/solar-terms.js`
- Ephemeris: Astronomy Engine, dùng mô hình VSOP87; phiên bản được ghim tại commit `865d3da7d8112bbc7911238052c6af4aaf877181`.
- Thư viện có giấy phép MIT; giữ nguyên phần thông báo bản quyền và tệp LICENSE.
- Tính vị trí biểu kiến địa tâm của Mặt Trời; tìm thời điểm kinh độ đạt bội số 15° bằng tìm kiếm nhị phân.
- Tính theo UTC; chỉ chuyển sang giờ địa phương để hiển thị và so sánh thời điểm sinh.
- Mặc định UTC+7 cho Việt Nam hiện đại, nhưng chuỗi thời điểm sinh bắt buộc có offset rõ ràng.

Tài liệu của Astronomy Engine nêu độ chính xác góc khoảng 1 phút cung. Kiểm tra độc lập cho Lập Xuân 2026 khớp thời điểm công bố khoảng dưới một giây với một bảng tính VSOP87; vẫn đặt vùng cảnh báo 2 phút để không kết luận sai ở sát ranh giới.

## 3. Quy tắc trụ năm và tháng

- Trụ năm đổi tại Lập Xuân (315°), không đổi mặc định vào Tết âm lịch.
- Trụ tháng đổi tại 12 tiết Jie: 315°, 345°, 15°, 45°, 75°, 105°, 135°, 165°, 195°, 225°, 255°, 285°.
- Tháng Dần bắt đầu tại Lập Xuân; tiếp theo Mão, Thìn, Tỵ, Ngọ, Mùi, Thân, Dậu, Tuất, Hợi, Tý, Sửu.
- Can tháng được tính từ can năm theo quy tắc Ngũ Hổ Độn; phải giữ rõ bảng quy tắc trong code/test.
- Trụ ngày và giờ dùng module riêng `sexagenary-day-hour.js`, có quy tắc đổi ngày Tý được truyền tường minh.

## 4. An toàn tại ranh giới

- Engine đánh dấu `needs_high_precision_verification` nếu thời điểm sinh nằm trong ±2 phút của ranh giới tiết khí.
- Không được phát hành trụ năm/tháng như kết quả chắc chắn khi cờ này bật.
- Nếu người dùng không cung cấp offset rõ ràng, từ chối tính; không tự suy ra múi giờ từ trình duyệt.
- Phiên bản này dùng giờ chuẩn địa phương; chưa hiệu chỉnh giờ mặt trời thực theo kinh độ nơi sinh.
- Trường hợp không rõ giờ sinh hoặc giờ nằm sát ranh giới Tý, phải báo bất định và không tự chọn trường phái.

## 5. Kiểm thử

- 24 tiết khí mỗi năm, 12 Jie và 12 Qi, thứ tự thời gian tăng.
- Lập Xuân 2025 và 2026 đối chiếu bảng thời điểm độc lập.
- Kiểm tra trụ năm/tháng trước và sau Lập Xuân 2026.
- Kiểm tra vùng cảnh báo ±2 phút.
- Kiểm tra offset bắt buộc và từ chối khi offset chuỗi không khớp tham số.
- Kiểm tra mục tiêu kinh độ và giới hạn năm.

## 6. Chưa nghiệm thu

Engine này mới cung cấp lịch pháp cho trụ năm/tháng và dùng module riêng cho trụ ngày/giờ. Chưa có luận giải thập thần, tàng can, vượng suy, dụng thần, cách cục, đại vận, lưu niên hoặc hệ phái được chuyên gia Bát Tự độc lập chọn và nghiệm thu. Không dùng để bán báo cáo luận giải hoàn chỉnh trước khi hoàn thiện các lớp đó.
