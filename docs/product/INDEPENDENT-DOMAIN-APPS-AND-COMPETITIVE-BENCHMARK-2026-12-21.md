# KIẾN TRÚC SẢN PHẨM ĐỘC LẬP THEO LĨNH VỰC — MINH TRIẾT PHƯƠNG ĐÔNG
**Phiên bản:** 0.1 — 21/12/2026  
**Trạng thái:** DRAFT / INTERNAL REVIEW — chưa duyệt phát hành, chưa chốt giá mới, chưa bật thanh toán.

## 1. Quyết định sản phẩm

Mỗi lĩnh vực có trang “Tổng quan dẫn nhập” phải được phát triển thành một **ứng dụng chuyên môn độc lập (vertical application)**, không phải một bài viết dài hoặc một tab nội dung. Mỗi app có:
- Mục tiêu người dùng và nhóm khách hàng riêng.
- Quy trình nhập liệu riêng; không thu thập dữ liệu thừa.
- Kho tri thức và thuật ngữ riêng.
- Phương pháp/trường phái riêng, có phiên bản và nguồn nội bộ.
- Engine/công cụ tính toán riêng nếu lĩnh vực có phép tính.
- Bộ kiểm thử tái lập và trường hợp biên.
- Hồ sơ, lịch sử phiên, ghi chú và xuất báo cáo.
- Chế độ Gia chủ/Người dùng, Chuyên gia/Thầy, Học viên/Giảng viên.
- Lộ trình miễn phí → chuyên sâu → dịch vụ chuyên gia → đào tạo/đối tác.
- Ranh giới tuyên bố, cảnh báo và quyền riêng tư riêng.

Không được nhân bản cùng một bộ form/luận giải cho các lĩnh vực. Có thể dùng chung hạ tầng tài khoản, hồ sơ, xuất PDF, phân quyền, tìm kiếm và thanh toán thủ công trong tương lai; logic chuyên môn phải độc lập.

## 2. Mô hình trải nghiệm và thương mại chung

### 2.1 Cửa vào miễn phí — không chặn ngay bằng tiền
1. Trang giới thiệu rõ app giải quyết vấn đề gì, dành cho ai, không làm được gì.
2. Trải nghiệm mẫu không cần tài khoản; dữ liệu thử có thể chạy cục bộ.
3. Công cụ cơ bản miễn phí đủ hữu ích: tra cứu, máy tính nền, checklist, một phần kết quả minh họa.
4. Giải thích cách hình thành kết quả và cách đọc kết quả.
5. Chỉ sau khi người dùng thấy giá trị mới mời tạo hồ sơ/lưu phiên/mua báo cáo hoặc đặt lịch chuyên gia.
6. Không pop-up ép mua, không khóa toàn bộ nội dung ngay màn đầu, không tạo nút thanh toán giả.

### 2.2 Ba nhóm khách hàng
- **B2C — Gia chủ/người dùng:** tự khảo sát, tự lập hồ sơ, hiểu kết quả, so sánh phương án, đặt dịch vụ khi cần.
- **B2P — Người hành nghề/Thầy/Chuyên gia:** workspace nhiều khách, quy trình nghiệp vụ, công cụ tính chuyên sâu, báo cáo có thương hiệu, nhật ký tư vấn, mẫu biểu và kiểm soát chất lượng.
- **B2E — Đào tạo:** giáo trình, bài học, ca thực hành giả lập, bài tập, đáp án giải thích, rubric chấm, hồ sơ năng lực và lớp học. Không cấp chứng nhận hành nghề khi chưa có cơ sở pháp lý/đơn vị đủ thẩm quyền.

