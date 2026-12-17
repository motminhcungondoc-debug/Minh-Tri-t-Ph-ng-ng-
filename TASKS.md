# TASKS.md — Minh Triết Phương Đông
Cập nhật: 17/12/2026 · Múi giờ: Asia/Ho_Chi_Minh
Nhánh công việc hiện tại: `feature/author-metadata-master-intros-and-all-in-one-tool-2026-12-17`
Nguồn điều phối duy nhất: tệp này. Mỗi ca lấy 1–2 mục [ ] theo thứ tự; không bỏ qua blocker, không đánh dấu [x] khi chưa có artifact và bằng chứng.

## Quy tắc thực thi mỗi ca
- Đọc lại `TASKS.md` và `AGENTS.md` trước khi làm; xác định đúng branch và HEAD SHA.
- Chỉ xử lý 1–2 mục chưa hoàn thành; kiểm tra phụ thuộc và tránh trùng công việc đang chạy.
- Thực hiện kiểm tra tĩnh phù hợp (syntax/lint/validator/test); ghi chính xác lệnh và kết quả. Nếu không chạy được, ghi NOT VERIFIED và không đánh dấu [x].
- Commit thay đổi lên đúng branch hiện tại; cập nhật mục công việc với commit SHA, artifact và test evidence.
- Không merge PR, không deploy production, không đổi quyền/secrets, không bật thanh toán, không phát sinh chi phí, không xóa/ghi đè dữ liệu gốc.
- Nội dung nguồn, bản scan, quyền, metadata và log nghiên cứu giữ trong vùng nội bộ; public chỉ dùng nội dung đã biên tập, có quyền và được allowlist.
- Khi blocker nghiêm trọng, ghi BLOCKED kèm log và cách tái hiện; tiếp tục việc độc lập an toàn nếu có thể.

## Giai đoạn 1 — Khóa cứng Modern Web App UI
- [x] G1-01 — Bổ sung regression assertions cho sticky header, Bento Grid, mobile fixed bottom navigation/safe-area, 4 modal và các thao tác cốt lõi vào `scripts/validate-public-site.mjs`; khóa quy tắc trong AGENTS.md mục 11. **Artifact:** `AGENTS.md` (commit chứa mục 11: `2d8d28472f4dc2e4fd4c59bd23746e2f22aa24c1`), `scripts/validate-public-site.mjs` (commit `65e2e234682c186b0fc5f77f2fd9778bdd8a14da`). **Kiểm tra:** source review + static assertions được thêm; CI/browser QA chưa chạy trên HEAD mới nên vẫn NOT VERIFIED.
- [ ] G1-02 — Chạy build + validator trên đúng HEAD; xác nhận syntax/lint, exact public allowlist, privacy scan và UI assertions mới. **BLOCKED — runner allocation:** SHA `3b20e57559785a640c4c42612522c66788140307`; Build Public #1178 và Mobile Browser QA #582 FAILED cả lần đầu lẫn rerun, job steps=[] và không có logs. Đây là lỗi cấp runner trước khi chạy lệnh, chưa có bằng chứng lỗi từ source. Không đánh dấu hoàn thành. Static source checks riêng trên file branch hiện đạt 20/20 điều kiện UI; không thay thế build/validator/browser QA.
- [ ] G1-03 — Browser QA desktop/tablet/mobile (360/390/412/768/1024 px): sticky header, bottom bar, vuốt ngang, safe-area, Bento, tất cả route/CTA, không che nội dung; đối chiếu chức năng trước/sau.
- [ ] G1-04 — Kiểm thử modal: mở từ từng tab/deep-link, đóng bằng nút và Escape, focus/keyboard, cuộn nội bộ, submit; xác nhận báo cáo/in-PDF/copy/reset/license không mất chức năng.

