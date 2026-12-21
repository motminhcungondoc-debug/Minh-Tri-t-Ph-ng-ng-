# Phật Số Học — phương pháp và engine v0.1

Ngày: 21/12/2026  
Trạng thái: **DRAFT — nội bộ — chưa thẩm định độc lập — chưa nghiệm thu production**

## 1. Kết luận học thuật bắt buộc

“Phật Số Học” trong dự án là một sản phẩm biên soạn hiện đại, kết hợp dữ liệu chữ số, một số biểu tượng số học truyền thống và câu hỏi tự quán. Không được tuyên bố đây là một hệ thống số học cổ điển thống nhất đã được kinh điển Phật giáo xác lập.

Ba lớp phải tách riêng:

1. **Phép tính dữ liệu ngày sinh:** đếm chữ số và tổng chữ số theo ngày Gregorian. Đây là phép toán mô tả đầu vào, không có bằng chứng dự báo tính cách hoặc số phận.
2. **Lạc Thư:** một sơ đồ biểu tượng số học truyền thống Trung Hoa. Không phải giáo lý Phật giáo và không được gộp vào phép tính ngày sinh như một chân lý khoa học.
3. **Giáo lý Phật học có cấu trúc số:** Tứ Diệu Đế, Ngũ Uẩn, Thập Nhị Nhân Duyên, Thất Giác Chi, 37 Phẩm Trợ Đạo... là các nhóm pháp trong những văn bản/truyền thống cụ thể. Chúng không phải công thức ngày sinh.

Pythagoras, Chaldean, Tử Vi, Bát Tự và các trường phái Phong thủy phải có sản phẩm, phương pháp, dữ liệu và test riêng. Không cộng chéo hoặc lấy kết quả của hệ này làm đầu vào mặc định cho hệ khác.

## 2. Engine v0.1 hiện có

Tệp triển khai: `src/phat-so-hoc/engine.js`  
Bộ kiểm thử: `tests/phat-so-hoc/engine.test.cjs`

### 2.1 Chuẩn hóa đầu vào

- Nhận ngày dạng `YYYY-MM-DD`.
- Xác minh ngày Gregorian thực tế, kể cả năm nhuận.
- Phiên bản 0.1 chỉ hỗ trợ từ năm 1583 trở đi.
- Không tự đổi lịch âm, múi giờ, tiết khí hoặc Can Chi.
- Không tự điền giờ sinh hoặc địa điểm sinh.

### 2.2 Phép đếm chữ số

- Chuỗi gốc: `YYYYMMDD`.
- Tính tổng chữ số, tổng rút gọn về 1–9 và tần suất từng chữ số 0–9.
- Số 0 được báo riêng; không tự gán ý nghĩa biểu tượng.
- Không giữ “số chủ đạo 11/22/33” trong engine này. Nếu cần nghiên cứu Pythagoras, phải chạy module Pythagoras riêng với quy tắc riêng.
- Mọi kết quả phải hiển thị dữ liệu gốc để khách tự kiểm tra.

### 2.3 Lạc Thư

Bố cục cố định của engine:

`4 9 2 / 3 5 7 / 8 1 6`

- Mỗi ô hiển thị số Lạc Thư và tần suất chữ số tương ứng trong ngày nhập.
- Chữ số 0 không đặt vào ô 1–9.
- Test bất biến: mỗi hàng, mỗi cột và hai đường chéo của bố cục đều có tổng 15.
- Đây chỉ là phép hiển thị theo quy ước đã chọn; không dự báo sức khỏe, tiền bạc, tình duyên, nghề nghiệp hoặc tuổi thọ.
- Nếu sau này khảo cứu có trường phái bố cục khác, tạo version/variant mới, không sửa ngầm kết quả cũ.

## 3. 12 trục quán chiếu — không phải “12 căn cơ” kinh điển

Dự án đang thử nghiệm 12 trục tự đánh giá:

