# Minh Triết Phương Đông — rà soát 8 hạng mục còn thiếu
Ngày rà soát: 2026-12-11
Nhánh: `feature/han-nom-research-library-v0.1`
PR: #2 (Draft; không merge)

| Hạng mục | Trạng thái sau rà soát | Bằng chứng / việc còn lại |
|---|---|---|
| Corpus từ điển thực tế | CHƯA HOÀN THÀNH | Hiện có 12 mục Hán và 5 mục Nôm mẫu. Cần corpus có phiên bản, giấy phép, provenance từng mục và quy trình nhập; không tự nhân bản dữ liệu bên thứ ba. |
| Giao diện tìm kiếm hai từ điển | ĐÃ CÓ TRÊN NHÁNH PR | `preview-site/index.html` nạp song song `han-dictionary.json` và `nom-dictionary.json`, có tab riêng, tìm chữ/mã Unicode/âm đọc/nghĩa. Cần kiểm thử trình duyệt thực tế. |
| Tác phẩm thư pháp / ảnh bảo tàng | CHƯA CÓ TÁC PHẨM | `calligraphy-collection.json` hiện có danh mục thể chữ; `works: []`. Cần tác phẩm có nghệ nhân, bộ sưu tập, catalogue, nguồn ảnh, quyền và ghi công. |
| Văn bản Hán Nôm mẫu chạy hết quy trình dịch | ĐÃ BỔ SUNG HỒ SƠ MẪU HÁN VĂN | `translation-pipeline-sample.json` đi qua metadata, nguyên văn, phiên chép, Hán-Việt, Pinyin, phân đoạn, dịch sát/dịch nghĩa, chú giải, nguồn và trạng thái duyệt. Đây là Hán văn, chưa phải mẫu chữ Nôm; chưa có scan và chưa được chuyên gia duyệt. |
| Biên khảo khoa nghi mẫu | MỚI CÓ HỒ SƠ BIÊN KHẢO SƠ BỘ | `ritual-monograph-thuy-luc.json` tổng hợp đầu mối thư mục và câu hỏi nghiên cứu về Thủy Lục chư khoa. Chưa phải chuyên khảo hoàn chỉnh vì thiếu bản chứng/scan và phiên chép. |
| Âm thanh | ĐÃ CÓ ÂM THANH TỔNG HỢP CƠ BẢN | Nút âm thanh dùng Web Audio API tạo một tiếng chuông ngắn theo thao tác người dùng; không phải kho bản ghi/nhạc hoặc audio guide. |
| Hiệu năng Android cấu hình thấp | CHƯA XÁC NHẬN TRÊN THIẾT BỊ THẬT | Có workflow kiểm thử trình duyệt di động trong PR; CI không thay thế đo trên điện thoại Android cấu hình thấp. Cần thiết bị thật, đo tải, bộ nhớ, cuộn, font và offline. |
| Agent/nhóm độc lập | CHƯA ĐƯỢC CẤP QUYỀN | Năm nhóm chỉ là vai trò công việc. Chưa có bằng chứng agent độc lập đã được cấu hình, nhận tài khoản hoặc quyền repository. Không cấp quyền nếu chưa xác định danh tính và phạm vi. |

## Kết luận
Không được báo cáo cả tám mục là đã hoàn thành. Hai chức năng đã có ở mức nền tảng (tìm kiếm hai bộ từ điển; âm thanh tổng hợp), một hồ sơ dịch mẫu và một hồ sơ nghiên cứu sơ bộ được bổ sung. Corpus đầy đủ, tác phẩm thư pháp có quyền, chuyên khảo khoa nghi dựa trên bản chứng, kiểm thử Android thật và agent độc lập vẫn là các điểm chặn.

## Kiểm soát
- Chỉ làm trên nhánh PR hiện tại.
- Không sửa `main`, không merge, không deploy, không bật thanh toán.
- Không thêm dữ liệu có bản quyền khi chưa có quyền.
- Không dùng thông tin đăng nhập hoặc bí mật trong repository.
