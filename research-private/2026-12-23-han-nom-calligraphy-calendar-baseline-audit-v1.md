# Minh Triết — Baseline audit: Hán Nôm, thư pháp và lịch pháp
**Hồ sơ kiểm tra nội bộ · 23/12/2026 · trạng thái NOT VERIFIED**

> Phạm vi: kiểm kê cấu trúc dữ liệu và mã nguồn đang có trên nhánh `research/han-nom-science-foundation-2026-12-23`. Đây là audit tĩnh qua GitHub source, không phải kiểm thử runtime, không phải thẩm định chuyên gia, không phải xác nhận quyền tái phân phối. Không thay thế bản gốc hoặc dữ liệu đang có.

## 1. Kết quả kiểm kê thực tế

| Phân hệ | Hiện trạng quan sát được | Kết luận |
|---|---|---|
| Từ điển Hán | 12 mục mẫu; có chữ, Unicode, Pinyin, Hán Việt, nghĩa, bộ/thứ nét và source_id | SAMPLE / NOT EXHAUSTIVE |
| Từ điển Nôm | 5 mục mẫu; có âm Nôm, nghĩa, liên hệ chữ Hán, dẫn chứng và URL nguồn | SMALL VERIFIED SAMPLE / NOT EXHAUSTIVE |
| Thư pháp | 6 nhóm thể chữ; 19 hồ sơ danh mục văn bản/tác phẩm dự kiến | Curation workspace, không phải 19 tác phẩm thư pháp đã xác minh |
| Ảnh tác phẩm | collection status ghi rõ chưa có ảnh tác phẩm đã xác minh | NO VERIFIED ARTWORK IMAGES |
| Can Chi ngày/giờ | engine v0.1.0 có JDN, vòng 60, địa chi giờ, can giờ và hai chính sách ranh giới ngày | PARTIAL ENGINE |
| Tiết khí / tháng trụ | chưa thấy engine thiên văn tính thời điểm tiết khí và tháng trụ trong module ngày/giờ | NOT IMPLEMENTED / NOT VERIFIED |
| Giao diện | có workbench thư pháp và trang tra; chưa có kết quả browser QA trong hồ sơ này | NOT VERIFIED |

## 2. Hán Nôm — kiểm định nhiều lớp

### 2.1. Lớp văn tự và Unicode
- Dữ liệu Hán đang dùng 12 mẫu; cần kiểm tra từng code point, dạng phồn/giản, dị thể, bộ thủ và số nét bằng nguồn có phiên bản.
- Dữ liệu Nôm có 5 mẫu ngoài BMP: 𡗶 (U+215F6), 𠊛 (U+2029B), 𡗋 (U+215CB), 𠓨 (U+204E8), 𥪝 (U+25A9D). Kiểm tra font phải bao gồm supplementary planes, không chỉ BMP.
- Không thể coi thuộc tính Unihan là bằng chứng đủ cho cấu tạo, âm đọc hay nghĩa của chữ Nôm.
- Giữ nguyên glyph theo bản chứng; chuẩn hóa tìm kiếm phải nằm ở trường riêng.

### 2.2. Lớp ngữ âm và ngữ nghĩa
- Pinyin, âm Hán Việt, âm Nôm và âm địa phương là các lớp khác nhau. Cấm suy âm Nôm từ Pinyin.
- Một chữ có thể nhiều âm/đa nghĩa; nghĩa phải gắn văn cảnh và nguồn.
- Cần phân biệt âm đọc từ điển, âm đọc trong văn bản cụ thể và cách đọc tái dựng.
- Không biến phần diễn giải biên tập thành định nghĩa nguyên bản của nguồn.

### 2.3. Lớp văn bản học
Mỗi claim cần gắn tới nguồn cụ thể và locus nếu nguồn cho phép: tác phẩm → biểu đạt/phiên bản → ấn bản → witness → trang/tờ/mặt/cột/dòng → ảnh số → phiên chép ngoại giao → bản chuẩn hóa → reading → translation → commentary. Không nhập scan, OCR và bản hiệu đính làm một.

### 2.4. Lớp pháp lý và đạo đức dữ liệu
- URL tra cứu không đồng nghĩa giấy phép tái phân phối.
- Quyền phải được đánh giá riêng cho tác phẩm, bản chụp, bản phiên chép, bản dịch, chú giải và font.
- Nếu chưa đánh giá: không đưa ảnh/toàn văn lên public build; chỉ giữ metadata và link tra cứu theo chính sách dự án.
- Mọi dữ liệu do dự án tự biên soạn phải có người biên tập, ngày, nguồn đối chiếu và lịch sử thay đổi.