1. Chánh niệm
2. Từ bi
3. Trí tuệ
4. Tinh tấn
5. Nhẫn nại
6. Tự điều chỉnh
7. Học hỏi
8. Phụng sự
9. Kết nối
10. Cân bằng
11. Trách nhiệm
12. Chuyển hóa

Đây là taxonomy phản tư do dự án thiết kế. Không được gọi là 12 căn cơ do Đức Phật thuyết, không đồng nhất với 12 xứ hoặc 12 nhân duyên.

### Quy tắc chấm

- Người dùng tự đánh giá từng câu theo thang 1–5.
- Cần ít nhất 8/12 câu trả lời mới hiển thị ba chủ đề có điểm cao nhất.
- Kết quả là mô tả câu trả lời tại thời điểm đó, không phải phẩm chất cố định.
- Không suy điểm từ ngày sinh, tên, giới tính, vân tay, chỉ tay hoặc nhân tướng.
- Nếu điểm cao nhất đồng hạng, hiển thị trạng thái cân bằng/đồng hạng, không tự gán một nhóm “chính”.

## 4. Định dạng báo cáo

Báo cáo khách hàng chỉ gồm:

- Ngày nhập và quy tắc tính.
- Dãy chữ số và phép tính có thể kiểm tra lại.
- Bảng tần suất chữ số.
- Sơ đồ Lạc Thư theo đúng bố cục/version.
- Kết quả tự đánh giá 12 trục nếu khách tự trả lời đủ số câu.
- Câu hỏi phản tư và gợi ý hành động do người dùng lựa chọn.
- Giới hạn phương pháp.

Không được có:

- Dự báo số phận, tai họa, bệnh tật, tuổi thọ, hôn nhân, sinh con hoặc thành công tài chính.
- Chẩn đoán tâm lý/y tế, kết luận IQ, năng lực nghề nghiệp hoặc phẩm chất đạo đức.
- Khẳng định khách “thiếu số” nên gặp xui hoặc phải mua dịch vụ.
- Dẫn nguồn, URL, mã nguồn tham khảo, dữ liệu nghiên cứu nội bộ hoặc thông tin quyền sử dụng trên giao diện khách.
- Nội dung giả danh kinh điển hoặc gán lời hiện đại cho Đức Phật.

## 5. Cổng kiểm thử bắt buộc

Engine hiện có test cho:

- Ngày hợp lệ, ngày sai, năm nhuận, định dạng đầu vào.
- Tổng chữ số, tổng rút gọn, tần suất và số 0.
- Bố cục Lạc Thư và bất biến tổng 15.
- 12 ID trục duy nhất.
- Thiếu câu trả lời dưới 8/12.
- Giá trị ngoài thang 1–5.
- Kết quả báo cáo luôn đánh dấu `no_prediction=true`.

Cần bổ sung trước production:

- Bộ test độc lập do người khác viết, không dùng lại logic của engine làm oracle.
- Golden test cho các ngày biên, năm nhuận, số 0 nhiều và ngày có số lặp.
- Kiểm tra giao diện di động, in/PDF, xuất dữ liệu và xóa dữ liệu.
- Kiểm tra quyền riêng tư và khả năng xóa dữ liệu cục bộ.
- Review chuyên môn Phật học về cách dùng thuật ngữ; review riêng về lịch sử Lạc Thư.
- Review pháp lý về quyền sử dụng mọi văn bản, hình ảnh và bản dịch.

## 6. Trạng thái nghiệm thu

- Engine v0.1: đã viết, chờ CI xác nhận trên nhánh tích hợp.
- 12 trục: có API và bảng hỏi tự đánh giá; chưa phải mô hình tâm lý được thẩm định.
- Phương pháp Phật học: các khối nội dung còn ở trạng thái cần chuyên gia độc lập thẩm định.
- Quyền nguồn: provenance giữ nội bộ; chưa cho phép sao chép bản dịch có bản quyền.
- Production: **chưa được nghiệm thu**.

Không được thay trạng thái trên bằng “đã hoàn thành” chỉ vì unit test xanh.
