# Minh Triết Phương Đông – PWA starter

Bản khung giao diện thử nghiệm, ưu tiên nhẹ và responsive.

## Chạy thử

- Mở `index.html` trực tiếp để xem giao diện cơ bản.
- Để thử PWA/service worker, chạy static server trong thư mục này, ví dụ `python -m http.server 8000`, rồi mở `http://localhost:8000`.
- Không cần cài thư viện hoặc build tool.

## Đã có trong bản khung

- Trang công khai, 9 phân hệ.
- Khoa nghi phân tầng phổ thông/chuyên sâu/đại đàn.
- Giá 1.990.000đ trọn đời cho danh mục phổ thông.
- Trang xem trước và giao diện khóa nội dung.
- Khung dịch vụ, số Zalo 0988 559 9920 và liên kết Zalo.
- Khu vực QR thanh toán đang để placeholder.
- Manifest và service worker cơ bản.

## Chưa phải hệ thống thu tiền production

- Không có đăng nhập hoặc cơ sở dữ liệu thành viên.
- Paywall hiện chỉ là giao diện; nội dung thật phải được bảo vệ ở backend, không thể bảo vệ bằng JavaScript phía trình duyệt.
- QR chưa thể sinh vì chưa có ngân hàng, số tài khoản và tên chủ tài khoản.
- Chưa có xác minh giao dịch tự động. Không cấp quyền chỉ dựa vào ảnh chụp chuyển khoản.
- Chưa có quản trị nội dung thực tế, lưu hồ sơ khách hàng, thanh toán hoặc đồng bộ đa thiết bị.

## QR và thanh toán

Khi chủ sở hữu cung cấp ngân hàng, số tài khoản và tên chủ tài khoản, có thể cấu hình QR VietQR với số tiền và mã đơn hàng. Để tự mở khóa sau khi khách quét, cần một phương thức xác minh giao dịch đáng tin cậy (API ngân hàng/cổng thanh toán/đối tác đối soát) chạy phía máy chủ. Nếu chưa có API, dùng đối soát thủ công; không giả lập xác nhận tự động.

Mẫu cấu hình nằm ở `data/payment-config.example.json`. Không commit thông tin ngân hàng thật vào repository public nếu chưa cân nhắc rủi ro.

## Cấu trúc dự kiến mở rộng

- `content/`: khoa nghi, Hán Nôm, mẫu sớ (tách bản gốc/bản hiệu đính).
- `data/`: danh mục, cấu hình, gói quyền truy cập.
- `admin/`: quản trị nội dung và giá.
- `api/`: xác minh thanh toán, tài khoản, quyền truy cập.
- `backups/`: hướng dẫn xuất/nhập và sao lưu.

Mọi danh mục và giá cần chuyển sang cấu hình/dữ liệu quản trị, không hard-code khi đi vào giai đoạn sản phẩm thật.
