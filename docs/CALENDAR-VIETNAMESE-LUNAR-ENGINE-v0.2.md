# Lịch âm Việt Nam — engine v0.2

Ngày: 21/12/2026  
Trạng thái: **DRAFT — nội bộ — cần đối chiếu lịch công bố chính thức nhiều năm trước production**

## Phạm vi
Engine `src/calendar/vietnamese-lunar.js` chuyển đổi ngày dương Gregorian và ngày âm lịch Việt Nam theo múi giờ truyền vào. Mặc định cho Việt Nam hiện đại là UTC+7.

## Cách tính
- Chuyển ngày Gregorian sang Julian Day Number (JDN).
- Dùng công thức chu kỳ Sóc làm cửa sổ dự đoán thời điểm trăng non.
- Dùng Astronomy Engine (VSOP87, mã nguồn MIT được ghim commit) để tìm thời điểm Sóc chính xác hơn.
- Chuyển thời điểm Sóc sang ngày địa phương theo múi giờ.
- Dùng kinh độ Mặt Trời để xác định tháng 11 âm lịch và tháng nhuận.
- Trả rõ cờ tháng nhuận, thời điểm Sóc, múi giờ, phiên bản phương pháp và trạng thái gần ranh giới nửa đêm.

## Ranh giới và độ bất định
- Nếu thời điểm Sóc cách nửa đêm địa phương không quá 2 phút, kết quả mang cờ `needs_high_precision_verification`.
- Không được coi cờ cảnh báo là kết quả lịch âm đã xác nhận.
- Astronomy Engine công bố độ chính xác góc khoảng 1 phút cung; vẫn cần đối chiếu lịch chính thức khi sự kiện gần ranh giới ngày địa phương.

## Giới hạn
- Phiên bản 0.2 hỗ trợ năm 1800–2199.
- Mặc định UTC+7 phù hợp lịch Việt Nam hiện đại; không tự áp dụng múi giờ lịch sử cho các năm trước khi quy ước giờ thay đổi.
- Không tự suy ra kinh độ/địa điểm sinh hoặc giờ mặt trời thực.
- Kết quả âm lịch không thay thế phép tính tiết khí của Bát Tự.
- Không phải engine Tử Vi hoàn chỉnh; còn thiếu quy tắc an sao, cục, cung, đại hạn/tiểu hạn và biến thể trường phái.

## Kiểm thử hiện có
- Tết 2023, 2024, 2025 và 2026.
- Tháng 2 nhuận năm 2023.
- Thời điểm Sóc tháng 1/2026 bằng ephemeris và ngày địa phương UTC+7.
- Chuyển đổi hai chiều dương–âm và kiểm tra round-trip.
- Ngày không hợp lệ, tháng nhuận sai và ngoài phạm vi.
- Múi giờ được truyền tường minh.

## Quy tắc dùng cho sản phẩm
- Tử Vi: dùng ngày âm và cờ tháng nhuận theo trường phái đã chốt; phải xác định giờ sinh và quy tắc ngày Tý.
- Bát Tự/Tứ Trụ: không lấy tháng âm lịch làm tháng trụ; phải xác định tiết khí và ranh giới tiết theo thời điểm thiên văn.
- Lịch sử: yêu cầu múi giờ lịch sử cụ thể, không tự mặc định UTC+7 cho mọi thế kỷ.
- Mọi đầu ra khách hàng phải ghi rõ múi giờ và phiên bản phương pháp ở bản lưu nội bộ; giao diện công khai không hiển thị URL hoặc nguồn tham khảo.

## Chưa nghiệm thu
Chưa có chuyên gia lịch pháp độc lập ký xác nhận. Chưa có kiểm thử toàn bộ 1800–2199 đối chiếu lịch chính thức từng năm. Chưa được dùng làm căn cứ duy nhất để tính lá số khách hàng trả phí.
