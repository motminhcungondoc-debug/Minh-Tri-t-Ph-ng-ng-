# HM-MT-002 — Thư viện văn khấn

- Mã: HM-MT-002
- Phiên bản: 0.1.0 · 11/12/2026
- Trạng thái: SOURCE_REVIEW / khung nội dung biên khảo
- Phạm vi: thư viện văn khấn và lời văn nghi lễ theo dịp, cộng đồng, vùng miền và nguồn.
- Nguyên tắc: văn khấn mới phải ghi là biên soạn mới; không gán cho cổ thư hoặc tôn giáo nếu không có chứng cứ.

## 1. Mục tiêu và định nghĩa

Thư viện văn khấn là hệ thống tra cứu các bài văn dùng trong một số thực hành thờ cúng, tưởng niệm và nghi lễ gia đình/cộng đồng. Đây không phải một “bộ văn khấn chuẩn quốc gia” và không thể thay thế quy định riêng của chùa, đền, phủ, dòng họ hay địa phương.

Một bài văn khấn có thể là:
- bản văn cổ có bản chứng;
- bản dịch hoặc phiên âm từ một văn bản cổ;
- bản được biên soạn trong một cộng đồng cụ thể;
- bản phổ thông được biên tập lại;
- mẫu điền thông tin do Minh Triết Phương Đông biên soạn.

Các loại này phải được gắn nhãn riêng.

## 2. Phân loại thư viện

1. **Gia tiên và dòng họ:** cáo yết, giỗ chạp, lễ tiết, tưởng niệm, tạ mộ.
2. **Lễ tiết trong năm:** Tết, rằm, mồng một, Thanh minh và các dịp địa phương.
3. **Vòng đời:** cưới hỏi, mừng thọ, tang ma, tưởng niệm.
4. **Nhà cửa và sinh kế:** động thổ, nhập trạch, sửa chữa, khai trương; phải ghi rõ đây là phong tục tham khảo.
5. **Cơ sở tôn giáo/tín ngưỡng:** chùa, đền, phủ, miếu; chỉ đưa bài cụ thể khi có nguồn và sự đồng thuận phù hợp.
6. **Văn bản nghiên cứu:** bản Hán/Nôm, văn tế, cáo văn, điệp, sớ và các thể loại liên quan; không gọi tất cả là “văn khấn”.

## 3. Cấu trúc một hồ sơ bài văn

| Trường | Nội dung |
|---|---|
| ID | Mã cố định |
| Tên bài | Tên gốc và tên biên tập tách riêng |
| Nhóm nghi lễ | Gia tiên, lễ tiết, vòng đời, nhà cửa, chùa/đền/phủ |
| Truyền thống | Ghi rõ cộng đồng hoặc cơ sở sử dụng |
| Vùng miền | Chỉ ghi khi có chứng cứ |
| Mục đích | Nêu chức năng được nguồn xác nhận |
| Nguồn | Sách, bản in, bản chép, biểu ghi hoặc người cung cấp |
| Niên đại | Niên đại văn bản/ấn bản; không suy đoán |
| Ngôn ngữ | Quốc ngữ, Hán văn, Nôm, hỗn hợp |
| Tình trạng văn bản | Nguyên văn, phiên âm, dịch, biên soạn mới |
| Trường điền | Họ tên, quan hệ, địa điểm, ngày tháng… nếu thực sự cần |
| Hướng dẫn đọc | Cách sử dụng được nguồn hoặc cơ sở xác nhận |
| Dị bản | Các phiên bản song song |
| Quyền | Quyền trích dẫn, sao chép, phân phối, thương mại |
| Biên tập | Người soạn, người rà soát, ngày và phiên bản |

## 4. Chuẩn biên tập văn khấn mới

Một mẫu biên soạn mới cần:
- ghi rõ “bản tham khảo do Minh Triết Phương Đông biên soạn”;
- không giả cổ, không thêm chữ Hán để tạo vẻ cổ kính nếu không có văn bản nguồn;
- dùng tiếng Việt sáng rõ, tôn trọng tín ngưỡng và tránh lời lẽ đe dọa;
- không hứa hẹn cầu khấn sẽ chữa bệnh, đổi vận, bảo đảm tài lộc hay giải quyết vấn đề pháp lý;
- không bắt người dùng cung cấp thông tin không cần thiết;
- có phần giải thích mục đích, cách điền và những mục có thể bỏ trống;
- cho phép người dùng sửa nội dung phù hợp tập tục gia đình;
- không gán một mẫu dùng chung cho mọi tôn giáo hoặc cộng đồng.

