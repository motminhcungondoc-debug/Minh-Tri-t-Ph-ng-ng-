# Technical remediation audit — Phật Số Học 108 / Xưởng Hán Nôm
**Ngày:** 23/12/2026  
**Nhánh:** `research/han-nom-science-foundation-2026-12-23`  
**Trạng thái:** PRIVATE / RESEARCH ONLY — không phải nghiệm thu học thuật hoặc phê duyệt phát hành.

## 1. Phật Số Học 108

### Hiện trạng đã xác nhận
- Engine hiện hữu là `src/phat-so-hoc/engine.js`, version `0.2.0`; không tạo engine tính toán thứ hai.
- Schema registry hiện hữu là `data/phat-so-hoc/schemas/registry-item.schema.json`. Schema đã phân biệt `canonical_buddhist_term`, `project_authored_reflection`, `east_west_dialogue_note`, provenance, rights, review status và interpretation limits. Không tạo bản sao tại `data/matrix/phat-so-hoc-108-schema.json`; `data/matrix/phat-so-hoc.json` là ma trận nội dung/quy ước hiện hữu, không phải schema.
- Không tìm thấy một registry 108 mục hoàn chỉnh. Năm lô content-block hiện có tổng cộng 101 block với 101 ID khác nhau; đây là content blocks, không phải 108 registry items theo schema. Ma trận hiện tại có các atom và nội dung nền, không chứng minh đủ 108 trạng thái. Không tự sinh 7 mục còn thiếu hoặc gắn nhãn kinh điển cho nội dung dự án.

### Bản sửa trên nhánh
- Adapter `src/phat-so-hoc/gemini-adapter.js` nâng lên v1.1.0, khóa tương thích chính xác với engine v0.2.0.
- Chuẩn hóa tên về Unicode NFC; ngày không hợp lệ/thiếu trả `isValid:false` và lỗi rõ ràng.
- Giờ sinh rỗng, `undefined`, `null`, `unknown` đều thành `null`; không gán giờ Ngọ.
- `birth-reading.js` gọi adapter thay vì gọi engine trực tiếp. Kết quả được dựng bằng DOM nodes và `textContent`; không còn dùng `innerHTML` trong luồng bản đọc hoặc phần điểm tự phản tư.
- Chỉ nạp adapter vào trang nguồn `minh-triet-phuong-dong/index.html` sau engine và trước birth-reading. Không thay bố cục/CSS và không chỉnh `dist-public/index.html`.
- Thêm test adapter cho ngày nhuận/ngày sai/dữ liệu thiếu/NFC-NFD/null giờ sinh/engine sai version/thiếu câu trả lời.

## 2. Xưởng Hán Nôm

### Bản sửa trên nhánh
- Thêm `data/xuong-han-nom/schemas.json` với ba JSON Schema definitions: `text-unit`, `ritual-template`, `family-profile`.
- Năm lớp văn tự được tách riêng; trạng thái từng lớp không được suy ra từ trạng thái lớp khác. Pinyin có thể null/not applicable, đặc biệt với văn bản Nôm.
- `vertical_cells` lưu từng grapheme/glyph; không cắt bằng UTF-16 code unit.
- Family profile yêu cầu consent; địa chỉ là tùy chọn để giảm thu thập dữ liệu cá nhân. Ngày sinh dương lịch đầy đủ cho phép gọi engine lịch âm hiện hữu để xác định năm âm lịch.
- Thêm `data/xuong-han-nom/seven-khoa-nghi-registry.json`: bảy nhóm là taxonomy dự án, tất cả vẫn `unverified`; không phải chứng nhận đây là danh mục phổ quát/cổ truyền đã được học giả xác minh.
- Thêm `src/xuong-han-nom/lunar-age-and-tests.js`: dùng `src/calendar/vietnamese-lunar.js` và ephemeris hiện hữu, không dùng bảng ngày Tết hard-code và không lấy 1/1 Dương lịch làm mốc. Tuổi mụ chuẩn = năm âm lịch hiện hành − năm sinh âm lịch + 1.
- Biến thể sinh tháng Chạp không tự động cộng thêm tuổi. Chỉ áp dụng khi có mức điều chỉnh và mã nguồn tập quán cụ thể; nếu thiếu thì từ chối tính biến thể.
- Xưởng Sớ nguồn `public-site/xuong-so/index.html` được bổ sung render từng grapheme thành một ô dọc bằng `Intl.Segmenter`, `writing-mode:vertical-rl`, `text-orientation:upright` và `textContent`. Không dùng `innerHTML`.

