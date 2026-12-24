# TASKS.md — Minh Triết Phương Đông
Cập nhật: 19/12/2026 · Múi giờ: Asia/Ho_Chi_Minh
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


## Giai đoạn 5 — Chuyển tính năng thương mại từ PR #76 vào PR #74
- [x] G5-01 — Chuyển ma trận Phật Số Học: 9 số lõi, 9 năm cá nhân, 5 lăng kính và 81 cặp tương tác; nhúng dữ liệu vào All-in-One và lưu bản dữ liệu riêng trong `data/matrix/phat-so-hoc.json`. **Artifact:** `tools/minh-triet-all-in-one-offline.html`, `data/matrix/phat-so-hoc.json`. **Kiểm đếm:** 9 × 9 × 5 = 405 góc đối chiếu; 81 cặp nền.
- [x] G5-02 — Bảng giá B2B Tier 1 3.000.000đ trọn đời; Tier 2 12–15 triệu đồng/năm; Tier 3 White-label 20.000.000đ trọn đời; có trường nhập tên thương hiệu và số liên hệ riêng in trên đầu phiếu. **Artifact:** homepage và All-in-One MTPD3.
- [x] G5-03 — Đưa ba thị trường ứng dụng lên homepage: Quản trị & Nhân sự; Nghi lễ & Gia phả số; Cố vấn Văn hóa & Tâm thức Song ngữ.
- [x] G5-04 — Thêm công cụ cấp License MTPD3 nội bộ, kiểm tra cặp khóa trước khi ký. **Artifact:** `tools/key-generator-private.html`; không có Private Key thực trong tệp/repository.

## Giai đoạn 6 — Khung Luận Giải Đồng Hành & Giải Tỏa Stress 5 Trục
- [x] G6-01 — Áp dụng khung 5 trục cho đủ 7 chuyên khảo; mỗi bộ môn có giới hạn diễn giải riêng, không biến huyền học thành chẩn đoán.
- [x] G6-02 — Bổ sung trường `stressCompanion` cho 64 quẻ Kinh Dịch; kiểm đếm 64 ID, 64 pattern duy nhất và 384 lineAtoms (6 hào/quẻ). **Artifact:** `data/matrix/kinh-dich-64.json`.
- [x] G6-03 — Thêm khung 5 trục vào hàm xuất báo cáo All-in-One; áp dụng cho báo cáo Thần Số Học, Phật Số Học và Kinh Dịch.

## Giai đoạn 7 — Hiếu Đạo & Nghi Lễ Tang Chế Văn Minh (Chuẩn Hải Phòng)
- [x] G7-01 — Tạo chuyên trang, thẻ Bento, desktop/mobile navigation, build route, sitemap và PWA cache.
- [x] G7-02 — Thêm tab/modal All-in-One với checklist 24 giờ đầu, lưu trạng thái cục bộ và Trợ lý An Tâm Tang Quyến.
- [x] G7-03 — Thêm mẫu Xưởng Soạn Sớ PDF: tuần thất 49 ngày, bách nhật 100 ngày và giỗ đầu; có trường người đã khuất, quan hệ và ngày mất.
- [x] G7-04 — Đối chiếu pháp lý: QĐ 37/2023/QĐ-UBND đã bãi bỏ khoản 1 Điều 6 và khoản 3 Điều 8 QĐ 2822/2015/QĐ-UBND; không dùng mốc 24 giờ cũ làm quy tắc chung. Mốc quàn hiện hành dẫn TT 21/2021/TT-BYT; 10 vòng hoa, giờ nhạc 06:00–22:00 và không rắc vàng mã/tiền được ghi theo các khoản không nằm trong danh mục bãi bỏ. **Artifact nội bộ:** `research-private/2026-12-17-funeral-support-sources.md`.
- [x] G7-05 — Danh bạ tham khảo ghi chú rõ cần gọi xác nhận; địa chỉ Viện Y học Hải quân và thông tin Công ty Cổ phần Phục vụ Mai táng Hải Phòng được đối chiếu nguồn công khai; tên Công ty TNHH MTV được ghi như tên gọi trong một số danh bạ cũ, không khẳng định là pháp nhân hiện hành.

## Giai đoạn 8 — Build, kiểm định và phát hành
- [x] G8-01 — Cập nhật public builder, exact allowlist, sitemap, service-worker cache và validator cho route tang lễ, 5 modal, ma trận, 5 trục và mẫu tuần tiết.
- [ ] G8-02 — Chạy build + validator trên đúng HEAD; chưa có runner/local checkout được xác nhận. **NOT VERIFIED** — không đánh dấu DONE.
- [ ] G8-03 — Browser QA desktop/mobile: modal, tab, checklist, PDF, branding, menu vuốt ngang, route và responsive. **NOT VERIFIED**.
- [ ] G8-04 — Chờ GitHub Actions có runner và các required checks xanh; không merge/deploy khi chưa có bằng chứng.

## Giai đoạn 9 — Private Key và cặp khóa ECDSA
- [x] G9-01 — Xác nhận Public Key nhúng trong All-in-One khớp Public Key mặc định trong công cụ cấp mã MTPD3; thêm tương thích MTPD2 để không làm hỏng giấy phép cũ.
- [x] G9-02 — Tạo cặp ECDSA P-256 mới theo phê duyệt Founder 17/12/2026; xuất Private Key PKCS#8 PEM trực tiếp trong báo cáo riêng tư của cuộc trò chuyện, không lưu PEM lên GitHub, Notion hoặc TASKS.md. **Bảo mật:** chủ sở hữu cần sao lưu PEM ngoại tuyến; không đưa PEM vào repo.
- [x] G9-03 — Đã xoay Public Key mới trong All-in-One và cả hai vị trí cấu hình của công cụ cấp License; tạo mã thử MTPD3 nội bộ, xác minh chữ ký bằng Python cryptography và WebCrypto (Node) đều TRUE. Không phát hành mã cho khách. Khóa cũ bị thay thế; chưa có license khách hàng theo xác nhận Founder.

## Giai đoạn 10 — Thu gọn Pull Request
- [x] G10-01 — Đóng PR #73, #75, #76 sau khi chuyển các tính năng Founder yêu cầu sang PR #74. Cả ba PR đã ở trạng thái CLOSED, không merge vào nhánh release.

## Nhật ký ca — 17/12/2026 (bổ sung PR #74)
- Chuyển ma trận, B2B MTPD3, White-label, ba thị trường, 5 trục, 64 quẻ, phân khu tang lễ, checklist và mẫu tuần tiết lên nhánh PR #74; các commit liên quan gần nhất: `3be84d1`, `a7f1e07`, `e06efde`, `ed91175`, `6c2a122`, `1288166`, `c128e8f`, `9518c54`, `d643ecc`, `0f8dc25`, `3e84313`, `8ef463b`, `76da125`, `cb4681d`, `f14850c`, `abe54b1`, `1042ee6`, `7395122`, `dccde14`, `e85ddd7`, `2a84504`, `bf4a337`, `830e015`, `582a3c6`, `b5beba0`.
- Kiểm đếm dữ liệu qua nội dung GitHub: 9 số lõi, 9 năm cá nhân, 5 lăng kính, 81 tương tác; 64 quẻ, 64 pattern duy nhất và 64 mục stressCompanion; All-in-One có 5 dialog / 5 nút đóng.
- Public build thật, validator thực thi và browser QA vẫn NOT VERIFIED cho đến khi runner thực thi thành công.

- 17/12/2026 — Thu gọn luồng PR: #73, #75, #76 đã đóng theo chỉ thị Founder; cả ba đều chưa merge. PR #74 là luồng duy nhất tiếp tục xử lý. Build và Mobile Browser QA rerun vẫn có job rỗng (0 steps), nên G8-02/G8-03/G8-04 vẫn [ ] / NOT VERIFIED.

