# Quy trình biên tập thư viện Sớ Hán Nôm — Minh Triết Phương Đông

Ngày cập nhật: 11/12/2026  
Trạng thái: Bản triển khai nghiên cứu có nguồn; chưa phải kho toàn văn hoàn chỉnh.

## Nguyên tắc quan trọng

- Không yêu cầu chủ dự án tự cung cấp tư liệu: nhóm triển khai tự tra cứu các thư viện và danh mục số hóa công khai được ghi trong `sources/han-nom-source-catalog.json`.
- Chỉ đưa nguyên văn/ảnh vào website khi tư liệu truy cập được và quyền sử dụng cho phép. Nếu chỉ có metadata, website chỉ dẫn liên kết và ghi rõ “chưa có bản scan”.
- Không chép hàng loạt kho của VNPF, Thư viện Quốc gia, Việt Điển hoặc Nhật Nguyệt. Dữ liệu bên ngoài có thể được bảo hộ hoặc có điều khoản riêng.
- Phân biệt Phật giáo, Đạo giáo, Nho giáo, tín ngưỡng dân gian và văn khấn gia đình; không gộp nghi lễ.
- Không gọi bản dịch AI là bản dịch chuẩn nếu chưa có người đọc Hán văn hiệu đính.

## Các nguồn đã truy xuất

1. Digitizing Việt Nam — Bộ sưu tập Hán-Nôm: https://www.digitizingvietnam.com/vi/our-collections/han-nom-collection
2. Digitizing Việt Nam — Hán-Nôm Research Hub: https://www.digitizingvietnam.com/en/research/han-nom
3. VNPF Digital Library: https://lib.nomfoundation.org/
4. Việt Điển — bộ sưu tập: https://viet-dien.com/collection?lang=vi
5. Thư viện Quốc gia Việt Nam: https://nlv.gov.vn/ef/han-nom-collection.html
6. Viện Nghiên cứu Hán Nôm: https://hannom.vass.gov.vn/
7. VNPF — Từ điển Nôm: https://nomfoundation.org/nom-tools/Nom-Dictionary?uiLang=vi
8. Unicode Unihan: https://www.unicode.org/charts/unihan.html
9. AMTB — mẫu văn sớ Phật giáo Hoa ngữ để so sánh, không đại diện Việt Nam: https://www.amtb.tw/pdf/CH25-01-05.pdf
10. Nhật Nguyệt — dữ liệu Văn cúng Việt Nam: https://nhatnguyet.org/bang/van-cung-viet-nam?lang=vi

## Các nhóm sưu tầm và trạng thái

| Nhóm | Nhiệm vụ tra cứu | Trạng thái |
|---|---|---|
| Sớ Phật giáo | Cầu an, cầu siêu, trai đàn, Thủy Lục, Mông Sơn, Vu Lan, tuần thất | Có cổng tra cứu; chưa xác nhận đủ toàn văn từng bản |
| Biểu, điệp, văn tấu | Tìm các nhan đề như 表文集 và biểu/điệp trong Việt Điển | Đã xác định đầu mối; cần mở từng bản và kiểm quyền |
| Khoa cúng tổng hợp | Tìm nhan đề 各科供通用 và các bản khoa cúng | Đã xác định đầu mối; chưa kết luận nội dung và truyền thừa |
| Đạo giáo | Tra khoa nghi, đàn tràng, tấu sớ theo từng bản và hệ phái | Chưa đủ bản chứng |
| Gia lễ và gia tiên | Đối chiếu văn bản vùng miền, tách văn Việt hiện đại khỏi Hán văn cổ | Có corpus đối chiếu; không sao chép toàn bộ |
| Tang lễ, tế lễ | Tra văn tế, sám kệ, điệp và nghi thức theo từng truyền thống | Cần xác minh xuất xứ |
| Bắc Bộ | Dựa vào tư liệu chùa/địa danh/tổ chức truyền thừa có chứng cứ | Không gán vùng nếu thiếu metadata |
| Trung Bộ | Tra thư tịch, chùa, hội quán và bản in địa phương | Chưa đủ dữ liệu để khẳng định |
| Nam Bộ | Tra bản in, chùa, hội quán, nghi lễ cộng đồng địa phương | Chưa đủ dữ liệu để khẳng định |

## Mỗi hồ sơ văn bản bắt buộc có

1. ID, nhan đề Hán tự, nhan đề Việt, thể loại và truyền thống.
2. Nơi lưu trữ, ký hiệu, người biên soạn/tác giả nếu xác định được, niên đại, địa điểm, số tờ/trang.
3. URL bản số hóa và tình trạng quyền.
4. Ảnh bản chứng hoặc liên kết ảnh gốc; tuyệt đối không thay bằng ảnh minh họa.
5. Bản chép ngoại giao giữ nguyên chữ dị thể, xuống dòng, dấu khuyết và chỗ mờ.
6. Bản chuẩn hóa riêng, có nhật ký sửa.
7. Âm Hán-Việt theo câu và từ; ghi dị đọc.
8. Pinyin Quan thoại chỉ cho chữ Hán có âm Quan thoại xác định; không áp cho chữ Nôm.
9. Dịch sát, dịch nghĩa trang trọng và chú giải tách riêng.
10. Chỉ dẫn nghi lễ có nguồn, ghi rõ trường phái và vùng.
11. Người phiên đọc, người dịch, người hiệu đính và ngày duyệt.
12. Trạng thái: bản nháp, chờ kiểm chứng, đã hiệu đính, đủ quyền, công khai.