## 3. Kiểm toán font, HTML và bố cục sớ
- Đã kiểm tra 25 HTML thuộc `dist-public/`, `minh-triet-phuong-dong/`, `preview-site/` và prototype: tất cả đều có khai báo charset UTF-8.
- `dist-public/xuong-so/index.html` đã có `writing-mode:vertical-rl` và `text-orientation:upright`; trang tổng `dist-public/index.html` có writing mode ở một phần CSS nhưng chưa thấy khai báo upright ở cùng phạm vi.
- `heritage-app.css` có font-face Hán Nôm subset với Unicode ranges ngoài BMP; điều đó chưa tự chứng minh mọi glyph trong corpus được font hỗ trợ. Cần chạy coverage trên toàn bộ codepoint thực tế và kiểm thử trình duyệt/thiết bị.
- Kiểm tra charset/CSS tĩnh không thay thế kiểm thử glyph thực tế, font fallback, line-break và in PDF. Không sửa trực tiếp HTML/CSS trong `dist-public/`.

## 4. Worker/API — không hợp nhất bằng cách chép đè
- `worker.js` trên `main` là gateway tối giản: route `/api/*`, kiểm tra Origin/API key theo biến môi trường và trả trạng thái OK; không triển khai đơn hàng hoặc webhook.
- `api/worker/index.js` trên nhánh nghiên cứu là Worker đơn hàng/thanh toán D1 + xác minh HMAC SePay, với yêu cầu đăng nhập phiên và secrets cấu hình ngoài mã nguồn.
- Hai tệp không phải hai bản sao cùng chức năng. `worker.js` trên main là front door tài sản tĩnh + API stub; `api/worker/index.js` là API application cho order/payment.
- Đã thêm `api/worker/gateway.js` làm entrypoint duy nhất trong cấu hình Worker nghiên cứu: phục vụ static assets qua `ASSETS`, chuyển mọi `/api/*` sang API application, áp dụng CORS exact-origin và không phát wildcard. `api/worker/wrangler.toml.example` trỏ vào gateway này và bật Worker-first cho `/api/*`.
- Root `worker.js` trên main vẫn nguyên trạng, chưa được xóa/thay thế vì PR này không sửa main và chưa xác minh cấu hình Cloudflare đang chạy. Cần rà soát service/bindings thực tế trước khi chuyển production sang gateway mới.
- Không thêm secrets, không bật thanh toán, không deploy Worker.

## 5. Philology audit — giới hạn bằng chứng
- Source register Hán Nôm hiện là danh mục đầu mối thư mục/tra cứu; URL truy cập không đồng nghĩa quyền tái phân phối ảnh, bản chép hoặc bản dịch.
- `data/content/so-khoa-nghi-original-library-v1.json` ghi `so_templates: []`, release gate `han_nom_only_editorial_gate`, và 8 bản nháp Quốc ngữ cũ bị cách ly khỏi luồng mẫu hoạt động. Vì vậy, trên tệp này không có 20 mẫu Quốc ngữ đang hoạt động; không được tự mở lại hoặc công bố.
- Các lô nội dung Hán Nôm và Khoa nghi hiện có 8 block mỗi lô, trạng thái cần rà soát độc lập; không phải toàn văn bản chứng khoa nghi.
- Không có cơ sở trong hồ sơ hiện tại để chuyển bất kỳ mẫu nào sang `scholar_audited`. Cần witness/scan có quyền, locus trang-tờ-cột-dòng, phiên chép ngoại giao, dị bản, người thẩm định phù hợp và biên bản kiểm chứng. Mọi trạng thái hiện vẫn unverified/pending review.

## 6. Cổng kiểm thử và phát hành
- CI được bổ sung chạy test tuổi mụ Hán Nôm; validator Xưởng Sớ kiểm tra vertical glyph grid và textContent.
- Schema/registry test kiểm tra cấu trúc và trạng thái mặc định; việc này không thay thế một JSON Schema validator theo draft 2020-12 hoặc chuyên gia Hán Nôm.
- Mọi thay đổi chỉ ở nhánh nghiên cứu và PR draft. Không merge, deploy production, công bố, mở thanh toán hoặc thay UI đã duyệt.
