# PHONG THỦY — HỒ SƠ SẢN PHẨM, QUY TRÌNH KHẢO SÁT VÀ CHUẨN NỘI DUNG
**Phiên bản:** 0.1 · 21/12/2026  
**Phân loại:** Tài liệu sản phẩm nội bộ — cần phản biện chuyên môn trước khi công bố  
**Ứng dụng:** `/phong-thuy/`

## 1. Mục tiêu sản phẩm

Phong Thủy là một ứng dụng khảo sát và quản lý hồ sơ không gian độc lập, phục vụ ba nhóm:
- Gia chủ/người mua hoặc thuê nhà: hiểu hiện trạng, lưu thông tin căn nhà, xem các phương án và biết điểm nào cần hỏi chuyên gia.
- Người hành nghề: quản lý nhiều khách hàng, khảo sát tại hiện trường, ghi nhận phương hướng/mặt bằng, áp dụng trường phái đã chọn, tạo báo cáo và theo dõi bàn giao.
- Học viên/giảng viên: học phương pháp, luyện đo đạc, phân tích ca mô phỏng và nhận phản hồi theo rubric.

Sản phẩm không được biến thành công cụ phán cát-hung tự động, không hù dọa gia chủ, không ép mua vật phẩm hoặc dịch vụ.

## 2. Các phân hệ chức năng

### 2.1 Hồ sơ gia chủ và bất động sản
- Một người có thể tạo nhiều hồ sơ nhà/đất; mỗi hồ sơ có loại hình, số tầng, diện tích, năm xây/sửa, mục tiêu khảo sát và ghi chú.
- Hồ sơ có trạng thái: nháp, thiếu dữ liệu, đang khảo sát, đang phân tích, chờ phản biện, bàn giao, đóng.
- Dữ liệu tối thiểu; không yêu cầu địa chỉ chính xác, giấy tờ sở hữu hoặc thông tin cá nhân nếu không cần.
- Tách dữ liệu chủ nhà, người sử dụng thường xuyên và người đại diện; không mặc định người đứng tên là người duy nhất quyết định bố trí không gian.

### 2.2 Mặt bằng và mô hình không gian
- Tạo nhiều tầng; nhập kích thước và đơn vị; xác định hướng Bắc tham chiếu.
- Đánh dấu cửa chính/cửa phụ, cửa sổ, ban công, cầu thang, giếng trời, bếp, giường, bàn thờ, vệ sinh, hệ thống kỹ thuật.
- Gắn ảnh hiện trạng theo từng vị trí; ảnh chỉ được lưu khi có đồng ý rõ ràng.
- Bản vẽ có lưới tỷ lệ, thước đo, chú giải, lịch sử chỉnh sửa và người nhập.
- Mô hình 3D phải được dựng từ dữ liệu mặt bằng, có thể xoay, đổi tầng, ẩn/hiện lớp và xem lại số đo. Không gọi mô hình minh họa là bản vẽ đo đạc.

### 2.3 Phương hướng và thiết bị đo
- Phân biệt hướng nhà, hướng cửa, hướng tọa, hướng ban công, hướng đất và hướng từng khu vực.
- Ghi phương pháp đo, thiết bị, ngày giờ, vị trí đứng, người đo, số lần đo và độ lệch giữa các lần.
- Phân biệt Bắc từ và Bắc thực; không tự chuyển đổi khi không có tọa độ và mô hình từ trường phù hợp.
- Cảm biến điện thoại chỉ được dùng khi thiết bị hỗ trợ và người dùng cấp quyền; phải hiện hướng dẫn hiệu chuẩn và cảnh báo kim loại/từ trường.
- Khi cảm biến không sẵn sàng, cho phép nhập thủ công; kết quả phải ghi "người dùng tự nhập", không giả làm phép đo tự động.

### 2.4 Các phương pháp phải tách biệt
Mỗi phương pháp là một plugin/rule-set độc lập có phiên bản, tác giả/biên tập viên, trường phái, nguồn và test vector. Một hồ sơ có thể chạy nhiều phương pháp nhưng báo cáo phải đặt cạnh nhau, không hợp nhất thành một kết luận duy nhất.

