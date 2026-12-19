# MINH TRIẾT PHƯƠNG ĐÔNG — KIẾN TRÚC HỒ SƠ CON NGƯỜI MỞ RỘNG v2.0

Ngày: 15/12/2026  
Tác giả biên khảo: Viễn Phương  
Hiệu: Hàn Viễn  
Trạng thái: Đặc tả nghiên cứu và kiến trúc; chưa phải bộ công cụ tâm lý đã thẩm định hay engine hoàn chỉnh.

## 1. Quyết định kiến trúc

Mô hình 12 lớp trước đây chỉ là bản phác thảo ban đầu. Không dùng con số 12 làm giới hạn dữ liệu, số thẻ hoặc số bài luận giải. Sản phẩm chuyển sang **hồ sơ mô-đun, có phiên bản, có lịch sử, có thể mở rộng theo nhu cầu**.

Không đặt mục tiêu tạo ra một số lượng thẻ cố định cho mọi người. Một người có thể chỉ cần hồ sơ nền tảng; người khác tự nguyện chọn nhiều mô-đun chuyên sâu. Hệ thống phải giải thích vì sao một mô-đun được đề xuất, dữ liệu nào còn thiếu và người dùng có thể từ chối.

## 2. Bốn tầng hồ sơ

### A. Nền dữ liệu và độ tin cậy
- Ngày sinh theo lịch được khai báo; giờ/phút sinh; múi giờ; nơi sinh ở mức tỉnh/thành nếu cần.
- Nguồn xác nhận giờ sinh: giấy tờ, người thân nhớ, ước lượng; khoảng sai số.
- Quy ước lịch pháp, tiết khí, giờ Tý, chuyển ngày, giờ địa phương/giờ mặt trời thật theo từng trường phái.
- Lưu dữ liệu gốc bất biến và dữ liệu đã chuẩn hóa ở hai trường riêng; mọi sửa đổi có nhật ký.
- Không bắt buộc thu địa chỉ nhà, số giấy tờ, dữ liệu y tế hoặc dữ liệu định danh không cần thiết.

### B. Các mô-đun tri thức
Mỗi mô-đun độc lập, bật/tắt theo đồng thuận:
1. Lịch pháp và Can Chi.
2. Bát Tự/Tứ Trụ — từng hệ quy tắc, không trộn trường phái.
3. Tử Vi Đẩu Số — an sao, 12 cung, Tứ Hóa, đại/tiểu hạn theo bộ quy tắc được định danh.
4. Dịch học — 64 quẻ, 384 hào, phương pháp lập quẻ và văn bản chú giải.
5. Quan Âm linh xăm — 100 thẻ, 28 thẻ, bản chùa và các hệ Nhật Bản tách riêng.
6. Các hệ số học tên/ngày — từng bảng quy đổi, ngôn ngữ và trường phái.
7. Phong thủy nhà ở — Loan Đầu, Bát Trạch, Huyền Không và các hệ khác là hồ sơ quy tắc độc lập.
8. Sinh trắc học — chỉ triển khai khi có mục đích hợp pháp, bằng chứng phù hợp và đồng thuận; không suy trí tuệ/nghề nghiệp/đạo đức từ dấu vân tay.
9. Tâm lý học tự thuật — giá trị, mục tiêu, thói quen, nguồn lực, khó khăn do người dùng tự kể; không chẩn đoán.
10. Nhân học, văn hóa, gia đình, lịch sử đời sống — ghi rõ dữ liệu tự thuật và bối cảnh.
11. Triết học, Phật học, Nho học, Đạo học — mô-đun phản tư; không biến giáo lý thành công thức bói.
12. Môi trường, học tập, nghề nghiệp, quan hệ và lựa chọn — chỉ dùng dữ liệu người dùng tự nguyện cung cấp.

Mỗi mô-đun có method_id, method_version, source_id, input_schema, output_schema, assumptions, limitations, confidence, reproducibility_tests, rights_status.

