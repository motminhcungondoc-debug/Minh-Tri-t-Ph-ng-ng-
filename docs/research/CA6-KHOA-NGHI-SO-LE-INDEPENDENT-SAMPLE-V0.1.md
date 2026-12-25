# CA 6 — Sớ lễ và Khoa nghi: mẫu biên soạn độc lập, phân lớp văn bản và QA

- **Mã nội dung:** CA6-RITUAL-001
- **Phiên bản:** 0.1.0 · **Ngày biên soạn:** 16/12/2026
- **Tác giả biên soạn:** Viễn Phương · **Hiệu:** Hàn Viễn
- **Phân loại:** PROJECT-AUTHORED SAMPLE · EDITORIAL DRAFT
- **Phạm vi phát hành:** Nội bộ; chưa được đưa vào `dist-public`
- **Quyền:** Văn bản mẫu mới do dự án biên soạn; không sao chép bản cổ, bản dịch hoặc nghi thức của tổ chức/tác giả khác.
- **Reviewer Hán văn/Hán-Việt và nghi lễ:** CHƯA PHÂN CÔNG
- **Trạng thái:** PARTIAL — có mẫu độc lập và quy trình biên tập; chưa nghiệm thu học thuật/nghi lễ.

## 1. Tuyên bố phạm vi

Đây là **mẫu văn tưởng niệm gia đình do Minh Triết tự biên soạn để thử quy trình biên tập đa lớp**. Mẫu không phải nghi thức Phật giáo chính thống, không phải khoa đàn truyền thừa, không đại diện cho chùa, giáo hội, pháp sư hay dòng truyền cụ thể. Không được đặt tên như một khoa nghi cổ hoặc quảng cáo là bản chuẩn.

Mục đích là tạo một ví dụ hoàn chỉnh để kiểm tra cách quản lý metadata, văn bản gốc dự án, âm đọc, Hán-Việt, dịch nghĩa, chú giải, dị bản, quyền và QA. Khi dùng thực tế, người chủ trì phải điều chỉnh theo niềm tin, tập quán và sự đồng thuận của gia đình; không bắt buộc người tham dự đọc Hán văn hoặc thực hiện hành vi tín ngưỡng trái ý muốn.

## 2. Metadata nội bộ

| Trường | Giá trị |
|---|---|
| record_id | CA6-RITUAL-001 |
| title_vi | Lời tưởng niệm gia đình — mẫu biên soạn độc lập |
| title_hant | 家庭追念文 (nhan đề do dự án đặt, chưa phải nhan đề truyền bản) |
| genre | Văn tưởng niệm hiện đại; không phân loại là khoa nghi cổ |
| purpose | Tạo không gian tưởng nhớ, tri ân và nhắc người đang sống nâng đỡ nhau |
| audience | Gia đình tự nguyện sử dụng trong buổi tưởng niệm riêng |
| authorship | Biên soạn mới bởi Minh Triết Phương Đông |
| date/version | 16/12/2026 · 0.1.0 |
| textual_basis | Không có bản cổ làm bản nền; không phiên chép từ tác phẩm bên thứ ba |
| transmission | Không áp dụng; không tuyên bố có truyền bản |
| rights | Project-authored; quyền sử dụng nội bộ thuộc dự án; quyền công bố/chuyển giao cần quyết định riêng |
| public_allowed | false |
| ritual_authority | none_claimed |
| reviewer | Chưa phân công |
| change_history | v0.1.0 — bản biên soạn đầu tiên; chưa có dị bản |

## 3. Văn bản mẫu và các lớp đọc

### 3.1 Nguyên văn dự án (Hán tự do dự án sáng tác)

> 敬念先人，追思恩德。  
> 今日家人，謹以清茶鮮果，表達思念。  
> 願生者互相扶持，珍惜當下。  
> 禮成，伏願安和。

**Ghi chú:** Đây là văn Hán hiện đại ngắn do dự án tự đặt câu để thử pipeline; không phải trích dẫn kinh điển, không phải văn bản cổ, không gán tác giả lịch sử. Bản chữ hiện tại cần người hiệu đính Hán văn trước khi dùng ngoài nội bộ.

### 3.2 Phiên âm Pinyin (bản nháp)

1. Jìng niàn xiān rén, zhuī sī ēn dé.
2. Jīn rì jiā rén, jǐn yǐ qīng chá xiān guǒ, biǎo dá sī niàn.
3. Yuàn shēng zhě hù xiāng fú chí, zhēn xī dāng xià.
4. Lǐ chéng, fú yuàn ān hé.

**Trạng thái Pinyin:** DRAFT — cần người đọc Hán ngữ đối chiếu thanh điệu, ngắt câu và lựa chọn từ; không dùng làm bản học phát âm đã xác minh.

### 3.3 Âm Hán-Việt (bản đọc dự kiến)

1. Kính niệm tiên nhân, truy tư ân đức.
2. Kim nhật gia nhân, cẩn dĩ thanh trà tiên quả, biểu đạt tư niệm.
3. Nguyện sinh giả hỗ tương phù trì, trân tích đương hạ.
4. Lễ thành, phục nguyện an hòa.

