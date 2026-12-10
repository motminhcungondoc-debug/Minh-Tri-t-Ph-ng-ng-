# Bảng triển khai Minh Triết Phương Đông

Cập nhật lần đầu: 10/12/2026  
Nguyên tắc: làm theo ngày và theo đầu ra có thể kiểm tra; không coi bản thiết kế là sản phẩm đã hoàn thành. Không mở hạng mục tiếp theo khi hạng mục hiện tại chưa đạt tiêu chí nghiệm thu, trừ khi có việc phụ thuộc cần xử lý song song.

## Trạng thái hiện tại

| Hạng mục | Trạng thái | Bằng chứng / điều kiện hoàn thành |
|---|---|---|
| Danh mục 27 lĩnh vực tri thức | Có khung dữ liệu | data/catalog/knowledge-domains.json; chưa đủ nội dung và nguồn cho từng bản ghi |
| Registry 12 thuật toán | Có khung dữ liệu | data/algorithms/algorithm-registry.json; chưa phải 10 máy tính hoạt động |
| Danh mục khoa nghi và nguồn | Có dữ liệu khởi tạo | Cần bổ sung từng truyền bản, nguồn, quyền sử dụng và toàn văn |
| Giao diện giới thiệu | Có bản xem trước | preview/index.html |
| Thư viện lật trang | Đã triển khai giao diện tương tác đầu tiên | 20 chủ đề; có mở sách, lật trang bằng nút, phím mũi tên và vuốt; chưa kết nối tài khoản |
| Phật Số Học | Chưa hoàn thành | Chưa chốt công thức, bộ ví dụ chuẩn, kiểm thử và báo cáo luận giải |
| Duyên Khởi Số Học | Chưa hoàn thành | Chưa chốt mô hình điều kiện và quy tắc tính |
| Phong thủy | Chưa hoàn thành | Chưa có engine Bát Trạch/Huyền Không được kiểm thử |
| Tử Vi | Chưa hoàn thành | Chưa có engine an cung/an sao và bộ lá số đối chiếu |
| Bói Kiều | Đã có bản ghi danh mục và đăng ký thuật toán; chưa có engine | Chưa chọn bản văn, kiểm kê dị bản, quyền sử dụng và quy tắc chọn câu |
| Bói bài Tây | Đã có bản ghi danh mục và đăng ký thuật toán; chưa có engine | Chưa có bộ quy tắc 52 lá, trải bài, trường phái và kiểm thử |
| Thành viên, quản trị, đồng bộ | Chưa hoàn thành | Chưa có đăng nhập, phân quyền và lưu dữ liệu người dùng hoạt động |
| Thanh toán tự động | Chưa hoàn thành | Mã nền tảng chưa triển khai; chưa cấu hình tài khoản nhận tiền/webhook và chưa kiểm thử thật |
| Sao lưu/khôi phục | Chưa nghiệm thu | Cần diễn tập xuất và khôi phục dữ liệu độc lập |

## Nhật ký làm việc theo ngày

### 10/12/2026 — Thư viện lật trang
- Đã thêm danh mục 20 chủ đề vào bản xem trước.
- Đã thêm cửa sổ đọc dạng sách, chuyển trang bằng nút, phím mũi tên và thao tác vuốt.\n- Đã bổ sung ô tìm kiếm theo tên/mô tả/mã lĩnh vực và bộ lọc theo nhóm tri thức.
- Đã bổ sung Phật Số Học, Duyên Khởi Số Học, Bói Kiều và Bói bài Tây vào luồng giao diện.\n- Đã thêm Bói Kiều và Bói bài Tây thành hai lĩnh vực riêng trong data/catalog/knowledge-domains.json.\n- Đã thêm hai mục tương ứng trong data/algorithms/algorithm-registry.json ở trạng thái cần thiết kế.
- Giới hạn: đây là giao diện đọc khung giới thiệu, không phải nội dung học thuật hoàn chỉnh hoặc công cụ luận giải.
- Tệp đã cập nhật: preview/index.html, preview/styles.css, preview/app.js.
- Kiểm tra mã nguồn: JavaScript phân tích cú pháp thành công; đã xác nhận các thành phần tìm kiếm, lọc và lật trang có mặt trong tệp.\nViệc chưa kiểm tra: hiển thị thực tế trên Android, tương thích trình duyệt và kết nối danh mục chuẩn. Chưa có URL hosting trực tiếp.

