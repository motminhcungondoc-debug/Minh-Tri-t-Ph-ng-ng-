# PHỤ LỤC ĐÍNH CHÍNH — SẢN PHẨM ĐỘC LẬP VÀ KHỐI NỘI DUNG RIÊNG
Ngày: 21/12/2026
Trạng thái: Bản làm việc nội bộ — chờ Founder duyệt

## 1. Quyết định kiến trúc
Mỗi phần mềm/mô-đun thương mại là một sản phẩm độc lập, có bộ nội dung, dữ liệu, phương pháp, engine, giao diện chức năng, phiên bản, kiểm thử, quyền sở hữu và điều khoản cấp phép riêng. Không được lấy một bộ nội dung chung rồi thay tên lĩnh vực hoặc dùng một mẫu luận giải áp lên mọi sản phẩm.

Có thể dùng chung hạ tầng kỹ thuật (đăng nhập, lưu trữ, xuất PDF, bảo mật, nhật ký, thanh toán khi được duyệt), nhưng hạ tầng chung không làm mất tính độc lập của sản phẩm trí tuệ.

## 2. Phân biệt hai loại sản phẩm
### A. Phần mềm chuyên môn độc lập
- Phật Số Học.
- Phong Thủy.
- Tử Vi.
- Địa Lý.
- Sinh Trắc Vân Tay.
- Tâm Lý Học.
- Thần Số Học.
- Kinh Dịch/Bát Tự theo phạm vi sản phẩm riêng.
- Tổng luận Minh Triết là lớp tổng hợp tùy chọn, không thay thế hay sửa kết quả gốc của các phần mềm thành phần.

Mỗi phần mềm có kho tri thức và quy tắc riêng. Nội dung có thể tham chiếu khái niệm chung nhưng phải được viết lại theo ngữ cảnh, không sao chép block giữa các module.

### B. Các mô-đun sách/ấn phẩm bán độc lập
1. **Lịch Vạn Niên và chọn ngày giờ**: tập hợp sách, lịch, quy tắc ngày giờ theo từng hệ phái; giá định hướng 199.000 đồng trọn đời.
2. **Tử Vi theo năm**: tập hợp các ấn phẩm Tử Vi từng năm, có phiên bản/năm áp dụng rõ; giá định hướng 199.000 đồng trọn đời.
3. **Phong Thủy và Địa Lý**: tập hợp sách chuyên môn theo chủ đề; giá định hướng 199.000 đồng trọn đời.
4. **Thư viện sách Minh Triết / Xưởng biên tập**: tập hợp các đầu sách được biên tập, chuẩn hóa và xuất bản chuyên nghiệp; tác giả/đơn vị đứng tên phải theo hồ sơ quyền và quyết định cuối cùng của Founder.

Giá 199.000 đồng là đề xuất thương mại của Founder, chưa được bật thanh toán. Phải tính chi phí cập nhật, quyền nội dung, hỗ trợ, hoàn tiền và điều kiện sử dụng trước khi mở bán.

## 3. Quy tắc hiểu mục tiêu 500 khối
“500 khối” là mục tiêu khối tri thức có nội dung thực chất, khác biệt theo lĩnh vực; tuyệt đối không phải 500 bản sao của một mẫu chung. Mỗi khối có:
- ID riêng, module riêng, chủ đề riêng và phiên bản.
- Nội dung đầy đủ: khái niệm, bối cảnh, quy tắc/phương pháp, ví dụ, trường hợp ngoại lệ, giới hạn và lỗi thường gặp.
- Hồ sơ chứng cứ nội bộ, tình trạng quyền, tác giả/biên tập, reviewer và lịch sử sửa đổi.
- Kiểm tra trùng lặp ngữ nghĩa với các khối cùng module và các module khác.
- Trạng thái: DRAFT / NEEDS_EVIDENCE / RIGHTS_BLOCKED / REVIEW / READY_FOR_FOUNDER / APPROVED.

Không cộng đề cương, tiêu đề, prompt, seed rỗng, văn bản AI chưa kiểm duyệt hoặc các biến thể câu chữ vào số lượng hoàn thành. Bảng quota theo từng phần mềm giữ ở trạng thái mục tiêu dự kiến cho đến khi Founder chốt rõ số lượng độc lập cần có ở mỗi module; không tự diễn giải “500 tổng” thành “500 cho mỗi phần mềm” hoặc ngược lại.

## 4. Nguyên tắc sở hữu và đứng tên
- Tác phẩm mới do Founder đặt hàng/biên tập phải có hồ sơ tác giả, người đóng góp, ngày tạo, phiên bản và thỏa thuận quyền phù hợp.
- Không tự gắn tên Founder vào bản dịch, bản sao, bản phục dựng hoặc tác phẩm của người khác.
- Với sách tập hợp, phải lập danh mục từng tác phẩm, phân loại public domain / được cấp phép / do dự án sáng tác / chưa rõ quyền. Chỉ nhóm đủ quyền mới được đưa vào bản thương mại.
- Không tuyên bố độc quyền đối với tri thức dân gian, giáo lý, phương pháp cổ hoặc văn bản thuộc phạm vi công cộng; bảo hộ phần biểu đạt mới, biên tập sáng tạo, cấu trúc tuyển chọn và phần mềm theo pháp luật áp dụng.

## 5. Cổng nghiệm thu độc lập
Mỗi sản phẩm cần một bộ kiểm thử riêng, gồm:
- nội dung và thuật ngữ đặc thù;
- quy tắc/engine và dữ liệu đầu vào;
- ví dụ chuẩn, ca biên và ca sai;
- kiểm tra quyền tư liệu;
- kiểm tra riêng tư/an toàn;
- kiểm tra PDF/mobile và khả năng sử dụng;
- reviewer phù hợp lĩnh vực;
- Founder duyệt nội dung và duyệt thương mại ở hai quyết định riêng.

## 6. Quyết định chưa được tự ý thực hiện
Không merge, deploy, bật thanh toán, ký giấy phép, công bố tác giả/nhà xuất bản hoặc đưa sách chưa rõ quyền ra bán nếu chưa có quyết định Founder.
