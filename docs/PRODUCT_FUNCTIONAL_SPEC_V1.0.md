# ĐẶC TẢ CHỨC NĂNG SẢN PHẨM MINH TRIẾT PHƯƠNG ĐÔNG
Phiên bản: 1.0.0  
Ngày: 10/12/2026  
Trạng thái: đặc tả mục tiêu; chức năng chưa có mã không được coi là đã hoàn thành.

## 1. Nguyên tắc kỹ thuật
- Android cá nhân là nền tảng đích; thiết bị cấu hình thấp là ràng buộc thiết kế.
- Offline-first: lịch, công cụ tính, thư viện đã tải và hồ sơ cá nhân hoạt động cục bộ.
- JavaScript thuần và JSON tĩnh ưu tiên cho engine nhẹ; chỉ thêm thư viện khi có lý do, giấy phép và đo hiệu năng.
- Không cần đăng nhập để dùng công cụ cơ bản.
- Không cần App Store/Google Play; phân phối cá nhân bằng APK sideload khi đã nghiệm thu.
- Không có máy chủ bắt buộc cho lõi tri thức.
- Không dùng dịch vụ trả phí hoặc yêu cầu thẻ. Hạn mức miễn phí của công cụ ngoài phải được xác minh trước khi sử dụng.

## 2. Nhóm chức năng
### F01 — Trang chủ và định hướng
- Giới thiệu mục đích, giới hạn và trạng thái ứng dụng.
- Lối vào: Thấu hiểu bản thân, Thư viện tri thức, Công cụ tính, Nghiên cứu văn bản, Cài đặt/quyền riêng tư.

### F02 — Thấu hiểu bản thân
- Chọn mục tiêu và chủ đề.
- Hỏi từng câu, có thể bỏ qua, sửa câu trả lời hoặc dừng.
- Câu nhạy cảm yêu cầu opt-in riêng.
- Hỏi tiếp thích ứng nhưng không dẫn dắt.
- Tóm tắt dữ kiện trước khi luận giải.
- Không tạo kết luận khi chưa có adapter và claim hợp lệ.

### F03 — Thư viện tri thức
- Danh mục theo lĩnh vực, trường phái, thời kỳ, ngôn ngữ và loại nguồn.
- Trang mô-đun hiển thị hồ sơ, trạng thái, nguồn, phiên bản, giới hạn.
- Tìm kiếm cục bộ, lọc và bookmark.
- Nội dung chưa xác minh phải có nhãn rõ.

### F04 — Công cụ tính
- Mỗi công cụ có form đầu vào, kiểm tra hợp lệ, kết quả, cách tính và nguồn.
- Có lựa chọn trường phái khi quy tắc khác nhau.
- Không tự dùng kết quả tính làm nhận định tính cách.
- Có test fixture công khai không chứa dữ liệu người thật.

### F05 — Báo cáo và đối thoại
- Tách dữ kiện tự khai báo, kết quả tính, nghiên cứu, diễn giải truyền thống, giả thuyết và câu hỏi chiêm nghiệm.
- Hiển thị điểm đồng thuận, khác biệt, mâu thuẫn và phần chưa biết.
- Người dùng có thể phản hồi claim: đồng ý một phần, không đồng ý, chưa rõ, bỏ qua.
- Không có điểm tổng hợp “độ đúng con người”.

### F06 — Văn bản cổ và thư viện
- Tách ảnh/scan, nguyên văn, phiên âm, dịch nghĩa, chú giải, metadata.
- Có đối chiếu câu/đoạn và dị bản.
- Không nhập bản quyền chưa rõ.
- Cho phép tra cứu offline với nội dung có quyền.

### F07 — Hồ sơ cục bộ
- Chỉ lưu khi người dùng đồng ý.
- Xem, sửa, xuất JSON, nhập JSON và xóa dữ liệu.
- Có thể dùng không lưu hồ sơ.
- Không ghi dữ liệu cá nhân vào log, crash report hoặc Git.
- Thiết kế xóa dữ liệu phải kiểm tra cả bản sao/backup cục bộ.

### F08 — Cài đặt và minh bạch
- Ngôn ngữ, cỡ chữ, giao diện, chính sách dữ liệu.
- Xem phiên bản app, module, phương pháp và nguồn.
- Xem trạng thái offline và dữ liệu đã tải.
- Cảnh báo khi dữ liệu/engine cũ.

## 3. Dữ liệu và riêng tư
- Thu thập tối thiểu, theo mục đích cụ thể.
- Ngày sinh/giờ sinh/tên chỉ thu khi người dùng chọn chức năng yêu cầu.
- Không thu số tài khoản, mật khẩu, mã xác thực hoặc thông tin định danh không cần thiết.
- Không thu ảnh vân tay trong phiên bản đầu.
- Dữ liệu hồ sơ lưu cục bộ; cần đánh giá mã hóa thiết bị và phương án khóa ứng dụng trước khi lưu dữ liệu nhạy cảm.
- Không đồng bộ hoặc gửi dữ liệu ra ngoài nếu chưa có lựa chọn riêng, mô tả rõ dữ liệu, mục đích và bên nhận.

## 4. Kiến trúc đề xuất
- UI layer: HTML/CSS/JS hoặc lớp Android mỏng sau này.
- Domain engines: các hàm thuần, không phụ thuộc UI.
- Data layer: JSON theo phiên bản, metadata nguồn và licence.
- Human Understanding Core: điều phối intake, claim, câu hỏi xác minh và báo cáo.
- Local profile: lưu trên thiết bị theo opt-in.
- Export/import: JSON có schema version.
- Build: ưu tiên công cụ miễn phí và quy trình local; chỉ dùng CI trong hạn mức miễn phí đã xác minh.

## 5. Tiêu chuẩn giao diện cho máy yếu
- Tránh animation nặng, video tự chạy, ảnh nền lớn và nhiều thư viện.
- Mỗi màn hình có một nhiệm vụ chính.
- Nút đủ lớn, chữ đọc được, tương phản tốt.
- Tìm kiếm và tính toán cục bộ không cần mạng.
- Hạn chế tải đồng thời toàn bộ corpus lớn; chia gói dữ liệu theo mô-đun.
- Có trạng thái tải, lỗi, rỗng, offline và chưa hỗ trợ.

## 6. Điều kiện trước APK cá nhân
- Hoàn tất manifest/icon hoặc cấu hình native tương ứng.
- Build tái lập được và ghi phiên bản.
- Kiểm thử cài mới, nâng cấp, gỡ cài đặt, offline, import/export và xóa dữ liệu.
- Kiểm thử trên thiết bị Android mục tiêu.
- Kiểm tra quyền ứng dụng tối thiểu và không có telemetry ngoài ý muốn.
- APK chỉ phát hành cho người dùng sau khi chủ dự án duyệt; không cần đăng cửa hàng.
