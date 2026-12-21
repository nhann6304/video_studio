# Kịch bản Short · "Kẻ địch khó đánh nhất" (giặc trong nội bộ)

> Bản 3 (13/12/2026), chủ kênh đã duyệt hướng làm. So với bản 2:
> - Câu mở bài mới: "Lý thắng Tống, Trần thắng Nguyên, Lê thắng Minh. Vậy mà…"
> - Thêm ý thời nay: tin giả gây chia rẽ, có Con Tin Giả.
> - Bài học thành bốn điều.
> Nối tiếp tập "Bốn đức" (đang lên xu hướng). Bài học số 1 gọi lại câu "có kiệm mới liêm được" của tập trước.

> **Bản 5 (13/12/2026, theo góp ý chủ kênh, đã dựng):** mở bằng vụ Trần Dụ Châu để gây tò mò ngay giây đầu; bỏ câu Lý–Trần–Lê và câu "Súng gươm mà còn dễ?…".
> - Móc câu (giọng mới `moc-1`): "Năm 1950, một ông giám đốc bị tuyên án tử hình. Đơn xin giảm án gửi lên Bác Hồ. Và Bác bác đơn. Ông đã làm gì?"
> - Sau đó: kể vụ án (tới "…viết thư tố cáo gửi Bác.") → "Tháng 2 năm 1953, Chủ tịch Hồ Chí Minh nói:" + lời Bác → "Đau xót, vì giặc ấy là người mình…" → phần còn lại như bản 4.
> - Giọng: `ghep_giong3.py` → `giong/loi-nhan.wav`.

> **Bản 4 (13/12/2026, theo góp ý chủ kênh, đã dựng):**
> - Bỏ câu hỏi cuối "Bạn đang thua con giặc nào?".
> - Ý tin giả dời xuống làm lời kết, ngay sau chuyện cháu Chiến, thành lời khuyên giới trẻ chắt lọc thông tin.
> - Bài kiểm tra còn 3 câu (quỹ lớp, bạn gian lận, được khen). Bài học còn 3 điều: KIỆM, NÓI THẬT, CANH MỖI NGÀY.
> - Chuyện cháu Chiến dừng ở câu Bác: "Bác chỉ muốn các cháu được học hành, lớn lên xây dựng đất nước."
> - Lời kết mới: "Ngày nay, giặc không cần súng gươm. Một tin giả, một lời xuyên tạc, cũng đủ kéo người trẻ lệch hướng, làm phai đạo đức, mất niềm tin vào đất nước. Ngày xưa giặc ngồi trong kho, giờ giặc nằm ngay trong điện thoại. Nên trước khi tin, hãy kiểm chứng. Trước khi chia sẻ, hãy nghĩ. Học hành, xây dựng, và giữ một cái đầu tỉnh táo. Đó là trận của thế hệ chúng ta."
> - Giọng: `ghep_giong2.py` ghép bản chính `giang-ban-1`, đoạn `chien-1` và đoạn kết `ket-1` thành `giong/loi-nhan.wav`.
> - Các mục 2.7b, 2.8 (bốn điều) và 2.9 (câu hỏi cuối) bên dưới là của bản 3, đã thay bằng bố cục trên.

## Thông tin chung

- Dạng: Short dọc 9:16, khoảng 125 giây (đo lại sau khi có giọng).
- Giọng thu một tệp liền: mở bài, lời Bác (Nhân đọc chậm, có nhãn TRÍCH), phần kể.
- Khuôn dựng: như tập Bốn đức (`shorts/bon-duc/`): video.html + render.py + khop_giong.py, khớp giọng bằng mốc từng chữ.
- Giọng Nhân: ElevenLabs "Giang - Northern female Narrator", Eleven v4, Stability 25%, Similarity 75%, có thẻ cảm xúc.
- Phụ đề vàng, cả câu, căn giữa ngang, không tô từng chữ.
- Màu tự nhiên, không tông đỏ, ít chữ trên hình.
- Xuất 2 bản: không nhạc và có nhạc.
- Thẻ kết dùng lại `bon-duc/giong/loi-chao.mp3`.