## Trình tự triển khai tiếp theo

Mỗi ngày chỉ chốt một đầu ra chính. Nếu chưa đạt tiêu chí thì tiếp tục xử lý, không đổi tên thành một phiên bản mới để che trạng thái dang dở.

1. Hoàn thiện thư viện dữ liệu: nối giao diện với danh mục chuẩn; thêm tìm kiếm, lọc lĩnh vực, trạng thái nguồn và trạng thái quyền sử dụng; xác thực JSON.
2. Phật Số Học: thống nhất định nghĩa, đầu vào, công thức, quy tắc rút gọn, các lớp diễn giải, giới hạn và ví dụ tính tay; chỉ lập trình sau khi quy tắc được chốt.
3. Phật Số Học: viết bộ tính xác định, test cases, báo cáo mẫu và kiểm thử biên.
4. Duyên Khởi Số Học: định nghĩa mô hình điều kiện, biến số, cách tính, trường hợp ngoại lệ và ví dụ kiểm chứng.
5. Bói Kiều: xác định bản văn và quyền sử dụng; tạo hồ sơ văn bản, số câu, dị bản, chú giải và quy tắc chọn câu.
6. Bói Kiều: triển khai thao tác chọn/rút câu và màn hình luận giải tách biệt nguyên văn với diễn giải.
7. Bói bài Tây: chốt bộ 52 lá, quy tắc xào/rút, các kiểu trải bài và trường phái; lập dữ liệu lá và tổ hợp.
8. Bói bài Tây: triển khai thao tác rút/trải, diễn giải và kiểm thử.
9. Phong thủy: chốt trường phái và nguồn quy tắc cho Bát Trạch trước; xây bộ tính và ca kiểm thử.
10. Huyền Không: chốt quy tắc xác định hướng, vận, phi tinh và bảng dữ liệu; kiểm thử độc lập.
11. Tử Vi: chốt lịch pháp, múi giờ, giờ sinh, an cung, an sao và trường phái; xây test chart đối chiếu.
12. Bát Tự: chốt tiết khí, can chi, tàng can, thập thần và đại vận; kiểm thử.
13. Khoa nghi/Hán Nôm: hoàn thiện hồ sơ từng truyền bản, ảnh gốc, phiên âm, dịch nghĩa, chú giải, quyền sử dụng và quy trình duyệt.
14. Thành viên và quản trị: thiết kế và kiểm thử đăng nhập, vai trò, quyền nội dung, hồ sơ thành viên và đồng bộ.
15. Thanh toán: chỉ cấu hình sau khi chủ dự án duyệt nhà cung cấp, tài khoản nhận tiền và bước triển khai; xác minh giao dịch từ nguồn máy chủ.
16. Sao lưu và phát hành: diễn tập xuất/khôi phục, kiểm thử trên điện thoại và máy tính, rà soát quyền riêng tư, rồi mới xin duyệt phát hành.

## Tiêu chí hoàn thành một hạng mục

- Có mã nguồn hoặc dữ liệu thực tế trong repository, không chỉ có mô tả.
- Chạy được theo hướng dẫn trên thiết bị mục tiêu hoặc có lý do cụ thể vì sao chưa thể chạy.
- Có ca kiểm thử và kết quả kiểm thử; nếu chưa kiểm thử thì không được đánh dấu hoàn thành.
- Có nguồn và quyền sử dụng đối với tư liệu bên ngoài.
- Không đưa dữ liệu cá nhân, dữ liệu khách hàng, ảnh vân tay, thông tin ngân hàng hoặc bí mật triển khai vào repository.
- Có thể sao lưu và xuất dữ liệu; không phụ thuộc vào một nhà cung cấp duy nhất.
- Các chức năng chưa triển khai phải được ghi rõ, không trình bày như đã hoạt động.

## Cách làm việc

Ta có thể tiếp tục làm từng hạng mục trong các phiên trò chuyện. Tôi không thể tự chạy nền hoặc tự mở phiên làm việc mỗi ngày khi không có cuộc trò chuyện; bảng này giữ trạng thái để khi quay lại có thể tiếp tục đúng việc đang dang dở. Không tạo tài khoản, triển khai dịch vụ có thể phát sinh chi phí, công khai ứng dụng, thay đổi quyền hoặc nhận thanh toán nếu chưa được chủ dự án đồng ý.


