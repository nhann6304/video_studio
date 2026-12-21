# Kịch bản Short · "Bao Công: phim và sử" · Ngày 7/100

> Bản nháp 6 (17/12/2026): chủ kênh muốn bài học là "chí công vô tư" (vì việc công, không tham tiền tài, danh vọng), nối với lời cố Tổng Bí thư; ý "ỷ mạnh hiếp yếu" lạc đề, bỏ. Phần đầu giữ như bản 5 (đã duyệt). Chờ chủ kênh duyệt phần bài học mới.

> Duyệt bản 6, chọn giọng Giang cho Hoàng (17/12/2026). Lời gửi ElevenLabs: `loi-hoang-elevenlabs.txt`. Bản đồ thêm ranh giới ước lượng thế kỷ XI (nét đứt) và tên nước láng giềng Liêu, Tây Hạ, Đại Lý, Đại Việt theo luật kênh.

> Đã thu giọng (17/12/2026): Giang, Eleven v4, Stability 25%, Similarity 75%. Chọn bản B (`giong/loi-hoang.mp3`, 2:42); bản A giữ ở `giong/loi-hoang-a.mp3`. Máy nhận dạng (faster-whisper small, `nhan_dang.py`) nghe không rõ vài chỗ, cần nghe bằng tai: "mặt đen" (15 s), "nhiệm kỳ" (60 s), "chiếc nghiên" (62 s), "Kinh thành" (86 s), "Diêm La" (89 s), "tiền bạc lắm" (141 s), "chí công" (148 s), "Nghìn năm sau" (157 s). Video có giọng: `video/bao-cong-v1.mp4` (2:50). Bản có nhạc: `video/bao-cong-v1-co-nhac.mp4`. Chủ kênh muốn nhạc hòa vào giọng, nên trộn bằng `tron_nhac.py`: nhạc -19,5 LUFS, khoét 5 dB ở 2,5 kHz, nén nhẹ khi có giọng. Lúc đang nói giọng to hơn nhạc khoảng 9 dB (mặc định cũ khoảng 13 dB); máy nhận dạng nghe chữ gần như bằng bản không nhạc.

> Bản 2 (18/12/2026, `video/bao-cong-v2-co-nhac.mp4`): chủ kênh báo vầng trăng trên trán để sai. Sửa theo Bao Công phim 1993 và sân khấu: trăng nằm nghiêng giữa trán, lưng quay sang trái, hai đầu nhọn chĩa sang phải (trước vẽ hai đầu chĩa lên như cái bát). Phụ đề lời chào cuối sửa "Mình là Nhân" thành "Mình là Hoàng" (sót từ `render.py` chép của tập cũ).

> Ảnh bìa (18/12/2026, chờ chủ kênh chọn): ba phương án ở `video/anh-bia-1.jpg`, `-2.jpg`, `-3.jpg`. Phương án 1 là Bao Công mặt đen sau ba lưỡi đao, chữ "BA LƯỠI ĐAO / CÓ THẬT KHÔNG?". Phương án 2 chia đôi sân khấu và sử sách, chữ "BAO CÔNG THẬT / KHÁC PHIM RA SAO?". Phương án 3 là cảnh can vua, chữ "DÁM CAN VUA / ĐẾN BẮN NƯỚC BỌT?". Không ghi số ngày vì Ngày 7 còn trùng tập Mẹ Mẫn. Vẽ bằng `anh-bia.js` (nạp vào `video.html`), chụp bằng `python -I chup_anh_bia.py [--v 1,2,3] [--safe THƯ_MỤC]`.

> Nhạc không bản quyền (18/12/2026): chủ kênh bảo thay nhạc tải TikTok bằng nhạc không bản quyền đã tải từ trước. Dùng "Borderless" của Aakash Gandhi (`D:/ban-lich-su/_chung/nhac-nen/`, chép về `giong/nhac-borderless.mp3`, dài 2:50). Bài này lên xuống mạnh (LRA 10,9 LU) nên trộn bằng `python tron_nhac.py video/bao-cong-v2.mp4 giong/nhac-borderless.mp3 --bo-dau 0 --deu --nhac-lufs -21.5`: san phẳng nhạc trước, nhạc nhỏ hơn bản cũ 2 dB. Đo được giọng hơn nhạc trung bình 11,0 dB, ở 10% chỗ kém nhất 3,3 dB; cả video -13,3 LUFS. Máy nhận dạng lời đọc ra gần như đủ chữ so với bản không nhạc (khớp 0,94), không mất câu nào. Ra `video/bao-cong-v2-nhac-borderless.mp4`.

