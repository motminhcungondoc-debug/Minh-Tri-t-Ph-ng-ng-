# Kế hoạch hoàn thiện chuyên sâu 27 lĩnh vực — Minh Triết Phương Đông

- Phiên bản: 0.1.0
- Ngày: 11/12/2026
- Nhánh: `work/27-domain-content-v1`
- Trạng thái: khung triển khai và kiểm soát biên tập; KHÔNG phải tuyên bố 27 lĩnh vực đã hoàn tất.
- Phạm vi: xây nội dung học thuật, tư liệu, công cụ và trải nghiệm trong ứng dụng. Không thay đổi giao diện đã chốt, không bật thanh toán, không mở repository.

## 1. Chuẩn hoàn thành bắt buộc cho từng lĩnh vực

Mỗi lĩnh vực có một hồ sơ nội dung riêng, không chỉ là một đoạn giới thiệu. Hồ sơ phải có:

1. **Định vị và câu hỏi nghiên cứu:** lĩnh vực nghiên cứu điều gì, phục vụ ai, không làm thay việc gì.
2. **Bản đồ khái niệm:** thuật ngữ gốc, định nghĩa, khái niệm liên quan và những từ dễ nhầm.
3. **Lịch sử hình thành:** niên đại, bối cảnh, tác giả/nhân vật, nguồn sơ cấp và điểm còn tranh luận.
4. **Trường phái/truyền thống:** mỗi hệ được trình bày riêng; nêu điểm chung, điểm khác, vùng miền và thời kỳ.
5. **Cấu trúc kiến thức:** chương trình từ nhập môn đến nâng cao, có thứ tự tiên quyết.
6. **Phương pháp:** quy trình đọc, nghiên cứu, thực hành hoặc tính toán có thể tái lập.
7. **Ví dụ được giải thích:** ví dụ giả định hoặc dữ liệu công khai; không dùng dữ liệu cá nhân thật làm minh họa.
8. **Từ điển thuật ngữ:** chữ gốc khi có, âm đọc, định nghĩa, nguồn và dị nghĩa.
9. **Thư mục nguồn:** nguồn sơ cấp, nghiên cứu học thuật, thư viện/cơ sở dữ liệu; ghi vị trí dẫn chứng, ngày truy cập và quyền sử dụng.
10. **Tranh luận và giới hạn:** bất đồng học thuật, điều chưa biết, bằng chứng không đủ và điều không được suy diễn.
11. **Ứng dụng trong phần mềm:** màn hình, dữ liệu đầu vào, đầu ra, công cụ, kiểm thử và yêu cầu bảo mật.
12. **Bài học và đánh giá:** mục tiêu học, bài đọc, câu hỏi, bài tập và tiêu chí đạt.
13. **Biên tập và nghiệm thu:** người biên soạn, người thẩm định, phiên bản, ngày rà soát và trạng thái.

Không được ghi “hoàn thành” khi mới có danh mục, trang giới thiệu, dữ liệu mẫu hoặc mã giao diện.

## 2. Phân tầng tri thức và trạng thái

Mỗi nội dung phải mang nhãn phù hợp: nghiên cứu thực nghiệm; chuẩn chuyên môn; văn bản sơ cấp; nghiên cứu thứ cấp; lịch sử-văn hóa; phương pháp tính xác định; trường phái truyền thống; phương pháp do dự án định nghĩa; hoặc câu hỏi chiêm nghiệm.

Trạng thái nguồn: VERIFIED_CATALOGUE, VERIFIED_SCAN, VERIFIED_TEXT, SECONDARY_REFERENCE, UNVERIFIED_LEAD, RIGHTS_REVIEW.

Trạng thái mô-đun: DISCOVERY, SOURCE_REVIEW, SPECIFIED, IMPLEMENTED_UNVERIFIED, TESTED, INDEPENDENTLY_REVIEWED, ACCEPTED_FOR_LIMITED_USE, RELEASED, DEPRECATED, BLOCKED.

Tách riêng độ tái lập của phép tính, chất lượng nguồn, bằng chứng thực nghiệm, phạm vi diễn giải và độ đầy đủ bối cảnh. Không dùng một điểm tin cậy chung.

