# KẾ HOẠCH ĐIỀU HÀNH CHUYÊN SÂU — PHẬT SỐ HỌC VÀ LỘ TRÌNH HỆ SINH THÁI MINH TRIẾT
Ngày lập: 21/12/2026
Vai trò: Project Director / COO điều phối
Trạng thái: BẢN KẾ HOẠCH LÀM VIỆC — CHƯA PHẢI PHÊ DUYỆT PUBLIC / CHƯA NGHIỆM THU
Phạm vi: Phật Số Học ưu tiên số 1; các hệ tiếp theo theo thứ tự Founder yêu cầu.
Branch: `work/psh-project-director-plan-2026-12-21`

## 1. Quyết định điều hành

1. Ưu tiên hoàn thiện Phật Số Học trước; không chia lực lượng dàn đều cho tất cả lĩnh vực.
2. Kế thừa mã, dữ liệu, chuyên khảo và 60 mô-đun hiện có. Không xây lại từ đầu, không xóa/ghi đè dữ liệu gốc.
3. Không sửa main, không merge, không deploy, không bật thanh toán, không phát sinh chi phí, không đổi UI gốc.
4. Phân biệt rõ: (a) dữ kiện có nguồn; (b) quy tắc truyền thống; (c) mô hình do Minh Triết đề xuất; (d) dữ liệu người dùng tự khai; (e) giả thuyết/chưa kiểm chứng.
5. Không gọi hệ thống là khoa học dự báo, công cụ chẩn đoán hay công cụ đọc vị. Mọi tuyên bố khoa học phải có bằng chứng nghiên cứu phù hợp.
6. Chỉ công bố nội dung đã qua biên tập, kiểm tra quyền, QA và Founder approval. Không đưa nguồn tham khảo, source ID, raw research, register nội bộ vào trải nghiệm khách hàng; nguồn và provenance vẫn phải được lưu nội bộ để kiểm chứng.
7. “Một triệu báo cáo” là mục tiêu kiến trúc, không phải năng lực đã chứng minh. Không tuyên bố một triệu báo cáo độc bản chỉ từ phép nhân số lượng mô-đun.

## 2. Căn cứ kiểm kê hiện có

- `src/phat-so-hoc/birth-reading.js`: kiểm tra ngày sinh, tính tổng chữ số, đếm tần suất chữ số và đưa câu hỏi tự quán Ngũ uẩn/duyên khởi. Không suy ra tính cách hoặc số phận.
- `data/catalog/phat-so-hoc-profile-modules-v2.json`: 60 mô-đun, 10 nhóm, trạng thái `modular_library_seed_v2`; có chính sách tái lập, không random hóa khác biệt giả.
- `public-site/research/phat-so-hoc.html`: định nghĩa và bản đồ lĩnh vực.
- `public-site/bien-khao/phat-so-hoc-phuong-phap-nghien-cuu.html`: đặc tả mở về phân tầng dữ liệu, phép tính, bối cảnh tự khai, phản tư, kiểm định và giới hạn.
- Kiểm kê Notion ngày 15/12/2026: Phật Số Học là design-required; chưa có test suite độc lập; chưa có quy trình báo cáo AI cá nhân hóa end-to-end đã nghiệm thu.
- Issue hiện hữu cần tái sử dụng: #18 (engine/data/QA), #20 (ưu tiên dự án), #35 (báo cáo chuyên sâu và vòng đời đơn hàng), #34 (intake và Human Understanding). Không tạo issue trùng khi chưa rà soát.

## 3. Phạm vi sản phẩm Phật Số Học v1

### 3.1 Sản phẩm v1 được phép làm