**Trạng thái Hán-Việt:** DRAFT — cần người hiệu đính âm đọc theo quy ước Hán-Việt và kiểm tra tính nhất quán giữa chữ, âm và nghĩa. Không tự nhận đây là cách tụng đọc truyền thống.

### 3.4 Dịch nghĩa sát

1. Kính nhớ người đi trước, truy niệm ân đức.
2. Hôm nay, người trong gia đình kính dùng trà trong và hoa quả tươi để bày tỏ nỗi nhớ.
3. Mong những người đang sống nâng đỡ lẫn nhau và trân quý hiện tại.
4. Nghi thức kết thúc, kính mong sự bình an và hòa thuận.

### 3.5 Dịch diễn nghĩa

Trong phút tưởng niệm, gia đình cùng nhớ về người đã khuất và những điều tốt đẹp họ để lại. Chén trà và hoa quả là biểu hiện của lòng tưởng nhớ theo lựa chọn của gia đình. Người đang sống nguyện đối đãi tử tế, nâng đỡ nhau và trân trọng thời gian hiện tại. Buổi tưởng niệm khép lại bằng lời chúc bình an, hòa thuận.

## 4. Chú giải thuật ngữ và lựa chọn biên tập

- **先人 (tiên nhân):** trong mẫu này chỉ người thuộc thế hệ trước đã qua đời; khi dùng thực tế nên thay bằng cách xưng hô gia đình quen thuộc.
- **恩德 (ân đức):** cách nói khái quát về điều tốt đẹp, sự chăm sóc hoặc đóng góp mà người tưởng niệm ghi nhớ; không áp đặt mọi gia đình phải có cùng trải nghiệm.
- **清茶鮮果 (thanh trà tiên quả):** hình ảnh lễ vật tượng trưng trong văn mẫu. Không phải yêu cầu bắt buộc, không hàm ý lễ vật có tác dụng siêu nhiên.
- **生者 (sinh giả):** người đang sống; trọng tâm câu văn chuyển từ tưởng nhớ sang trách nhiệm chăm sóc lẫn nhau.
- **安和 (an hòa):** lời chúc bình an và hòa thuận; không phải cam kết kết quả tâm linh.

## 5. Kịch bản sử dụng thử (không phải nghi thức chính thống)

1. Người chủ trì giới thiệu đây là buổi tưởng niệm riêng của gia đình, không phải nghi lễ chính thức của một tổ chức tôn giáo.
2. Hỏi trước xem người tham dự có muốn hiện diện, đọc văn hoặc đặt lễ vật hay không; cho phép họ im lặng hoặc rời đi.
3. Nếu gia đình đồng thuận, đọc phần tiếng Việt; bản Hán tự/Pinyin/Hán-Việt chỉ là lớp tham khảo.
4. Dành thời gian để mỗi người tự nguyện chia sẻ một kỷ niệm hoặc lời tri ân.
5. Kết thúc bằng lời nhắc người đang sống quan tâm và hỗ trợ nhau. Không tuyên bố đã giải nghiệp, cầu siêu thành tựu, thay đổi số phận hoặc bảo đảm kết quả siêu nhiên.

## 6. Dị bản và quyền

- **Dị bản cổ:** không có; mẫu này không dựa trên bản chứng lịch sử.
- **Dị bản dự án:** chưa có. Mọi sửa đổi sau này phải tăng version, giữ bản trước và ghi lý do.
- **Quyền văn bản:** phần tiếng Việt và bản Hán tự mẫu do dự án biên soạn; cần xác nhận quyền của người biên tập/hiệu đính nếu có đóng góp từ bên ngoài.
- **Quyền font/chữ:** font, kiểu chữ, ảnh minh họa và mẫu trình bày là các đối tượng quyền riêng; không mặc định được phép chỉ vì văn bản do dự án viết.
- **Không sao chép:** không đưa scan, bản chép, bản dịch hoặc lời văn từ nguồn chưa rõ quyền vào sản phẩm; không tái tạo đoạn bị khuyết bằng suy đoán.

## 7. Pipeline biên tập cho các sản phẩm Khoa nghi/Sớ Hán Nôm

Với từng tác phẩm hoặc truyền bản thực, phải tách và bảo tồn bất biến các lớp:
1. **Metadata bản chứng:** nhan đề, dị danh, tác giả/biên soạn, niên đại, vật mang tin, nơi lưu trữ, tình trạng vật lý, quyền xem/số hóa/phiên chép/dịch/phân phối/thương mại.
2. **Ảnh/scan:** chỉ lưu khi có quyền lưu trữ; giữ nguyên file và checksum; không chỉnh sửa bản gốc.
3. **Phiên chép ngoại giao:** giữ nguyên chữ, xuống dòng, dấu, chỗ thiếu/mờ; ký hiệu rõ phần không đọc được.
4. **Bản chuẩn hóa:** tách riêng, có bảng đối chiếu từng thay đổi; không ghi đè phiên chép ngoại giao.
5. **Âm Hán-Việt:** từng chữ/cụm có quy tắc đọc; đánh dấu dị âm và trường hợp chưa chắc.
6. **Pinyin:** chỉ thêm khi thực sự hữu ích; ghi hệ phiên âm và quy tắc thanh điệu.
7. **Dịch sát và dịch nghĩa:** hai lớp riêng; không bỏ câu khó hoặc âm thầm diễn giải thành lời khấn mới.
8. **Chú giải:** phân biệt giải nghĩa từ, bối cảnh lịch sử, giải thích nghi lễ và bình luận của dự án.
9. **Dị bản:** song song theo từng vị trí; không gộp các bản khác truyền thống thành một bản tổng hợp giả định.
10. **Quyền và quyết định phát hành:** đánh giá riêng tác phẩm, bản dịch, bản hiệu đính, ảnh/scan, font, cơ sở dữ liệu và quyền thương mại.

