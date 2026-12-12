# Đặc tả đối chiếu chức năng Minh Triết – Việt Lạc
Ngày kiểm tra: 12/12/2026
Nhánh: work/viet-lac-parity-2026-12-12

## 1. Nguyên tắc

Mục tiêu là đạt tương đương về năng lực nghiệp vụ cần thiết, không sao chép mã nguồn, giao diện, mẫu sớ, dữ liệu trả phí, sách hoặc hình ảnh có bản quyền của Việt Lạc. Minh Triết phải có lợi thế riêng về xuất xứ văn bản, phân lớp Hán/Nôm, đối chiếu dị bản, dịch thuật có kiểm soát và trạng thái thẩm định.

Không được coi tên đầu mục, ghi chú sưu tầm hoặc metadata là một lòng sớ hoàn chỉnh. Không sinh văn bản cổ giả, không tự ghép các khoa nghi khác truyền thống.

## 2. Những gì Việt Lạc công bố (claims, not independently verified)

Nguồn chính thức đã kiểm tra:
- https://vietlac.net/phan-mem-viet-so-tu-dong-viet-lac-phien-ban-dac-biet
- https://vietlac.net/phan-mem
- https://vietlac.net/phan-mem-viet-so
- https://vietlac.net/huong-dan-viet-so-truc-tuyen-khong-can-cai-dat-phan-mem?page=2
- https://www.youtube.com/watch?v=WuB-pN2_510 (video hướng dẫn Việt Lạc 247, 02/02/2026)
- https://www.youtube.com/watch?v=DWXaZwoSeGw (video giới thiệu in nhiều lá sớ)

Các năng lực được công bố trên trang sản phẩm đặc biệt:
1. Nhập Quốc ngữ, chữ Nho, hoặc song ngữ.
2. Hiển thị/dịch chữ Nho bên cạnh để đối chiếu.
3. Phân ngạch Tứ Sinh – Lục Đạo.
4. Tra hành trì, Can Chi, phát tấu, có xử lý tháng nhuận.
5. Quản lý nhiều lá sớ cho một người/hộ; in nhiều lá sớ và hàng trăm hộ trong một lệnh.
6. Bộ sớ theo lối sớ cổ Thái Bình (theo mô tả của nhà bán).
7. Hướng dẫn/cài đặt/hỗ trợ từ xa.

Hướng dẫn viết sớ trực tuyến mô tả luồng: tạo tài khoản → hiểu giao diện/công cụ → viết sớ → cài lòng sớ → dịch Hán Nôm tự động → tải và in → cài đặt khác.

Danh mục phần mềm công khai cho thấy Việt Lạc không chỉ có phần mềm viết sớ: bộ gõ Hán Nôm, soạn khoa cúng/phiên dịch, in bài vị/cốt bát hương, biểu mẫu Phật giáo và các phiên bản phần mềm viết sớ. Hệ sinh thái còn có giấy/vỏ/hòm sớ, máy in, vật phẩm nghi lễ và dịch vụ.

Lưu ý: “hơn 160” hoặc “hơn 300 mẫu” xuất hiện trong nguồn cũ/bên thứ ba; chưa có danh mục hiện hành đủ căn cứ để xác nhận số lượng, chất lượng hoặc quyền sử dụng. Không dùng các con số này làm tiêu chí nghiệm thu hoặc sao chép.

## 3. Kiểm kê Minh Triết tại thời điểm bắt đầu

Đã kiểm tra mã nguồn nhánh release/public-review-2026-12-11-v2:
- Có trang thư mục sớ, bộ lọc và 155 đầu mục trong sổ tra cứu mở rộng. JSON tự khai báo đây là research register, không phải 155 bản văn đầy đủ/đã nghiệm thu.
- Có xưởng soạn sớ với trường thông tin, bản xem trước dạng văn bản, lớp nguyên văn Hán/Nôm do người dùng nhập, Pinyin, âm Hán-Việt, bản dịch, nguồn, quyền, người hiệu đính.
- Có lưu nháp bằng localStorage, tải lên/xuất JSON, xếp hàng và in nhiều bản, trình đọc lật trang/đọc thành tiếng trên trình duyệt.
- Danh mục nhóm/mẫu hiện là lựa chọn tên và biểu mẫu chung; nhiều đầu mục chưa có lòng sớ đã đối chiếu. Bản xem trước đang dùng khung biên tập chung, không phải layout cổ riêng theo từng bản sớ.
- Chưa có engine tự động dịch câu Quốc ngữ sang Hán văn được thẩm định.
- Chưa có engine Can Chi/lịch âm/tháng nhuận/hành trì được kiểm thử độc lập.
- Chưa có cơ chế nhập dữ liệu hàng loạt theo hộ có xác thực dữ liệu, xem trước từng người và kiểm soát lỗi trước in.
- Chưa có tài khoản/đăng nhập, lưu đồng bộ trên máy chủ, quản trị nội dung, phân quyền biên tập hoặc nhật ký thay đổi.
- API Worker hiện là lát cắt tạo đơn và webhook thanh toán, phụ thuộc đăng nhập và D1 chưa được triển khai. README API nói rõ chưa có endpoint production và chưa có luồng đăng ký/đăng nhập. Không kích hoạt thanh toán hoặc cấu hình tài khoản ngân hàng nếu chưa được chủ dự án chấp thuận.
- Dữ liệu Việt Lạc hiện có trong repo chỉ là catalogue nghiên cứu tên sản phẩm/giá công khai/liên kết nguồn; không phải dữ liệu phần mềm hay thư viện lòng sớ của họ.