### C. Bản đồ con người và phỏng vấn thích ứng
Thu thập theo từng câu hỏi, không hỏi dồn:
- Điều người dùng muốn giải quyết ngay lúc này.
- Mục tiêu 30/90/365 ngày.
- Bối cảnh gia đình, học tập, công việc, quan hệ và môi trường ở mức tối thiểu cần thiết.
- Nguồn lực, trở ngại, ranh giới, điều họ có thể kiểm soát.
- Các sự kiện do người dùng kể, thời điểm, độ chắc chắn và ý nghĩa do chính họ gán.
- Giá trị sống, điều quan trọng, hy vọng, nỗi lo và lựa chọn.
- Phản hồi sau khi thử một hành động: điều gì đã làm, kết quả quan sát được, điều gì cần điều chỉnh.

Câu hỏi tiếp theo được chọn theo giá trị thông tin và mục tiêu của người dùng. Mỗi lượt hỏi một câu. Luôn có lựa chọn bỏ qua, sửa, xem dữ liệu đã lưu hoặc yêu cầu xóa theo chính sách.

### D. Diễn tiến theo phiên
- Mỗi phiên có session_id, mục tiêu, ngày giờ, mô-đun được dùng, consent snapshot và phiên bản engine.
- Lưu câu hỏi/câu trả lời, bản tính, kết quả từng mô-đun, điểm bất đồng, điều chưa biết, quyết định của người dùng.
- Checkpoint, tạm dừng, tiếp tục, so sánh trước/sau; không tự ghi đè phiên cũ.
- Cho phép người dùng tải bản sao hồ sơ và quản lý dữ liệu cá nhân.

## 3. Thư viện bài chuyên khảo — không dùng mẫu thay tên

Thư viện bài được tổ chức theo nhóm, không phải một báo cáo dài đồng nhất:

| Nhóm bài | Các bài có thể biên tập |
|---|---|
| Hồ sơ nền | Bản đồ dữ liệu sinh; độ chắc chắn giờ sinh; lịch pháp và quy ước |
| Mệnh học | Can Chi; Bát Tự; Tử Vi; các trường phái và điểm bất đồng |
| Dịch học | Quẻ chủ; hào động; quẻ biến; diễn giải văn bản; giới hạn phương pháp |
| Biểu tượng và số | Từng hệ số học; tên gọi; bảng chữ; lịch sử phương pháp |
| Không gian sống | Loan Đầu; Bát Trạch; Huyền Không; khảo sát nhà ở; yếu tố môi trường đo được |
| Con người | Giá trị; động lực; thói quen; nguồn lực; quan hệ; mục tiêu tự thuật |
| Văn hóa và triết học | Gia đình; văn hóa vùng miền; Nho/Phật/Đạo; câu hỏi hiện sinh |
| Kế hoạch thực tế | Lựa chọn; bước thử; nguồn lực; rủi ro; dấu hiệu theo dõi |
| Phiên tiếp nối | Thay đổi từ phiên trước; điều đã kiểm chứng; điều cần hỏi lại |

Mỗi bài có: câu hỏi nghiên cứu, dữ liệu đầu vào, nguồn, phương pháp, kết quả, diễn giải, phản chứng/điểm không phù hợp, giới hạn, câu hỏi mở, phiên bản và người biên tập. Bài nào không đủ dữ liệu thì ghi “chưa đủ dữ liệu”, không bịa nội dung để lấp trang.

## 4. Nguyên tắc chống hồ sơ đại trà

