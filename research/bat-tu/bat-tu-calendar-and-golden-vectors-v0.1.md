# Bát Tự — lịch pháp, tiết khí và test vectors tái lập v0.1
Ngày lập: 2026-12-16
Trạng thái: PARTIAL — đặc tả quy tắc và vectors số học nền; CHƯA phải engine lịch pháp hoàn chỉnh.

## 1. Phân biệt bốn lớp thời gian
1. Gregorian: lịch dân sự dùng cho đầu vào ngày giờ; không đồng nhất với âm lịch Việt Nam.
2. Âm lịch Việt Nam: tháng sóc, tháng nhuận và ngày âm theo quy tắc múi giờ Việt Nam; cần bảng lịch/thuật toán có phiên bản và kiểm chứng riêng.
3. Tiết khí thiên văn: 24 mốc kinh độ hoàng đạo Mặt Trời; thời điểm giao tiết là một instant có UTC, không phải một ngày dân sự cố định.
4. Quy tắc trường phái: xác định năm trụ đổi tại Lập Xuân hay mốc khác; tháng trụ đổi tại tiết (Jie) hay trung khí; xử lý giờ Tý và giờ mặt trời thật. Phải cấu hình riêng, không gộp thành “lịch âm”.

## 2. Hồ sơ đầu vào và audit trace
- Gregorian local date-time ISO 8601, IANA timezone (ví dụ Asia/Ho_Chi_Minh), địa điểm nếu dùng giờ mặt trời thật.
- Giữ nguyên instant UTC, local wall time và offset tại ngày sinh.
- Bảng tiết khí có nguồn, phiên bản, thuật toán thiên văn, sai số và múi giờ hiển thị; không dùng ngày lịch cố định thay cho thời điểm thiên văn.
- Profile phái: year_boundary, month_boundary, day_boundary, true_solar_time, late_zi_policy, leap_month_policy.
- Mọi kết quả phải ghi trụ năm/tháng/ngày/giờ, chỉ số Can Chi, công thức, trung gian, profile và phiên bản dữ liệu.

