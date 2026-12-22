# MINH TRIẾT PHƯƠNG ĐÔNG
## Ma trận phân công – quyền sở hữu nội dung – chống chồng chéo v1.1
**Ngày:** 23/12/2026 · **Trạng thái:** Đề án vận hành nội bộ; không xác nhận đã có nhân sự/AI bên ngoài nhận việc.

**Quy ước quan trọng:** D01–D27 dưới đây là số thứ tự làm việc được căn theo đúng danh mục 27 miền trong Chỉ thị Founder ngày 19/12/2026. Đây chưa phải canonical ID kỹ thuật trong database. Không được ghi đè ID hiện hữu; trước khi tạo record mới phải đối chiếu registry và giữ nguyên ID đang có.

## 1. Nguyên tắc điều hành
- Một đầu việc có đúng một OWNER chịu trách nhiệm kết quả; có thể có nhiều người/nhóm REVIEW.
- Một miền tri thức có một canonical ID hiện hữu, một hồ sơ nguồn chuẩn và một chủ biên học thuật.
- Nhóm khác không viết lại toàn văn cùng chủ đề; chỉ tạo liên kết, ghi chú đối chiếu hoặc bài bổ trợ có phạm vi riêng.
- Không giao một việc cho hai AI làm cùng một đầu ra. Chia nhỏ theo đầu ra và giao diện bàn giao.
- Chỉ ghi ASSIGNED khi có xác nhận công cụ/người nhận; nếu không có connector giao việc thì ghi NOT DIRECTLY ASSIGNABLE, người điều phối tự làm.
- Không merge, deploy, đổi quyền, phát sinh chi phí, công bố hoặc sửa dữ liệu gốc khi chưa được Founder phê duyệt.
- Tất cả phần chưa đủ nguồn/kiểm chứng phải ở RAW/RESEARCH, không giả làm VERIFIED.

## 2. Năm phòng ban – ranh giới công việc

| Bộ phận | Chủ sở hữu đầu ra | Không được làm thay |
|---|---|---|
| 1. Nghiên cứu & Học thuật | Corpus, nguồn, bản chứng, biên khảo, thuật ngữ, chú giải, phản biện | Không tự quyết giao diện, phát hành, giá |
| 2. Nội dung & Biên tập | Cấu trúc bài, văn phong, chuẩn hóa, biên tập bản đọc | Không sửa nguyên văn/bản chứng, không tự kết luận khoa học |
| 3. Sản phẩm & Kỹ thuật | Schema, API, engine, UI, build, khả năng truy cập | Không tự viết/duyệt kết luận học thuật |
| 4. QA, Bảo mật & Dữ liệu | Test độc lập, quyền, provenance, privacy, regression, release gate | Không tự thay đổi yêu cầu tri thức/sản phẩm |
| 5. Điều hành & Founder Office | Ưu tiên, phụ thuộc, phân công, quyết định, nghiệm thu, quản trị rủi ro | Không thay chuyên gia xác thực học thuật; không tự phê duyệt thay Founder |

Kinh doanh & CRM là luồng riêng. Không được làm méo kết luận học thuật để bán hàng.

## 3. Chủ sở hữu duy nhất cho 27 miền (đúng thứ tự Founder)