**Bát Trạch**
- Xác định hệ quy tắc và truyền bản trước khi triển khai engine.
- Chốt cách lấy năm sinh, lịch âm/dương, thời điểm chuyển năm, giới tính nếu quy tắc trường phái thực sự sử dụng.
- Kiểm thử các ca sát Tết âm lịch, ngày sinh không rõ giờ, người sinh ở nước ngoài và các quy ước khác nhau.
- Báo cáo chỉ được gọi là "theo trường phái X, phiên bản Y".

**Loan Đầu / Hình thế**
- Ghi nhận địa hình, đường, dòng nước, công trình lân cận, độ dốc, tầm nhìn, ánh sáng và thông gió.
- Phân biệt quan sát trực tiếp, dữ liệu bản đồ, ảnh người dùng và suy luận.
- Không tự suy ra hướng dòng nước hoặc thế đất từ một ảnh không đủ ngữ cảnh.

**Tam Hợp**
- Là bộ quy tắc riêng; cần xác định khung lý luận và quy ước dùng trong dự án.
- Không đồng nhất Tam Hợp với Bát Trạch hoặc dùng thuật ngữ tương tự để che lấp khác biệt.

**Huyền Không Phi Tinh**
- Cần thời điểm xây dựng/nhập trạch/cải tạo theo trường phái, hướng đo và quy tắc phân vận.
- Rule registry phải mô tả cách lập bàn, an tinh, vận bàn/sơn bàn/hướng bàn, cách xử lý sai số và các trường hợp biên.
- Không phát hành engine trước khi có bộ test đối chiếu độc lập.

**Thước Lỗ Ban**
- Chỉ hiển thị khi chọn đúng loại thước, hệ chia cung, đơn vị và nguồn truyền bản.
- Không gộp thước 52.2 cm, 42.9 cm và 38.8 cm thành một thang đo; ghi rõ mục đích sử dụng.
- Kết quả thước không thay thế tiêu chuẩn kích thước xây dựng, ergonomics hoặc quy chuẩn pháp lý.

## 3. Quy trình khảo sát tiêu chuẩn

1. Tiếp nhận mục tiêu: mua/thuê, cải tạo, bố trí công năng, nghiên cứu hay tư vấn.
2. Giải thích phạm vi, giới hạn và cách xử lý dữ liệu; xin consent trước khi lưu ảnh/hồ sơ.
3. Lập hồ sơ bất động sản, sơ đồ tầng và thông tin công năng.
4. Khảo sát hiện trường: ghi vị trí đo, hướng, thiết bị, số lần đo và sai số.
5. Đo mặt bằng: chiều dài/rộng, độ lệch, vị trí cửa, cầu thang, cột, dầm, hệ thống kỹ thuật.
6. Ghi nhận môi trường: ánh sáng, thông gió, thoát nước, tiếng ồn, lối thoát hiểm, PCCC và các nguy cơ nhìn thấy.
7. Chọn trường phái; ghi lý do lựa chọn và quy tắc áp dụng.
8. Phân tích từng lớp riêng; đánh dấu dữ kiện thiếu, giả định và bất đồng.
9. Đề xuất phương án theo mức độ: không tốn chi phí, điều chỉnh nhỏ, cần thiết kế chuyên môn, cần khảo sát thêm.
10. Phản biện, duyệt báo cáo và bàn giao; ghi ngày, người chịu trách nhiệm, phiên bản.

## 4. Báo cáo cho gia chủ

Báo cáo nên gồm:
- Tóm tắt một trang: mục tiêu, dữ liệu đã có, dữ liệu còn thiếu, ba ưu tiên quan trọng.
- Thông tin nhà/đất và sơ đồ có chú giải.
- Biên bản đo hướng, thiết bị, sai số và quy ước.
- Phân tích theo từng trường phái; ghi rõ trường phái và phiên bản.
- Bảng so sánh điểm đồng thuận/khác biệt giữa các trường phái.
- Các vấn đề công năng và an toàn quan sát được.
- Phương án bố trí: lợi ích, chi phí tương đối, tác động đến sinh hoạt, điều kiện thực hiện.
- Điều không thể kết luận và nội dung cần chuyên gia khác xác minh.
- Phụ lục ảnh/sơ đồ được khách cho phép sử dụng.
- Tên người lập, người phản biện, ngày và mã phiên bản.