## 3. Danh mục 27 lĩnh vực và phạm vi biên soạn

| ID | Lĩnh vực | Nội dung chuyên sâu phải xây |
|---|---|---|
| HM-MT-001 | Khoa nghi và nghi lễ | Lịch sử nghi lễ; phân biệt Phật giáo, Đạo giáo, tín ngưỡng dân gian, Tứ phủ, Trần triều và gia lễ; cấu trúc khoa; bản chứng, dị bản, vai trò hành lễ, trình tự, văn bản, thuật ngữ, đạo đức và an toàn. Không ghép nghi thức khác truyền thống. |
| HM-MT-002 | Thư viện văn khấn | Văn khấn theo gia tiên, lễ tiết, cưới, tang, động thổ, nhập trạch, chùa/đền/phủ; phân biệt văn bản cổ, bản địa phương, bản biên soạn mới; cấu trúc xưng lễ, trường dữ liệu, hướng dẫn điền và nguồn. |
| HM-MT-003 | Hán Nôm và văn bản cổ | Lịch sử chữ Hán/Nôm ở Việt Nam; văn tự học, tự dạng, dị thể, âm Hán-Việt, chữ Nôm, văn bản học, thư mục học, phiên chép ngoại giao, chuẩn hóa, dịch sát, dịch nghĩa, chú giải, OCR và đối chiếu dị bản. |
| HM-MT-004 | Sớ sách và phần mềm viết sớ | Phân loại sớ/điệp/trạng theo truyền thống và mục đích; lịch sử văn bản; cấu trúc, thể thức, xưng danh, niên lịch, địa danh; mẫu có nguồn; quy trình nhập liệu, xem trước, in, kiểm lỗi và nhật ký sửa. |
| HM-MT-005 | Phật học | Lịch sử Phật giáo Ấn Độ và châu Á; Tam tạng; Nikāya/Āgama, Đại thừa, Kim cương thừa; Duyên khởi, Tứ đế, Bát chánh đạo, vô ngã, nghiệp, Bát Nhã, Trung Quán, Duy Thức; lịch sử Phật giáo Việt Nam; phân biệt văn bản, truyền thống và học thuật hiện đại. |
| HM-MT-006 | Đạo học và Đạo giáo | Đạo gia và Đạo giáo tôn giáo; Lão Tử, Trang Tử, Đạo Đức Kinh, Nam Hoa Kinh; lịch sử văn bản, vũ trụ luận, tu dưỡng, nghi lễ, nội đan; phân biệt các truyền thống và không đưa hướng dẫn sức khỏe thiếu chứng cứ. |
| HM-MT-007 | Nho học | Khổng Tử, Mạnh Tử, Tuân Tử; Tứ thư, Ngũ kinh; lễ, nhân, nghĩa, trí, tín; Tống Nho, Hán học, Dương Minh học; khoa cử và Nho học Việt Nam; phê bình lịch sử và đạo đức học. |
| HM-MT-008 | Dịch học | Kinh Dịch và Thập Dực; quái, hào, tượng, từ; văn bản và lịch sử chú giải; Hà Đồ-Lạc Thư; Mai Hoa, Lục Hào và các phép khác; công khai quy tắc từng phái, không trộn thuật toán. |
| HM-MT-009 | Thiền | Thiền chỉ/quán; các truyền thống Nam truyền, Thiền tông, Trúc Lâm; lịch sử phương pháp; chánh niệm; hướng dẫn thực hành căn bản, giới hạn và chỉ dẫn tìm hỗ trợ chuyên môn khi thực hành gây khó chịu. |
| HM-MT-010 | Phong thủy | Lịch sử địa lý thuật số; Loan đầu/Lý khí; Bát trạch, Tam hợp, Huyền Không; dương trạch/âm trạch; la bàn, tọa-hướng, thời điểm; tách quan sát môi trường có thể đo với diễn giải truyền thống. |
| HM-MT-011 | Tử Vi Đẩu Số | Lịch sử văn bản; lịch pháp đầu vào; lập lá số; 12 cung, chính tinh/phụ tinh, Tứ Hóa, tam phương tứ chính, đại/tiểu hạn; trường phái, thuật toán an sao, test chuẩn và giới hạn dự báo. |
| HM-MT-012 | Bát Tự/Tứ Trụ | Can Chi, tiết khí, lịch pháp, bốn trụ, tàng can, thập thần, vượng suy, cách cục, dụng thần theo trường phái, đại vận/lưu niên; quy tắc lập trụ, múi giờ, giờ biên và test độc lập. |
| HM-MT-013 | Thần số học | Lịch sử các hệ hiện đại; Pythagoras và các biến thể; quy tắc chữ-số, số chủ đạo/chỉ số; kiểm tra nguồn gốc tuyên bố lịch sử; không trình bày diễn giải như tâm lý học thực nghiệm. |
| HM-MT-014 | Phật Số Học | Hồ sơ phương pháp do dự án định nghĩa; nền tảng Phật học về số và biểu tượng; tách phần kinh điển có dẫn chứng với sáng tạo mới; định nghĩa, công thức phiên bản hóa, ví dụ tính tay, phản biện và giới hạn. |
| HM-MT-015 | Duyên Khởi Số Học | Mô hình quan hệ điều kiện do dự án định nghĩa; phân biệt duyên khởi trong Phật học với mô hình toán/đồ thị hiện đại; biến số, quan hệ, quy tắc, test, ví dụ, phản biện và phạm vi ứng dụng. |
| HM-MT-016 | Sinh trắc học dấu vân tay | Cấu trúc da vân, phân loại hình thái, lịch sử pháp y/nhận dạng, độ chính xác nhận dạng và sai số; bảo mật sinh trắc; bác bỏ suy luận trí tuệ, nghề nghiệp hoặc tính cách từ vân tay nếu không có bằng chứng hợp lệ. |
| HM-MT-017 | Tâm lý và thực hành tự hiểu | Tự quan sát, cảm xúc, nhu cầu, giá trị, thói quen, quan hệ, điều tiết cảm xúc, kỹ năng phản tư; phân biệt giáo dục tâm lý với chẩn đoán/điều trị; quy trình chuyển tuyến an toàn. |
| HM-MT-018 | Văn hóa, lịch sử và thời cuộc | Niên đại, nguồn sử liệu, lịch sử Việt Nam và tôn giáo, lịch sử nghi lễ, văn hóa vùng miền; phương pháp sử học, phê bình nguồn, phân biệt sự kiện, diễn giải và ý kiến. |
| HM-MT-019 | Bói Kiều | Văn bản Truyện Kiều, ấn bản và dị bản; đánh số câu ổn định; phương pháp chọn/rút câu công khai; chú giải văn học; diễn giải chiêm nghiệm tách khỏi nội dung nguyên tác và không khẳng định tiên tri. |
| HM-MT-020 | Bói bài Tây | Lịch sử bộ bài, cấu trúc 52 lá, quy tắc xào/rút và các kiểu trải theo từng truyền thống; ghi rõ quy tắc ngẫu nhiên; giải nghĩa biểu tượng như thực hành văn hóa/chiêm nghiệm. |
| HM-MT-021 | Khoa học nhân cách | Lịch sử và mô hình nhân cách; Big Five/HEXACO và các mô hình; đo lường, độ tin cậy, độ giá trị, sai lệch văn hóa, thay đổi theo thời gian; không gán nhãn từ một vài câu hỏi. |
| HM-MT-022 | Khoa học hành vi và ra quyết định | Học tập, củng cố, động lực, thói quen, thiên kiến, lựa chọn, rủi ro, hành vi xã hội; nghiên cứu thực nghiệm và giới hạn khái quát; công cụ hỗ trợ quyết định không thao túng. |
| HM-MT-023 | Tâm lý học nhận thức | Chú ý, tri giác, trí nhớ, ngôn ngữ, tư duy, giải quyết vấn đề, nhận thức xã hội; mô hình và thí nghiệm nền tảng; giới hạn đo lường và ứng dụng giáo dục. |
| HM-MT-024 | Triết học Đông–Tây | Nhận thức luận, bản thể luận, đạo đức, chính trị, hiện sinh, triết học tâm trí; các truyền thống Đông Á, Ấn Độ và phương Tây; đối chiếu có bối cảnh, không ép tương đồng. |
| HM-MT-025 | Nhân học và xã hội học | Gia đình, thân tộc, cộng đồng, tôn giáo, vai trò xã hội, thiết chế, kinh tế-xã hội; dân tộc học, phỏng vấn, quan sát, khảo sát, định tính/định lượng và đạo đức nghiên cứu. |
| HM-MT-026 | Thiên văn học và lịch pháp | Cơ học thiên thể cơ bản, hoàng đạo, kinh độ Mặt Trời, sóc-vọng, pha Mặt Trăng, 24 tiết khí, lịch Gregory/âm dương, múi giờ, lịch sử lịch pháp và sai số tính toán. |
| HM-MT-027 | Phương pháp nghiên cứu và thống kê | Câu hỏi nghiên cứu, giả thuyết, thiết kế, lấy mẫu, đo lường, thống kê mô tả/suy luận, kiểm định, khoảng tin cậy, hiệu quả, sai lệch, tái lập, đạo đức và báo cáo. |

