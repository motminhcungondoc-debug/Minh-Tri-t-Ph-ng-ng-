# HUMAN UNDERSTANDING CORE — Kiến trúc bộ lõi thấu hiểu con người

Phiên bản tài liệu: 0.1.0  
Ngày: 10/12/2026  
Trạng thái: nền tảng kiến trúc ban đầu; chưa phải sản phẩm đã nghiệm thu.

## 1. Mục tiêu

Minh Triết Phương Đông là một hệ thống đối thoại giúp người dùng tự tìm hiểu bản thân và bối cảnh sống. Các hệ thống truyền thống (Tử Vi, Bát Tự, Dịch học, Phong thủy, Thần số học, Phật Số Học, Duyên Khởi Số Học, Bói Kiều, Bói bài Tây...) là các mô-đun có phương pháp riêng; chúng không được gộp công thức hoặc giả định rằng chúng có cùng giá trị chứng cứ.

Mọi mô-đun khi tạo nhận định cho người dùng phải đi qua một lớp điều phối chung: HUMAN UNDERSTANDING CORE.

## 2. Nguyên tắc bắt buộc

1. Hỏi và hiểu bối cảnh trước khi luận giải. Không suy luận một hồ sơ đời sống chỉ từ ngày sinh, tên, giờ sinh hoặc dấu vân tay.
2. Người dùng kiểm soát cuộc đối thoại: có thể bỏ qua, sửa, xóa hoặc từ chối trả lời câu hỏi; không ép xác nhận nhận định.
3. Không kết luận cuối cùng ngay từ lượt đầu. Dùng nhận định sơ bộ để xác định câu hỏi tiếp theo.
4. Phân biệt rõ dữ kiện người dùng khai báo, kết quả tính toán tái lập được, truyền thống/niềm tin, giả thuyết diễn giải và bằng chứng khoa học.
5. Không trình bày các hệ thống huyền học như khoa học thực nghiệm đã được xác nhận; không dùng chúng để chẩn đoán, tiên đoán chắc chắn hoặc quyết định thay người dùng.
6. Không suy diễn trí tuệ, tính cách, đạo đức, năng lực nghề nghiệp hoặc tương lai từ dấu vân tay. Mô-đun dấu vân tay mặc định chỉ là nội dung giáo dục về sinh học/nhận dạng, không lưu ảnh vân tay thô.
7. Tâm lý học, nhân cách học và khoa học hành vi phải dùng khái niệm có nguồn, nêu giới hạn và không tự gán nhãn lâm sàng.
8. Không hỏi dữ liệu nhạy cảm nếu không cần thiết. Sức khỏe, tài chính, gia đình và quan hệ phải là câu hỏi tùy chọn, có giải thích mục đích.
9. Mặc định xử lý cục bộ, tối thiểu hóa dữ liệu, không truyền hồ sơ cá nhân sang dịch vụ ngoài khi chưa có sự đồng ý rõ ràng.
10. Mỗi nhận định phải có nguồn, phương pháp, mức độ chắc chắn và giới hạn diễn giải.

## 3. Kiến trúc logic

- Intake & Consent: giải thích mục đích, xin đồng ý, thu thập dữ liệu tối thiểu.
- Adaptive Interview: chọn câu hỏi tiếp theo theo câu trả lời, mục tiêu và phần còn thiếu.
- User Context Profile: lưu thông tin do người dùng tự khai báo, có nguồn gốc và thời điểm.
- Domain Adapters: giao diện chuẩn hóa đầu vào/đầu ra của từng mô-đun tri thức.
- Evidence & Claim Ledger: lưu từng nhận định cùng căn cứ, loại chứng cứ và mức độ tin cậy.
- Reflection & Reconciliation: phát hiện điểm trùng, khác hoặc mâu thuẫn giữa các mô-đun; không tự ép hòa giải.
- Staged Report: tạo báo cáo sơ bộ, câu hỏi xác minh, báo cáo tổng hợp và gợi ý hành động.
- Privacy & Export: cho phép xem, xuất, sửa và xóa hồ sơ; dữ liệu cá nhân không được ghi vào Git.

## 4. Luồng năm giai đoạn