## 10/12/2026 — Đợt 1: tiếp nhận nguồn dữ liệu công khai
- Đã rà soát lại kho nguồn hiện có và bổ sung các nguồn Truyện Kiều, Hán Nôm, CBETA, Chinese Text Project và tài liệu nghiên cứu Bói Kiều vào `data/catalog/source-register.json`.
- Đã tạo `data/catalog/public-source-intake.json`: phân biệt nguồn công khai, tình trạng quyền, dữ liệu metadata và toàn văn; ghi rõ các nguồn chỉ được liên kết, chưa được sao chép.
- Đã tạo hồ sơ metadata `data/texts/truyen-kieu-1911/metadata.json` cho ấn bản Trương Vĩnh Ký 1911; chưa nhập toàn văn và chưa bật engine Bói Kiều.
- Đã tạo `docs/PUBLIC_DATA_IMPORT_PIPELINE.md` mô tả quy trình tìm nguồn, xác định ấn bản, kiểm quyền, nhập, bảo tồn, kiểm chứng và phát hành.
- Phát hiện quan trọng: CBETA có điều kiện phi thương mại/giấy phép theo từng văn bản; Chinese Text Project cấm tự động tải hàng loạt và tái xuất bản nếu chưa được phép. Không được đưa hai nguồn này vào kho nội dung thương mại bằng cách scrape.
- Phân vai công việc trong phiên: nghiên cứu nguồn và quyền; quản trị dữ liệu/metadata; kỹ thuật nhập liệu; kiểm thử và nghiệm thu. Đây là các luồng kỹ năng do phiên này điều phối, chưa phải các Custom Agent Notion độc lập.
- Chưa hoàn thành: tải và đối chiếu toàn văn Truyện Kiều với scan; kiểm kê dị bản; xin phép nguồn Hán Nôm/CBETA nếu cần dùng thương mại; xây corpus kinh điển đã kiểm quyền; xây engine Bói Kiều/Bói bài Tây.


## 10/12/2026 — Đợt 2: xác định corpus Truyện Kiều cho Bói Kiều
- Đã xác định thêm trang Wikisource “Truyện Kiều”, trang mô tả bản Chiêm Vân Thị dưới tựa Thúy Kiều Truyện tường chú; trang đánh số văn bản đến 3.254 câu và ghi tác phẩm gốc thuộc phạm vi công cộng, phần đóng góp trang theo CC BY-SA.
- Đã bổ sung mã nguồn `SRC-WIKISOURCE-KIEU-CHIEM-VAN-THI`, hồ sơ tác phẩm `WORK-KIEU-CHIEM-VAN-THI` và tệp metadata riêng trong `data/texts/truyen-kieu-chiem-van-thi/metadata.json`.
- Đã giữ tách biệt bản Chiêm Vân Thị với bản Trương Vĩnh Ký 1911; không gộp văn bản hoặc dị bản.
- Chưa nhập toàn văn vào repository; cần lấy bản xuất chính thức/được phép, lưu revision, đối chiếu văn bản và kiểm thử đủ 3.254 câu trước khi dùng làm corpus Bói Kiều.


## 10/12/2026 — Đợt 3: nối PWA với kho dữ liệu chuẩn
- Đã thêm mục “Thư viện tri thức” vào ứng dụng PWA `minh-triet-phuong-dong/`, có tìm kiếm theo mã/tên/chủ đề con và lọc theo trạng thái dữ liệu.
- Ứng dụng nạp trực tiếp `data/catalog/knowledge-domains.json` và `data/catalog/source-register.json`; không tạo bản sao danh mục hard-code trong giao diện.
- Đã thêm bảng hiển thị nguồn và cảnh báo quyền sử dụng để phân biệt nguồn công khai, nguồn có điều kiện và nguồn chưa xác minh.
- Đã cập nhật hướng dẫn chạy thử: chạy static server từ thư mục gốc repository để ứng dụng đọc được dữ liệu chuẩn.
- Kiểm tra tĩnh: JavaScript parse thành công; 20 lĩnh vực và 18 nguồn được đọc từ JSON hợp lệ; các thành phần tìm kiếm/lọc/nguồn có trong giao diện.
- Chưa kiểm tra: hiển thị trực tiếp trên Android của chủ dự án, khả năng truy cập mạng Wikisource từ thiết bị, PWA installability sau hosting và hiệu năng trên máy cấu hình thấp.
- Chưa có URL hosting; chưa bật public deployment; chưa merge vào `main`.