## Giai đoạn 2 — Hiệu khám 64 quẻ / 384 hào Kinh Dịch
Chuẩn cho mỗi quẻ: văn bản Hán được đối chiếu; âm Hán-Việt đầy đủ cho tên quẻ, Quái từ, Thoán truyện, Đại Tượng, sáu Hào từ và Tiểu Tượng khi có văn bản; dịch nghĩa; chú giải thuật ngữ/dị bản; tách rõ truyền thống và phản tư hiện đại do dự án biên soạn. Mỗi hào có bản Hán, âm Hán-Việt, dịch nghĩa và lớp phản tư; không gán diễn giải hiện đại thành nguyên văn cổ. Ghi provenance/quyền trong kho nội bộ; không công khai source register hoặc URL nguồn. Mỗi batch đúng 8 quẻ, có kiểm đếm và QA độc lập.
- [ ] G2-01 — Quẻ 01–08: Thuần Càn, Thuần Khôn, Thủy Lôi Truân, Sơn Thủy Mông, Thủy Thiên Nhu, Thiên Thủy Tụng, Địa Thủy Sư, Thủy Địa Tỷ.
- [ ] G2-02 — Quẻ 09–16: Phong Thiên Tiểu Súc, Thiên Trạch Lý, Địa Thiên Thái, Thiên Địa Bĩ, Thiên Hỏa Đồng Nhân, Hỏa Thiên Đại Hữu, Địa Sơn Khiêm, Lôi Địa Dự.
- [ ] G2-03 — Quẻ 17–24: Trạch Lôi Tùy, Sơn Phong Cổ, Địa Trạch Lâm, Phong Địa Quan, Hỏa Lôi Phệ Hạp, Sơn Hỏa Bí, Sơn Địa Bác, Địa Lôi Phục.
- [ ] G2-04 — Quẻ 25–32: Thiên Lôi Vô Vọng, Sơn Thiên Đại Súc, Sơn Lôi Di, Trạch Phong Đại Quá, Thuần Khảm, Thuần Ly, Trạch Sơn Hàm, Lôi Phong Hằng.
- [ ] G2-05 — Quẻ 33–40: Thiên Sơn Độn, Lôi Thiên Đại Tráng, Hỏa Địa Tấn, Địa Hỏa Minh Di, Phong Hỏa Gia Nhân, Hỏa Trạch Khuê, Thủy Sơn Kiển, Lôi Thủy Giải.
- [ ] G2-06 — Quẻ 41–48: Sơn Trạch Tổn, Phong Lôi Ích, Trạch Thiên Quải, Thiên Phong Cấu, Trạch Địa Tụy, Địa Phong Thăng, Trạch Thủy Khốn, Thủy Phong Tỉnh.
- [ ] G2-07 — Quẻ 49–56: Trạch Hỏa Cách, Hỏa Phong Đỉnh, Thuần Chấn, Thuần Cấn, Phong Sơn Tiệm, Lôi Trạch Quy Muội, Lôi Hỏa Phong, Hỏa Sơn Lữ.
- [ ] G2-08 — Quẻ 57–64: Thuần Tốn, Thuần Đoài, Phong Thủy Hoán, Thủy Trạch Tiết, Phong Trạch Trung Phu, Lôi Sơn Tiểu Quá, Thủy Hỏa Ký Tế, Hỏa Thủy Vị Tế.
- [ ] G2-09 — Hợp nhất 8 batch; kiểm đếm đủ 64 quẻ/384 hào, không trùng ID, đúng thứ tự hào từ dưới lên; rà âm Hán-Việt và nhất quán thuật ngữ.
- [ ] G2-10 — Kiểm định học thuật độc lập: đối chiếu văn bản, dị bản, quyền sử dụng, phân biệt lời kinh/văn truyện/chú giải/diễn giải; chặn nội dung không đủ căn cứ.

