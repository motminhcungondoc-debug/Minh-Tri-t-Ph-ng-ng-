# Minh Triết — Nền tảng Hán Nôm, Hán Việt, thư pháp và khoa học tính toán
**Hồ sơ nghiên cứu nội bộ · v1.0 · 23/12/2026**

> Trạng thái: SPECIFICATION / RESEARCH DRAFT. Đây là đặc tả nghiên cứu và kiểm soát, không phải tuyên bố đã hiệu khám toàn bộ corpus hoặc đã được chuyên gia độc lập nghiệm thu. Không đưa bản thảo nội bộ, ghi chú nguồn hay dữ liệu quyền sử dụng lên website công khai.

## A. Hán Nôm – Hán Việt – thư pháp

### A1. Phân biệt ba miền

1. **Hán Nôm học và văn bản học:** nghiên cứu văn bản, bản chứng, chữ viết, ngữ âm lịch sử, từ vựng, ngữ nghĩa, cú pháp, thể loại và bối cảnh văn hóa Việt Nam.
2. **Hán Việt học và Hán ngữ:** phân biệt âm Hán Việt, âm Quan thoại ghi bằng Pinyin, âm đọc lịch sử/địa phương và cách đọc trong từ ghép.
3. **Thư pháp học:** nghiên cứu lịch sử thể chữ, bút pháp, kết cấu, chương pháp, vật liệu, người viết, bản khắc/bản thác và xuất xứ tác phẩm.

Ba phân hệ dùng chung định danh và thư viện nguồn, nhưng mỗi trường dữ liệu phải giữ nhãn ngôn ngữ, hệ chữ, loại âm đọc, loại văn bản và loại chứng cứ. Không suy âm Hán Việt từ Pinyin; không gán Pinyin cho chữ Nôm; không coi một glyph Unicode là bằng chứng duy nhất về hình thể lịch sử.

### A2. Mô hình văn bản học

Không đồng nhất tác phẩm với bản chép. Dùng các thực thể riêng:

- Work: tác phẩm/đơn vị văn bản trừu tượng.
- Expression: phiên bản ngôn ngữ hoặc lần biên soạn.
- Edition: ấn bản cụ thể.
- Witness: bản chép tay, bản khắc, bản in hoặc bản lưu trữ cụ thể.
- DigitalSurrogate: ảnh số của witness.
- TranscriptionDiplomatic: phiên chép ngoại giao, giữ dấu vết văn bản theo quy ước.
- TranscriptionNormalized: bản chuẩn hóa để tra cứu; không thay thế bản ngoại giao.
- Reading: cách đọc, kèm loại âm và căn cứ.
- Translation: bản dịch, có tác giả và phiên bản.
- Commentary: chú giải, không nhập vào nguyên văn.
- VariantRecord: dị văn tại một vị trí xác định.
- RightsRecord: căn cứ quyền độc lập với metadata thư mục.

Một scan, một OCR và một bản hiệu đính là ba đối tượng khác nhau. Sửa OCR phải tạo phiên bản mới; không sửa ảnh gốc và không xóa lịch sử.

### A3. Quy trình phiên chép

**Lớp ngoại giao**
1. Định danh witness và kiểm kê tờ/trang, mặt trước/sau, cột, dòng.
2. Ghi nguyên trạng chữ, dấu câu, khuyết tờ, rách/mờ, chữ viết chen, húy kỵ và dấu triện nếu quan sát được.
3. Dùng ký hiệu biên tập nhất quán cho chữ không đọc được, chữ nghi vấn, phần mất và phần bổ sung.
4. Không tự phục nguyên chữ chỉ để câu văn trôi chảy.
5. Lưu ảnh cắt vùng theo tọa độ và liên kết tới ảnh trang gốc nếu có quyền lưu.

**Lớp chuẩn hóa**
- Chuẩn hóa Unicode NFC cho chuỗi tìm kiếm khi phù hợp, nhưng giữ nguyên chuỗi nguồn.
- Không tự động xóa dấu, đổi chữ phồn/giản, thay dị thể hoặc hợp nhất chữ đồng hình.
- Tách chuẩn hóa chính tả, chuẩn hóa mã ký tự và hiệu đính nội dung thành ba thao tác khác nhau.
- Mọi thay đổi phải có người thực hiện, thời điểm, lý do và phiên bản trước/sau.

