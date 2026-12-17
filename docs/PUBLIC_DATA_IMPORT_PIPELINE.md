# Quy trình nhập dữ liệu công khai — Minh Triết Phương Đông

Cập nhật: 10/12/2026

## Mục tiêu
Tạo kho tư liệu có thể kiểm tra nguồn gốc, phiên bản và quyền sử dụng; ưu tiên dữ liệu công khai, miễn phí và có thể xuất/di chuyển độc lập. Không lấy “truy cập được trên web” làm bằng chứng cho phép sao chép.

## Luồng nhập
1. **Discover** — tìm nguồn gốc: thư viện, kho lưu trữ, tổ chức học thuật, dự án văn bản số.
2. **Identify edition** — ghi rõ tác phẩm, ấn bản, người dịch/phiên âm/hiệu đính, ngôn ngữ, số quyển/trang/câu.
3. **Rights gate** — xác định quyền của tác phẩm gốc, bản chép, bản dịch, ảnh quét, metadata và database. Chỉ nhập toàn văn khi phạm vi sử dụng cho phép.
4. **Acquire** — ưu tiên tải gói dữ liệu chính thức hoặc API được phép; không crawl nếu điều khoản cấm.
5. **Preserve** — giữ bản gốc bất biến; tính checksum; lưu ngày truy cập và phiên bản nguồn.
6. **Transform** — tạo phiên âm, chuẩn hóa, dịch nghĩa, chú giải thành các lớp riêng, không ghi đè.
7. **Validate** — kiểm đếm câu/trang, so sánh với ảnh gốc, kiểm tra lỗi OCR và đối chiếu dị bản.
8. **Publish** — chỉ hiển thị phần đã duyệt quyền; gắn ghi công và giấy phép ngay trong ứng dụng.

## Kết quả nghiên cứu nguồn đợt đầu
- **Truyện Kiều, bản Trương Vĩnh Ký 1911:** Wikisource cung cấp trang văn bản; trang ghi phần tác phẩm và bản 1911 thuộc phạm vi công cộng, đồng thời trang có giấy phép CC BY-SA cho đóng góp biên tập. Có thể dùng làm bản dữ liệu ứng viên khi giữ ghi công/chia sẻ tương tự và kiểm tra quyền từng ảnh. Toàn văn chưa được nhập vào repository.
- **Kho dữ liệu Văn hóa số Quốc gia:** có metadata CC BY-SA và thông tin về tài liệu scan 1911; hồ sơ nói chưa có toàn văn, nên chỉ dùng metadata/liên kết cho đến khi kiểm tra từng tệp.
- **Nôm Foundation:** có bộ sưu tập Hán-Nôm và đầu mối Truyện Kiều; chưa thấy giấy phép tái phân phối cụ thể, hiện chỉ lưu metadata/liên kết.
- **CBETA:** kho kinh điển có điều kiện quyền theo từng lớp/từng văn bản; FAQ nêu một số quyền chỉ cho phân phối số. Copyright page nêu điều kiện phi thương mại và CC BY-NC-SA cho phần không có ngoại lệ. Vì ứng dụng có định hướng thương mại về sau, không nhập vào sản phẩm thu phí khi chưa có quyền thương mại bằng văn bản.
- **Chinese Text Project:** FAQ cấm tự động tải hàng loạt và tái xuất bản nội dung website nếu chưa được cho phép. Chỉ dùng để tra cứu và liên kết, không scrape.
- **Bói Kiều:** có tài liệu nghiên cứu thứ cấp ghi nhận hiện tượng văn hóa; dùng thông tin thư mục và trích dẫn ngắn có dẫn nguồn, không sao chép chương sách.
- **Bói bài Tây:** chưa xác minh được một bộ quy tắc duy nhất có nguồn học thuật mở và quyền tái sử dụng. Không nhập nghĩa bài tùy tiện; phải tách từng trường phái và ghi rõ nguồn.

## Quy tắc chất lượng
- Không trộn các ấn bản Truyện Kiều thành một văn bản giả định chuẩn.
- Không coi metadata là toàn văn; không coi scan là bản OCR đã kiểm chứng.
- Không nhập toàn bộ CBETA/CTP hoặc thư viện Hán-Nôm theo kiểu crawl.
- Nội dung do dự án tự biên soạn phải ghi rõ là diễn giải hiện đại, không giả danh cổ thư.
- Bói Kiều/Bói bài Tây chỉ là công cụ văn hóa/chiêm nghiệm; không khẳng định dự báo chắc chắn.

## Nguồn đã kiểm tra
- Wikisource — Truyện Kiều (bản Trương Vĩnh Ký 1911): https://vi.wikisource.org/wiki/Truy%E1%BB%87n_Ki%E1%BB%81u_(b%E1%BA%A3n_Tr%C6%B0%C6%A1ng_V%C4%A9nh_K%C3%BD_1911)
- Kho dữ liệu Văn hóa số Quốc gia — Truyện Kiều: https://dt.gov.vn/data/truyen-kieu
- Nôm Foundation — Tale of Kieu: https://www.nomfoundation.org/nom-project/Tale-of-Kieu?uiLang=vn
- CBETA FAQ: https://cbeta.org/en/faq
- CBETA Copyright: https://cbeta.org/copyright
- Chinese Text Project FAQ: https://ctext.org/faq
- Nghiên cứu Bói Kiều như một nét văn hóa (tài liệu tham khảo): https://medialib.qlgd.edu.vn/Uploads/THU_VIEN/shn/2/929/UserFiles/52934427-5447-4375-80a2-0241fac5bf6f-39c5634b-85a4-41a7-b8fc-cf25aa6eccfd.pdf


## Bổ sung: corpus Truyện Kiều có đánh số câu
Trang Wikisource “Truyện Kiều” mô tả văn bản là bản Chiêm Vân Thị dưới tựa Thúy Kiều Truyện tường chú; phần văn bản đánh số đến câu 3.254. Trang đánh dấu tác phẩm thuộc phạm vi công cộng và ghi nội dung Wikisource theo CC BY-SA. Hồ sơ đã lưu riêng tại `data/texts/truyen-kieu-chiem-van-thi/metadata.json`. Đây là ứng viên corpus cho Bói Kiều, chưa phải dữ liệu toàn văn đã nhập. Phải giữ riêng với ấn bản Trương Vĩnh Ký 1911.
