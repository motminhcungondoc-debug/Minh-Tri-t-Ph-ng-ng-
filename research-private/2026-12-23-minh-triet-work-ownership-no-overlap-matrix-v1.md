# MINH TRIẾT PHƯƠNG ĐÔNG
## Ma trận phân công – quyền sở hữu nội dung – chống chồng chéo v1.0
**Ngày:** 23/12/2026 · **Trạng thái:** Đề án vận hành nội bộ; không xác nhận đã có nhân sự/AI bên ngoài nhận việc.

## 1. Nguyên tắc điều hành

- Một đầu việc có đúng một OWNER chịu trách nhiệm kết quả; có thể có nhiều người/nhóm REVIEW.
- Một miền tri thức có một canonical ID, một hồ sơ nguồn chuẩn và một chủ biên học thuật.
- Nhóm khác không viết lại toàn văn cùng chủ đề; họ chỉ tạo liên kết, ghi chú đối chiếu hoặc bài bổ trợ có phạm vi riêng.
- Không giao một việc cho hai AI làm cùng một đầu ra. Chia nhỏ theo đầu ra và giao diện bàn giao.
- Chỉ ghi ASSIGNED khi có xác nhận công cụ/người nhận; nếu không có connector giao việc thì ghi NOT DIRECTLY ASSIGNABLE, người điều phối tự làm.
- Không merge, deploy, đổi quyền, chi phí, công bố hoặc sửa dữ liệu gốc khi chưa được Founder phê duyệt.
- Tất cả phần chưa đủ nguồn/kiểm chứng phải ở RAW/RESEARCH, không giả làm VERIFIED.

## 2. Năm phòng ban – ranh giới công việc

| Bộ phận | Chủ sở hữu đầu ra | Không được làm thay |
|---|---|---|
| 1. Nghiên cứu & Học thuật | Corpus, nguồn, bản chứng, biên khảo, thuật ngữ, chú giải, phản biện | Không tự quyết giao diện, phát hành, giá |
| 2. Nội dung & Biên tập | Giọng văn, cấu trúc bài, chuẩn hóa ngôn ngữ, biên tập bản đọc | Không sửa nguyên văn/bản chứng, không tự kết luận khoa học |
| 3. Sản phẩm & Kỹ thuật | Schema, API, engine, UI, build, khả năng truy cập | Không tự viết/duyệt kết luận học thuật |
| 4. QA, Bảo mật & Dữ liệu | Test độc lập, quyền, provenance, privacy, regression, release evidence | Không tự thay đổi yêu cầu sản phẩm/tri thức |
| 5. Điều hành & Founder Office | Ưu tiên, phụ thuộc, phân công, quyết định, nghiệm thu, quản trị rủi ro | Không thay chuyên gia xác thực học thuật; không tự phê duyệt thay Founder |

Kinh doanh & CRM là một luồng riêng được quản trị bởi điều hành; không được làm méo kết luận học thuật để bán hàng.

## 3. Chủ sở hữu duy nhất cho 27 miền