## 4. Ma trận chức năng bắt buộc

| Mã | Năng lực | Tiêu chí nghiệm thu Minh Triết | Hiện trạng |
|---|---|---|---|
| VL-01 | Danh mục thư viện | Tìm theo tên, nghi lễ, truyền thống, vùng, mục đích, từ khóa; lọc trạng thái nguồn/quyền; phân trang | Một phần |
| VL-02 | Hồ sơ từng lòng sớ | Có metadata, nguồn/bản chứng, ấn bản, trang/tờ, vùng, truyền thống, dị bản, quyền, người hiệu đính; phân biệt bản gốc và bản biên tập | Chưa đủ |
| VL-03 | Nhập Quốc ngữ | Biểu mẫu theo từng loại sớ; trường bắt buộc/tùy chọn; xác thực và lưu bản nháp | Một phần |
| VL-04 | Nhập Hán/Nôm | Unicode, tách Hán và Nôm; không gán Pinyin cho Nôm; bảo toàn nguyên văn; hiển thị song song | Một phần |
| VL-05 | Dịch/phiên âm | Chỉ gợi ý từ điển có nguồn; phân biệt máy đề xuất và bản đã hiệu đính; không tự tuyên bố đúng nghi lễ | Chưa có engine |
| VL-06 | Ngày âm/Can Chi | Lịch âm Việt Nam, tháng nhuận, múi giờ, ngày tiết khí/Can Chi theo quy tắc rõ; có bộ test chuẩn và cảnh báo trường hợp biên | Chưa có |
| VL-07 | Ngạch Tứ Sinh–Lục Đạo | Quy tắc, thuật ngữ, nguồn và truyền thống được xác định; tính toán có thể giải thích; không trộn hệ phái | Chưa có |
| VL-08 | Nhiều người/nhiều hộ | Hồ sơ tín chủ, thành viên, người đại diện, địa chỉ; tái sử dụng có đồng ý; chống trùng và kiểm tra thiếu trường | Chưa có |
| VL-09 | In hàng loạt | Chọn nhiều sớ/hộ; xem trước từng bản; khổ giấy, hướng chữ, lề, font, ngắt trang; in thử; log lỗi; hủy/bỏ bản | Một phần |
| VL-10 | Mẫu trình bày | Bố cục Quốc ngữ, Hán văn, song ngữ; mẫu trang ngang/dọc; phông có giấy phép; điều chỉnh khổ giấy | Một phần |
| VL-11 | Lưu trữ | Lưu cục bộ bền vững, sao lưu/khôi phục, xuất dữ liệu mở; sau này đồng bộ đa thiết bị có xác thực | Cục bộ một phần |
| VL-12 | Quản trị thư viện | Nhập/sửa/duyệt/xuất bản; versioning; vai trò; audit log; rollback | Chưa có |
| VL-13 | An toàn dữ liệu | Không gửi dữ liệu tín chủ lên máy chủ khi chưa thông báo/đồng ý; mã hóa khi truyền; quyền truy cập; xóa/xuất dữ liệu | Chưa có đầy đủ |
| VL-14 | Đơn hàng/quyền truy cập | Giá phía máy chủ; đơn hàng; xác minh webhook; entitlement; hoàn/đối soát; không xác nhận thanh toán bằng ảnh chụp | Chưa triển khai |
| VL-15 | Hỗ trợ người dùng | Hướng dẫn theo tác vụ, trợ giúp lỗi in/font, hướng dẫn sao lưu và khôi phục | Chưa đủ |
| VL-16 | Tương thích thiết bị | Máy Windows cấu hình thấp, màn hình nhỏ, Android; font, bàn phím, in PDF; test thực tế | Chưa nghiệm thu |

## 5. Phạm vi phiên bản phải xây

### P0 — Xưởng soạn sớ dùng được, không phụ thuộc tài khoản
- Nạp danh mục có schema và trạng thái rõ.
- Mỗi mục mở đúng hồ sơ; không biến đầu mối chưa xác minh thành mẫu hoàn chỉnh.
- Hồ sơ tín chủ/hộ; tạo nhiều lá sớ cho một hộ.
- Mẫu dữ liệu riêng cho từng loại đã được duyệt; các trường động chỉ hiển thị khi mẫu cần.
- Ba chế độ Quốc ngữ/Hán văn/song ngữ.
- Lưu bằng IndexedDB, tự lưu có chỉ báo, sửa/nhân bản/xóa, tìm và lọc.
- Import/export JSON có version, kiểm tra schema, báo lỗi theo dòng; backup toàn bộ.
- Hàng đợi in có xem trước từng bản, chọn/bỏ, số bản, thứ tự, khổ giấy và in PDF.
- Bộ kiểm tra trước in: thiếu dữ liệu, font thiếu, bản chứng chưa có, quyền chưa rõ, nội dung chưa hiệu đính.
- Test trên Chrome/Edge Windows và màn hình mobile; không chỉ dựa vào mô phỏng.

