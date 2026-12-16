# CA 5 — Chuyên khảo Sinh trắc vân tay: cấu trúc, đo lường, sai số và giới hạn

- **Mã nội dung:** CA5-DERM-001
- **Phiên bản:** 0.1.0 · **Ngày biên soạn:** 16/12/2026
- **Tác giả biên soạn:** Viễn Phương · **Hiệu:** Hàn Viễn
- **Phân loại:** RESEARCH DRAFT · EDUCATIONAL ONLY
- **Phạm vi phát hành:** Nội bộ; chưa được đưa vào `dist-public`
- **Quyền:** Văn bản do dự án biên soạn; tài liệu tham khảo được dẫn để kiểm chứng, không sao chép nguyên văn.
- **Reviewer độc lập:** CHƯA PHÂN CÔNG
- **Trạng thái:** PARTIAL — có bản thảo học thuật và khung QA; chưa được nghiệm thu độc lập.

## Tóm lược

“Vân tay” thường bị dùng để chỉ ba đối tượng khác nhau: (1) hình thái đường vân da ở đầu ngón tay; (2) mẫu ảnh/mẫu đặc trưng dùng cho nhận dạng sinh trắc; và (3) các dịch vụ thương mại tuyên bố suy ra IQ, tính cách, năng khiếu, nghề nghiệp hoặc số phận. Ba đối tượng này không thể đánh đồng. Một đặc điểm có ích để phân biệt danh tính trong hệ thống đối sánh không tự động là thước đo năng lực hay nhân cách.

Minh Triết chỉ cung cấp kiến thức giáo dục về cấu trúc da vân, kỹ thuật thu nhận, chất lượng ảnh, chỉ số sai số, bảo mật và giới hạn suy luận. Không chấm điểm con người từ vân tay; không tư vấn chọn ngành, tuyển dụng, giáo dục, y tế hoặc quan hệ dựa trên dấu vân.

## 1. Thuật ngữ và đối tượng nghiên cứu

- **Dermatoglyphics / da vân học:** mô tả hình thái các đường vân ở đầu ngón, lòng bàn tay và lòng bàn chân; các dạng hình thái phổ biến ở đầu ngón gồm arch (cung), loop (móc) và whorl (xoáy).
- **Fingerprint recognition / nhận dạng vân tay:** quy trình thu nhận mẫu, trích xuất đặc trưng, so khớp và đưa ra quyết định theo ngưỡng của một hệ thống.
- **Minutiae:** các đặc điểm cục bộ của đường vân, thường gồm điểm kết thúc và điểm phân nhánh. ISO/IEC 19794-2:2011 mô tả định dạng trao đổi dữ liệu minutiae; tiêu chuẩn này không phải thang đo tâm lý hoặc năng lực.
- **Latent print:** dấu vết vân tay để lại trên bề mặt, có thể không nhìn thấy bằng mắt thường và cần quy trình phát hiện/thu nhận pháp y riêng.
- **Enrollment / verification / identification:** đăng ký mẫu; xác minh một-một; nhận dạng một-nhiều. Mỗi bài toán có ngưỡng, rủi ro và hệ quả khác nhau.

Không gọi mọi ảnh ngón tay là “bản đồ năng lực”. Không nhầm phân loại hình thái mô tả với phép đo một cấu trúc tâm lý.

## 2. Cấu trúc và hình thành

Đường vân da ở đầu ngón là đặc điểm phát triển trước sinh, hình thành trong tương tác giữa di truyền, phát triển chi và môi trường phát triển trong tử cung. Hình thái có tính ổn định tương đối trong đời sống, nhưng ảnh thu nhận và chất lượng mẫu có thể thay đổi theo độ ẩm, mồ hôi, bụi, vết xước, sẹo, áp lực tiếp xúc, tuổi, tình trạng da, thiết bị và kỹ thuật đặt ngón.

Mô tả hình thái có thể gồm:
- dạng tổng quát: cung, móc, xoáy và các dạng hỗn hợp;
- vùng lõi (core) và tam phân điểm (delta), nếu xác định được;
- ridge count / chỉ số đếm đường vân theo một quy tắc được nêu rõ;
- minutiae và quan hệ không gian trong hệ thống nhận dạng.

Mỗi chỉ số phải có định nghĩa vận hành. Không tự ý trộn các cách đếm, vị trí đo hoặc hệ phân loại khác nhau thành một điểm tổng.

## 3. Thu nhận và đo lường

### 3.1 Quy trình kỹ thuật tối thiểu

