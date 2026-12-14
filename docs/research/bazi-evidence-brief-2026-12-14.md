# Hồ sơ chứng cứ — Bát Tự Tứ Trụ
Ngày lập: 2026-12-14
Trạng thái: PARTIAL — bài biên khảo đã bổ sung phương pháp lịch pháp và tiêu chuẩn kiểm thử; chưa nghiệm thu engine hoặc rule-set diễn giải.
Branch: `feature/private-scan-vault-and-internal-research-2026-12-13`

## Nguồn chính

### S1 — GB/T 33661—2017
- Tên: 农历的编算和颁行 / Calculation and promulgation of the Chinese calendar.
- Ban hành: 2017-05-12; hiệu lực 2017-09-01.
- Cơ quan: Standardization Administration of China; tiêu chuẩn nêu Chinese Academy of Sciences là đơn vị đề xuất/đầu mối và Purple Mountain Observatory tham gia soạn thảo.
- URL: https://interesting-sky-cn.q-cs.cn/wp-content/uploads/2020/12/GB-T-33661-2017-%E5%86%9C%E5%8E%86%E7%9A%84%E7%BC%96%E7%AE%97%E5%92%8C%E9%A2%81%E8%A1%8C.pdf
- Đã kiểm tra: định nghĩa tiết khí ở 3.13; lịch âm dương, tháng nhuận, ngày lịch ở 3.15–3.25; 10 Can/12 Chi và 60 tổ hợp ở 3.26–3.29; múi giờ Bắc Kinh, tháng 11 chứa Đông Chí, quy tắc tháng nhuận ở 4.1–4.5; mô hình và độ chính xác ở 5.1–5.2.
- Được phép kết luận: tiết khí được định nghĩa bằng thời điểm Mặt Trời đạt các vị trí hoàng kinh quy định; lịch âm dương dùng cả vị trí Mặt Trời/Mặt Trăng và quy tắc lịch.
- Không được kết luận: tiêu chuẩn lịch âm Trung Quốc là một tiêu chuẩn bắt buộc cho mọi trường phái Bát Tự; tiêu chuẩn không quy định mọi quy tắc Tử Bình về Lập Xuân, đổi ngày hay khởi vận.

### S2 — E. G. Richards (2012)
- Tên: “Calendars”, *Explanatory Supplement to the Astronomical Almanac*, 3rd ed.
- Đã kiểm tra: phân biệt lịch dương, lịch âm và lịch âm dương; các cơ sở thiên văn của lịch; phần lịch Trung Hoa.
- URL: https://aa.usno.navy.mil/downloads/c15_usb_online.pdf
- Vai trò: nền tảng khoa học lịch pháp; không phải nguồn quy tắc luận Bát Tự.

### S3 — Hong Kong Observatory
- Tên: “The 24 Solar Terms”.
- Đã kiểm tra: 24 thời điểm trên hoàng đạo; 12 tiết và 12 trung khí đan xen; mô tả vai trò mùa vụ.
- URL: https://www.hko.gov.hk/en/gts/time/24solarterms.htm
- Vai trò: giải thích thiên văn phổ thông có thẩm quyền; không quy định mọi trường phái Bát Tự.

### S4 — Tài liệu kỹ thuật đối chiếu, không phải chuẩn học thuật
- Stellium Python source code: https://stellium.readthedocs.io/en/latest/_modules/stellium/chinese/bazi/engine.html
- BaZi Worksheet methodology: https://bazitable.com/methodology/
- Vai trò: chỉ dùng lập danh sách quy ước và test cases (Lập Xuân, tiết tháng, Ngũ Hổ Độn, Ngũ Thử Độn, JDN, giờ mặt trời).
- Không được lấy một thư viện/phần mềm làm nguồn chân lý duy nhất; cần kiểm tra thuật toán, mốc tham chiếu và lỗi/khác biệt giữa các implementation.

## Claim ledger
| Claim | Evidence | Status | Boundary |
|---|---|---|---|
| 24 tiết khí là các thời điểm cách nhau 15° theo kinh độ Mặt Trời | S1 3.13; S3 | SUPPORTED | Mốc thời gian thực tế cần tính cho từng năm và múi giờ |
| Lịch âm dương và tiết khí là hai lớp thời gian khác nhau | S1 3.13–3.25, 4.1–4.5 | SUPPORTED | Không đồng nhất quy tắc lịch với quy tắc mọi phái |
| Có thể tính Tứ Trụ chỉ bằng ngày âm lịch | Không có chứng cứ; trái với quy trình tiết khí của rule-set đã chọn | NOT SUPPORTED | Không được triển khai theo cách này |
| Trụ năm đổi Lập Xuân và trụ tháng đổi tiết đầu tháng | Tài liệu thực hành/implementation cho common Zi Ping convention; chưa có bản cổ thư/ấn bản phái đã chốt | CONVENTION — NEEDS SCHOOL-SPECIFIC SOURCE | Gắn với rule-set; không tuyên bố phổ quát |
| Mọi trường phái đều dùng cùng ranh giới giờ Tý/giờ mặt trời | Không có nguồn | NOT ESTABLISHED | Phải cho phép cấu hình và ghi quy ước |
| Bát Tự dự báo chính xác sức khỏe/tài chính/tương lai | Không có nguồn kiểm chứng phù hợp | NOT ESTABLISHED | Không quảng bá như kết quả khoa học |

## Quyết định biên tập
- Public page chỉ nêu tên tài liệu, không gắn liên kết ngoài.
- Chưa chọn một trường phái Bát Tự duy nhất làm chuẩn engine.
- Nội dung mới tập trung lịch pháp, tính tái lập và kiểm soát sai số; không tự thêm kết quả lá số giả.
- Cần bổ sung bibliographic record của các bản cổ thư/ấn bản Tử Bình và ghi rõ dị bản trước khi chốt quy tắc diễn giải.

## Công việc tiếp theo
1. Chọn và ghi nhận một hoặc nhiều bản văn/ấn bản có thể kiểm tra về Ngũ Hổ Độn, Ngũ Thử Độn, Tàng Can, Thập Thần, khởi vận.
2. Xây dữ liệu tiết khí có timestamp và múi giờ cho bộ năm kiểm thử.
3. Tạo test vector Can Chi năm/tháng/ngày/giờ, có kết quả độc lập được xác nhận.
4. Phân tách các convention đổi ngày và giờ mặt trời.
5. Có reviewer độc lập; đến lúc đó engine vẫn NOT VERIFIED.