### 2.3 Cấu trúc doanh thu — chưa phải bảng giá được duyệt
- Miễn phí: nhập môn, tra cứu cơ bản, công cụ thử, mẫu báo cáo rút gọn.
- Báo cáo đơn lẻ: khách mua đúng một sản phẩm/ca cụ thể.
- Gói chuyên sâu: nhiều chủ đề trong cùng một app.
- Gói người hành nghề: workspace, nhiều hồ sơ khách, mẫu báo cáo, xuất PDF, công cụ nâng cao.
- Đào tạo: khóa học theo cấp độ, ca thực hành, kiểm tra năng lực.
- Dịch vụ thực địa/biên tập: khảo sát, thẩm định, phiên chép, hiệu đính; báo giá theo phạm vi và nhân lực thực tế.
- Bán cho tổ chức: giấy phép sử dụng theo nhóm/đơn vị, chỉ sau khi có kiểm thử bảo mật, quyền nội dung và hỗ trợ.

**Nguyên tắc:** không tự đặt giá mới. Các mức đã được Founder chốt trong tài liệu hiện hành phải được đối chiếu lại trước khi đưa lên UI. Không có thanh toán trực tuyến đã được xác minh; chưa bật checkout.

## 3. Chuẩn cấu trúc của một app chuyên môn

Mỗi app có 10 khu vực:
1. **Tổng quan:** giá trị, đối tượng, quy trình và giới hạn.
2. **Học nền:** khái niệm, lịch sử, trường phái, thuật ngữ.
3. **Công cụ:** calculator, tra cứu, sơ đồ, checklist hoặc workspace phù hợp.
4. **Tạo hồ sơ:** dữ liệu tối thiểu cần thiết, kiểm tra đầu vào, xác nhận trước khi tính.
5. **Phân tích:** từng bước, chỉ rõ dữ kiện đầu vào và quy tắc được áp dụng.
6. **Báo cáo:** tóm tắt, phân tích chi tiết, điểm chưa chắc chắn, câu hỏi cần bổ sung, khuyến nghị có điều kiện.
7. **Quản lý ca/khách:** nhiều hồ sơ, ghi chú riêng tư, lịch sử phiên, trạng thái bàn giao.
8. **Học nghề:** bài học, bài tập, tình huống, rubric và phản hồi.
9. **Thư viện chuyên môn:** tài liệu nội bộ có nguồn/quyền, không đưa source register ra giao diện công khai.
10. **Tài khoản & quyền:** xuất dữ liệu, xóa hồ sơ, đồng ý xử lý, quyền truy cập theo vai trò.

## 4. Đặc tả từng sản phẩm độc lập

### 4.1 PHONG THỦY — App khảo sát nhà ở, đất và không gian
**Khách hàng:** gia chủ, người mua nhà/đất, kiến trúc sư/nội thất, thầy phong thủy, môi giới dự án, học viên.

**Gia chủ cần làm được**
- Tạo hồ sơ căn nhà/đất: địa chỉ ở mức người dùng tự chọn, loại hình, năm xây/sửa, số tầng, thành viên sử dụng và nhu cầu.
- Nhập hướng bằng la bàn/độ số; hướng dẫn hiệu chỉnh từ trường và phân biệt Bắc từ với Bắc thực.
- Tải ảnh mặt bằng hoặc tự vẽ mặt bằng; nhập kích thước, cửa, ban công, cầu thang, bếp, giường, bàn thờ, WC và công năng.
- Chia phòng/khu vực theo tầng; lưu ảnh khảo sát và ghi chú.
- Chọn phương pháp rõ ràng: Bát Trạch, Loan Đầu/Tam Hợp, Huyền Không Phi Tinh, Lỗ Ban… Không trộn công thức các trường phái thành một kết quả duy nhất.
- Xem sơ đồ phương vị, bảng đối chiếu, các giả định và yếu tố chưa đủ dữ liệu.
- Nhận phương án bố trí theo mức độ ưu tiên: dễ làm, cần cân nhắc, cần chuyên gia/kiến trúc sư xem.
- Xuất báo cáo PDF có mặt bằng chú giải, thông số, nhận định theo từng trường phái, phương án và giới hạn.