## 4. Thứ tự triển khai

### Đợt A — Nền tư liệu và văn bản
HM-MT-001 đến HM-MT-004. Hoàn thiện hồ sơ nghi lễ, thư viện văn khấn, Hán Nôm và sớ sách; mọi mục văn bản cần nguồn, truyền thống, phiên bản và quyền.

### Đợt B — Nền tảng tư tưởng
HM-MT-005 đến HM-MT-009. Xây các giáo trình Phật–Đạo–Nho–Dịch–Thiền, tách lịch sử, văn bản, thực hành và trường phái.

### Đợt C — Lịch pháp và thuật số
HM-MT-010 đến HM-MT-015, HM-MT-019 và HM-MT-020. Đặc biệt kiểm tra engine, công thức, dữ liệu đầu vào, quy tắc ngẫu nhiên và giới hạn diễn giải.

### Đợt D — Khoa học con người và phương pháp
HM-MT-016, HM-MT-017, HM-MT-021 đến HM-MT-027. Ưu tiên chuẩn khoa học, quyền dữ liệu, thang đo hợp lệ và an toàn người dùng.

### Đợt E — Tích hợp sản phẩm
Mỗi hồ sơ được chuyển thành trang học, từ điển thuật ngữ, tài liệu nguồn, bài tập, công cụ hoặc dịch vụ tương ứng. Chỉ đưa vào giao diện sau khi qua cổng nội dung và quyền.

