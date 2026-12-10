# Lộ trình xây engine tri thức có thể tính và kiểm chứng

Phiên bản: 0.1.0  
Ngày: 10/12/2026  
Mục tiêu: ưu tiên độ đúng, khả năng tái lập, quyền sử dụng rõ ràng và chạy cục bộ trên Android cấu hình thấp.

## 1. Quy tắc nghiệm thu bắt buộc cho mọi engine

Một mục chỉ được chuyển sang trạng thái "đã triển khai" khi có đủ:
1. Định nghĩa chính xác phương pháp và trường phái; không trộn quy tắc giữa các phái.
2. Nguồn sơ cấp hoặc tài liệu kỹ thuật đáng tin; ghi tác giả, phiên bản, trang/mục và quyền sử dụng.
3. Đầu vào/đầu ra, đơn vị, múi giờ, lịch, quy ước biên, xử lý dữ liệu thiếu và ngoại lệ.
4. Mã nguồn chạy được, không chỉ là registry hoặc mô tả.
5. Bộ test chuẩn độc lập: ca chuẩn, ca biên, ca sai, đối chiếu bảng/ấn bản khác.
6. Nhật ký giải thích phép tính để có thể tái lập kết quả.
7. Giới hạn rõ ràng; không chuyển kết quả truyền thống thành sự thật khoa học hoặc kết luận về tính cách.
8. Review độc lập trước khi gắn nhãn hoàn tất.

## 2. Thứ tự phụ thuộc

### Nền lịch pháp
A. JDN và lịch Gregory — có một phần trong engine Can Chi ngày/giờ v0.1.0.  
B. Âm lịch Việt Nam: điểm sóc, trung khí, tháng nhuận, múi giờ UTC+7; đối chiếu bảng HKO và nguồn lịch Việt Nam.  
C. 24 tiết khí và thời điểm chuyển tiết; lưu rõ độ chính xác và sai số.  
D. Can Chi năm/tháng/ngày/giờ, tách chính sách Tết/Lập Xuân và giờ Tý.  
E. Sau A–D mới được mở Bát Tự/Tứ Trụ.

### Các hệ thống luận giải
F. Tử Vi Đẩu Số: chọn trường phái, quy tắc an cung/an sao, lịch nhuận, giờ sinh và bộ ví dụ chuẩn trước khi viết engine.  
G. Bát Trạch: cung phi, năm biên, quy ước giới tính/trường phái, bảng phương vị và test độc lập.  
H. Huyền Không: vận bàn, hướng sơn/hướng thủy, phân độ la bàn, vận thời gian và quy tắc từng phái.  
I. Thần số học Pythagoras/Chaldean: tách hai hệ; công khai bảng quy đổi chữ, xử lý dấu tiếng Việt, tên khai sinh/tên đang dùng, số chủ và quy tắc rút gọn.  
J. Phật Số Học và Duyên Khởi Số Học: phương pháp do dự án định nghĩa; không giả làm kinh điển có sẵn. Mọi công thức phải được người dùng duyệt, có phiên bản, ví dụ và giới hạn.  
K. Bói Kiều: chưa bật rút câu cho tới khi có corpus một ấn bản cụ thể, đủ 3.254 câu, kiểm đếm tự động, đối chiếu ảnh scan và quyền tái sử dụng. Quy trình rút câu phải được phân biệt theo truyền thống/biến thể có nguồn.  
L. Bói bài Tây: engine xào/rút 52 lá có thể kiểm thử riêng; ý nghĩa lá và trải bài phải gắn trường phái, tài liệu và phiên bản, không trộn nghĩa.  
M. Sinh trắc dấu vân tay: chỉ module giáo dục về vân da và quyền riêng tư; không tạo bộ máy đo trí thông minh, nhân cách hoặc nghề nghiệp từ vân tay.

### Văn bản và nghi lễ
N. Khoa nghi, văn khấn, sớ sách: mỗi văn bản là một edition riêng; nguyên bản/phiên âm/dịch nghĩa/chú giải tách lớp. Ghi rõ tác giả, người biên soạn, người chép, người dịch, người chú giải và truyền thừa khi có chứng cứ. Chỉ gọi là tăng/ni/tu sĩ khi nguồn xác nhận danh tính và vai trò.  
O. Không đưa toàn văn vào app khi chưa kiểm tra quyền của đúng bản scan, bản phiên âm, bản dịch và phần chú giải.

### Tâm lý, nhân cách và triết học
P. Phỏng vấn thích ứng hiện tại là tự phản ánh, không phải test chuẩn hóa.  
Q. Chỉ đưa thang đo tâm lý vào khi đã kiểm tra quyền, dịch/thích nghi văn hóa, pilot, độ tin cậy, độ giá trị và mục đích sử dụng.  
R. Triết học và minh triết là lớp đặt câu hỏi, giải nghĩa và chiêm nghiệm; không gắn điểm số hoặc chẩn đoán.

## 3. Chuẩn kết nối Human Understanding Core

Mỗi adapter chỉ được gửi claim theo hợp đồng chung:
- loại claim: tự khai báo / kết quả tính / nghiên cứu / truyền thống / giả thuyết / chiêm nghiệm;
- domain, method, school và method_version;
- input refs, source refs, assumptions, calculation trace;
- limitations, confidence basis, questions to verify;
- user feedback state.

Không cộng các phương pháp thành một "điểm đúng về con người". Các kết quả khác trường phái phải được hiển thị cạnh nhau và giải thích vì sao khác.

## 4. Kiến trúc thiết bị và chi phí

- Ưu tiên engine JavaScript thuần, chạy cục bộ; không yêu cầu backend cho phép tính cá nhân.
- Lưu dữ liệu người dùng trên thiết bị theo lựa chọn rõ ràng; xuất/nhập JSON. SQLite chỉ dùng khi thực sự cần.
- Không gửi ngày sinh, giờ sinh, tên hoặc câu trả lời lên máy chủ mặc định.
- Không dùng Supabase, API trả phí, mô hình thuê bao hoặc dịch vụ yêu cầu thẻ.
- Mục tiêu phát hành cá nhân: APK Android cài trực tiếp (sideload) hoặc PWA cài từ trình duyệt. Không yêu cầu App Store/Google Play.
- APK có thể build bằng GitHub Actions trong hạn mức miễn phí hiện có nếu còn quota; không cam kết miễn phí vượt hạn mức. Không công khai repository riêng tư chỉ để có hosting.
- Chưa tạo workflow build APK hoặc phát hành cho đến khi phần lõi và kiểm thử đạt.

## 5. Trạng thái hiện tại
- Can Chi ngày/giờ v0.1.0: engine cục bộ đã có, 17 kiểm tra hành vi trực tiếp đạt; Node test suite chưa chạy trên checkout thật.
- Âm lịch Việt Nam, tiết khí, Can Chi năm/tháng: chưa có engine trong dự án.
- Tử Vi, Bát Tự, Bát Trạch, Huyền Không, số học, Phật Số Học, Duyên Khởi Số Học, Bói Kiều và Bói bài Tây: chưa có engine hoàn chỉnh.
- Human Understanding Core có intake và bộ điều phối claim, nhưng chưa có adapter luận giải chuyên môn hoạt động.
- PWA có giao diện công cụ Can Chi; chưa được host HTTPS, chưa xác nhận cài đặt/offline thực tế trên Android. Manifest hiện thiếu icon cài đặt chuẩn.