### Cách làm cho vui mà vẫn có bài học

- **Bốn "con giặc" nhỏ làm linh vật.** Bốn con vật xám tròn, mặt hài, mỗi con một tật:
  - Con Tham: ôm túi tiền.
  - Con Bao Che: lấy tay bịt miệng người khác.
  - Con Tự Mãn: đội vương miện giấy.
  - Con Tin Giả: cầm điện thoại có dấu "!!".
  Chúng nhảy ra từ người, lẩn trốn, bị Nhân chỉ gậy bắt. Không có chữ dài, chỉ tên con trên bụng.
- **Nhân nhiều biểu cảm.** Ủa, há miệng, ôm trán, nháy mắt, dùng bộ biểu cảm có sẵn trong thư viện nhân vật.
- **Bài kiểm tra "giặc có trong bạn không?"** Ba tình huống đời thường như quỹ lớp, bạn thân gian lận, được khen. Người xem tự thấy mình trong đó.
- **Câu hỏi cuối mời bình luận:** "Bạn đang thua con giặc nào?"
- **Chỗ phải nghiêm:** vụ án năm 1950 có án tử hình. Đoạn này Nhân nghiêm mặt, không đùa. Không vẽ ông Châu thành con vật; ông chỉ là một bóng người không rõ mặt.

## Nguyên văn câu nói

> "Việc tranh đấu với kẻ địch ở tiền tuyến bằng súng, bằng gươm còn dễ, nhưng việc tranh đấu với kẻ địch trong người, trong nội bộ, trong tinh thần, là một khó khăn, đau xót."
>
> Bài nói chuyện trong buổi khai mạc lớp chỉnh huấn cán bộ Đảng, dân, chính ở cơ quan trung ương, 6/2/1953. Hồ Chí Minh Toàn tập, tập 7, tr. 36 (theo trang sách chủ kênh gửi).

---

## MỞ ĐẦU · Móc câu (0 – 8 giây)

### 0.1 · Ba trận thắng giặc phương Bắc (0 – 4)
Hình: Bản đồ Bắc Bộ có biên giới. Ba ngôi sao hiện theo lời: Lý · Như Nguyệt 1077, Trần · Bạch Đằng 1288, Lê · Chi Lăng 1427.
Lời (Nhân): Lý thắng Tống, Trần thắng Nguyên, Lê thắng Minh.

### 0.2 · Lán học (4 – 8)
Hình: Lán tre lớn, cán bộ đứng trước bảng đen "1953", Bác cầm tờ giấy đọc. Nhãn trên cùng: "TRÍCH BÀI NÓI CHUYỆN · KHAI MẠC LỚP CHỈNH HUẤN · Chủ tịch Hồ Chí Minh · 6/2/1953".
Lời: Vậy mà tháng 2 năm 1953, Chủ tịch Hồ Chí Minh nói:

## PHẦN 1 · LỜI BÁC (8 – 21 giây)

Người đọc: xem câu hỏi 1 cuối tệp. Đề xuất: Nhân đọc chậm, giọng trầm, nhãn "TRÍCH" giữ suốt đoạn. Đoạn này không đùa.

### 1.1 · Tiền tuyến (8,0 – 12,5)
Hình: Chiến hào, kẻ địch đứng rõ ở bên kia bãi cỏ.
Lời: Việc tranh đấu với kẻ địch ở tiền tuyến bằng súng, bằng gươm còn dễ,

### 1.2 · Trong người (12,5 – 15,0)
Hình: Máy quay xoay ngược về người lính. Trong túi áo anh, Con Tham ló đầu ra.
Lời: nhưng việc tranh đấu với kẻ địch trong người,

### 1.3 · Trong nội bộ (15,0 – 16,3)
Hình: Hai đồng đội ngồi cạnh nhau. Con Bao Che đứng giữa, bịt miệng một người.
Lời: trong nội bộ,