## 3. Thư pháp — kiểm định nhiều lớp

### 3.1. Phân loại
Phân biệt Triện, Lệ, Khải/Chân, Hành, Thảo; nếu dùng Cuồng thảo thì coi là nhánh phong cách của Thảo, không nhầm với một font giả lập. Danh mục hiện có sáu nhóm; mỗi nhóm cần lịch sử, đặc trưng nét, cấu trúc, chương pháp và nguồn mẫu.

### 3.2. Hồ sơ tác phẩm bắt buộc
Một tác phẩm thật chỉ được chuyển sang trạng thái VERIFIED khi có:
1. mã hiện vật hoặc mã catalogue;
2. tên tác phẩm, người viết/tình trạng vô danh;
3. niên đại hoặc khoảng niên đại do đơn vị lưu trữ ghi;
4. chất liệu, kích thước, hình thức;
5. nơi lưu giữ và lịch sử sở hữu/provenance nếu công bố;
6. URL catalogue ổn định;
7. URL ảnh gốc và giấy phép/điều kiện dùng ảnh;
8. ghi công đúng mẫu;
9. người rà soát Hán tự và người rà soát thư pháp;
10. phân biệt nguyên tác, bản sao, bản khắc, bản thác và bản in.

Không suy tác giả từ “theo phong cách”; không dùng ảnh minh họa font như ảnh tác phẩm; không dùng tên danh gia để gắn cho mẫu không có chứng cứ.

### 3.3. Giáo trình thực hành
Tổ chức theo chu trình: lịch sử thể chữ → tư thế và dụng cụ → nét cơ bản → kết cấu → bộ phận → chữ đơn → câu ngắn → bố cục → lạc khoản/ấn chương → tự đánh giá. Rubric chấm riêng: độ chính xác nét, kết cấu, nhịp, cân bằng, bố cục, khả năng đọc và tính nhất quán. Không sao chép nguyên trang giáo trình có bản quyền.

## 4. Toán học và lịch pháp

### 4.1. Phần có thể kiểm chứng bằng số học
- JDN Gregorian dùng phép toán nguyên; cần test ngày nhuận 1900/2000/2100, ranh giới tháng/năm và giới hạn 1582-10-15.
- Chu kỳ Can Chi ngày có 60 vị trí; mỗi bước ngày tăng 1 modulo 60.
- Chỉ 60 tổ hợp can-chi có cùng parity giữa chỉ số can và chi.
- Địa chi giờ có 12 khoảng hai giờ; Tý bao trùm 23:00–00:59, Sửu 01:00–02:59, tiếp tục theo chu kỳ.
- Công thức can giờ phải kiểm đủ 5 nhóm can ngày × 12 địa chi giờ, không chỉ một ví dụ.
- Hai quy ước đổi ngày lúc 23:00 và 00:00 phải hiển thị rõ, không tự hòa trộn.

### 4.2. Phần chưa được phép tuyên bố hoàn tất
- Chuyển đổi múi giờ, kinh độ/giờ mặt trời địa phương và DST: chưa tích hợp vào engine này.
- Tiết khí cần tính kinh độ hoàng đạo biểu kiến của Mặt Trời, thời điểm giao tiết và thang thời gian; không được thay bằng chia đều 15 ngày.
- Lập tháng trụ, năm trụ, lịch âm, tháng nhuận và quy tắc đổi năm theo Lập Xuân: cần module riêng, trường phái rõ và bộ test độc lập.
- Bát Tự đầy đủ không thể suy ra chỉ từ Can Chi ngày/giờ.
- Mốc neo Giáp Tý 2019-01-27 phải có nguồn lịch đối chiếu độc lập được lưu trong hồ sơ; công thức tự nhất quán không tự chứng minh mốc neo đúng.

### 4.3. Các lớp phản biện
- **Toán học:** tính đúng, miền xác định, sai số và tính tái lập.
- **Thiên văn:** thời điểm tiết khí/sóc theo mô hình và thang thời gian.
- **Lịch sử:** lịch Gregory, lịch truyền thống và lịch sử cải lịch không được trộn.
- **Trường phái:** công bố lựa chọn quy tắc và dị bản.
- **Ứng dụng:** giải thích kết quả là lịch pháp/truyền thống; không biến thành bằng chứng dự báo khoa học.