**Thầy/Chuyên gia cần làm được**
- Workspace nhiều khách, nhiều bất động sản, nhiều phiên khảo sát.
- Checklist khảo sát tại hiện trường, đo nhiều điểm, gắn ảnh/tọa độ do khách cho phép, lưu người đo và thiết bị.
- Ghép mặt bằng, đánh dấu 24 sơn/64 quái/phi tinh theo phương pháp được chọn.
- So sánh trước–sau và nhiều phương án bố trí; ghi rõ thay đổi nào là kiến trúc, tiện nghi, an toàn hay diễn giải phong thủy.
- Mẫu báo cáo có logo/tên chuyên gia, nhật ký chỉnh sửa, bản bàn giao khách hàng.
- CRM ca: mới tiếp nhận → thiếu dữ liệu → khảo sát → phân tích → chờ duyệt → bàn giao → theo dõi.

**Đào tạo thầy**
- Lý thuyết từng trường phái tách biệt; đọc la bàn và xử lý sai số; dựng mặt bằng; bài tập tình huống; bài thi đọc hồ sơ.
- Ca mẫu có dữ liệu giả lập; rubric chấm căn cứ, tính toán, giải thích, an toàn và đạo đức nghề.
- Không chứng nhận một người là “thầy” chỉ vì hoàn thành video/bài trắc nghiệm.

**Không được làm:** khẳng định phong thủy thay thế kết cấu, điện, PCCC, địa chất, pháp lý hoặc tư vấn kỹ thuật. Không hứa chắc tài lộc/sức khỏe.

### 4.2 TỬ VI ĐẨU SỐ — App lập lá số, nghiên cứu và hành nghề
**Khách hàng:** người tự xem, người nghiên cứu, thầy luận giải, học viên.

**Người dùng**
- Nhập ngày sinh, giờ sinh, nơi sinh/múi giờ, lịch dương/âm và độ chắc chắn của giờ sinh.
- Có bước xác nhận dữ liệu trước khi lập lá số; cho phép thử các khung giờ nếu giờ sinh không chắc.
- Xem lá số, 12 cung, chính tinh/phụ tinh, miếu-vượng-hãm, tam phương tứ chính, Tứ Hóa và các cấu trúc theo trường phái đã chọn.
- Chọn năm xem; xem đại hạn/tiểu hạn/lưu niên khi quy tắc và lịch pháp đã kiểm chứng.
- Mỗi luận điểm phải liên kết với cấu trúc lá số cụ thể, trình bày cách suy luận, điểm đồng thuận/bất đồng và giới hạn.
- Lưu nhiều hồ sơ gia đình; xuất bản tóm tắt miễn phí và báo cáo chuyên sâu theo chủ đề.

**Thầy/Chuyên gia**
- Lập nhiều lá số, so sánh lá số, lưu chú giải riêng, đánh dấu luận điểm, trích quy tắc/nguồn nội bộ.
- Soạn báo cáo theo mẫu, ẩn thông tin nhạy cảm, quản lý khách và lịch tư vấn.
- Có chế độ nghiên cứu trường phái, đối chiếu hai hệ an sao và xem khác biệt kết quả.
- Không cho AI tự phán đoán nếu engine chưa có dữ liệu hoặc rule chưa được xác minh.

**Đào tạo**
- Giáo trình từ lịch pháp, an sao, 12 cung, sao, tổ hợp, tam hợp, Tứ Hóa đến luận ca.
- Thư viện lá số giả lập, bài tập xác định cung/sao, bài luận có rubric và phản hồi theo tiêu chí.
- Lịch sử sửa luận giải để học viên thấy vì sao kết luận thay đổi.