**Lớp đọc và dịch**
Mỗi reading cần có reading_type: HAN_VIET, NOM_VIET, MANDARIN_PINYIN, SINO_XENIC_OTHER, LOCAL_ORAL, RECONSTRUCTED hoặc UNKNOWN. Kèm ngôn ngữ, vùng/thời kỳ, nguồn, người đọc, độ chắc chắn và ghi chú.

Dịch sát, dịch nghĩa, diễn giải hiện đại và chú giải phải là các trường riêng. Không đưa diễn giải vào nguyên văn.

### A4. Đặc tả dữ liệu mục từ

| Trường | Quy tắc |
|---|---|
| entry_id | UUID hoặc mã ASCII ổn định, không tái sử dụng |
| script_type | HAN / NOM / MIXED / SYMBOL / UNKNOWN |
| source_glyph | Chuỗi đúng như witness, bất biến |
| unicode_sequence | Code point sequence; cho phép nhiều code point |
| normalized_glyph | Dạng tìm kiếm chuẩn hóa, nếu có |
| variant_of | ID liên kết dị thể; không ghi đè |
| reading[] | Nhiều âm đọc, mỗi âm có loại và nguồn |
| meaning[] | Nghĩa theo ngữ cảnh, ngôn ngữ và nguồn |
| structure_analysis | Hình thanh/hội ý/mượn âm/mượn nghĩa/khác; gắn trạng thái chứng cứ |
| witness_id | Bản chứng cụ thể |
| locus | Tập/trang/tờ/mặt/cột/dòng |
| image_region | Tọa độ vùng ảnh nếu có quyền |
| confidence | Mức chắc chắn của từng claim |
| reviewer | Người rà soát và phạm vi rà soát |
| rights_status | Trạng thái quyền |
| version | Phiên bản mục từ |
| change_log | Nhật ký sửa đổi |

Không đặt một meaning hoặc reading duy nhất cho chữ đa âm/đa nghĩa nếu nguồn không chứng minh tính duy nhất.

### A5. Unicode, glyph và font

- Dùng Unicode Unihan làm lớp tham chiếu thuộc tính chữ Hán; không xem Unihan là từ điển Hán Nôm hoặc công cụ giải nghĩa theo ngữ cảnh.
- Tách code point khỏi glyph. Cùng code point có thể hiển thị khác theo font; một glyph lịch sử có thể không có mã hóa chuẩn phù hợp.
- Với dị thể CJK, kiểm tra Unihan variant fields và quy tắc variation sequence. Chỉ dùng IVS khi có căn cứ và font hỗ trợ; không tạo chuỗi IVS tùy tiện.
- Không dùng Private Use Area làm mã công khai lâu dài. Nếu cần mã tạm cho glyph chưa mã hóa, lưu ảnh + mô tả + tọa độ + ID nội bộ; đánh dấu rõ không phải Unicode character.
- Font subset phải được sinh từ corpus thực tế và báo cáo coverage. Kiểm tra mọi code point cần thiết, không chỉ các ký tự BMP.
- Kiểm thử fallback trên Windows, Android, iOS và trình duyệt phổ biến; khi thiếu glyph, hiển thị thông báo và liên kết tới ảnh witness thay vì ký tự vuông.

### A6. Thư pháp học: năm thể và phương pháp quan sát

Không gom mọi phong cách thành một bộ font. Mỗi tác phẩm thư pháp phải có hồ sơ riêng: thể chữ (Triện, Lệ, Khải/Chân, Hành, Thảo); tác giả/người viết; niên đại; vật liệu; kích thước; hình thức; tác phẩm gốc hay bản sao; bản khắc hay bản thác; nơi lưu giữ; mã hiện vật; provenance; tình trạng; lịch sử tu bổ và quyền ảnh.

