# Minh Triết Phương Đông

Nền tảng tri thức phương Đông theo hướng dữ liệu có nguồn gốc, phiên bản, quyền sử dụng và khả năng sao lưu/di chuyển.

## Xem giao diện mẫu
Mở [preview/index.html](preview/index.html) để xem mã giao diện. GitHub không chạy HTML như hosting; tải ZIP về, giải nén và mở file này bằng trình duyệt. Hướng dẫn: [docs/PREVIEW_AND_RELEASE_GUIDE.md](docs/PREVIEW_AND_RELEASE_GUIDE.md).

## Tình trạng dự án
- Giao diện preview tĩnh: đã có.
- Danh mục tri thức và registry thuật toán: mới là khung dữ liệu/định hướng, chưa phải kho toàn văn hay máy tính hoàn chỉnh.
- Backend tạo đơn/webhook: mã nguồn nền tảng, chưa triển khai và chưa kiểm thử giao dịch thật.
- Đăng ký/đăng nhập, database trực tuyến, trang quản trị hoạt động, thanh toán và đồng bộ: chưa hoàn thành.
- Không có dữ liệu ngân hàng hoặc bí mật triển khai trong repository.

## Nguyên tắc
- Giữ bản gốc bất biến; mọi hiệu đính là phiên bản mới.
- Ghi nguồn, truyền bản, giấy phép và phạm vi sử dụng.
- Không sao chép nội dung/phần mềm/cơ sở dữ liệu của bên thứ ba khi chưa xác định quyền.
- Tách riêng quyền Văn khấn và Khoa nghi.
- Ưu tiên công cụ miễn phí, mã nguồn và dữ liệu có thể xuất/di chuyển.
- Không công khai website hay triển khai dịch vụ trước khi chủ dự án duyệt.

## Cấu trúc
- `preview/`: giao diện xem trước tĩnh.
- `docs/`: kiến trúc, quản trị nội dung, lộ trình và hướng dẫn.
- `data/`: danh mục tri thức, nguồn và thuật toán.
- `api/`: mã nguồn backend và migration nền tảng.
- `admin/`: đặc tả quản trị.
- `backups/`: quy trình sao lưu/phục hồi.

## Bản xem trước
Không yêu cầu Node.js. Trên máy tính có thể mở `preview/index.html` trực tiếp. Nếu muốn chạy máy chủ tĩnh từ thư mục gốc:
```bash
python -m http.server 8000
```
Sau đó mở `http://localhost:8000/preview/`.
