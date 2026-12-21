# Đoạn kết LIVE gắn cuối video Nguyễn Chí Thanh (nhiệm vụ TikTok "Hướng dẫn người mới phát LIVE lần đầu")

> Bản nháp 4 (18/12/2026), chờ chủ kênh duyệt lời.
>
> Chủ kênh đổi ý (18/12/2026): không làm video riêng nữa. Gắn một đoạn LIVE ngắn vào cuối video Đại tướng Nguyễn Chí Thanh (`shorts/nguyen-chi-thanh/`, chủ kênh cập nhật tối 18/12 ở session "Bác Hồ v2"). Nội dung chỉ là hướng dẫn người xem nhấn "Phát LIVE" và ủng hộ kênh. Bỏ hết chuyện sợ vắng người, nói vấp.
>
> Lưu ý đã báo chủ kênh:
> - TikTok loại video Bao Công vì "không lấy tính năng LIVE làm trọng tâm chính". Video Nguyễn Chí Thanh vẫn là video lịch sử, đoạn LIVE chỉ vài giây ở cuối, nên dễ bị loại lại.
> - Liên kết "Phát LIVE" mở buổi LIVE của chính người xem, không giúp gì cho kênh. Vì vậy lời tách riêng: nhấn "Phát LIVE" để tự thử LIVE, còn ủng hộ kênh thì bấm theo dõi.
>
> Người nói: Nhân (người dẫn của tập Nguyễn Chí Thanh), giọng Giang. Dài khoảng 9 giây, đặt sau thẻ kết ("Mình là Nhân, cảm ơn bạn đã xem hết video…").

> Tìm hiểu thêm (18/12/2026, chỉ có bài người dùng tự viết, không có tài liệu chính thức của TikTok):
> - Liên kết "Phát LIVE" do người đăng tự gắn: trước khi đăng, chọn "Thêm liên kết" rồi chọn "Phát LIVE" (bản tiếng Anh là "Add link" → "GO LIVE"). Nhiệm vụ có nút "Tạo" làm sẵn bước này. Có vẻ gắn liên kết thì không cần TikTok duyệt, còn việc duyệt chỉ để tính thưởng. Điều này chưa xác nhận được.
> - Ở Mỹ, một số bài nói tiền thưởng tính theo số lần bấm liên kết. Trang nhiệm vụ của chủ kênh ghi tính theo lượt xem (10.402 đồng mỗi 1.000 lượt).
> - Có điều kiện để được LIVE: thường cần 1.000 người theo dõi trở lên (kênh đã có).
> - Video mẫu tiếng Việt được gắn thẻ nhiệm vụ đều nói về LIVE từ đầu đến cuối, ví dụ "Hướng dẫn Phát Live cho người mới".
> - Nguồn: https://www.lemon8-app.com/@itsmoya87/7548987189271839262 , https://www.lemon8-app.com/@ohshes.kat/7550046087790199327 , https://www.tiktok.com/@thanhngachiase/video/7628060455956663573 , https://ai-hay.vn/cach-live-lam-nhiem-vu-lan-dau-tren-tiktok-pN1UmIw31ie
>
> Hình đã dựng (bản nháp không lời): `video.html` (cảnh), `render.py` (xuất). Ra `video/doan-ket-live-nhap.mp4`, dài 12,1 giây, mốc lời ước tính. Nền giống thẻ kết tập Nguyễn Chí Thanh. Có giọng thì chạy `python render.py --giong <tệp> --cap <mốc phụ đề>`.
>
> Cách ghép vào cuối video Nguyễn Chí Thanh: dùng crossfade 0,4 giây (nền hai đoạn giống nhau), ví dụ `ffmpeg -i nct.mp4 -i doan-ket-live.mp4 -filter_complex "[0:v][1:v]xfade=transition=fade:duration=0.4:offset=<độ dài nct - 0.4>[v];[0:a][1:a]acrossfade=d=0.4[a]" -map "[v]" -map "[a]" ...`. Video có nhạc thì nhạc nền cần kéo dài thêm cho đoạn kết.

