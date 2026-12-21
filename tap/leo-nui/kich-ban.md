# Kịch bản Short · "Học cái tốt thì khó, học cái xấu thì dễ"

> Bản nháp 2 (16/12/2026): đã có giọng Bác từ clip chủ kênh gửi (`giong/loi-bac.mp3`, 15,4 giây); thêm kết luận của Nhân, cuối video Nhân đọc lại câu trích (17/12/2026 chủ kênh dặn không phát lại clip Bác lần hai); nhân vật dùng gói `nguoi.js` (mỗi người một gương mặt, chớp mắt). Bản nháp: `video/ban-nhap-2-giong-bac.mp4` (chỉ có giọng Bác, chưa có giọng Nhân). Lời và mốc trong `video.html` (mảng CAP).
> Bản 1 có giọng (17/12/2026): giọng Giang thu ngày 17/12 (`giong/loi-nhan-goc-v1.mp3`), câu 10 thu lại riêng (`giong/cau-pho-v1.mp3`) vì chủ kênh thấy câu cũ "Bác kể vài cái nhỏ" khó hiểu; ghép bằng `ghep_giong.py` thành `giong/loi-nhan-ghep.wav` (Nhân + clip Bác + Nhân). Video: `video/hoc-cai-tot-v1.mp4` và `-co-nhac.mp4`.
> Bản 2 (17/12/2026): chủ kênh thấy câu phở chưa giải thích hết, nên thêm 3 câu 11–13 theo đúng ý bài nói (tham ăn ngon, tham mua đồ xa hoa; lấy của công hoặc nhận quà của kẻ buôn lậu; "đạn bọc đường"), thu riêng ở `giong/doan-dan-boc-duong-v1.mp3`. Video: `video/hoc-cai-tot-v2.mp4` và `-co-nhac.mp4` (bản 1 giữ để so).
> Ảnh bìa (17/12/2026): 3 phương án `video/anh-bia-1.jpg` (LEO CẢ NGÀY / RƠI 1 GIÂY), `-2` (THỨ NÀY / NGUY HIỂM HƠN BOM ĐẠN?), `-3` (BÁC DẶN GÌ / TRƯỚC NGÀY VỀ HÀ NỘI?); vẽ trong `anh-bia.js`, chụp bằng `python -I chup_anh_bia.py`. Chờ chủ kênh chọn.
> Bản 3 (17/12/2026): chủ kênh thấy chưa rõ vì sao năm 1954 bộ đội về Hà Nội, nên thay câu dẫn bằng 2 câu bối cảnh (Điện Biên Phủ, Hiệp định Giơ-ne-vơ, ngày 5/9/1954), thu ở `giong/doan-boi-canh-v1.mp3`; bỏ 2 câu cũ "Đó là ngày 5 tháng 9 năm 1954. Bộ đội, công an, cán bộ chuẩn bị vào tiếp quản Thủ đô." vì trùng ý. Nhạc nền đổi sang nhạc Trăng khuyết (`giong/nhac-trang-khuyet.mp3`, -25 LUFS). Video: `video/hoc-cai-tot-v3.mp4` và `-co-nhac.mp4`.
> Nguồn: `nghien-cuu.md`.

## Thông tin chung

- Dọc 1080×1920, khoảng 82 giây phần chính + thẻ kết (ước tính; độ dài thật theo tệp giọng).
- **Lời Bác (câu 4–7):** giọng trong clip chủ kênh gửi. Câu 24–25 là lời Bác nhưng do Nhân đọc lại, chỉ hiện thẻ trích, không có nhãn clip. Trên hình: nhãn "TIẾNG ĐỌC TỪ CLIP THAM CHIẾU · Nói chuyện với bộ đội, công an và cán bộ trước khi vào tiếp quản Thủ đô · Chủ tịch Hồ Chí Minh · 5/9/1954" như tập Bốn đức, và thẻ trích có chip xanh "CHỦ TỊCH HỒ CHÍ MINH", chữ trắng, câu đang đọc tô vàng. Lời Bác không lặp ở phụ đề.
- **Phần còn lại:** giọng Nhân (ElevenLabs Giang), mở đầu [storytelling].
- Người leo núi vẽ nghiêng (ba lô, gậy chống, bước theo nhịp), máy quay bám theo; cảnh người và nhà vẽ to.

## Lời và hình