## 8. Cổng QA bắt buộc

| Hạng mục | Tiêu chí | Trạng thái |
|---|---|---|
| Tư cách văn bản | Ghi rõ PROJECT-AUTHORED, không giả cổ | PASS nội bộ |
| Nhan đề | Không đặt nhan đề như bản truyền thừa | PASS nội bộ |
| Chữ Hán | Đối chiếu từng chữ và ngữ pháp | NOT VERIFIED |
| Pinyin | Thanh điệu, ngắt câu, âm đọc | NOT VERIFIED |
| Hán-Việt | Âm đọc và tính nhất quán | NOT VERIFIED |
| Dịch nghĩa | Đủ câu, không thêm quyền năng siêu nhiên | DRAFT |
| Chú giải | Không biến diễn giải thành dữ kiện lịch sử | DRAFT |
| Dị bản | Không có thì ghi rõ không có | PASS nội bộ |
| Quyền | Không sao chép; xác nhận quyền font/đóng góp | PARTIAL |
| Nghi lễ | Không tự nhận chính thống; reviewer chuyên môn | NOT VERIFIED |
| Privacy | Không có dữ liệu cá nhân người thật | PASS nội bộ |
| Public cleanroom | Không đưa source register, rights ledger, scan, raw data, QA metadata hoặc URL nguồn lên public | NOT RELEASED |

## 9. Các mẫu biểu cần dùng cho corpus thật

### 9.1 Phiếu tiếp nhận bản chứng (nội bộ)

- record_id:
- title / variant_title:
- author / compiler / translator:
- date / edition / transmission:
- holding institution / shelfmark:
- material / condition / missing leaves:
- source URL / access date:
- scan rights / transcription rights / translation rights / display rights / commercial rights:
- reviewer / verification date:
- unresolved readings / variant relations:
- public_allowed: false until exact review.

### 9.2 Phiếu sai khác văn bản

| Vị trí | Bản A | Bản B | Loại sai khác | Lý do chọn/giữ song song | Người duyệt |
|---|---|---|---|---|---|
| Chưa có dữ liệu | — | — | — | Không tạo dị bản giả | Chưa phân công |

## 10. Quy tắc phân loại nội dung để tránh nhầm lẫn

- **Khoa nghi:** văn bản/quy trình nghi lễ có cấu trúc hành lễ; cần xác định truyền thống, cộng đồng sử dụng và bản chứng.
- **Sớ sách:** văn thư trình bày theo mục đích và thể loại riêng; không mặc định mọi sớ là một phần của một khoa đàn.
- **Tạp Tiếu công văn yếu tập:** không đồng nhất với Tạp Tiếu chư khoa nếu chưa có đối chiếu văn bản.
- **Mẫu dự án:** nội dung sáng tác mới, phải ghi PROJECT-AUTHORED; không đưa vào danh mục bản cổ hoặc bản truyền thừa.

## 11. Kết luận và điều kiện phát hành

Mẫu này chứng minh được một luồng biên tập nhiều lớp ở mức bản thảo: có metadata, văn bản dự án, Pinyin, Hán-Việt, dịch nghĩa, chú giải, quyền, dị bản và checklist QA. Nó **chưa** chứng minh độ chuẩn xác ngôn ngữ hoặc tính hợp thức nghi lễ. Không được dùng trong dịch vụ nghi lễ có thu phí hoặc công bố như nghi thức chính thống trước khi có hiệu đính độc lập và quyết định phát hành.

Điều kiện đề xuất trước khi tạo public HTML sạch:
- hiệu đính Hán văn, Pinyin và Hán-Việt bởi người có năng lực;
- rà soát ngữ cảnh văn hóa/nghi lễ;
- xác nhận quyền của mọi đóng góp và tài sản trình bày;
- viết lại thành HTML công khai chỉ chứa nội dung được phép, bỏ toàn bộ metadata nội bộ/rights ledger/source URL/QA notes;
- thêm đúng một đường dẫn vào public allowlist sau khi exact-match review;
- GitHub Build public và mobile/navigation tests phải xanh trên cùng head SHA;
- Render deploy phải LIVE và URL phải được kiểm tra thực tế mới được gọi là phát hành.

**Kết luận trạng thái:** EDITORIAL DRAFT / NOT VERIFIED / NOT RELEASED.