> Tạm dừng thu giọng (18/12/2026): chủ kênh duyệt rồi hỏi lại. (1) Chủ kênh chưa chắc video có liên kết "Phát LIVE" không. Cách kiểm: mở video Bao Công đã đăng qua nút "Tạo" của nhiệm vụ, xem có liên kết "Phát LIVE" phía trên phần mô tả không. (2) Chủ kênh muốn đổi lời thành "nhấp vào đó để ủng hộ kênh". Đã báo: nhiệm vụ này tính thưởng theo lượt xem, còn liên kết thì mở buổi LIVE của chính người xem, nên nói bấm vào để ủng hộ kênh là không đúng. (3) Ảnh đại diện kênh không phải cuốn sách: chờ chủ kênh gửi ảnh. Trong máy chỉ có `D:/ban-lich-su/_chung/kenh-youtube/avatar-sa-ban-su.png` (người cưỡi ngựa cầm cờ, của kênh "Sa Bàn Sử"), chưa biết có phải ảnh đại diện TikTok không. Chưa bấm tạo giọng, chưa tốn lượt.

> Đã thu giọng (18/12/2026): chủ kênh bảo bỏ chuyện kiểm tra video Bao Công, làm luôn cho video Nguyễn Chí Thanh tối nay. Lời giữ như bản đã duyệt. Vòng tròn theo dõi đổi từ hình cuốn sách sang chữ "BÀN LỊCH SỬ / @banlichsu", vì chủ kênh nói ảnh đại diện kênh không phải cuốn sách. Giọng Giang, Eleven v4, Stability 25%, Similarity 75%, tài khoản thứ hai (188 lượt, trước đó còn 7.510). Hai bản: `giong/giang-a.mp3` (9,8 giây) và `giong/giang-b.mp3` (10,0 giây). Máy nghe (faster-whisper medium, `nhan_dang.py`): bản a đúng từng chữ, "LIVE" đọc kiểu tiếng Anh; bản b nghe thành "bà lịch sử" và ngắt sau "liên kết". Chọn bản a (`giong/loi-nhan.mp3`). Mốc phụ đề `giong/cap-a.json`. Xuất: `python render.py --giong giong/loi-nhan.mp3 --dat 0.5 --cap giong/cap-a.json --out video/doan-ket-live.mp4`. Khi đăng qua nút "Tạo", xem màn hình đăng có dòng liên kết "Phát LIVE" thì video mới có liên kết như lời nói.

> Sửa hình (18/12/2026), chủ kênh xem bản có giọng:
> - "Tay lỗi": tay Nhân giơ cao mà gậy chĩa xuống. Đã hạ tay (`armB` tự đặt) để cầm gậy chỉ chéo xuống.
> - Chủ kênh muốn màn hình điện thoại "sát với TikTok". Đã vẽ lại theo hình minh họa trong trang nhiệm vụ: một video đang xem (chữ "Dành cho bạn" ở trên, cột nút tròn bên phải có ảnh kênh, tim, bình luận, lưu, chia sẻ, đĩa nhạc), thẻ liên kết "Phát LIVE" (nền trắng, ô hồng có máy quay trắng, chữ đen) nằm ngay trên tên kênh và mô tả, thanh nút ở đáy. Bấm vào thẻ thì màn hình chuyển sang LIVE: thẻ LIVE hồng, số người xem, ô bình luận, tim bay. Màu hồng TikTok chỉ dùng cho mấy chi tiết nhỏ của giao diện. Không vẽ logo TikTok.

## Lời (Nhân)

1. Bạn đã thử LIVE bao giờ chưa? Nhấn vào liên kết "Phát LIVE" ngay trên video này để bắt đầu buổi LIVE đầu tiên của bạn.
2. Và đừng quên bấm theo dõi để ủng hộ Bàn Lịch Sử nhé!

## Hình

- Câu 1: Nhân chỉ tay xuống. Huy hiệu "LIVE" vàng kim (luật kênh không dùng màu đỏ). Mũi tên vàng nhún nhảy chỉ xuống chỗ liên kết hiện trên video (góc dưới bên trái, phía trên phần mô tả).
- Câu 2: nút theo dõi hình dấu cộng, Nhân vẫy tay.

---

# (Bản 3, giữ để tra)

