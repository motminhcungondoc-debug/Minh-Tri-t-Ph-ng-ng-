# Minh Triết Phương Đông — kế hoạch hoàn thiện kho nội dung độc lập cho livestream

Ngày cập nhật: 21/12/2026
Trạng thái: kế hoạch thực thi nội bộ; không phải nghiệm thu hay phê duyệt public.

## Quyết định Founder phải được giữ
- Mỗi phần mềm/lĩnh vực chuyên môn có kho nội dung riêng, 500 khối mục tiêu cho từng phần mềm; không chia sẻ khối giữa phần mềm rồi đổi tên.
- Nội dung của từng lĩnh vực có taxonomy, thuật ngữ, phương pháp, dữ liệu, engine, test vectors, phiên bản, hồ sơ quyền và reviewer riêng.
- Không cộng tiêu đề, đề cương, prompt, seed rỗng, biến thể câu chữ, nội dung AI chưa kiểm tra hoặc block trùng vào số đã hoàn thành.
- Giữ UI cổ điển đã duyệt; không merge, deploy, thay production, bật thanh toán hoặc công bố tư liệu chưa duyệt.
- Không đưa nguồn tham khảo, source register, dữ liệu nghiên cứu riêng, raw seed hoặc thông tin nội bộ vào app công khai. Provenance vẫn lưu trong kho nội bộ.

## Cách tổ chức 500 khối cho MỖI phần mềm
Mỗi kho bắt đầu bằng một registry độc lập:
1. 01–050: khái niệm, phạm vi, thuật ngữ, lịch sử và các trường phái.
2. 051–150: quy tắc, cấu trúc, phương pháp và điều kiện áp dụng.
3. 151–250: diễn giải theo chủ đề, ví dụ có kiểm soát, tình huống giả lập.
4. 251–350: trường hợp biên, ngoại lệ, phản ví dụ, điểm bất đồng giữa trường phái.
5. 351–425: câu hỏi thực hành, bài tập, hướng dẫn sử dụng, mẫu đầu ra.
6. 426–475: giới hạn, an toàn, quyền riêng tư, FAQ, lỗi thường gặp.
7. 476–500: bộ kiểm tra, golden examples, regression cases và hướng dẫn reviewer.

Phân bổ trên chỉ là khung quản trị; từng phần mềm phải thiết kế taxonomy chuyên biệt trước khi sản xuất batch. Không áp một khuôn nội dung vào mọi lĩnh vực.

## Cổng bắt buộc cho mỗi block
- ID bất biến; product_id; module_id; topic_id; version; ngôn ngữ.
- Nội dung nguyên gốc, có ích độc lập, không lặp ngữ nghĩa.
- Loại khẳng định: dữ kiện / truyền thống-trường phái / giả thuyết dự án / dữ liệu khách tự khai / câu hỏi phản tư.
- Provenance và quyền nội bộ; không tự tạo nguồn, số trang, trích dẫn.
- Phương pháp/điều kiện áp dụng/ngoại lệ/giới hạn.
- Ví dụ hoặc test vector khi có phép tính.
- Người viết, biên tập, reviewer độc lập, ngày review, changelog.
- Chỉ public khi qua QA, quyền sử dụng và Founder approval.

## Danh sách kho độc lập
- MT-PSH: Phật Số Học.
- MT-DKSH: Duyên Khởi Số Học.
- MT-TV: Tử Vi Đẩu Số.
- MT-BT: Bát Tự / Tứ Trụ.
- MT-PT: Phong Thủy (tách từng trường phái).
- MT-DL: Địa Lý / Tả Ao (không đồng nhất với khoa học địa lý hiện đại).
- MT-STVT: Sinh trắc vân tay / dermatoglyphics (chỉ giáo dục, không suy IQ/tính cách/nghề nghiệp).
- MT-NT: Nhân tướng học truyền thống (tách khỏi sinh trắc khoa học).
- MT-CT: Chỉ tay / thuật xem tay truyền thống (không suy tuổi thọ hay bệnh lý).
- MT-NSH: Thần số học (Pythagoras, Chaldean và biến thể là các kho/phương pháp tách biệt).
- MT-KD: Kinh Dịch (64 quẻ/384 hào, bản văn/dịch/chú giải/dị bản).
- MT-QA: Quẻ Quan Âm (bản nền, thứ tự, dị bản, quyền và phần sáng tác riêng tách biệt).
- MT-KN: Khoa nghi (mỗi truyền thống/nghi quỹ/bản chứng riêng).
- MT-So: Sớ sách (mỗi thể loại, bản chứng, ngôn ngữ và phiên bản riêng).
- MT-HV: Hán Việt (âm đọc, quy tắc, từ nguyên và dị đọc riêng).
- MT-HN: Hán Nôm (ảnh gốc, phiên chép, chuẩn hóa, âm đọc, dịch và chú giải tách lớp).
- MT-LV: Lịch Vạn Niên / lịch pháp (múi giờ, tiết khí, quy ước lịch, test ngày biên).

Danh sách này là các kho cần kiểm kê/triển khai; không phải bằng chứng đã có 500 khối trong từng kho.

## Trạng thái khởi tạo đã xác minh ngày 21/12/2026
- Phật Số Học: 49 bản ghi JSON ở ba batch (10 + 22 + 17), 49 ID duy nhất, JSON hợp lệ; chưa được nghiệm thu chuyên môn. Tên tệp batch-15 lệch số lượng thực tế 17.
- Sớ/Khoa nghi: 8 mẫu Sớ Quốc ngữ + 5 khung Khoa nghi do dự án biên soạn; chưa phải bản cổ, chưa có reviewer độc lập hoặc xác nhận quyền thương mại.
- Các kho khác: không được tự tuyên bố đủ 500; phải kiểm kê bằng tệp/registry và bằng chứng riêng.
- Gemini/DeepSeek: chưa có bằng chứng kết nối và nhận việc; không ghi là reviewer.

## Thứ tự sản xuất ưu tiên
1. Hoàn tất đặc tả phương pháp và QA Phật Số Học; mở rộng batch nội dung có provenance.
2. Hoàn thiện Lịch pháp/Can Chi vì là nền tính toán cho Tử Vi và Bát Tự.
3. Xây đặc tả độc lập cho Tử Vi và Bát Tự, sau đó test vectors biên.
4. Tách Phong Thủy, Địa Lý/Tả Ao và các trường phái.
5. Kinh Dịch 64/384; Quẻ Quan Âm theo bản nền có chứng cứ.
6. Sinh trắc vân tay, Nhân tướng, Chỉ tay và Thần số học tách bạch, ghi giới hạn.
7. Khoa nghi, Sớ sách, Hán Việt, Hán Nôm theo bản chứng và quyền.
8. Tích hợp từng phần vào giao diện cổ điển sau khi kiểm thử; không đưa nguồn vào app.

## Quy tắc báo cáo
Chỉ báo số block đã được xác minh bằng registry thật; báo riêng DRAFT / NEEDS_EVIDENCE / RIGHTS_BLOCKED / REVIEW / READY_FOR_FOUNDER / APPROVED. Không báo tiến độ dự kiến như kết quả.