## Phần bài học mới (thay câu 20–25 của bản 5)

20. Bao Công thật không có ba lưỡi đao. Thứ ông có, người xưa gọi là chí công vô tư.
21. Chí công là việc của dân, của nước thì làm hết lòng. Vô tư là không giữ một chút lợi riêng cho mình.
22. Nghiên mực quý, ông không lấy một chiếc. Họ hàng phạm pháp, ông không nể. Vua thiên vị, ông vẫn can.
23. Ở Đoan Châu, ông tự đề lên vách: giữ lòng trong sạch là gốc của việc làm quan, sống ngay thẳng là cách lo cho chính mình.
24. Gần chín trăm năm sau, Bác Hồ cũng dạy: làm việc gì cũng đừng nghĩ đến mình trước, khi hưởng thụ thì mình nên đi sau.
25. Và như cố Tổng Bí thư Nguyễn Phú Trọng từng dặn: tiền bạc lắm làm gì, chết có mang theo được đâu. Danh dự mới là điều thiêng liêng, cao quý nhất.
26. Với mình, chí công vô tư bắt đầu từ những việc rất nhỏ: việc chung thì làm hết lòng, của chung thì không lấy làm của riêng.
27. Tiền tài, chức tước rồi cũng qua. Nghìn năm sau, tên Bao Công trên bia phủ Khai Phong vẫn bị người ta sờ đến mòn.

Nguồn phần bài học:
- Câu 23: bài thơ duy nhất còn lại của Bao Chửng, "Thư Đoan Châu quận trai bích" (đề trên vách quan xá Đoan Châu), câu đầu "Thanh tâm vi trị bản, trực đạo thị thân mưu"; bản tiếng Việt là lời dịch ý. https://www.rujiazg.com/article/29251
- Câu 24: lời Bác trong bài "Cần, kiệm, liêm, chính" (tháng 6/1949), phần chí công vô tư; nhiều báo và tài liệu học tập trích ("Khi làm bất cứ việc gì cũng đừng nghĩ đến mình trước, khi hưởng thụ thì mình nên đi sau"), chưa đối chiếu được bản in Hồ Chí Minh Toàn tập. https://baocaobang.vn/Tu-tuong-cua-Bac-Ho-ve-chi-cong-vo-tu-34607.html , https://voer.edu.vn/m/tu-tuong-ho-chi-minh-ve-can-kiem-liem-chinh-chi-cong-vo-tu/30d03dd9
- Câu 25: báo Nhân Dân ghi tại Hội nghị toàn quốc các cơ quan nội chính 15/9/2021. https://special.nhandan.vn/danh-du-moi-la-dieu-thieng-lieng-cao-quy-nhat/index.html
- "Gần chín trăm năm": Bao Chửng ở Đoan Châu khoảng 1040–1042, bài của Bác năm 1949.

Hình gợi ý: 20 ba lưỡi đao tan, hiện chữ "CHÍ CÔNG VÔ TƯ"; 21 cán cân: bên "VIỆC CHUNG" nặng xuống, bên "LỢI RIÊNG" nhẹ bổng; 22 ba thẻ nghiên mực, họ hàng, ngai vua; 23 vách quan xá Đoan Châu, chữ Việt hiện dần như đề bằng bút lông; 24 thẻ trích lời Bác (không vẽ chân dung); 25 thẻ trích lời cố Tổng Bí thư, xu tiền rơi; 26 tay đặt lại món đồ của chung vào kho, Hoàng gật đầu; 27 bia đá, chỗ tên mòn sáng lên.

---

# (Bản 5, giữ để tra)


> Bản nháp 5 (17/12/2026): chủ kênh xem nháp hình bản 4: bỏ vụ lưỡi bò (thừa); phần bài học không bê nguyên ý gợi ý "lớp trưởng, trưởng phòng" mà viết lại cho sâu hơn. Chủ kênh duyệt lời và bộ nền mới ngày 17/12/2026; câu cuối đổi "không phải vì đao" thành "không phải vì ông đáng sợ" theo lời chủ kênh. Nháp hình: `video/ban-nhap-5-khong-loi.mp4`. Bản 4 giữ ở `kich-ban-ban4.md`.