### 4.3 BÁT TỰ — App Tứ Trụ và phân tích mệnh cục
- Tính năm/tháng/ngày/giờ trụ dựa trên lịch pháp và tiết khí; có múi giờ, kinh độ khi cần, quy ước đổi ngày/giờ và biên tiết khí.
- Hiển thị cách tính từng trụ, tàng can, thập thần, ngũ hành, vượng suy, đại vận/lưu niên.
- Tách các trường phái định Dụng Thần; không âm thầm hợp nhất phương pháp bất đồng.
- Cho phép người dùng xem dữ liệu đầu vào, sửa giờ sinh, chạy lại và so sánh kết quả.
- Chuyên gia có workspace nhiều khách, ghi chú, báo cáo, thư viện ca, đối chiếu Tử Vi nếu khách chọn.
- Đào tạo: lịch pháp → lập trụ → thập thần → vượng suy → trường phái → ca thực hành → đánh giá.
- Test bắt buộc: ngày giao tiết, giờ Tý, sinh gần nửa đêm, lịch nhuận, múi giờ, lịch sử đổi múi giờ.

### 4.4 PHẬT SỐ HỌC — App phương pháp tự quán do Minh Triết phát triển
- Màn hình đầu giải thích rõ đây là phương pháp do Minh Triết biên soạn, không phải giáo lý kinh điển và không phải công cụ khoa học dự báo.
- Hồ sơ người dùng chỉ thu thập thông tin cần cho phiên; cho phép trải nghiệm bằng dữ liệu giả.
- Hiển thị từng bước quy tắc tính và nguồn dữ liệu do người dùng cung cấp; người dùng có thể kiểm tra phép tính.
- Nội dung kết nối câu hỏi tự quán với Tứ Diệu Đế, Bát Chánh Đạo, Tứ Niệm Xứ, Ngũ Uẩn và Duyên khởi theo cách diễn giải được biên tập, không gán công thức số học vào lời Phật.
- Kết quả có ba lớp: dữ liệu/tính toán; khung suy ngẫm; câu hỏi và hành động tự chọn.
- Không gán nhãn nghiệp, căn cơ, giác ngộ, bệnh tật hay số phận cho người dùng.
- Chuyên gia/giảng viên có công cụ tạo nhóm học, giao bài tự quán, theo dõi tiến trình chỉ khi học viên đồng ý; không xem dữ liệu riêng tư mặc định.
- Bán báo cáo cá nhân, bộ bài học, khóa đào tạo phương pháp; chỉ khi nội dung đã review và Founder duyệt.

### 4.5 KINH DỊCH — App lập quẻ, học quẻ và nghiên cứu
- Công cụ lập quẻ có nhiều phương pháp, ghi rõ cách gieo và số liệu đầu vào; kết quả phải tái lập.
- Hiển thị quẻ chủ, hào động, quẻ biến, quái tượng, cấu trúc sáu hào và vị trí.
- Tách nguyên văn, chú giải truyền thống, các trường phái, diễn giải của Minh Triết và câu hỏi phản tư.
- Mỗi quẻ có trang học sâu; mỗi hào có văn bản, chú giải, ví dụ, dị bản và trạng thái nguồn.
- Chế độ học: bài tập nhận diện quái/hào, đọc tình huống, đối chiếu lời giải; chế độ thầy: lưu ca, ghi chú và xuất hồ sơ.
- Không đưa ra khẳng định chắc chắn về tương lai hoặc hướng dẫn quyết định y tế/pháp lý/tài chính chỉ dựa vào quẻ.

### 4.6 QUẺ QUAN ÂM — App thư viện và tra cứu độc lập
- Tra cứu theo số quẻ, từ khóa, chủ đề; nhận diện dị bản nhưng không tự ghép các bản.
- Mỗi bản ghi có nguồn chứng, nguyên văn Hán/Nôm nếu được phép, âm Hán-Việt, dịch nghĩa, điển tích, dị bản và mức chắc chắn.
- Phân biệt bản chứng cổ, bản lưu hành hiện đại và phần diễn giải mới.
- Người hành nghề quản lý ca tư vấn và ghi chú riêng; người học làm bài tập so sánh dị bản.
- Không tự sáng tác lời quẻ rồi gán cho truyền thống; không kết hợp lẫn với Kinh Dịch.

