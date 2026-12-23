# Rà soát mã giao diện Phật Số Học 108 do Gemini cung cấp

- Ngày rà soát: 23/12/2026
- Trạng thái: PRIVATE REVIEW / NOT PRODUCTION READY
- Nguồn: `research-private/prototypes/2026-12-23-gemini-phat-so-hoc-108-ui-submission.html`
- Phạm vi: đọc mã nguồn HTML/CSS/JavaScript; đối chiếu engine và Worker hiện hữu trên nhánh nghiên cứu.
- Không chỉnh sửa giao diện cũ, không đưa vào public build, không bật thanh toán.

## 1. Kết luận

Bản gửi có hướng trải nghiệm phù hợp ở mức ý tưởng: có đầu vào, khu vực kết quả miễn phí, vùng chuyên sâu và điểm mở khóa. Tuy nhiên đây mới là UI shell. Nó không triển khai phép tính 108, không có thuật toán sinh/tra cứu 108 trạng thái, không có backend endpoint thực tế và không có cơ chế xác minh quyền trả phí đủ an toàn.

Không thay thế engine `src/phat-so-hoc/engine.js` v0.2.0 hiện có. Không tạo engine thứ hai chỉ để khớp giao diện.

## 2. Đối chiếu với codebase hiện tại

- Engine hiện tại: `src/phat-so-hoc/engine.js` v0.2.0; có phân tích chữ số ngày Gregorian, S/R/D/M/Y, tần suất, Lạc Thư và 12 câu hỏi tự phản tư.
- UI hiện tại: `src/phat-so-hoc/birth-reading.js`; đang gọi engine qua `window.MinhTrietPhatSoHoc`.
- Phương pháp đã có: `docs/PHAT-SO-HOC-METHOD-ENGINE-v0.2.md`; xác định rõ phép đếm chữ số không đo tính cách, sức khỏe hay số phận; Lạc Thư là lớp biểu tượng riêng; 12 trục hiện là taxonomy phản tư do dự án thiết kế, không phải 12 căn cơ kinh điển.
- Ma trận nội dung hiện có: `data/matrix/phat-so-hoc.json`; cần đối chiếu phiên bản và quyền tác giả trước khi thay đổi.
- Worker hiện tại: `api/worker/index.js`; hỗ trợ đơn hàng, truy vấn đơn và webhook SePay theo cấu hình. Worker không có route `/api/phat-so-108` và không có endpoint `https://workers.dev` chung như trong prototype.
- Thanh toán đang bị khóa an toàn theo mặc định: các route order/payment trả `PAYMENTS_DISABLED` trừ khi biến môi trường `PAYMENTS_ENABLED` đúng chính xác chuỗi `true`. Không bật trong lô này.
- Danh mục sản phẩm trong Worker hiện chỉ cho phép hai product ID thư viện; chưa có SKU Phật Số Học, Tử Vi, Sinh trắc, Thần số học hoặc Phong Thủy.

## 3. Lỗi và khoảng trống của prototype

1. `WORKER_API_URL = "https://workers.dev"` là placeholder, không phải endpoint đã xác minh. Không gửi dữ liệu khách hàng đến URL này.
2. Chưa có contract API, schema request/response, versioning, timeout, retry policy hoặc xử lý lỗi mạng có cấu trúc.
3. `PREMIUM_60` được yêu cầu từ client; backend bắt buộc phải tự kiểm tra entitlement theo thành viên, SKU, đơn hàng đã thanh toán, trạng thái và thời hạn. Client không được quyết định quyền.
4. Token chưa có vòng đời: không có hash-at-rest, expiry, revoke, single-use/usage limit, binding với tài khoản/SKU, rate limit hoặc audit log.
5. Form thu họ tên khai sinh và ngày sinh nhưng chưa có consent, privacy notice, data minimization, retention/deletion và giải thích truyền dữ liệu.
6. Chọn giờ sinh mặc định 11:00–12:59 có thể khiến người dùng vô tình gửi dữ liệu sai; cần mặc định “không rõ/chưa cung cấp” và ghi rõ độ bất định.
7. “Chẩn đoán cấu trúc nhận thức”, “Tâm lý học lâm sàng” và “cơ chế phòng vệ” là các nhãn vượt quá bằng chứng của engine. Đổi thành “mô tả phép tính”, “tự phản tư nhận thức – hành vi” và “câu hỏi gợi mở”; không chẩn đoán.
8. “Đối chiếu Dịch Lý – Tử Vi – Bát Tự” không được thực hiện bằng cách trộn công thức. Mỗi hệ phải có engine, trường phái, dữ liệu, version và kết quả riêng; chỉ đối thoại ở lớp báo cáo.
9. Không có claim ledger, source provenance, mức chứng cứ, giả định, phản chứng hoặc nhãn “chưa xác minh”.
10. Thiếu kiểm tra tuổi/đầu vào, giới hạn payload, accessibility, trạng thái loading cho nút mở khóa, thông báo lỗi thân thiện, và test mobile thực tế.
11. Chưa có xử lý bảo vệ chống XSS ở mọi trường nội dung do server trả về. Giữ nguyên tắc render text; không chèn HTML từ response không tin cậy.
12. Chưa có chức năng xuất/xóa dữ liệu, lịch sử đồng thuận, quyền xem dữ liệu và audit truy cập.

