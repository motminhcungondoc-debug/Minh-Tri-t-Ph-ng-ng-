# Quảng cáo banner khu vực đọc miễn phí

## Phạm vi
- Chỉ classic responsive banner, hai vị trí `mid` và `end` trong PSH-SAMPLE-001.
- Kinh Dịch: cấu hình đã dự trù các route `/tra-cuu-kinh-dich/` và `/kinh-dich/`, nhưng chỉ bật sau khi trang tra cứu công khai được đưa vào allowlist và có marker `data-free-reading-page="true"`.
- Trang chủ, bảng giá, đặt dịch vụ, intake và Zalo không được nạp `ad-slot.js`.

## Cấu hình
Sửa `public-site/ads/ad-config.js`:
- `provider: 'disabled'` để tắt hoàn toàn (mặc định).
- Google: chọn `adsense`, thay Publisher ID `ca-pub-...` và hai slot ID dạng số; định dạng hiển thị ngang responsive.
- Adsterra: chọn `adsterra`, dán đúng mã classic Banner vào `adsterraBannerCode`.
- Không dùng Popunder, Pop-under, Social Bar, Interstitial hoặc Smartlink. Không dán mã vào trang khác.

## Cổng an toàn
`ad-slot.js` yêu cầu đồng thời route nằm trong allowlist và trang có `data-free-reading-page="true"`. Chỉ `mid` và `end` được chấp nhận. Khi chưa có cấu hình hợp lệ, slot bị gỡ khỏi DOM và không để khoảng trống. Banner nằm trong luồng nội dung, không overlay, không tự chuyển trang.

## Kiểm tra trước khi bật
1. Xác nhận tài khoản Publisher và quyền sử dụng mã.
2. Kiểm tra chính sách quyền riêng tư, cookie/consent theo vùng người truy cập và yêu cầu của nhà cung cấp.
3. Chạy build, validator và kiểm tra thủ công ở 360/390/412 px.
4. Chỉ sau Founder duyệt mới điền mã thật và phát hành.

## Điều kiện còn thiếu
Trang tra cứu Kinh Dịch công khai chưa nằm trong allowlist public của nhánh app-shell hiện tại; route chỉ được dự trù, chưa phải nơi quảng cáo đang hiển thị. Thông tin pháp nhân/địa chỉ/email chính thức cũng chưa được xác minh; trang Liên hệ hiện dùng kênh Zalo đã có trong luồng tiếp nhận.