### 4.7 ĐỊA LÝ / ÂM TRẠCH / DƯƠNG TRẠCH — App hồ sơ địa thế
- Bản đồ và mặt bằng; địa hình, thủy hệ, hướng, đường tiếp cận, hiện trạng sử dụng đất và ảnh khảo sát.
- Bộ thuật ngữ Loan Đầu/Lý Khí; trường phái và phương pháp phải tách.
- Hồ sơ khu đất, phiên khảo sát, bản vẽ chú giải, báo cáo và so sánh phương án.
- Kết hợp checklist pháp lý/quy hoạch/địa chất do nguồn chuyên môn độc lập cung cấp; không tự suy diễn từ phong thủy.
- Đào tạo đọc bản đồ, địa hình, hồ sơ và thực địa; không đưa ra kết luận pháp lý hoặc địa chất khi không có chuyên gia.

### 4.8 HÁN NÔM / HÁN VĂN — App đọc, tra cứu và hiệu đính văn bản
- Hai từ điển Hán và Hán Nôm độc lập; không gộp dữ liệu.
- Tra chữ, âm Hán-Việt, Pinyin khi áp dụng, nghĩa, bộ thủ, dị thể, ví dụ và ngữ cảnh.
- Văn bản theo lớp: ảnh bản chứng → nguyên văn → phiên âm Hán-Việt → Pinyin nếu phù hợp → dịch sát → dịch nghĩa → chú giải → dị bản → hiệu đính.
- Không tự sửa nguyên bản; chữ không rõ phải đánh dấu, không đoán âm.
- Chuyên gia có công cụ đối chiếu dòng/trang, đánh dấu dị văn, nhật ký sửa và xuất bản thảo.
- Học viên có bài tập đọc chữ, tra cứu, dịch và rubric hiệu đính.
- Quyền tác phẩm/scan/font/ảnh phải được kiểm tra trước khi phân phối thương mại.

### 4.9 KHOA NGHI & SỚ HÁN-NÔM — App nghiên cứu và xưởng biên tập
- Khoa nghi và Sớ sách là hai kho riêng, phân theo truyền thống, nghi lễ, vùng miền, ấn bản và mục đích sử dụng.
- Mỗi bản có metadata, bản chứng, tình trạng quyền, phiên chép, dị văn, âm Hán-Việt, chú giải và người hiệu đính.
- Xưởng tạo sớ: biểu mẫu theo từng nghi thức, trường thông tin, kiểm tra dữ liệu, dựng bản Hán-Nôm, xem trước A4/A3, lưu phiên bản và xuất bản in.
- Không có Sớ Quốc ngữ. Không chuyển sang văn bản Quốc ngữ để thay thế bản Sớ Hán-Nôm.
- Không tự tạo nội dung nghi lễ cổ; phần Minh Triết tự biên soạn phải ghi đúng là tác phẩm mới, không giả làm cổ bản.
- Chỉ đưa mẫu có quyền rõ và đã được người có chuyên môn duyệt vào thư viện dùng thương mại.

### 4.10 THẦN SỐ HỌC — App độc lập, không trộn Phật Số Học
- Công cụ Pythagoras theo quy tắc đã công bố; xử lý tên tiếng Việt có dấu, chữ ghép và biến thể tên.
- Các chỉ số, biểu đồ, chu kỳ, đỉnh cao và thử thách được giải thích bằng phép tính minh bạch.
- Cho lưu nhiều hồ sơ, xuất báo cáo và so sánh phiên bản phương pháp.
- Tách hoàn toàn với Phật Số Học: không dùng chung nhãn, công thức hay nội dung để gây nhầm lẫn.
- Đào tạo cách tính, cách giải thích và giới hạn; không gọi là chẩn đoán tâm lý.

