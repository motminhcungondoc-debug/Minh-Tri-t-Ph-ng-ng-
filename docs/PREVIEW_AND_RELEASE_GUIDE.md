# Xem giao diện và phát hành Minh Triết

## Xem ngay trên GitHub
Mở thư mục `preview/` trong nhánh `feature/core-platform-and-knowledge-catalog`, chọn `index.html`. GitHub hiển thị mã HTML, không chạy website tương tác như một trang hosting.

## Xem trực tiếp trên máy tính
1. Tải ZIP của nhánh phát triển từ GitHub: mở trang nhánh và chọn **Code → Download ZIP**.
2. Giải nén.
3. Mở thư mục `preview`, mở `index.html` bằng Chrome/Edge/Firefox.
4. Nếu trình duyệt chặn một số tính năng, chạy máy chủ tĩnh trong thư mục dự án: `python -m http.server 8000`, sau đó mở `http://localhost:8000/preview/`.

Không cần cài Node.js hay framework để xem bản giao diện tĩnh.

## Trạng thái
Đây là bản xem trước giao diện, chưa phải ứng dụng sản xuất. Không có đăng nhập thật, cơ sở dữ liệu trực tuyến, thanh toán, webhook, quản trị nội dung hoạt động hoặc đồng bộ thiết bị. Không nhập thông tin ngân hàng hoặc dữ liệu khách hàng vào bản xem trước.

## Triển khai website công khai
Chỉ thực hiện sau khi chủ dự án duyệt việc công khai. Repository hiện được quản lý riêng tư; bật GitHub Pages hoặc hosting có thể làm website hiển thị công khai và cần kiểm tra điều kiện gói dịch vụ, quyền truy cập, dữ liệu và cấu hình bảo mật trước.

## ZIP dự phòng
Sau mỗi mốc đã kiểm tra, tải ZIP của đúng nhánh/commit. Đặt tên có phiên bản và ngày. Giữ ZIP độc lập với GitHub; không xem ZIP cũ là bản sao của các commit mới hơn.