| # | Lời | Hình |
|---|---|---|
| 0 | Leo lên đỉnh núi mất cả ngày. | Chiến sĩ leo đường mòn núi đá vôi, mặt trời đi ngang trời; chip "CẢ MỘT NGÀY". |
| 1 | Rơi xuống, chỉ cần một giây. | Lên tới đỉnh, trượt chân, đá lăn, máy lùi ra thấy vực; chip "MỘT GIÂY". |
| 2 | Năm 1954, sau chiến thắng Điện Biên Phủ, Hiệp định Giơ-ne-vơ buộc quân Pháp rút khỏi miền Bắc. | Bộ đội vẫy tay quanh nóc hầm, cờ đỏ sao vàng, chip "7/5/1954 · ĐIỆN BIÊN PHỦ"; rồi tờ hiệp định bật lên, đoàn xe chở lính Pháp (cờ ba màu) chạy khỏi khung, chip "21/7/1954 · HIỆP ĐỊNH GIƠ-NE-VƠ". |
| 3 | Ngày 5 tháng 9 năm 1954, trước khi vào tiếp quản Thủ đô, Chủ tịch Hồ Chí Minh dặn bộ đội, công an và cán bộ: | Bác đứng nói, hàng bộ đội nhìn từ sau lưng; chip "5/9/1954". |
| 4–7 | (giọng Bác) Học cái tốt thì khó, ví như người ta leo núi, phải vất vả, khó nhọc mới lên đến đỉnh. Học cái xấu thì dễ, như ở trên đỉnh núi trượt chân một cái là nhào xuống vực sâu. | Người leo lên đỉnh, cắm cờ; tới "trượt chân" thì rơi xuống vực. Thẻ trích hiện từng câu. |
| 8 | Chín năm kháng chiến, họ ở rừng, ăn sắn, đi dép cao su. | Cận cảnh chiến sĩ cầm bát sắn, võng, tre; khúc sắn, dép cao su bật lên. |
| 9 | Về thành phố, cám dỗ đến từ những thứ rất nhỏ. Bác kể: phở ngon, đồng hồ, bút máy, xe đạp. | Phố Hà Nội, chiến sĩ tròn mắt; bát phở, đồng hồ, bút máy, xe đạp bật lên theo từng chữ. |
| 10 | Bác giải thích: bỏ thói quen tiết kiệm thì sẽ tham ăn ngon, tham mua đồ xa hoa. | Phố Hà Nội; dép cao su, khúc sắn trôi đi; bát phở chồng lên, đồng hồ, bút, xe đạp bật ra; người lính cười thèm. |
| 11 | Lương không đủ, người ta sẽ lấy của công, hoặc nhận chiếc đồng hồ, cây bút của kẻ buôn lậu để làm ngơ. | Người lính sau bàn: ví "LƯƠNG" xẹp, tay thò vào hòm "CỦA CÔNG"; rồi tay áo tối của kẻ buôn lậu đẩy đồng hồ, bút máy sang, người lính cười, úp tay lấy. |
| 12 | Bác gọi đó là "đạn bọc đường": nguy hiểm hơn bom đạn, vì nó hại mình mà mình không trông thấy. | Viên kẹo giấy sọc giữa nền tối, chip "ĐẠN BỌC ĐƯỜNG"; bom mờ rơi phía sau; tay với lấy, giấy kẹo mở ra là viên đạn, huy hiệu Nhân giật mình; giấy khép lại. |
| 13 | Vì sao cái tốt lại khó? | Nhân suy nghĩ, bong bóng "?". |
| 14 | Vì phải làm đi làm lại mỗi ngày, như từng bước chân lên dốc. | Cầu thang, dấu chân sáng dần từng bậc, bạn trẻ bước lên. |
| 15 | Còn cái xấu chỉ cần một lần dễ dãi: một lần tham, một lần lười. | Chồng xu và cái gối bật lên. |
| 16 | Chín năm rèn luyện, một cú trượt là mất hết. | Tháp 9 khối 1946–1954 dựng lên, vỏ chuối trượt vào, tháp đổ. |
| 17 | Ngày 10 tháng 10 năm 1954, họ về tiếp quản Thủ đô, mang theo lời dặn ấy. | Phố to, cờ dây, băng rôn "HOAN NGHÊNH QUÂN ĐỘI NHÂN DÂN", xe tải chở bộ đội, dân hai bên vẫy cờ. |
| 18 | Còn bạn? Ngọn núi của bạn là gì? | Nhân chỉ về phía người xem, dấu "?" trên đỉnh núi. |
| 19 | Dậy sớm, học đều, giữ lời hứa: leo từng bước, mất cả tháng. | Bạn học sinh leo núi; đồng hồ báo thức, quyển sách, tờ lời hứa bật lên. |
| 20 | Thức khuya lướt điện thoại, quay cóp một lần: trượt chân, chỉ một giây. | Phòng tối, điện thoại sáng, đồng hồ 02:00; bài kiểm tra có giấy quay cóp; trượt chân trên đỉnh. |
| 21 | Với mình, cái tốt như leo núi: chậm, nhưng mỗi bước là của mình. | Bạn học sinh leo tới đỉnh, cắm cờ; huy hiệu Nhân mỉm cười. |
| 22 | Cái xấu như con dốc trơn: chẳng cần cố, nó cũng kéo mình xuống. | Con dốc ướt bóng, bạn trẻ trượt dài; Nhân giảng. |
| 23 | Như Bác đã dặn: | Bạn trẻ đứng trên đỉnh, nhìn xuống vực. |
| 24–25 | (Nhân đọc lại lời Bác) Học cái xấu thì dễ, như ở trên đỉnh núi trượt chân một cái là nhào xuống vực sâu. | Máy lùi dần, thấy đỉnh núi và vực; thẻ trích có chip "CHỦ TỊCH HỒ CHÍ MINH". |
| Thẻ kết | Mình là Nhân, cảm ơn bạn đã xem hết video. Hẹn gặp lại bạn trên Bàn Lịch Sử nhé! | Mẫu Bốn đức, câu đúc kết "Học cái tốt thì khó, học cái xấu thì dễ." |

