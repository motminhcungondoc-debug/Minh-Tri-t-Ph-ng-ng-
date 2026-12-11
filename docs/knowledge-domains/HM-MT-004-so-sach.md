# HM-MT-004 — Sớ sách và phần mềm viết sớ

- Mã: HM-MT-004
- Phiên bản: 0.1.0 · 11/12/2026
- Trạng thái: SOURCE_REVIEW / đặc tả nội dung và sản phẩm
- Phạm vi: nghiên cứu sớ, điệp, trạng và công cụ soạn thảo; không tự nhận một mẫu là chuẩn chung.

## 1. Định vị

Sớ sách là một nhóm văn bản nghi lễ có lịch sử, thể thức, ngôn ngữ và mục đích khác nhau tùy truyền thống, cơ sở, vùng miền và thời kỳ. Phần mềm viết sớ phải là công cụ quản lý văn bản có nguồn và biểu mẫu có kiểm soát, không phải máy tự tạo văn bản cổ giả.

Cần phân biệt:
- **Sớ:** tên thể loại hoặc tên gọi cụ thể tùy văn bản/truyền thống.
- **Điệp:** có nhiều loại và chức năng; phải dựa vào bản chứng.
- **Trạng:** văn bản có thể mang thể thức và mục đích khác; không tự gộp với sớ.
- **Văn khấn/văn tế/cáo văn:** các thể loại liên quan nhưng không đồng nghĩa.
- **Mẫu hiện đại:** biểu mẫu được biên soạn cho nhu cầu hiện tại; phải ghi rõ.

## 2. Nghiên cứu thể loại và cấu trúc

Mỗi văn bản phải được xác định từ bản chứng:
- nhan đề trên bản;
- tên gọi trong thư mục;
- truyền thống và mục đích;
- người biên soạn/sao chép;
- niên đại, ấn bản và ký hiệu;
- bố cục và các phần;
- ngôn ngữ/văn tự;
- thuật ngữ, thần danh, địa danh và chức danh;
- quan hệ với văn bản cùng nhóm;
- dị bản và mức độ khác biệt.

Không suy ra bố cục chuẩn chỉ từ một mẫu hiện đại. Nếu chưa có bản chứng, chỉ được tạo hồ sơ metadata hoặc mẫu trống, không viết nội dung giả cổ.

## 3. Quy trình soạn thảo có kiểm soát

1. Người dùng chọn đúng loại văn bản và mục đích.
2. Ứng dụng hiển thị truyền thống, nguồn và giới hạn của mẫu.
3. Người dùng nhập các trường cần thiết; trường nhạy cảm phải giải thích mục đích.
4. Hệ thống kiểm tra ngày tháng, Can Chi/niên hiệu nếu mô-đun đã được xác minh, tên riêng và địa danh.
5. Văn bản được dựng từ mẫu đã duyệt, giữ nguyên các phần cố định và chỉ thay trường cho phép.
6. Hiển thị bản xem trước song song với danh sách dữ liệu đã nhập.
7. Người dùng xác nhận chính tả, vai vế, địa điểm, ngày giờ và nội dung.
8. Xuất PDF/in; lưu phiên bản cục bộ hoặc theo lựa chọn người dùng.
9. Lưu dấu vết mẫu, phiên bản, ngày biên tập và người xác nhận.

Không tự suy đoán pháp danh, chức sắc, thần danh, niên hiệu, ngày giờ hoặc vai vế.

## 4. Mô hình dữ liệu mẫu sớ

- template_id và phiên bản;
- tên mẫu và tên gốc;
- thể loại: sớ/điệp/trạng/văn bản khác;
- truyền thống, cơ sở và vùng miền;
- nguồn/bản chứng;
- quyền sử dụng;
- văn bản cố định;
- placeholder được phép điền;
- kiểu dữ liệu và quy tắc xác thực cho từng placeholder;
- điều kiện hiển thị/ẩn;
- quy tắc xuống dòng, font và bố cục;
- người biên soạn, người hiệu đính;
- ngày duyệt và trạng thái;
- changelog;
- ví dụ dữ liệu giả lập.

## 5. Các chức năng cần phát triển

