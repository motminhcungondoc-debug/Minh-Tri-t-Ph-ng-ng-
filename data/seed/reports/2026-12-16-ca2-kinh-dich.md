# BÁO CÁO CA 2 — KINH DỊCH
Ngày: 2026-12-16
Trạng thái: DRAFT (đã tạo vertical slice nội bộ; chưa nghiệm thu, chưa xuất bản). CI run: none; workflow không theo dõi data/seed, nên CI là NOT VERIFIED, không phải PASS.

## 1. Phạm vi đã thực hiện
Tạo hai hồ sơ nghiên cứu độc lập:
1. Quẻ 01 — Thuần Càn ䷀.
2. Quẻ 02 — Thuần Khôn ䷁.

Mỗi hồ sơ có:
- Kinh văn chữ Hán và âm Hán-Việt.
- Dịch nghĩa mới do dự án tự biên soạn.
- Quái từ, Thoán truyện, Đại Tượng và Tiểu Tượng.
- Sáu hào đầy đủ; có ghi riêng Dụng Cửu/Dụng Lục.
- Phần chú giải truyền thống được tách khỏi diễn giải hiện đại của dự án.
- Bối cảnh lịch sử và giới hạn áp dụng, gồm cảnh báo về diễn giải giới/quan hệ quyền lực trong chú giải cổ.
- Đối chiếu triết học và tâm lý học hiện đại có dẫn nguồn.
- Câu hỏi tự quán, bài tập 7 ngày và giới hạn phương pháp.
- Nguồn, quyền và checklist hiệu đính chỉ lưu trong seed nội bộ.

## 2. Artifact và commit
Nhánh: research/kinh-dich-qian-kun-vertical-slice-2026-12-16
Base: release/public-review-2026-12-11-v2 @ c5df1cb55286a06a952f59a1a7288f0bcfe898c3
Branch head: 2117bfa2cae72bc239bbf280bb243ce66e8505f4
Commits:
- Càn: 6dfbdfd2058a7fc8649a2f8606779cd848680858
- Khôn: 2117bfa2cae72bc239bbf280bb243ce66e8505f4 (đã cập nhật dị văn và dấu câu theo nguồn đối chiếu)
Files:
- data/seed/kinh-dich/01-thuan-can.md
- data/seed/kinh-dich/02-thuan-khon.md

Compare với base: 2 commits ahead, 0 behind; chỉ thêm hai file seed.
PR: chưa tạo — đây là gói nghiên cứu nội bộ, chưa qua hiệu đính độc lập và chưa có HTML public đã làm sạch.

## 3. Đối chiếu học thuật ban đầu
- Văn bản Càn đối chiếu 《周易正義/01乾》 và trang kinh văn 《周易/乾》 trên Wikisource.
- Văn bản Khôn đối chiếu 《周易正義/01坤》 và một bản Tứ Khố toàn thư của 《周易卦爻經傳訓解》.
- Ghi nhận dị văn chữ phồn/giản, 無/无, 貞/贞, 大和/太和 và khác biệt ngắt câu ở đoạn 先迷後得主 / 利西南得朋. Không tự xóa dị văn.
- Phần tâm lý học đối chiếu Gollwitzer (1999), Gollwitzer & Sheeran (2006), Macri & Rogge (2024). Các nghiên cứu này hỗ trợ thảo luận về kế hoạch hành động và linh hoạt tâm lý; không chứng minh Kinh Dịch có giá trị dự báo khoa học.
- Dịch nghĩa và diễn giải dự án là nội dung mới, chưa được chuyên gia Hán học/Hán Nôm hiệu đính.

## 4. Số lượng và trạng thái
- Hoàn thành bản nháp nghiên cứu: 2/64 quẻ (Thuần Càn, Thuần Khôn).
- Hoàn thành bản nháp cho hào thường: 12/384 hào (6 hào mỗi quẻ).
- Dụng Cửu và Dụng Lục có ghi riêng, không tính vào mẫu số 384 hào.
- 62 quẻ còn lại: chưa làm trong ca này.
- 372 hào thường còn lại: chưa làm trong ca này.
- QA độc lập: chưa có.
- CI: không có workflow run gắn với các commit seed; không coi việc không có run là PASS.
- Public HTML: 0.
- Merge/deploy: 0.

## 5. Việc tiếp theo trước khi public
1. Đối chiếu ít nhất hai bản chứng cho từng quẻ, ghi rõ nguồn bản khắc/ấn bản, dị văn và dấu câu.
2. Người hiệu đính độc lập kiểm tra Hán-Việt và dịch nghĩa từng hào.
3. Tách rõ lời chú giải Vương Bật/Khổng Dĩnh Đạt, các truyền thống khác và diễn giải nguyên tác của dự án.
4. Kiểm tra quyền ảnh scan riêng với quyền văn bản cổ.
5. Chỉ tạo HTML public đã làm sạch metadata sau khi nội dung đạt QA; chạy privacy validator, exact allowlist, CI xanh trên đúng SHA rồi mới đủ điều kiện PR/Merge theo quy chế Founder.