- 17/12/2026 — Ca tích hợp cuối: HEAD `9dbe45fc60e34b4c91098fa034bfeb6b5d09d119`. Kiểm tra cú pháp inline JS/JSON và module scripts: không có lỗi; 7/7 chuyên khảo có khung 5 trục; All-in-One 5 dialog/5 close, 81 cặp Phật Số Học, 64 quẻ có dữ liệu stressCompanion; builder/validator có route tang lễ. CI chưa có status/run trên HEAD này; hai run cũ ở HEAD trước vẫn 0 steps. G8-02/03/04 giữ NOT VERIFIED.
- 17/12/2026 — Validator được bổ sung kiểm đếm đủ 384 lineAtoms cho 64 quẻ; commit `64fc52b`. Build/validator thật và browser QA vẫn NOT VERIFIED.
- 17/12/2026 — Bổ sung đối chiếu tên gọi Công ty TNHH MTV (danh bạ cũ) và tên Công ty Cổ phần hiện công bố; validator kiểm tra cả hai tên. Commit: `f44ab82`.

- 17/12/2026 — Hoàn tất xoay cặp khóa ECDSA P-256 theo phê duyệt Founder. Public Key mới đã cập nhật vào `tools/minh-triet-all-in-one-offline.html` và `tools/key-generator-private.html`; chữ ký MTPD3 test đã qua xác minh Python và WebCrypto. Private PEM chỉ hiển thị trong báo cáo cuộc trò chuyện, tuyệt đối không commit.


## Livestream 50-50 — Founder directive 17/12/2026
- [x] G11-01 — Thêm nút Phòng Live 50-50 trên sticky nav homepage và thanh module All-in-One; tạo sân khấu trình chiếu với khung dọc 9:16/ngang 16:9, vùng dự phòng bình luận điều chỉnh được, ba thẻ chiêm nghiệm và Auto-Slide 60 giây có đếm ngược/tạm dừng.
- [x] G11-02 — Thêm Trợ Lý Dẫn Sóng trong All-in-One: nhập tên/ngày sinh tùy chọn hoặc chọn quẻ; hiển thị 5 trục từ dữ liệu quẻ hiện có, kèm câu mở lời và câu hỏi gợi mở riêng cho người dẫn. Dữ liệu chỉ xử lý trong trang, không lưu/gửi máy chủ; ngày sinh chỉ là nhãn, không suy luận tính cách/vận mệnh.
- [x] G11-03 — Thêm liên kết Phiếu tiếp nhận, Xưởng Soạn Sớ PDF và Zalo trong phòng Live; không tự gửi tin nhắn hoặc tự cấp PDF.
- **Artifact:** `public-site/approved-home.html`, `tools/minh-triet-all-in-one-offline.html`.
- **Kiểm tra source:** read-back xác nhận đầy đủ ID/nút, ba thẻ, timer 60 giây, 2 tỷ lệ khung hình, vùng bình luận, liên kết intake/Xưởng/Zalo và 5 trục dữ liệu. Browser QA/build trên GitHub Actions: NOT VERIFIED; hai workflow gần nhất kết thúc FAILURE, chưa có bằng chứng QA tương tác thật.


## 2026-12-17 — Founder final corrections before PR #74 merge
- Contact/Zalo canonical number: `0988559920` (display format `0988 559 920`). Replaced the erroneous extra-digit contact value in homepage, All-in-One/Livestream links, Xưởng Soạn Sớ, seven public research pages, and payment example config.
- Rotated license signing key to ECDSA P-256 / SHA-256. New SPKI Public Key is pinned in All-in-One, offline license issuer, and private key-pair verification utility. Private Key PEM was delivered only in the founder's chat response; it is not committed to the repository.
- Offline license issuer now verifies that the loaded Private Key matches the pinned Public Key before enabling issuance.
- Key rotation consequence: licenses signed by the previous key will no longer verify in the updated app; issue future licenses only with the new Private Key. Keep the PEM offline and backed up securely.
- Verification required after this commit: reread all changed files, scan for the obsolete phone/public key, validate ECDSA keypair and issuer/app key parity, then rerun Build and Mobile Browser QA. No merge/deploy performed.


