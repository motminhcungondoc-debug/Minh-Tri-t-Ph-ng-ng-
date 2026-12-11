# Minh Triết Phương Đông — Nhật ký điều hành dự án
Ngày: 2026-12-11
Nhánh: `release/public-review-2026-12-11-v2`
Mục tiêu: chuyển bản nghiên cứu thành một bản xem trước công khai có thể cập nhật, nhưng không làm lộ thư mục nội bộ, dữ liệu riêng hoặc thông tin liên hệ chưa được xác nhận.

## 1. Quyết định sản phẩm được ghi nhận
- Website giới thiệu và hai PWA (ứng dụng chính, thư viện Hán-Nôm) sẽ được triển khai như một static site công khai.
- Mã nguồn GitHub tiếp tục để private; public site chỉ được dựng từ danh sách tệp cho phép.
- Nội dung nghiên cứu phải cập nhật theo từng phiên bản; giữ lịch sử và trạng thái biên tập.
- Gói Văn khấn Việt hóa: 199.000đ, thanh toán một lần, quyền dùng trọn đời trong phạm vi gói và vòng đời sản phẩm; chưa mở thanh toán.
- Không hứa AI trực tuyến không giới hạn hoặc dịch vụ phát sinh chi phí trong gói trọn đời.
- PWA phải hoạt động trên máy tính và điện thoại, có thể cài đặt; hồ sơ người dùng lưu cục bộ phải xuất/nhập được khi đổi máy.

## 2. Nghiên cứu Thủy Lục chư khoa
Đã mở rộng `preview-site/data/ritual-monograph-thuy-luc.json`:
- Ghi nhận 5 đầu mối bản chứng theo mục lục Viện Nghiên cứu Hán Nôm: AC.340 (1797), VHt.19 (1894), VHt.12, Paris SA.PD.2348 và bản viết AC.92.
- Thêm 2 hồ sơ số hóa NLV: R.1371 quyển 1 (78 trang, hồ sơ ghi 1894) và R.1373 quyển 3 (72 trang; niên đại chưa xác minh).
- Đã chủ động sửa cách ghi R.1373: không gán năm 1894 khi hồ sơ truy cập chưa chứng minh năm in.
- Ghi rõ thư mục quy thuộc việc soạn cho Nguyên phái Trúc Lâm (Yên Tử); đây vẫn là thông tin thư mục, cần kiểm tra lời tựa, bạt, lạc khoản và văn bản.
- Thêm nguồn viện, hai hồ sơ NLV và bài nghiên cứu về Ứng phó dư biên tổng tập vào source register.
- UI hiển thị danh mục bản chứng, ghi chú quyền và các nguồn.
- Chưa có phiên chép ngoại giao từng trang; chưa gọi là ấn bản phê bình/chuyên khảo hoàn chỉnh.

## 3. Gói Văn khấn Việt hóa
Đã tạo `preview-site/data/prayer-library.json` với ba bản mẫu biên soạn mới:
1. Lời kính cáo gia tiên trong ngày thường.
2. Lời tưởng niệm trong ngày giỗ.
3. Lời nguyện cầu bình an cho gia đình.

Chuẩn biên tập:
- Tiếng Việt sáng rõ, trang trọng, dễ đọc và dễ thay thông tin.
- Tách rõ sáng tác/biên soạn mới với bản dịch hoặc bản chép từ văn bản cổ.
- Không gán một tập quán cho mọi vùng miền/tôn giáo.
- Không hứa hẹn linh ứng, chữa bệnh, đổi vận hoặc kết quả siêu nhiên.
- Mỗi bài phải có phiên bản, người biên soạn/hiệu đính, ngày cập nhật và ghi chú phạm vi sử dụng.

Giá niêm yết theo quyết định chủ dự án: 199.000đ. Trạng thái hiện tại: đang biên soạn, chưa mở thanh toán, chưa nhận tiền.