- Không dùng random để tạo khác biệt giả.
- Cùng đầu vào + cùng quy tắc + cùng phiên bản phải cho cùng kết quả tính nền.
- Cá nhân hóa đến từ dữ liệu tự nguyện, câu trả lời, hoàn cảnh, mục tiêu, sự kiện và lịch sử phiên.
- Không biến kết quả của một hệ truyền thống thành sự thật khoa học hoặc định mệnh.
- Không chẩn đoán sức khỏe/tâm lý, dự đoán chắc chắn hành vi người khác hoặc đưa quyết định tài chính/pháp lý thay người dùng.
- Không gộp tất cả kết quả thành một “điểm số con người”.
- Hiển thị rõ các nhãn: FACT, USER_REPORT, TRADITION, SCHOOL_RULE, HYPOTHESIS, REFLECTION, UNKNOWN.

## 5. Schema dữ liệu tối thiểu

- person_profile: profile_id, created_at, locale, consent_version, status.
- profile_fact: fact_id, profile_id, fact_type, value, source_type, confidence, sensitivity, consent_scope, created_at, supersedes_id.
- method_registry: method_id, tradition, school, version, source_ids, rights_status, limitations.
- calculation_run: run_id, profile_id, method_id, input_hash, output_json, engine_version, reproducible.
- interview_turn: turn_id, session_id, question_id, answer, skip_status, created_at.
- life_event: event_id, profile_id, user_report, time_range, confidence, visibility.
- report_artifact: artifact_id, profile_id, session_id, article_type, source_map, version, review_status.
- session_checkpoint: checkpoint_id, session_id, progress, completed_modules, pending_questions, entitlement_state.
- audit_event: actor, action, object, timestamp, purpose.

Mỗi bảng phải có chính sách truy cập tối thiểu, thời hạn lưu, xuất dữ liệu và xóa dữ liệu. Không dùng dữ liệu hồ sơ của người này để tạo báo cáo cho người khác.

## 6. Kiểm thử và nghiệm thu

1. Tạo bộ test tổng hợp; không lấy dữ liệu người thật nếu chưa có đồng thuận.
2. Tối thiểu 20 hồ sơ synthetic bao phủ giờ sinh không chắc chắn, thiếu dữ liệu, người dùng bỏ qua câu hỏi và nhiều mục tiêu khác nhau.
3. Replay cùng dữ liệu/quy tắc phải tái lập kết quả tính.
4. Thay một câu trả lời chỉ làm thay đổi các phần liên quan, không làm thay đổi phép tính lịch pháp.
5. Kiểm tra không rò dữ liệu giữa hai profile/session.
6. Kiểm tra người dùng xem, sửa, tải, tiếp tục và yêu cầu xóa dữ liệu.
7. Có reviewer thực tế cho Hán học, mệnh học, tâm lý học và an toàn dữ liệu trước khi gắn nhãn đã thẩm định.

## 7. Trạng thái hiện tại và phần còn thiếu

- Đã có: khung 12 lớp v1.0 và nguyên tắc không ngẫu nhiên hóa.
- Đã bổ sung trong tài liệu này: kiến trúc 4 tầng, mô-đun mở, thư viện bài chuyên khảo, schema, kiểm thử và quyền dữ liệu.
- Chưa có: engine tổng hợp đầy đủ; bộ bài chuyên khảo hoàn chỉnh; thang đo tâm lý đã cấp phép; hồ sơ nghiên cứu từng trường phái; kiểm thử quy mô lớn; UI thẻ động và quyền dữ liệu end-to-end.
- Không được tuyên bố hồ sơ cá nhân hóa đã hoàn thành trước khi các phần trên có bằng chứng.

## 8. Nguồn và nguyên tắc nghiên cứu

Các hệ thống truyền thống phải có văn bản/bản chứng và quy tắc cụ thể. Tâm lý học phải dùng công cụ được thẩm định, có quyền sử dụng và được diễn giải đúng văn hóa. Sinh trắc học phải có bằng chứng phù hợp với từng tuyên bố; không suy diễn vượt quá dữ liệu.

Tài liệu liên quan: PHAT_SO_HOC_HUMAN_UNDERSTANDING_FRAMEWORK_V1.md; issue MIN-53; issue MIN-6.