## 4. Quyết định với hằng số 108

- Giữ 108 là hằng số lõi/định danh do Founder chỉ thị; không thay bằng 81.
- Không tuyên bố “108 trạng thái” đã hoàn thiện khi chưa có danh mục 108 mục được đánh số, định nghĩa, tiêu chí, nguồn, quan hệ, trường phái, phản biện và test.
- Cần lập registry có 108 ID ổn định, không tái sử dụng ID; mỗi mục có: định nghĩa vận hành, loại nội dung (kinh văn / lịch sử / biểu tượng / giả thuyết sáng tạo / câu hỏi tự phản tư), nguồn, bản quyền, diễn giải, phản biện, ứng dụng và mức chứng cứ.
- Phân biệt 108 như biểu tượng trong một số truyền thống Phật giáo với 108 mục phương pháp do Minh Triết sáng tạo. Không tự suy ra một danh sách “108 phiền não” phổ quát từ nguồn không đủ căn cứ.
- Hàm lõi nên là registry-driven: `get108State(id)`, `validate108Registry()`, `mapInputsToReflectionPrompts()`, `buildEvidenceLedger()`, `buildCounterReading()`. Chỉ xây `calculate108()` nếu Founder duyệt một công thức toán học cụ thể và công thức có thể tái lập.
- Không suy ra trạng thái tâm thức, bệnh lý, IQ, phẩm chất hay số phận chỉ từ ngày sinh/tên/vân tay.

## 5. Phương án tích hợp an toàn

- Lưu prototype nguyên bản trong `research-private/prototypes/` làm tư liệu nguồn, không chạy trong public build.
- Dùng engine hiện có làm nguồn sự thật cho phép tính đang được triển khai.
- Thiết kế adapter API có schema và contract test trước khi kết nối UI.
- Dùng entitlement phía server gắn với member + SKU + order đã thanh toán; không dùng token tự do làm cơ chế duy nhất.
- Mọi nội dung trả phí có thể được xem trước bằng danh mục phạm vi, nhưng nội dung premium phải được kiểm tra quyền ở server.
- Tách hồ sơ nghiên cứu, dữ liệu cá nhân, thanh toán và nội dung công khai thành vùng lưu trữ/phân quyền riêng.
- Không thay đổi giao diện cũ nếu chưa có yêu cầu Founder riêng.

## 6. Cổng nghiệm thu trước production

- [ ] Founder duyệt định nghĩa 108 và danh mục 108 mục.
- [ ] Reviewer Phật học rà soát nguồn/thuật ngữ Phật học.
- [ ] Reviewer tâm lý học rà soát bảng hỏi; nếu không có thẩm định thì chỉ gọi là câu hỏi tự phản tư.
- [ ] Engine contract và test vector độc lập.
- [ ] API endpoint thật, auth, entitlement, rate limit, CSRF/CORS policy phù hợp.
- [ ] Consent, privacy notice, retention/deletion và audit.
- [ ] Kiểm thử XSS, replay token, brute force, IDOR, dữ liệu sai, timeout và mobile.
- [ ] Giá/SKU riêng theo từng bộ môn được Founder duyệt.
- [ ] QA trên giao diện cũ và Founder duyệt phát hành.

## 7. Trạng thái

**ARCHIVED + REVIEWED, NOT INTEGRATED, NOT PUBLIC, NOT PAYMENT-READY.**
