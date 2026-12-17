# Can Chi — bộ tính ngày và giờ v0.1.0

## Phạm vi
Tính JDN từ ngày Gregory; Can Chi ngày theo chu kỳ 60; địa chi giờ theo 12 thời thần; thiên can giờ theo can ngày và chi giờ; hỗ trợ hai quy ước ranh giới 00:00 hoặc giờ Tý 23:00.

Không tuyên bố đã tính đủ năm/tháng/ngày/giờ Bát Tự; chưa đổi âm lịch, chưa xác định tiết khí, chưa xử lý kinh độ hay giờ mặt trời thật.

## Cơ sở
Chu kỳ gồm 10 thiên can và 12 địa chi; cặp tương ứng tạo chu kỳ 60. Mốc kỹ thuật được dùng: 2019-01-27, JDN 2458511, ngày Giáp Tý (index 0).
dayIndex = mod(JDN - 2458511, 60).
Can ngày = dayIndex mod 10; chi ngày = dayIndex mod 12.
Chi giờ: 23:00–00:59 Tý; 01:00–02:59 Sửu; tiếp tục mỗi hai giờ một chi.
Can giờ: Giáp/Kỷ bắt đầu giờ Tý bằng Giáp; Ất/Canh bằng Bính; Bính/Tân bằng Mậu; Đinh/Nhâm bằng Canh; Mậu/Quý bằng Nhâm. Can tăng một bậc theo mỗi chi.

## Ranh giới và giới hạn
- Ngày đầu vào là ngày dân dụng tại địa điểm/múi giờ người dùng tự xác định; chưa tự chuyển UTC sang giờ địa phương.
- Quy tắc đổi ngày lúc 23:00 và 00:00 khác nhau giữa trường phái; kết quả phải lưu lựa chọn.
- Chỉ hỗ trợ lịch Gregory từ 1582-10-15.
- Chưa tính năm theo Lập Xuân hay Tết âm lịch; HKO ghi rõ hai quy ước này có thể khác nhau. Chưa tính tháng trụ theo 12 tiết khí.
- Đây là phép tính lịch truyền thống có thể tái lập, không phải bằng chứng khoa học về tính cách hay tương lai.

## Kiểm thử
Có 8 nhóm test: mốc gốc, ngày liền kề, vòng 60 ngày, ánh xạ can/chi, 12 thời thần, can giờ, chính sách giờ Tý và dữ liệu đầu vào sai.
Chạy tại checkout dự án: node --test tests/calendar/sexagenary-day-hour.test.cjs