## Mốc giọng Bác (đo trên clip, khớp mốc chủ kênh ghi)

| Câu | Chủ kênh ghi | Đo được |
|---|---|---|
| Học cái tốt thì khó, | 0 – 1,0 | 0,00 – 1,20 |
| ví như người ta leo núi, | 2,0 – 4,0 | 2,08 – 4,68 |
| phải vất vả, khó nhọc mới lên đến đỉnh. | 4,7 – 7,4 | 4,78 – 8,30 |
| Học cái xấu thì dễ, | 8,4 – 9,8 | 8,40 – 10,02 |
| như ở trên đỉnh núi trượt chân một cái là nhào xuống vực sâu. | 10,8 – hết | 10,54 – 15,10 (chữ "trượt" ở 12,16) |

## Còn chờ

1. Chủ kênh nghe bản 3. Máy nhận dạng nghe chữ "chiếc" trong câu 12 thành "trước", và chữ "dặn" (giây 7,6 và 67,4 của tệp giọng gốc) thành "dạng"/"dạ"; tập Vị khách cũng bị như vậy mà giọng thật đúng, nhưng cần tai người nghe lại.
2. Dựng lại: đứng trong `giong/` chạy `python ../ghep_giong.py`, rồi về thư mục tập chạy `python render.py --giong giong/loi-nhan-ghep.wav --tu giong/loi-nhan-ghep-tu.json --loi-chao giong/loi-chao.mp3 --nhac giong/nhac-trang-khuyet.mp3 --nhac-lufs -25 --out video/hoc-cai-tot-v3.mp4`.
3. Nhạc mới có lời (`giong/nhac-moi-co-loi.mp3`, chủ kênh gửi, 59,85 giây, bản gốc rất to: -7 LUFS): `video/hoc-cai-tot-v3-nhac-moi.mp4`, chủ kênh chốt mức -14,2 dB ngày 17/12/2026 ("oke clear cái đó"). Bản có nhạc Trăng khuyết vẫn giữ để so. Ghép thẳng bằng ffmpeg lên `video/hoc-cai-tot-v3.mp4`, không qua `render.py`. Cách ghép: cắt bớt dải giọng hát (-6 dB quanh 3 kHz, -3 dB quanh 1,2 kHz); hạ -14,2 dB (khoảng -22 LUFS; lúc đầu -17,2 dB, chủ kênh xin to thêm chút); nối bài 3 lần, mỗi chỗ nối hòa 2 giây; nhạc tự nhỏ khi có giọng đọc (threshold 0.03, ratio 4, release 500 ms); tắt dần 2,5 giây cuối. Kết quả đo được: lúc Nhân nói, giọng to hơn nhạc trung vị 20,8 dB (nhạc Trăng khuyết là 17,3 dB); cả bản -13,8 LUFS. Máy nhận dạng nghe bản trộn vẫn đủ 358 chữ như bản giọng riêng.