### 1.4 · Trong tinh thần (16,3 – 17,8)
Hình: Con Tự Mãn đội vương miện giấy, ngồi chễm chệ trên đầu một người.
Lời: trong tinh thần,

### 1.5 · Đau xót (17,8 – 21,0)
Hình: Ba con giặc lủi vào bóng tối. Ngọn đèn dầu leo lét. Giữ hình 0,8 giây.
Lời: là một khó khăn, đau xót.

## PHẦN 2 · NHÂN KỂ VÀ GIẢI THÍCH (21 – khoảng 104 giây)

### A. Câu hỏi

#### 2.1 · Giặc nào khó hơn? (21,0 – 29,0)
Hình: Nhân nghiêng đầu, mặt "ủa?". Rồi bấm ngón tay, tờ lịch lật về năm 1950.
Lời: Súng gươm mà còn dễ? Vậy giặc nào khó hơn? Năm 1950 có một vụ án trả lời.

### B. Chuyện có thật năm 1950 (Nhân nghiêm mặt)

#### 2.2 · Người giữ kho (29,0 – 38,0)
Hình:
- Kho quân nhu: bao gạo, áo trấn thủ.
- Một bóng người mặc áo dạ, không rõ mặt, nhét tiền vào cặp.
- Chia đôi màn hình: bên kia, bộ đội ăn cơm nắm dưới mưa.

Lời: Ông Trần Dụ Châu, Giám đốc Nha Quân nhu, người giữ cái ăn cái mặc cho bộ đội, lại biển thủ công quỹ, nhận hối lộ, sống xa hoa.

#### 2.3 · Nhà thơ bỏ về (38,0 – 45,5)
Hình:
- Bàn tiệc cưới đèn sáng, mâm cao cỗ đầy.
- Một người mặc áo the đứng dậy, đội nón, bỏ ra cửa. Nhân há miệng.
- Lá thư bay qua rừng về lán Bác.

Lời: Đám cưới ông làm chủ hôn linh đình tới mức nhà thơ Đoàn Phú Tứ bỏ về, viết thư tố cáo gửi Bác.

#### 2.4 · Bác bác đơn (45,5 – 50,0)
Hình:
- Bản đồ Bắc Bộ, có biên giới rõ. Chấm Thái Nguyên sáng lên, kèm "9/1950".
- Cận cảnh bàn tre: tờ đơn xin giảm án. Tay Bác đặt bút, gạt tờ đơn sang bên.

Lời: Toà án binh tuyên án tử hình. Xin giảm án, Bác bác đơn.

### C. Vì sao đau xót

#### 2.5 · Con sâu làm rầu nồi canh (50,0 – 58,5)
Hình:
- Một nồi canh lớn của đơn vị.
- Một con sâu nhỏ bò vào nồi. Cả đội lính cầm bát nhìn nhau, mặt méo.

Lời: Đau xót, vì giặc ấy là người mình. Nhưng một con sâu làm rầu nồi canh. Nể một người, thì bộ đội ngoài mặt trận phải chịu.

### D. Hoàn cảnh câu nói

#### 2.6 · Năm 1953 (58,5 – 71,5)
Hình:
- Bản đồ Bắc Bộ. Ba mốc thắng hiện lần lượt: Biên giới 1950, Hoà Bình 1951–1952, Tây Bắc 1952.
- Bản đồ tối lại. Ba con giặc thò đầu ra từ bên trong vùng căn cứ.
- Chuyển về lán học chỉnh huấn.

Lời: Năm 1953, ngoài mặt trận ta thắng liên tiếp. Nhưng bên trong, quan liêu, tham ô, lãng phí vẫn còn, thứ Bác gọi là giặc ở trong lòng. Nên mới có lớp chỉnh huấn này.

### E. Bài kiểm tra vui

#### 2.7 · Giặc có trong bạn không? (71,5 – 85,0)
Hình: Nhân cầm gậy chỉ như thầy giáo. Ba tình huống nhanh, mỗi tình huống một con giặc nhảy ra kèm tiếng "bụp":
- Một bạn học sinh cầm hộp quỹ lớp, tay run run. Con Tham nhảy ra.
- Hai bạn thân: một bạn chép bài, bạn kia quay đi huýt sáo. Con Bao Che nhảy ra.
- Một bạn được vỗ tay hai cái, đầu phồng to như bóng bay. Con Tự Mãn nhảy ra.