- Bản đọc khởi điểm: phép tính mô tả ngày sinh, cách tính có thể tự kiểm tra, câu hỏi tự quán không suy từ chữ số.
- Hồ sơ tự phản tư: câu hỏi tự nguyện về khó khăn, niềm vui, nguồn lực, mục tiêu và quyết định hiện tại.
- Các mô-đun truyền thống riêng biệt: chỉ bật từng mô-đun khi có quy tắc, nguồn, trường phái và test vector.
- Báo cáo tổng hợp: kết quả tính, dữ liệu khách tự khai, câu hỏi phản tư, gợi ý hành động nhỏ và giới hạn.

### 3.2 Chưa được phép tuyên bố/bật

- Chưa tuyên bố 12 căn cơ, 64 tổ hợp Lạc Thư, 9 chu kỳ x 12 tháng, Quẻ Dịch năm là engine đã triển khai.
- Không kết luận người dùng có tham/sân/si, “nghiệp”, trí tuệ, số phận, giàu/nghèo, hợp/khắc hoặc nỗi đau kín từ ngày sinh/tên/dấu vân tay.
- Không chẩn đoán tâm lý/y tế; không tư vấn pháp lý/đầu tư; không dự báo chắc chắn hôn nhân, sinh tử, bệnh tật, tài chính.
- Không đưa dữ liệu sinh trắc thô lên máy chủ hoặc dùng dấu vân tay để gán trí thông minh, nghề nghiệp, nhân cách.
- Không mở thu phí, affiliate, white-label hoặc API thương mại trước khi nghiệm thu và Founder phê duyệt.

## 4. Kiến trúc kỹ thuật và dữ liệu

### A. Input & consent
Schema cần có: report_id; created_at; locale; timezone; date_input; calendar_type; time_input; time_confidence; birthplace_optional; name_optional; selected_methods[]; user_context_opt_in; privacy_choices; consent_version.
- Chỉ hỏi trường bắt buộc cho phương pháp được chọn.
- Không ép nhập giờ/nơi sinh nếu mô-đun không cần.
- Không mặc định âm lịch/dương lịch; yêu cầu xác nhận rõ.
- Dữ liệu gốc bất biến; chuẩn hóa ở trường riêng, kèm log quy tắc.

### B. Calculation engine
Mỗi engine module phải khai báo: engine_id; method_name; school/tradition; version; input_schema; output_schema; assumptions; formula_steps; source_provenance_internal; test_vectors; known_limits.
- Hàm tính thuần, deterministic, không phụ thuộc câu chữ AI.
- Không gọi AI để tính ngày, Can Chi, rút gọn số, lập quẻ hoặc an sao.
- Mỗi kết quả có trace để reviewer tính lại.
- Xử lý rõ năm nhuận, ngày nhuận, giờ địa phương, múi giờ, ranh giới ngày, tiết khí và các quy ước trường phái khi có liên quan.

### C. Interpretation layer
- Không gộp các trường phái bất đồng thành một kết luận duy nhất.
- AI chỉ diễn đạt từ kết quả đã tính và dữ kiện user-provided; không được tự tạo dữ liệu.
- Mỗi claim gắn nhãn nội bộ: sourced_fact / traditional_interpretation / project_hypothesis / user_reported / practical_reflection.
- Nội dung public chỉ trình bày lời giải thích dễ hiểu; provenance chi tiết giữ trong kho nội bộ.
- Bộ lọc an toàn chặn ngôn ngữ định mệnh, hù dọa, chẩn đoán, ép mua và khẳng định tuyệt đối.

### D. Report renderer
Bản thử đầu tiên 5–8 trang có giá trị hơn một bản 15–25 trang lặp ý. Chỉ mở rộng 10–15 hoặc 15–25 trang khi người dùng thực sự có đủ dữ liệu và mô-đun đã nghiệm thu.
Cấu trúc:
1. Bìa, mã báo cáo, ngày và phiên bản.
2. Mục đích, phạm vi và giới hạn.
3. Dữ liệu đầu vào và mức chắc chắn.
4. Phương pháp, quy tắc và trace tính toán.
5. Kết quả từng hệ riêng.
6. Bối cảnh người dùng tự khai (nếu có đồng thuận).
7. Các góc nhìn đồng thuận/khác biệt; không ép hòa giải.
8. Câu hỏi tự quán.
9. Kế hoạch hành động 7/30 ngày.
10. Giới hạn, hỗ trợ, quyền dữ liệu và lịch sử phiên bản.

