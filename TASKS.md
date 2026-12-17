# TASKS.md — Sổ đầu việc Minh Triết Phương Đông
Cập nhật: 17/12/2026
Nhánh tích hợp: `feature/commercial-launch-integration-2026-12-17`
PR theo dõi: #76 (đang mở; chưa merge/deploy)

> Trạng thái phản ánh bằng chứng hiện có trong nhánh. Owner chưa được Founder xác nhận phải ghi CHƯA PHÂN CÔNG; không tự nhận đã giao cho agent/người thật.

## Nhóm D — Nghi Lễ Tang Chế & Hiếu Đạo Hải Phòng

Mục tiêu: cung cấp cẩm nang pháp lý–phong tục, checklist 24 giờ đầu, đồng hành giảm stress, danh bạ địa điểm tham khảo và mẫu văn bản tưởng niệm; không thay thế cơ quan y tế, UBND, luật sư, chuyên gia tâm lý hoặc người hướng dẫn nghi lễ.

| Mã | Đầu việc / đầu ra | Owner | Reviewer | Phụ thuộc | Trạng thái |
|---|---|---|---|---|---|
| D-01 | Rà soát pháp lý Hải Phòng: QĐ 2822/2015/QĐ-UBND, Luật Hộ tịch, TT 21/2021/TT-BYT; phân biệt quy định chung với quy chế phường | CHƯA PHÂN CÔNG | QA + nghiên cứu pháp lý | Nguồn chính thức, rà soát hiệu lực | PARTIAL |
| D-02 | Chuyên trang `public-site/hieu-dao-tang-le/index.html`: pháp lý, quy trình Bắc Bộ, tuần tiết, danh bạ tham khảo, disclaimer | CHƯA PHÂN CÔNG | QA nội dung | D-01 | PARTIAL |
| D-03 | Bento card + quick navigation trên `public-site/approved-home.html`, giữ bố cục gọn | CHƯA PHÂN CÔNG | QA UX | D-02 | PARTIAL |
| D-04 | Tab offline `mem` trong `tools/minh-triet-all-in-one-offline.html`, checklist lưu trên thiết bị, đường dẫn cẩm nang | CHƯA PHÂN CÔNG | QA kỹ thuật/privacy | D-02 | PARTIAL |
| D-05 | Xưởng Soạn Sớ PDF: văn khấn tưởng niệm, bài vị, điếu văn, sớ cầu siêu, 49 ngày, 100 ngày, giỗ đầu | CHƯA PHÂN CÔNG | Biên tập nghi lễ + QA | D-01, quyền nội dung | PARTIAL |
| D-06 | Cập nhật build allowlist, sitemap, service-worker cache và validator | CHƯA PHÂN CÔNG | QA độc lập | D-02–D-05 | PARTIAL |
| D-07 | Kiểm thử build thật, responsive desktop/mobile, thao tác checklist, PDF/print, privacy scan và kiểm tra deployment | CHƯA PHÂN CÔNG | QA độc lập | D-01–D-06; GitHub Actions runner | BLOCKED / NOT VERIFIED |

### Tiêu chí nghiệm thu Nhóm D

- [ ] Pháp lý có ngày rà soát, hiệu lực, phạm vi áp dụng; tách luật, quy định địa phương, phong tục và khuyến nghị.
- [ ] Không trình bày mốc khai tử 15 ngày thành yêu cầu “phải xong trước lễ tang” cho toàn thành phố nếu chưa có văn bản địa phương áp dụng cụ thể.
- [ ] Thời gian quàn thi thể đối chiếu TT 21/2021/TT-BYT; trường hợp bệnh truyền nhiễm theo hướng dẫn y tế.
- [ ] Danh bạ ghi địa chỉ/đơn vị, tình trạng xác minh và nhắc gọi xác nhận; không bảo đảm còn chỗ hoặc giá.
- [ ] Nghi thức 3 ngày, 49 ngày, 100 ngày, giỗ đầu, đại tường ghi là tập tục tùy vùng/tôn giáo, không bắt buộc phổ quát.
- [ ] Checklist không thu thập dữ liệu cá nhân nhạy cảm; lưu cục bộ trên thiết bị, có thể đặt lại.
- [ ] Mẫu PDF là bản nháp do dự án biên soạn, có chỗ trống để người dùng kiểm tra; không sao chép bản nghi lễ chưa rõ quyền.
- [ ] Giao diện giữ Modern Web App, không tạo trang dài hoặc đẩy các nút cũ khỏi vùng nhìn đầu tiên.
- [ ] Build và validator chạy thật; browser QA 360/390/412px + desktop; PR checks xanh trước khi xin Founder merge.
- [ ] Không merge/deploy production nếu chưa có phê duyệt Founder.

## Quy tắc cập nhật

Mỗi đầu việc cần evidence bằng commit/PR, kết quả test, file hoặc ảnh QA. Không đổi PARTIAL/BLOCKED sang DONE nếu chưa có bằng chứng độc lập. Nhóm D được tiếp tục theo nhánh PR #76; không sửa nhánh phát hành trực tiếp.
