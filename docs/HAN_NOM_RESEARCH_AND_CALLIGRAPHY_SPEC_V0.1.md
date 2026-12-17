# Hán văn – Hán Nôm – thư pháp – khoa nghi – biên khảo v0.1

Ngày: 10/12/2026  
Trạng thái: đặc tả triển khai đầu tiên; chưa phải dữ liệu học thuật đã nghiệm thu.

## 1. Mục tiêu sản phẩm

Xây một thư viện nghiên cứu và công cụ đọc/tra cứu văn bản, không chỉ là từ điển hoặc công cụ bói/viết sớ. Mọi nội dung phải phân biệt:
- dữ kiện thư mục và văn bản gốc;
- cách đọc/phiên âm;
- dịch sát, dịch nghĩa và diễn giải;
- chú giải học thuật;
- diễn giải nghi lễ/truyền thống;
- giả thuyết còn tranh luận.

Không được biến giả thuyết thành lịch sử chắc chắn. Giữ nguyên bản nguồn; mọi sửa chữa là một lớp phiên bản riêng, có người sửa, ngày sửa và lý do.

## 2. Hai bộ tra cứu độc lập

### A. Bộ tra chữ Hán
Mục tiêu: tra chữ Hán tiêu chuẩn và chữ dị thể, không trộn lẫn dữ liệu chữ Nôm.

Mỗi mục chữ có thể chứa:
- mã Unicode, dạng chuẩn, dạng phồn thể/giản thể nếu có, dị thể và nguồn chuẩn hóa;
- bộ thủ, số nét, thứ tự nét nếu có dữ liệu có quyền;
- âm Quan thoại (Pinyin có dấu, âm đọc khác nếu nguồn xác nhận);
- âm Hán-Việt, dị đọc theo từ điển và vùng/ấn bản;
- nghĩa theo từng nghĩa/từ loại, ví dụ từ ghép và ngữ cảnh;
- cấu tạo chữ, văn tự học và lịch sử chữ khi có nguồn học thuật;
- liên kết đến mục từ và văn bản chứng thực;
- mức độ chắc chắn, nguồn, phiên bản và giấy phép.

### B. Bộ tra chữ Hán Nôm
Đây là bộ dữ liệu riêng, không phải tab phụ của từ điển Hán.

Mỗi mục có thể chứa:
- mã Unicode nếu đã mã hóa; nếu chưa có, mã nội bộ ổn định và ảnh glyph;
- dạng chữ Nôm, dị thể, biến thể vùng/ấn bản;
- âm đọc Nôm được ghi nhận, âm Hán-Việt liên quan nếu có;
- nghĩa trong văn cảnh, từ/cụm Nôm, ví dụ có dẫn chứng;
- nguồn văn bản, trang/tờ/dòng, niên đại và vùng;
- trạng thái: đã xác định / có nhiều cách đọc / chưa giải mã;
- ảnh chữ và đối chiếu các truyền bản;
- tuyệt đối không tự gán Pinyin Quan thoại cho chữ Nôm nếu không có căn cứ.

Hai bộ tra cứu có thể liên kết chéo nhưng phải giữ schema, quy trình biên tập và nguồn riêng. Kết quả tra cứu phải cho biết đang tra “Hán” hay “Hán Nôm”.

## 3. Quy trình đọc và dịch văn bản

Mỗi văn bản lưu theo lớp, không ghi đè:
1. Ảnh/scan và thông tin ấn bản: nhan đề, người biên soạn/khắc/in, niên đại, nơi lưu, ký hiệu, quyền sử dụng, trang/tờ.
2. Nguyên văn chép lại, bảo tồn chữ dị thể, xuống dòng, dấu câu và vị trí.
3. Bản hiệu đính ngoại giao (diplomatic transcription) và bản chuẩn hóa được lưu riêng.
4. Âm Hán-Việt theo chữ/từ, kèm dị đọc và nguồn.
5. Pinyin Quan thoại chỉ áp dụng khi chữ Hán có âm đọc xác định.
6. Tách từ, cấu trúc cú pháp và chú giải nghĩa theo văn cảnh.
7. Dịch sát nghĩa.
8. Dịch nghĩa tiếng Việt trôi chảy.
9. Diễn giải dễ hiểu/đọc nhẹ nhàng, được ghi rõ là diễn giải chứ không thay bản dịch.
10. Chú giải điển tích, thuật ngữ, nhân danh, địa danh, chức tước, nghi thức, lịch sử và dị bản.
11. Ghi mức chắc chắn, chỗ khuyết, chữ mờ, OCR nghi ngờ và câu hỏi cần chuyên gia.
12. Nhật ký hiệu đính: ai sửa, sửa gì, ngày nào, dựa trên nguồn nào.

AI/OCR chỉ tạo bản nháp. Người biên tập chịu trách nhiệm phê duyệt bản đọc và bản dịch.

