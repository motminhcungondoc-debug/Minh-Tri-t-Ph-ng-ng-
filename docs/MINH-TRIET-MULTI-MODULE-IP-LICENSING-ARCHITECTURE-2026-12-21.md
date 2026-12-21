# MINH TRIẾT PHƯƠNG ĐÔNG — KIẾN TRÚC SỞ HỮU TRÍ TUỆ VÀ CẤP PHÉP ĐA MÔ-ĐUN
Ngày: 21/12/2026
Trạng thái: Đề xuất kiến trúc — nội bộ — chưa duyệt thương mại
Nguyên tắc: mỗi lĩnh vực là một sản phẩm/IP độc lập; nền tảng dùng chung chỉ cung cấp hạ tầng.

## 1. Quyết định kiến trúc

Minh Triết không được xây một “siêu thuật toán” trộn tất cả trường phái. Cần có:
- **Một nền tảng chung**: tài khoản, consent, bảo mật, lưu trữ, xuất PDF, billing sau này, audit, tenant isolation, analytics.
- **Các module chuyên môn độc lập**: mỗi module có mã nguồn, công thức, taxonomy, kho nội dung, test suite, reviewer, quyền sử dụng, phiên bản và hợp đồng cấp phép riêng.
- **Một lớp tổng luận Minh Triết**: chỉ kết nối các kết quả đã được kiểm định; không ghi đè kết quả gốc, không tạo “điểm số phận” và luôn công khai điểm bất đồng.

Không dùng một giấy phép chung để mặc nhiên cấp quyền cho tất cả lĩnh vực. Một đối tác có thể mua riêng Phật Số Học, riêng Phong thủy, hoặc mua gói nhiều module theo hợp đồng liệt kê rõ.

## 2. Bản đồ sản phẩm độc lập

| Module ID | Sản phẩm | Phạm vi riêng | Ranh giới bắt buộc |
|---|---|---|---|
| MT-PSH | Phật Số Học | Phương pháp tự phản tư lấy cảm hứng từ cấu trúc số và văn hóa Phật học | Không nhận là giáo lý Phật giáo xác lập phép bói ngày sinh; không chẩn đoán |
| MT-FS | Phong thủy | Các trường phái Loan Đầu, Bát Trạch, Huyền Không… tách riêng | Không kết luận từ một ảnh/1 hướng; không thay thế an toàn xây dựng |
| MT-TV | Tử Vi | Lịch pháp, an cung, sao, đại hạn và quy tắc từng trường phái | Không dự báo chắc chắn bệnh, tử, hôn nhân, tài chính |
| MT-DL | Địa lý | Địa hình, địa mạo, địa lý lịch sử và địa lý phong thủy được tách | Không gộp khoa học địa lý với diễn giải phong thủy |
| MT-STVT | Sinh trắc vân tay | Kiến thức hình thái vân tay và lịch sử nghiên cứu | Không suy ra IQ, nghề nghiệp, tính cách, bệnh lý hoặc năng lực |
| MT-TL | Tâm lý học | Giáo dục tâm lý, bài tập phản tư, thang đo được cấp phép/kiểm định | Không chẩn đoán nếu không có chuyên gia và quy trình hợp lệ |
| MT-NSH | Thần số học | Pythagoras, Chaldean và trường phái khác tách thành engine riêng | Không trộn bảng chữ cái/công thức; không gọi là khoa học thực nghiệm |
| MT-KD | Kinh Dịch & Bát Tự | Quẻ, lịch pháp, Can Chi, Tứ Trụ, quy ước từng trường phái | Không tự gán quẻ/ngày nếu chưa có phương pháp xác định |
| MT-TLMT | Tổng luận Minh Triết | Lớp tổng hợp liên ngành có độ chắc chắn và xung đột | Không thay thế kết quả gốc, không gộp thành một kết luận tuyệt đối |

Mỗi module có thể có submodule và phiên bản riêng; một tên sản phẩm không đồng nghĩa chỉ có một thuật toán.

## 3. Mục tiêu kho 500 khối nền tảng

Mục tiêu thiết kế: **500 khối nội dung nền tảng được kiểm duyệt**, phân bổ sơ bộ để bao phủ tất cả lĩnh vực. Đây là quota nghiên cứu, không phải 500 đoạn văn mẫu và không được tính nội dung AI chưa review.