Khung phân tích:
1. **Bút pháp:** khởi bút, hành bút, thu bút, chuyển chiết, độ nặng/nhẹ, tốc độ biểu kiến.
2. **Kết cấu:** trọng tâm, tỷ lệ bộ phận, khoảng trắng, trục, độ nghiêng, cân bằng và nhịp.
3. **Chương pháp:** bố cục toàn trang, hàng/cột, khoảng cách, dấu triện, lạc khoản.
4. **Ngữ cảnh:** thư thể, người nhận, chức năng nghi lễ/xã hội, thời đại và truyền thống.
5. **Đánh giá:** mô tả quan sát trước, diễn giải sau; không dùng “đẹp/xấu” thay cho phân tích.

Đào tạo theo chu trình: quan sát mẫu có nguồn → phân tích nét và kết cấu → luyện từng bộ phận → viết toàn chữ → phản hồi theo rubric → lưu tiến bộ. Không sao chép trọn trang giáo trình còn bản quyền.

### A7. Toán học và khoa học dữ liệu trong thư viện chữ

- **Đồ thị biến thể:** node là entry/witness/glyph; edge có loại variant, same_reading, same_lexeme, attested_in, derived_from. Không nhập các loại cạnh làm một.
- **Độ phủ corpus:** coverage = covered_required_codepoints / total_required_codepoints; công bố mẫu số, ngày chạy và danh sách thiếu.
- **Độ tin cậy phiên chép:** đo tỷ lệ đồng thuận theo ký tự/vị trí giữa hai người chép độc lập; báo cáo số lượng mẫu và loại lỗi, không chỉ một phần trăm.
- **Độ nhất quán:** kiểm tra ID duy nhất, liên kết witness hợp lệ, trường bắt buộc, trạng thái quyền, nguồn của từng claim và phiên bản.
- **Tìm kiếm:** exact match, normalized match, fuzzy match và tìm theo âm/variant phải là các chế độ riêng; fuzzy không tự sửa dữ liệu.
- **Thống kê tần suất:** chỉ diễn giải trong corpus xác định; không suy tần suất toàn ngôn ngữ từ một tập sách chọn lọc.
- **Độ đồng thuận người gán nhãn:** có thể dùng Cohen's kappa cho hai annotator trên nhãn phân loại phù hợp; với nhiều annotator hoặc dữ liệu thiếu cân bằng, cân nhắc Krippendorff's alpha. Công bố định nghĩa nhãn, mẫu và cách xử lý bất đồng.

### A8. Ứng dụng và trải nghiệm

Giữ UI cổ điển đã được Founder duyệt. Không thay theme, màu, bố cục gốc hoặc thanh điều hướng để “làm mới”.

Phân hệ gồm trang tra Hán Nôm riêng, Hán–Việt riêng, Pinyin Quan thoại riêng và thư pháp riêng; liên kết chéo có ngữ cảnh, không trộn kết quả. Tìm kiếm mobile có debounce, phân trang và giới hạn số kết quả. Có phóng to glyph, copy code point, xem biến thể và mở hồ sơ nguồn. Accessibility: bàn phím, focus rõ, nhãn input, tương phản, screen reader và không phụ thuộc hover.

Không đưa nguồn nội bộ, ghi chú bản quyền chưa giải quyết hoặc hồ sơ cá nhân người cung cấp lên giao diện công khai.

### A9. QA bắt buộc

**Data gates**
- 100% entry có ID duy nhất.
- 100% reading có reading_type.
- 100% claim hiển thị có nguồn hoặc gắn EDITORIAL_INTERPRETATION.
- Không có PUA trong dữ liệu public nếu chưa có quy trình công bố đặc biệt.
- Không trộn witness/edition.
- Không công bố quyền not_assessed.

**Font gates**
- Coverage toàn bộ corpus ký tự bắt buộc.
- Không mất code point sau subset.
- Kiểm tra glyph thực tế bằng ảnh snapshot, không chỉ cmap.
- Kiểm tra fallback khi thiếu font và khi font tải lỗi.

**Search gates**
- Tìm exact glyph.
- Tìm âm Hán Việt có/không dấu theo chính sách.
- Tìm Pinyin có dấu thanh.
- Tìm dị thể và xem được quan hệ.
- Không hiển thị nhầm âm Nôm thành Pinyin.
- Pagination không bỏ/nhân đôi kết quả.