### E. Storage / privacy
- Ưu tiên xử lý tại thiết bị cho bản đọc miễn phí.
- Nếu cần lưu hồ sơ: tối thiểu hóa dữ liệu, phân quyền, mã hóa khi lưu/truyền, thời hạn lưu, export/delete, audit log và quy trình xử lý sự cố.
- Không dùng hash dữ liệu cá nhân như thể đã ẩn danh.
- Dữ liệu test phải là dữ liệu tổng hợp/giả lập, không lấy hồ sơ thật của Founder hoặc khách hàng làm fixture.

## 5. Ma trận nội dung và công thức

Không dùng phép nhân số lượng để thay cho chất lượng. 12 × 64 × 9 × 15 × 10 = 1.036.800 tổ hợp về mặt số học, nhưng không chứng minh có hơn một triệu báo cáo khác biệt về ý nghĩa, không trùng lặp hoặc đúng. 450 content blocks chỉ là kho nguyên liệu, không tự bảo đảm coherence.

### Nhóm công thức cần đặc tả riêng

1. Phép tính chữ số ngày sinh: giữ chức năng mô tả hiện tại; kiểm tra định dạng, leap year, UTC/local-date.
2. Pythagorean numerology: engine riêng; bảng chữ cái, xử lý dấu tiếng Việt, tên khai sinh/tên thường dùng, master numbers và quy tắc rút gọn phải công khai; không nhập thành “Phật học”.
3. Lạc Thư / ma trận chữ số: xác định rõ lấy ngày/tháng/năm nào, số 0 có được bỏ không, số lặp được đếm thế nào, cách xử lý lịch âm; mọi cách đọc là quy ước của trường phái hoặc mô hình dự án.
4. Năm cá nhân: công thức và năm mục tiêu phải xác định; test năm chuyển tiếp; không mặc định dự báo.
5. Kinh Dịch: engine lập quẻ độc lập (phương pháp gieo phải do người dùng chọn); không tự lấy quẻ từ ngày sinh nếu không có phương pháp và căn cứ riêng.
6. Can Chi/Bát Tự/Tử Vi: chỉ gọi engine riêng sau khi lịch pháp/tiết khí và test vector đạt.
7. Bối cảnh hành vi: chỉ số áp lực/niềm vui/nguồn lực chỉ được tính từ câu trả lời tự khai; báo cáo phải hiển thị n/mẫu và không suy ra chẩn đoán.

Không chốt công thức chưa được đối chiếu nguồn/trường phái và Founder duyệt. Từng phương pháp cần một quyết định phiên bản riêng.

## 6. Content factory — 450 khối nội dung

Không viết 450 đoạn văn dài trước khi khóa taxonomy. Bắt đầu bằng 12 nhóm nội dung và một schema chuẩn cho từng block:
- block_id, title, domain, method_id, topic, target_segment, prerequisites, input_requirements, claim_type, body, practical_questions, action_steps, exclusions, internal_sources, rights_status, reviewer_status, version, last_reviewed.
Mỗi block phải có một nhiệm vụ duy nhất, không lặp, có điều kiện áp dụng và điều kiện không áp dụng.

Phân bổ mục tiêu ban đầu (đề xuất để thẩm định, không phải quota đã duyệt):
- 40 khối: nền tảng, phạm vi, thuật ngữ, giới hạn và dữ liệu.
- 60 khối: biểu tượng số và cấu trúc Phật học có căn cứ văn bản.
- 60 khối: phép tính và giải thích từng bước.
- 70 khối: câu hỏi tự phản tư theo tình huống đời sống.
- 70 khối: bài tập hành động 7/30 ngày.
- 50 khối: các trường phái và đối chiếu riêng.
- 40 khối: ví dụ giả lập và phản ví dụ.
- 30 khối: an toàn, quyền riêng tư, FAQ, hướng dẫn sử dụng.
Tổng mục tiêu: 420; giữ 30 slot dự phòng chỉ mở khi taxonomy được kiểm chứng. Mỗi khối cần biên tập và reviewer; AI-generated chưa được duyệt không được tính là hoàn thành.

