# Tử Vi Đẩu Số — chuyên khảo phương pháp và bộ kiểm thử nền v0.1
Ngày lập: 2026-12-16
Trạng thái: PARTIAL — đặc tả học thuật và test vectors nền; CHƯA phải engine lập lá số hoàn chỉnh.

## 1. Phạm vi và nguyên tắc
Tử Vi Đẩu Số có nhiều truyền bản, quy tắc an sao và cách luận khác nhau. Không có một cấu hình duy nhất được mặc nhiên coi là chuẩn cho mọi phái. Mỗi lá số phải lưu `school_id`, phiên bản quy tắc, lịch pháp, múi giờ, quy ước ngày đổi và nguồn dữ liệu được phép sử dụng. Kết quả tính toán phải tách khỏi diễn giải.

Các cấu hình nghiên cứu tối thiểu cần phân biệt:
- Bắc phái / Nam phái theo đúng tài liệu đối chiếu được, không gộp chỉ vì tên gọi.
- Quy tắc an Tử Vi và 14 chính tinh.
- Quy tắc an phụ tinh, sát tinh, cát tinh, vòng Tràng Sinh, Lộc Tồn, Kình/Đà, Hỏa/Linh.
- Tứ Hóa theo thiên can và bảng phái.
- Đại hạn, tiểu hạn, lưu niên, lưu nguyệt; phân biệt quy tắc an với quy tắc luận.
- Quy tắc tháng nhuận, giờ Tý sớm/Tý muộn, ngày đổi lúc 23:00 hay 00:00 và cách xử lý giờ sinh không chắc chắn.

Không suy đoán giờ sinh, không tự đổi lịch âm/dương khi chưa khai báo quy ước, không trình bày kết quả như định mệnh chắc chắn.

## 2. Dữ liệu đầu vào bắt buộc
- Ngày sinh gốc và loại lịch: Gregorian / âm lịch Việt Nam.
- Nếu âm lịch: tháng nhuận hay thường, nguồn chuyển đổi và phiên bản bảng lịch.
- Giờ sinh địa phương, độ chính xác (phút / khoảng / không rõ), múi giờ IANA hoặc UTC offset tại thời điểm sinh.
- Địa điểm sinh (để xác định múi giờ lịch sử nếu cần); không tự suy ra tọa độ.
- Quy ước giờ địa phương / giờ mặt trời thật nếu trường phái sử dụng.
- Quy ước đổi ngày và phân nhánh Tý sớm/Tý muộn.
- Giới tính chỉ được hỏi khi trường phái được chọn thực sự dùng biến này; cho phép không khai báo và trả về BLOCKED nếu thiếu.
- School profile + phiên bản bảng an sao.

## 3. Pipeline tính toán
1. Validate đầu vào, giữ nguyên chuỗi ngày/giờ gốc.
2. Chuẩn hóa thời điểm sang lịch và múi giờ theo profile; lưu cả giá trị gốc lẫn giá trị chuẩn hóa.
3. Xác định tháng âm lịch, tháng nhuận, ngày âm và địa chi giờ bằng bảng lịch có phiên bản.
4. Xác định cung Mệnh/Thân theo quy tắc đã chọn; lưu từng bước đếm cung.
5. Xác định ngũ hành cục theo bảng/quy tắc phái đã khai báo.
6. An Tử Vi và 14 chính tinh theo công thức của profile; lưu bảng tra và trung gian.
7. An phụ tinh theo từng nhóm, không dùng một công thức tổng quát giả định.
8. An Tứ Hóa theo thiên can và bảng phái.
9. Tính đại hạn/tiểu hạn/lưu niên riêng biệt, kèm quy ước thuận/nghịch.
10. Xuất lá số + audit trace; diễn giải là một lớp riêng, có người biên tập và mức chắc chắn.

## 4. Quy tắc cung và kiểm thử nền
Để không giả vờ đã xác minh mọi trường phái, bộ kiểm thử này chỉ cố định các phép biến đổi hình học cung sau như một profile thử nghiệm có khai báo:
- Địa chi được đánh chỉ số Tý=0, Sửu=1, Dần=2, ... Hợi=11.
- 12 cung được xếp theo thứ tự từ cung Mệnh: Mệnh, Huynh Đệ, Phu Thê, Tử Tức, Tài Bạch, Tật Ách, Thiên Di, Nô Bộc, Quan Lộc, Điền Trạch, Phúc Đức, Phụ Mẫu.
- Với chỉ số cung Mệnh `m`, cung thứ `k` có địa chi `(m+k) mod 12`, trong đó k=0 là Mệnh. Đây chỉ là phép đặt nhãn 12 cung sau khi Mệnh đã được xác định; không phải công thức an Mệnh.
- Giờ địa chi theo hai giờ một chi: Tý [23:00,01:00), Sửu [01:00,03:00), Dần [03:00,05:00), ... Hợi [21:00,23:00). Profile phải ghi rõ việc đổi ngày ở 23:00 hay 00:00; giờ Tý không thể được xử lý mơ hồ.