## 10/12/2026 — Đợt 4: Human Understanding Core v0.1.0
- Đã tạo nhánh công việc riêng `work/human-understanding-core` từ nhánh tính năng hiện có; không sửa `main`.
- Đã tạo `docs/HUMAN_UNDERSTANDING_CORE.md`: mục tiêu, nguyên tắc, kiến trúc, quy trình năm giai đoạn, hợp đồng đầu ra mô-đun, phân loại nhận định và ranh giới an toàn.
- Đã tạo `data/schemas/human-context-profile.schema.json`: hồ sơ bối cảnh tự khai báo, có consent, mục đích, nguồn gốc và chính sách lưu giữ.
- Đã tạo `data/questionnaires/intake-v1.json`: bộ câu hỏi đầu vào về mục tiêu, tính cách, công việc, ổn định và gia đình; có câu hỏi thích ứng, câu hỏi nhạy cảm cần opt-in.
- Đã tạo `data/schemas/interpretation-claim.schema.json`: sổ nhận định phân biệt dữ kiện người dùng, kết quả tính, nghiên cứu, diễn giải truyền thống, giả thuyết dự án và câu hỏi chiêm nghiệm.
- Đã tạo `src/human-understanding/adaptive-interview.js`: bộ chọn câu hỏi tiếp theo, một câu mỗi lượt; bỏ câu hỏi nhạy cảm nếu chưa opt-in; tóm tắt câu trả lời mà không tạo kết luận tính cách.
- Đã tạo `tests/human-understanding/adaptive-interview.test.cjs`: các ca kiểm thử cho chọn câu hỏi, opt-in, điều kiện câu hỏi phụ và tóm tắt không kết luận.
- Đã tạo `docs/HUMAN_UNDERSTANDING_TEST_PLAN.md` cho kiểm thử hội thoại, chứng cứ, quyền riêng tư và từng mô-đun.
- Cập nhật số lượng hiện có theo dữ liệu JSON: 20 lĩnh vực và 12 bản ghi thuật toán; registry không đồng nghĩa 12 engine đã hoạt động.
- Chưa có giao diện tích hợp, lưu hồ sơ người dùng, adapter chạy thật cho các hệ thống luận giải, kiểm thử trên điện thoại hoặc nghiệm thu bảo mật. Chưa chạy được bộ test Node trong môi trường GitHub connector; cần chạy `node --test tests/human-understanding/adaptive-interview.test.cjs` tại máy phát triển.


## 10/12/2026 — Đợt 5: tích hợp phỏng vấn vào PWA
- Đã thêm mục điều hướng “Thấu hiểu bản thân” và giao diện cuộc đối thoại đầu vào vào `minh-triet-phuong-dong/index.html`.
- Đã nạp bộ điều phối và questionnaire JSON từ nguồn dữ liệu chuẩn; không tạo bản sao câu hỏi hard-code trong giao diện.
- Đã tích hợp nhập câu trả lời dạng chọn một, chọn nhiều, thang tự đánh giá và văn bản ngắn.
- Đã thêm xác nhận xử lý câu trả lời trong phiên; nhóm câu hỏi nhạy cảm cần opt-in riêng.
- Đã hỗ trợ bỏ qua câu hỏi và ghi nhận câu hỏi đã bỏ qua để không lặp vô hạn.
- Sau khi hoàn tất, giao diện chỉ hiển thị tóm tắt câu trả lời, không tự gán tính cách hoặc tạo kết luận cuối cùng.
- Đã cập nhật hướng dẫn chạy thử tại `minh-triet-phuong-dong/README.md`.
- Chưa kiểm thử trực tiếp bằng trình duyệt/Node trong môi trường hiện tại; chưa xác nhận hiển thị Android, bàn phím di động, khả năng truy cập offline hoặc hiệu năng trên thiết bị yếu.


### Bổ sung kiểm tra logic — 10/12/2026
- Đã bổ sung câu hỏi phụ theo điều kiện: người đang tìm việc/tạm nghỉ và người tự đánh giá mức ổn định ở mức thấp.
- Đã kiểm tra cú pháp JavaScript của bộ điều phối và tệp PWA bằng V8: đạt.
- Đã chạy 9 kiểm tra hành vi trực tiếp trên mã bộ điều phối và bộ câu hỏi hiện tại: 9/9 đạt (câu đầu tiên, opt-in nhạy cảm, điều kiện câu hỏi phụ, bỏ qua, câu trả lời rỗng, hỏi sâu công việc, hỏi sâu ổn định, tóm tắt không kết luận).
- Tệp kiểm thử tự động Node.js đã được bổ sung 8 ca; chưa chạy lệnh `node --test` trong môi trường máy phát triển của dự án.