## 7. Phân công vai trò

| Vai trò | Trách nhiệm | Bàn giao |
|---|---|---|
| Project Director / ChatGPT | Chốt phạm vi, điều phối critical path, nghiên cứu, soạn đặc tả, tạo nội dung và rà soát | Master plan, specs, decision log, QA report |
| Research editor | Đối chiếu văn bản Phật học, trường phái, thuật ngữ, nguồn và dị bản | Research dossier + provenance nội bộ |
| Algorithm engineer | Cài đặt hàm tính thuần, trace và versioning | Engine + unit tests + fixtures |
| Content architect | Taxonomy, schema và thư viện block | Content map + blocks |
| Editorial reviewer độc lập | Kiểm tra tính chính xác, dễ hiểu, nhất quán và nguy cơ gây hại | Review checklist + findings |
| Privacy/security reviewer | Data minimization, consent, retention, deletion, access | Privacy checklist + threat review |
| Founder | Quyết định cuối về phương pháp, nội dung public, giá, quyền và phát hành | Approval / reject / revise |

Trạng thái phân công nhân sự/AI bên ngoài: CHƯA XÁC NHẬN. Không ghi Gemini, DeepSeek, Codex hoặc người khác đã nhận việc khi chưa có phiên và đầu ra thật. Reviewer độc lập không được tự đồng nhất với người viết.

## 8. Kế hoạch tăng tốc 7 ngày — tạo đầu ra, không chỉ báo cáo

Ngày 1 — Audit & lock method
- Kiểm kê 60 mô-đun, code, bài nghiên cứu, engine registry, test hiện có.
- Khóa glossary và phân lớp claim.
- Đầu ra: method charter v0.1, gap register, decision log.

Ngày 2 — Data & calculation specification
- Đặc tả input, calendar, digits, matrix, personal-year và phương pháp chọn quẻ như các module độc lập.
- Đầu ra: JSON schemas, calculation specs, test-vector table; các công thức chưa có nguồn để trạng thái BLOCKED.

Ngày 3 — Engine MVP & tests
- Viết pure functions cho các phép tính đã được chốt.
- Viết tests ngày hợp lệ, năm nhuận, dữ liệu thiếu, ranh giới, master numbers và regression.
- Đầu ra: engine branch, unit tests, test report.

Ngày 4 — Editorial content blocks
- Hoàn thiện 30 block đầu tiên theo schema; ưu tiên giải thích phương pháp, giới hạn, tự quán và bài tập thực tế.
- Đầu ra: 30 blocks có trạng thái biên tập, không tính bản nháp chưa review.

Ngày 5 — Report template & sample
- Tạo một báo cáo test-only 5–8 trang từ dữ liệu giả lập.
- Đầu ra: HTML/PDF template, fixture, trace phép tính, safety check.

Ngày 6 — Integration & security QA
- Tích hợp thử vào luồng hiện tại trên branch riêng; giữ nguyên UI; kiểm tra responsive, accessibility, XSS, consent, export/delete.
- Đầu ra: test logs, defect list, không deploy.

Ngày 7 — Gate review
- Reviewer độc lập rà soát nội dung, phép tính, quyền và rủi ro.
- Đầu ra: release-candidate dossier, backlog và các quyết định Founder cần duyệt.
- Nếu chưa đạt, giữ trạng thái draft; không ép mở bán theo lịch.

## 9. Các giai đoạn sau Phật Số Học

Không triển khai song song trước khi PSH v1 đạt cổng nội dung và phép tính.