## 5. Quy trình xuất bản

1. Xác định nhu cầu và nhóm nghi lễ.
2. Tìm nguồn sơ cấp/thư viện hoặc xác nhận với cộng đồng liên quan.
3. Ghi metadata, ấn bản, người biên soạn, vùng miền và quyền.
4. Đối chiếu ít nhất một nguồn độc lập nếu có tranh luận về tên gọi/thể thức.
5. Nếu dịch Hán Nôm, áp dụng pipeline HM-MT-003.
6. Nếu biên soạn mới, lưu bản nháp, căn cứ lựa chọn từ ngữ và người duyệt.
7. Rà soát nội dung nhạy cảm, tính tôn trọng và nguy cơ gây áp lực.
8. Kiểm tra mẫu điền, lỗi tên/ngày/địa danh và bản in.
9. Công bố đúng trạng thái: nguồn đã xác minh, bản tham khảo, hoặc bản biên soạn mới.

## 6. Trải nghiệm ứng dụng

- Bộ lọc theo dịp, truyền thống, vùng miền, ngôn ngữ và trạng thái nguồn.
- Thẻ nội dung thể hiện rõ: cổ văn bản chứng / bản dịch / bản tham khảo / bản mới biên soạn.
- Mẫu điền thông tin có xem trước; mặc định không lưu thông tin cá nhân.
- Chức năng sửa tên, ngày, vai vế trước khi in.
- Cảnh báo khi người dùng chưa xác nhận dữ liệu.
- Nút báo lỗi nguồn hoặc gửi đề nghị hiệu đính.
- Liên kết tới văn bản gốc và tài liệu liên quan.

## 7. Lộ trình học

**Nhập môn:** khái niệm văn khấn, văn tế, sớ, điệp; phong tục và bối cảnh sử dụng.

**Trung cấp:** cấu trúc xưng lễ, danh xưng, quan hệ thân tộc, niên lịch, địa danh; đối chiếu các bản.

**Nâng cao:** văn bản học, ngôn ngữ nghi lễ, lịch sử phong tục, đạo đức biên soạn và quyền tác giả.

## 8. Nguồn tham khảo ban đầu

- Thư viện Trường Đại học Văn hóa Hà Nội, biểu ghi *Phong tục thờ cúng trong gia đình Việt Nam*, Toan Ánh, NXB Văn hóa Dân tộc, 1996: https://search.huc.edu.vn/Record/.b10035114
- Thư viện Khoa học Tổng hợp TP.HCM, biểu ghi *Gia lễ cổ truyền Việt Nam – Hồ Thượng thư gia lễ*, NXB Văn học, 2018: https://phucvu.thuvientphcm.gov.vn/Item/ItemDetail/761273
- Thư viện DCV Bùi Chu, biểu ghi mục lục *Phong tục Việt Nam xưa và nay*: https://thuviendcv.gpbuichu.org/index.php/thuvien/catalog_product/view/id/4341/
- Hồ sơ Thọ Mai Gia Lễ cần đối chiếu ấn bản và bản chứng cụ thể; trang giới thiệu thứ cấp không thay thế kiểm tra văn bản gốc.

Các biểu ghi trên giúp xác định tài liệu và phạm vi chủ đề, không tự động cấp quyền sao chép toàn văn.

## 9. Giới hạn và điều kiện nghiệm thu

- Không khẳng định một bài là cổ nếu chưa có bản chứng.
- Không gọi bài do dự án viết là văn bản truyền thống.
- Không trộn văn khấn gia tiên, nghi lễ Phật giáo và tín ngưỡng Tứ phủ.
- Không biến nội dung tham khảo thành mệnh lệnh bắt buộc.
- Không dùng nỗi sợ, tang chế hoặc bệnh tật để bán dịch vụ.

Nghiệm thu khi: mỗi bài có nguồn/trạng thái; mẫu mới ghi rõ tác giả; trường dữ liệu được kiểm tra; nội dung được rà soát theo truyền thống; quyền sử dụng rõ; in/xuất không làm mất thông tin nguồn.