Không dùng ngôn từ tuyệt đối như "chắc chắn phát tài", "đại họa", "phải mua vật phẩm", "nếu không làm sẽ gặp nạn".

## 5. Workspace người hành nghề

- Danh sách khách, tài sản, phiên khảo sát, lịch hẹn và trạng thái.
- Checklist hiện trường và mẫu biên bản.
- Thư viện mẫu báo cáo có thương hiệu của người hành nghề.
- Ghi chú nội bộ tách khỏi bản gửi khách.
- Nhật ký chỉnh sửa; ai sửa trường nào, lúc nào, lý do.
- Phân quyền trợ lý/nhân viên/giảng viên; chỉ mở khi backend xác thực và QA bảo mật đạt.
- Xuất hồ sơ, xóa dữ liệu khách theo yêu cầu, retention policy và backup có kiểm thử.
- Không đưa hồ sơ khách lên AI bên thứ ba nếu chưa có consent riêng.

## 6. Học viện và đánh giá

Lộ trình:
1. Khái niệm, lịch sử và phân biệt các trường phái.
2. Đo phương hướng, thiết bị, sai số và lập biên bản.
3. Đọc bản vẽ, tỷ lệ, tầng và công năng.
4. Quan sát địa thế và môi trường.
5. Học từng rule-set riêng, không trộn trường phái.
6. Viết báo cáo, nêu giới hạn và phản biện.
7. Đạo đức tư vấn, bảo vệ gia chủ, an toàn và chuyển tuyến chuyên gia.

Rubric gợi ý: dữ liệu/đo đạc 25%; đúng phương pháp 25%; giải thích và giới hạn 25%; phương án khả thi 15%; đạo đức/an toàn 10%. Đây là đánh giá nội bộ, không phải chứng chỉ hành nghề.

## 7. Định hướng doanh thu — free-first

- Miễn phí: hướng dẫn khảo sát, hồ sơ mẫu, nhập hướng thủ công, sơ đồ minh họa, checklist và báo cáo mẫu.
- Gia chủ: báo cáo theo căn nhà/đất, tư vấn chuyên sâu hoặc khảo sát thực địa.
- Người hành nghề: gói workspace theo số hồ sơ/nhân sự, bộ mẫu báo cáo và công cụ chuyên sâu.
- Học viên: khóa học, ca thực hành và phản biện.
- Tổ chức: giấy phép theo nhóm sau khi hoàn tất bảo mật, hỗ trợ và kiểm thử.

Không chốt giá hoặc mở thanh toán ở phiên bản này. Giá chỉ lấy từ bảng giá Founder đã duyệt sau khi kiểm tra phạm vi, chi phí và năng lực cung ứng.

## 8. Tiêu chí nghiệm thu kỹ thuật

- Màn hình điện thoại, máy tính bảng và desktop.
- Dữ liệu hồ sơ hợp lệ, validation số tầng/diện tích/năm.
- Không lưu dữ liệu nếu người dùng chưa đồng ý.
- Xóa dữ liệu cục bộ hoạt động.
- Hướng 0°, 22.5°, 45°, 90°, 180°, 270°, 337.5° và 359° hiển thị đúng cung địa lý đã quy định.
- Báo cáo phản ánh đúng dữ liệu nhập, escape HTML, in PDF không lẫn tab khác, JSON export hợp lệ.
- 3D scene có thể xoay; khi reduced motion thì không ép animation.
- Không có liên kết Zalo chưa xác minh, không có checkout, không có nguồn nội bộ công khai.
- Validator build chỉ cho phép đúng route đã duyệt; không xuất tài liệu nghiên cứu nội bộ.
- Mọi engine phong thủy truyền thống phải có test vectors được chuyên gia phản biện trước khi gắn nhãn "đã tính".


## 10. Benchmark đối thủ — rà soát công khai ngày 21/12/2026

