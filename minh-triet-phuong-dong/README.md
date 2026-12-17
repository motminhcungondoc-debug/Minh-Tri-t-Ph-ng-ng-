# Minh Triết Phương Đông – PWA starter

Bản khung giao diện thử nghiệm, ưu tiên nhẹ và responsive.

## Chạy thử

- Mở terminal tại thư mục gốc repository.
- Chạy `python -m http.server 8000`.
- Mở `http://localhost:8000/minh-triet-phuong-dong/` để xem ứng dụng.
- Cách chạy từ thư mục gốc giúp ứng dụng đọc đúng dữ liệu chuẩn tại `data/catalog/` mà không phải tạo bản sao dữ liệu.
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


## Kho dữ liệu có nguồn

- Thư viện tri thức nạp trực tiếp `../data/catalog/knowledge-domains.json`.
- Danh mục nguồn nạp từ `../data/catalog/source-register.json`.
- Ô tìm kiếm và bộ lọc hoạt động trên dữ liệu JSON chuẩn; không hard-code lại danh mục 20 lĩnh vực.
- Nguồn có điều kiện quyền được hiển thị trạng thái để người dùng không hiểu nhầm là toàn văn được tự do sao chép.


## Human Understanding Core — bản thử nghiệm

- Mở mục **Thấu hiểu bản thân** để chạy cuộc đối thoại đầu vào.
- Ứng dụng hỏi từng câu một về mục tiêu, cách ra quyết định, phản ứng trước áp lực, công việc, mức độ ổn định và gia đình.
- Người dùng có thể bỏ qua câu hỏi; nhóm câu hỏi nhạy cảm chỉ xuất hiện khi chủ động opt-in.
- Kết quả hiện tại chỉ là bản tóm tắt câu trả lời do người dùng cung cấp, chưa phải nhận định tâm lý hay luận giải huyền học.
- Dữ liệu câu trả lời chỉ nằm trong bộ nhớ trang hiện tại; chưa lưu vào tài khoản, chưa gửi máy chủ và sẽ mất khi tải lại trang.
- Bộ câu hỏi: `../data/questionnaires/intake-v1.json`.
- Bộ điều phối câu hỏi: `../src/human-understanding/adaptive-interview.js`.
- Bộ điều phối nhận định sơ bộ và câu hỏi xác minh: `../src/human-understanding/preliminary-report.js`.
- Nếu chưa có kết quả mô-đun có nguồn và phiên bản, ứng dụng hiển thị trạng thái chờ thay vì tự tạo nhận định.

Để chạy thử từ thư mục gốc repository:

```bash
python -m http.server 8000
```

Mở `http://localhost:8000/minh-triet-phuong-dong/`.

Chưa nghiệm thu trên Android thật. Bộ test tự động được đặt tại `tests/human-understanding/adaptive-interview.test.cjs`; cần môi trường Node.js để chạy:

```bash
node --test tests/human-understanding/adaptive-interview.test.cjs
```


## Engine Can Chi ngày/giờ v0.1.0
- Có công cụ thử tính Can Chi ngày và giờ tại mục **Công cụ Can Chi**.
- Engine chạy cục bộ trong trình duyệt, không gửi ngày sinh lên máy chủ.
- Nguồn và phương pháp: `../docs/algorithms/CAN_CHI_DAY_HOUR_V0.1.md`.
- Chỉ là engine ngày/giờ có giới hạn; không phải lá số Bát Tự hoàn chỉnh.
- Service worker cache engine ngày/giờ để hỗ trợ mở lại khi offline sau lần tải đầu thành công.


## Lộ trình engine

Xem `../docs/ALGORITHM_ENGINEERING_ROADMAP.md` để biết tiêu chí nghiệm thu và thứ tự phát triển. Mỗi mô-đun chỉ được coi là hoàn tất khi có phương pháp, nguồn, code chạy được, test chuẩn độc lập và giới hạn rõ ràng.