| Slot | Miền theo danh mục Founder | OWNER duy nhất | REVIEW phối hợp | Ranh giới |
|---|---|---|---|---|
| D01 | Khoa nghi và nghi lễ | Chủ biên nghi lễ | D03, tôn giáo học, địa phương học | Sở hữu trình tự, chức năng, vai trò và bối cảnh nghi lễ; không sở hữu văn bản sớ |
| D02 | Thư viện văn khấn | Chủ biên văn bản khấn | D03, D01, quyền tư liệu | Sở hữu corpus văn khấn; không viết quy trình nghi lễ thay D01 |
| D03 | Hán Nôm và văn bản cổ | Chủ biên Hán Nôm | Văn bản học, ngữ văn, sử học, quyền | Sở hữu chuẩn chữ, phiên chép, dị thể và dịch vụ ngôn ngữ; không sở hữu nội dung nghi lễ |
| D04 | Sớ sách và phần mềm viết sớ | Chủ biên Sớ | D01, D03, kỹ thuật, QA | Sở hữu cấu trúc sớ, dữ liệu và luồng soạn/in; không sao chép corpus D02 |
| D05 | Phật học | Chủ biên Phật học | D03, lịch sử tôn giáo, triết học | Sở hữu kinh/luận, giáo lý, lịch sử truyền thống |
| D06 | Đạo học và Đạo giáo | Chủ biên Đạo học/Đạo giáo | D03, sử học, tôn giáo học | Phân biệt Đạo gia triết học với Đạo giáo tôn giáo/nghi lễ |
| D07 | Nho học | Chủ biên Nho học | D03, lịch sử, triết học | Sở hữu kinh điển và lịch sử Nho học |
| D08 | Dịch học | Chủ biên Kinh Dịch | D03, D27, triết học, thống kê | Sở hữu 64 quẻ/384 hào, lịch sử chú giải và phương pháp lập quẻ |
| D09 | Thiền | Chủ biên Thiền | D05, lịch sử, tâm lý an toàn | Sở hữu thực hành/thiền học; không thay toàn bộ Phật học hay trị liệu |
| D10 | Phong thủy | Chủ biên Phong thủy | Kiến trúc, địa lý, lịch sử, kỹ thuật đo | Sở hữu khảo sát nhà/đất và trường phái phong thủy; không lấy lá số làm quy tắc |
| D11 | Tử Vi Đẩu Số | Chủ biên Tử Vi | D27, toán, D03, QA | Sở hữu quy tắc lập lá số/an sao/luận theo trường phái |
| D12 | Bát Tự/Tứ Trụ | Chủ biên Bát Tự | D27, thiên văn, toán, D03, QA | Sở hữu tứ trụ, tàng can, thập thần, đại vận và luận phái |
| D13 | Thần số học | Chủ biên Numerology | Toán, lịch sử, tâm lý phản biện | Sở hữu Pythagoras/Chaldean; không nhập Phật Số Học |
| D14 | Tâm lý và thực hành tự hiểu | Chủ biên tâm lý ứng dụng | D16–D18, an toàn, UX | Sở hữu bài tập giáo dục/tự phản tư; không chẩn đoán |
| D15 | Văn hóa, lịch sử và thời cuộc | Chủ biên sử-văn hóa | Nhân học, xã hội học, các miền | Sở hữu bối cảnh lịch sử-văn hóa liên miền; không viết thay chuyên khảo gốc |
| D16 | Khoa học nhân cách | Chủ biên tâm lý học thực nghiệm | Thống kê, đo lường, ethics | Sở hữu lý thuyết và công cụ đo có kiểm định; không nhập nhân tướng |
| D17 | Khoa học hành vi và ra quyết định | Chủ biên hành vi | Kinh tế học, tâm lý, thống kê | Sở hữu cơ chế hành vi/ra quyết định |
| D18 | Tâm lý học nhận thức | Chủ biên nhận thức | Khoa học thần kinh, giáo dục | Sở hữu chú ý, trí nhớ, ngôn ngữ, học tập |
| D19 | Triết học Đông–Tây | Chủ biên triết học so sánh | D05–D08, triết học phương Tây | Sở hữu phương pháp so sánh; không thay chủ biên truyền thống |
| D20 | Nhân học và xã hội học | Chủ biên xã hội | Sử học, ethics, địa phương học | Sở hữu điền dã, cộng đồng, thiết chế và biến đổi xã hội |
| D21 | Phương pháp nghiên cứu và thống kê | Chủ biên phương pháp | QA, khoa học dữ liệu, mọi miền | Sở hữu thiết kế nghiên cứu, thống kê, độ tin cậy và tái lập |
| D22 | Phật Số Học | Chủ biên phương pháp Phật Số Học | D05, toán, D21, UX | Hệ phương pháp dự án; không gán thành kinh điển nếu thiếu chứng cứ |
| D23 | Duyên Khởi Số Học | Chủ biên phương pháp Duyên Khởi | D05, D21, hệ thống học | Hệ phương pháp riêng; không trùng D22 và không định mệnh hóa |
| D24 | Bói Kiều | Chủ biên văn học/ấn bản Kiều | D03, văn học, D21 | Sở hữu ấn bản, đánh số câu, quy tắc chọn/giải Kiều |
| D25 | Bói bài Tây | Chủ biên biểu tượng bài Tây | Lịch sử, văn hóa, UX, an toàn | Sở hữu bộ bài, trải bài, từ điển biểu tượng riêng |
| D26 | Sinh trắc học dấu vân tay | Chủ biên dermatoglyphics giáo dục | Sinh học, thống kê, privacy | Chỉ giáo dục/phê bình bằng chứng; không suy IQ, nghề, tính cách |
| D27 | Thiên văn học và lịch pháp | Chủ biên thiên văn-lịch pháp | Thiên văn, toán, D21, QA | Sở hữu thời điểm thiên văn, múi giờ, lịch âm, tiết khí, Can Chi; cấp API cho D08/D11/D12 |

*Bảng xác định vai trò, không xác nhận đã tuyển hoặc có người thực tế nhận việc. Khi chưa có chuyên gia/người thật: OWNER ROLE DEFINED / HUMAN OWNER UNASSIGNED.*

## 4. Chín không gian – nơi đặt đầu ra