| ID | Miền | OWNER duy nhất | REVIEW phối hợp | Không chồng chéo với |
|---|---|---|---|---|
| D01 | Khoa nghi và nghi lễ | Nghiên cứu nghi lễ | Hán Nôm, tôn giáo học, biên tập | D04 Sớ; D02 Văn khấn |
| D02 | Thư viện văn khấn | Biên khảo văn bản nghi lễ | Hán Nôm, địa phương học, quyền | D01 quy trình nghi lễ; D04 văn bản sớ |
| D03 | Hán Nôm và văn bản cổ | Hán Nôm – văn bản học | Ngữ văn, lịch sử, quyền | D04/D05 chỉ dùng dịch vụ phiên chép |
| D04 | Sớ sách và phần mềm viết sớ | Chủ biên Sớ Hán Nôm | D03, kỹ thuật, nghi lễ, QA | D01/D02 không sao chép corpus |
| D05 | Phật học | Chủ biên Phật học | Hán Nôm/Pali/Sanskrit, lịch sử tôn giáo | D06 Thiền là nhánh ứng dụng |
| D06 | Đạo học và Đạo giáo | Chủ biên Đạo học/Đạo giáo | Sử học, tôn giáo học, Hán Nôm | Không nhập Đạo gia triết học với Đạo giáo nghi lễ |
| D07 | Nho học | Chủ biên Nho học | Văn bản học, lịch sử, triết học | D17 triết học so sánh chỉ liên kết |
| D08 | Dịch học | Chủ biên Kinh Dịch | Hán Nôm, lịch pháp, triết học, thống kê | D09 Tử Vi, D10 Bát Tự chỉ dùng lịch pháp chung |
| D09 | Phong thủy | Chủ biên Phong thủy | Kiến trúc, địa lý, lịch sử, kỹ thuật đo | Không dùng dữ liệu Tử Vi/Bát Tự làm quy tắc |
| D10 | Tử Vi Đẩu Số | Chủ biên Tử Vi | Lịch pháp, toán, Hán Nôm, QA | D11 Bát Tự không dùng chung engine luận |
| D11 | Bát Tự/Tứ Trụ | Chủ biên Bát Tự | Thiên văn, lịch pháp, toán, QA | D10 Tử Vi; dùng module lịch pháp chung qua API |
| D12 | Thần số học | Chủ biên Numerology | Toán, lịch sử, tâm lý học phản biện | D13/14 phương pháp riêng |
| D13 | Tâm lý và thực hành tự hiểu | Chủ biên tâm lý | Khoa học hành vi, an toàn, UX | Không lấy số học làm thang đo tâm lý |
| D14 | Văn hóa, lịch sử và thời cuộc | Chủ biên sử-văn hóa | Nhân học, xã hội học, Hán Nôm | Từng miền chỉ gửi yêu cầu bối cảnh |
| D15 | Khoa học nhân cách | Chủ biên tâm lý học thực nghiệm | Thống kê, đo lường | Không nhập với nhân tướng |
| D16 | Khoa học hành vi và ra quyết định | Chủ biên hành vi | Kinh tế học, tâm lý, thống kê | Không sở hữu công cụ tư vấn |
| D17 | Tâm lý học nhận thức | Chủ biên nhận thức | Khoa học thần kinh, giáo dục | D13 chỉ áp dụng bài tập đã kiểm chứng |
| D18 | Triết học Đông–Tây | Chủ biên triết học so sánh | Các chủ biên truyền thống | Không thay chủ biên nguồn gốc |
| D19 | Nhân học và xã hội học | Chủ biên xã hội | Lịch sử, đạo đức nghiên cứu | Không viết thay bối cảnh riêng của từng miền |
| D20 | Phương pháp nghiên cứu và thống kê | Chủ biên phương pháp | QA, khoa học dữ liệu | Là dịch vụ phương pháp dùng chung |
| D21 | Phật Số Học | Chủ biên phương pháp dự án | Phật học, toán, UX, phản biện | Không gán thành kinh điển Phật giáo |
| D22 | Duyên Khởi Số Học | Chủ biên phương pháp dự án | Phật học, hệ thống, phản biện | Không trùng D21; có tiên đề và đầu ra riêng |
| D23 | Bói Kiều | Chủ biên văn học/ấn bản Kiều | Hán Nôm, văn học, quyền | Không dùng chung luật rút bài Tây |
| D24 | Bói bài Tây | Chủ biên biểu tượng học bài Tây | Lịch sử, UX, an toàn | Không dùng luật Bói Kiều |
| D25 | Sinh trắc dấu vân tay | Chủ biên dermatoglyphics giáo dục | Sinh học, thống kê, privacy | Không suy IQ/tính cách/nghề nghiệp |
| D26 | Thiên văn học và lịch pháp | Chủ biên lịch pháp | Thiên văn, toán, kiểm thử | API dùng chung cho D08/D10/D11 nhưng không sở hữu luận giải |
| D27 | Thiền | Chủ biên thực hành thiền | Phật học, lịch sử, tâm lý an toàn | Không thay D05 Phật học; không thay trị liệu |

*Lưu ý:* Bảng là bản đồ sở hữu, không phải xác nhận đã tuyển/thuê được 27 chuyên gia. Khi chưa có người thực tế, trạng thái là OWNER ROLE DEFINED / HUMAN OWNER UNASSIGNED.

## 4. Chín không gian sản phẩm – nơi đặt đầu ra

| Không gian | Phạm vi duy nhất | Miền chủ yếu |
|---|---|---|
| S1 Minh Triết | Triết học, văn hóa, lịch sử, thư viện bài học | D05–D07, D14, D18–D20 |
| S2 Mệnh học | Hệ thống luận mệnh truyền thống và công cụ tương ứng | D09–D11, D26 |
| S3 Số học | Các phương pháp số học/biểu tượng riêng | D12, D21–D22 |
| S4 Sinh trắc học | Nội dung giáo dục về nhân tướng và vân tay, không kết luận cá nhân | D15, D25 |
| S5 Khoa cúng | Nghi lễ, quy trình, văn khấn | D01–D02 |
| S6 Sớ Hán Nôm | Corpus, bản chứng, phiên chép, dịch, chú giải | D03–D04 |
| S7 Phần mềm viết sớ | Biểu mẫu và xuất bản từ nội dung đã duyệt | D04 + Kỹ thuật |
| S8 Tư vấn & dịch vụ | Quy trình dịch vụ, báo cáo và an toàn khách hàng | Kinh doanh + các chủ biên |
| S9 Thành viên & thư viện | Đăng nhập, quyền, lưu trữ, trải nghiệm thành viên | Kỹ thuật + QA; không sở hữu nội dung tri thức |

