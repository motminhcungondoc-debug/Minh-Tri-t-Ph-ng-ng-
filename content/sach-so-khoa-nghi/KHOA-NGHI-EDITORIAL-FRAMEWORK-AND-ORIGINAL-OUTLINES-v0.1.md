# THƯ VIỆN KHOA NGHI MINH TRIẾT — QUY CHUẨN KHẢO CỨU VÀ BIÊN TẬP v0.2

Ngày cập nhật: 21/12/2026  
Trạng thái: Quy chuẩn nghiên cứu nội bộ; không phải nghi quỹ của bất kỳ tông phái/tự viện nào.

## 1. Nguyên tắc không thể vi phạm

- Khoa nghi Phật giáo truyền thống phải đối chiếu đúng từng bản nghi, từng truyền bản, từng pháp phái và vùng thực hành.
- Không sáng tác vài đoạn rồi gắn tên Mông Sơn, Thủy Lục, Du Già, Trung Phong Tam Thời hoặc bất kỳ nghi quỹ truyền thống nào.
- Không ghép trình tự từ nhiều bản thành một nghi thức giả định.
- Tên bộ sách, mục lục thư viện, video thực hành hoặc một đoạn trích không chứng minh đã có toàn văn.
- Sớ sách và Khoa nghi là hai thư viện độc lập; quan hệ giữa chúng chỉ được ghi khi chứng bản xác nhận.
- Không đưa source register, URL, shelfmark, scan hoặc metadata nghiên cứu lên giao diện khách hàng.

## 2. Hồ sơ khoa nghi

Mỗi collection và mỗi witness là một hồ sơ riêng:
- ritual_id, title_original, title_variants, tradition, school_or_lineage, region, function.
- witness_id, edition, date, creator_assertion, repository, shelfmark, volume, folio_range, page_count.
- sequence_map, officiant_roles, ritual_actions, objects, spoken_text_ids, timing, preconditions, exclusions.
- diplomatic_transcription, critical_text, reading, translation, commentary, variant_readings.
- rights, reviewers, approval, version, checksum, change_log.

Không sao chép metadata từ bản này sang bản khác; không gộp số trang, tác giả, niên đại hoặc số khoa khi các catalogue bất đồng.

## 3. Quy trình biên khảo

1. Xác định chính xác tên tác phẩm, truyền thống và câu hỏi nghiên cứu.
2. Lập danh sách witness; phân biệt bản in, thủ bản, bản số hóa, bản tái bản và bản diễn hành.
3. Định danh quyền ảnh, OCR, phiên chép, dịch, phái sinh và thương mại.
4. Lập bản đồ cấu trúc từ mục lục và ảnh; không suy diễn phần mất.
5. Phiên chép ngoại giao theo từng trang/tờ/cột/dòng.
6. Hiệu đính bản đọc và ghi apparatus; mọi chữ không rõ để [khuyết] hoặc [chưa định chữ].
7. Phiên âm, dịch sát, dịch nghĩa và chú giải thành lớp riêng.
8. Đối chiếu các dị bản; lập bảng khác biệt và giải thích quan hệ nếu có bằng chứng.
9. Mời người am hiểu đúng pháp phái/nghi lễ phản biện; người đọc Hán Nôm kiểm tra văn bản.
10. Founder duyệt bản biên tập, quyền và phạm vi sử dụng.

## 4. Các nhánh cần lập hồ sơ riêng

- Mông Sơn: không đồng nhất mọi khoa thí thực hoặc mọi văn bản mang tên Mông Sơn.
- Thủy Lục: tách Thủy Lục chư khoa, Thủy Lục toàn tập và từng bản/ấn bản; không chuyển số khoa từ bản này sang bản khác.
- Du Già: ghi rõ văn bản, hệ truyền thừa và chức năng; không dùng tên gọi chung làm chứng cứ.
- Trung Phong Tam Thời Hệ Niệm: xác định đúng văn bản, bản nghi, trình tự và truyền thống; một video một thời không đại diện toàn bộ nghi quỹ.
- Khoa cúng Phật, Cúng Ngọ, sám hối, khai kinh, tang chế, chẩn tế và lễ tiết: mỗi hệ văn bản/địa phương là hồ sơ riêng.
- Các nghi lễ Đạo giáo, Tứ phủ, Trần Triều và tín ngưỡng dân gian không được phân loại thành Phật giáo nếu không có căn cứ.

## 5. Phân biệt trạng thái

catalogued → witness_identified → rights_reviewed → transcribed → critically_edited → readings_reviewed → translated → ritual_reviewed → founder_approved → publication_eligible.

Mỗi trạng thái cần bằng chứng kiểm tra được. Không tự nhảy trạng thái; không gọi catalogued là complete.

## 6. Trải nghiệm AI và giao diện

- Giữ bố cục, màu sắc, kiểu chữ và điều hướng cũ đã được Founder duyệt; nâng cấp theo hướng bổ sung chức năng trong khung cũ, không dựng một UI mới.
- Tạo luồng làm việc theo hồ sơ: chọn truyền bản → xem bản đồ cấu trúc → mở ảnh/trang → đối chiếu phiên chép → xem dị bản → chuyển giữa nguyên văn/âm đọc/dịch/chú giải.
- AI có thể OCR nháp, phân đoạn, gợi ý dị thể, tìm điểm bất nhất và tạo báo cáo đối chiếu; mọi gợi ý phải chỉ rõ vị trí và mức tin cậy.
- AI không được tự điền chữ khuyết, tự đặt niên đại/tác giả, tự xác nhận truyền thừa, tự hợp nhất dị bản hoặc tự duyệt nội dung nghi lễ.
- Giao diện phải hiển thị rõ trạng thái chứng cứ và trạng thái duyệt; nội dung chưa đủ điều kiện không có nút xuất bản/in dùng trong hành lễ.

## 7. Cổng nghiệm thu

Một khoa chỉ được đánh dấu hoàn thành khi có toàn văn trong phạm vi xác định, witness cụ thể, quyền rõ ràng, phiên chép/hiệu đính/phiên âm/dịch nghĩa, bảng dị bản, phản biện đúng chuyên môn, bộ test và Founder approval.