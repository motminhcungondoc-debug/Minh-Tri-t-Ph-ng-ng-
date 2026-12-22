# ĐẶC TẢ M01 — LỊCH ÂM DƯƠNG VIỆT NAM V0.1
Phiên bản đặc tả: 0.1.0  
Ngày: 10/12/2026  
Trạng thái: SPECIFIED — chưa có engine; chưa được dùng để lập lá số hoặc phát claim cá nhân.

## 1. Mục tiêu
Xây engine chuyển đổi ngày Gregory và ngày âm lịch Việt Nam cho giai đoạn hỗ trợ ban đầu 1900–2100, dùng múi giờ dân sự Việt Nam UTC+7. Engine phải trả ra ngày âm, tháng âm, năm âm, tháng nhuận và trace các sự kiện thiên văn đã dùng.

## 2. Phạm vi
Bao gồm:
- Gregorian date ↔ JDN.
- Tính thời điểm sóc (new moon) theo công thức thiên văn được công bố.
- Quy đổi thời điểm sóc sang ngày dân sự UTC+7 để xác định mùng 1.
- Tính kinh độ Mặt Trời và xác định trung khí.
- Xác định tháng 11 chứa Đông chí.
- Xác định năm có 12 hay 13 tháng và tháng nhuận theo quy tắc tháng không chứa trung khí.
- Chuyển đổi hai chiều trong phạm vi đã kiểm chứng.

Không bao gồm:
- Lịch lịch sử chính thức trước/sau các thay đổi múi giờ Việt Nam.
- Lịch Trung Hoa UTC+8.
- Tính giờ sinh theo kinh độ địa phương hoặc giờ Mặt Trời thật.
- Tiết khí chính xác cấp giây nếu mô hình chưa đạt độ chính xác đó.
- An sao Tử Vi, Bát Tự hoặc diễn giải vận mệnh.

## 3. Quy ước bắt buộc
- Lịch mục tiêu: lịch âm dương Việt Nam hiện đại.
- Múi giờ mặc định: UTC+07:00.
- Ngày âm mùng 1 là ngày dân sự Việt Nam chứa thời điểm sóc.
- Đông chí phải nằm trong tháng 11 âm lịch.
- Trong một năm âm lịch có 13 tháng, tháng đầu tiên sau tháng 11 không chứa trung khí được xét là tháng nhuận theo quy tắc đã chọn.
- Không thay thế quy tắc UTC+7 bằng UTC+8.
- Với ngày lịch sử trước khi quy ước múi giờ hiện đại được áp dụng, phải trả cảnh báo hoặc từ chối chế độ “lịch lịch sử”; không giả định UTC+7 cho mọi thời kỳ.

## 4. Nguồn và phương pháp
- Hồ Ngọc Đức, “Computing the Vietnamese lunar calendar”: quy tắc lịch Việt Nam, điểm sóc, trung khí, tháng 11 và tháng nhuận.
- U.S. Naval Observatory, Explanatory Supplement to the Astronomical Almanac, Chapter 15: kiểm tra quy tắc lịch âm dương.
- Jean Meeus, Astronomical Algorithms, 2nd edition: tham chiếu công thức thiên văn; không sao chép mã triển khai không rõ licence.
- NASA GSFC / Fred Espenak: các đa thức ΔT theo từng thời kỳ; phải ghi rõ mô hình và giới hạn bất định.
- Hồ Ngọc Đức, trang Vietnamese calendar: phân biệt lịch thiên văn tính ngược với lịch lịch sử đã ban hành và thay đổi múi giờ trong lịch sử Việt Nam.

Clean-room implementation: triển khai từ công thức và quy tắc đã công bố, tự viết mã, ghi attribution và không port nguyên văn mã từ website hoặc thư viện có licence chưa được duyệt.

## 5. Chuỗi tính toán
1. Kiểm tra ngày Gregorian và phạm vi hỗ trợ.
2. Chuyển ngày Gregorian sang JDN.
3. Tìm lần sóc gần nhất trước hoặc tại ngày cần đổi bằng chỉ số lunation.
4. Tính thời điểm sóc trên thang thời gian thiên văn theo mô hình đã chọn.
5. Chuyển TT sang UT bằng ΔT theo mô hình và thời kỳ; ghi sai số/độ bất định.
6. Chuyển thời điểm sóc sang ngày địa phương UTC+7; ngày này là mùng 1.
7. Tính thời điểm các trung khí theo kinh độ hoàng đạo biểu kiến của Mặt Trời, mục tiêu các bội số 30 độ.
8. Xác định tháng 11 là tháng chứa Đông chí.
9. Xác định khoảng từ tháng 11 năm này đến tháng 11 năm sau có 12 hay 13 tháng.
10. Nếu có 13 tháng, tìm tháng đầu tiên không chứa trung khí theo quy tắc đã chọn và đánh dấu tháng nhuận.
11. Gán số tháng âm, năm âm và ngày âm; kiểm tra tính nhất quán.
12. Trả kết quả kèm trace, phương pháp, phiên bản, timezone và cảnh báo.

