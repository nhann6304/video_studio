# Kịch bản Short · "Vị vua không biết đau" (Baldwin IV, vua Jerusalem)

> Bản nháp 7 (19/12/2026), chờ chủ kênh duyệt lời. Bản 6 (đã thu giọng, đã xuất `video/baldwin-iv-v1-co-nhac.mp4`) ở `kich-ban-ban6.md`.
> Chủ kênh xem bản có giọng: "nói thêm về hoàn cảnh Thập tự chinh xíu chứ vào nói liền chả ai biết gì, kiểu ở vùng đất nào". Thêm đoạn bối cảnh ngay sau câu hỏi mở đầu "Chuyện gì đã xảy ra?", thay câu "Cậu là Baldwin IV, người sẽ làm vua Jerusalem." bằng câu cuối của đoạn mới.
> Cách thu: chỉ thu đoạn mới (khoảng 420 ký tự) rồi ghép vào giọng bản b đã có, cắt bỏ câu cũ. Đỡ tốn lượt hơn thu lại cả bài (tài khoản còn 3.227 lượt).
> Cũng sửa theo góp ý: con dấu "SỬ KHÔNG GHI" không tràn chữ; cảnh Kerak vẽ lại (lâu đài trên núi có chân núi, trại lính dưới chân núi, máy bắn đá có người kéo quay về phía lâu đài).

> **Đã thu và ghép (19/12/2026), chủ kênh duyệt "Duyệt, thu ghép":** đoạn chèn thu riêng (447 lượt, còn 2.780), hai bản `giong/chen-a.mp3`, `giong/chen-b.mp3`; máy nghe hai bản đều đúng chữ, chọn bản b (ngắt đúng dấu phẩy). Ghép vào giọng bản b cũ bằng numpy: cắt câu "Cậu là Baldwin IV, người sẽ làm vua Jerusalem." (giây 20,56 đến 24,43), chèn đoạn mới, thêm 0,38 giây lặng sau "Chuyện gì đã xảy ra?", khớp âm lượng. Tệp ra `giong/loi-nhan-2.wav` (2:35), mốc chữ `giong/loi-nhan-2-tu.json`. Cảnh mới `sCrusade` (bản đồ, mũi tên "TỪ CHÂU ÂU", "ĐẤT THÁNH", biểu tượng ba tôn giáo, chip 1099). Xuất `python render.py --giong giong/loi-nhan-2.wav --tu giong/loi-nhan-2-tu.json --loi-chao giong/loi-chao.mp3 --nhac "D:/ban-lich-su/_chung/nhac-nen/Aakash_Gandhi_-_Eyes_of_Glory.mp3" --out video/baldwin-iv-v2.mp4`.

## Đoạn thêm (sau câu 2, thay câu 3a)

Muốn hiểu, phải lùi về thời Thập tự chinh. Đó là những cuộc viễn chinh do Giáo hội châu Âu kêu gọi, nhằm giành vùng Đất Thánh quanh Jerusalem, thành thiêng của cả Do Thái giáo, Kitô giáo và Hồi giáo. Năm 1099, đạo quân Thập tự chinh chiếm được Jerusalem, lập nên một vương quốc nhỏ, kẹp giữa biển Địa Trung Hải và các vùng đất Hồi giáo. Cậu bé ấy là Baldwin IV, người sẽ làm vua vương quốc này.

Hình: bản đồ có đường biên, tên tiếng Việt: mũi tên từ góc trên bên trái ghi "TỪ CHÂU ÂU" vào Jerusalem; nhãn "ĐẤT THÁNH" quanh Jerusalem; ba biểu tượng nhỏ trung tính (ngôi sao sáu cánh, thánh giá, trăng lưỡi liềm) cạnh chữ "thành thiêng của ba tôn giáo"; chip "1099"; vùng Vương quốc Jerusalem sáng lên, các vùng Hồi giáo xung quanh tô màu khác. Rồi về thẻ chân dung cậu bé.

## Thông tin chung