## Thay đổi so với bản 4

- Bỏ câu 10–11 (vụ lưỡi bò).
- Phần bài học (câu 20–26 cũ) thay bằng:

20. Bao Công thật không có ba lưỡi đao. Ông chỉ có ba điều: không nhận của ai, không nể người thân, không sợ cả nhà vua.
21. Ông ngồi ở công đường quyền thế nhất kinh thành, nhưng cánh cổng thì mở cho người nghèo nhất.
22. Quyền lực, dù lớn hay nhỏ, là thứ người khác giao cho mình để làm việc đúng, không phải để làm điều mình muốn.
23. Người mạnh thật sự không phải người khiến kẻ yếu phải sợ, mà là người khiến kẻ yếu thấy mình được che chở.
24. Như cố Tổng Bí thư Nguyễn Phú Trọng từng dặn: tiền bạc lắm làm gì, chết có mang theo được đâu. Danh dự mới là điều thiêng liêng, cao quý nhất.
25. Nghìn năm sau, người ta vẫn nhớ Bao Công. Không phải vì ông đáng sợ, mà vì ông luôn đứng về phía kẻ yếu.

Hình phần bài học: không dùng cảnh lớp học hay văn phòng. Câu 20: ba lưỡi đao tan thành ba thẻ (khay quà đẩy lại, người họ hàng, ngai vua). Câu 21: công đường cao, cổng mở, dân nghèo đi vào. Câu 22: cây hốt (biểu tượng quyền) đặt vào tay, ánh sáng chiếu xuống dân. Câu 23: một bóng người to đổ lên người nhỏ đang co lại, rồi người to cúi xuống, giơ tay che mưa cho người nhỏ. Câu 24: thẻ trích lời, xu tiền rơi. Câu 25: bia đá có chỗ tên mòn sáng lên.

---

# (Bản 4, giữ để tra)


> Bản nháp 4 (17/12/2026): chủ kênh xem nháp hình bản 3, dặn cắt chỗ dài dòng, thêm bài học "đừng ỷ quyền cao mà bắt nạt kẻ yếu". Bỏ: tên bốn hiệu úy, cảnh chị dâu quỳ lạy, đường đo 700 km, bảy tờ sớ, đi sứ nước Liêu, câu vua nói với quý phi, Hoàng Hà trong, bữa cơm giản dị, cảnh vua viếng. Chủ kênh duyệt lời 17/12/2026; sau đó đổi câu 22 thành "đi học là lớp trưởng, đi làm là trưởng phòng". Nháp hình không lời: `video/ban-nhap-4-khong-loi.mp4`.
> Bản 3 đầy đủ giữ ở `kich-ban-ban3.md`, bản 2 ở `kich-ban-ban2.md`. Nguồn: `nghien-cuu.md`.

## Lời bản 4

### Truyền thuyết
1. Tương truyền, giữa công đường phủ Khai Phong đặt ba lưỡi đao: long đầu, hổ đầu, cẩu đầu.
2. Hoàng thân phạm tội, có long đầu. Quan tham, có hổ đầu. Kẻ gian dân thường, có cẩu đầu.
3. Người ngồi trên công đường, mặt đen như sắt, giữa trán một vầng trăng khuyết. Ngày xử án dương gian, đêm xử án âm phủ.
4. Bên cạnh ông, có Công Tôn Sách, Triển Chiêu và bốn hiệu úy.
5. Tương truyền, cháu ruột của ông làm quan tham. Người chị dâu nuôi ông khôn lớn quỳ xin tha, ông vẫn xử theo phép nước.
6. Đó là Bao Công trên sân khấu. Còn Bao Công ngoài đời có thật, và còn ly kỳ không kém.