1. Xác định mục đích hợp pháp, sự cần thiết và cơ sở xử lý trước khi thu mẫu.
2. Chỉ chọn thiết bị và quy trình phù hợp mục đích; ghi rõ loại cảm biến, độ phân giải, diện tích thu nhận, phiên bản phần mềm và điều kiện môi trường.
3. Hướng dẫn người tham gia đặt ngón đúng vị trí; tránh ép quá mạnh, trượt hoặc xoay ngoài quy trình.
4. Kiểm tra ảnh ngay tại điểm thu nhận: vùng vân rõ, không mất phần quan trọng, không nhòe, không quá sáng/tối hoặc biến dạng.
5. Nếu mẫu không đạt, thực hiện thu lại theo quy trình được thông báo; không âm thầm sửa ảnh làm biến dạng đặc trưng.
6. Lưu dấu vết kiểm tra chất lượng và phiên bản thuật toán, nhưng không giữ ảnh gốc nếu mục tiêu không đòi hỏi.
7. Xóa mẫu và bản trung gian theo thời hạn đã thông báo; ghi nhận việc xóa.

NIST SP 800-76-2 là tài liệu kỹ thuật cho hệ thống xác minh danh tính PIV của Hoa Kỳ, có yêu cầu về thu nhận và kiểm tra chất lượng trong bối cảnh cụ thể. Không lấy tài liệu PIV làm quy trình pháp lý phổ quát cho mọi dịch vụ dân sự.

### 3.2 Chỉ số chất lượng và hiệu năng

Không báo một con số “độ chính xác 99%” mà thiếu điều kiện. Báo cáo hệ thống cần tối thiểu:
- **FMR/FAR:** tỷ lệ so khớp nhầm người không cùng danh tính;
- **FNMR/FRR:** tỷ lệ từ chối nhầm người cùng danh tính;
- **FTE:** tỷ lệ không đăng ký được mẫu;
- **FTA:** tỷ lệ không thu nhận được mẫu;
- **EER:** điểm vận hành mà FMR và FNMR bằng nhau trong một phép thử; không phải chỉ số duy nhất để quyết định triển khai;
- **PAD:** khả năng phát hiện tấn công trình bày giả mạo, phải nêu loại tấn công đã thử;
- **NFIQ/NFIQ 2:** đánh giá chất lượng ảnh vân tay trong phạm vi và phiên bản công cụ tương ứng.

Mọi số liệu phải nêu tập dữ liệu, cỡ mẫu, thiết bị, ngưỡng, cách chia tập, nhóm người tham gia, điều kiện thử, khoảng tin cậy và tỷ lệ lỗi. Hiệu năng trên dữ liệu thử không bảo đảm hiệu năng thực tế ở mọi môi trường.

## 4. Sai số và nguồn biến thiên

| Nguồn sai số | Biểu hiện | Cách giảm thiểu |
|---|---|---|
| Bề mặt da | khô, ẩm, mồ hôi, bụi, trầy xước | hướng dẫn và kiểm tra mẫu; không tự sửa đặc trưng |
| Tiếp xúc | lệch vị trí, xoay, trượt, lực ép | hướng dẫn nhất quán; thu lại khi được đồng ý |
| Cảm biến | độ phân giải, nhiễu, vùng thu nhận, hiệu chuẩn | ghi model/firmware; kiểm định và bảo trì |
| Thuật toán | trích xuất minutiae sai, ngưỡng không phù hợp | test độc lập, kiểm tra phiên bản và ngưỡng |
| Quy trình | nhầm ngón, nhầm người, gắn nhãn sai | mã phiên làm việc không định danh; đối chiếu hai bước |
| Quần thể | phân bố mẫu và điều kiện sử dụng khác dữ liệu huấn luyện | đánh giá theo nhóm phù hợp, công bố giới hạn |
| Người vận hành | khác biệt thao tác, thiên kiến khi xem kết quả | hướng dẫn chuẩn, làm mù khi đánh giá, đo độ nhất quán |

## 5. Bằng chứng và giới hạn suy luận

Tổng quan hệ thống và phân tích gộp năm 2026 về da vân học và năng lực thể chất đo khách quan tổng hợp 20 nghiên cứu đủ điều kiện; trong phần phân tích định lượng, các ước lượng gộp được báo cáo gần 0 (khoảng 0,02–0,07 ở các mô hình chính), khoảng tin cậy của hiệu ứng tổng thể bao gồm 0 và độ chắc chắn được đánh giá rất thấp. Các tác giả không tìm thấy bằng chứng về mối liên hệ có ích thực tiễn để định hướng hoặc tuyển chọn vận động viên. Kết luận này giới hạn ở các kết quả thể chất được nghiên cứu; nó không phải thử nghiệm trực tiếp mọi tuyên bố về trí tuệ hoặc nhân cách. Tuy nhiên, nó cho thấy các bảng quy đổi dạng vân thành năng lực không thể được coi là đã xác thực chỉ vì chúng phổ biến.

Không có căn cứ trong tài liệu được rà soát ở lượt này để Minh Triết phát hành kết luận cá nhân về IQ, khả năng học tập, tính cách, thiên hướng nghề nghiệp, bệnh lý hay số phận từ dấu vân tay. Việc một mẫu có thể hỗ trợ nhận dạng danh tính không chứng minh rằng mẫu ấy đo được các cấu trúc tâm lý nói trên.