**Editorial gates**
- Hai lượt đọc độc lập cho văn bản quan trọng.
- Ghi nhận bất đồng; không ép hợp nhất khi thiếu chứng cứ.
- Reviewer xác nhận đúng phạm vi đã kiểm tra.
- Founder duyệt riêng trước công bố.

## B. Toán học – khoa học – kỹ thuật cho engine

### B1. Bốn lớp phương pháp

1. **Tính toán xác định:** thuật toán cho kết quả tái lập từ đầu vào, quy tắc và phiên bản.
2. **Mô hình truyền thống:** quy tắc thuộc trường phái lịch pháp, Dịch học, Tử Vi hoặc Phong thủy; phải ghi rõ trường phái và dị bản.
3. **Mô hình thực nghiệm:** giả thuyết có dữ liệu, thiết kế nghiên cứu, mẫu, phép đo, kiểm định và giới hạn.
4. **Diễn giải/chiêm nghiệm:** nội dung tham khảo, không trình bày như kết luận khoa học hoặc dự báo chắc chắn.

Engine có thể tính đúng theo quy tắc đã chọn nhưng quy tắc đó không vì thế được chứng minh là dự báo đúng thế giới thực.

### B2. Lịch pháp và Can Chi

Với ngày Gregory hợp lệ, dùng phép đổi ngày sang JDN theo công thức số học nguyên:

