# XƯỞNG SỚ HÁN VĂN MINH TRIẾT — QUY CHUẨN BIÊN SOẠN VÀ HIỆU ĐÍNH v0.2

Ngày cập nhật: 21/12/2026  
Trạng thái: Quy chuẩn nội bộ; chưa phải văn bản nghi lễ đã được thẩm định hoặc phê duyệt phát hành.

## 1. Quyết định ngôn ngữ bắt buộc

- **Cấm tuyệt đối dùng Quốc ngữ làm nội dung sớ.** Không tạo mẫu sớ Quốc ngữ, không nạp sớ Quốc ngữ, không in hoặc xuất PDF sớ Quốc ngữ.
- Giao diện quản trị có thể dùng tiếng Việt để hướng dẫn người biên tập; phần văn bản sớ được in phải là Hán văn/Hán Nôm đã được biên soạn hoặc hiệu đính.
- Bản dịch nghĩa tiếng Việt, ghi chú, metadata và hướng dẫn chỉ là lớp nghiên cứu nội bộ; không được ghép vào lòng sớ hay bản in.
- Không dịch máy một văn bản Quốc ngữ cũ sang Hán văn rồi gọi đó là sớ cổ hoặc bản truyền thống.
- Tác phẩm mới phải ghi nội bộ là Minh Triết tân biên; tuyệt đối không gán niên đại, tác giả cổ, tự viện, pháp phái hoặc truyền thừa không có chứng cứ.

## 2. Ba loại văn bản không được nhập nhằng

1. **Minh Triết tân biên:** văn bản mới do dự án biên soạn bằng Hán văn/Hán Nôm; phải có tuyên bố tác phẩm mới, mục đích, thể thức, trường dữ liệu và thẩm định ngôn ngữ/nghi lễ.
2. **Sớ cổ và văn thư Hán Nôm:** phiên chép từ đúng bản chứng; bảo toàn nguyên dạng, dị thể, khuyết trang, lỗi khắc và dấu hiệu vật chất. Không được lấy tên đầu mục làm bằng chứng có toàn văn.
3. **Văn bản thuộc khoa nghi:** chỉ biên tập theo đúng bản nghi và truyền thống xác định; không tách một đoạn rời rồi gắn nhãn Mông Sơn, Thủy Lục, Du Già hoặc Trung Phong Tam Thời.

## 3. Cấu trúc hồ sơ bắt buộc

- document_id, title_han, title_catalogue, genre, tradition, lineage_scope, region_scope.
- authorship_type: minh_triet_new_composition | historical_witness_transcription | critical_edition | ritual_text.
- witness_ids, edition, date_assertion, repository, shelfmark, volume, folio, column, line.
- diplomatic_transcription, normalized_text, han_viet_reading, mandarin_pinyin, nom_reading.
- literal_translation, meaning_translation, commentary, variant_readings.
- rights_image, rights_ocr, rights_transcription, rights_translation, rights_derivative, rights_commercial.
- language_reviewer, ritual_reviewer, review_status, founder_status, version, checksum, change_log.

Mỗi lớp là một trường riêng; không dùng một trường văn bản để chứa lẫn nguyên văn, phiên âm, dịch nghĩa và chú giải.

## 4. Quy trình học thuật

1. Định danh đúng bản chứng/ấn bản và quyền tiếp cận.
2. Lưu ảnh gốc bất biến, checksum, cấu trúc tờ/trang/cột; không ghi đè.
3. Phiên chép ngoại giao: giữ nguyên chữ, dị thể, lỗi, xuống dòng và chỗ khuyết.
4. Lập bản đọc chuẩn; mọi hiệu đính phải có apparatus và lý do.
5. Phiên âm Hán-Việt theo âm đọc đã xác định; Pinyin Quan thoại là trường độc lập, chỉ áp dụng khi phù hợp.
6. Chữ Nôm phải có cách đọc riêng; không áp dụng máy móc âm Hán-Việt/Pinyin.
7. Dịch sát, dịch nghĩa và chú giải tách lớp; ghi rõ phần diễn giải của biên tập viên.
8. Đối chiếu dị bản từng chữ/từng câu; không âm thầm hợp nhất.
9. Hai vòng phản biện độc lập: người đọc Hán văn/Hán Nôm và người am hiểu đúng truyền thống nghi lễ.
10. Founder duyệt phiên bản, quyền và phạm vi công bố.

## 5. Chuẩn riêng cho Minh Triết tân biên

- Chọn thể văn theo công năng và truyền thống được xác định; không mặc định mọi văn bản đều dùng cùng một khuôn.
- Lập bảng thuật ngữ và danh xưng được phép dùng; mọi danh hiệu, thần vị, Phật hiệu, địa danh, niên hiệu, Can Chi phải có căn cứ.
- Xác định phần mở, trình sự, thỉnh/khẩn, phát nguyện/hồi hướng và kết văn chỉ khi thể thức đó phù hợp; không ghép công thức giữa các tông phái.
- Văn phong trang nghiêm, cô đọng, có nhạc tính và nhất quán; tránh lời hứa chắc chắn về tài lộc, sức khỏe, số phận hoặc kết quả siêu hình.
- Bản đầu tiên là bản thảo học thuật Hán văn, chưa được dùng trong hành lễ cho đến khi đủ reviewer và Founder approval.

## 6. Trường dữ liệu và in ấn

- Tách dữ liệu người lập sớ khỏi nội dung văn bản; chỉ thu thập thông tin thật sự cần thiết.
- Bộ render chỉ nhận approved_han_text; không nhận bản dịch nghĩa hay ghi chú.
- Hỗ trợ A3/A4/A5, căn lề, font CJK/Hán Nôm, dàn dòng dọc/ngang theo từng thể thức đã duyệt, ngắt trang, xem trước và kiểm tra font.
- Nếu thiếu chữ Hán/Nôm, còn ký tự Latin/Quốc ngữ, thiếu reviewer hoặc chưa được duyệt: BLOCK xuất bản/in chính thức.
- Bản đọc điện thoại có thể hiển thị từng lớp; lớp dịch nghĩa phải ghi rõ là chú giải nội bộ và không được nhập vào bản in.

## 7. Cổng nghiệm thu

Không được đánh dấu hoàn thành nếu chỉ có tên mục lục, dàn ý, văn bản mẫu, bản OCR chưa kiểm tra hoặc bản dịch chưa phản biện. Mỗi đầu sớ phải có bản văn hoàn chỉnh, trường điền, quy tắc kiểm tra, kiểm thử in, quyền rõ ràng, người hiệu đính và trạng thái Founder.