## Giai đoạn 3 — Bộ luận giải mẫu hoàn chỉnh cho 7 bộ môn
Mỗi bộ mẫu phải có đầu vào giả lập được ghi rõ, phương pháp/phiên bản, bước tính có thể tái lập, luận giải hoàn chỉnh, giới hạn, kế hoạch thực hành an toàn, quyền nội dung và QA; không biến truyền thống thành khoa học thực nghiệm.
- [ ] G3-01 — Phật Số Học: luận giải mẫu cá nhân hóa, tách pháp số/biểu tượng/trục tự quán; không suy nghiệp, căn cơ hay số phận như sự thật.
- [ ] G3-02 — Tử Vi: mẫu đủ dữ liệu đầu vào, lịch pháp, an sao, cung/sao/tứ hóa theo trường phái đã nêu, trace phép tính và giới hạn.
- [ ] G3-03 — Bát Tự: mẫu đủ năm-tháng-ngày-giờ, múi giờ, tiết khí, lịch pháp, giao tiết và quy tắc trường phái; test vector tái lập.
- [ ] G3-04 — Kinh Dịch: mẫu gieo/lập quẻ, quẻ chủ/quẻ biến/hào động, văn bản đã hiệu khám, diễn giải truyền thống và phản tư hiện đại tách lớp.
- [ ] G3-05 — Phong Thủy: mẫu khảo sát giả lập có hướng/đo đạc/mặt bằng, nêu trường phái, điều kiện môi trường và giới hạn; không khẳng định nhân quả thiếu bằng chứng.
- [ ] G3-06 — Thần Số Học: mẫu Pythagoras và Chaldean tách riêng, công thức quy đổi/giảm số, kiểm tra đầu vào và giới hạn diễn giải.
- [ ] G3-07 — Sinh Trắc Vân Tay: mẫu giáo dục về nhận dạng/xác thực và quyền riêng tư; không suy IQ, tính cách, học lực, nghề nghiệp, bệnh lý hoặc số phận từ vân tay.
- [ ] G3-08 — QA liên bộ môn: kiểm tra định dạng, nguồn nội bộ, bản quyền, dữ liệu giả lập, disclaimers và tách bạch các hệ.

## Giai đoạn 4 — Liên kết, hiệu năng và bảo mật
- [ ] G4-01 — Kiểm kê route/link nội bộ, deep-link, CTA, sitemap, manifest và service-worker; phát hiện 404, vòng lặp, link mồ côi; không thêm outbound links chưa duyệt.
- [ ] G4-02 — Đo hiệu năng desktop/mobile: kích thước HTML/CSS/JS/ảnh, số request, cache, tải lần đầu/lần sau; tối ưu có đo trước/sau, không đổi UI/tính năng.
- [ ] G4-03 — Rà soát bảo mật: XSS/DOM injection, CSP/headers, dependency, secrets, dữ liệu cá nhân/sinh trắc, quyền truy cập, build artifact và public allowlist; chỉ báo cáo, không tự đổi secrets/quyền/dịch vụ.
- [ ] G4-04 — Kiểm thử hồi quy toàn bộ chức năng và 7 chuyên khảo trên desktop/mobile; kiểm tra accessibility, privacy, performance, nội dung và quyền.
- [ ] G4-05 — Lập hồ sơ nghiệm thu cuối: DONE/PARTIAL/BLOCKED/NOT VERIFIED, commit/PR, CI theo đúng SHA, browser QA, artifact và giới hạn còn lại. Không merge/deploy nếu chưa có phê duyệt riêng.

## Nhật ký ca
- 17/12/2026 — Ca 1: AGENTS.md khóa UI (commit `2d8d28472f4dc2e4fd4c59bd23746e2f22aa24c1`); validator regression assertions (commit `65e2e234682c186b0fc5f77f2fd9778bdd8a14da`); TASKS.md tạo (commit `c8f2365710f26ad1086dea713ad3b99e6d970cb1`), nhật ký (commit `3b20e57559785a640c4c42612522c66788140307`). Static source checks trên source hiện tại đạt 20/20. Build Public #1178 và Mobile Browser QA #582 thất bại cả sau rerun trước khi có bất kỳ step nào; G1-02 BLOCKED/NOT VERIFIED do runner allocation, không kết luận lỗi source.

- 17/12/2026 — Ca 1 (bổ sung): tạo bản thảo phản tư hiện đại cho Quẻ 01–08 tại `docs/zhouyi/batch-01-08-reflection-vi.md` (8 tên quẻ, tượng quẻ, 48 câu hỏi phản tư). **A01 vẫn [ ]** vì artifact chưa đáp ứng chuẩn hiệu khám đầy đủ Hán văn/âm Hán-Việt cho Quái từ, Thoán truyện, Đại Tượng, 384 Hào từ và Tiểu Tượng; cần đối chiếu ấn bản và quyền trước khi nghiệm thu.

- GitHub commits của Ca 1: `861b621bad09adb0aeca3c212b3af177f1d4eecd` (TASKS ledger) và `a7eff8393ae28788de5a48f77f6e35338845ebeb` (bản thảo Quẻ 01–08; hiện là HEAD PR #74).
- Build/validator local: NOT RUN — môi trường thực thi hiện tại không có checkout repo/private credentials để chạy npm/node scripts; GitHub Actions logs cho hai job cũ trả BlobNotFound. Không đánh dấu build sạch.