### Giai đoạn 1 — Tiếp nhận và tìm hiểu
- Nêu rõ đây là công cụ tự khám phá/chiêm nghiệm, không phải chẩn đoán.
- Hỏi mục tiêu của người dùng và các lĩnh vực họ muốn sử dụng.
- Hỏi bối cảnh tính cách, công việc, ổn định cuộc sống và gia đình theo cách tùy chọn.
- Thu thập dữ liệu tính toán riêng của mô-đun chỉ khi người dùng chọn mô-đun đó.

### Giai đoạn 2 — Nhận định sơ bộ
- Chỉ nêu những điểm ban đầu, không đưa kết luận tổng thể.
- Mỗi điểm phải gắn nhãn: dữ kiện tự khai báo, phép tính, truyền thống diễn giải, giả thuyết hoặc bằng chứng nghiên cứu.
- Nêu điều chưa biết và câu hỏi cần xác minh.

### Giai đoạn 3 — Đối thoại đào sâu
- Chọn câu hỏi tiếp theo dựa trên mức độ liên quan, thông tin còn thiếu và sự đồng ý của người dùng.
- Cho phép phản hồi: đúng một phần, không đúng, chưa rõ, không muốn trả lời.
- Ghi nhận bất đồng như dữ liệu phản hồi, không xem đó là lỗi của người dùng.

### Giai đoạn 4 — Luận giải tổng hợp
- So sánh các mô-đun trên cùng bối cảnh nhưng giữ nguyên nguồn gốc phương pháp.
- Hiển thị điểm tương đồng, khác biệt, mâu thuẫn và giới hạn.
- Không tạo điểm số “độ chính xác con người” tổng hợp giả tạo.

### Giai đoạn 5 — Định hướng và đồng hành
- Đưa ra lựa chọn nhỏ, thực tế, có thể tự đánh giá.
- Phân biệt gợi ý phát triển bản thân với tư vấn chuyên môn.
- Người dùng quyết định mục tiêu và có thể quay lại cập nhật bối cảnh.

## 5. Bộ câu hỏi nền

Các nhóm bắt buộc về mặt thiết kế (không bắt buộc người dùng phải trả lời tất cả):
- Tính cách và cách ứng xử: xu hướng ra quyết định, giao tiếp, phản ứng khi căng thẳng, động lực.
- Công việc: tình trạng công việc, vai trò, nguồn áp lực, mức độ phù hợp, mục tiêu.
- Ổn định cuộc sống: cảm nhận về sự ổn định, môi trường sống, nguồn lực và điều đang gây bất an. Không yêu cầu số dư/tài khoản.
- Gia đình và quan hệ: trách nhiệm, hỗ trợ, điều người dùng muốn cải thiện. Không mặc định tình trạng hôn nhân hay cấu trúc gia đình.

Câu hỏi về sức khỏe chỉ hỏi khi người dùng chủ động chọn chủ đề và chỉ ở mức bối cảnh tự đánh giá; không chẩn đoán.

## 6. Hợp đồng đầu ra chuẩn cho mô-đun

Mỗi Domain Adapter trả về:
- domain_id, method_id, method_version;
- inputs_used (chỉ tên trường, không lặp dữ liệu cá nhân trong log);
- calculation_result (nếu có phép tính tái lập);
- tradition_interpretation (nếu là hệ thống truyền thống);
- source_refs và rights_status;
- assumptions, limitations, warnings;
- reproducibility information (seed/version nếu có ngẫu nhiên).

Mô-đun không được trả thẳng một kết luận cá nhân hóa thiếu bối cảnh. Bộ điều phối quyết định báo cáo đang ở giai đoạn nào.

## 7. Phân loại nhận định

- user_report: người dùng tự khai báo.
- deterministic_result: kết quả tính toán có quy tắc và có thể tái lập.
- research_evidence: kết luận có căn cứ nghiên cứu, kèm nguồn và giới hạn.
- traditional_interpretation: cách diễn giải thuộc một truyền thống/trường phái.
- project_hypothesis: giả thuyết do dự án thiết kế, chưa được kiểm chứng.
- reflective_prompt: câu hỏi/gợi ý chiêm nghiệm, không phải sự thật về người dùng.

Không trộn các loại trên thành một nhãn “khoa học”.

## 8. Riêng với dấu vân tay