### P1 — Công cụ văn bản và tính lịch có thể kiểm chứng
- Bộ tra từ Hán–Việt và Hán/Nôm theo nguồn; ứng viên dịch được đánh dấu là gợi ý.
- Công cụ đối chiếu song song nguyên văn, phiên âm, dịch sát, dịch thoát, chú giải và dị bản.
- Lịch âm Việt Nam/Can Chi/tháng nhuận: xây test vectors từ lịch/nguồn lịch học có uy tín; so sánh kết quả độc lập trước khi dùng cho sớ.
- Tứ Sinh–Lục Đạo và các hệ hành trì chỉ triển khai sau khi có quy tắc/nguồn được chủ dự án xác định và chuyên gia phản biện.
- Không tự động điền câu nghi lễ hoặc lời khấn chưa có bản chứng.

### P2 — Kho trực tuyến và vận hành
- API, D1 hoặc cơ sở dữ liệu được chủ dự án duyệt; đăng ký/đăng nhập an toàn, xác minh và khôi phục.
- Đồng bộ đa thiết bị, phân quyền, audit log, versioning, quản lý nội dung và backup.
- Tài khoản khách hàng, đơn hàng, thanh toán, entitlement chỉ bật sau khi chủ dự án duyệt nhà cung cấp, tài khoản nhận tiền, chính sách và secrets.
- Trang quản trị thư viện và hỗ trợ khách hàng.

## 6. Các quy tắc không được vi phạm

1. Không sao chép mẫu sớ, dữ liệu trả phí, phần mềm hoặc hình ảnh có bản quyền của đối thủ.
2. Không ghi một tên đầu mục là “đã có toàn văn”.
3. Không gộp nghi thức Phật giáo, Đạo giáo, Tứ Phủ, gia tiên hoặc địa phương thành một nghi quỹ hỗn hợp.
4. Không dịch tự động rồi gắn nhãn “chuẩn”.
5. Không tính lịch/Can Chi theo công thức chưa có bộ test.
6. Không thu thập dữ liệu cá nhân của tín chủ ngoài phạm vi cần thiết; không tự đồng bộ dữ liệu riêng tư.
7. Không kích hoạt thu tiền, lưu thông tin ngân hàng hoặc cấu hình webhook khi chưa có phê duyệt riêng.

## 7. Bộ nghiệm thu đầu cuối

Một bản phát hành chỉ được gọi là đạt khi:
- 100% nút và đường dẫn trong phạm vi đã chọn có hành động thật, không dead link/placeholder giả.
- Có thể tạo một hồ sơ tín chủ, lập nhiều sớ, lưu, đóng trình duyệt/mở lại, tìm, sửa, nhân bản, xóa, sao lưu và phục hồi.
- Mỗi bản sớ in ra có đúng nội dung đã xem trước; không cắt chữ, vỡ font, mất dấu, sai khổ hoặc đảo trang.
- In một hộ và batch nhiều hộ; một lỗi dữ liệu không làm hỏng toàn bộ batch.
- Có kiểm thử mẫu Quốc ngữ, Hán, Nôm và song ngữ; Nôm không có Pinyin tự sinh.
- Mọi tính toán ngày âm/Can Chi có test vectors được nguồn hóa; mọi trường hợp chưa xác định đều báo chưa xác minh thay vì đoán.
- Dữ liệu thư viện có nguồn/quyền và trạng thái biên tập; người dùng phân biệt được bản đầy đủ, bản trích, metadata và đầu mối.
- Có báo cáo test CI, test trình duyệt, test in PDF; thiết bị thật được ghi riêng.
- Backend/đồng bộ/thanh toán chỉ được ghi hoàn tất khi URL production và luồng thật đã được kiểm thử.

## 8. Các nguồn công khai đã đối chiếu

- Trang phần mềm viết sớ đặc biệt: https://vietlac.net/phan-mem-viet-so-tu-dong-viet-lac-phien-ban-dac-biet
- Danh mục phần mềm: https://vietlac.net/phan-mem
- Danh mục phần mềm viết sớ: https://vietlac.net/phan-mem-viet-so
- Hướng dẫn viết sớ trực tuyến: https://vietlac.net/huong-dan-viet-so-truc-tuyen-khong-can-cai-dat-phan-mem?page=2
- Hướng dẫn Việt Lạc 247 (video): https://www.youtube.com/watch?v=WuB-pN2_510
- Video in nhiều lá sớ: https://www.youtube.com/watch?v=DWXaZwoSeGw

Ngày kiểm tra nguồn: 12/12/2026. Giá và tính năng có thể thay đổi; các tuyên bố từ nhà bán hàng được gắn là tuyên bố của nhà bán hàng, không phải kiểm định độc lập.