### Thư viện mẫu
Tìm kiếm theo thể loại, mục đích, truyền thống, ngôn ngữ, nguồn và quyền. Mỗi mẫu có trạng thái rõ: bản chứng, bản phiên âm, bản dịch, mẫu hiện đại hoặc chưa xác minh.

### Trình soạn
- Biểu mẫu nhập theo từng bước.
- Lưu nháp, quay lại sửa, kiểm tra trường bắt buộc.
- Tách nội dung cố định và dữ liệu người dùng.
- Xem trước A4, khổ giấy khác nếu có nhu cầu.
- Chọn font hỗ trợ chữ Hán/Nôm; cảnh báo glyph thiếu.
- Không thay thế ký tự lạ bằng ký tự gần giống một cách âm thầm.

### Kiểm lỗi
- Tên và quan hệ xưng hô.
- Ngày tháng và định dạng lịch.
- Trường Can Chi chỉ bật khi lịch pháp đã kiểm chứng.
- Ký tự thiếu font, dòng tràn, trang trắng, mất chữ.
- Cảnh báo dữ liệu chưa xác nhận.

### Xuất và lưu
- PDF có nhúng font khi giấy phép cho phép.
- Bản văn thuần và metadata nguồn.
- Xuất/nhập dữ liệu cấu trúc.
- Lưu cục bộ mặc định; đồng bộ chỉ khi người dùng chủ động chọn và có chính sách riêng tư phù hợp.

## 6. Giáo trình

**Nhập môn:** nhận diện sớ, điệp, trạng; đọc metadata; hiểu mục đích và bối cảnh.

**Trung cấp:** cấu trúc văn bản, thuật ngữ Hán văn, thể thức trình bày, đối chiếu mẫu.

**Nâng cao:** văn bản học, lịch sử nghi lễ, phiên chép, dịch thuật, thiết kế schema và kiểm soát phiên bản.

## 7. Nguồn nghiên cứu khởi đầu

- Thư viện Khoa học Tổng hợp TP.HCM, *Gia lễ cổ truyền Việt Nam – Hồ Thượng thư gia lễ*, 2018: https://phucvu.thuvientphcm.gov.vn/Item/ItemDetail/761273
- Thư viện DCV Bùi Chu, mục lục *Phong tục Việt Nam xưa và nay* có các mục về văn tế, tang lễ và Thọ Mai Gia Lễ: https://thuviendcv.gpbuichu.org/index.php/thuvien/catalog_product/view/id/4341/
- Thư viện Quốc gia Việt Nam và các bộ sưu tập Hán-Nôm: tra cứu từng nhan đề, bản in, ký hiệu và quyền trước khi sử dụng.
- CBETA và các cơ sở dữ liệu Phật điển có thể là nguồn tra cứu văn bản Phật giáo Hán văn, không phải nguồn chung cho mọi sớ sách: https://cbeta.org/en/

Đây là đầu mối thư mục; cần tiếp tục xác minh từng mẫu cụ thể. Không lấy một bài văn trên website không rõ nguồn làm mẫu chuẩn.

## 8. Giới hạn, quyền và an toàn

- Quyền sử dụng mẫu và quyền của bản dịch/ấn bản phải được kiểm tra riêng.
- Không sao chép nguyên văn từ nguồn không rõ quyền.
- Không tự tạo sớ cổ, giả danh người xưa hoặc gán tác giả không có chứng cứ.
- Không đảm bảo nghi lễ đem lại kết quả siêu nhiên.
- Không dùng dữ liệu khách để huấn luyện hoặc chia sẻ khi chưa có đồng ý hợp lệ.
- Nội dung liên quan nghi lễ đặc thù phải được người có chuyên môn đúng truyền thống duyệt.

## 9. Điều kiện nghiệm thu

- [ ] Có danh mục mẫu, nguồn và trạng thái quyền.
- [ ] Mỗi mẫu có version và người duyệt.
- [ ] Placeholder được định nghĩa và xác thực.
- [ ] Không tự điền dữ liệu nhạy cảm hoặc suy đoán.
- [ ] Font Hán/Nôm và in PDF được kiểm thử.
- [ ] Có dữ liệu giả lập để kiểm thử.
- [ ] Bản xem trước khớp bản xuất.
- [ ] Có quy trình báo lỗi và thu hồi mẫu sai.
