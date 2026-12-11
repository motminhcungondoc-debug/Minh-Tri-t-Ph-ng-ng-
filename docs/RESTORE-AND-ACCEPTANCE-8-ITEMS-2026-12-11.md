# Minh Triết Phương Đông — phục hồi giao diện và nghiệm thu 8 hạng mục
Ngày cập nhật: 2026-12-11
Phạm vi: nhánh `release/public-review-2026-12-11-v2`; không sửa `main`, không bật thanh toán, không phát sinh phí.

## Giao diện và vận hành
- Ứng dụng giữ điều hướng cột dọc trái trên desktop; chuyển thành drawer trên màn hình nhỏ.
- Thanh điều hướng có 14 đích: trang chủ, 27 lĩnh vực, nguồn tư liệu, Can Chi, Thấu hiểu bản thân, Phật Số Học, mệnh lý, khoa nghi, sớ sách, bảng giá, dịch vụ, biên khảo, thư viện Hán Nôm và phòng thiết kế A+B+C.
- Bổ sung trạng thái mục đang xem; công cụ tìm kiếm/dịch và nút cài PWA không chồng lên thanh điều hướng trái.
- Bảng giá được khôi phục trong ứng dụng; trang chủ có liên kết trực tiếp đến bảng giá.
- Website gốc và ứng dụng có manifest/service worker riêng; cập nhật cache version sau thay đổi.
- Repository vẫn private; Render chỉ công khai thư mục đầu ra allowlist. Không bật cổng thanh toán.

## Bảng giá khôi phục
- Không gian tra cứu cơ bản: 0đ.
- Văn khấn Việt hóa: 199.000đ.
- Thư viện khoa nghi phổ thông: 1.990.000đ; quyền truy cập trọn đời trong phạm vi gói và nội dung được cấp quyền.
- Bản Đồ Cải Mệnh (PDF): 199.000–399.000đ.
- Luận giải chuyên sâu đa hệ: 500.000–2.500.000đ.
- Tư vấn chiến lược và đào tạo: 2.000.000–5.000.000đ.
- Khoa nghi chuyên sâu và đại đàn: báo giá riêng.
- Phần mềm viết sớ và gói số hóa: chưa niêm yết.
Các mức trên là bảng giá tham chiếu đã ghi trong hồ sơ dự án; thanh toán trực tuyến chưa được bật và chưa nhận tiền.

## Tám hạng mục — trạng thái trung thực
1. **Corpus Hán/Nôm — CHƯA ĐẠT:** hiện có 12 mục Hán và 5 mục Nôm mẫu. Cần mở rộng theo nguồn, giấy phép và provenance từng mục; không sao chép hàng loạt dữ liệu bên thứ ba.
2. **Tìm kiếm hai từ điển — ĐÃ CÓ MÃ, QA TRÌNH DUYỆT ĐẠT:** hai bộ Hán và Hán-Nôm tách riêng. CI Playwright đã qua các viewport 360/390/412px và 11 màn hình; chưa thay thế kiểm thử thiết bị thật.
3. **Tác phẩm thư pháp có nguồn — CHƯA ĐẠT:** đã có danh mục thể chữ và mẫu hiển thị; chưa có ảnh tác phẩm/nghệ nhân được xác minh nguồn, quyền và ghi công. Không gọi mẫu phông chữ là tác phẩm gốc.
4. **Quy trình dịch — MẪU HÁN VĂN ĐÃ CÓ:** hồ sơ mẫu đi qua metadata, nguyên văn, phiên chép, Hán-Việt, Pinyin khi phù hợp, dịch sát, dịch nghĩa, chú giải và provenance. Chưa có mẫu Nôm hoàn chỉnh từ scan và chuyên gia hiệu đính.
5. **Biên khảo khoa nghi — HỒ SƠ SƠ BỘ:** đã có dossier Thủy Lục chư khoa và nguồn thư mục. Chưa có bản chứng/scan, phiên chép hoàn chỉnh và hiệu đính chuyên môn; không gọi là chuyên khảo hoàn tất.
6. **Âm thanh — CÓ CHUÔNG TỔNG HỢP:** âm thanh được tạo tại thiết bị khi người dùng chủ động bấm; chưa có thư viện bản ghi hoặc audio guide.
7. **Android cấu hình thấp — CHƯA NGHIỆM THU THIẾT BỊ THẬT:** browser emulation trên CI đã qua 360/390/412px, không tràn ngang; chưa đo hiệu năng và offline trên điện thoại Android vật lý.
8. **Kiểm tra chéo/agent — CHƯA CÓ AGENT ĐỘC LẬP:** validator, CI và checklist là kiểm tra tự động; năm vai trò chuyên môn mới là phân vai công việc, chưa được cấu hình thành agent và chưa được cấp quyền repository.

## Cổng nghiệm thu
- Build public phải chạy `scripts/build-public-site.mjs`.
- Kiểm tra nội dung, nguồn và quyền: `scripts/validate-content.mjs`.
- Kiểm tra bản PWA nghiên cứu: `scripts/validate-preview.mjs`.
- Kiểm tra đầu ra public, giá, điều hướng, PWA và ranh giới riêng tư: `scripts/validate-public-site.mjs`.
- Mọi báo cáo phải tách rõ mã đã có, CI đã chạy, thiết bị thật đã thử, nội dung đã kiểm chứng và phần còn thiếu.