| Module | Khối nền tảng mục tiêu |
|---|---:|
| MT-PSH — Phật Số Học | 120 |
| MT-FS — Phong thủy | 70 |
| MT-TV — Tử Vi | 70 |
| MT-DL — Địa lý | 45 |
| MT-STVT — Sinh trắc vân tay | 35 |
| MT-TL — Tâm lý học | 60 |
| MT-NSH — Thần số học | 45 |
| MT-KD — Kinh Dịch & Bát Tự | 35 |
| MT-TLMT — Tổng luận Minh Triết | 20 |
| **Tổng** | **500** |

Điều kiện một block được tính vào 500:
1. Có ID bất biến, module, submodule, version, ngôn ngữ, đối tượng sử dụng.
2. Có claim type, phương pháp, điều kiện áp dụng và điều kiện loại trừ.
3. Có nguồn/provenance nội bộ, quyền sử dụng và trạng thái pháp lý.
4. Có tác giả/biên tập, reviewer độc lập, ngày review và changelog.
5. Không trùng lặp ngữ nghĩa với block khác; có test hoặc phản ví dụ nếu chứa công thức.
6. Đã được Founder duyệt nếu dự kiến public hoặc bán.

## 4. Kiến trúc tạo một triệu báo cáo

Một triệu là mục tiêu năng lực, không phải số lượng đã đạt. Không thể lấy phép nhân số lượng mô-đun làm bằng chứng độc bản.

Mỗi báo cáo được dựng từ:
- kết quả engine có trace và version;
- block nội dung phù hợp module;
- bối cảnh người dùng tự khai, có consent;
- ngôn ngữ/độ sâu/định dạng;
- quy tắc tránh mâu thuẫn giữa trường phái;
- kiểm tra trùng lặp nội dung và chất lượng.

Pipeline:
1. Validate input và consent.
2. Chạy từng engine độc lập, lưu trace.
3. Chọn block theo điều kiện áp dụng.
4. Lắp ráp báo cáo có thứ tự và chuyển đoạn.
5. Kiểm tra claim, an toàn, trùng lặp ngữ nghĩa và độ nhất quán.
6. Reviewer/Founder gate theo loại sản phẩm.
7. Render PDF/web với report_id, module versions và quyền dữ liệu.
8. Lưu audit và cho phép export/delete.

Định nghĩa “độc bản” phải được kiểm thử ở cấp ý nghĩa: không trùng đoạn, không lặp cấu trúc vô nghĩa, không suy diễn khác nhau chỉ bằng cách đổi tính từ. Một triệu bản không đồng nghĩa một triệu công thức hoặc một triệu hồ sơ đã được chuyên gia đọc.

## 5. Sổ đăng ký IP và quyền sử dụng

Mỗi module phải có một manifest quyền riêng, tối thiểu:
- module_id, product_name, owner_entity, version, release_status;
- source_code_repo/path, engine_version, data_schema_version;
- original_works: tên tác phẩm, tác giả, ngày tạo, quyền;
- third_party_assets: nguồn, license, attribution, territory, expiry;
- public_domain_material: căn cứ xác định tình trạng công cộng;
- AI_generated_material: công cụ, ngày, biên tập viên, reviewer, phần chỉnh sửa con người;
- open_source_dependencies: package, version, SPDX identifier, notices;
- customer_data_policy: purpose, consent, retention, deletion;
- allowed_uses, prohibited_uses, sublicensing, derivative_works;
- dispute_contact, takedown_process, audit_date.

Không đưa toàn văn tác phẩm có bản quyền vào kho thương mại nếu chưa có quyền. Trích dẫn nghiên cứu giữ nội bộ để kiểm chứng; giao diện khách hàng chỉ hiển thị nguồn khi chính sách sản phẩm yêu cầu và Founder duyệt. Không được xóa provenance nội bộ chỉ vì không hiển thị nguồn trên app.

## 6. Mô hình cấp phép riêng cho từng module

Mỗi module có thể cung cấp các loại giấy phép sau, nhưng điều khoản và giá phải được kiểm chứng riêng:

1. **Educational / Internal**: dùng trong đào tạo nội bộ hoặc nghiên cứu; không được bán lại đầu ra.
2. **Practitioner**: một cá nhân dùng cho dịch vụ của mình, có giới hạn người dùng và sản lượng.
3. **Institution / White-label**: tổ chức gắn thương hiệu riêng trong phạm vi lãnh thổ, thời hạn, quota và mục đích được ghi trong hợp đồng.
4. **API / SaaS**: truy cập engine qua API, giới hạn rate/tenant, audit, bảo mật và SLA.
5. **Source-code / Enterprise transfer**: chỉ chuyển giao khi có hợp đồng riêng về quyền sở hữu, mã nguồn, dữ liệu, bảo hành, hỗ trợ, đào tạo và giới hạn tái phân phối.

Mỗi giấy phép phải ghi:
- module cụ thể nào được cấp;
- phiên bản nào được cấp;
- territory, term, quota, seats, output rights;
- được/không được chỉnh sửa, tạo tác phẩm phái sinh, sublicensing;
- quyền với dữ liệu khách hàng và dữ liệu phát sinh;
- điều kiện gia hạn, chấm dứt, export và xóa dữ liệu;
- support, uptime/SLA, security incident, liability;
- quyền kiểm toán và xử lý vi phạm.

Không bán “không giới hạn” nếu chưa có giới hạn fair-use, chi phí hạ tầng và điều kiện SLA. Không mặc định người mua một module được dùng tất cả module.

## 7. Mô hình doanh thu đa nguồn

- Nội dung và livestream miễn phí tạo niềm tin.
- Tài liệu học tập/phiên hướng dẫn có consent tạo lead tự nguyện.
- Dịch vụ cá nhân thủ công sau khi chất lượng và fulfillment được nghiệm thu.
- Khóa học, workshop và học viện theo từng module.
- Giấy phép practitioner/white-label/API theo từng module.
- Gói tổng hợp đa module khi khách hàng thật sự cần và hợp đồng liệt kê rõ quyền.

Mỗi module có P&L riêng: doanh thu thực nhận, hoàn tiền, giờ chuyên gia, chi phí AI/hạ tầng, hỗ trợ, chi phí cập nhật, lợi nhuận đóng góp. Không lấy lượt xem, giá niêm yết hoặc số báo cáo tạo ra làm doanh thu.

## 8. Cổng sẵn sàng cấp phép

Không bán module nếu thiếu một trong các mục:
- quyền sở hữu và quyền dùng tài liệu đã xác minh;
- phương pháp và giới hạn được công bố;
- engine/test suite hoặc quy trình chuyên gia tái lập;
- ít nhất một mẫu hoàn chỉnh đã review độc lập;
- chính sách dữ liệu, bảo mật, export/delete;
- tài liệu API/user guide và versioning;
- hợp đồng, SLA, support, refund/takedown;
- kiểm thử với khách hàng thử nghiệm và unit economics;
- Founder phê duyệt gói, giá và phạm vi.

## 9. Thứ tự phát triển

1. Phật Số Học làm module đầu tiên, nhưng không được chiếm độc quyền nguồn lực lâu dài.
2. Sau khi PSH đạt cổng chất lượng, xây từng module riêng theo thứ tự Founder đã chỉ định: Phong thủy → Tử Vi → Địa lý → Sinh trắc vân tay → Tâm lý học → Thần số học.
3. Kinh Dịch/Bát Tự là engine riêng, có thể được tái sử dụng trong module nhưng không trộn thuật toán.
4. Tổng luận Minh Triết chỉ triển khai khi các module thành phần có version, test, quyền và giới hạn rõ.
5. B2B/SaaS chỉ sau pilot và kiểm thử tenant isolation, bảo mật, tải, SLA, chi phí.

## 10. Nguyên tắc không thương lượng

- Không công bố “khoa học” cho các diễn giải huyền học chưa có bằng chứng thực nghiệm.
- Không đọc vị, thao túng nỗi đau hoặc tạo lệ thuộc để bán hàng.
- Không chẩn đoán sức khỏe/tâm lý, không thay thế pháp lý/tài chính.
- Không suy luận nhân cách/trí tuệ/nghề nghiệp từ dấu vân tay.
- Không công bố source IDs/raw research/credentials/dữ liệu riêng tư.
- Không merge, deploy, bật thanh toán, ký license hoặc cấp quyền đối tác khi chưa có Founder approval.
