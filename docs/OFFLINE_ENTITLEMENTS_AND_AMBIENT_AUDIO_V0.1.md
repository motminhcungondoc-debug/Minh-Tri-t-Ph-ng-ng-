# Quyền offline, dịch vụ tiêu hao và âm thanh thiền v0.1

Ngày: 10/12/2026  
Trạng thái: đặc tả triển khai; chưa cấu hình nhà cung cấp, thanh toán hoặc dịch vụ đám mây.

## 1. Nguyên tắc sản phẩm

Quyền dùng phần mềm offline phải độc lập với dịch vụ đám mây. Người mua quyền dùng ứng dụng và bộ dữ liệu offline không mặc nhiên được cấp OCR cloud, dịch AI online hoặc lưu trữ đồng bộ không giới hạn.

Không dùng từ “không giới hạn trọn đời” cho tài nguyên máy chủ có chi phí biến đổi.

## 2. Các lớp quyền riêng biệt

### Offline App License
- Cho phép dùng phiên bản ứng dụng offline đã cấp phép.
- Cho phép dùng các công cụ tính cục bộ và thư viện offline đã tải về, trong phạm vi quyền nội dung.
- Không cần đăng nhập để đọc phần nội dung miễn phí/offline được phép.
- Cho phép sao lưu/xuất dữ liệu cá nhân do người dùng tạo.
- Phạm vi cập nhật, tương thích hệ điều hành và hỗ trợ phải ghi rõ; không cam kết mọi phiên bản tương lai vô thời hạn.

### Offline Dictionary & Corpus Packs
- Mỗi gói ghi rõ dung lượng, phiên bản, ngôn ngữ, phạm vi nội dung, giấy phép và ngày cập nhật.
- Người dùng tự chọn gói cần tải; có thể xóa gói không dùng.
- Không tải ảnh scan lớn hoặc toàn bộ kho văn bản mặc định.
- Nội dung bên thứ ba chỉ được phân phối nếu giấy phép cho phép.

### Cloud OCR Credits
- Tính theo trang/ảnh hoặc mức xử lý đã công bố.
- Trước khi gửi ảnh phải hiển thị: ảnh nào sẽ gửi, nhà cung cấp xử lý, chi phí/định mức, chính sách lưu trữ.
- Không tự động gửi ảnh riêng tư.
- Có thể xóa ảnh đầu vào sau khi xử lý theo chính sách đã công bố.

### Online AI Translation Credits
- Tính theo ký tự/token/trang hoặc đơn vị rõ ràng, không dùng “không giới hạn”.
- Hiển thị bản nháp, nguồn mô hình, ngày xử lý và cảnh báo cần người hiệu đính.
- Có giới hạn cứng, thông báo khi gần hết và không tự phát sinh thanh toán.
- Không dùng dữ liệu người dùng để huấn luyện nếu chưa có đồng ý riêng và cơ sở pháp lý phù hợp.

### Cloud Sync / Storage
- Là quyền riêng, có hạn mức dung lượng và thời gian lưu.
- Tắt đồng bộ vẫn phải dùng được chức năng offline.
- Có xuất dữ liệu trước khi hết hạn dịch vụ.

## 3. Hiệu năng máy yếu

- Ứng dụng lõi phải khởi động nhanh, không tải model AI khi mở.
- Tách code và dữ liệu theo module; chỉ tải khi người dùng mở/tải gói.
- Dùng thumbnail, phân trang và chỉ mục cục bộ.
- Không chạy OCR/AI nền khi không có yêu cầu.
- Tác vụ lớn phải hiển thị dung lượng, RAM/CPU dự kiến nếu có thể và nút hủy.
- Có chế độ tiết kiệm dữ liệu, tắt ảnh động/âm thanh và dọn cache.
- Đặt ngân sách kích thước gói lõi và đo thời gian khởi động trên Android cấp thấp trước khi nghiệm thu; không tự đặt một con số đạt chuẩn khi chưa đo.

## 4. Âm thanh khi mở ứng dụng

Mục tiêu thẩm mỹ: tiếng chuông thiền nhẹ hoặc nhạc nền tĩnh, trang nhã, không giật mình và không gây cảm giác mê tín/ép buộc.

Thiết kế:
- Lần mở đầu tiên hỏi người dùng có muốn bật âm thanh mở ứng dụng không.
- Có ba lựa chọn: tắt âm thanh; chỉ một tiếng chuông ngắn; nhạc nền nhẹ.
- Điều khiển âm lượng riêng, nút tắt nhanh và nhớ lựa chọn trên thiết bị.
- Không phát lặp vô hạn theo mặc định.
- Không phát khi thiết bị đang ở chế độ im lặng/không làm phiền nếu hệ điều hành cung cấp tín hiệu đó.
- Không tự phát âm thanh khi người dùng chưa đồng ý.
- PWA trên trình duyệt có thể chặn autoplay; chỉ phát sau thao tác người dùng. Ứng dụng Android native có thể phát âm thanh cục bộ theo lựa chọn đã lưu.
- Âm thanh mặc định phải là bản thu/tác phẩm tự tạo hoặc được cấp phép thương mại rõ ràng. Không lấy nhạc thiền có bản quyền trên mạng để nhúng trái phép.
- Cho phép tải gói âm thanh bổ sung, nhưng không bắt buộc để sử dụng ứng dụng.
- Không tải stream nhạc khi mở app; âm thanh mặc định nên là file local nhỏ, có thể cache.

## 5. Bảo mật và riêng tư

- Không lưu API key trong ứng dụng hoặc repository.
- Cloud provider credentials chỉ ở backend secret manager, nếu sau này có backend.
- Ghi log tối thiểu, không ghi nội dung văn bản nhạy cảm hoặc ảnh OCR vào log.
- Có chính sách xóa và thời hạn lưu dữ liệu.
- Mọi tích hợp dịch vụ trả phí, thu thập dữ liệu, thanh toán, public release đều cần chủ dự án duyệt riêng.

## 6. Kiểm thử nghiệm thu

1. Tắt mạng: mở app, tra chữ Hán/Hán Nôm trong gói đã tải, đọc văn bản offline.
2. Tắt quyền cloud: xác nhận từ điển offline vẫn hoạt động bình thường.
3. OCR cloud: không gửi ảnh khi chưa có thao tác xác nhận; đo số trang/chi phí.
4. Dịch online: hạn mức dừng đúng; không tự mua thêm.
5. Tải corpus: có tiến độ, tạm dừng, tiếp tục, hủy và xóa gói.
6. Âm thanh: lần đầu hỏi lựa chọn; tắt được; không tự phát ngoài lựa chọn; không làm chậm thời gian mở app.
7. Máy yếu: đo thời gian khởi động, bộ nhớ, kích thước cài đặt và độ mượt trên thiết bị Android mục tiêu.
8. Không đạt thì giữ trạng thái beta, không công bố như tính năng hoàn chỉnh.

## 7. Trạng thái kinh doanh

- Chưa chốt giá.
- Chưa bật thanh toán.
- Chưa kết nối OCR cloud hoặc AI API.
- Chưa hứa dịch vụ online không giới hạn.
- Chưa tạo tài khoản nhà cung cấp có phí.
- Mọi chi phí phải được trình bày trước và xin duyệt riêng.