### Cuộc đời
7. Hơn một nghìn năm trước, nước Tống đóng đô ở Khai Phong, bên sông Hoàng Hà. Nước ta khi ấy là nhà Lý.
8. Năm 999, Bao Chửng sinh ở Hợp Phì.
9. Năm 1027 đỗ tiến sĩ, ông từ chối làm quan, về nuôi cha mẹ già gần mười năm.
10. Làm tri huyện, có người kêu bị kẻ gian cắt lưỡi bò. Ông bảo cứ về mổ bò bán thịt, vì thời đó tự ý mổ bò là phạm luật.
11. Quả nhiên kẻ gian chạy tới tố cáo. Ông hỏi luôn: sao đã cắt lưỡi bò nhà người ta, lại còn đi tố? Kẻ gian nhận tội.
12. Ở Đoan Châu, quan trước thu nghiên mực gấp mấy chục lần để biếu người trên. Ông chỉ lấy đủ số cống, hết nhiệm kỳ không mang về một chiếc nghiên.
13. Vua Tống Nhân Tông muốn ban một lúc bốn chức lớn cho bác của quý phi. Bao Chửng dâng sớ liên tiếp, buộc vua phải rút bớt.
14. Theo bút ký đời Tống, ông can mạnh đến mức nước bọt bắn cả lên mặt vua.
15. Về làm quan ở quê, người họ hàng cậy thế phạm pháp, ông vẫn xử như mọi người.
16. Làm phủ doãn Khai Phong, ông mở cổng chính, cho dân nghèo vào thẳng công đường kêu oan, không qua tay lính lại ăn tiền.
17. Kinh thành có câu: không chạy chọt được đâu, vì đã có Diêm La lão Bao.
18. Năm 1062, ông mất. Lời dặn con cháu khắc trên đá: làm quan mà tham ô, không được về nhà, chết không được chôn ở mộ tổ.
19. Nghĩa là: ai tham ô, không xứng mang họ Bao.

### Bài học
20. Bao Công thật không có ba lưỡi đao. Ông có quyền rất cao, nhưng chưa bao giờ dùng nó để đè người yếu.
21. Ông dùng quyền để mở cổng cho dân nghèo, và để cãi lại cả người mạnh nhất là nhà vua.
22. Còn mình? Đi học là lớp trưởng, đi làm là trưởng phòng, hay chỉ lớn hơn ai đó vài tuổi, mình cũng đang có một chút quyền.
23. Đừng dùng nó để bắt nạt người yếu hơn mình. Hãy dùng nó để che chở họ.
24. Không nhận quà để làm ngơ. Không nể bạn thân mà bao che cái sai. Không sợ khi phải nói thật.
25. Như cố Tổng Bí thư Nguyễn Phú Trọng từng dặn: tiền bạc lắm làm gì, chết có mang theo được đâu. Danh dự mới là điều thiêng liêng, cao quý nhất.
26. Nghìn năm sau, người ta vẫn nhớ Bao Công. Không phải vì đao, mà vì ông đứng về phía kẻ yếu.
Thẻ kết: Mình là Hoàng, cảm ơn bạn đã xem hết video. Hẹn gặp lại bạn trên Bàn Lịch Sử nhé!