- a = floor((14 - month) / 12)
- y' = year + 4800 - a
- m' = month + 12a - 3
- JDN = day + floor((153m' + 2) / 5) + 365y' + floor(y'/4) - floor(y'/100) + floor(y'/400) - 32045

Với mốc neo đã cấu hình:
- cycleIndex = mod(JDN - anchorJDN + anchorIndex, 60)
- stemIndex = cycleIndex mod 10
- branchIndex = cycleIndex mod 12
- mod phải là modulo không âm: ((x % n) + n) % n.

Mốc neo phải có nguồn độc lập, không chọn chỉ để làm test pass. Kiểm tra ngày nhuận, thế kỷ, chuyển tháng/năm, 60 ngày quay vòng, giới hạn lịch và lịch Gregory.

**Can Chi giờ:** Chi giờ theo 12 khoảng hai giờ phải có quy ước ranh giới rõ. Tý qua nửa đêm; đổi ngày lúc 23:00 hay 00:00 là lựa chọn phương pháp, không được âm thầm mặc định. Can giờ phụ thuộc can ngày theo quy tắc trường phái. API cần timezone, local_datetime, day_boundary_policy, school_id và trả assumptions[].

**Múi giờ:** Không suy giờ địa phương từ UTC nếu không biết timezone và quy tắc DST tại thời điểm lịch sử. Dùng IANA Time Zone Database. Không lấy kinh độ để hiệu chỉnh giờ mặt trời nếu người dùng không yêu cầu và chưa chọn trường phái.

**Tiết khí:** Không chia 24 tiết khí thành khoảng ngày cố định 15 ngày. Mốc tiết khí là thời điểm Mặt Trời biểu kiến đạt kinh độ hoàng đạo xác định; cần thư viện thiên văn có nguồn, quy ước thời gian, ephemeris và sai số. Kết quả nêu timezone, timestamp, phương pháp và độ chính xác. Không gán giờ tiết khí bằng nội suy tùy tiện.

### B3. Bát Tự và Tử Vi

- Tách lịch pháp input, quy tắc lập trụ/lá số, bảng an sao, trường phái, quy tắc tháng nhuận/tiết khí, giờ địa phương và diễn giải.
- Mỗi rule có rule_id, school_id, version, effective_scope, source_id, test_vectors và known_disagreements.
- Lập lá số trả về dữ liệu trung gian: JDN, tiết khí, trụ năm/tháng/ngày/giờ, timezone, boundary policy, bảng an sao và lý do áp dụng.
- Test matrix gồm năm nhuận, ngày giao tiết, giờ Tý, timezone, giới hạn lịch và trường phái bất đồng.
- Không dùng lời luận giải để che lỗi tính toán. Engine chỉ PASS khi có oracle độc lập hoặc bảng chuẩn được kiểm tra.

### B4. Kinh Dịch: toán học tổ hợp và văn bản học

64 quẻ được biểu diễn bằng 6 hào nhị phân. Số cấu hình: 2^6 = 64. Sáu hào tạo 384 vị trí hào: 64 × 6 = 384. Với mỗi quẻ chủ và một vị trí hào động, đảo bit tương ứng tạo quẻ biến; do đó có 384 ánh xạ vị trí hào động. Đây là cấu trúc tổ hợp, không phải 384 văn bản cổ độc lập.

Test:
- Tất cả 64 mã quẻ duy nhất.
- Mỗi quẻ có đúng 6 hào theo thứ tự từ dưới lên.
- Đảo một bit tạo đúng một quẻ biến.
- Đảo cùng bit lần hai khôi phục quẻ chủ.
- Ma trận 64×6 không trùng khóa.
- Quái từ, hào từ, Thoán/Tượng và chú giải lưu riêng, gắn witness/ấn bản.
- Không suy ra xác suất sự kiện, tính cách hay dự báo khoa học từ biểu tượng quẻ.

### B5. Phật Số Học và Pythagoras

- Bảng quy đổi chữ-số phải version hóa, có test vector và nguồn trường phái.
- Unicode normalization và quy tắc xử lý dấu tiếng Việt phải công bố; không tự bỏ dấu mà không nói rõ.
- Tên có ký tự ngoài bảng Latin cần quy tắc xử lý minh bạch.
- Giữ số master hoặc quy tắc rút gọn theo đúng phiên bản được chọn.
- Kết quả số học có thể kiểm chứng; diễn giải biểu tượng là truyền thống/niềm tin/diễn giải, không phải phép đo khoa học về nhân cách hoặc tương lai.
- Không dùng kết quả để khuyên điều trị, đầu tư, hôn nhân hoặc quyết định pháp lý.

### B6. Phong thủy: phép đo và mô hình hóa

- Hồ sơ nhà: tọa độ/địa chỉ ở mức người dùng cho phép, hướng đo, thiết bị, sai số, thời điểm, mặt bằng, cửa, phòng, vật cản.
- Hướng la bàn lưu độ, vị trí đo, declination nếu hiệu chỉnh, thiết bị và độ bất định. Không biến số đo thiếu hiệu chuẩn thành hướng chính xác.
- Diện tích hình chữ nhật: A = length × width; hình đa giác: phân rã tam giác hoặc shoelace formula; đơn vị phải chuẩn hóa.
- Kiểm tra tổng diện tích phòng so với mặt bằng, phát hiện trùng vùng hoặc thiếu vùng.
- Bát trạch, Huyền không và hệ phái khác là rule-set riêng; không trộn bảng hướng/cung giữa trường phái.
- Không tuyên bố phong thủy đã được khoa học thực nghiệm chứng minh là dự báo sức khỏe, tài chính hoặc vận mệnh.

### B7. Sinh trắc và tâm lý

- Không suy trí thông minh, nghề nghiệp, đạo đức, tính cách hay tương lai từ dấu vân tay nếu không có bằng chứng khoa học phù hợp.
- Nếu lưu dữ liệu sinh trắc, cần consent rõ, tối thiểu hóa dữ liệu, mã hóa, thời hạn lưu, quyền xóa và kiểm soát truy cập; không dùng ảnh vân tay làm dữ liệu demo.
- Thang đo tâm lý ghi công cụ, phiên bản, độ tin cậy, giá trị cấu trúc, quần thể chuẩn, ngôn ngữ, sai số và mục đích sử dụng.
- Phỏng vấn thích ứng không biến câu trả lời thành chẩn đoán. Nêu giới hạn, cho phép bỏ qua và không ép tiết lộ.

### B8. Kiểm thử phần mềm

Bốn tầng:
1. Unit tests: hàm thuần, biên, ngoại lệ, modulo, parsing, encoding.
2. Property-based tests: bất biến toán học, round-trip, tính đơn điệu khi phù hợp.
3. Golden tests: ví dụ chuẩn có nguồn độc lập, reviewer phê duyệt.
4. Integration/browser tests: nạp dữ liệu, điều hướng, tìm kiếm, responsive, offline, lỗi mạng và accessibility.

Bất biến chung:
- ID duy nhất.
- Mọi kết quả tính toán lưu engine version và input assumptions.
- Không có NaN, Infinity, dữ liệu thiếu âm thầm hoặc ngày không hợp lệ.
- Cùng input + version + config phải tái lập.
- Có log lỗi nhưng không lộ dữ liệu nhạy cảm.
- Kết quả hiển thị đơn vị, timezone và độ chính xác khi liên quan.

### B9. UI nghiệm thu

Giữ giao diện cổ điển đã duyệt. Chỉ sửa lỗi và cải tiến additive, không thay bố cục gốc nếu chưa được Founder phê duyệt.

Kiểm thử tối thiểu ở 320px, 375px, 768px, 1024px và 1440px. Không tràn ngang; nút đủ vùng chạm; form có label và lỗi cụ thể; focus visible; font fallback; trạng thái loading/empty/error; không dead link hoặc nút giả; tác vụ chính hoàn thành bằng chuột và bàn phím. Dữ liệu lớn phải phân trang/lazy-load, không nạp corpus 45k dòng ngay lần đầu trên điện thoại.

### B10. Cổng nghiệm thu

| Cổng | Điều kiện |
|---|---|
| SPEC_READY | Quy tắc, phạm vi, trường phái và nguồn được ghi |
| DATA_VALID | Schema, ID, nguồn và quyền hợp lệ |
| CALC_PASS | Golden + unit + property tests đạt |
| INDEPENDENT_REVIEW | Reviewer độc lập xác nhận đúng phạm vi |
| UX_PASS | Browser QA và accessibility đạt |
| SECURITY_PASS | Không lộ dữ liệu riêng tư/nguồn nội bộ |
| FOUNDER_REVIEW | Founder xem và quyết định |
| PUBLIC_RELEASE | Cổng riêng; không tự động sau QA |

Điểm QA không thay thế hard gates. Không công bố nếu thiếu nguồn, sai phép tính, vi phạm quyền hoặc có lỗi bảo mật.

## C. Nguồn chuẩn kỹ thuật và đầu mối nghiên cứu

- Unicode Unihan Database / UAX #38: https://www.unicode.org/reports/tr38/
- Unicode U-source ideographs / UAX #45: https://www.unicode.org/reports/tr45/
- Unicode CJK code charts: https://www.unicode.org/charts/
- Text Encoding Initiative P5 Guidelines: https://tei-c.org/release/doc/tei-p5-doc/en/html/
- SIL Open Font License: https://openfontlicense.org/
- Thư viện Quốc gia Việt Nam – Hán Nôm: https://hannom.nlv.gov.vn/
- Viện Nghiên cứu Hán Nôm: https://hannom.vass.gov.vn/
- Digitizing Việt Nam – Hán Nôm Research Hub: https://www.digitizingvietnam.com/en/research/han-nom

## D. Việc còn phải làm trước nghiệm thu

1. Lập inventory thực tế toàn bộ corpus Hán Nôm, Hán Việt, Pinyin, thư pháp và font subset.
2. Chạy validator schema và đối chiếu ID trùng.
3. Đối chiếu từng mục từ với witness/ấn bản.
4. Chạy font coverage và kiểm tra ảnh glyph trên nhiều hệ điều hành.
5. Xác minh giấy phép dữ liệu, ảnh, font và bản dịch.
6. Reviewer Hán Nôm học và thư pháp học độc lập; ghi rõ phạm vi.
7. Kiểm thử tìm kiếm và giao diện mobile.
8. Xác minh engine Can Chi với nhiều mốc độc lập, bổ sung timezone và chính sách đổi ngày.
9. Xây test harness chung và golden fixtures có provenance.
10. Chuẩn hóa rule registry cho Tử Vi/Bát Tự/Phong Thủy.
11. Tách calculation output khỏi interpretive text.
12. Trình Founder duyệt; không tự công bố.

**Không chuyển trạng thái VERIFIED hoặc APPROVED chỉ vì đã hoàn thành đặc tả này.**
