# Lịch âm Việt Nam — engine v0.1

Ngày: 21/12/2026  
Trạng thái: **DRAFT — nội bộ — cần đối chiếu thêm lịch công bố chính thức trước production**

## Phạm vi
Engine `src/calendar/vietnamese-lunar.js` chuyển đổi ngày dương Gregorian và ngày âm lịch Việt Nam theo mô hình thiên văn, múi giờ truyền vào. Mặc định cho Việt Nam hiện đại là UTC+7.

## Phương pháp
- Chuyển ngày Gregorian sang Julian Day Number (JDN).
- Ước tính thời điểm Sóc bằng chu kỳ giao hội Mặt Trăng và các hiệu chỉnh tuần hoàn.
- Xác định ngày bắt đầu tháng âm theo ngày địa phương chứa thời điểm Sóc.
- Dùng kinh độ Mặt Trời để xác định tháng 11 âm lịch và tháng nhuận.
- Trả rõ cờ `leap`, múi giờ, phiên bản phương pháp.
- Không dùng đồng hồ hệ điều hành trong phần tính toán JDN.

## Giới hạn
- Phiên bản 0.1 hỗ trợ 1800–2199.
- Mặc định UTC+7 phù hợp lịch Việt Nam hiện đại; không tự áp dụng múi giờ lịch sử cho các năm trước khi quy ước giờ thay đổi.
- Không tự suy ra kinh độ/địa điểm sinh hoặc giờ mặt trời thực.
- Kết quả âm lịch không thay thế phép tính tiết khí của Bát Tự.
- Không phải engine Tử Vi hoàn chỉnh; còn thiếu quy tắc an sao, cục, cung, đại hạn/tiểu hạn và biến thể trường phái.

## Kiểm thử hiện có
- Tết 2023, 2024, 2025 và 2026.
- Tháng 2 nhuận năm 2023.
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