> Bản nháp 3 (18/12/2026), chờ chủ kênh duyệt lời.
>
> Chủ kênh cho biết chưa LIVE lần nào, nên bỏ chuyện buổi LIVE đầu bịa ở bản 2. Bản 3 kể đúng sự thật: kênh chưa LIVE, hôm nay làm bước đầu tiên, và rủ người xem cùng thử. Vẫn bám ba nguyên tắc của nhiệm vụ (xem ghi chú bản 2 bên dưới): bước đầu tiên và điều khiến không bỏ cuộc, dẫn người xem nhấn "Phát LIVE", tiếng Việt.
>
> Không cần LIVE trước khi đăng: nguyên tắc nhiệm vụ không đòi đã từng LIVE, chỉ đòi video nói về LIVE và dẫn người xem nhấn "Phát LIVE". Câu 4 nói "sắp tới mình sẽ" (chủ kênh hỏi lại ngày 18/12/2026, chỉ muốn được duyệt, chưa định LIVE). Nếu sau này có LIVE thật, có thể chèn 5–10 giây cảnh LIVE vào sau câu 4.
>
> Nhiệm vụ hết hạn 21/12/2026. Đăng qua nút "Tạo" trong trang nhiệm vụ để video có liên kết "Phát LIVE".
>
> Giọng: Hoàng, giọng Giang (ElevenLabs). Dài khoảng 40 giây.

## Lời (Hoàng)

1. Chào bạn, mình là Hoàng của Bàn Lịch Sử. Nói thật nhé: mình chưa LIVE lần nào.
2. Kênh kể sử đã có hơn một nghìn bạn theo dõi, vậy mà nút "Phát LIVE" mình cứ để đó. Sợ vắng người, sợ nói vấp.
3. Điều khiến mình không bỏ cuộc: chuỗi "100 ngày, 100 nhân vật" mới đi được mấy ngày đầu. Đã hứa kể thì kể đến cùng, và LIVE là chỗ các bạn hỏi lại mình.
4. Nên mình quyết định làm bước đầu tiên: sắp tới mình sẽ bấm "Phát LIVE", kể một nhân vật, trả lời câu hỏi của các bạn.
5. Mình chuẩn bị ba điều. Một: chọn chuyện mình thích kể nhất. Hai: không cần đông, một người hỏi là đủ để nói tiếp. Ba: nói vấp thì cười, rồi kể tiếp.
6. Nếu bạn cũng chưa LIVE lần nào, mình cùng thử nhé. Nhấn vào liên kết "Phát LIVE" ngay trên video này.
7. Hẹn gặp bạn trong LIVE!

## Hình gợi ý

- 1: Hoàng ngồi trước điện thoại dựng trên giá, gãi đầu cười ngượng.
- 2: số "1.000+" nổi lên (lấy từ ảnh mừng 1k, `anh-mung-1k/`). Rồi cận nút "Phát LIVE" màu vàng kim (luật kênh không dùng màu đỏ): ngón tay Hoàng lơ lửng rồi rụt lại. Hai bong bóng lo: ghế trống, chữ "Ơ… ờ…".
- 3: dải "100 ngày, 100 nhân vật" với vài ô đầu đã sáng, các ô sau còn tối. Bong bóng câu hỏi bay lên.
- 4: Hoàng hít sâu, ngón tay ấn nút, huy hiệu "LIVE" vàng kim bật sáng. Nếu có cảnh LIVE thật thì chèn ở đây.
- 5: ba thẻ bật lần lượt: cuốn sách "CHUYỆN MÌNH THÍCH", một người "1 NGƯỜI LÀ ĐỦ", mặt cười "VẤP THÌ CƯỜI".
- 6: mũi tên vàng chỉ xuống chỗ liên kết hiện trên video (góc dưới bên trái, phía trên phần mô tả). Hoàng chỉ tay xuống.
- 7: Hoàng vẫy tay, huy hiệu "LIVE".

## Mô tả khi đăng (nháp)

Kênh kể sử hơn 1.000 người theo dõi mà chưa LIVE lần nào. Sắp tới mình sẽ thử. Bạn chưa LIVE bao giờ thì nhấn "Phát LIVE" trên video này, mình cùng làm bước đầu tiên nhé. #LIVEIncentiveProgram #MyLIVEJourney #PaidPartnership