### 4.11 TÂM LÝ / KHOA HỌC NHÂN CÁCH / HÀNH VI / NHẬN THỨC
- Các bài học giáo dục, nhật ký tự phản tư, công cụ ra quyết định và thang đo chỉ khi có bằng chứng/giấy phép phù hợp.
- Phân biệt tự trợ giúp, giáo dục tâm lý và dịch vụ chuyên môn; không giả làm chẩn đoán hoặc trị liệu.
- Người hành nghề chỉ được cấp công cụ phù hợp trình độ/phạm vi; không có dữ liệu nhạy cảm nếu không có đồng ý rõ.
- Đào tạo qua ca giả lập, kỹ năng phỏng vấn, đạo đức, giới hạn và chuyển tuyến.

### 4.12 SINH TRẮC HỌC DẤU VÂN TAY
- Chỉ làm giáo dục về sinh trắc, lịch sử, đặc điểm kỹ thuật, bảo mật và ứng dụng nhận dạng có căn cứ.
- Không suy luận IQ, tính cách, nghề nghiệp, năng lực học tập, cảm xúc hoặc số phận từ dấu vân tay.
- Không thu thập ảnh vân tay thật trong MVP. Không tạo báo cáo định hướng trẻ em từ dấu vân tay.

### 4.13 LỊCH PHÁP / LỊCH VẠN NIÊN / CHỌN NGÀY
- Lịch âm dương, tiết khí, Can Chi, ngày giờ theo quy ước và nguồn lịch pháp có phiên bản.
- Chọn ngày có giải thích quy tắc, địa điểm/múi giờ và mục đích; không gọi ngày tốt là bảo đảm kết quả.
- Công cụ tra cứu miễn phí; sản phẩm sách/lịch theo năm có phiên bản và ngày cập nhật riêng.

### 4.14 NHỮNG LĨNH VỰC CÒN LẠI TRONG 27 LĨNH VỰC
Khoa nghi và nghi lễ; thư viện văn khấn; Phật học; Đạo học/Đạo giáo; Nho học; Thiền; văn hóa–lịch sử–thời cuộc; triết học Đông–Tây; nhân học–xã hội học; phương pháp nghiên cứu–thống kê; Bói Kiều; Bói bài Tây; thiên văn học. Mỗi lĩnh vực phải có một product brief riêng với mục tiêu, đối tượng, workflow, công cụ, nội dung, giới hạn, mô hình dịch vụ và QA. Không tự động đưa tất cả thành app trả phí; có thể là app độc lập, thư viện học tập hoặc module công cụ tùy nhu cầu và tính khả thi.

## 5. 9 không gian sản phẩm — cách phân phối, không phải 9 bản sao nội dung

1. Minh Triết: cổng khám phá, thư viện, bản đồ các app chuyên môn.
2. Mệnh học: Tử Vi, Bát Tự và các công cụ lịch pháp liên quan.
3. Số học: Phật Số Học, Duyên Khởi Số Học, Thần số học — tách phương pháp.
4. Sinh trắc học: giáo dục sinh trắc và quyền riêng tư.
5. Khoa cúng: thư viện khoa nghi và quy trình nghiên cứu.
6. Sớ Hán Nôm: thư viện bản chứng, phiên chép, hiệu đính.
7. Phần mềm viết sớ: xưởng lập hồ sơ và xuất bản Hán-Nôm.
8. Tư vấn & dịch vụ: tiếp nhận yêu cầu, báo giá, đặt lịch, quản lý bàn giao.
9. Thành viên/thư viện: hồ sơ, khóa học, quyền truy cập và thư viện cá nhân.

Mỗi nội dung canonical có một ID chủ quản; các không gian khác liên kết tới nó, không sao chép thành chín bài.

## 6. Bảng benchmark đối thủ ban đầu — cần tiếp tục kiểm thử trực tiếp

