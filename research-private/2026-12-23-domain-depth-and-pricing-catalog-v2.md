# Minh Triết — Danh mục chiều sâu học thuật và giá riêng theo bộ môn v2

- Ngày: 23/12/2026
- Trạng thái: **DRAFT ĐỂ FOUNDER DUYỆT — KHÔNG PHẢI BẢNG GIÁ ĐANG MỞ BÁN**
- Phạm vi: nâng cấp kiến trúc 40/60 thành danh mục dịch vụ thực tế, có chiều sâu nghiên cứu và giá theo từng bộ môn.
- Nguyên tắc bảo toàn: không sửa `public-site/approved-pricing.html`, không thay giá đã được Founder chỉ thị, không bật thanh toán, không merge/deploy, không thay UI cũ.
- Nhánh: `research/han-nom-science-foundation-2026-12-23` (PR #104).

## 1. Quyết định thiết kế

Minh Triết không bán cùng một bài luận đổi tên theo từng môn. Mỗi bộ môn là một sản phẩm độc lập với:
- Câu hỏi nghiên cứu và hệ thuật ngữ riêng.
- Corpus/nguồn tư liệu, bản chứng và quyền sử dụng riêng.
- Phương pháp, rule registry, dữ liệu đầu vào và engine riêng.
- Các lớp diễn giải riêng; không trộn phép tính của trường phái khác.
- Bộ test, phản biện, giới hạn và phiên bản riêng.
- SKU, giá, deliverables, SLA và chính sách dữ liệu riêng.

**40% miễn phí / 60% trả phí** là tỷ lệ giá trị trong toàn hệ sinh thái, không phải chia đều số trang hoặc khóa 60% kiến thức nền. Người dùng miễn phí vẫn được biết phương pháp, dữ liệu cần nhập, giới hạn, cảnh báo, phép tính cơ bản đã kiểm chứng và ví dụ đủ để hiểu sản phẩm. Phần trả phí là chiều sâu cá nhân hóa, nghiên cứu đa tầng, đối chiếu, báo cáo, công cụ và công sức chuyên gia.

### Chuẩn 10D áp dụng theo mức độ phù hợp
1. Văn bản và nguồn gốc.
2. Ngôn ngữ, thuật ngữ, dịch thuật.
3. Lịch sử, niên đại, trường phái.
4. Triết học và cấu trúc tư tưởng.
5. Xã hội, quan hệ và quyền lực.
6. Tâm lý học / khoa học hành vi (chỉ khi câu hỏi phù hợp).
7. Kinh tế, sinh kế và điều kiện vật chất.
8. Khoa học, toán học, dữ liệu và khả năng kiểm chứng.
9. Đạo đức, pháp lý, quyền tư liệu và quyền riêng tư.
10. Ứng dụng thực tế, giới hạn và tiêu chí theo dõi.

Không ép mọi bộ môn phải có nội dung ở cả 10 chiều nếu không phù hợp. Phải giải thích chiều nào áp dụng, chiều nào không áp dụng và vì sao. Không dùng điểm trung bình để che lỗi nghiêm trọng.

## 2. Khung giá tham chiếu dùng chung, deliverables khác nhau theo môn

Các mức dưới đây kế thừa khung sáu bậc đã được Founder ghi nhận cho dịch vụ biên khảo. Việc dùng một mức giá ở nhiều môn **không có nghĩa** nội dung hoặc quy trình giống nhau. Mỗi dòng ở các mục 3–11 là một SKU riêng. Đây là bản cấu hình đề xuất để Founder rà soát, không phải xác nhận đã mở bán.

| Mức | Giá tham chiếu | Ngưỡng bàn giao tối thiểu |
|---|---:|---|
| Sơ Tâm | 0đ | Trải nghiệm miễn phí hữu ích; phương pháp, giới hạn, kết quả cơ bản đã kiểm chứng và một hướng tự tìm hiểu |
| Khai Tâm | 500.000đ | Một câu hỏi/hồ sơ phạm vi hẹp; tối thiểu 6 trang tương đương nội dung có giá trị, không tính bìa |
| Định Hướng | 1.000.000đ | Phân tích nhiều lớp trong một hệ; tối thiểu 11 trang |
| Chuyên sâu | 1.500.000đ | Đối chiếu nhiều cấu phần/trường phái có kiểm soát; tối thiểu 16 trang |
| Toàn diện | 2.000.000đ | Hồ sơ đa chiều, dữ liệu và giả định rõ; tối thiểu 22 trang |
| Độc bản | 2.500.000đ | Hồ sơ cá nhân hóa/đối tượng cụ thể, phản biện và lộ trình; tối thiểu 27 trang |
| Cố vấn | 3.000.000đ | Biên khảo liên ngành độc bản; tối thiểu 32 trang và phiên cố vấn chiến lược 1:1. Thời lượng, lịch và số vòng sửa phải được công bố trước khi đặt hàng, không tự suy diễn |

Số trang chỉ là ngưỡng bàn giao tối thiểu, không phải thước đo học thuật. Thiếu chứng cứ thì phải ghi thiếu, không kéo dài bằng văn chương hoặc lặp ý. Nếu một bộ môn cần ít trang hơn nhưng có khảo sát thực địa, bản vẽ, bảng tính hoặc dữ liệu lớn thì mô tả deliverables thay thế và xin Founder duyệt riêng.

## 3. Phật Số Học — sản phẩm độc lập, lõi 108

| Mức | Giá | Kiến thức và bàn giao |
|---|---:|---|
| Sơ Tâm | 0đ | Giải thích cách tính hiện có, nguồn gốc từng quy ước, câu hỏi tự phản tư và giới hạn; không gọi kết quả là chẩn đoán |
| Ưu đãi mở đầu | 199.000đ | Chỉ đúng 3 đơn đầu tiên của báo cáo Phật Số Học; phải xác minh còn suất. Không phải giá vĩnh viễn |
| Khai Tâm | 500.000đ | Một hồ sơ theo engine đã kiểm thử; diễn giải các con số thực sự được tính; tối thiểu 6 trang |
| Định Hướng | 1.000.000đ | Hồ sơ đa tầng: phép tính, cấu trúc số, lớp biểu tượng tách biệt và câu hỏi phản tư; tối thiểu 11 trang |
| Chuyên sâu | 1.500.000đ | Đối chiếu nguồn Phật học, lịch sử biểu tượng số, quy ước dự án và phản biện; tối thiểu 16 trang |
| Toàn diện | 2.000.000đ | Báo cáo cá nhân hóa, phân tích bối cảnh do khách tự cung cấp, kế hoạch thực hành 7/30 ngày; tối thiểu 22 trang |
| Độc bản | 2.500.000đ | Hồ sơ chuyên sâu có claim ledger, giới hạn và phản biện; tối thiểu 27 trang |
| Cố vấn | 3.000.000đ | Hồ sơ độc bản liên ngành và phiên cố vấn 1:1 theo điều kiện công bố trước; tối thiểu 32 trang |

**Khóa phương pháp:** 108 là định danh/hằng số lõi theo chỉ thị Founder; tuyệt đối không thay bằng 81. Tuy nhiên không được khẳng định đã có 108 trạng thái hoàn thiện khi chưa có registry 108 ID, định nghĩa vận hành, loại nội dung, nguồn, quyền, quy tắc, phản biện và test. Không tự tạo công thức `calculate108()` nếu chưa được Founder duyệt và chưa tái lập được. Engine hiện có là nguồn sự thật cho phần phép tính đã triển khai; không dựng engine thứ hai để khớp prototype Gemini.

## 4. Tử Vi Đẩu Số

| Mức | Giá | Kiến thức và bàn giao |
|---|---:|---|
| Sơ Tâm | 0đ | Giới thiệu hệ phái, dữ liệu sinh cần thiết, 12 cung và giới hạn giờ sinh |
| Khai Tâm | 500.000đ | Lập lá số theo bộ quy tắc được chỉ rõ; giải thích cung/mệnh/thân và sao chính; tối thiểu 6 trang |
| Định Hướng | 1.000.000đ | Luận 12 cung theo cấu trúc, tam phương tứ chính và quan hệ sao; tối thiểu 11 trang |
| Chuyên sâu | 1.500.000đ | Đại vận/tiểu hạn hoặc lưu niên theo phương pháp đã xác định; tách rõ quy tắc an sao và diễn giải; tối thiểu 16 trang |
| Toàn diện | 2.000.000đ | Đối chiếu trường phái khi có căn cứ, kiểm tra giờ sinh, phân tích các chủ đề đời sống khách yêu cầu; tối thiểu 22 trang |
| Độc bản | 2.500.000đ | Hồ sơ chuyên khảo cá nhân, bảng sao/luận cứ, giả định và phản biện; tối thiểu 27 trang |
| Cố vấn | 3.000.000đ | Hồ sơ độc bản, nhiều giai đoạn thời vận, đối thoại 1:1; tối thiểu 32 trang |

**Điều kiện học thuật:** phải có lịch pháp, quy tắc an sao, nguồn trường phái, test vector cho ngày/giờ biên, múi giờ và địa điểm. Không mặc định giờ sinh khi người dùng không biết. Không trình bày dự đoán như sự thật chắc chắn hoặc dùng để thay quyết định y tế, pháp lý, tài chính.

## 5. Bát Tự — Tứ Trụ

| Mức | Giá | Kiến thức và bàn giao |
|---|---:|---|
| Sơ Tâm | 0đ | Can Chi, âm dương ngũ hành, tiết khí và giới hạn dữ liệu |
| Khai Tâm | 500.000đ | Lập tứ trụ có kiểm tra lịch pháp; giải thích nhật chủ và cấu trúc cơ bản; 6 trang |
| Định Hướng | 1.000.000đ | Phân tích tháng lệnh, căn khí, sinh khắc chế hóa theo trường phái nêu rõ; 11 trang |
| Chuyên sâu | 1.500.000đ | Cách cục/dụng thần theo quy tắc công khai trong hồ sơ; so sánh khi các trường phái bất đồng; 16 trang |
| Toàn diện | 2.000.000đ | Đại vận/lưu niên, kiểm tra tiết khí và độ nhạy giờ sinh; 22 trang |
| Độc bản | 2.500.000đ | Hồ sơ cá nhân hóa, đối chiếu giả thuyết và phản biện; 27 trang |
| Cố vấn | 3.000.000đ | Biên khảo chuyên sâu, các kịch bản diễn giải có điều kiện và phiên 1:1; 32 trang |

**Điều kiện học thuật:** Bát Tự có engine lịch pháp riêng; không dùng chung phép an sao Tử Vi. Lưu lại quy tắc đổi lịch, tiết khí, múi giờ, địa điểm và xử lý giờ sinh không rõ.

## 6. Phong Thủy nhà ở và Địa lý

| Mức | Giá | Kiến thức và bàn giao |
|---|---:|---|
| Sơ Tâm | 0đ | Checklist tự khảo sát, hướng dẫn đo hướng, khái niệm hình thế và cảnh báo không thay thế đánh giá xây dựng |
| Khai Tâm | 500.000đ | Hồ sơ sơ bộ một căn nhà từ dữ liệu/bản vẽ khách cung cấp; 6 trang |
| Định Hướng | 1.000.000đ | Mặt bằng, hướng, cửa, bếp, phòng ngủ và luồng sử dụng; nêu rõ trường phái; 11 trang |
| Chuyên sâu | 1.500.000đ | Đối chiếu hình thế – lý khí theo một phương pháp được chỉ rõ, ghi sai số đo; 16 trang |
| Toàn diện | 2.000.000đ | Hồ sơ toàn nhà, ưu tiên cải thiện công năng, ánh sáng, thông gió, an toàn và trải nghiệm cư trú; 22 trang |
| Độc bản | 2.500.000đ | Báo cáo cá thể hóa có sơ đồ chú giải, phương án ưu tiên và giới hạn khảo sát; 27 trang |
| Cố vấn | 3.000.000đ | Hồ sơ chuyên sâu và phiên tư vấn; khảo sát trực tiếp/đi lại chỉ tính khi có báo giá riêng được duyệt; 32 trang tương đương |

**Điều kiện học thuật:** tách mô tả quan sát thực địa, tiêu chuẩn xây dựng/an toàn, quy tắc truyền thống và suy luận. Không khẳng định phong thủy có thể chữa bệnh hoặc bảo đảm tài lộc. Không đưa ra khuyến nghị kết cấu, điện, nước thay kỹ sư có chuyên môn.

## 7. Sinh trắc học dấu vân tay

Đây là lĩnh vực có ranh giới khoa học và dữ liệu nhạy cảm đặc biệt. Minh Triết **không bán** kết luận IQ, tính cách, năng lực học tập, nghề nghiệp, đạo đức hoặc số phận suy ra từ hình dạng vân tay nếu không có bằng chứng khoa học đáng tin cậy. Dịch vụ khả thi nên tập trung vào giáo dục sinh trắc học, an toàn dữ liệu và đánh giá công nghệ.

| Mức | Giá tham chiếu | Kiến thức và bàn giao |
|---|---:|---|
| Sơ Tâm | 0đ | Giải thích cấu trúc vân tay, nhận dạng sinh trắc, sai số và nguy cơ riêng tư |
| Khai Tâm | 500.000đ | Báo cáo giáo dục về khoa học dấu vân tay, ứng dụng và giới hạn; 6 trang |
| Định Hướng | 1.000.000đ | Phân tích quy trình thu thập/lưu trữ/xác thực sinh trắc ở mức tài liệu; 11 trang |
| Chuyên sâu | 1.500.000đ | Đánh giá rủi ro giả mạo, sai số, bias, FAR/FRR và bảo mật theo dữ liệu được cung cấp; 16 trang |
| Toàn diện | 2.000.000đ | Hồ sơ đánh giá hệ thống/quy trình sinh trắc cho tổ chức; 22 trang |
| Độc bản | 2.500.000đ | Báo cáo quản trị dữ liệu, consent, retention, quyền truy cập và phương án giảm rủi ro; 27 trang |
| Cố vấn | 3.000.000đ | Cố vấn triển khai chính sách/đánh giá công nghệ; không bao gồm kiểm định pháp lý hoặc chứng nhận chuyên ngành; 32 trang |

**Quyền riêng tư:** ưu tiên không thu hoặc lưu ảnh vân tay gốc; không gửi dữ liệu sinh trắc sang AI bên thứ ba; consent riêng, mục đích cụ thể, thời hạn lưu ngắn, xóa được và giới hạn người truy cập.

## 8. Thần số học

| Mức | Giá | Kiến thức và bàn giao |
|---|---:|---|
| Sơ Tâm | 0đ | Giới thiệu lịch sử và các trường phái, nêu rõ quy ước tính |
| Khai Tâm | 500.000đ | Một hồ sơ theo đúng một trường phái và quy tắc đã công bố; 6 trang |
| Định Hướng | 1.000.000đ | Phân tích tên/ngày theo quy tắc, giải thích từng bước tính; 11 trang |
| Chuyên sâu | 1.500.000đ | So sánh hai trường phái, chỉ rõ chỗ khác quy tắc và cách diễn giải; 16 trang |
| Toàn diện | 2.000.000đ | Hồ sơ đa cấu phần, lịch sử hệ thống và phản biện; 22 trang |
| Độc bản | 2.500.000đ | Hồ sơ cá nhân hóa, câu hỏi phản tư và lộ trình hành động; 27 trang |
| Cố vấn | 3.000.000đ | Biên khảo liên ngành và phiên trao đổi 1:1; 32 trang |

Không trộn lẫn Thần số học với Phật Số Học. Mọi công thức phải ghi rõ trường phái, biến thể và quy ước; không gán nguồn gốc Phật giáo cho phương pháp hiện đại nếu không có chứng cứ.

## 9. Kinh Dịch — 64 quẻ, 384 hào

| Mức | Giá | Kiến thức và bàn giao |
|---|---:|---|
| Sơ Tâm | 0đ | Kiến thức 64 quẻ, cấu trúc quái/hào, cách đặt câu hỏi và giới hạn |
| Khai Tâm | 500.000đ | Một lần lập quẻ có quy trình tái lập, giải thích quẻ chủ; 6 trang |
| Định Hướng | 1.000.000đ | Đủ sáu hào, hào động, quẻ biến theo quy tắc đã xác minh; 11 trang |
| Chuyên sâu | 1.500.000đ | Đối chiếu Thoán, Tượng, hào từ và văn bản/ấn bản; 16 trang |
| Toàn diện | 2.000.000đ | Đọc nhiều lớp tượng-số-lý, hoàn cảnh câu hỏi và phản biện; 22 trang |
| Độc bản | 2.500.000đ | Biên khảo quẻ/hào có dị văn, lịch sử diễn giải và ứng dụng; 27 trang |
| Cố vấn | 3.000.000đ | Hồ sơ chuyên sâu, nhật ký suy xét và phiên đối thoại 1:1; 32 trang |

**Ranh giới:** Kinh Dịch là phân khu riêng, không hòa vào Mệnh Lý. 64 quẻ và 384 hào phải có văn bản, âm Hán-Việt, dịch nghĩa, bản chứng, dị văn, phương pháp lập quẻ, trace và test. Quẻ Quan Âm là sản phẩm riêng; không dùng dữ liệu Kinh Dịch thay thế.

## 10. Nhân tướng học Đông phương

| Mức | Giá | Kiến thức và bàn giao |
|---|---:|---|
| Sơ Tâm | 0đ | Lịch sử các truyền thống tướng học, giới hạn và rủi ro định kiến |
| Khai Tâm | 500.000đ | Biên khảo một chủ đề/tướng pháp trong văn bản truyền thống; 6 trang |
| Định Hướng | 1.000.000đ | Đối chiếu các văn bản/trường phái, giải thích thuật ngữ và bối cảnh; 11 trang |
| Chuyên sâu | 1.500.000đ | Phân tích lịch sử, xã hội, đạo đức và cơ chế thiên kiến; 16 trang |
| Toàn diện | 2.000.000đ | Chuyên khảo nhiều nguồn, phản biện và ứng dụng văn hóa; 22 trang |
| Độc bản | 2.500.000đ | Hồ sơ nghiên cứu có ảnh/tư liệu được phép sử dụng, không kết luận định mệnh; 27 trang |
| Cố vấn | 3.000.000đ | Biên khảo chuyên sâu/đào tạo đọc văn bản truyền thống; 32 trang |

Không dùng ảnh khuôn mặt để kết luận tội phạm, đạo đức, sức khỏe, trí tuệ hay phẩm chất bẩm sinh. Nội dung phải được định vị là nghiên cứu lịch sử-văn hóa và phân tích phê phán, không phải phép đo khoa học về con người.

## 11. Lịch Vạn Niên, sách Tử Vi năm, sách Phong Thủy – Địa Lý

Các mô-đun sách/phần mềm độc lập đã có định hướng Founder: **199.000đ trọn đời/mô-đun**. Đây là sản phẩm nội dung số có phạm vi phiên bản cụ thể, không đồng nhất với dịch vụ biên khảo cá nhân 500.000đ–3.000.000đ.

- Lịch Vạn Niên: phải ghi nguồn lịch pháp, múi giờ, tiết khí, quy tắc ngày giờ và test chuyển năm/tháng.
- Sách Tử Vi theo năm: phải nêu rõ năm áp dụng, trường phái, quy tắc và ngày cập nhật; không hứa dự báo chắc chắn.
- Sách Phong Thủy – Địa Lý: tách kiến thức nền, hình thế, lý khí và ứng dụng; không trộn thành một quy tắc không rõ nguồn.
- Cập nhật lớn, bản in, tư vấn riêng hoặc dữ liệu ngoài phạm vi có thể là SKU khác, chỉ khi Founder duyệt.

## 12. Xưởng Sớ Hán Nôm và Khoa nghi

Giá thủ công đã được Founder ghi nhận:
- Cơ bản: **50.000đ**.
- Tiêu chuẩn: **100.000đ**.
- Mở rộng: **150.000đ**.

Phạm vi phải được mô tả rõ theo số trang, loại văn bản, mức độ cá thể hóa, phiên chép/hiệu đính, dàn trang và thời gian giao. Không hứa có bản Hán Nôm chuẩn nếu chưa có người hiệu đính. Không sử dụng sớ Quốc ngữ nếu chỉ thị sản phẩm hiện hành yêu cầu Hán Nôm. Không sao chép văn bản còn bản quyền khi chưa có quyền.

Các dịch vụ học thuật lớn hơn như khảo cứu bản chứng, hiệu đính nhiều dị bản, phiên âm/dịch thuật và biên tập thành sách phải có báo giá theo khối lượng riêng; không ép vào giá 50–150 nghìn.

## 13. Khóa giá và SKU

Mỗi SKU bắt buộc có:
- `product_id`, `domain_id`, `tier_id`, `version`, trạng thái.
- Giá VND, thời điểm hiệu lực, thuế/phí nếu áp dụng.
- Mô tả đầu vào, deliverables, giới hạn và tiêu chí nghiệm thu.
- Phiên bản engine, dữ liệu và nội dung sử dụng.
- Số vòng sửa, thời hạn giao, hỗ trợ và điều kiện hoàn tiền.
- Consent, mục đích xử lý dữ liệu, retention và quyền xóa.
- Người duyệt, ngày Founder duyệt và lịch sử thay đổi.

Backend mới là nơi xác thực giá và entitlement. Không tin giá/SKU/quyền premium do trình duyệt gửi lên. Không dùng token bí mật đặt ở client. Không cấp quyền chỉ vì người dùng biết URL báo cáo.

## 14. Chuẩn nội dung chuyên sâu bắt buộc ở mọi mức trả phí

Mỗi báo cáo phải có những phần thích hợp sau, không được bỏ chỉ để tiết kiệm trang:
1. Câu hỏi và phạm vi.
2. Dữ liệu đầu vào, dữ liệu thiếu và giả định.
3. Trường phái/phương pháp được dùng.
4. Các bước tính hoặc quy trình lập luận có thể kiểm tra.
5. Diễn giải chính, phân biệt dữ kiện và suy luận.
6. Nguồn và provenance lưu nội bộ; bản public chỉ trích dẫn khi được phép.
7. Góc nhìn phản biện/giải thích thay thế.
8. Mức độ chắc chắn và giới hạn.
9. Hệ quả thực tiễn và hành động có điều kiện.
10. Tóm tắt dễ hiểu cho người không chuyên.

Mức giá cao hơn phải tăng độ rộng/độ sâu thực chất: thêm lớp tư liệu, thêm câu hỏi, thêm trường phái đối chiếu, kiểm tra dữ liệu, phản biện độc lập, sơ đồ/bảng tính, cá nhân hóa hoặc phiên chuyên gia. Không được chỉ tăng số chữ.

## 15. Cổng chất lượng và trạng thái thật

Một SKU chỉ được chuyển sang READY khi có đủ:
- Nội dung mẫu hoàn chỉnh của chính bộ môn.
- Phương pháp, corpus và quyền tư liệu đã kiểm tra.
- Engine/rule registry và test vector (nếu có tính toán).
- Reviewer độc lập phù hợp chuyên môn; nếu chưa có, ghi rõ chưa có.
- QA ngôn ngữ, mobile, accessibility, security và privacy.
- Mẫu PDF/HTML thực tế và kiểm tra deliverables.
- Unit economics dựa trên thời gian/công sức thực tế.
- Founder duyệt giá và phạm vi bằng chỉ thị riêng.

Trạng thái sử dụng: `IDEA`, `SPEC`, `DRAFT`, `RESEARCHED`, `REVIEWED`, `QA_PASSED`, `FOUNDER_APPROVED`, `READY`. Không nhảy trạng thái và không dùng phần trăm tiến độ nếu không có mẫu số/bằng chứng.

## 16. Các việc bị khóa

- Không thay đổi bảng giá public hiện tại.
- Không bật `PAYMENTS_ENABLED`.
- Không thêm SKU vào allowlist production.
- Không thay giao diện cũ hoặc public hóa prototype Gemini.
- Không tự gửi dữ liệu cá nhân/sinh trắc/ngày sinh sang Gemini, DeepSeek hay dịch vụ AI ngoài.
- Không ghi rằng Gemini/DeepSeek đã nhận việc khi chưa có connector và bằng chứng thực thi.
- Không merge PR #104, không deploy, không công bố nội dung khi chưa được Founder duyệt.
- Không sửa, di chuyển hoặc xóa dữ liệu gốc.

## 17. Quyết định cần Founder xem

- Duyệt nguyên tắc mỗi bộ môn có phương pháp, nội dung, SKU và QA riêng.
- Duyệt hoặc sửa từng mức giá đề xuất trong bảng theo bộ môn.
- Xác nhận sáu bậc 500.000đ–3.000.000đ có áp dụng đồng nhất về giá nhưng khác deliverables cho từng bộ môn hay cần bảng giá khác nhau hơn nữa.
- Duyệt phạm vi Sinh trắc học theo hướng khoa học dữ liệu và bảo mật, không suy đoán tính cách từ dấu vân tay.
- Duyệt các mô-đun sách 199.000đ trọn đời và Xưởng Sớ 50.000đ/100.000đ/150.000đ theo đúng phạm vi Founder đã chỉ thị.

**Kết luận:** tài liệu này là bản nâng cấp kiến trúc học thuật + thương mại để Founder duyệt. Nó chưa thay đổi bất kỳ bảng giá, giao diện, engine, dữ liệu khách hàng hay luồng thanh toán nào.