Lời: Giờ thử xem giặc có trong bạn không nhé. Cầm quỹ lớp mà tay ngứa ngứa? Giặc trong người. Thấy bạn thân gian lận mà im re? Giặc trong nội bộ. Được khen hai câu đã thấy mình vĩ đại? Giặc trong tinh thần.

### F. Bài học

#### 2.8 · Ba điều (85,0 – 95,0)
Hình: Nhân bắt từng con giặc bằng gậy, mỗi con biến thành một thẻ gỗ:
- KIỆM: gọi lại thẻ của tập Bốn đức.
- NÓI THẬT
- CANH MỖI NGÀY

Lời: Nên nhớ ba điều. Muốn liêm thì kiệm trước, vì xa hoa sinh ra tham. Thương người mình thì nói thật, đừng bao che. Và đừng nghĩ thắng một lần là xong.

### G. Kết và câu hỏi

#### 2.9 · Bạn đang thua con giặc nào? (95,0 – 103,5)
Hình:
- Ba con giặc đứng thành hàng, vẫy tay trêu.
- Nhân cận mặt, nheo một mắt, chỉ gậy về phía người xem.

Lời: Giặc ngoài, thắng một trận là xong. Giặc trong người, ngày nào cũng phải đánh. Bạn đang thua con giặc nào? Bình luận cho mình biết nhé.

#### 2.7b · Giặc thời nay (thêm ở bản 3)
Hình: Chip số 4. Điện thoại hiện "TIN NÓNG!!!", ngón tay bấm "CHIA SẺ". Đám đông bên dưới tách đôi, mặt giận, giữa có vết nứt. Con Tin Giả nhảy ra từ màn hình. Câu sau: khung "Ngày xưa" (kho quân nhu, bóng người) bên trái, khung "Bây giờ" (Con Tin Giả nằm trong điện thoại) bên phải.
Lời: Đọc tin giả chia rẽ mà vẫn bấm chia sẻ? Giặc thời nay đấy. Ngày xưa giặc ngồi trong kho, giờ giặc nằm ngay trong điện thoại.

#### 2.8 (bản 3) · Bốn điều
Hình: Nhân bắt từng con giặc, mỗi con thành một thẻ gỗ: KIỆM, NÓI THẬT, KIỂM CHỨNG, CANH MỖI NGÀY.
Lời: Nên nhớ bốn điều. Muốn liêm thì kiệm trước, vì xa hoa sinh ra tham. Thương người mình thì nói thật, đừng bao che. Tin nào gây chia rẽ, kiểm chứng rồi hãy chia sẻ. Và đừng nghĩ thắng một lần là xong.

#### 2.9b · Chuyện cháu Chiến (thêm ở bản 3, đặt trước câu hỏi cuối)
Hình: Làng du kích, luỹ tre, nhà tranh. Bác vẫy chào. Bé Chiến níu tay Bác, bong bóng "?". Bác mỉm cười, bong bóng ý nghĩ có quyển sách và toà nhà đang xây. Chuyển sang lớp học hôm nay: ba bạn học sinh, bốn con giặc bị đuổi chạy. Nhãn trên cùng: "Theo «Kể chuyện Bác Hồ», tập 5".
Lời: Sau khi Pháp rút khỏi Hà Nội, Bác về thăm một làng du kích. Một cậu bé tên Chiến níu tay Bác hỏi: Bác ơi, lớn lên cháu còn giặc để đánh không? Bác thơm lên trán cháu: Bác chỉ muốn các cháu được học hành, lớn lên xây dựng đất nước. Học hành, xây dựng, và thắng chính mình. Đó là trận của thế hệ chúng ta.
Giọng: thu riêng tệp `giong/chien-1.mp3`, `ghep_giong.py` chèn vào trước câu "Bạn đang thua con giặc nào?".