## 3. Quy tắc số học nền (profile kiểm thử, không thay thế mọi phái)
### 3.1 Julian Day Number cho ngày Gregorian
Với năm y, tháng m, ngày d:
- a = floor((14-m)/12)
- y' = y + 4800 - a
- m' = m + 12a - 3
- JDN = d + floor((153m'+2)/5) + 365y' + floor(y'/4) - floor(y'/100) + floor(y'/400) - 32045.
JDN là số nguyên gắn với ngày dân sự Gregorian trong phép tính này. Đây là phép chuyển lịch toán học, không xác định tiết khí hay lịch âm.

### 3.2 Can Chi ngày
Đánh chỉ số 60 hoa giáp từ 0=Giáp Tý; thiên can 0..9; địa chi 0..11.
- sexagenary_index = (JDN + 49) mod 60.
- day_stem = index mod 10.
- day_branch = index mod 12.
Hằng số 49 được neo bởi vector đối chiếu Giáp Tý ngày 2000-01-07 trong bộ kiểm thử này; phải được kiểm chứng độc lập trước nghiệm thu sản phẩm.

### 3.3 Can Chi giờ
Địa chi giờ: Tý=0, Sửu=1, ... Hợi=11; khoảng giờ địa phương theo hai giờ một chi, Tý [23:00,01:00).
Theo profile giờ tiêu chuẩn:
- hour_branch = floor(((local_minutes + 60) mod 1440) / 120), với local_minutes tính từ 00:00; công thức này ánh xạ 00:00–00:59 và 23:00–23:59 về Tý.
- hour_stem = (2 * day_stem + hour_branch) mod 10.
Quy tắc ngày trụ tại giờ Tý sớm/Tý muộn phải được khai báo riêng; không suy ra từ hour_branch.

### 3.4 Trụ năm theo Lập Xuân
Nếu profile chọn year_boundary=LI_CHUN, year stem-branch lấy theo năm tiết khí: trước instant Lập Xuân thuộc năm Can Chi trước; tại/ sau instant thuộc năm Can Chi mới. Năm Can Chi dùng chu kỳ 60 với 1984 là Giáp Tý (index 0), do đó index=(year-1984) mod 60.
Không được thay instant Lập Xuân bằng ngày 04/02 cố định.

### 3.5 Trụ tháng theo 12 tiết (Jie)
Tháng Dần bắt đầu tại Lập Xuân, tháng Mão tại Kinh Trập, tiếp tục mỗi Jie một tháng; chi tháng chạy Dần=2, Mão=3, ... Sửu=1.
Với year_stem s (0=Giáp), can tháng Dần = (2*(s mod 5)+2) mod 10; các tháng tiếp theo tăng một can và một chi mỗi Jie.
Tháng trụ phải được chọn bằng instant giao Jie theo profile, không chỉ dựa vào số tháng Gregorian/âm lịch.

## 4. Golden test vectors
### BZ-01 — mốc neo Giáp Tý
Input: Gregorian 2000-01-07.
Steps: a=0; y'=6800; m'=10; JDN=2451551. index=(2451551+49) mod 60=0.
Expected: day pillar=Giáp Tý; day_stem=0; day_branch=0.

### BZ-02 — ngày Giáp Thìn
Input: Gregorian 2024-02-10.
Steps: JDN=2460351; (2460351+49) mod 60=40; 40 mod 10=0; 40 mod 12=4.
Expected: day pillar=Giáp Thìn; day_stem=Giáp; day_branch=Thìn.

### BZ-03 — giờ Tý và giờ Sửu
Input A: 2024-02-10 00:30; Input B: 2024-02-10 01:00; timezone Asia/Ho_Chi_Minh.
Steps: A thuộc Tý; B đúng biên đầu Sửu.
Expected: A hour_branch=0; B hour_branch=1. Day-boundary policy remains a separate profile setting.

### BZ-04 — Can giờ trên ngày Giáp
Input: day_stem=Giáp(0), hour_branch=Thìn(4).
Steps: hour_stem=(2*0+4) mod 10=4.
Expected: giờ Mậu Thìn.

### BZ-05 — trụ năm trước/sau Lập Xuân 2024
Input A: 2024-02-04T08:00:00+07:00; Input B: 2024-02-04T17:00:00+07:00. Dùng fixture kiểm thử có instant Lập Xuân giả lập là 2024-02-04T16:27:00+07:00 (fixture chỉ kiểm tra so sánh instant, không khẳng định đây là thời điểm thiên văn chính thức).
Steps: A < instant; B >= instant.
Expected: A dùng năm Can Chi 2023 (Quý Mão); B dùng năm Can Chi 2024 (Giáp Thìn).

### BZ-06 — tháng trụ đổi tại Kinh Trập
Input: năm trụ Giáp Thìn; fixture Jie: Lập Xuân 2024-02-04T16:27+07:00, Kinh Trập 2024-03-05T10:23+07:00.
Steps: trước Kinh Trập, tháng Dần; từ Kinh Trập, tháng Mão. Với năm can Giáp, tháng Dần là Bính Dần; tháng Mão là Đinh Mão.
Expected: instant ngay trước Jie → Bính Dần; instant tại/sau Jie → Đinh Mão. Các timestamp là fixture ranh giới để test comparator, không phải xác nhận ephemeris.

### BZ-07 — múi giờ không được bỏ qua
Input: cùng một instant UTC 2024-02-09T17:30:00Z.
Steps: đổi sang Asia/Ho_Chi_Minh = 2024-02-10 00:30; đổi sang UTC = 2024-02-09 17:30.
Expected: local date khác UTC date; nếu profile dùng ngày địa phương Việt Nam thì JDN phải tính trên ngày local 2024-02-10. Không dùng chuỗi UTC date thay thế.

### BZ-08 — năm nhuận Gregorian
Input: 2024-02-29.
Steps: JDN=2460370; index=(2460370+49) mod 60=59.
Expected: ngày Kỷ Hợi (stem 9, branch 11). Vector chỉ kiểm tra Gregorian/JDN và Can Chi ngày, không khẳng định đây là ngày âm lịch nào.

### BZ-09 — lịch âm Việt Nam không được suy ra từ Gregorian
Input: Gregorian 2024-02-10, không có bảng sóc/tiết khí và timezone policy.
Expected: BLOCKED cho lunar date / leap-month; không tự điền mùng 1 tháng Giêng từ dữ liệu thiếu. Một kết quả tham khảo bên ngoài không thay thế dữ liệu đã được kiểm chứng trong dự án.

## 5. Ca biên bắt buộc trước phát hành
- Instant ngay trước, đúng tại và ngay sau Lập Xuân, Kinh Trập và mọi Jie.
- UTC offset thay đổi lịch sử, múi giờ khác Việt Nam, địa điểm có DST.
- Giờ 22:59:59 / 23:00 / 23:59:59 / 00:00 / 00:59:59 / 01:00.
- Ngày trụ tại Tý sớm/Tý muộn; profile ngày đổi 23:00 so với 00:00.
- Gregorian leap day; ngày cuối tháng; năm thế kỷ không nhuận.
- Tháng âm lịch nhuận; ngày 30/29; Tết trước/sau Lập Xuân.
- Giờ mặt trời thật: kinh độ, phương trình thời gian, độ chính xác tọa độ; không áp dụng nếu thiếu dữ liệu.
- Sai số ephemeris: instant có sai số phải trả trạng thái INDETERMINATE nếu nằm trong dải bất định quanh Jie.

## 6. Trạng thái engine
| Hạng mục | Trạng thái |
|---|---|
| Gregorian → JDN và Can Chi ngày (profile thử nghiệm) | SPEC + vectors tính tay |
| Can Chi giờ (profile giờ tiêu chuẩn) | SPEC + vectors |
| Năm trụ theo instant Lập Xuân | SPEC; cần ephemeris xác minh |
| Tháng trụ theo Jie | SPEC; fixture comparator only |
| Lịch âm Việt Nam/tháng nhuận | BLOCKED — chưa có engine/bảng kiểm chứng |
| Tiết khí thiên văn thật | BLOCKED — chưa có ephemeris được nghiệm thu |
| Giờ mặt trời thật và lịch sử timezone | NOT VERIFIED |
| Engine Bát Tự end-to-end | NOT VERIFIED |

## 7. Cổng nghiệm thu
- Independent implementation of JDN/day-cycle agrees on all golden vectors.
- Ephemeris source and error bounds documented privately; actual UTC instants validated against two independent trusted implementations.
- Vietnamese lunar calendar and leap month tested against a rights-cleared, versioned calendar dataset.
- All boundary vectors pass on exact commit SHA.
- Calculation trace, school profile, privacy, disclaimer and mobile tests pass.
- No public report until these gates are met. Traditional interpretations remain clearly labelled as tradition, not scientific certainty.