1. Phong thủy: khảo sát môi trường, Loan Đầu, Bát Trạch, Tam Hợp, Huyền Không; mỗi trường phái riêng, yêu cầu mặt bằng/hướng/địa điểm và test.
2. Tử Vi: lịch pháp, an Mệnh/Thân, 12 cung, 14 chính tinh, phụ tinh, Tứ Hóa, đại hạn; test vector và so sánh trường phái.
3. Địa lý: phân biệt địa lý lịch sử/địa hình thực tế với địa lý phong thủy; không gộp vào một engine.
4. Sinh trắc vân tay: chỉ kiến thức dermatoglyphics và giới hạn khoa học; không suy luận trí thông minh, nghề nghiệp, nhân cách hay bệnh lý từ dấu vân tay.
5. Tâm lý: chỉ các thang đo có license/validation phù hợp và quy trình đồng thuận; không dùng nội dung tự tạo để chẩn đoán.
6. Thần số học: Pythagoras/Chaldean là module độc lập, có quy tắc xử lý tên và test riêng.
7. Tổng luận Minh Triết: lớp trình bày/đối thoại liên ngành sau cùng; tổng hợp được sự đồng thuận, khác biệt, độ chắc chắn và dữ liệu người dùng tự khai; không tạo “điểm tổng số phận”.

## 10. Cổng thương mại hóa và B2B

Trước bán lẻ: một mẫu hoàn chỉnh, phép tính tái lập, reviewer độc lập, chính sách dữ liệu, thời hạn giao, số vòng sửa, hỗ trợ và giá thành dựa trên giờ công thật.
Trước SaaS/white-label: tenant isolation, role-based access, brand configuration, usage quotas, audit logs, billing test mode, export, deletion, backup/restore, incident response, load test, SLA và hợp đồng quyền sở hữu/licensing.
Không dùng mức 12–15 triệu, 20–35 triệu hoặc 80–150 triệu làm bảng giá chính thức khi chưa có phỏng vấn đối tác, chi phí phục vụ, willingness-to-pay và kiểm thử vận hành. “Không giới hạn” phải có định nghĩa fair-use và chi phí hạ tầng.
MVP thương mại ban đầu nên là dịch vụ thủ công có kiểm soát; tự động hóa sau khi đã xác minh nhu cầu và quy trình giao hàng. Không bật thanh toán trong sprint này.

## 11. Definition of Done

Một module chỉ được DONE khi:
- phương pháp và phạm vi được ghi rõ;
- nguồn/provenance và quyền sử dụng đã kiểm tra nội bộ;
- schema hợp lệ và dữ liệu có version;
- phép tính có golden vectors và test biên (nếu có phép tính);
- nội dung đã biên tập và reviewer độc lập chấp nhận;
- public/private classification đúng;
- không có claim vượt bằng chứng;
- UX mobile/desktop đã test;
- Founder duyệt nếu chuẩn bị public hoặc thương mại hóa.

## 12. Rủi ro P0/P1

- P0: suy diễn tính cách/sức khỏe/tài chính từ ngày sinh hoặc vân tay; rò dữ liệu cá nhân; public nhầm source/raw research; sai lịch pháp dẫn đến báo cáo sai.
- P1: trộn trường phái; nội dung trùng/lặp vô nghĩa; AI bịa nguồn; thiếu reviewer; tuyên bố một triệu bản độc bản; pricing/ROI không có dữ liệu.
- P1: dùng câu chữ “đánh trúng nỗi đau” hoặc tạo cảm giác bị đọc vị để chốt sale. Thay bằng hỏi nhu cầu tự nguyện, minh bạch và không thao túng.

## 13. Báo cáo tiến độ bắt buộc

Mỗi phiên ghi: việc đã làm; file/commit; test command và kết quả; nội dung đã review; phần chưa làm; blocker; quyết định cần Founder. Không báo PASS nếu chỉ đọc mã; không ghi DONE nếu mới có đề cương.