## 4. Thiết bị và khả năng chuyển máy
- Thư viện Hán-Nôm có hướng dẫn sao lưu hồ sơ số hóa bằng JSON và khôi phục trên thiết bị mới; thao tác nhập hiện hợp nhất theo ID, không ghi đè mục trùng.
- Nội dung thư viện chính thức được tải lại theo phiên bản PWA; dữ liệu người dùng nhập tại một thiết bị không tự đồng bộ sang thiết bị khác.
- Main PWA có icon SVG, manifest và service-worker cache version `minh-triet-shell-v4`.
- Research PWA cache version `minh-triet-preview-v0.4.8`, bổ sung `prayer-library.json`.
- Đã giữ các tính năng nhẹ, không thêm framework nặng hoặc dịch vụ trả phí.

## 5. Chuẩn bị public site
Đã thêm:
- `public-site/index.html`: trang giới thiệu đa ngôn ngữ, thêm gói Văn khấn Việt hóa.
- `public-site/release.json`: metadata phiên bản công khai.
- `scripts/build-public-site.mjs`: dựng `dist-public/` từ allowlist; chỉ đưa landing page, hai PWA, data catalog/questionnaire và các engine cần thiết.
- `scripts/validate-public-site.mjs`: kiểm tra robots index, gói 199.000đ, PWA, dữ liệu, thư mục không được công khai và thông tin liên hệ.
- `.github/workflows/public-site-build.yml`: chạy validator nội dung, dựng site và kiểm tra ranh giới riêng tư.
- Khi dựng bản public, khối liên hệ Zalo có số điện thoại được thay bằng thông báo chờ chủ dự án xác nhận kênh công khai. Không đưa số điện thoại vào bản public khi chưa có xác nhận riêng.
- Thư mục `api/`, `admin/`, `backups/`, `docs/`, `.github/` và metadata Git không được sao chép vào output.

## 6. Kiểm thử và trạng thái
- `scripts/validate-preview.mjs`: PASS trong run public build #2 và #4.
- `scripts/validate-content.mjs`: PASS trong run public build #2 và #4.
- `scripts/build-public-site.mjs`: PASS trong run public build #2 và #4.
- `scripts/validate-public-site.mjs`: hai lần chạy đầu thất bại do:
  1. Trang PWA chính chưa có meta robots, đã sửa builder để thêm `index,follow` khi thiếu.
  2. Kiểm tra tên gói phân biệt chữ hoa/thường, đã sửa so sánh không phân biệt hoa/thường.
- Chưa nhận được một run CI thành công sau hai sửa lỗi trên; không tuyên bố public build đã nghiệm thu.
- Chưa tạo Render Static Site và chưa có URL public được xác minh.
- Render trả về workspace duy nhất tên `My Workspace`; chưa chọn workspace trong phiên này. Repository GitHub private cần được kết nối/ủy quyền trong Render trước khi tạo service.

## 7. Việc kế tiếp
1. Chạy lại workflow public build đến khi cả bốn bước PASS.
2. Chủ dự án xác nhận dùng Render workspace `My Workspace`.
3. Kiểm tra GitHub private repository đã được kết nối với Render; nếu chưa, hoàn tất GitHub authorization trong Dashboard.
4. Tạo Static Site với branch `release/public-review-2026-12-11-v2`, build command `node scripts/build-public-site.mjs`, publish path `dist-public`, auto-deploy bật.
5. Xác minh URL thật, mở thử bằng desktop và Android, cài PWA, thử offline, backup/restore trên một thiết bị khác.
6. Chỉ sau khi chủ dự án duyệt mới mở thanh toán; không tạo giao dịch thử hoặc nhận tiền.

## 8. Nguyên tắc điều hành
Không biến nguồn thư mục thành bản văn đã kiểm chứng; không biến bản nháp thành nội dung đã nghiệm thu; không đánh đồng public website với public repository; không báo deploy khi chưa có URL và lần mở trình duyệt thành công.