## Chuẩn vùng miền và truyền thừa

Không tạo ba bản “Bắc – Trung – Nam” bằng cách viết lại cùng một văn bản. Mỗi bản địa phương phải là một witness/ấn bản riêng, có chứng cứ về nơi in, nơi lưu, chùa/hội quán, người truyền dạy hoặc tài liệu nghiên cứu. Bản chưa rõ xuất xứ phải để “chưa xác định”.

## Pipeline dịch Hán văn/Hán Nôm

Ảnh gốc → xác định văn tự Hán/Nôm → chép ngoại giao → kiểm tra dị thể → chuẩn hóa (nếu cần) → âm Hán-Việt → Pinyin (nếu áp dụng) → tách từ/cú pháp → dịch sát → dịch nghĩa → chú giải → đối chiếu dị bản → kiểm duyệt nghi lễ → kiểm tra quyền → phát hành.

OCR chỉ là gợi ý. Chỗ mờ hoặc không chắc phải đánh dấu [khuyết], [nghi chữ], không tự điền để câu văn trôi chảy.

## Những mục chưa thể tuyên bố hoàn tất

- Không có đủ chứng cứ để tuyên bố đã sưu tập hết sớ Bắc Bộ, Trung Bộ, Nam Bộ.
- Không có đủ bản scan và quyền để xuất bản toàn văn tất cả các sớ.
- Không có căn cứ gọi một mẫu Hoa ngữ là bản sớ Việt Nam.
- Chưa có chuyên gia/nhà nghiên cứu được chỉ định để nghiệm thu cuối cùng.
- Đây là đợt truy xuất nguồn và xây khung thư viện công khai đầu tiên, không phải hoàn tất toàn bộ kho.


## Các bản ghi cụ thể đã truy xuất ngày 11/12/2026

### Thủy Lục chư khoa 水陸諸科
- Viện Nghiên cứu Hán Nôm, hồ sơ 3638: https://hannom.vass.gov.vn/?cid=61497&pageid=46955&sachid=8351 — ghi 4 bản in và 1 bản viết; AC.340 (1797), VHt.19 (1894), VHt.12, Paris SA.PD.2348 và AC.92.
- Việt Điển, bản 1894 tại chùa Thắng Nghiêm: https://viet-dien.com/read/124/1 — 430 trang theo giao diện; ghi nơi trùng san tại Bắc Ninh và người soạn/đóng góp Thích Lâm Tuệ Đăng.
- Việt Điển, bản chùa Phổ Nhân: https://viet-dien.com/read/433/2 — ba quyển, ký hiệu 普仁禪寺042/043/044; metadata liệt kê nhiều khoa.
- Việt Điển, Hồng Phúc tự tàng bản: https://viet-dien.com/read/25/1 — 74 trang, R.584.
- Việt Điển, bản viết tay tnvnpf-137: https://viet-dien.com/read/687/1 — 119 trang, ghi các khoa triệu linh, giải kết, tạ quá, Tam phủ, đối khám, tiếp linh.

### Các bản ghi nghi lễ khác
- Tạp Tiếu chư khoa 雜醮諸科 (1849): https://viet-dien.com/read/213/1 — năm Tự Đức nhị niên, 5 quyển, 395 trang hiển thị, R.1352/R.1354–R.1357; metadata không đủ để tự gán toàn bộ là Đạo giáo.
- Các khoa cúng thông dụng 各科供通用: https://viet-dien.com/read/670/1 — bản viết tay tnvnpf-092; ghi sám tạ phần mộ, an địa mạch thổ, lễ Táo quân, thí thực.
- Biểu văn tập 表文集: https://viet-dien.com/read/492/1 — bản viết tay R.1731, 30 trang; tập tấu và thiếp mừng.
- Cúng Phật khoa 供佛科: https://viet-dien.com/read/705/1 — bản viết tay tnvnpf-134; bản số hóa thiếu trang 2, 4 và 67.
- Cúng Thánh khoa 供聖科: https://viet-dien.com/read/476/1 — tnvnpf-139, nghi lễ Đức Thánh Trần.
- Chúc thực khoa 祝食科: https://viet-dien.com/read/463/1 — tnvnpf-142, metadata ghi thuộc nhóm khoa cúng Phật.
- Tam giáo sớ văn hợp lục 三教疏文合錄 (1935): https://viet-dien.com/read/27/1 — hai quyển, R.1782/R.1783, Ngọc Sơn từ, Hà Thành. Phải phân loại từng văn bản con, không gộp thành một truyền thống.

Các URL trên là đường dẫn đến bản ghi số hóa của thư viện. Chúng không đồng nghĩa dự án được quyền tải, tái xuất bản ảnh hoặc sao chép toàn bộ văn bản. Bản chép, phiên âm, dịch và hướng dẫn nghi lễ phải được làm từng bản, ghi vị trí trang/tờ, đối chiếu và kiểm quyền.