Hình: dùng lại các cảnh của nháp 3, bỏ cảnh tương ứng với câu đã cắt; thêm cảnh bài học mới (lớp học, đàn anh, che chở bạn nhỏ). Câu 14 giữ "theo bút ký" vì chỉ có trong bút ký Khúc Vị cựu văn. Câu 25: chủ kênh xin thêm lời cố Tổng Bí thư Nguyễn Phú Trọng; vế "Danh dự mới là điều thiêng liêng, cao quý nhất" báo Nhân Dân ghi ông nói tại Hội nghị toàn quốc các cơ quan nội chính ngày 15/9/2021 (https://special.nhandan.vn/danh-du-moi-la-dieu-thieng-lieng-cao-quy-nhat/index.html); vế "tiền bạc lắm làm gì, chết có mang theo được đâu" là câu ông hay nhắc lại theo lời người xưa, báo chí trích nhiều cách hơi khác nhau, chưa có văn bản gốc để đối chiếu từng chữ.

---

# (Bản 3, giữ để tra)


> Bản nháp 1–2 (17/12/2026): bản ngắn 20 câu, chủ kênh duyệt bản 2, đã dựng nháp hình không lời. Bản 2 giữ ở `kich-ban-ban2.md`.
> Bản nháp 3 (17/12/2026): chủ kênh góp ý sau khi xem nháp hình. Đi hết cuộc đời Bao Công trong vài phút; có bản đồ (Khai Phong ở đâu); có vua Nhân Tông tin dùng; mở rộng cảnh sân khấu với Công Tôn Sách, Triển Chiêu, Vương Triều, Mã Hán, Trương Long, Triệu Hổ; thêm chuyện Trảm Bao Miễn; viết lại phần bài học. Chủ kênh duyệt lời ngày 17/12/2026. Nháp hình không lời: `video/ban-nhap-3-khong-loi.mp4`.
> Nguồn: `nghien-cuu.md`.

## Thông tin chung

- Dọc 1080×1920, khoảng 3 phút phần chính + thẻ kết (ước tính).
- MC: **Huỳnh Hoàng** (`BLS.hoang`, tóc vuốt, sơ mi đen). Giọng Hoàng: chờ chủ kênh chọn.
- Nhân vật nhà Tống vẽ bằng `BLS.tong` (mới, 17/12/2026): quan mặc áo bào cổ tròn, mũ phốc đầu cánh dài, đai vàng, túi cá, cầm hốt; Bao Công áo tía (tam phẩm trở lên). Bản sân khấu: mặt đen, trăng khuyết.
- Không có chữ Trung Quốc trên hình; biển, sách, bia đều viết tiếng Việt.
- Phụ đề che chữ "trảm" thành "tr*m".
- Chỗ nào là truyện, sân khấu: lời dùng "tương truyền", "trên sân khấu", "theo bút ký"; chỗ nào là sử: "sử chép".

## Lời

### Phần 1 · Truyền thuyết (khoảng 40 giây)

| # | Lời | Hình |
|---|---|---|
| 1 | Tương truyền, giữa công đường phủ Khai Phong đặt ba lưỡi đao: long đầu, hổ đầu, cẩu đầu. | Nha dịch hai hàng gõ gậy, tấm vải vàng kéo ra, ba lưỡi đao đầu rồng, hổ, chó bằng đồng. |
| 2 | Hoàng thân phạm tội, có long đầu. Quan tham, có hổ đầu. Kẻ gian dân thường, có cẩu đầu. | Mỗi lưỡi đao sáng lên kèm người tương ứng quỳ trước án: hoàng thân áo vàng, quan áo lục, dân áo nâu. |
| 3 | Người ngồi trên công đường, mặt đen như sắt, giữa trán một vầng trăng khuyết. Ngày xử án dương gian, đêm xử án âm phủ. | Máy đẩy vào Bao Công sân khấu; trời chuyển đêm, lửa ma xanh. |
| 4 | Bên cạnh ông, có thầy Công Tôn Sách mưu trí, hiệp khách Triển Chiêu, và bốn hiệu úy Vương Triều, Mã Hán, Trương Long, Triệu Hổ. | Máy lùi ra: từng người bước vào, mỗi người một chip tên. |
| 5 | Tương truyền, cháu ruột của ông làm quan tham ở huyện Tiêu Sơn. | Tội nhân áo trắng bị giải vào; chip "BAO MIỄN · CHÁU RUỘT". |
| 6 | Người chị dâu nuôi ông khôn lớn quỳ xuống xin tha. Ông vẫn cho đưa lên hổ đầu trảm. | Bà cụ quỳ khóc; Bao Công quay lưng, nhắm mắt; lưỡi đao hổ đầu sáng lên, màn tối (không thấy cảnh chém). |
| 7 | Rồi ông quỳ lạy chị dâu, hứa nuôi bà đến cuối đời. | Bao Công quỳ trước bà cụ. |
| 8 | Đó là Bao Công trên sân khấu, trên phim, suốt mấy trăm năm. | Rèm sân khấu khép lại, Hoàng bước ra trước rèm. |
| 9 | Còn Bao Công ngoài đời có thật, và đời ông, còn ly kỳ không kém. | Rèm mở ra nền giấy cũ, cuốn "TỐNG SỬ" lật trang. |

### Phần 2 · Bản đồ (khoảng 15 giây)

| # | Lời | Hình |
|---|---|---|
| 10 | Đây là nước Tống, hơn một nghìn năm trước. Kinh đô là Khai Phong, bên bờ sông Hoàng Hà. | Bản đồ: sông Hoàng Hà, Trường Giang; ghim Khai Phong sáng lên; nước Liêu ở phía bắc. |
| 11 | Cùng thời ấy, nước ta là nhà Lý. | Ghim Thăng Long ở góc dưới bản đồ, chip "ĐẠI VIỆT · NHÀ LÝ". |
| 12 | Năm 999, Bao Chửng sinh ở Lư Châu, nay là Hợp Phì. | Ghim Hợp Phì, đường chấm nối lên Khai Phong. |

### Phần 3 · Cuộc đời (khoảng 1 phút 40 giây)

| # | Lời | Hình |
|---|---|---|
| 13 | Năm 1027, ông đỗ tiến sĩ. Được bổ làm quan, ông từ chối, xin về nuôi cha mẹ già. | Bảng vàng "BAO CHỬNG"; chàng trai áo lục cởi mũ, về nhà. |
| 14 | Cha mẹ mất, ông dựng lều bên mộ chịu tang. Gần mười năm sau khi đỗ, ông mới ra làm quan. | Bao Chửng áo tang quỳ bên mộ, lá rơi qua mùa, đồng hồ cát. |
| 15 | Làm tri huyện Thiên Trường, có người đến kêu: kẻ nào đó cắt lưỡi con bò nhà mình. | Công đường huyện, nông dân dắt con bò buồn. |
| 16 | Ông bảo cứ về mổ bò bán thịt. Thời đó, tự ý mổ bò là phạm luật. | Bao Chửng nói nhỏ; tờ luật "CẤM TỰ Ý MỔ BÒ". |
| 17 | Quả nhiên có người chạy tới tố cáo. Ông hỏi luôn: sao đã cắt lưỡi bò nhà người ta, lại còn đi tố? Kẻ gian cứng họng, nhận tội. | Kẻ tố cáo chạy vào chỉ tay, rồi đứng hình, mồ hôi, quỳ xuống. |
| 18 | Ra làm quan ở Đoan Châu, cách Hà Nội bây giờ chừng bảy trăm cây số. | Bản đồ nhỏ: ghim Đoan Châu và Hà Nội, đường đo "~700 KM". |
| 19 | Đất ấy làm nghiên mực quý. Quan trước lấy cớ nộp cống, thu gấp mấy chục lần để đi biếu người trên. | Chồng nghiên cao ngất, quan cũ ôm đi. |
| 20 | Bao Chửng chỉ cho làm vừa đủ số cống. Hết nhiệm kỳ, ông về, không mang theo một chiếc nghiên nào. | Thuyền rời bến, ông tay không; thẻ trích Tống sử. |
| 21 | Về triều làm quan can gián, ông dâng sớ tố một viên quan tham, tố liền bảy lần. | Bảy tờ sớ bay lên lần lượt, đếm 1 đến 7. |
| 22 | Đi sứ nước Liêu, quan Liêu hỏi vặn: biên giới nhà Tống mở thêm cổng, có phải để dụ người sang làm gián điệp? | Sân điện nước Liêu, quan Liêu đội mũ lông, chỉ tay. |
| 23 | Ông đáp: muốn dò thám thì cổng chính cũng đủ, cần gì mở thêm. Phía Liêu im lặng. | Bao Chửng điềm tĩnh, quan Liêu cứng họng. |
| 24 | Vua Tống Nhân Tông muốn ban một lúc bốn chức lớn cho bác của Trương quý phi. | Vua trên ngai, quý phi đứng cạnh, bốn ấn quan bay sang người bác. |
| 25 | Bao Chửng cùng các quan can gián dâng sớ liên tiếp, buộc vua phải rút bớt. | Hàng quan cầm hốt, Bao Chửng bước ra trước. |
| 26 | Theo bút ký đời Tống, có lần ông can mạnh đến mức nước bọt bắn cả lên mặt vua. | Bao Chửng nói, vua lấy tay áo lau mặt (hài nhẹ). |
| 27 | Về sau, vua bảo quý phi: Bao Chửng đang làm ngự sử đấy, nàng không biết sao? | Vua quay sang quý phi, nhún vai. |
| 28 | Về làm quan ngay quê nhà, có người họ hàng cậy thế phạm pháp. Ông vẫn xử đòn như mọi người. Từ đó, họ hàng không ai dám cậy thế nữa. | Họ hàng cười khẩy rồi bị lính giữ; cả họ đứng nép tường. |
| 29 | Năm 1057, ông làm phủ doãn Khai Phong. | Bản đồ: máy bay vụt về ghim Khai Phong; cổng phủ lớn. |
| 30 | Ông mở cổng chính, cho dân vào thẳng công đường kêu oan, không qua tay lính lại ăn tiền. | Cổng mở, dân đi vào, nha dịch đứng nép. |
| 31 | Kinh thành có câu: không chạy chọt được đâu, vì đã có Diêm La lão Bao. | Thẻ trích; xâu tiền đồng bị đẩy lại. |
| 32 | Người ta còn nói: thấy Bao Công cười, khó như thấy Hoàng Hà trong. | Sông Hoàng Hà đục; Bao Chửng nghiêm; Hoàng nhún vai. |
| 33 | Làm đến phó sứ Xu mật viện, ông vẫn ăn, mặc, dùng đồ như hồi còn là dân thường. | Bữa cơm đơn sơ: bát rau, chén cơm; áo vải gấp gọn. |
| 34 | Năm 1062, ông mất ở Khai Phong. Vua Nhân Tông đích thân đến viếng. | Nến trắng, vua đứng trước linh cữu, cúi đầu. |
| 35 | Ông để lại lời dặn, bắt con khắc vào đá: | Phiến đá dựng ở vách nhà; tay đục chữ. |
| 36 | Con cháu làm quan mà tham ô, không được về nhà. Chết, không được chôn ở mộ tổ. Không theo chí ta, không phải con cháu ta. | Chữ Việt hiện dần trên phiến đá; chip "GIA HUẤN BAO CHỬNG". |
| 37 | Nghĩa là: ai tham ô, không xứng mang họ Bao. | Chữ "HỌ BAO" trên bia gạch một nét rồi sáng lại. |

### Phần 4 · Bài học (khoảng 25 giây)

| # | Lời | Hình |
|---|---|---|
| 38 | Bao Công thật không có ba lưỡi đao. Ông chỉ có ba điều: không nhận, không nể, không sợ. | Ba lưỡi đao mờ đi, thay bằng ba thẻ: "KHÔNG NHẬN" (khay quà đẩy lại), "KHÔNG NỂ" (người họ hàng), "KHÔNG SỢ" (ngai vua). |
| 39 | Với mình, chính trực không phải chuyện của quan tòa. Nó nằm trong những lựa chọn rất nhỏ mỗi ngày. | Hoàng đứng giữa ngã ba, hai mũi tên. |
| 40 | Không nhận một món quà để làm ngơ. Không nể bạn thân mà bao che cái sai. Không sợ khi phải nói thật. | Ba cảnh nhỏ học trò: khay quà, bạn quay cóp, giơ tay nói thật. |
| 41 | Nghìn năm sau, tên ông trên bia phủ Khai Phong vẫn bị người ta sờ đến mòn. Không phải vì đao, mà vì chữ liêm. | Bia đá dài nhiều tên, một chỗ mòn sáng lên; chip "CHỮ LIÊM". |
| Thẻ kết | Mình là Hoàng, cảm ơn bạn đã xem hết video. Hẹn gặp lại bạn trên Bàn Lịch Sử nhé! | Câu đúc kết "Liêm thì không cần đao." Dòng "NGÀY 7/100 · BAO CHỬNG (999 – 1062)". |

## Ghi chú nguồn cho từng chỗ dễ sai

- Câu 5–7 (Bao Miễn): chỉ có trong kinh kịch Trảm Bao Miễn và Xích Tang trấn; sử không chép Bao Chửng có anh, chị dâu hay cháu tên Bao Miễn. Kịch ghi lưỡi đao là hổ đầu.
- Câu 18: Đoan Châu nay là Triệu Khánh (Quảng Đông), đo đường chim bay đến Hà Nội khoảng 700 km.
- Câu 21: "bảy lần" theo tập sớ của Bao Chửng; người bị đàn hặc là Vương Quỳ (khoảng 1044–1050).
- Câu 26–27: theo bút ký "Khúc Vị cựu văn" của Chu Biện, viết sau khoảng 70 năm; bút ký gọi ông là ngự sử trung thừa, trong khi năm 1050–1051 ông là tri gián viện. Lời giữ "theo bút ký" và nói chung "ngự sử".
- Câu 28: chép trong "Ngũ triều danh thần ngôn hành lục" (sách thời Tống), không có trong Tống sử; lời nói chung, không nói "sử chép".
- Câu 37: lời diễn giải của gia huấn, không phải nguyên văn.