## 5. Test vectors tái lập
### TV-01 — ánh xạ giờ địa chi
Input: 2026-12-16 00:30, múi giờ Asia/Ho_Chi_Minh.
Bước: giờ địa phương 00:30 thuộc khoảng Tý [23:00,01:00).
Kết quả kỳ vọng: hour_branch= Tý (index 0). Trạng thái ngày sinh theo quy ước Tý sớm/Tý muộn phải để profile quyết định; vector không tự gán ngày mới.

### TV-02 — biên giờ Sửu
Input: 2026-12-16 01:00, Asia/Ho_Chi_Minh.
Bước: khoảng Tý kết thúc tại 01:00; khoảng Sửu bắt đầu tại 01:00.
Kết quả: hour_branch=Sửu (index 1).

### TV-03 — biên Hợi/Tý
Input A: 2026-12-16 22:59:59; Input B: 2026-12-16 23:00:00, Asia/Ho_Chi_Minh.
Bước: Hợi kết thúc 23:00; Tý bắt đầu 23:00.
Kết quả: A=Hợi (11), B=Tý (0). Việc ngày trụ/lịch đổi hay không là một cấu hình riêng, không được suy từ ánh xạ giờ.

### TV-04 — sắp cung sau khi đã biết Mệnh
Input: mệnh_branch_index=2 (Dần).
Bước: cộng lần lượt k=0..11 theo modulo 12.
Kết quả: Mệnh=Dần; Huynh Đệ=Mão; Phu Thê=Thìn; Tử Tức=Tỵ; Tài Bạch=Ngọ; Tật Ách=Mùi; Thiên Di=Thân; Nô Bộc=Dậu; Quan Lộc=Tuất; Điền Trạch=Hợi; Phúc Đức=Tý; Phụ Mẫu=Sửu.

### TV-05 — giờ sinh không xác định
Input: 2026-12-16, giờ sinh=null.
Bước: không thể ánh xạ địa chi giờ, cung Thân và các sao phụ thuộc giờ.
Kết quả: BLOCKED cho lá số đầy đủ; chỉ được tạo bản xem trước nêu rõ phần thiếu, không tự mặc định giờ Ngọ.

## 6. Cổng nghiệm thu trước khi gọi là engine
- Mỗi school profile có bảng an sao được dẫn chứng nội bộ, phiên bản và người hiệu đính.
- Ít nhất 30 golden vectors độc lập bao phủ tháng nhuận, ngày giao tháng, giờ Tý, múi giờ lịch sử, giờ mặt trời thật và tất cả nhóm sao.
- Đối chiếu tối thiểu hai implementation độc lập cho cùng một profile; sai khác phải có biên bản.
- Có trace từng phép tính và kiểm tra hồi quy.
- Kiểm tra riêng mobile UI, privacy, lưu/xóa dữ liệu và disclaimer.
- Không công bố lá số trả phí nếu thiếu bất kỳ cổng bắt buộc nào.

## 7. Ma trận hiện trạng
| Hạng mục | Trạng thái |
|---|---|
| Phân loại trường phái và schema đầu vào | SPEC |
| Quy tắc ánh xạ giờ và sắp 12 cung nền | SPEC + test vectors văn bản |
| Lịch âm Việt Nam/tháng nhuận tích hợp | BLOCKED — chưa xác minh engine lịch |
| Cục và an 14 chính tinh | BLOCKED — chưa chốt profile và bảng tra |
| Phụ tinh/Tứ Hóa/đại hạn | BLOCKED — cần đối chiếu tài liệu từng phái |
| Engine end-to-end | NOT VERIFIED |
| Kiểm thử Android/iOS thật | NOT VERIFIED |

## 8. Quyết định biên tập
Mọi chuyên khảo theo phái phải là chương riêng, ghi rõ tên sách/bản chứng/trang trong hồ sơ nội bộ; website công khai không đưa link nguồn ngoài hay source register. Không sao chép văn bản còn quyền. Nội dung luận giải phải ghi là diễn giải truyền thống/tham khảo, không phải kết luận khoa học hoặc bảo đảm tương lai.