## Nhật ký TASK QUEUE RUNNER — 17/12/2026 15:39 ICT
- Phạm vi chọn theo thứ tự: **G1-02** (build + validator đúng HEAD) và **G1-03** (desktop/tablet/mobile browser QA). Không có commit/nhật ký ca nào khác thể hiện hai mục này đã được xử lý sau phần ghi nhận hiện có; không tạo ticket trùng.
- HEAD trước khi ghi nhật ký: `9d62f7d49bd4cda733605fd1562577f95f919b67` (head PR #74). PR #74 đã được GitHub xác nhận CLOSED/MERGED lúc `2026-12-17T03:53:35Z`, merge commit `3f53645bbf1e25dda00fac7880f77bcbfe649b37`. Việc merge đã xảy ra trước ca này; runner không thực hiện merge.
- **G1-02 — BLOCKED / NOT VERIFIED:** GitHub Actions trên đúng HEAD trả về ba run PR: Validate preview PWA `49964566417`, Build public Minh Triet site `49964566453`, Mobile browser QA `49964566651`; cả ba completed/failure. Đã đọc jobs: lần lượt job `154007705845`, `154007706561`, `154007707375`; tất cả `steps=null`, `logs_url=null` — không có bước lệnh nào chạy, nên không thể quy lỗi cho source. Combined status trên HEAD không có status contexts. Phương án vòng đã thử: kiểm tra runner jobs trực tiếp và tìm checkout local để chạy build/validator; runtime không có checkout repository/private credentials, do đó local run không khả thi. Không đánh dấu [x].
- **G1-03 — NOT VERIFIED / CHƯA THỂ BẮT ĐẦU:** phụ thuộc source build/validator và browser runner. Không có browser session/checkout tương ứng để kiểm thử desktop/tablet/mobile; không suy diễn từ static source assertions. Giữ [ ].
- Render được kiểm tra trực tiếp: service `minh-triet-phuong-dong-public` đang cấu hình build `node scripts/build-public-site.mjs && node scripts/validate-public-site.mjs`, publish path `dist-public`. Deploy merge commit #74 `3f53645bbf1e25dda00fac7880f77bcbfe649b37` (`dep-dchlpggae00c73a7damg`) **build_failed**, sự kiện Render báo `Exited with status 1`. Deploy trước đó `dep-dchlj89ksfps739k68vg` trên commit `c5df1cb55286a06a952f59a1a7288f0bcfe898c3` vẫn là deploy `live`. Chưa lấy được build log chi tiết; URL không được tự tuyên bố đã browser-verified. Không trigger deploy lại, không sửa service.
- **Mục tiếp theo:** tiếp tục G1-02, lấy build log chi tiết hoặc khôi phục runner/checkout an toàn; chỉ khi build + validator đạt trên đúng SHA mới chạy G1-03 browser QA. Owner: CHƯA PHÂN CÔNG. Không có agent nào được xác nhận nhận việc.
- **Artifact của ca:** cập nhật nhật ký này trong `TASKS.md`; không đánh dấu hoàn tất G1-02/G1-03, không sửa source/public allowlist, không merge/deploy, không thay quyền/secrets.


## Nhật ký TASK QUEUE RUNNER — 17/12/2026 19:24 ICT
- **HEAD trước ca:** `9f6241955cf66f3282df22fa698d7399c398849f`; branch xác nhận đúng tên được Founder chỉ định. PR #74 đã được GitHub xác nhận CLOSED/MERGED từ `2026-12-17T03:53:35Z`, merge commit `3f53645bbf1e25dda00fac7880f77bcbfe649b37`; runner không thực hiện merge. Branch feature vẫn tồn tại và nhận commit độc lập sau merge.
- **Ưu tiên G1-02 — PARTIAL, NOT VERIFIED:** đã truy xuất được log Render cho deploy PR #74 `dep-dchlpggae00c73a7damg`, build `bld-dchlpggae00c73a7dan0`. Bằng chứng: Node.js 24.24.0; lệnh build chạy đến `scripts/build-public-site.mjs:19` rồi lỗi `ENOENT: no such file or directory, open '/opt/render/project/src/dist-public/xuong-so/index.html'`. Nguyên nhân cụ thể: builder gọi `writeFile(dist-public/xuong-so/index.html, ...)` nhưng chưa tạo thư mục `dist-public/xuong-so`.
- **Đã sửa tối thiểu:** thêm `await mkdir(resolve(out, 'xuong-so'), { recursive: true });` ngay trước lệnh `writeFile` trong `scripts/build-public-site.mjs`. Đây là cùng sửa chữa một dòng đã có trên release branch qua PR #77, nhưng branch công việc này trước đó chưa có; không thay đổi allowlist, nội dung hay cấu hình deploy.
- **Artifact + commit:** `scripts/build-public-site.mjs`; commit `dff85d9be71ae6bb28387997eaece4c02e054d1f`. GitHub read-back xác nhận chính xác dòng `mkdir` nằm ngay trước `writeFile`; HEAD branch sau commit trùng SHA này.
- **Test/evidence:** Render log trước sửa tái hiện lỗi ENOENT; source read-back sau sửa PASS cho điều kiện tạo thư mục trước ghi file. GitHub Actions push-run trên SHA mới: không có run; combined status: không có status context. Không có checkout local; thử `git ls-remote` thất bại do runtime không phân giải được `github.com`. Vì vậy build, validator trên `dist-public` và browser QA sau sửa đều **NOT VERIFIED**. Không đánh dấu [x].
- **Phạm vi không làm:** không merge PR, không deploy, không thay đổi service Render, quyền, secrets hoặc dữ liệu gốc. Render production hiện vẫn trỏ nhánh `release/public-review-2026-12-11-v2`; không có deploy mới do ca này.
- **G1-03 — NOT VERIFIED:** chưa chạy browser desktop/tablet/mobile; chờ build + validator thành công trên cùng SHA và có browser runner.
- **Mục tiếp theo:** (1) G1-02 — chạy `node scripts/build-public-site.mjs && node scripts/validate-public-site.mjs` trên đúng HEAD mới, xác nhận toàn bộ allowlist/privacy checks; (2) G1-03 — browser QA desktop/tablet/mobile sau khi G1-02 đạt. G1-04 tiếp tục sau QA cơ bản.

- **Cảnh báo độc lập trên release branch (không sửa trong ca này):** Render deploy mới nhất quan sát được là commit PR #79 `808a88d6a257dbf29e8242b811e57c980d13fe98`, trạng thái `build_failed` lúc 17/12/2026 11:46:51Z. Log chỉ ra validator lỗi `ENOENT` khi mở `dist-public/data/xuong-so/rituals-v1.json` tại `scripts/validate-public-site.mjs:185:31`. Đây là lỗi tiếp theo trên release branch sau PR #79, khác với lỗi thiếu thư mục `dist-public/xuong-so` của PR #74; không cherry-pick hoặc sửa release branch trong ca này. Cần ca độc lập kiểm tra allowlist/quyền của dataset và đồng bộ builder–validator trước mọi phát hành.


## Nhật ký rollback Xưởng Soạn Sớ — 17/12/2026
- Đã khôi phục giao diện Xưởng Soạn Sớ trong public builder bằng cách copy nguyên tệp `public-site/xuong-so/index.html` hiện hành sang `dist-public/xuong-so/index.html`; giữ nguyên toàn bộ nội dung, trường nhập, logic Can Chi, mẫu 49 ngày/100 ngày/giỗ đầu, nút tạo bản xem trước, sao chép và in/PDF. Không sửa tệp nội dung gốc.
- `scripts/build-public-site.mjs`: giữ lệnh `await mkdir(resolve(out, 'xuong-so'), { recursive: true });` trước thao tác copy vào thư mục đích. Artifact commit `57fed6bd2aa5054ec31ea6726a46b4cf4d0ead87`.
- `scripts/validate-public-site.mjs`: thay assertion dành cho trang V2 đang hoàn thiện bằng kiểm tra các trường, chức năng và ba mẫu nghi lễ của giao diện gốc. Artifact commit `144f94db4fc40e4c99fa63042c00b0aa60e0cb71`.
- Lỗi `dist-public/data/xuong-so/rituals-v1.json` được xác định thuộc validator trên release lane; PR #81 (`fix/xuong-so-validator-embedded-data-2026-12-17`) đã có bản sửa: đọc JSON được nhúng trong HTML allowlisted thay vì tìm tệp JSON rời. PR #81 đang Draft, chưa merge và chưa có build/validator PASS. Không tạo JSON giả hoặc nới public allowlist.
- Build/validator/browser QA: NOT VERIFIED — connector GitHub không cung cấp môi trường checkout để chạy `node scripts/build-public-site.mjs` và `node scripts/validate-public-site.mjs`; cần CI thực thi trên HEAD `144f94db4fc40e4c99fa63042c00b0aa60e0cb71`.
- Mục tiếp theo: xác định nguồn/quyền của `rituals-v1.json` nếu validator của workflow mục tiêu thực sự yêu cầu; sau đó chạy build + validator + browser QA trên đúng SHA.


## Đồng bộ hướng xử lý validator PR #81 vào nhánh công việc — 17/12/2026
- Đối chiếu PR #81: PR đang Draft, base `release/public-review-2026-12-11-v2`, head `fix/xuong-so-validator-embedded-data-2026-12-17`; không merge chéo release vào feature branch vì hai nhánh có phiên bản Xưởng Sớ khác nhau.
- Nhánh feature hiện giữ giao diện gốc: builder copy `public-site/xuong-so/index.html` nguyên tệp vào `dist-public/xuong-so/index.html`; thư mục được tạo trước khi copy. Source HTML gốc không có `id="ritual-data"`, và validator nhánh này không đọc JSON rời hoặc embedded ritual dataset. Vì vậy không áp dụng nguyên xi đoạn parse 22 mẫu của PR #81 vào nhánh giao diện gốc (sẽ kiểm tra sai schema/nội dung).
- Đã hợp nhất nguyên tắc an toàn tương ứng vào validator nhánh này: exact allowlist phải loại trừ `data/xuong-so/rituals-v1.json`; thêm assertion tường minh không phát hành JSON nghi lễ rời. Commit `859d35c187206e2e81b7320cc62f682c1eb9940d`.
- Build source diff được rà soát: Xưởng Sớ được copy nguyên bản; trang chủ được copy từ `public-site/approved-home.html`; không có thao tác sửa nội dung/layout nguồn trong builder. Validator hiện không còn chuỗi tham chiếu `rituals-v1.json`. CI trên HEAD trước đó `ff99201`: không có run; PR #81 run #1297 kết luận FAIL, job `build-and-validate` failed. Job log endpoint hiện trả BlobNotFound nên không thể xác minh dòng lỗi cuối cùng từ log.
- Build/validator trên HEAD mới: chờ GitHub Actions; chưa được đánh dấu PASS.

- Cập nhật assertion để không còn nhắc đường dẫn/tên file JSON rời: allowlist hiện xác nhận không chứa artifact `.json` độc lập. Commit code cuối `00aa168b837b60d5403eececef19c29edda41056`.


## Ca TASK QUEUE RUNNER — 2026-12-18 15:22 Asia/Ho_Chi_Minh
- **Mục chọn:** G1-02 (ưu tiên đầu tiên còn mở). G1-03/G1-04 chưa bắt đầu vì phụ thuộc G1-02 và chưa có build/validator đạt trên cùng HEAD.
- **Branch xác minh:** `feature/author-metadata-master-intros-and-all-in-one-tool-2026-12-17`; GitHub branch lookup trả đúng một nhánh khớp. HEAD xác minh bằng fetch commit: `e04400caef23eeca6b3226a07efbd7d4aaf102b0`.
- **TASKS/AGENTS đã đọc trực tiếp:** TASKS blob `5a827d9b03e8e72ec84e37d573c3287cc869c018`; AGENTS blob `b1a9247babf0be8cd5fa5977a3eced021a7deb0c`. Quy tắc UI, exact public allowlist, privacy, same-SHA validation và không đánh dấu khi thiếu test được giữ nguyên.
- **PR/CI:** PR #74 đã MERGED ngày 17/12/2026, merge commit `3f53645bbf1e25dda00fac7880f77bcbfe649b37`; không thực hiện merge trong ca này. GitHub workflow-run lookup trên HEAD `e04400caef23eeca6b3226a07efbd7d4aaf102b0` trả `push=[]` và `pull_request=[]`; do đó không có run/check evidence gắn với HEAD hiện tại. PR #87 là PR khác, OPEN, base `main`, không phải PR #74 và không được dùng làm bằng chứng cho branch này.
- **Artifact/source inspection:** đọc `data/matrix/kinh-dich-64.json` để xác nhận đây là dữ liệu ma trận Kinh Dịch đã có, không chọn G2-01 để tạo batch trùng. Commit HEAD `e04400c` sửa URL scan trong `scripts/validate-public-site.mjs` từ `content` sang `publicText`; đây chỉ là diff source, không phải kết quả chạy validator.
- **Lệnh/kiểm thử:** `fetch_file(TASKS.md, AGENTS.md)`, branch lookup, `fetch_commit(HEAD)`, `fetch_commit_workflow_runs(HEAD, push)`, `fetch_commit_workflow_runs(HEAD, pull_request)`, `fetch_file(data/matrix/kinh-dich-64.json)`. Kết quả: source/file retrieval PASS; branch/HEAD xác định PASS; CI/build/validator/browser QA trên HEAD **NOT VERIFIED** vì không có workflow run và môi trường này không có checkout/runtime repository để chạy lệnh Node tại chỗ.
- **Blocker và thử đường vòng:** nguyên nhân cụ thể hiện có là GitHub Actions chưa tạo workflow run trên SHA này (không có job/steps/log để phân tích); chưa thể kết luận lỗi source hay runner. Đã thử tra cứu cả push và pull_request theo đúng SHA, không có run. Không rerun vì không có run/job ID; không đổi workflow hoặc secrets khi chưa có log chứng minh nguyên nhân.
- **Kết luận:** G1-02 vẫn `[ ] BLOCKED / NOT VERIFIED`; không đánh dấu DONE, không sửa source, không sửa main/release, không merge/deploy.
- **Mục tiếp theo:** (1) G1-02 — khôi phục/tạo được workflow run trên đúng HEAD rồi chạy Build Public + validator/privacy scan; (2) chỉ sau khi G1-02 đạt mới làm G1-03 browser QA desktop/tablet/mobile. Owner: CHƯA PHÂN CÔNG. Không có agent nào được xác nhận nhận việc.


## Ca TASK QUEUE RUNNER — 2026-12-18 19:17 Asia/Ho_Chi_Minh
- **Mục chọn:** G1-02 (mục ưu tiên còn mở đầu tiên). G1-03 và G1-04 chưa chọn vì phụ thuộc G1-02; không có bằng chứng một agent/owner khác đang nhận G1-02. TASKS vẫn ghi owner CHƯA PHÂN CÔNG.
- **Branch:** xác minh tồn tại đúng nhánh `feature/author-metadata-master-intros-and-all-in-one-tool-2026-12-17`. HEAD hiện hành được đối chiếu theo nhật ký và fetch commit: `e04400caef23eeca6b3226a07efbd7d4aaf102b0` (commit “Exclude internal comments and code samples from public URL scan”).
- **TASKS/AGENTS:** đọc trực tiếp cả hai trên đúng branch. Giữ nguyên G1-02 [ ] / BLOCKED / NOT VERIFIED; không đánh dấu hoàn tất khi thiếu build và validator chạy thật.
- **PR #74:** merge commit `3f53645bbf1e25dda00fac7880f77bcbfe649b37` xác nhận PR #74 đã MERGED ngày 17/12/2026. Nhánh feature vẫn tồn tại và có commit sau đó; không thực hiện thao tác merge nào trong ca này.
- **CI trên HEAD `e04400caef23eeca6b3226a07efbd7d4aaf102b0`:** tra workflow runs theo cả `push` và `pull_request` đều trả danh sách rỗng; combined commit statuses cũng rỗng. Không có workflow/job/step/log để kết luận source pass hoặc fail. Build, validator, privacy scan và browser QA: **NOT VERIFIED**.
- **Lệnh/thao tác kiểm chứng:** fetch TASKS.md + AGENTS.md; branch lookup; fetch commit; fetch workflow runs (push + pull_request); get combined commit status; tra cứu PR/merge commit. Kết quả retrieval/branch/commit: PASS; CI evidence: NONE.
- **Blocker:** môi trường connector không cung cấp checkout/runtime Node để chạy `node scripts/build-public-site.mjs` và `node scripts/validate-public-site.mjs`; GitHub Actions chưa tạo run trên HEAD này. Không có run ID để rerun. Không sửa workflow/secrets, không tạo runner, không sửa main/release, không merge/deploy.
- **Commit ghi nhật ký ca:** `3e20a706fee2acdaf480ca86149062b200c36d2f` (thay đổi duy nhất: cập nhật TASKS.md).
- **Kết luận:** G1-02 vẫn **[ ] BLOCKED / NOT VERIFIED**. Không có artifact source mới; mục nhật ký này chỉ ghi bằng chứng kiểm tra trạng thái.
- **Mục tiếp theo:** (1) G1-02 — khi có runner/checkout, chạy build + validator + exact allowlist/privacy scan trên cùng SHA; (2) G1-03 — browser QA desktop/tablet/mobile chỉ sau khi G1-02 PASS.

## Ca TASK QUEUE RUNNER — 2026-12-19 08:05 Asia/Ho_Chi_Minh
- **Đọc trước khi sửa:** xác nhận branch `feature/author-metadata-master-intros-and-all-in-one-tool-2026-12-17`; HEAD trước ca `98a6b191b510b5b28b782d59d1978d10b9a762e3`. Đọc trực tiếp TASKS.md (blob `94b7f827a12ecd5a175dcebfcaa2dc720117dd29`) và AGENTS.md (blob `b1a9247babf0be8cd5fa5977a3eced021a7deb0c`). TASKS.md là nguồn thứ tự ưu tiên; mục đầu tiên chưa hoàn tất vẫn là G1-02. Không có nhật ký mới hơn cho thấy G1-02 đang được owner khác nhận.
- **PR:** #74 đã CLOSED/MERGED ngày 17/12/2026; merge commit `3f53645bbf1e25dda00fac7880f77bcbfe649b37`. Không có thao tác merge trong ca này.
- **CI đúng HEAD `98a6b191b510b5b28b782d59d1978d10b9a762e3`:** workflow PR Build public Minh Triet site run `50076305374` = FAILURE; Mobile browser QA run `50076305635` = FAILURE. Jobs `154384832184` (build-and-validate) và `154384832873` (mobile-browser) đều completed/failure nhưng API trả `steps=null`, `logs_url=null`. Đã thử lấy log trực tiếp cho cả hai job; cả hai endpoint trả `BlobNotFound` (404). Push workflow runs=[]; combined commit statuses=[].
- **G1-02 — BLOCKED / NOT VERIFIED:** không thể phân biệt runner allocation, workflow bootstrap hay source failure vì GitHub không cung cấp step/log. Không được suy luận lỗi source. Đã xác minh các input build được tham chiếu trong builder tồn tại: `public-site/approved-pricing.html`, `approved-home.html`, `concierge/index.html`, `xuong-so/index.html`, `hieu-dao-tang-le/index.html`, trang Kinh Dịch, `data/matrix/kinh-dich-64.json`, và All-in-One. Đây là file retrieval/source presence, không phải build/test pass.
- **Đường vòng đã thử:** đọc trực tiếp builder và validator trên branch. Builder dùng exact copy allowlist và projection các JSON embed; validator kiểm tra exact 18-file allowlist, URL/source/privacy terms, app shell, modal, license, 81 cặp Phật Số Học, 64 quẻ/384 hào, 7 chuyên khảo và các route. Không có checkout Node/local runner trong connector runtime; không thể thực thi `node scripts/build-public-site.mjs && node scripts/validate-public-site.mjs`. Đã thử fetch job logs nhưng storage trả BlobNotFound. Không rerun workflow vì không có log/job steps để khoanh vùng và chưa có căn cứ cho thao tác có thể tiêu hao quota Actions.
- **G1-03 — NOT VERIFIED / chưa bắt đầu:** browser workflow thất bại trước khi có steps/logs; không có browser session. Chờ G1-02 PASS trên cùng SHA.
- **Artifact ca:** chỉ cập nhật nhật ký này trong TASKS.md; không thay đổi source, allowlist, UI, dữ liệu nghiên cứu, secrets, quyền hoặc production. Không đánh dấu G1-02/G1-03 [x].
- **Mục tiếp theo:** (1) G1-02 — khôi phục workflow runner/log hoặc checkout được cấp quyền để chạy build + validator trên đúng HEAD; (2) sau G1-02 PASS, chạy G1-03 browser QA desktop/tablet/mobile 360/390/412/768/1024 px. Owner: CHƯA PHÂN CÔNG.


## Ca TASK QUEUE RUNNER — 2026-12-19 15:23 Asia/Ho_Chi_Minh
- **Đọc trước khi sửa:** đọc trực tiếp `TASKS.md` và `AGENTS.md` trên branch `feature/author-metadata-master-intros-and-all-in-one-tool-2026-12-17`. HEAD branch được đối chiếu với commit `98a6b191b510b5b28b782d59d1978d10b9a762e3` (merge commit PR #71, 17/12/2026 14:19:13Z); PR #74 đã MERGED ngày 17/12/2026 03:53:35Z vào `release/public-review-2026-12-11-v2`. Không merge/deploy trong ca này.
- **Mục chọn:** G1-02, mục [ ] đầu tiên theo TASKS. G1-03/G1-04 phụ thuộc G1-02; chưa có bằng chứng owner/agent khác đang làm G1-02. Owner vẫn CHƯA PHÂN CÔNG.
- **CI đúng HEAD `98a6b191b510b5b28b782d59d1978d10b9a762e3`:** GitHub Actions lookup cho cả event `push` và `pull_request` trả `workflow_runs=[]`; combined commit statuses trả `statuses=[]`. Do đó không có run, job, step hoặc log gắn với HEAD này. Build, validator, privacy scan và browser QA: **NOT VERIFIED**.
- **Đường vòng đã thử:** đọc trực tiếp `scripts/build-public-site.mjs` và `scripts/validate-public-site.mjs` trên branch. Builder xóa/tạo lại `dist-public`, copy exact allowlist và chiếu dữ liệu JSON All-in-One; validator kiểm tra danh sách 18 artifact, URL/domain, metadata nội bộ, 5 modal, license, 81 cặp PSH, 64 quẻ/384 hào. Đây chỉ là source inspection, không phải thực thi. Connector không cung cấp checkout/runtime Node; không thể chạy `node scripts/build-public-site.mjs && node scripts/validate-public-site.mjs`. Không có run ID để rerun. Không thay workflow/secrets hoặc tạo runner.
- **Artifact/commit:** chỉ cập nhật nhật ký ca này trong TASKS.md; không sửa source, UI, dữ liệu gốc, allowlist, main/release hoặc production. G1-02 vẫn [ ] / BLOCKED / NOT VERIFIED; không đánh dấu [x].
- **Blocker cụ thể:** GitHub chưa tạo workflow run trên HEAD hiện tại và phiên connector không có local checkout/runtime. Vì không có job/log, chưa thể kết luận lỗi source, workflow bootstrap hay runner allocation.
- **Mục tiếp theo:** (1) G1-02 — có runner/checkout thì chạy build + validator/privacy scan trên cùng HEAD; (2) chỉ sau PASS mới làm G1-03 browser QA desktop/tablet/mobile 360/390/412/768/1024 px.


## 7-day handover sprint — started 19/12/2026 (Asia/Ho_Chi_Minh)
Target deadline: 26/12/2026 16:52 ICT (seven days from Founder instruction). Daily Founder report due before 21:00. This section records new evidence only; it does not mark any content, QA or release item DONE without full evidence.

### Day 1 — actual evidence and blockers
- Render public build failure identified from deploy `dep-dchv4k4s728c73eadqug`: `node scripts/build-public-site.mjs && node scripts/validate-public-site.mjs` generated 9 approved routes, then validator failed because the exact standard sitemap namespace `http://www.sitemaps.org/schemas/sitemap/0.9` was treated as an unapproved external URL. Last successful Render deploy: `dep-dchufpjl550s73ftrvs0`, commit `927ad7b67e337868eacbc48759d72fb0f62fefe8`. No new deploy was triggered.
- PR #89 (DRAFT): remove the Zalo destination confirmed by Founder as belonging to another person from the public home, pricing/sample CTA, intake and Sớ workshop; keep copy-only intake until a verified first-party contact is supplied; validator exception is scoped to the exact sitemap namespace only. Head `6161a43c28ebea65b2cd58ac7d4365b38f7e4092`. PR #89 Build Public #1349 and Mobile QA #742 FAILED again after rerun attempt 2; both jobs report `steps=[]`, `logs_url=null`. PR #90 Build Public #1350 and Mobile QA #743 also FAILED with empty steps/no logs. PR #91 Build Public #1351, Validate Preview #288 and Mobile QA #744 FAILED with empty steps/no logs. PR #92 Build Public #1352 and Mobile QA #745 FAILED with empty steps/no logs; PR #92 has no source test PASS. Therefore all CI/browser checks remain NOT VERIFIED; this is a runner/job-start blocker, not evidence that the source tests passed. Link: https://github.com/motminhcungondoc-debug/Minh-Tri-t-Ph-ng-ng-/pull/89.
- PR #90 (DRAFT): reader page navigation now supports Pointer Events, ArrowLeft/ArrowRight and guards rapid overlapping turns; Playwright regression script added. Head `cfb6a677584e86087983d9bfe2039bc5a0fcbfa1`. Browser test NOT VERIFIED. Link: https://github.com/motminhcungondoc-debug/Minh-Tri-t-Ph-ng-ng-/pull/90.
- PR #91 (DRAFT): internal Hán-Nôm font coverage branch uses 1,012 Han entries + 66 Nôm entries = 1,059 unique codepoints; current bundled font report contains only 17 codepoints. Added BMP CJK unicode ranges and switched subset inputs to internal full corpora. Head `5a258afda42f2c38ab75984b69d68dcdd4298307`. Font-generation workflow has not run; generated font and mobile glyph rendering NOT VERIFIED. Link: https://github.com/motminhcungondoc-debug/Minh-Tri-t-Ph-ng-ng-/pull/91.
- Inventory snapshot (Notion 15/12/2026): 181 Sớ title records, 181/181 not transcribed and commercial rights not cleared; 50/50 ritual entries not transcribed and rights review required; 41 collections and 21 witnesses are indexes/evidence, not completed texts. No full-text item is counted complete from catalogue records.
- Contact blocker: the unverified Zalo destination is not used in the new public source. No replacement contact has been assumed or added.
- Inventory map CI: PR #92 Build Public #1352 and Mobile QA #745 failed before steps; JSON parse, 2,479 unique codes and 2,479 unique filenames passed in the connector-side generation/verification. Public `dist-public` exclusion remains NOT VERIFIED.
- Font PR #91: the font-generation workflow itself has no run on the new branch; current font assets remain 17 glyphs. PR #91 Build Public #1351, Validate Preview #288 and Mobile QA #744 failed before steps. Do not claim expanded WOFF2 output.

- PR #92 (DRAFT): internal inventory ID map generated from 10 structured repository datasets: 2,479 records, 15 prefixes, 2,479 unique codes and 2,479 unique proposed data filenames; ASCII-only filenames, no source URLs or full text copied. Commit `f61ad4370c021dff2b6d98500dcbf607078b63ed`. Link: https://github.com/motminhcungondoc-debug/Minh-Tri-t-Ph-ng-ng-/pull/92. This covers the structured datasets listed in the manifest only; HTML article files and Notion-only chapter records remain unmapped, so it is NOT a 100% whole-project inventory yet.

### Seven-day execution order (proposed targets, not completed work)
- Day 1–2: freeze inventory snapshot and code mapping without altering originals; unblock public build/validator; generate and verify Hán-Nôm fonts; test reader on desktop/mobile; confirm the correct contact route.
- Day 3–5: produce only source-backed, rights-cleared four-layer content (original/transcription, translation, notes, application commentary); move each finished work to private `/data/` and `/preview/` with a cover under 200 KB and a 150-word summary. Do not transcribe or publish works lacking source scans or rights.
- Day 6: test exact public allowlist, privacy, font coverage, reader navigation, 8 pricing cards, preview-to-unlock flow, performance and desktop/mobile behavior on the same head SHA.
- Day 7: prepare handover package and release only if all gates pass; otherwise report the specific unmet gates and do not launch a misleading commercial release.

### Next 1–2 tasks
1. G1-02: obtain a runnable GitHub Build Public + validator job for PR #89 and confirm the scoped sitemap fix on the exact head; do not merge while CI/browser QA is failed or missing.
2. Font/reader: obtain a real font-generation run for PR #91 and browser QA for PR #90; keep all outputs internal until verified.

Status: PARTIAL / NOT VERIFIED. Owner: CHƯA PHÂN CÔNG outside COO self-execution. No main/release edits, merge, production deploy, payment activation, permission/secret change, external contact, or original-data overwrite performed.


- 19/12/2026 — Ca 2 (đối chiếu runner trên HEAD PR #74): PR #74 đã MERGED/CLOSED từ 17/12/2026; head SHA được PR ghi nhận là `9d62f7d49bd4cda733605fd1562577f95f919b67` (commit “Normalize legacy Zalo number in public source index”). Đọc lại TASKS.md và AGENTS.md trên nhánh công việc. G1-02 vẫn là mục chưa hoàn thành đầu tiên; không tìm thấy open issue có nhãn/nội dung G1-02 hoặc runner allocation trong repository. Workflow trên SHA này: Validate preview PWA #258 (run `49964566417`), Build public Minh Triet site #1263 (run `49964566453`), Mobile browser QA #667 (run `49964566651`) đều FAILED. Đã truy vấn jobs: mỗi run có đúng 1 job (`validate`, `build-and-validate`, `mobile-browser`), nhưng `steps: null`, `logs_url: null`; không có lệnh build/validator/browser nào được chứng minh là đã chạy. Push-event runs: 0; combined commit statuses: rỗng. **Kết luận:** G1-02 BLOCKED / NOT VERIFIED; không suy diễn đây là lỗi source hay coi là pass. G1-03/G1-04 tiếp tục bị chặn bởi cổng G1-02. Không có source artifact thay đổi; chỉ ghi nhật ký bằng chứng.

- 20/12/2026 — Ca 4: đọc trực tiếp HEAD/PR/CI và TASKS.md, AGENTS.md trên branch được chỉ định. Branch HEAD xác minh qua PR #74: `9d62f7d49bd4cda733605fd1562577f95f919b67`; PR #74 CLOSED/MERGED ngày 17/12/2026 vào `release/public-review-2026-12-11-v2`, merge commit `3f53645bbf1e25dda00fac7880f77bcbfe649b37`. Theo mục Next trong TASKS.md, kiểm tra G1-02 trên PR #89 (DRAFT, OPEN), head `6161a43c28ebea65b2cd58ac7d4365b38f7e4092`, branch `hotfix/remove-unowned-zalo-and-sitemap-validator-2026-12-19`. Build Public run `50473306217` và Mobile Browser QA run `50473306203` đều FAILURE; job IDs `155740341801` và `155740350258`, mỗi job không trả steps/logs_url; tải log trả HTTP 404 BlobNotFound (20/12/2026 01:11:51 UTC). Push-event workflow trên head PR #74 không có run. **Kết luận:** G1-02 tiếp tục BLOCKED / NOT VERIFIED bởi không lấy được runner execution evidence; không có căn cứ quy lỗi source. Không chạy local build/validator vì connector không cung cấp checkout/runtime; không rerun Actions để tránh tiêu thụ phút CI/chi phí không được phê duyệt. Không thay đổi source/artifact; chỉ cập nhật nhật ký. **Mục tiếp theo:** tiếp tục G1-02 khi có job thực thi được và log/artifact; sau đó G1-03 browser QA. Owner CHƯA PHÂN CÔNG.

## Ca TASK QUEUE RUNNER — 2026-12-20 15:24 Asia/Ho_Chi_Minh
- **Đọc trước khi xử lý:** đọc trực tiếp `TASKS.md` và `AGENTS.md` trên branch `feature/author-metadata-master-intros-and-all-in-one-tool-2026-12-17`. HEAD branch tại thời điểm kiểm tra: `267585e1b5de3042afc900b35ba2d125660d5a69`; commit message: `docs(tasks): record Dec 20 runner verification and blocker`. `TASKS.md` tiếp tục xác định G1-02 là mục [ ] đầu tiên; không có bằng chứng mục này đã DONE hoặc có owner khác nhận trong nhật ký. PR #74 đã CLOSED/MERGED vào `release/public-review-2026-12-11-v2`, merge commit `3f53645bbf1e25dda00fac7880f77bcbfe649b37`; không thực hiện merge/deploy trong ca.
- **Kiểm tra CI trên đúng HEAD branch `267585e1b5de3042afc900b35ba2d125660d5a69`:** GitHub Actions lookup theo event `push` và `pull_request` đều trả `workflow_runs=[]`. Không có workflow/job/step/log gắn với HEAD này; build/validator/browser QA trên branch: **NOT VERIFIED**.
- **Kiểm tra đầu việc ưu tiên G1-02 tại PR #89:** PR #89 vẫn OPEN/DRAFT, head `6161a43c28ebea65b2cd58ac7d4365b38f7e4092`. Build Public run `50473306217` và Mobile Browser QA run `50473306203` đều FAILURE; job IDs `155740341801` và `155740350258`, cả hai trả `steps=null`, `logs_url=null`. Không có bằng chứng lệnh build/validator hoặc browser test đã bắt đầu. Không kết luận source PASS/FAIL từ trạng thái workflow này.
- **Kiểm tra các nhánh liên quan:** PR #90 OPEN/DRAFT, head `cfb6a677584e86087983d9bfe2039bc5a0fcbfa1`; Mobile Browser QA run `50473581597` và Build run `50473581643` đều FAILURE, job steps/logs không có. PR #91 OPEN/DRAFT, head `5a258afda42f2c38ab75984b69d68dcdd4298307`; Build run `50473655156`, Validate Preview run `50473654389`, Mobile Browser QA run `50473654364` đều FAILURE, job steps/logs không có. Vì vậy PR #90 browser QA và PR #91 font generation/rendering vẫn NOT VERIFIED; không lấy thất bại trước-step làm bằng chứng source lỗi.
- **Mục xử lý:** G1-02 — tiếp tục **BLOCKED / NOT VERIFIED**. Không đánh dấu [x], không sửa source, không tạo artifact build giả. G1-03 chưa bắt đầu vì phụ thuộc G1-02 PASS. Không rerun workflow, tạo runner, thay workflow/secrets/quyền, merge hoặc deploy; không có local checkout/runtime Node được cung cấp để chạy build/validator, và không tự tiêu thụ quota Actions.
- **Artifact/commit:** cập nhật nhật ký bằng chứng trong `TASKS.md` trên đúng branch; không thay đổi dữ liệu gốc hoặc public artifacts. Kết quả commit của lần cập nhật này được xác định sau khi GitHub xác nhận.
- **Mục tiếp theo:** (1) G1-02 — chỉ tiếp tục khi có runner/job steps hoặc checkout Node có thể chạy build + validator trên cùng SHA của PR #89; (2) sau G1-02 PASS, G1-03 — browser QA desktop/tablet/mobile. Font/reader PR #91/#90 vẫn giữ trạng thái NOT VERIFIED, không chặn bằng cách tuyên bố hoàn thành.


## Ca TASK QUEUE RUNNER — 2026-12-21 08:06 Asia/Ho_Chi_Minh
- **Đọc trước khi xử lý:** đọc trực tiếp `TASKS.md` và `AGENTS.md` trên branch `feature/author-metadata-master-intros-and-all-in-one-tool-2026-12-17`. HEAD trước ca: `59d3566140082fb5df3fb94d7bf5c0cccde88106`; TASKS blob `fa8b8dac9ef4b5b5fda77bd00797078a80481830`; AGENTS blob `b1a9247babf0be8cd5fa5977a3eced021a7deb0c`. PR #74 vẫn CLOSED/MERGED ngày 17/12/2026; merge commit `3f53645bbf1e25dda00fac7880f77bcbfe649b37`. G1-02 là mục [ ] đầu tiên, chưa có bằng chứng owner khác nhận.
- **CI đúng HEAD branch `59d3566140082fb5df3fb94d7bf5c0cccde88106`:** GitHub Actions event `push` và `pull_request` đều trả `workflow_runs=[]`; không có job/step/log trên SHA này. Không ghi CI PASS.
- **Xác định cụ thể blocker runner trên PR #89:** PR #89 vẫn OPEN/DRAFT, head `6161a43c28ebea65b2cd58ac7d4365b38f7e4092`. Build Public run `50473306217` và Mobile Browser QA run `50473306203` đều FAILURE. Job `155740341801` và `155740350258` trả `runner_id=0`, `runner_name=""`, `steps=[]`, `logs_url=null`. Hai workflow đều ACTIVE và khai báo `runs-on: ubuntu-latest`; do đó bằng chứng hiện có xác nhận job không được gán runner, không phải một bước Node/build đã chạy rồi thất bại. Nguyên nhân gốc sâu hơn (dịch vụ GitHub runner, quota hay điều kiện repo) chưa xác định; không đoán.
- **Đường vòng đã thử:** thử checkout branch bằng `git clone --depth 1 --branch feature/author-metadata-master-intros-and-all-in-one-tool-2026-12-17 https://github.com/motminhcungondoc-debug/Minh-Tri-t-Ph-ng-ng-.git`; thất bại trước khi clone vì môi trường container không phân giải được `github.com` (DNS). Không có checkout local/Node runtime để chạy lệnh build thật.
- **Static source review trên HEAD `59d3566140082fb5df3fb94d7bf5c0cccde88106` (không thay thế build):** builder `scripts/build-public-site.mjs` blob `33c21a241d4780d1fdb03f04799b6dacefd7f2ba`; validator blob `45bbb4d352bf4a2cd9c33c008578fc5f579f09ee`. Đối chiếu tĩnh 13 copy destinations + 5 file generated = đúng 18 entries trong exact allowlist; không thiếu/thừa. Mô phỏng riêng phép chiếu JSON từ source All-in-One cho thấy 64 quẻ/384 hào, 64 stress records và 81 tương tác PSH; các khóa metadata nội bộ đã nêu không còn trong đối tượng sau projection; builder có guard chặn metadata. Đây là kiểm tra tĩnh/mô phỏng trong connector runtime, không phải thực thi builder, không có `dist-public` artifact và không được ghi PASS cho G1-02.
- **Phát hiện rủi ro nội dung liên quan PR #89:** source trên branch PR #74 vẫn có URL/số Zalo cũ trong homepage, intake, Xưởng Sớ và All-in-One; validator trên branch này vẫn allowlist host/path Zalo cũ. PR #89 candidate đã loại URL/số cũ khỏi 4 trang HTML đầu vào (home/pricing/concierge/workshop) và bỏ allowlist Zalo; tuy nhiên file All-in-One source vẫn chứa 2 URL cũ. Builder PR #89 không copy hoặc project All-in-One; danh sách builder chỉ có 9 route HTML (home, 3 mẫu, giá, tiếp đón, Xưởng Sớ, 1 bài Kinh Dịch) và không có All-in-One hay 6 chuyên khảo còn lại. Vì vậy PR #89 không phải bản vá thay thế tương đương cho gói Modern App 18-file theo AGENTS.md; không merge/drop-in. Cần một bản sửa giữ nguyên đầy đủ app UI/route, đồng thời loại số cũ khỏi mọi bề mặt public và validator.
- **Render production — đọc, không thay đổi:** service `srv-dcdo21ek1f9s739asb70` đang LIVE, autoDeploy theo branch `release/public-review-2026-12-11-v2`. Deploy mới nhất `dep-dchv4k4s728c73eadqug` trên commit `b180ecc476fde346844091f4e89f767b661329ca` FAILED; build log xác nhận 9 route được copy rồi validator dừng với `AssertionError: Unapproved external URL in sitemap.xml: http://www.sitemaps.org/schemas/sitemap/0.9` tại `scripts/validate-public-site.mjs:48`. Deploy LIVE trước đó là `dep-dchufpjl550s73ftrvs0`, commit `927ad7b67e337868eacbc48759d72fb0f62fefe8`. Không trigger deploy. Web fetch production URL không truy cập được trong ca này; không xác nhận nội dung HTML live.
- **Kết luận G1-02:** BLOCKED / PARTIAL / NOT VERIFIED. Đã xác định được job chưa được cấp runner và tìm ra lỗi Render thật ở sitemap namespace trên release commit; chưa chạy build/validator trên HEAD target, chưa có artifact/test pass. Không đánh dấu [x], không sửa source hoặc release, không merge/deploy, không đổi quyền/secrets, không tiêu thụ thêm Actions minutes.
- **Artifact ca:** chỉ cập nhật nhật ký này trong TASKS.md; không sửa dữ liệu gốc, UI, builder, validator hoặc nội dung public. Commit SHA được ghi nhận sau khi GitHub xác nhận.
- **Mục tiếp theo:** (1) G1-02 — cần runner/checkout thực thi được để chạy build + validator + privacy scan trên đúng SHA; đồng thời tạo bản vá parity-preserving cho lỗi sitemap và gỡ số Zalo cũ khỏi mọi bề mặt public, không làm mất app/7 chuyên khảo. (2) Chỉ sau G1-02 PASS mới chạy G1-03 browser QA desktop/tablet/mobile 360/390/412/768/1024 px. Owner: CHƯA PHÂN CÔNG.


## Ca TASK QUEUE RUNNER — 2026-12-21 15:11 Asia/Ho_Chi_Minh
- **Đọc trước khi xử lý:** đọc trực tiếp TASKS.md và AGENTS.md trên đúng branch. HEAD trước ca: `406d7d85f92dd3d1bd869e91d711cf0edfff6ae2` (commit `docs(tasks): record Dec 21 runner and release gate findings`). TASKS blob hiện tại `a084644a21a8c80cf12794f9ca5c382ac77c21c0`; AGENTS blob `b1a9247babf0be8cd5fa5977a3eced021a7deb0c`. PR #74 đã MERGED/CLOSED ngày 17/12/2026; không merge trong ca này. G1-02 tiếp tục là mục [ ] ưu tiên đầu tiên; owner vẫn CHƯA PHÂN CÔNG và không có nhật ký nhận việc mới hơn.
- **CI trên đúng HEAD branch `406d7d85f92dd3d1bd869e91d711cf0edfff6ae2`:** workflow runs theo cả `push` và `pull_request` đều rỗng. Không có CI run gắn với HEAD này; build/validator/browser QA trên branch: NOT VERIFIED.
- **PR #89 — G1-02:** head vẫn `6161a43c28ebea65b2cd58ac7d4365b38f7e4092`. Build Public run `50473306217` (run #1349) và Mobile Browser QA run `50473306203` (run #742) đều FAILURE. Truy vấn jobs mới nhất trả job IDs `155740341801` và `155740350258`, cả hai `steps=null`, `logs_url=null`; không có bằng chứng lệnh build/validator/browser bắt đầu. Không kết luận source PASS/FAIL.
- **G1-03 / PR #90 và font PR #91:** chưa chọn xử lý vì G1-02 chưa PASS và không có bằng chứng browser QA/font generation hoàn tất. Giữ NOT VERIFIED; không lặp hoặc đánh DONE.
- **Thực thi:** không có checkout/runtime Node trong connector để chạy `node scripts/build-public-site.mjs && node scripts/validate-public-site.mjs`; không rerun Actions vì không có step/log để khoanh vùng và Founder cấm phát sinh chi phí. Không sửa source, UI, allowlist, main/release, secrets/quyền; không merge/deploy.
- **Kết luận:** G1-02 BLOCKED / NOT VERIFIED; G1-03 chưa bắt đầu. Artifact ca chỉ là nhật ký TASKS.md; không có build artifact hoặc test PASS.
- **Mục tiếp theo:** (1) G1-02 — chờ runner được cấp hoặc checkout có Node để chạy build + validator/privacy scan trên đúng SHA PR #89, đồng thời giữ nguyên đủ app UI/routes và xử lý Zalo trên mọi bề mặt public; (2) chỉ sau G1-02 PASS mới chạy G1-03 browser QA desktop/tablet/mobile. Không tạo PR mới, không merge/deploy.


## Ca TASK QUEUE RUNNER — 2026-12-24 08:15 Asia/Ho_Chi_Minh
- **Đọc trước khi xử lý:** xác minh branch ref trực tiếp; HEAD trước ca `d01123ea66a3e69f0e3d0135a746caa50aee89a4`. Đọc TASKS.md (blob `70cef9018fb888a580320f7e78672300ef144200`) và AGENTS.md (blob `b1a9247babf0be8cd5fa5977a3eced021a7deb0c`). PR #74 đã merge; G1-02 vẫn là mục [ ] đầu tiên. Không thấy commit/nhật ký nhận việc mới trên branch trước ca.
- **CI đúng HEAD trước ca:** GitHub workflow runs theo push và pull_request cho `d01123ea66a3e69f0e3d0135a746caa50aee89a4` đều rỗng. Sau commit sửa validator, workflow runs theo push và pull_request trên SHA mới cũng rỗng; không có CI execution evidence.
- **Đầu ra tự xử lý G1-02:** trong `scripts/validate-public-site.mjs`, sửa đúng một điều kiện `www.sitemaps.org`: chấp nhận HTTP hoặc HTTPS chỉ với path chính xác `/schemas/sitemap/0.9`; không whitelist toàn domain hoặc URL khác. Giữ nguyên các điều kiện URL khác, builder, allowlist 18 artifact, UI và dữ liệu.
- **Artifact/source commit:** `scripts/validate-public-site.mjs`; commit `759f817c0858f5cc786a5f3ade42ce6f9d280f32`. Diff chỉ đổi điều kiện namespace. Branch ref đã xác nhận trỏ đúng commit này.
- **Test:** chạy Node.js 22.16.0 với 6 assertion tập trung cho namespace HTTP/HTTPS chính xác, path sai, hostname giả mạo, protocol FTP và URL có credentials; kết quả PASS 6/6. Đây là unit check logic hẹp, KHÔNG phải syntax check toàn bộ validator, KHÔNG phải build/validator/privacy scan trên dist-public.
- **Render kiểm tra mới:** service `minh-triet-phuong-dong-public` là Static Site, branch release `release/public-review-2026-12-11-v2`, auto deploy on commit, publish `dist-public`. Deploy mới nhất trong danh sách: `dep-dcljllvf3r2c73c7acng`, commit `f6978e0cae5f05386c29b863bf52a985e7ca38e3`, build_failed ngày 23/12/2026 03:07 UTC. Log xác nhận builder copy 9 HTML routes rồi validator lỗi đúng namespace tại `scripts/validate-public-site.mjs:48:34`. Không deploy từ branch feature; không sửa release.
- **PR liên quan:** PR #89 vẫn OPEN/DRAFT, head `07b6f4d9623dfd2bbc3c31bd231f673cfac67739`, base release; PR #94 OPEN/DRAFT, head `bf4e2e579776d5f9f8928898f21c43f93c27f367`, base main. Không merge. PR #104 và #106 là draft riêng về nghiên cứu/Apps Script, không phải bằng chứng G1-02 đã xong.
- **Blocker còn lại:** chưa có checkout đầy đủ qua Git (container không phân giải github.com); không chạy được `node scripts/build-public-site.mjs && node scripts/validate-public-site.mjs`, exact artifact scan hoặc browser QA trên SHA mới. Không có workflow run gắn với SHA mới. Render production còn chạy branch release cũ; build mới nhất vẫn fail. Không được coi fix đã phát hành.
- **Kết luận:** G1-02 = PARTIAL / BLOCKED / NOT VERIFIED. Không đánh [x]. Không merge, deploy, sửa main/release, đổi quyền/secrets, rerun CI hoặc phát sinh chi phí.
- **Mục tiếp theo:** (1) G1-02 — lấy checkout/runner có Node và chạy syntax + build + validator + exact allowlist/privacy scan trên cùng SHA `759f817c0858f5cc786a5f3ade42ce6f9d280f32`; xử lý mọi lỗi còn lại mà giữ đủ 18 artifact và app UI. (2) Chỉ sau G1-02 PASS mới chạy G1-03 browser QA 360/390/412/768/1024 px. Owner: CHƯA PHÂN CÔNG.