## 5. QA giao diện và khả năng tiếp cận

Chưa có bằng chứng browser QA trong lần audit này. Bộ nghiệm thu phải kiểm:
- viewport 320, 375, 768, 1024 và 1440 px;
- font Hán/Nôm trên Windows, Android, iOS và trình duyệt;
- fallback khi font lỗi hoặc thiếu glyph;
- tìm chính xác, tìm không dấu, Pinyin có thanh, biến thể và Unicode;
- bàn phím, focus, nhãn input, screen reader, contrast;
- pagination, trạng thái rỗng, dữ liệu lỗi, mạng chậm;
- mọi nút phải có hành động thật; không có nút giả;
- không đổi theme, bố cục hoặc thanh điều hướng gốc đã được Founder duyệt.

## 6. Kế hoạch hoàn thiện theo cổng

| Gate | Đầu ra | Tiêu chí chuyển trạng thái |
|---|---|---|
| G1 — Inventory | Manifest từng mục Hán/Nôm, tác phẩm, nguồn, font, quyền | Đếm tự động khớp dữ liệu; mọi mục có ID |
| G2 — Source audit | Ma trận claim–source–witness–locus–rights | Không còn claim public thiếu nguồn/quyền |
| G3 — Text-critical | Bản chép ngoại giao, chuẩn hóa, dị văn, reading layers | Hai lượt rà soát độc lập cho văn bản trọng yếu |
| G4 — Calligraphy | Bộ hồ sơ tác phẩm thật và giáo trình do dự án biên soạn | Mỗi tác phẩm có catalogue, provenance, rights |
| G5 — Calendar | Golden vectors độc lập cho JDN/Can Chi/tiết khí | Test tự động + đối chiếu nguồn lịch/thiên văn |
| G6 — Engine registry | Tách trạng thái SPEC/PARTIAL/VERIFIED từng engine | Chỉ VERIFIED khi test và review độc lập đạt |
| G7 — UI QA | Browser/device matrix và báo cáo lỗi | Không lỗi P0/P1; không regression UI gốc |
| G8 — Founder acceptance | Biên bản nghiệm thu có evidence | Founder duyệt trước merge/release |

## 7. Quyết định an toàn
- Đây là báo cáo kiểm kê và kế hoạch sửa, không phải chứng nhận sản phẩm hoàn tất.
- Không thay đổi dữ liệu gốc, giao diện production, nhánh main hoặc cấu hình deploy.
- Không merge, deploy, công khai ảnh/tư liệu chưa rõ quyền.
- Không tuyên bố đã điều phối Gemini/DeepSeek hoặc chuyên gia nếu không có kết nối và xác nhận thực tế.
- Trạng thái sau audit: Hán Nôm PARTIAL; thư pháp CATALOGUE/NO VERIFIED ARTWORK; Can Chi PARTIAL; tiết khí NOT IMPLEMENTED/NOT VERIFIED; UI NOT VERIFIED.


## 8. Follow-up implementation — two museum objects added (23/12/2026)

After the baseline inventory, two object records were verified against The Metropolitan Museum of Art's own catalogue and added under `artworks[]` in `preview-site/data/calligraphy-collection.json`. They are deliberately separate from `works[]`, which remains the 19-item classical-text/editorial catalogue.

1. **Calligraphy (Caoshu) 草書卷**, accession `1989.363.1`: the museum identifies an unidentified artist, after Huaisu; dates it to the Ming or Qing dynasty; describes a handscroll in ink on paper; and labels it Public Domain. Do not attribute it as an autograph by Huaisu. Catalogue: https://www.metmuseum.org/art/collection/search/51869
2. **Cursive Calligraphy**, accession `1977.375.50a,b`: the museum dates it to the 20th century, describes ink on paper and classifies it as a rubbing; the artist is not named in the object summary; the museum labels it Public Domain. Catalogue: https://www.metmuseum.org/art/collection/search/64065

The preview screen now renders the two records inside the existing Thư pháp screen, using official IIIF image URLs and an explicit HTTPS host allowlist for `www.metmuseum.org` and `collectionapi.metmuseum.org`. The module registry readiness message now accurately says these are two international museum examples, not verified Vietnamese calligraphy. The preview validator checks record metadata, Public Domain status, rendering mount and media host allowlist.

**Limits:** catalogue metadata and the museum's Public Domain label were checked; this is not a full calligraphic connoisseurship review, text transcription, provenance-chain reconstruction, or Vietnamese calligraphy collection. Independent expert review remains open.