| Sản phẩm | Năng lực công khai được mô tả | Bài học / yêu cầu cạnh tranh |
|---|---|---|
| KiDoSo — La Bàn Phong Thủy & Lỗ Ban | Công bố đo phương vị, nhiều công cụ đo, thước Lỗ Ban, lưu hồ sơ khảo sát, xuất PDF, offline và lưu dữ liệu tại thiết bị. | Minh Triết không thể chỉ có một mặt la bàn. Phải nối hồ sơ nhà → mặt bằng → đo đạc → ghi chú → so sánh trường phái → báo cáo; quyền riêng tư local-first là điểm cần giữ. |
| La Bàn Việt | Công bố la kinh nhiều vòng: 24 sơn, 60 long, 72 xuyên sơn, 120 phân kim, vòng quẻ và tiết khí; hiệu chỉnh theo vùng địa lý. | Cần nghiên cứu la kinh theo từng lớp và kiểm chứng thuật toán; không tuyên bố có la kinh chuyên nghiệp nếu chưa có dữ liệu và test vector. |
| Phùng Gia FengShui | Công bố la bàn số, la bàn 24 sơn, hiệu chỉnh cảm biến, lưu ảnh số đo; nội dung kiến thức và một số tiện ích mở rộng. | Cần cảm biến có quyền, hướng dẫn hiệu chuẩn, lưu biên bản đo và cảnh báo sai số; không nói chính xác tuyệt đối. |
| Phong Thủy Việt — La Bàn 360 | Công bố la bàn, nhiều vòng đo, các loại thước Lỗ Ban và thư viện kiến thức. | Cần tách kiến thức với công cụ đo; mọi thước phải hiển thị đúng hệ và mục đích. |
| Tường Minh Feng Shui | Video giới thiệu ứng dụng có đo 24 sơn/Đại Quái, GPS/bản đồ, tinh bàn Huyền Không, phối Du Niên Bát Trạch và lưu hồ sơ. | Tính năng cao cấp đã có đối thủ mô tả; Minh Triết cần rule registry có thể kiểm tra, so sánh trường phái và báo cáo giải thích từng bước thay vì chỉ thêm nút. |

Nguồn tham khảo nội bộ:
- KiDoSo: https://kidoso.vn/compass?lang=vi
- La Bàn Việt: https://thuvienphongthuy.vn/apps/3/null
- Phùng Gia: https://phongthuyphunggia.com/la-ban-phong-thuy-phung-gia
- Google Play — La Bàn Phong Thủy Fansipan: https://play.google.com/store/apps/details?hl=vi&id=vn.azizion.labanphongthuy
- Google Play — Phong Thủy Việt La Bàn 360: https://play.google.com/store/apps/details?hl=vi&id=com.iceteaencode.phongthuyviet
- Tường Minh: https://www.youtube.com/watch?v=Ny9KwcTZX3k

Đây là rà soát mô tả công khai, không phải kiểm thử thiết bị hay kiểm chứng độ chính xác thuật toán của đối thủ. Không sao chép giao diện, nội dung, mã nguồn hoặc cơ sở dữ liệu. Phải kiểm thử trực tiếp các tác vụ cốt lõi trước khi tuyên bố vượt đối thủ.

## 11. Trạng thái v0.1

Đã có: hồ sơ gia chủ cục bộ; mô hình 3D khái niệm có thể xoay; nhập phương vị thủ công và thử cảm biến thiết bị có cảnh báo sai số; phân cung địa lý 8 hướng; chọn tầng 1–5; nhập chiều dài/rộng từng khu vực và tính diện tích; ghi chú khu vực; checklist hành nghề; nội dung học viện cơ bản; báo cáo in/PDF và xuất JSON; manifest và cache offline. Các trang public trong build đã bỏ điểm đến Zalo chưa xác minh.

Chưa có: mặt bằng tỷ lệ/đa tầng, upload ảnh/PDF, đo la bàn từ cảm biến đã hiệu chuẩn, 24 sơn, engine Bát Trạch, Tam Hợp, Huyền Không, CRM cloud, tài khoản, phân quyền, thanh toán, đồng bộ, đào tạo có chấm tự động và phản biện chuyên gia độc lập.

Không được đánh dấu app hoàn chỉnh hoặc bán như phần mềm phong thủy tính toán chuyên sâu cho tới khi các mục chưa có được triển khai và kiểm thử.