## 4. Thư pháp và bộ mẫu chữ đẹp

Giao diện trình bày năm lựa chọn:
- Chân thư / Khải thư (楷書, kaishu).
- Lệ thư (隸書, lishu).
- Triện thư (篆書, zhuanshu).
- Thảo thư (草書, caoshu).
- Cuồng thảo (狂草, kuangcao) — nhánh phóng túng của Thảo thư, được hiển thị riêng để người dùng dễ chọn, nhưng phân loại học thuật vẫn là một dạng Thảo thư.

Nên có thêm Hành thư (行書, xingshu) như lựa chọn bổ sung vì đây là một thể thư pháp căn bản, dù không nằm trong danh sách ban đầu người dùng nêu.

### Mẫu ký tự/văn bản
Với một cụm mẫu như “天地玄黃”, người dùng có thể chuyển qua lại giữa các thể chữ. Không được giả vờ một tác phẩm lịch sử có đủ cả năm thể nếu không có chứng cứ. Nếu thiếu bản mẫu có nguồn, hiển thị “đang sưu tầm”, không tự tạo bản giả rồi ghi tên danh gia.

### Chuẩn tuyển chọn thẩm mỹ
- Chỉ chọn mẫu có chất lượng nghệ thuật cao, nét bút có thần thái, bố cục cân đối hoặc chủ ý sáng tạo rõ ràng.
- Có tác giả/niên đại/trường phái, chất liệu, kích thước, nguồn lưu trữ và mô tả ngắn.
- Ưu tiên ảnh từ bảo tàng, thư viện, bộ sưu tập có metadata; kiểm tra quyền ảnh trước khi lưu/cung cấp tải xuống.
- Không dùng ảnh watermark hoặc ảnh chất lượng thấp làm mẫu chính.
- Không dùng font máy tính thay thế cho ảnh thư pháp nguyên tác. Font chỉ là fallback để đọc nội dung.
- Cho phép phóng to, xem nét, đối chiếu nhiều bản, nền sáng/tối, xem nguyên văn và âm đọc.
- Ghi rõ bản gốc, bản khắc/rập, bản sao/truyền bản hay bản tái tạo kỹ thuật số.

### Danh gia tham chiếu ban đầu
Đây là danh sách nghệ thuật để nghiên cứu và tuyển mẫu, không phải khẳng định mọi tác phẩm của họ đều phù hợp sở thích người dùng:
- Chân thư: Âu Dương Tuân, Nhan Chân Khanh, Liễu Công Quyền, Triệu Mạnh Phủ.
- Lệ thư: các bia Hán và tác phẩm Lệ thư có hồ sơ bảo tàng.
- Triện thư: Tiểu Triện Tần và các nhà thư pháp/khảo chứng Kim Thạch đời Thanh.
- Thảo thư/Cuồng thảo: Trương Húc, Hoài Tố, Hoàng Đình Kiên, Chúc Doãn Minh; cần chọn từng tác phẩm cụ thể, không chỉ dựa vào tên tuổi.
- Hành thư bổ sung: Vương Hi Chi, Tô Thức, Mễ Phất, Đổng Kỳ Xương, Vương Đạc.

Tên “Điển Anh Chương” người dùng nhắc đến chưa được xác định chắc chắn bằng tên Hán tự/nguồn đáng tin cậy. Không tự suy đoán hoặc gán nhầm tác giả. Đưa vào danh sách chờ xác minh tên và mẫu.

## 5. Khoa nghi, hoa cúng và lịch sử nghi lễ

Mảng ưu tiên cao. Mỗi khoa nghi/hoa cúng cần hồ sơ biên khảo riêng:
- tên gọi và các tên dị xưng;
- truyền thống/tông phái/địa phương;
- văn bản chứng cứ sớm nhất tìm được và giới hạn của chứng cứ;
- bối cảnh lịch sử – xã hội – tôn giáo;
- vì sao nghi thức xuất hiện, đáp ứng nhu cầu nào, được biến đổi ra sao;
- các tổ/đàn/nhánh nghi lễ xuất hiện từ đâu, quan hệ truyền thừa nào được ghi nhận;
- người biên soạn, người truyền dạy, cơ sở thờ tự nếu có chứng cứ;
- trình tự nghi lễ, vai trò người hành lễ, pháp khí, âm nhạc, vật phẩm;
- đối chiếu dị bản và khác biệt vùng miền;
- ảnh/scan từng ấn bản, phiên âm, dịch, chú giải và quyền sử dụng;
- phân biệt lịch sử được chứng minh, truyền thuyết nội bộ và thực hành hiện nay.

Không khẳng định nguồn gốc của một tổ/phái chỉ dựa trên lời truyền miệng chưa đối chiếu. Ghi rõ mức độ chứng cứ và quan điểm khác nhau.