| Nhóm | Sản phẩm công khai đã thấy | Năng lực công bố | Hướng Minh Triết phải vượt |
|---|---|---|---|
| Phong thủy khảo sát | KiDoSo / La Bàn Phong Thủy & Lỗ Ban | La bàn, 24 sơn, Lỗ Ban, đo đạc offline, hồ sơ khách, PDF | Mặt bằng đa tầng, nhiều trường phái, workflow chuyên gia, báo cáo có căn cứ và so sánh phương án |
| Phong thủy nhà | Thiên Mệnh Đồ; Âm Lịch và Phong Thủy An Cư | Dựng mặt bằng từ ảnh/PDF/mẫu, đặt phòng và phân tích Bát Trạch | Kết hợp nhu cầu gia chủ, khảo sát chuyên gia, an toàn xây dựng, minh bạch phương pháp |
| Phong thủy chuyên gia | Phong Thủy Ứng Dụng; PhongThuy.app | Công cụ nhà ở/văn phòng/âm trạch, địa từ trường, linh bàn, hồ sơ | Phân biệt đo vật lý với diễn giải truyền thống; không dùng chỉ số không kiểm chứng như sự thật đo lường |
| Tử Vi | Thái Âm; Tử Vi Thiên Lương; Tử Vi Việt; AITuvi | Lá số, 12 cung, vận hạn, AI, hồ sơ/PDF, lưu nhiều lá số | Engine tái lập, đối chiếu trường phái, workspace thầy, đào tạo có rubric, provenance nội bộ |
| Bát Tự | Bát Tự.com.vn; các app Tử Vi/Bát Tự đa hệ | Lập Tứ Trụ, tiết khí, Nhật Chủ, Thập Thần, Dụng Thần, Đại Vận | Minh bạch lịch pháp và biên thời gian; cho người dùng xem từng bước tính và so sánh trường phái |
| Thần số học | Numastrolab; Thần Số Học VN; các app Pythagoras | Chỉ số, biểu đồ, chu kỳ, hồ sơ gia đình, PDF, gói lượt | Tính đúng và giải thích được; cá nhân hóa không phóng đại; phân biệt với Phật Số Học |
| Hán Nôm | Nôm Na Việt; Hán Thông; VNPF/Digitizing Vietnam | Từ điển, OCR, tra cứu, âm đọc, corpus | Hiệu đính theo bản chứng, dị bản, lớp dịch, workflow nghi lễ; không tuyên bố vượt OCR nếu chưa benchmark |
| Phật Số Học | Chưa xác minh một đối thủ cùng phương pháp | Nhiều app numerology/Phật học tồn tại nhưng không đồng nghĩa cùng phương pháp | Xây phương pháp minh bạch, không giả danh kinh điển, trải nghiệm tự quán có chiều sâu |

Benchmark chỉ dựa trên tính năng công khai tìm thấy; không khẳng định đã kiểm thử toàn bộ app hoặc xác minh độ chính xác của đối thủ.

## 7. Lợi thế cạnh tranh có thể xây thật

1. **Multi-school transparency:** chọn trường phái, xem quy tắc, so sánh kết quả, không trộn ngầm.
2. **Explainable computation:** cho xem từng bước tính và dữ liệu đầu vào.
3. **Homeowner-to-practitioner workflow:** cùng một hồ sơ có bản gia chủ dễ hiểu và bản chuyên gia chi tiết.
4. **Professional case workspace:** quản lý khách, tài sản, phiên làm việc, ảnh, ghi chú, PDF và lịch sử.
5. **Training built into the app:** học ngay trên ca mô phỏng, thực hành và được chấm theo rubric.
6. **Evidence and limitations:** phân biệt dữ kiện đo được, quy tắc truyền thống, giả thuyết và nội dung biên soạn.
7. **Privacy-first:** dữ liệu cục bộ trước; chỉ đồng bộ khi người dùng chủ động và có cơ chế xóa/xuất.
8. **Vietnamese-first UX:** thuật ngữ chuẩn, hướng dẫn dễ hiểu, dùng được trên điện thoại cấu hình thấp, không ép tải app nặng.

