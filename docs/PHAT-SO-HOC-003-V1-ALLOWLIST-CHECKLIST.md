# Checklist đưa Phật Số Học 003 vào V1 — allowlist

**Trạng thái:** DRAFT — CHỜ QUYẾT ĐỊNH XUẤT BẢN CỦA FOUNDER  
**Ngày ghi nhận:** 2026-12-17  
**Phạm vi:** Chỉ ghi nhận đường dẫn và các bước chuẩn bị. Tài liệu này KHÔNG sửa file build, allowlist đang dùng, cấu hình phát hành hoặc nội dung HTML.

## Đường dẫn chính xác cần thêm

`public-site/approved-samples/phat-so-hoc-003.html`

Đây là đường dẫn repository tương đối cần được đưa vào allowlist V1 khi Founder quyết định xuất bản.

## Checklist trước khi mở allowlist

- [ ] Founder xác nhận cho phép đưa Phật Số Học 003 vào V1.
- [ ] Xác định đúng tệp allowlist đang được nhánh phát hành sử dụng tại thời điểm thực hiện; không đoán tên hoặc tự tạo một allowlist thay thế.
- [ ] Thêm đúng một mục đường dẫn `public-site/approved-samples/phat-so-hoc-003.html` vào allowlist hiện hành.
- [ ] Không thay đổi hoặc di chuyển HTML nguồn đã được duyệt.
- [ ] Kiểm tra đường dẫn phân phối sau build giữ đúng cấu trúc thư mục và không bị đổi tên.
- [ ] Xác nhận trang hiển thị trên mobile/desktop, liên kết nội bộ và tài nguyên phụ trợ.
- [ ] Kiểm tra nội dung vẫn ghi rõ dữ liệu giả lập, giới hạn phương pháp và không phải chẩn đoán/dự báo.
- [ ] Kiểm tra privacy: không có dữ liệu cá nhân thật, thông tin khách hàng hoặc metadata quản trị.
- [ ] Chạy validator/build trên nhánh phát hành riêng sau khi có chỉ thị; lưu commit và CI run tương ứng.
- [ ] Chỉ công khai sau khi Founder nghiệm thu riêng.

## Ranh giới thay đổi

- Tệp HTML nguồn: `public-site/approved-samples/phat-so-hoc-003.html` — không chỉnh sửa trong checklist này.
- File allowlist: chưa chạm tới; chỉ cập nhật khi có quyết định xuất bản và xác định được file allowlist thực tế.
- Build output / release branch / PR #74 / Render production: không thay đổi.
- Trạng thái hiện tại: NOT ALLOWLISTED BY THIS CHANGE / NOT PUBLISHED BY THIS CHANGE.

## Bằng chứng cần lưu khi xuất bản

- Commit thêm allowlist.
- Tên và đường dẫn file allowlist được sửa.
- Diff chứng minh chỉ thêm đúng đường dẫn mẫu.
- CI/build run trên đúng commit.
- Kết quả kiểm tra mobile và desktop.
- Quyết định Founder cho phép xuất bản.

**Kết luận:** Khi được phê duyệt, mục cần thêm là `public-site/approved-samples/phat-so-hoc-003.html`. Tài liệu này chỉ mở sẵn checklist, không tự ý sửa file build hoặc allowlist.