---

# (Bản 2, giữ để tra)

> Bản nháp 2 (18/12/2026), chờ chủ kênh duyệt lời và kể chuyện LIVE thật.
>
> Bản 1 sai hướng: bản 1 mời người xem vào LIVE của kênh. Nhiệm vụ lại muốn mình rủ người xem tự phát LIVE lần đầu. Chủ kênh gửi ảnh trang nhiệm vụ ngày 18/12/2026:
> - Tên: "Hướng dẫn người mới phát LIVE lần đầu", diễn ra 14/12 đến 21/12 (năm 2026).
> - Thưởng: 10.402 đồng cho mỗi 1.000 lượt xem, tối đa 260.050 đồng mỗi video. Quỹ 52.010.000 đồng.
> - Nguyên tắc 1: chia sẻ bước đầu tiên của bạn và điều khiến bạn không bỏ cuộc. Nếu đã bắt đầu hành trình LIVE thì kể trải nghiệm, từ lúc đầu tiên tới những cột mốc đã đạt.
> - Nguyên tắc 2: dẫn người xem nhấn vào liên kết "Phát LIVE".
> - Nguyên tắc 3: làm video bằng tiếng Anh hoặc tiếng Việt.
> - Video thịnh hành trong nhiệm vụ đều là người thật quay chính mình hoặc cắt từ buổi LIVE.
> - Hai video Bao Công đã nộp vào nhiệm vụ này (ngày 18/12) đều bị loại.
>
> Đăng qua nút "Tạo" trong trang nhiệm vụ để video có liên kết "Phát LIVE".
>
> Câu 2–3 phải là chuyện thật của chủ kênh. Chữ trong ngoặc vuông là ví dụ, thay bằng chuyện thật. Nếu chủ kênh chưa LIVE lần nào thì phải LIVE trước, rồi mới kể được (nhiệm vụ hết hạn 21/12).
>
> Giọng: Hoàng, giọng Giang (ElevenLabs). Dài khoảng 35 giây.
>
> Nên có cảnh LIVE thật: 5–10 giây quay màn hình buổi LIVE của kênh, chèn sau câu 2.

## Lời (Hoàng)

1. Chào bạn, mình là Hoàng của Bàn Lịch Sử. Bạn đã bao giờ ngại bấm "Phát LIVE" chưa?
2. Buổi LIVE đầu tiên của mình [chỉ có năm người xem. Mình kể chuyện Bao Công mà nói vấp liên tục].
3. Điều giữ mình lại: [có một bạn hỏi "Bao Công có ba lưỡi đao thật không?"]. Lúc đó mình hiểu, người xem không cần mình nói hay. Họ cần có người để hỏi.
4. Nếu bạn cũng sắp LIVE lần đầu, nhớ ba điều. Một: chọn chuyện bạn thích kể nhất.
5. Hai: không cần đông người, một người hỏi là đủ để nói tiếp. Ba: nói vấp thì cười, rồi kể tiếp.
6. Nhấn vào liên kết "Phát LIVE" ngay trên video này, thử buổi LIVE đầu tiên của bạn.
7. Hẹn gặp bạn trong LIVE nhé!

## Hình gợi ý

- 1: Hoàng ngồi trước điện thoại dựng trên giá, ngón tay lơ lửng trên nút "Phát LIVE" rồi rụt lại. Nút vẽ màu vàng kim (luật kênh không dùng màu đỏ).
- 2: màn hình điện thoại có số người xem "5", Hoàng toát mồ hôi. Nếu có cảnh quay LIVE thật thì chèn ở đây.
- 3: bong bóng bình luận hiện câu hỏi, Hoàng sáng mắt, bóng đèn bật.
- 4–5: ba thẻ bật lần lượt: cuốn sách "CHUYỆN BẠN THÍCH", hình một người "1 NGƯỜI LÀ ĐỦ", mặt cười "VẤP THÌ CƯỜI".
- 6: mũi tên vàng chỉ xuống chỗ liên kết hiện trên video (góc dưới bên trái, phía trên phần mô tả). Hoàng chỉ tay xuống.
- 7: Hoàng vẫy tay, huy hiệu "LIVE" màu vàng kim.

