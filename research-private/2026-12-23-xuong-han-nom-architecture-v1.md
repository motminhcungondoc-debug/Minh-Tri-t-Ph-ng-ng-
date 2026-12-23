# Xưởng Hán Nôm / Xưởng Sớ Điệp — kiến trúc dữ liệu v1

Ngày: 23/12/2026
Trạng thái: PRIVATE / DRAFT — chưa có nội dung nghi lễ được thẩm định, chưa public, chưa bật thanh toán.

## 1. Nguyên tắc
- Đây là hệ quản trị tư liệu, biên tập và xuất bản văn bản nghi lễ theo truyền thống/địa phương; không tự nhận có một bản nghi lễ duy nhất đúng cho mọi cộng đồng.
- Mỗi mẫu phải có nguồn, vùng miền, tông phái/cộng đồng, người biên soạn hoặc thẩm định, niên đại nếu biết, quyền sử dụng và lịch sử sửa đổi.
- Không tự động dịch/đổi chữ Hán bằng thay thế ký tự đơn giản. Phồn thể/Giản thể có dị thể, âm đọc và nghĩa phụ thuộc văn cảnh.
- Chân/Khải, Thảo, Lệ, Triện là bốn kiểu trình bày; không phải bốn bản dịch. Chỉ render bằng font/glyph có quyền sử dụng hoặc ảnh thư pháp được cấp phép.
- Phật sự, Tứ Phủ, Kỳ Yên/Sao Hạn, Thổ Công/Điền Trạch, Gia Tiên/Tang Lễ, Thành Hoàng và văn khấn phụ trợ phải có workflow thẩm định riêng.
- Tách dữ liệu tư liệu khỏi nội dung public. research-private không được copy vào public build.

## 2. Năm lớp văn tự bắt buộc
Mỗi đoạn/câu có thể chứa:
1. traditional: Hán tự phồn thể.
2. simplified: Hán tự giản thể (có thể null nếu chưa có bản đối chiếu đáng tin).
3. han_viet: âm Hán Việt, ghi rõ quy ước đọc.
4. pinyin: Hanyu Pinyin có dấu thanh, nêu chuẩn/biến thể nếu cần.
5. meaning_vi: dịch nghĩa tiếng Việt, có chú giải thuật ngữ nghi lễ.

Mỗi trường có trạng thái riêng: verified, review_required, not_applicable, missing. Không tự điền bằng AI rồi đánh dấu verified.

## 3. Danh mục khoa nghi
- phat_su: Phật sự.
- tu_phu: Tứ Phủ.
- ky_yen_sao_han: Kỳ Yên / Sao Hạn.
- tho_cong_dien_trach: Thổ Công / Điền Trạch.
- gia_tien_tang_le: Gia Tiên / Tang Lễ.
- thanh_hoang: Thành Hoàng.
- van_khan_phu_tro: Văn khấn phụ trợ.
Mỗi khoa nghi có thể có nhiều phiên bản theo địa phương, cơ sở thờ tự, hệ phái và dịp lễ. Không coi các nhóm là đồng nhất.

## 4. Cấu trúc thư mục đề xuất
data/xuong-han-nom/
  README.md
  schema/
    text-unit.schema.json
    ritual-template.schema.json
    family-profile.schema.json
  registries/
    ritual-domains.json
    script-styles.json
  templates/
    phat-su/
    tu-phu/
    ky-yen-sao-han/
    tho-cong-dien-trach/
    gia-tien-tang-le/
    thanh-hoang/
    van-khan-phu-tro/
  sources/
    bibliography.json
  fixtures/
    validation-cases.json

Đây là cấu trúc đích; chưa tạo đủ thư mục/mẫu trong PR này.

## 5. Hồ sơ gia đình và tuổi mụ
- Chỉ thu thập trường cần thiết; tên, năm sinh, quan hệ và địa chỉ là dữ liệu cá nhân. Mặc định lưu riêng tư, không đưa vào AI bên ngoài.
- Địa chỉ có thể bỏ trống nếu mẫu nghi lễ không cần.
- Tuổi mụ theo tập quán phổ biến tăng khi sang năm âm lịch mới, không phải ngày 1/1 dương lịch. Có biến thể địa phương; phải công khai quy tắc đã chọn.
- Không tự tính Can Chi, lịch âm, tiết khí hay sao hạn bằng công thức chưa kiểm thử. Tích hợp engine lịch pháp đã thẩm định; ghi rõ phiên bản và múi giờ.
- Sao hạn là hệ thống tín ngưỡng/truyền thống, không phải đánh giá khoa học hoặc dự báo chắc chắn tai họa.

## 6. Gói miễn phí / trả phí
- Miễn phí: khoảng 20 mẫu Quốc ngữ phổ thông sau khi kiểm tra bản quyền, nguồn và thẩm định.
- Trả phí: kho Hán Nôm đủ năm lớp, biến thể và kiểu chữ khi quyền sử dụng cho phép.
- Không tạo SKU, đổi giá hoặc bật thanh toán trong giai đoạn này.
- Entitlement phải được xác minh phía server; không tin trạng thái khóa/mở trong JavaScript trình duyệt.

## 7. Quality gates
1. Provenance và quyền sử dụng rõ.
2. Soát dị thể, tự dạng, âm đọc, thanh điệu, ngữ pháp và văn cảnh.
3. Người am hiểu Hán Nôm kiểm tra từng bản.
4. Người am hiểu đúng truyền thống nghi lễ kiểm tra nội dung.
5. Đối chiếu bản in/ảnh nguồn; lưu trang/folio và biến thể.
6. Test Unicode NFC/NFD, font fallback, copy/paste, tìm kiếm và PDF.
7. Kiểm tra riêng tư, quyền truy cập và public-build boundary.
8. Founder duyệt trước khi xuất bản.

## 8. Lộ trình
P0 schema + registry + một mẫu thí điểm có nguồn/quyền rõ.
P1 biên tập năm lớp và review workflow.
P2 renderer bốn kiểu chữ với font có giấy phép.
P3 hồ sơ gia đình tối thiểu và lịch pháp đã kiểm chứng.
P4 phân quyền server-side và gói dịch vụ sau phê duyệt.
