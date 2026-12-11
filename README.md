# Minh Triết Phương Đông

Nền tảng tri thức phương Đông theo hướng dữ liệu có nguồn gốc, phiên bản, quyền sử dụng và khả năng sao lưu/di chuyển.

## Các điểm vào giao diện
- **Ứng dụng PWA chính:** [minh-triet-phuong-dong/](minh-triet-phuong-dong/) — giao diện ứng dụng nhẹ, đọc dữ liệu chuẩn trong `data/` và mã dùng chung trong `src/`.
- **Thư viện nghiên cứu Hán Nôm:** [preview-site/](preview-site/) — PWA nghiên cứu riêng, có bộ từ điển mẫu và xưởng số hóa văn bản.
- **Bản prototype giao diện:** [preview/index.html](preview/index.html) — bản minh họa UI tĩnh, không phải điểm vào dữ liệu của ứng dụng chính.

GitHub không tự chạy HTML như hosting. Để chạy ứng dụng chính từ thư mục gốc, dùng `python -m http.server 8000` rồi mở `http://localhost:8000/minh-triet-phuong-dong/`. Hướng dẫn phát hành: [docs/PREVIEW_AND_RELEASE_GUIDE.md](docs/PREVIEW_AND_RELEASE_GUIDE.md).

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
- `minh-triet-phuong-dong/`: PWA chính, responsive, đọc `../data/` và `../src/`.
- `preview-site/`: PWA thư viện nghiên cứu Hán Nôm độc lập.
- `preview/`: prototype UI tĩnh.
- `data/`: danh mục tri thức, nguồn, câu hỏi, schema và metadata văn bản.
- `src/`: các engine và lõi xử lý dùng chung.
- `tests/`: kiểm thử tự động cho engine.
- `scripts/`: validator nội dung và PWA.
- `docs/`: kiến trúc, quản trị nội dung, lộ trình và hướng dẫn.
- `api/`: mã nguồn backend và migration nền tảng.
- `admin/`: đặc tả quản trị.
- `backups/`: quy trình sao lưu/phục hồi.

## Chạy ứng dụng chính
Không yêu cầu Node.js hoặc cài thư viện. Từ thư mục gốc repository:
```bash
python -m http.server 8000
```
Mở `http://localhost:8000/minh-triet-phuong-dong/`. Không mở `minh-triet-phuong-dong/index.html` bằng `file://`, vì trình duyệt có thể chặn các yêu cầu đọc JSON trong `data/`.

Các đường dẫn khác khi chạy cùng máy chủ: `http://localhost:8000/preview-site/` (thư viện Hán Nôm) và `http://localhost:8000/preview/` (prototype UI).
