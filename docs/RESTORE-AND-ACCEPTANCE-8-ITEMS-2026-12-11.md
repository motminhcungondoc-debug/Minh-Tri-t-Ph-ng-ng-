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

## Bảng giá đã được chủ dự án xác nhận

- **Xem trước công khai:** 0đ; cho đọc thử vài trang đầu và xem danh mục/tư liệu công khai.
- **Thư viện văn khấn Việt hóa:** 200.000đ, quyền truy cập trọn đời trong phạm vi thư viện được cấp.
- **Thư viện khoa nghi phổ thông:** 1.990.000đ, quyền truy cập trọn đời trong phạm vi danh mục và truyền bản được công bố.
- **Phong thủy cơ bản:** 1.000.000–2.000.000đ.
- **Phong thủy chuyên sâu/khảo sát:** 2.000.000–5.000.000đ; đi lại, đo đạc hoặc nhân sự thực địa nếu có được báo riêng.
- **Tử Vi, Bát Tự, Thần số học, Phật Số Học, Duyên Khởi Số Học, sinh trắc học dấu vân tay:** 500.000–2.000.000đ theo hồ sơ và phạm vi đã xác nhận.
- **Khoa cúng trực tiếp:** từ 1.000.000đ; đi lại, lễ vật, địa điểm và nhân sự tính riêng theo thực tế.
- **Khoa nghi chuyên sâu/đại đàn:** Dẫn đàn giải oan kết, Mông Sơn, Du già và nghi thức quy mô lớn báo giá riêng.
- **Phần mềm viết sớ, dịch Hán-Nôm và gói số hóa:** chưa có giá được chủ dự án chốt.
- **Liên hệ:** Zalo 0988 559 9920.

**Cơ chế truy cập:** dự kiến cho đọc thử vài trang đầu, sau đó mở khóa bằng QR. Hiện chưa cấu hình QR, chưa bật thanh toán và chưa nhận tiền. Không tạo QR/tài khoản nhận tiền hoặc tự ý mở cổng thanh toán.

**Các mức từng xuất hiện trong bản nháp nhưng không được chủ dự án duyệt và không được công bố:** 199.000đ cho thư viện văn khấn; 200.000đ/năm cho thư viện khoa nghi; Bản Đồ Cải Mệnh 199.000–399.000đ; hồ sơ đa hệ 500.000–2.500.000đ; tư vấn chiến lược/đào tạo 2.000.000–5.000.000đ. Các mức này phải được loại khỏi giao diện và tài liệu báo giá.

## Tám hạng mục — trạng thái trung thực
1. **Corpus Hán/Nôm — MỘT PHẦN:** có 1.012 mục Hán lõi dựa trên Unihan UCD 18.0.0 và 5 mục Nôm mẫu. Đây chưa phải corpus toàn diện; cần mở rộng có chọn lọc, giữ nguồn, giấy phép và hiệu đính.
2. **Tìm kiếm hai từ điển — ĐÃ CÓ MÃ, QA ĐANG KIỂM LẠI:** Hán và Hán-Nôm được tách riêng; mobile Playwright đã phát hiện lỗi lớp phủ thanh điều hướng, đã sửa z-index và cần chạy lại CI trước nghiệm thu. CI không thay thế kiểm thử điện thoại thật.
3. **Thư pháp có nguồn — ĐÃ CÓ HỒ SƠ MẪU:** hai hồ sơ The Met: 64049 là bản thác Thiên Tự Văn; 51869 là tác phẩm Thảo thư (Caoshu) theo phong cách Hoài Tố. Ảnh chỉ hiện khi API xác nhận isPublicDomain=true; không gán tác giả sai và chưa phải thư viện thư pháp hoàn chỉnh.
4. **Quy trình dịch — CÓ MẪU HÁN VÀ NÔM:** mẫu Hán 8 chữ và mẫu Nôm cấp từ 𡗶 có metadata, nguồn, các lớp xử lý và giới hạn. Chưa phải bản dịch toàn văn hoặc ấn bản đã được chuyên gia nghiệm thu.
5. **Biên khảo khoa nghi — CÓ CHUYÊN KHẢO THƯ MỤC:** dossier Thủy Lục chư khoa ghi nhận 7 đầu mối/bản chứng. Chưa có đủ scan được cấp quyền, phiên chép ngoại giao, đối chiếu dị bản và bộ máy phê bình.
6. **Âm thanh — CÓ CHUÔNG TỔNG HỢP:** phát tại thiết bị khi người dùng chủ động bấm; chưa có thư viện bản ghi nghi lễ hoặc audio guide được cấp quyền.
7. **Android cấu hình thấp — CHƯA NGHIỆM THU THIẾT BỊ THẬT:** có PWA, manifest và service worker riêng; CI browser emulation chưa thay thế đo hiệu năng, cài đặt và offline trên điện thoại Android vật lý. Đây không phải APK Android gốc.
8. **Kiểm tra chéo/agent — CÓ QUY TRÌNH, CHƯA CÓ AGENT ĐỘC LẬP:** có validator, CI và ma trận vai trò chuyên môn; chưa cấu hình các agent độc lập, chưa mời collaborator và chưa cấp quyền repository.

## Cổng nghiệm thu
- Build public phải chạy `scripts/build-public-site.mjs`.
- Kiểm tra nội dung, nguồn và quyền: `scripts/validate-content.mjs`.
- Kiểm tra bản PWA nghiên cứu: `scripts/validate-preview.mjs`.
- Kiểm tra đầu ra public, giá, điều hướng, PWA và ranh giới riêng tư: `scripts/validate-public-site.mjs`.
- Mọi báo cáo phải tách rõ mã đã có, CI đã chạy, thiết bị thật đã thử, nội dung đã kiểm chứng và phần còn thiếu.

## Cập nhật triển khai — 2026-12-11
- Ứng dụng có điều hướng cột dọc trái với 14 đích; màn hình nhỏ chuyển sang điều hướng phù hợp.
- Website công khai và ứng dụng web/PWA dùng manifest/service worker riêng; public Render chỉ nhận đầu ra allowlist `dist-public`; repository vẫn private.
- Trang giới thiệu có sáu bộ ngôn ngữ Việt, Anh, Pháp, Nhật, Trung giản thể và Trung phồn thể. Bản dịch chuyên ngành vẫn cần người hiệu đính; ứng dụng chuyên sâu hiện chủ yếu tiếng Việt.
- Bảng giá đã được khôi phục theo đúng mức chủ dự án duyệt trong cả app và landing; không có thanh toán QR đang hoạt động.
- PWA không đồng nghĩa APK Android gốc. Nghiệm thu thiết bị thật vẫn còn thiếu.