## 10/12/2026 — Đợt 6: chuẩn tích hợp tâm lý học và nhân cách học
- Đã nghiên cứu nguồn chính thức IPIP: kho mục hỏi và thang đo được tuyên bố thuộc phạm vi công cộng; ghi nhận hai ứng viên Big Five 50 mục và Mini-IPIP 20 mục, chưa chọn và chưa đưa mục hỏi vào ứng dụng.
- Đã đưa AERA/APA/NCME Standards for Educational and Psychological Testing và APA Ethics Code vào danh mục nguồn để làm chuẩn đánh giá công cụ, độ giá trị, độ tin cậy, công bằng, mục đích sử dụng và đồng thuận.
- Đã thêm nghiên cứu tổng quan/meta-analysis năm 2026 về dấu vân tay và năng lực thể chất vào nguồn; kết quả không ủng hộ việc dùng dấu vân tay để định hướng/chọn vận động viên. Không diễn giải nghiên cứu này thành bằng chứng trực tiếp cho mọi tuyên bố về tính cách.
- Đã tạo `docs/PSYCHOLOGY_INTEGRATION_STANDARDS.md` và `data/psychology/assessment-catalog.json`.
- Chưa dịch, chuẩn hóa hoặc tích hợp thang đo Big Five; cần đánh giá phiên bản gốc, dịch/đối chiếu, phỏng vấn nhận thức, pilot và kiểm định trên nhóm người dùng Việt Nam trước khi công bố điểm.


### Bổ sung nguồn dịch và thích nghi thang đo
- Đã bổ sung International Test Commission (ITC) Guidelines for Translating and Adapting Tests (Second Edition) vào source register.
- Quy trình dịch thang đo tiếng Việt được nâng thành quy trình thích nghi văn hóa-ngôn ngữ có nhiều chuyên gia, thử nghiệm nhận thức, pilot, xác nhận và tài liệu hóa; không coi dịch sát chữ là đủ.


### Cập nhật phạm vi bảo vệ người dùng
- Giao diện intake hiển thị rõ đây không phải công cụ chẩn đoán tâm lý và các phương pháp huyền học được trình bày như hệ thống truyền thống/chiêm nghiệm.
- Source register hiện có 23 nguồn; nguồn IPIP được chuẩn hóa URL chính thức riêng, điều khoản public domain được ghi trong rights_note.


## 10/12/2026 — Đợt 7: bộ điều phối nhận định sơ bộ
- Đã tạo `src/human-understanding/preliminary-report.js`: chỉ tổ chức claim do mô-đun trả về, giữ nhãn chứng cứ, nguồn, phiên bản phương pháp và giới hạn.
- Nếu chưa có claim hợp lệ, bộ điều phối trả về `awaiting_domain_results`; không tự sinh nhận định.
- Đã thêm xử lý phản hồi: đồng ý, đồng ý một phần, không đồng ý, chưa rõ, bỏ qua; phản đối chuyển claim thành `disputed`.
- Đã thêm hàng đợi câu hỏi xác minh, lấy một câu mỗi lượt và không lặp câu đã hỏi.
- Đã tạo `tests/human-understanding/preliminary-report.test.cjs` và `docs/HUMAN_UNDERSTANDING_REPORT_FLOW.md`.
- Chưa tích hợp bước 2/3 vào giao diện PWA; chưa có engine chuyên môn hoàn chỉnh để tạo claim thực tế.


## 10/12/2026 — Đợt 8: nối trạng thái nhận định sơ bộ vào PWA
- Đã nạp bộ điều phối báo cáo sơ bộ vào PWA.
- Sau intake, PWA gọi bộ điều phối với danh sách claim rỗng; giao diện hiển thị rõ “chưa thể đưa ra nhận định sơ bộ” cho đến khi có kết quả mô-đun hợp lệ.
- Đã thêm đường dẫn quay lại thư viện tri thức; chưa có thao tác chọn/chạy engine trong giao diện.
- Đã cập nhật README và giao diện chờ giai đoạn 2.
- Giới hạn: hiện chưa có domain adapter thực tế; phần luận giải vẫn chưa hoạt động. Đây là trạng thái chờ có chủ đích, không phải lỗi ẩn.