## THẺ KẾT (103,5 – khoảng 110 giây)

Hình: như tập Bốn đức.
- Nền tối, khung vàng, "BÀN LỊCH SỬ", "@banlichsu".
- Nhân vẫy tay và nháy mắt. Ba con giặc chui vào túi áo Nhân, Nhân kéo khoá lại.

Lời: dùng lại tệp cũ: "Mình là Nhân, cảm ơn bạn đã xem hết video. Hẹn gặp lại bạn trên Bàn Lịch Sử nhé!"

---

### Toàn bộ lời Nhân (bản 3, đã dán vào ElevenLabs thành một đoạn liền)

> [serious] Lý thắng Tống, Trần thắng Nguyên, Lê thắng Minh. [thoughtful] Vậy mà tháng 2 năm 1953, Chủ tịch Hồ Chí Minh nói: [slowly] Việc tranh đấu với kẻ địch ở tiền tuyến bằng súng, bằng gươm còn dễ, nhưng việc tranh đấu với kẻ địch trong người, trong nội bộ, trong tinh thần, là một khó khăn, đau xót. [curious] Súng gươm mà còn dễ? Vậy giặc nào khó hơn? Năm 1950 có một vụ án trả lời. [serious] Ông Trần Dụ Châu, Giám đốc Nha Quân nhu, người giữ cái ăn cái mặc cho bộ đội, lại biển thủ công quỹ, nhận hối lộ, sống xa hoa. Đám cưới ông làm chủ hôn linh đình tới mức nhà thơ Đoàn Phú Tứ bỏ về, viết thư tố cáo gửi Bác. Toà án binh tuyên án tử hình. Xin giảm án, Bác bác đơn. [softly] Đau xót, vì giặc ấy là người mình. [serious] Nhưng một con sâu làm rầu nồi canh. Nể một người, thì bộ đội ngoài mặt trận phải chịu. [thoughtful] Năm 1953, ngoài mặt trận ta thắng liên tiếp. Nhưng bên trong, quan liêu, tham ô, lãng phí vẫn còn, thứ Bác gọi là giặc ở trong lòng. Nên mới có lớp chỉnh huấn này. [playful] Giờ thử xem giặc có trong bạn không nhé. Cầm quỹ lớp mà tay ngứa ngứa? Giặc trong người. Thấy bạn thân gian lận mà im re? Giặc trong nội bộ. Được khen hai câu đã thấy mình vĩ đại? Giặc trong tinh thần. Đọc tin giả chia rẽ mà vẫn bấm chia sẻ? Giặc thời nay đấy. Ngày xưa giặc ngồi trong kho, giờ giặc nằm ngay trong điện thoại. [warmly] Nên nhớ bốn điều. Muốn liêm thì kiệm trước, vì xa hoa sinh ra tham. Thương người mình thì nói thật, đừng bao che. Tin nào gây chia rẽ, kiểm chứng rồi hãy chia sẻ. Và đừng nghĩ thắng một lần là xong. [thoughtful] Giặc ngoài, thắng một trận là xong. Giặc trong người, ngày nào cũng phải đánh. [playful] Bạn đang thua con giặc nào? Bình luận cho mình biết nhé.

Lưu ý ElevenLabs: xuống dòng sẽ tách thành khối riêng và chỉ khối đầu được đọc, nên dán thành một đoạn liền.

### Nguồn đã tra (13/12/2026)

- **Nguyên văn câu nói:** lấy từ trang sách chủ kênh gửi, dẫn Hồ Chí Minh Toàn tập, tập 7, tr. 36. Chưa tìm được toàn văn bài nói trên mạng để đối chiếu thêm.
- **Sự kiện 6/2/1953:**
  - Bác dự và nói chuyện tại lễ khai mạc lớp chỉnh huấn cán bộ đảng, dân, chính của các cơ quan trung ương.
  - Bác nêu mục đích chỉnh Đảng, ưu điểm và khuyết điểm của cán bộ.
  - Nguồn: biên niên trên pubhtml5, dẫn Toàn tập (bản 2011) tập 8, tr. 46.