- **Độ dài:** khoảng 2.235 ký tự lời đọc. Theo nhịp thật của Giang (bản A của bản 5: 1.785 ký tự đọc trong 105,4 giây), bản này khoảng 2 phút 12, cộng thẻ kết thành khoảng 2 phút 19.
- **Giọng:** Nhân, giọng ElevenLabs Giang, Eleven v4. Lời gửi ElevenLabs sẽ soạn lại theo bản này, tên riêng ghi theo cách đọc.
- **Luật hình:**
  - Không tông đỏ, không máu.
  - Kể trung lập về tôn giáo. Saladin vẽ đàng hoàng.
  - Bản đồ ghi tên tiếng Việt, có đường biên.
  - Che chữ bạo lực trên phụ đề bằng dấu `*`.

## Lời và hình

| # | Lời | Hình |
|---|---|---|
| 0 | [storytelling] Năm chín tuổi, một cậu bé chơi trò cấu véo cùng đám bạn. Đứa nào bị véo cũng la oai oái. Riêng cậu im lặng, như không hề thấy gì. | Như bản 5. |
| 1 | Người thầy đứng nhìn. Về sau ông viết: không thể kể lại chuyện ấy mà không rơi nước mắt. | Như bản 5. |
| 2 | Cậu bé ấy lớn lên, trở thành vị vua khiến cả Saladin phải bỏ chạy. Chuyện gì đã xảy ra? | Như bản 5. |
| 3 | Cậu là Baldwin IV, người sẽ làm vua Jerusalem. Cánh tay cậu đã mất hết cảm giác. Cậu mắc bệnh phong. | Như bản 5. |
| 4 | Bệnh phong, dân gian gọi là bệnh hủi, do vi khuẩn tấn công dây thần kinh, khiến da và tay chân dần mất cảm giác. | Như bản 5. |
| 5 | Mười ba tuổi, cậu lên ngôi. Cùng năm ấy, Saladin chiếm Damascus, kẹp vương quốc nhỏ của cậu giữa hai gọng kìm. | Như bản 5. |
| 6 | Tay dần mất cảm giác, cậu tập điều khiển ngựa bằng hai đầu gối. | Như bản 5. |
| 7 | Năm 1177, Saladin kéo đại quân lên, dồn Baldwin mười sáu tuổi vào thành Ascalon. | Như bản 5. |
| 8 | Ông phá vòng vây, dẫn vài trăm hiệp sĩ đuổi theo. | Như bản 5. |
| 9 | Ở Montgisard, ông quỳ trước Thánh Giá cầu nguyện, rồi dẫn đầu xông vào đạo quân đông gấp nhiều lần. Quân Saladin tan vỡ, Saladin phải lên lạc đà mà chạy. | Như bản 5. |
| 10 | Bệnh nặng dần. Có trận, ông không tự lên nổi lưng ngựa, một hiệp sĩ phải mang ông chạy thoát. | Như bản 5. |
| 11 | Năm 1183, ông mù hẳn, tay chân không còn cử động. | Như bản 5. |
| 12 | **Mới.** Phim "Vương quốc thiên đường" năm 2005 cho ông đeo mặt nạ bạc để che gương mặt bệnh tật. Sử thời ấy không ghi chuyện này, nhưng từ đó, chiếc mặt nạ gắn liền với tên ông. | Khung cuộn phim, chip "PHIM · 2005"; bên trong là nhà vua đeo mặt nạ bạc (vẽ theo kiểu kênh, không dùng cảnh phim). Rồi con dấu nhỏ "SỬ KHÔNG GHI". |
| 13 | Cũng năm ấy, Saladin vây lâu đài Kerak, đúng lúc em gái ông làm đám cưới trong thành. | Lâu đài trên núi, đèn đám cưới; lều quân Saladin vây quanh. |
| 14 | **Mới.** Tương truyền, mẹ chú rể còn gửi món ăn tiệc cưới ra tặng Saladin. Ông hỏi cô dâu chú rể ở tòa tháp nào, rồi ra lệnh không bắn vào đó. | Nhãn "TƯƠNG TRUYỀN". Người hầu bưng mâm đồ ăn ra lều Saladin; Saladin chỉ lên một tòa tháp; tòa tháp sáng lên, máy bắn đá quay hướng khác. |
| 15 | Còn Baldwin, mù và liệt, vẫn cho người khiêng mình bằng cáng ra trận. Saladin lại rút quân. | Đoàn quân khiêng cáng, người cầm cờ đi đầu; lều quân Saladin cuốn đi. |
| 16 | Năm 1185, ông qua đời khi mới hai mươi ba tuổi. Hai năm sau, Jerusalem thất thủ. | Như bản 5. |
| 17 | [inspired] Ông chưa từng lấy bệnh tật làm cái cớ để lùi bước. | Ba thẻ hình ông 13, 16, 22 tuổi. |
| 18 | Sự vĩ đại không nằm ở những gì bạn có, mà ở việc bạn dám làm gì với những gì còn lại. | Bàn tay quấn băng nắm chặt chuôi kiếm (giống cảnh mở đầu bản 2), ánh sáng vàng. |
| 19 | Còn bạn, bạn đang than thở vì một chút khó khăn, hay sẽ đứng dậy như một vị vua? | Nhân nhìn thẳng màn hình. |
| 20 | Đừng để số phận quyết định bạn. Hãy để bản lĩnh của bạn quyết định số phận. | Nhân nắm tay giơ lên (cheer); vương miện vàng sáng phía sau. |
| 21 | [warmly] Nếu bạn sẵn sàng đi đến cùng vì mục tiêu của mình, để lại một bình luận nhé, và bấm theo dõi Bàn Lịch Sử! | Nhân vẫy tay, nháy mắt; biểu tượng bình luận và nút theo dõi. |
| — | Thẻ kết: dùng lại `bon-duc/giong/loi-chao.mp3`. | Thẻ kết của kênh. |