Không xây dựng “bản đồ tính cách”, chỉ số thông minh, thiên hướng nghề nghiệp hoặc dự báo thành công từ vân tay. Nếu có mô-đun này, phạm vi ban đầu chỉ gồm kiến thức sinh học về vân da, lịch sử phân loại và quyền riêng tư. Không thu ảnh vân tay thô trong bản đầu.

## 9. Riêng với Phật Số Học và Duyên Khởi Số Học

Đây là phương pháp do dự án định nghĩa, không được gắn nhãn là giáo lý/thuật toán kinh điển nếu chưa có văn bản nguồn xác nhận. Phải có:
- định nghĩa thuật ngữ;
- nguồn Phật học được trích dẫn riêng;
- quy tắc và phiên bản do dự án tạo;
- ví dụ tính tay và bộ kiểm thử độc lập;
- ranh giới giữa biểu tượng, thực hành chiêm nghiệm và tuyên bố thực nghiệm.

Không gán nghiệp, tiền kiếp hoặc phẩm chất đạo đức như sự thật.

## 10. Trạng thái triển khai

Đã tạo trong nhánh công việc:
- giao diện intake PWA hỏi từng câu, cho phép bỏ qua và opt-in câu hỏi nhạy cảm;
- bộ điều phối thích ứng với câu hỏi phụ theo câu trả lời;
- kế hoạch kiểm thử và 9 kiểm tra hành vi trực tiếp đã đạt;
- tiêu chuẩn tích hợp tâm lý học/nhân cách học/triết học và danh mục thang đo ứng viên;
- tài liệu kiến trúc này;
- JSON Schema cho hồ sơ bối cảnh;
- bộ câu hỏi intake phiên bản đầu;
- schema cho sổ nhận định và bằng chứng.

Chưa triển khai:
- lưu hồ sơ người dùng;
- các domain adapter chạy thật;
- bộ tạo báo cáo sơ bộ từ claim có nguồn và bộ chọn câu hỏi xác minh; chưa có adapter chuyên môn để tạo claim thật;
- báo cáo luận giải tổng hợp cuối cùng;
- xác thực bảo mật, xóa/xuất dữ liệu và kiểm thử trên Android.

Không được đánh dấu hoàn thành sản phẩm trước khi các mục trên có mã chạy được và kiểm thử.


## 11. Chuẩn quản trị tri thức và nghiệm thu
Các tài liệu chuẩn bắt buộc được áp dụng cùng tài liệu này:
- `docs/FOUNDATION_CHARTER_V1.0.md`: sản phẩm là gì, phục vụ ai, mục tiêu, giới hạn và nguyên tắc.
- `docs/KNOWLEDGE_EVIDENCE_VALIDATION_STANDARD_V1.0.md`: phân tầng tri thức, hồ sơ nguồn, quyền, kiểm chứng và mức độ chắc chắn.
- `docs/MODULE_SPECIFICATION_STANDARD_V1.0.md`: mẫu đặc tả, adapter contract và cổng cho phép tham gia báo cáo.
- `docs/PRODUCT_FUNCTIONAL_SPEC_V1.0.md`: chức năng ứng dụng, kiến trúc offline-first, quyền riêng tư và điều kiện APK cá nhân.
- `docs/MODULE_ROLLOUT_PLAN_V1.0.md`: thứ tự triển khai theo phụ thuộc kỹ thuật và các cổng nghiệm thu.

Quy tắc bổ sung:
- Tách độ tái lập của phép tính, chất lượng nguồn, bằng chứng thực nghiệm, phạm vi diễn giải và độ đầy đủ bối cảnh; không dùng một confidence score chung.
- Mọi nguồn phải có thông tin ấn bản/vị trí trích dẫn/quyền sử dụng/ngày rà soát.
- Mọi văn bản cổ phải giữ nguyên bản bất biến và tách ảnh scan, transcription, phiên âm, dịch, chú giải và dị bản.
- Danh mục lĩnh vực không đồng nghĩa mô-đun đã hoạt động. Chỉ module vượt cổng nghiệm thu mới được tham gia báo cáo.
- Không ghi nhận thang đo tự soạn là công cụ tâm lý chuẩn hóa; không dùng kết quả huyền học để chẩn đoán hoặc quyết định thay người dùng.
- Triển khai sản phẩm cá nhân trên Android, không yêu cầu đăng App Store/Google Play; ưu tiên chạy cục bộ và không phát sinh chi phí.