## 6. Đầu vào
- Gregorian date: YYYY-MM-DD.
- timezone: chỉ chấp nhận +07:00 ở profile Việt Nam v0.1.
- calendar_profile: “vietnam_modern_utc7”.
- mode: gregorian_to_lunar hoặc lunar_to_gregorian.
- Với chuyển đổi ngược: lunar day, lunar month, lunar year, is_leap_month.

Không tự đoán dữ liệu thiếu; từ chối ngày âm không tồn tại trong tháng đó.

## 7. Đầu ra
- Gregorian date.
- Lunar day, lunar month, lunar year, is_leap_month.
- Month start local date và next month start local date.
- New moon instant (UTC/TT nếu được tính) và local date.
- Solar principal term(s) thuộc tháng.
- Calendar profile, timezone, algorithm version, ΔT model.
- Calculation trace không chứa dữ liệu người dùng nhạy cảm.
- warnings và limitations.

## 8. Bộ kiểm thử bắt buộc
### Kiểm thử cấu trúc
- Tất cả tháng dài 29 hoặc 30 ngày.
- Một năm âm lịch có 12 hoặc 13 tháng.
- Năm có tháng nhuận phải có đúng một tháng nhuận theo quy tắc profile.
- Đông chí thuộc tháng 11.
- Mỗi ngày Gregorian ánh xạ tới đúng một ngày âm.
- Chuyển đổi hai chiều phải quay lại ngày gốc trong phạm vi hỗ trợ.
- Không có hai tháng cùng số và cùng trạng thái nhuận trong một năm âm.

### Ca biên
- Sóc xảy ra gần nửa đêm UTC+7.
- Trung khí xảy ra gần ranh giới tháng.
- Tháng nhuận ở đầu/cuối năm âm.
- Giao thừa và Tết.
- Ngày 29/30 âm ở tháng ngắn/dài.
- Năm nhuận Gregory và ngày cuối tháng 2.
- Năm có 13 tháng, tháng không chứa trung khí.
- Dữ liệu ngoài 1900–2100 và timezone khác UTC+7.

### Đối chiếu độc lập
- Bảng lịch Việt Nam đã xuất bản có metadata ấn bản rõ.
- Trang quy tắc và ví dụ tính của Hồ Ngọc Đức.
- HKO calendar tables chỉ dùng làm nguồn đối chiếu thiên văn/phương pháp, không dùng như kết quả lịch Việt Nam UTC+7 nếu có khác biệt múi giờ.
- Một thư viện mã nguồn mở chỉ dùng làm oracle kiểm thử khi đã kiểm tra licence và không sao chép mã.
- Sai khác giữa các nguồn phải được ghi lại, phân loại nguyên nhân và không tự chọn kết quả thuận tiện.

## 9. Giới hạn độ chính xác
- Không công bố “chính xác tuyệt đối”.
- Kết quả phụ thuộc mô hình sóc, kinh độ Mặt Trời, ΔT và quy tắc ngày địa phương.
- ΔT trước thời kỳ quan trắc có độ bất định cao hơn; phải giới hạn phạm vi và gắn cảnh báo.
- Không dùng kết quả cho lịch sử pháp định nếu chưa có profile lịch sử riêng.
- Không dùng trực tiếp để kết luận tính cách, tương lai hoặc độ phù hợp của cá nhân.

## 10. Tiêu chí nghiệm thu M01
- Có mã engine và API thuần, không phụ thuộc UI.
- Có test tự động chạy trong Node.
- Có golden vectors từ nguồn độc lập và metadata đầy đủ.
- Có kiểm tra toàn bộ ngày của ít nhất 10 năm liên tiếp, bao gồm năm nhuận âm lịch.
- Có kiểm tra các năm chứa tháng nhuận và các ca sát nửa đêm.
- Được review độc lập về lịch pháp/thiên văn.
- Chỉ sau khi đạt mới được nâng registry từ specified lên tested/reviewed.


## 11. Implementation status update — 23/12/2026

This v0.1 specification is retained as the original design record. A separate implementation now exists at `src/calendar/vietnamese-lunar.js` v0.2.0 with tests in `tests/calendar/vietnamese-lunar.test.cjs`. It uses Astronomy Engine to locate new-moon events and implements Vietnamese modern lunisolar conversion, month 11 and leap-month handling for a bounded date range. This does not retroactively change the scope or acceptance status of v0.1: the implementation remains PARTIAL, has limited golden vectors, and requires independent calendar-history/astronomy review before production claims. The 2026-12-23 CI core suite passed 42 tests, including six lunar tests; this is software test evidence, not full scholarly acceptance.
