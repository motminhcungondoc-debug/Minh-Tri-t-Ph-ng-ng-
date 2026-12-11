# Vai trò và phân quyền cho các AI/nhóm kiểm tra chéo — 2026-12-11

| Vai trò | Quyền mặc định | Trách nhiệm |
|---|---|---|
| Chủ sở hữu / giám đốc dự án | Phê duyệt phát hành và quyền truy cập | Quyết định cuối cùng |
| Nhóm nguồn và bản quyền | Đọc; tạo nhánh nghiên cứu riêng | Xác minh nguồn, giấy phép, bản chứng và dị bản |
| Nhóm Hán Nôm / văn bản học | Đọc; đề xuất sửa qua nhánh | Phiên chép ngoại giao, chuẩn hóa có nhật ký, phiên âm và dịch |
| Nhóm nghi lễ / lịch sử | Đọc; tạo bài khảo cứu qua nhánh | Đối chiếu thư mục, lịch sử truyền thừa, không tự suy diễn |
| Nhóm sản phẩm / giao diện | Ghi trên nhánh feature; không ghi main | App/web, PWA, responsive, accessibility và hiệu năng |
| Nhóm QA độc lập | Read-only; mở issue | Kiểm thử chức năng, nguồn, quyền, dữ liệu và bảo mật |
| Nhóm phát hành / bảo mật | Ghi nhánh release theo phê duyệt | Kiểm tra diff, secrets, build, deploy và rollback |

## Quy tắc
1. Mỗi nhóm làm trên nhánh riêng; không ghi trực tiếp main.
2. Tác giả thay đổi không tự phê duyệt nghiệm thu thay đổi đó.
3. QA phải có checklist và bằng chứng chạy.
4. Không đưa API keys, mật khẩu, token, dữ liệu riêng tư hoặc hồ sơ pháp lý vào repo hay Notion chung.
5. Mặc định miễn phí; không tạo tài khoản trả phí, API tính phí hoặc dịch vụ phát sinh chi phí.
6. Quyền tối thiểu: read-only cho nghiên cứu/QA; write theo nhánh cho người triển khai; quyền merge/release chỉ chủ sở hữu phê duyệt.
7. Không mời collaborator, tạo tài khoản ngoài, thay đổi quyền repo hoặc chia sẻ nội dung cho bên thứ ba khi chưa có chấp thuận rõ ràng.

## Trạng thái
- Ma trận vai trò và quy tắc phân quyền: ĐÃ SOẠN.
- Tài khoản/nhóm ngoài và lời mời collaborator: CHƯA TẠO — cần chủ sở hữu phê duyệt danh tính và quyền được chia sẻ.
- Kiểm tra chéo: chưa tuyên bố có agent độc lập được cấp tài khoản.