| Không gian | Phạm vi duy nhất | Miền chủ yếu |
|---|---|---|
| S1 Minh Triết | Kho tri thức nền tảng, tư tưởng, văn hóa, lịch sử và đối thoại Đông–Tây | D05–D09, D15, D19–D21 |
| S2 Mệnh học | Hệ thống mệnh lý, khảo sát và công cụ tương ứng | D10–D12, D27 |
| S3 Số học | Các phương pháp số học/biểu tượng có quy tắc riêng | D13, D22–D25 |
| S4 Sinh trắc học | Nội dung giáo dục và phê bình bằng chứng về nhân tướng/vân tay | D26 và nội dung sinh trắc được duyệt |
| S5 Khoa cúng | Nghi lễ, văn khấn và quy trình thực hành | D01–D02 |
| S6 Sớ Hán Nôm | Corpus sớ, bản chứng, phiên chép, dịch, chú giải | D03–D04 |
| S7 Phần mềm viết sớ | Form, mẫu, kiểm tra, preview, PDF/in từ nội dung đã duyệt | D04 + Kỹ thuật |
| S8 Tư vấn & dịch vụ | Quy trình dịch vụ, báo cáo, consent, bảo mật và chăm sóc | Kinh doanh + các chủ biên theo ca |
| S9 Thành viên & thư viện | Tài khoản, phân quyền, lưu trữ, quyền dữ liệu và trải nghiệm | Kỹ thuật + QA; không sở hữu tri thức |

D09 Thiền là miền riêng, có thể liên kết tới S1/S8; không tạo bản sao nội dung ở từng không gian. D27 là dịch vụ lịch pháp dùng chung, không sở hữu phần luận giải Tử Vi/Bát Tự/Kinh Dịch.

## 5. Module dùng chung – một lần xây, nhiều miền gọi
- Authority/Source Registry: QA & Dữ liệu; mọi miền tham chiếu cùng ID nguồn.
- Hán Nôm transcription service: D03; D01/D02/D04 gọi, không tự xây từ điển riêng.
- Calendar service: D27; D08/D11/D12 gọi qua API, nhưng rule registry và engine luận giải vẫn tách.
- Identity, consent, privacy: Kỹ thuật + QA; mọi không gian dùng chung.
- Search/index: Kỹ thuật; taxonomy/metadata thuộc chủ biên từng miền.
- PDF/rendering/font: Kỹ thuật; S6/S7 là consumer.
- Editorial workflow: Nội dung; không thay quyền duyệt học thuật của chủ biên.

## 6. Ví dụ bàn giao không chồng chéo
D12 Bát Tự yêu cầu D27 lịch pháp trả API gồm bốn trụ, timezone, quy ước ngày, mốc tiết khí, uncertainty window và engine version. D27 không trả lời “dụng thần”; D12 không viết lại thuật toán tiết khí. D08 Kinh Dịch yêu cầu D27 ngày/giờ khi lập quẻ theo lịch; D27 chỉ trả dữ liệu lịch pháp, không luận quẻ.

D04 Sớ yêu cầu D03 cung cấp phiên chép và âm đọc theo bản chứng đã định danh. D03 không tự biên soạn nội dung nghi lễ; D01 xác định chức năng/ngữ cảnh; D02 sở hữu corpus văn khấn. D04 chỉ tích hợp văn bản đã được duyệt và có quyền.

## 7. Trạng thái giao việc trung thực
| Việc | Trạng thái | Owner thực tế |
|---|---|---|
| Điều phối/PMO, kiểm kê, cập nhật nhánh | IN PROGRESS | Assistant qua connector |
| Chuẩn 10D và biên khảo nền tảng | DRAFT CREATED | Assistant; cần phản biện |
| Ma trận 27 miền/9 không gian | DRAFT CREATED | Assistant; Founder xác nhận |
| Review độc lập Hán Nôm | NOT DIRECTLY ASSIGNABLE | Chưa có chuyên gia nhận |
| Review lịch pháp độc lập | NOT DIRECTLY ASSIGNABLE | Chưa có chuyên gia nhận |
| Gemini/DeepSeek/Antigravity remote agents | NOT DIRECTLY ASSIGNABLE | Không có connector giao việc xác nhận trong phiên |

## 8. Nhịp triển khai và điều kiện DONE
1. PMO kiểm tra yêu cầu, canonical ID, PR và trạng thái.
2. Chủ biên khóa phạm vi, nguồn, quyền, câu hỏi nghiên cứu.
3. Biên tập tạo bản theo chuẩn 10D.
4. Kỹ thuật xây schema/test cần thiết, không tự viết kết luận học thuật.
5. QA kiểm tra độc lập, ghi bằng chứng và blocker.
6. Founder nghiệm thu phạm vi, duyệt phát hành.

DONE chỉ khi output tồn tại, owner xác nhận, test/peer review đạt, nguồn/quyền được ghi, không trùng nội dung, không blocker và trạng thái được đọc lại từ hệ thống. PR không phải DONE; CI pass không phải scholarly approval; Founder chưa duyệt thì không PUBLISHED.