## 10/12/2026 — Đợt 9: engine Can Chi ngày/giờ v0.1.0
- Tạo `src/calendar/sexagenary-day-hour.js`: JDN, Can Chi ngày, địa chi giờ, thiên can giờ.
- Có lựa chọn ranh giới ngày 00:00 hoặc quy ước giờ Tý 23:00; kết quả ghi rõ chính sách.
- Tạo bộ test Node.js 8 nhóm và tài liệu phương pháp.
- Registry chỉ đánh dấu partial engine ngày/giờ; chưa phải Can Chi trọn bộ, chưa phải Bát Tự.
- Thêm nguồn HKO về chu kỳ 60, quy tắc giờ; thêm tài liệu kỹ thuật JDN/Can Chi với mốc 2019.
- Cần chạy Node.js test suite tại checkout dự án; chưa kiểm thử trực tiếp trên Android.


### Kiểm tra sau triển khai engine Can Chi ngày/giờ
- Đã chạy mã engine trực tiếp trong V8: 17/17 kiểm tra hành vi đạt (mốc JDN/Can Chi, ngày trước/sau, chu kỳ 60, giờ Tý/Sửu/Hợi, can giờ, hai chính sách đổi ngày và đầu vào không hợp lệ).
- Tệp test Node.js có 8 nhóm kiểm thử; chưa chạy `node --test` trong môi trường Node của repository. Không ghi nhận là Node CI đã đạt.
- Source register hiện có 26 nguồn.
- Engine vẫn chỉ là phần ngày/giờ; chưa được dùng để lập lá số Bát Tự hoàn chỉnh.


## 10/12/2026 — Đợt 10: lộ trình nghiệm thu toàn bộ engine
- Đã lập `docs/ALGORITHM_ENGINEERING_ROADMAP.md`: tiêu chí nghiệm thu, thứ tự phụ thuộc lịch pháp, từng nhóm engine và chuẩn kết nối Human Understanding Core.
- Chốt định hướng thiết bị: ưu tiên chạy cục bộ, không gửi dữ liệu cá nhân lên máy chủ mặc định; không cần App Store/Google Play.
- PWA chưa đủ điều kiện cài đặt phát hành: chưa có HTTPS hosting, manifest còn thiếu icon chuẩn và chưa test trên Android thật.
- APK cài trực tiếp là mục tiêu phân phối cá nhân; chưa tạo workflow build/phát hành cho tới khi các engine và test đạt.


## 10/12/2026 — Chuẩn hóa tri thức và đặc tả sản phẩm v1.0.0
Đã tạo trên nhánh `work/human-understanding-core`:
- `docs/FOUNDATION_CHARTER_V1.0.md`: tuyên ngôn sản phẩm, người dùng mục tiêu, phạm vi, nguyên tắc và định nghĩa hoàn thành.
- `docs/KNOWLEDGE_EVIDENCE_VALIDATION_STANDARD_V1.0.md`: chuẩn phân tầng tri thức, hồ sơ nguồn, quyền sử dụng, kiểm chứng thuật toán, tâm lý học và diễn giải truyền thống.
- `docs/MODULE_SPECIFICATION_STANDARD_V1.0.md`: hồ sơ mô-đun thống nhất, adapter contract và cổng nghiệm thu.
- `docs/PRODUCT_FUNCTIONAL_SPEC_V1.0.md`: chức năng sản phẩm, Android offline-first, quyền riêng tư và điều kiện APK cá nhân.
- `docs/MODULE_ROLLOUT_PLAN_V1.0.md`: lộ trình theo phụ thuộc kỹ thuật, không đánh đồng danh mục với engine.
- Mở rộng `data/catalog/knowledge-domains.json` từ 20 lên 27 lĩnh vực; giữ nguyên 20 mục cũ, thêm khoa học nhân cách, khoa học hành vi, tâm lý học nhận thức, triết học Đông-Tây, nhân học/xã hội học, thiên văn/lịch pháp và phương pháp nghiên cứu.
- Các lĩnh vực mới ở trạng thái danh mục nghiên cứu, không phải engine đã nghiệm thu.
- Cập nhật tài liệu HUMAN UNDERSTANDING CORE để viện dẫn các chuẩn v1.0.0.
- Chưa merge main, chưa phát hành, chưa bật thanh toán, chưa dùng dịch vụ trả phí, chưa công khai repository.