Không tuyên bố “tốt nhất thị trường” cho tới khi có benchmark tác vụ đối chiếu được.

## 8. Roadmap thực thi và cổng nghiệm thu

### P0 — Định hình cửa vào
- Kiểm tra toàn bộ trang “Tổng quan dẫn nhập” hiện có.
- Thay vai trò trang dẫn nhập từ bài viết đơn thuần thành landing page của app: ai dùng, làm được gì, trải nghiệm miễn phí, ví dụ đầu ra, chế độ Gia chủ/Thầy/Học viên.
- Không thay đổi layout gốc đã duyệt; chỉ bổ sung nội dung và điều hướng trong cấu trúc được phép.

### P1 — Vertical slice Phong Thủy
- Hoàn thành một ca demo nhà ở bằng dữ liệu giả: hồ sơ → mặt bằng → hướng → chọn trường phái → phân tích → phương án → PDF mẫu.
- Bản gia chủ và bản chuyên gia phải khác độ sâu, không khác sự thật dữ liệu.
- Test với nhà ống, căn hộ, nhà nhiều tầng, mặt bằng méo, không rõ hướng, thiếu giờ/năm xây.
- Không tuyên bố đo la bàn bằng trình duyệt nếu thiết bị không hỗ trợ cảm biến.

### P2 — Vertical slice Tử Vi và Bát Tự
- Kiểm chứng engine trước khi làm AI luận giải.
- Có test chuẩn, test biên, so sánh trường phái, giải thích dữ liệu.
- Xây chế độ người xem và người hành nghề.

### P3 — Phật Số Học
- Khóa phương pháp, test vector, nội dung tự quán, phân định Phật học và quy tắc dự án.
- Tạo một báo cáo mẫu có thể kiểm tra từng bước.

### P4 — Các app và thư viện khác
- Kinh Dịch, Quan Âm, Địa Lý, Hán Nôm, Khoa nghi/Sớ, Thần số học, Tâm lý, Sinh trắc, Lịch pháp và các lĩnh vực còn lại.
- Mỗi app chỉ đi vào implementation khi product brief và dữ liệu nền đã được kiểm kê.

### Cổng QA bắt buộc
- Product QA: người dùng thật hoàn thành được tác vụ chính.
- Domain QA: quy tắc, phép tính và nội dung được đối chiếu.
- Data QA: dữ liệu đúng, có version, không rò nguồn nội bộ.
- Mobile QA: màn hình nhỏ, bàn phím, thao tác chạm, tốc độ.
- Privacy QA: consent, export/delete, tối thiểu hóa dữ liệu.
- Commercial QA: mô tả quyền lợi đúng, không có giá/checkout giả.
- Founder gate: chỉ Founder quyết định duyệt công khai, merge và deploy.

## 9. Những gì chưa được tự ý làm

- Không đổi giao diện gốc, màu sắc, menu hoặc cấu trúc đã duyệt.
- Không merge PR, không deploy production.
- Không bật thanh toán, không công bố giá mới, không tự thu tiền.
- Không ghi đè Google Sheet, Apps Script, trigger, webhook hoặc dữ liệu gốc.
- Không sử dụng nội dung/ảnh/sách chưa rõ quyền.
- Không đưa nguồn nội bộ, URL nghiên cứu, prompt, log hoặc ghi chú điều hành lên website công khai.
- Không tuyên bố Gemini/DeepSeek/agent đã nhận việc khi chưa có bằng chứng.

## 10. Trạng thái của tài liệu

Đây là bản kiến trúc sản phẩm và benchmark khởi đầu, không phải bằng chứng các app đã được lập trình hoặc các đối thủ đã được kiểm thử toàn diện. Các product brief phải được chuyển thành issue có owner/reviewer thật, artifact, test và tiêu chí nghiệm thu. Chưa có agent bên ngoài được xác nhận nhận việc trong tài liệu này.