## 6. Lịch sử Phật giáo và nhánh Thiên Chúa giáo về sau

Lịch sử Phật giáo là nhánh tri thức nền, không chỉ là phần chú giải sớ:
- Phật giáo Ấn Độ: bối cảnh, các thời kỳ, bộ phái, kinh điển và tuyến truyền bá;
- Phật giáo Trung Hoa: dịch kinh, các truyền thống/tông phái, thiết chế và nghi lễ;
- Phật giáo Việt Nam: các giai đoạn, Thiền, Tịnh độ, Mật giáo, Phật giáo dân gian, tổ chức và nghi lễ theo vùng;
- lịch sử văn bản, dịch thuật, truyền bản, khắc in, chú giải và giao lưu;
- phân biệt nguồn sơ cấp, nghiên cứu học thuật và truyền thống tôn giáo.

Thiên Chúa giáo/Công giáo là một nhánh độc lập được mở sau:
- lịch sử Kitô giáo và lịch sử Công giáo tại Việt Nam;
- Kinh Thánh, phụng vụ, lịch phụng vụ, thánh nhạc, nghi thức, thuật ngữ;
- thư viện văn bản, lịch sử dòng tu/cộng đoàn và văn hóa địa phương;
- tham vấn người có chuyên môn trong cộng đồng trước khi biên soạn nội dung phục vụ họ.
Không trộn nghi lễ Phật giáo và Công giáo thành một hệ thống; đối thoại liên tôn phải tôn trọng giáo lý và bản sắc riêng.

## 7. Kệ sách dịch đọc nhẹ nhàng

Tạo một nhánh thư viện riêng bên cạnh văn bản cổ và kinh sách:
- thư/đoản văn/ghi chép/tản văn;
- sách triết lý và suy ngẫm đời sống viết theo lối dễ đọc;
- tuyển tập thư từ và các tác phẩm dạng “99 bức thư” hoặc tương tự;
- bản dịch có chú giải tối thiểu, giới thiệu tác giả, bối cảnh và nguồn;
- phân biệt dịch đầy đủ, trích đoạn được phép, tóm lược và diễn giải.

Không mặc định tác phẩm còn bản quyền được phép đăng toàn văn. Mỗi cuốn có trạng thái quyền: public domain / giấy phép mở / đã xin phép / chỉ metadata-liên kết / chưa rõ — chưa nhập.

## 8. Kiến trúc nhẹ và offline-first

- Từ điển lõi, chỉ mục, văn bản đã được cấp quyền và bộ đọc cơ bản chạy offline.
- Chỉ tải gói dữ liệu người dùng chọn; không tải toàn bộ corpus khi cài app.
- Ưu tiên SQLite/JSON chỉ mục nhỏ, tìm kiếm theo ký tự/từ/cụm; lập chỉ mục tăng dần.
- Ảnh thư pháp độ phân giải cao tải theo yêu cầu; thumbnail nhẹ được cache.
- OCR cục bộ chỉ là tùy chọn vì có thể nặng; không ép cài model OCR vào gói lõi.
- Dịch AI cục bộ là gói tải thêm, hiển thị dung lượng và yêu cầu thiết bị.
- OCR đám mây/dịch AI trực tuyến là dịch vụ riêng có hạn mức và xác nhận trước khi gửi ảnh/văn bản.
- Không gửi văn bản riêng tư lên máy chủ nếu người dùng chưa bấm đồng ý.
- Không có dịch vụ đám mây nào là điều kiện để mở từ điển offline đã mua.

## 9. Các mốc nghiệm thu

MVP-1: hai bộ tra cứu có schema riêng, tìm kiếm ký tự Hán và tra chữ Hán Nôm bằng dữ liệu mẫu có quyền; có nguồn và trạng thái chắc chắn.

MVP-2: trình đọc văn bản theo lớp; giữ nguyên bản, Hán-Việt, Pinyin (nếu áp dụng), dịch sát, dịch nghĩa, chú giải.

MVP-3: bộ sưu tập thư pháp 5 lựa chọn + Hành thư bổ sung; tối thiểu một cụm mẫu đối chiếu từ nguồn bảo tàng, có metadata và quyền ảnh.

MVP-4: một hồ sơ biên khảo khoa nghi hoàn chỉnh với nguồn, lịch sử, truyền bản, sơ đồ quy trình và phản biện.

MVP-5: thư viện lịch sử Phật giáo theo timeline và thư viện sách đọc nhẹ nhàng có quyền sử dụng.

MVP-6: nhánh Thiên Chúa giáo sau khi có tư vấn chuyên môn và bộ nguồn riêng.

Mỗi mốc phải có test, nguồn, giấy phép, báo cáo và xác nhận chủ dự án. Không mở khóa phát hành khi mới có khung giao diện.