## 10/12/2026 — M01: đặc tả lịch âm dương Việt Nam
- Đã tạo `docs/algorithms/VIETNAMESE_LUNAR_CALENDAR_V0.1_SPEC.md`.
- Chốt phạm vi đầu tiên: lịch âm dương Việt Nam hiện đại, UTC+7, giai đoạn mục tiêu 1900–2100; lịch lịch sử cần profile riêng do thay đổi múi giờ.
- Ghi quy tắc sóc, trung khí, tháng 11 chứa Đông chí và xác định tháng nhuận; tách khỏi diễn giải Bát Tự/Tử Vi.
- Bổ sung Hồ Ngọc Đức, USNO Explanatory Supplement và NASA GSFC ΔT vào source register; quyền sử dụng code/dữ liệu vẫn phải rà soát riêng.
- Registry ALG-LUNAR-001 chuyển từ planned sang specified; engine CHƯA được viết hoặc nghiệm thu.
- Cổng tiếp theo: triển khai clean-room, tạo golden test vectors, kiểm tra toàn bộ ngày và đối chiếu độc lập.


### Bổ sung schema và quản trị dữ liệu — 10/12/2026
- Tạo `data/schemas/knowledge-module.schema.json` cho hồ sơ mô-đun.
- Tạo `data/schemas/knowledge-source.schema.json` cho provenance, quyền sử dụng và xác minh nguồn.
- Mở rộng `data/schemas/interpretation-claim.schema.json` với `uncertainty_profile` tách riêng khả năng tái lập phép tính, chất lượng nguồn, hỗ trợ thực nghiệm, phạm vi diễn giải và độ đầy đủ bối cảnh. Trường confidence cũ chỉ giữ tương thích, không còn là điểm chung.
- Cập nhật trạng thái tổng thể algorithm registry thành mixed registry with partial engines; tránh thông điệp sai rằng toàn bộ registry chưa có engine.
- Source register hiện có 30 bản ghi; bốn nguồn liên quan lịch âm/ΔT mới được thêm cùng ghi chú quyền và giới hạn. Metadata các nguồn cũ chưa được migrate toàn bộ theo schema mới.
- Đã fetch lại 13 tài liệu/schema/danh mục quan trọng trên nhánh; tất cả tệp JSON kiểm tra parse thành công. Đây là kiểm tra cấu trúc JSON, chưa phải JSON Schema validation toàn bộ dữ liệu.
- So sánh nhánh cho thấy main không đi trước nhánh công việc; chưa merge, không phát hành và không công khai repository.


## 10/12/2026 — Snapshot kiến trúc và trạng thái nghiệm thu preview-site

### Sơ đồ trách nhiệm thư mục
- `minh-triet-phuong-dong/`: PWA chính; dùng dữ liệu gốc tại `data/` và engine trong `src/`.
- `preview-site/`: bản xem trước static độc lập; không phải ứng dụng production.
- `data/`: nguồn dữ liệu chuẩn. Các bản sao ở `preview-site/data/` chỉ phục vụ deploy độc lập và có `snapshot-manifest.json` ghi nguồn/SHA.
- `src/`: engine và logic dùng chung; `tests/` kiểm thử nghiệp vụ/engine; `scripts/` kiểm tra, nhập và tạo tài nguyên.
- `api/`: phần API/Worker và migration; chưa triển khai endpoint production.
- `docs/`: đặc tả, nguồn, tiêu chuẩn và bảng tiến độ.
- `preview/`: prototype giao diện cũ, giữ để đối chiếu; chưa xóa hoặc di chuyển.

### Preview-site — trạng thái kỹ thuật
- Có đủ 11 màn hình điều hướng và registry ánh xạ từng màn hình tới tệp JSON/schema trong chính thư mục `preview-site/data/`.
- Danh mục thư viện được render từ 27 lĩnh vực; màn Công cụ render 12 bản ghi thuật toán.
- Hai bộ từ điển Hán và Hán Nôm tiếp tục tách biệt. Không tự gán Pinyin cho chữ Nôm.
- Xưởng số hóa lưu bản nháp trong localStorage của trình duyệt; không đồng bộ máy chủ, không phải kho lưu trữ bảo mật.
- Thư pháp hiện có danh mục thể chữ nhưng chưa có tác phẩm ảnh được xác minh; Sách đọc mới có danh mục thể loại; Biên khảo mới có khung quy trình và dòng thời gian.
- Cloudflare Pages: cấu hình static được chuẩn bị với output directory `preview-site`, không cần build command. Chưa deploy. Cloudflare Access chưa được cấu hình và kiểm thử nên chưa được gọi là private deployment đã nghiệm thu.
- Thanh toán, tài khoản và API không được bật trong preview.

