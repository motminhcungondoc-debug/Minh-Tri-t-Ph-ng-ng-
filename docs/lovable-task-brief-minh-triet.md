# Lovable task brief — Minh Triết Phương Đông
Ngày: 11/12/2026
Trạng thái: CHUẨN BỊ GIAO VIỆC — chưa gửi vào Lovable project.

## Vai trò của Lovable
Chỉ là nhóm thiết kế/prototype độc lập. Không phải nguồn dữ liệu chuẩn, không được tự quyết kiến trúc, nội dung học thuật, giá bán, quyền truy cập hoặc phát hành công khai.

## Mục tiêu giao việc
Tạo một prototype giao diện chất lượng cao cho Minh Triết Phương Đông, lấy trang chủ làm chuẩn thiết kế cho mọi trang con. Ưu tiên trang Tạp chí Biên khảo, Thư viện nghi lễ, Thư viện Hán Nôm, công cụ tra cứu và trang đọc bài.

## Định vị sản phẩm
Một thư viện tri thức phương Đông dễ tiếp cận: người mới hoàn toàn có thể hiểu, người có chuyên môn có thể đọc sâu. Phục vụ người ít điều kiện, người học, người làm nghề, doanh nhân và người có trách nhiệm quản lý/công vụ. Không phô trương, không lên gân, không dùng ngôn ngữ mê tín hoặc quảng cáo quá mức.

## Chuẩn giao diện
- Thanh điều hướng dọc bên trái rõ ràng trên desktop; chuyển thành menu gọn trên mobile.
- Mọi trang con phải dùng chung hệ thiết kế: nền sáng thanh tịnh, bảng màu trầm và ấm, ô chữ nhật bo góc vừa phải, viền nhẹ, bóng đổ rất tiết chế.
- Typography đọc lâu không mỏi: phân cấp H1/H2/H3 rõ, body text 16–18px desktop, line-height 1.75–2, hỗ trợ tiếng Việt và chữ Hán; không dùng font trang trí cho đoạn dài.
- Không dùng quá nhiều hiệu ứng, animation, parallax, video autoplay, thư viện nặng hoặc ảnh quá lớn.
- Mobile-first; kiểm tra chiều rộng 360px và 390px, không tràn ngang; ưu tiên máy cấu hình yếu và mạng chậm.
- Tách nội dung phổ thông và chuyên sâu bằng nhãn/accordion; không biến mọi thứ thành dashboard dày đặc.
- Giữ nguyên tên, vai trò tác giả: Viễn Phương (bút danh), Hàn Viễn (hiệu), Lâm Mộc Lan (bút danh văn chương). Không gộp hoặc tự đổi.

## Ranh giới bắt buộc
1. Không kết nối GitHub, không clone/sync repository, không sửa nhánh release, không deploy Render/Vercel.
2. Không bật Lovable Cloud, Supabase, database, auth, storage, Edge Functions, Stripe hoặc cổng thanh toán.
3. Không dùng API trả phí, model trả phí, dịch vụ ngoài có phí, stock asset trả phí hoặc plugin cần subscription.
4. Không tạo tài khoản TikTok/YouTube/Facebook/Zalo, không đăng bài, không xin quyền đăng nhập hoặc quyền truy cập tài khoản.
5. Không thêm module Luật/Pháp luật vào Minh Triết. Dự án luật sẽ xây riêng sau này.
6. Không sửa hoặc xóa nội dung hiện có, không tự tạo nguồn học thuật, không tự đặt giá, không tuyên bố tính năng chưa được kiểm thử.
7. Chỉ tạo prototype tĩnh và bản mô tả giao diện; không tạo backend hay lưu dữ liệu cá nhân.
8. Không tiếp tục build nếu Lovable báo cần mua credits, nâng gói, bật dịch vụ tính phí hoặc cần quyền truy cập rộng hơn.

## Đầu ra cần giao
- Một trang prototype cho Tạp chí Biên khảo với hero, mô tả tôn chỉ, bộ lọc chuyên mục, thẻ bài và trang đọc bài.
- Bộ component/tokens dùng lại cho các trang con.
- Desktop/mobile screenshot hoặc preview.
- Danh sách thành phần được tái sử dụng, file nào đã tạo và mọi giới hạn.
- Bảng đối chiếu: yêu cầu nào đã làm, chưa làm, cần quyết định.
- Không được đánh dấu “hoàn thành” nếu mới có ảnh minh họa hoặc màn hình tĩnh.

## Cách nghiệm thu
Chủ dự án duyệt prototype trước. Sau đó ChatGPT đối chiếu với mã nguồn hiện tại, kiểm tra accessibility, responsive, tốc độ, đường dẫn và nội dung. Chỉ các thay đổi được duyệt mới được chuyển qua GitHub branch riêng và PR; không đồng bộ thẳng vào nhánh public.