- **"Giặc ở trong lòng":** bài "Thực hành tiết kiệm, chống tham ô, lãng phí, chống bệnh quan liêu", tháng 3/1952. Tạp chí Tòa án dẫn Toàn tập, tập 7, tr. 362.
- **Vụ Trần Dụ Châu:**
  - Ông là Giám đốc Nha Quân nhu.
  - Ngày 5/9/1950, Toà án binh tối cao mở phiên toà đặc biệt ở thị xã Thái Nguyên. Tòa tuyên án tử hình vì biển thủ công quỹ, nhận hối lộ, phá hoại kháng chiến.
  - Chủ tịch Hồ Chí Minh bác đơn xin giảm án.
  - Vụ việc lộ ra sau khi nhà thơ Đoàn Phú Tứ bỏ về từ một đám cưới do Châu làm chủ hôn và viết thư tố cáo gửi Bác.
  - Nguồn: Luật sư Việt Nam (lsvn.vn) "Vụ án Trần Dụ Châu" phần 1 và 2, Wikipedia.
  - Lời kịch bản không nói "bản án tử hình đầu tiên về tham nhũng" vì mới có một nguồn.
- **"Có kiệm mới liêm được":** từ loạt bài "Cần, kiệm, liêm, chính" (1949), đã tra ở tập Bốn đức.
- **Mốc thắng:** chiến dịch Biên giới (1950), Hoà Bình (1951–1952), Tây Bắc (cuối 1952).
- **Câu mở bài:** Lý thắng Tống (Như Nguyệt, 1077), Trần thắng Nguyên (Bạch Đằng, 1288), Lê thắng Minh (Chi Lăng, 1427). Không nhắc nhà Đinh vì thời Đinh không có trận thắng giặc ngoài lớn; trận thắng Tống năm 981 là của Lê Hoàn (Tiền Lê).
- **Ý tin giả:** là bài học thời nay của Nhân, không gán cho Bác.
- **Chuyện cháu Chiến:** truyện "Bác chỉ muốn các cháu được học hành", sách *Kể chuyện Bác Hồ* tập 5 (An Quân), theo bản đăng của Thư viện tỉnh Bình Thuận; nhiều trường học đăng lại cùng nội dung. Đây là sách kể chuyện, không phải văn bản Toàn tập, nên video ghi rõ "Theo «Kể chuyện Bác Hồ», tập 5".
- **Phạm vi:** không bàn vụ án hay nhân vật chính trị hiện nay, không nhắc cải cách ruộng đất 1953. Bài học giữ ở chuyện mỗi người và mỗi tập thể.

## Tiêu đề, mô tả đề xuất

- Tiêu đề: "Bác Hồ: có một kẻ địch khó đánh hơn quân Pháp"
- Tiêu đề khác: "Ông Giám đốc kho quân nhu và lá đơn Bác không ký"
- Mô tả: Năm 1953, Bác Hồ nói đánh giặc bằng súng gươm còn dễ. Kẻ địch khó hơn nằm ngay trong nội bộ. Chuyện vụ án năm 1950, và ba bài học chống "giặc trong người". Bạn đang thua con giặc nào?
- Thẻ: #bacho #hochiminh #lichsuvietnam #banlichsu #chongthamnhung #shorts
- Ảnh bìa gợi ý:
  - Người lính tì súng nhìn ra chiến hào. Sau lưng anh, Con Tham đang thò tay vào túi áo anh.
  - Chữ: "KẺ ĐỊCH Ở ĐÂU?". Không ghi đáp án.

## Cần bạn trả lời trước khi dựng

1. Ai đọc lời Bác? Đề xuất: Nhân đọc chậm, có nhãn "TRÍCH". Nếu bạn có clip tham chiếu như tập trước, gửi tệp và mốc giờ.
2. Ba con giặc (Tham, Bao Che, Tự Mãn) có hợp kênh không?
3. Duyệt lời Nhân, hoặc chỉ câu cần sửa.