### Kiểm thử đã có bằng chứng
- Playwright Chromium: PASS tại 360px, 390px và 412px trên commit `dca367b90a8318e28b4bc1b4de66e1d37b182b4b`; đủ 11 màn hình, không tràn ngang; tra cứu Hán/Nôm, thư viện, thư pháp, biên khảo, số hóa, xuất JSON và đọc dữ liệu offline đã được kiểm tra. Commit tiếp theo chỉ sửa đường dẫn import của test Node, không thay đổi giao diện.
- `scripts/validate-preview.mjs`, `scripts/validate-content.mjs` và `node --test tests/api/*.test.mjs tests/calendar/*.test.cjs tests/human-understanding/*.test.cjs`: PASS trên commit `cc8bfe777c46269194683c3451b88f0470a72e83`; 23/23 unit tests PASS, bao gồm khóa thanh toán mặc định.
- Kiểm thử Chromium là giả lập kích thước, không thay thế nghiệm thu trên điện thoại Android thật.
- Font HanaMin A/B subset hiện chứa 17 ký tự từ corpus mẫu, gồm 5 ký tự Extension B. Các dải Unicode mở rộng khác có fallback; glyph chưa được font hỗ trợ phải hiển thị mã Unicode thay vì ô vuông. Chưa có corpus Extension C–F để chứng minh độ phủ glyph ở các dải đó.

### Giai đoạn tổng thể và việc còn thiếu
- Giai đoạn tổng thể: Prototype / Early MVP; chưa phải sản phẩm phát hành.
- 27 lĩnh vực và 12 thuật toán là registry/danh mục, không có nghĩa 27 lĩnh vực hay 12 engine đã hoạt động.
- Can Chi ngày/giờ mới là engine một phần. Lịch âm Việt Nam, tiết khí, Bát Tự, Tử Vi, Phong thủy, Phật Số Học, Duyên Khởi Số Học, Bói Kiều và Bói bài Tây còn cần đặc tả/engine/test/đối chiếu chuyên môn theo từng cổng.
- Còn thiếu corpus kinh điển/khoa nghi có nguồn, truyền bản, bản quyền, kiểm kê dị bản và biên tập; thiếu kiểm định thang đo tâm lý tiếng Việt; thiếu tài khoản, phân quyền, đồng bộ, sao lưu/khôi phục và kiểm thử bảo mật production.
- API Worker là mã nguồn chưa triển khai; hiện có route tạo đơn và SePay webhook nhưng đã được khóa mặc định bằng `PAYMENTS_ENABLED=false`. Không có D1 ID thật, bank account, webhook secret hoặc Worker production. Chỉ được mở cờ khi chủ dự án duyệt rõ.
- APK Android chưa được build/phát hành. Không tạo tài khoản dịch vụ, deploy, bật thanh toán hoặc phát sinh phí nếu chưa có duyệt riêng.
- PR #2 vẫn là Draft và đang nhắm tới nhánh `work/human-understanding-core`, không phải `main`. Không merge hoặc đổi base trong đợt này.

### Thứ tự ưu tiên tiếp theo
1. Hoàn tất kiểm tra trên điện thoại Android thật; validator, 21 Node unit tests và Playwright 360/390/412 đã PASS.
2. Chốt một engine có phạm vi hẹp (lịch/Can Chi) với nguồn, test vectors và đối chiếu độc lập trước khi mở rộng engine khác.
3. Hoàn thiện data provenance, quyền sử dụng và corpus theo từng bản ghi; không nhập toàn văn khi chưa rõ quyền.
4. Hoàn thiện Human Understanding theo chuẩn đo lường/đạo đức; không trình bày bản mô phỏng như đánh giá tâm lý.
5. Chỉ sau khi các lõi đạt cổng mới thiết kế đăng nhập, đồng bộ, quản trị, sao lưu và xem xét phát hành.