## Nguồn của các chi tiết mới

Đã đối chiếu Wikipedia tiếng Anh ngày 18/12/2026, xem `nghien-cuu.md`:
- William xứ Tyre và chuyện cấu véo, nước mắt.
- Saladin vào Damascus năm 1174.
- Trận Montgisard: lui vào Ascalon, phá vây cùng hiệp sĩ dòng Đền đi men bờ biển, Saladin chạy bằng lạc đà.
- Trận Marj Ayyun năm 1179: một hiệp sĩ đưa ông chạy thoát.
- Kerak năm 1183: đám cưới trong lúc bị vây, ông có lẽ được khiêng bằng cáng.

## Còn chờ

- Đã thu giọng (19/12/2026), chủ kênh duyệt hình "Duyệt, thu giọng". Giang, Eleven v4, Stability 25%, Similarity 75%, tài khoản thứ hai. Một lần bấm tạo ra hai bản, tốn 2.310 lượt (còn 3.227); trước đó một lần thu lời bản 5 (1.785 lượt) đã bỏ. Bản a `giong/giang-a.mp3` (2:16), bản b `giong/giang-b.mp3` (2:13). Máy nghe (faster-whisper medium và small, cắt từng đoạn): bản a đọc "mẹ chú rể" nghe thành "nạy/nệ chú rể"; bản b rõ chữ "mẹ", nhưng "tòa tháp" nghe hơi thành "tòa thát", "như không hề thấy gì" một mô hình nghe thành "nhưng". Chọn bản b (`giong/loi-nhan.mp3`, mốc chữ `giong/loi-nhan-tu.json`). Nhạc nền: "Eyes of Glory" (Aakash Gandhi, không bản quyền, `D:/ban-lich-su/_chung/nhac-nen`). Xuất: `python render.py --giong giong/loi-nhan.mp3 --tu giong/loi-nhan-tu.json --loi-chao giong/loi-chao.mp3 --nhac "D:/ban-lich-su/_chung/nhac-nen/Aakash_Gandhi_-_Eyes_of_Glory.mp3" --out video/baldwin-iv-v1.mp4`.
- Chủ kênh duyệt lời bản 6 (19/12/2026, "Duyệt, dựng"). Bản nháp không lời: `video/ban-nhap-6-khong-loi.mp4` (2:45, bản xem nhanh `-xem-nhanh.mp4`). Chờ chủ kênh duyệt hình rồi thu giọng Giang. Lời gửi ElevenLabs bản 6: `loi-nhan-elevenlabs.txt`. Tài khoản thứ hai còn 5.537 lượt; mỗi lần bấm tạo ra hai bản, chỉ tính lượt một bản. Lấy tệp: phát lại từ mục Lịch sử thì thẻ audio có data URL mp3, gửi về `nhan_giong.py` (cổng 8766).