## 6. Privacy, consent và bảo mật

**Mặc định của sản phẩm: không thu ảnh vân tay, không yêu cầu người dùng tải ảnh vân tay lên và không gửi dữ liệu sinh trắc sang AI bên ngoài.**

Nếu một nghiên cứu tương lai thật sự cần dữ liệu sinh trắc, phải có cổng riêng được duyệt trước khi thu:
- mục đích cụ thể, cần thiết và không thể đạt bằng dữ liệu ít nhạy cảm hơn;
- thông báo dễ hiểu về loại dữ liệu, bên xử lý, nơi lưu, thời hạn, quyền rút lại/ yêu cầu xử lý và rủi ro;
- sự đồng ý phù hợp, tách khỏi điều kiện sử dụng dịch vụ khác;
- đánh giá tác động và căn cứ pháp lý bởi người có chuyên môn;
- mã hóa khi truyền/lưu, phân quyền tối thiểu, nhật ký truy cập, quy trình sự cố;
- không dùng để quảng cáo, chấm điểm, tuyển dụng, huấn luyện AI hoặc chia sẻ thứ cấp ngoài mục đích đã thông báo;
- lịch xóa dữ liệu, bản sao, cache và bản xuất; xác minh xóa;
- phương án thay thế không sinh trắc để người dùng không bị ép buộc.

Không yêu cầu căn cước, địa chỉ nhà, dữ liệu sức khỏe hoặc thông tin gia đình cho chuyên khảo giáo dục này. Không đưa ảnh, mẫu đặc trưng, ngày sinh hoặc dữ liệu người thật vào fixture, commit hay log.

## 7. Ranh giới dịch vụ Minh Triết

**Được phép:** giải thích cấu trúc vân, lịch sử công nghệ nhận dạng, cách hoạt động ở mức khái quát, chỉ số sai số, bảo mật, quyền riêng tư và cách đọc một báo cáo kỹ thuật do người dùng tự nguyện cung cấp sau khi đã loại bỏ định danh.

**Không được phép:** dự đoán IQ; gán tính cách; xác định năng khiếu; chọn nghề/ngành học; dự đoán thành công; chẩn đoán bệnh; đánh giá trẻ em; tuyển chọn hoặc loại trừ ứng viên dựa trên vân tay.

Nếu người dùng hỏi “vân tay này nói gì về con người tôi?”, câu trả lời phải nêu giới hạn trên, không dựng bảng quy đổi. Có thể mời họ tự mô tả sở thích, trải nghiệm và mục tiêu bằng văn bản, rồi hỗ trợ phản tư mà không gắn kết quả với vân tay.

## 8. Tài liệu tham khảo để kiểm chứng nội bộ

1. Tabassi, E., Wilson, C. & Schlenoff, C. (2004). *Fingerprint Image Quality*. NISTIR 7151. https://doi.org/10.6028/NIST.IR.7151
2. NIST. *Special Publication 800-76-2: Biometric Specifications for Personal Identity Verification*. https://doi.org/10.6028/NIST.SP.800-76-2
3. ISO/IEC 19794-2:2011. *Information technology — Biometric data interchange formats — Part 2: Finger minutiae data*. ISO xác nhận phiên bản này được rà soát năm 2024 và vẫn hiện hành; có hai sửa đổi. https://www.iso.org/standard/50864.html
4. Ramos-Jiménez et al. (2026). *Fingerprint Dermatoglyphics and Objectively Measured Physical Ability: No Evidence of a Practically Useful Association in a Systematic Review and Meta-Analysis*. Sports, 14(11), 486. https://pmc.ncbi.nlm.nih.gov/articles/PMC13808359/

## 9. QA và điều kiện nâng trạng thái

- [x] Phân biệt nhận dạng, da vân học và tuyên bố thương mại.
- [x] Nêu mục đích và giới hạn của các tiêu chuẩn kỹ thuật.
- [x] Có quy trình đo, chỉ số sai số và bảng nguồn sai số.
- [x] Cấm suy IQ, nhân cách, nghề nghiệp, bệnh lý và số phận từ vân tay.
- [x] Mặc định không thu raw biometrics.
- [ ] Chuyên gia sinh trắc học độc lập rà soát nội dung và thuật ngữ.
- [ ] Chuyên gia bảo vệ dữ liệu rà soát quy trình consent/retention theo pháp luật Việt Nam hiện hành.
- [ ] Kiểm tra chéo toàn bộ tài liệu tham khảo, phiên bản tiêu chuẩn và ngày truy cập.
- [ ] Biên tập HTML sạch, bỏ URL nguồn và mọi metadata nội bộ nếu đề xuất public.
- [ ] Xác minh exact-match public allowlist, GitHub Build public, mobile/navigation tests và CI trên đúng SHA.

**Kết luận trạng thái:** RESEARCH DRAFT / NOT VERIFIED. Không phải sản phẩm đo vân tay và không được quảng cáo như công cụ đánh giá con người.