## Mô tả khi đăng (nháp)

Lần đầu LIVE mình [chỉ có 5 người xem]. Bạn thử LIVE lần đầu chưa? Nhấn "Phát LIVE" ngay trên video này nhé. #LIVEIncentiveProgram #MyLIVEJourney #PaidPartnership

Ghi chú: ảnh trang nhiệm vụ không ghi thẻ bắt buộc. Ba thẻ trên lấy từ video bị loại (có lẽ app tự thêm khi bấm "Tạo").

---

# (Bản 1, giữ để tra)

> Bản nháp 1 (18/12/2026), chờ chủ kênh duyệt lời.
>
> Vì sao làm video này: video Bao Công gắn thẻ `#LIVEIncentiveProgram #MyLIVEJourney #PaidPartnership` bị loại khỏi nhiệm vụ. TikTok ghi lý do là video không lấy tính năng LIVE làm trọng tâm. Video này phải nói về LIVE của kênh từ đầu đến cuối.
>
> Chưa biết, cần chủ kênh cho biết:
> - Yêu cầu của nhiệm vụ: ảnh chụp trang nhiệm vụ trong app (độ dài, thẻ bắt buộc, có cần cảnh quay LIVE thật không).
> - Kênh đã LIVE lần nào chưa, và giờ LIVE (điền vào chỗ [GIỜ LIVE]).
> - Ai lên LIVE: chủ kênh tự nói hay chỉ phát hình. Lời trong video hứa "bạn hỏi, mình đáp", nên người lên LIVE phải trả lời được câu hỏi thật.
>
> Giọng: Hoàng, giọng Giang (ElevenLabs). Dài khoảng 25–30 giây. Lời đọc khoảng 450 ký tự.
>
> Video chỉ đăng TikTok nên được nhắc LIVE; không nhắc tên nền tảng khác.

## Lời (Hoàng)

1. Chào bạn, mình là Hoàng của Bàn Lịch Sử.
2. Cảm ơn hơn một nghìn bạn đã theo dõi kênh.
3. Mỗi video hai phút, mình kể được một nhân vật, nhưng chưa hỏi đáp được với nhau.
4. Nên Bàn Lịch Sử sẽ lên LIVE, [GIỜ LIVE].
5. Trong LIVE, bạn chọn nhân vật tiếp theo cho chuỗi "100 ngày, 100 nhân vật".
6. Bạn hỏi, mình đáp: chuyện nào là sử thật, chuyện nào chỉ có trong phim.
7. Bấm theo dõi để được báo khi kênh lên LIVE. Hẹn gặp bạn trong LIVE nhé!

## Hình gợi ý

- 1: Hoàng vẫy tay, nền bàn gỗ của kênh.
- 2: số "1.000" bay lên kèm hoa giấy (lấy từ ảnh mừng 1k, `anh-mung-1k/`).
- 3: Hoàng cầm cuốn sử, bong bóng chat trống bay qua rồi tắt.
- 4: huy hiệu "LIVE" màu vàng kim nhấp nháy (không dùng màu đỏ), đồng hồ hiện giờ LIVE.
- 5: ba thẻ nhân vật úp mặt, thanh bình chọn chạy lên, một thẻ lật ra dấu "?".
- 6: bong bóng chat có câu hỏi mẫu như "Bao Công có ba lưỡi đao thật không?". Hoàng chỉ tay: một bên dấu đúng "SỬ", một bên cuộn phim "PHIM".
- 7: Hoàng chỉ vào nút theo dõi hình chiếc chuông, huy hiệu "LIVE" và chữ giờ LIVE ở giữa màn hình.

Nếu kênh đã LIVE thật: chèn 5–10 giây quay màn hình buổi LIVE vào trước câu 7. Video có cảnh LIVE thật thì dễ được duyệt hơn.

## Mô tả khi đăng (nháp)

Bàn Lịch Sử lên LIVE [GIỜ LIVE]: bạn chọn nhân vật tiếp theo, bạn hỏi, mình đáp. #LIVEIncentiveProgram #MyLIVEJourney #PaidPartnership #lichsuvietnam

Thẻ lấy theo video bị loại; đổi theo đúng thẻ trang nhiệm vụ yêu cầu.