## 5. Cổng nghiệm thu

- G0: danh mục và phạm vi đầy đủ.
- G1: thư mục nguồn đã xác minh.
- G2: đặc tả phương pháp, trường phái, quyền và giới hạn.
- G3: nội dung chuyên sâu và công cụ đã tích hợp.
- G4: kiểm thử nội dung, dữ liệu, thuật toán và giao diện.
- G5: thẩm định độc lập; có biên bản sai khác.
- G6: phát hành trong phạm vi đã được duyệt.

Mỗi lĩnh vực chỉ được báo cáo theo cổng cao nhất thực sự đạt. Nội dung chưa đủ nguồn vẫn hiển thị như mục đang nghiên cứu, không xóa khỏi bản đồ 27 lĩnh vực.

## 6. Quyết định bảo toàn

- Giữ nguyên 27 mã HM-MT-001…027 và các slug hiện tại.
- Không xóa, gộp hoặc đổi tên lĩnh vực khi chưa được chủ dự án duyệt.
- Không sửa nhánh `main`; không merge hoặc deploy trong đợt biên soạn này.
- Không thay đổi giao diện đã chốt; chỉ bổ sung nội dung/data và liên kết khi đủ điều kiện.
- Không tải lại hoặc tái phân phối scan; chỉ lưu metadata và liên kết nguồn trừ khi giấy phép cho phép.
- Không công bố bản dịch máy như bản dịch chuyên gia.
- Không ghi nhận thanh toán, nhận tiền, hoặc bật sản phẩm thu phí trong quá trình nghiên cứu.