Thiền (D27) là một miền chủ biên riêng, có thể cung cấp nội dung cho S1 và S8 qua liên kết; không tạo bản sao ở mỗi không gian.

## 5. Các module dùng chung – một lần xây, nhiều nơi gọi

- **Authority/Source Registry:** chủ sở hữu QA & Dữ liệu; mọi miền tham chiếu ID nguồn.
- **Hán Nôm transcription service:** chủ sở hữu D03; D01/D02/D04 gọi API, không xây bộ từ điển riêng.
- **Calendar service:** chủ sở hữu D26; D08/D10/D11 gọi kết quả, nhưng mỗi engine luận giải giữ rule registry riêng.
- **Identity, consent, privacy:** chủ sở hữu Kỹ thuật + QA; mọi không gian dùng chung.
- **Search/index:** chủ sở hữu Kỹ thuật; mỗi miền quản lý metadata và taxonomy riêng.
- **PDF/rendering/font:** chủ sở hữu Kỹ thuật; S6/S7 là khách hàng dùng chung.
- **Editorial workflow:** chủ sở hữu Nội dung; không thay quyền duyệt học thuật của chủ biên.

## 6. Quy tắc bàn giao giữa các nhóm

Mỗi handoff phải có:
- ID công việc và miền.
- Owner gửi / owner nhận đã xác minh.
- Input version/hash và nguồn.
- Phạm vi bao gồm / loại trừ.
- Output schema và đường dẫn.
- Acceptance criteria.
- Test/evidence.
- Blocker và quyết định cần Founder.
- Thời điểm và trạng thái.

Ví dụ: D11 Bát Tự yêu cầu D26 lịch pháp trả API gồm bốn trụ, timezone, quy ước ngày, mốc tiết khí, uncertainty window và engine version. D26 không trả lời câu hỏi “dụng thần”; D11 không tự viết lại thuật toán tiết khí.

## 7. Trạng thái giao việc trung thực

| Việc | Trạng thái hiện tại | Owner thực tế |
|---|---|---|
| Điều phối/PMO | IN PROGRESS | Assistant thực hiện qua connector |
| Biên khảo nền tảng Minh Triết | DRAFT CREATED | Assistant; cần phản biện học thuật |
| Chuẩn 10D | DRAFT CREATED | Assistant; Founder nghiệm thu |
| Ma trận 27 miền/9 không gian | DRAFT CREATED | Assistant; Founder xác nhận |
| Review độc lập Hán Nôm | NOT DIRECTLY ASSIGNABLE | Chưa có chuyên gia nhận |
| Review lịch pháp độc lập | NOT DIRECTLY ASSIGNABLE | Chưa có chuyên gia nhận |
| QA browser thật ngoài CI | PARTIAL | Connector CI; thiết bị vật lý chưa xác minh |
| Gemini/DeepSeek remote agents | NOT DIRECTLY ASSIGNABLE | Không có connector điều phối xác nhận trong phiên |

## 8. Nhịp làm việc khẩn – không hứa điều không thể

**Ca sáng / phiên tập trung:**
1. PMO kiểm tra yêu cầu và trạng thái repo.
2. Học thuật chọn một corpus/miền và khóa phạm vi.
3. Biên tập tạo bản chuyên khảo theo mẫu 10D.
4. Kỹ thuật chỉ xây schema/test cần thiết, không tự viết luận giải.
5. QA kiểm tra nguồn, cấu trúc, quyền và test.
6. Founder duyệt hoặc trả lại theo tiêu chí.

**Giới hạn:** không thể hoàn tất học thuật 27 miền, kiểm chứng toàn bộ corpus và nghiệm thu mọi giao diện trong vài giờ nếu chưa có chuyên gia, bản quyền và thiết bị. Ca sáng phải hoàn thành một nền tảng quản trị + một số đầu ra có bằng chứng; các miền khác giữ trạng thái rõ ràng, không giả hoàn thành.

## 9. Cơ chế chống trùng lặp
- Canonical ID bắt buộc; trùng tiêu đề không được tạo bản mới trước khi kiểm tra ID.
- Một source record, nhiều citation references; không nhân bản hồ sơ nguồn.
- Một rule registry cho mỗi engine; không đặt luật Tử Vi trong Bát Tự.
- Một corpus văn bản; các bài luận chỉ liên kết đoạn/record.
- Mọi nội dung mới phải qua duplicate search trước khi tạo.
- Nếu có xung đột, giữ cả hai bản và tạo conflict note; không tự chọn/xóa.

## 10. Điều kiện kết thúc một nhiệm vụ
DONE chỉ khi output tồn tại, owner xác nhận, test/peer review đạt, nguồn/quyền được ghi, không trùng nội dung, không có blocker và trạng thái được đọc lại từ hệ thống. PR được tạo không phải DONE. CI pass không phải scholarly approval. Founder chưa duyệt thì không PUBLISHED.
