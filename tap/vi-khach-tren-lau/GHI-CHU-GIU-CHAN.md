# Ghi chú sửa "Vị khách trên lầu" theo số liệu giữ chân người xem

Ngày 13/12/2026. Viết theo yêu cầu chủ kênh: áp những gì rút ra từ số liệu YouTube Studio vào video này trước khi dựng và xuất.
Số liệu gốc: `..\..\nghien-cuu\2026-12-13_giu-chan-shorts\BAO-CAO.md` (10 Shorts đã đăng, có lời chép và khung hình).

## Số liệu cho thấy gì (tóm tắt)

- **Giây 4–7 là chỗ mất người nhiều nhất, ở 8/10 Shorts.** Chỉ trong 3 giây, video mất 13–26% người xem.
- Người xem bỏ đi khi:
  - video mở bằng bối cảnh (năm tháng, giới thiệu nhân vật) thay vì vấn đề;
  - có khoảng lặng hoặc thẻ tiêu đề ngay sau câu móc;
  - một cảnh đứng yên 6–10 giây;
  - giây đầu là màn đen;
  - lời không khớp với tiêu đề.
- **Gia Long giữ người tốt nhất (chỉ mất 11%)** nhờ một câu hỏi để ngỏ ("Đố bạn biết câu đó nói về ai?"), giấu đáp án tới giây 10, và hình đổi liên tục.
  Chỗ tụt duy nhất của Gia Long là **ngay khi đáp án lộ ra**.
- **Đoạn kết:** người xem rời khi video chuyển sang giảng bài học và lời chào "cảm ơn bạn đã xem hết video, hẹn gặp...".
  - Gia Long: 5 giây lời chào làm phần còn xem giảm từ 47% xuống 35%.
  - Trần Thủ Độ: mất 60% số người còn lại trong 30 giây cuối.

## Kịch bản bản 1 đang tốt ở đâu (giữ nguyên)

- **Câu móc 0–6 giây rất đúng kiểu thắng:** vào thẳng xung đột ("Có một người được cử đến để giết Bác Hồ"), rồi một điều trái ngược ("Bác mời người đó ăn cơm"), rồi câu hỏi ở khoảng giây 5 ("Chuyện gì đã xảy ra?").
- Không có câu giới thiệu kiểu "Chủ tịch Hồ Chí Minh có viết..." trước câu móc. **Đừng thêm vào.**
- Tiêu đề đề xuất khớp với câu đầu, và ảnh bìa không lộ đáp án.
- Cảnh 0.1 có máy đẩy chậm, cảnh 0.2 cắt sang và hiện dấu "?". Đã có chuyển động trong 6 giây đầu.

## Cần sửa

### 1. Giây 6–13: đừng để câu móc rơi vào phần giới thiệu nhân vật

Hiện tại, ngay sau "Chuyện gì đã xảy ra?" là:

> Đây là một giai thoại hay được kể lại, về ông Tạ Đình Đề, một tay súng cự phách, người ta gọi là Ông Râu.

Kèm thẻ "Tạ Đình Đề (1917 – 1998)" và cảnh Nhân chống cằm 6,5 giây.
Đây đúng là kiểu "bối cảnh / giới thiệu" đã làm các video Napoleon, Midway, Hàn Tín mất người ở giây 4–8.

Đề xuất (chủ kênh quyết):
- **Nói "giai thoại" bằng nhãn trên hình** ("GIAI THOẠI · được kể lại", hiện từ giây 6). Câu nói "đây là giai thoại, sử sách chưa ghi rõ ngày giờ" ở giây 54 vẫn giữ, nên video vẫn trung thực.
- **Câu ở giây 6 đi thẳng vào hành động.** Ví dụ: "Chuyện kể rằng, Ông Râu Tạ Đình Đề, một tay súng cự phách, được kẻ địch giao nhiệm vụ ám sát Bác. Ông lẻn vào, nấp trên lầu."
- **Năm sinh, năm mất (1917 – 1998) để ở thẻ cuối Phần 1**, nơi đã có Huân chương Độc lập. Không đặt ở giây 6–13.
- **Cảnh 1.1 không đứng yên 6,5 giây.** Tách thành 2–3 hình: bóng người ria mép, rồi tường rào, rồi cầu thang. Cứ 2–3 giây lại có hình mới hoặc chuyển động.

### 2. Không có khoảng lặng hay thẻ tiêu đề trong 8 giây đầu

- Giây 0 phải có cả hình và tiếng. Không để màn đen, không fade từ đen.
- Không chèn thẻ tên tập hay "Ngày X/100" kín màn hình. Nếu cần, để chữ nhỏ ở góc.
- Sau khi có giọng:
  - Chạy faster-whisper lấy mốc từng chữ (như `khop_giong.py`).
  - Kiểm tra trong 10 giây đầu không có khoảng lặng quá 0,5 giây. Các thẻ `[whispers]`, `[curious]` của ElevenLabs hay tạo khoảng nghỉ dài, có khoảng nào thì cắt bớt.
  - Ghi lại giây xuất hiện câu "Chuyện gì đã xảy ra?". Nên trước giây 6.

### 3. Sau khi đáp án lộ ra (giây 30–42): mở ngay câu hỏi mới

- Đáp án lộ ra ở "vị khách đã đến lâu rồi" (giây 30) và "mời chú Tạ Đình Đề xuống xơi cơm" (giây 33,7).
- Theo số liệu Gia Long, đây sẽ là chỗ người xem dễ rời.
- Đề xuất: ngay sau cảnh nhảy xuống, có một câu móc tiếp. Ví dụ: "Nhưng điều bất ngờ nhất là chuyện xảy ra sau bữa cơm đó." Rồi mới tới "Từ người được cử đến giết Bác, ông thành người bảo vệ Bác".

### 4. Phần bài học và lời chào: rút từ khoảng 43 giây xuống khoảng 15 giây

Hiện tại, Phần 3 (72–108 giây) cộng thẻ kết (108–115) là khoảng 43 giây, tức 37% video, toàn giảng bài học rồi chào.
Số liệu cho thấy đây là đoạn người xem rời nhiều nhất ở cuối video.

Đề xuất:
- **Ba điều thu thành một câu chính:** "Thắng kẻ thù bằng súng là bớt một kẻ thù. Cảm hoá được họ là thêm một người bạn." Ý "tỉnh táo" và "đường quay lại" có thể nói lướt hoặc chỉ để trên hình.
- **Phần "Còn bạn?" giữ một câu,** ví dụ: "Bị chơi xấu, thử cách của Bác: đầu tỉnh, lòng rộng."
- **Câu cuối móc về câu đầu** để người xem xem lặp lại. Ví dụ, kết bằng hình cái bát thứ hai đã đầy và câu: "Cái bát thứ hai ấy, là dành cho một kẻ thù."
- **Lời chào dưới 2 giây,** hoặc thẻ kết chỉ có hình và chữ "BÀN LỊCH SỬ · @banlichsu", không đọc.
  - `loi-chao.mp3` hiện dài khoảng 4–5 giây.
  - Thẻ kết là lựa chọn chủ kênh đã duyệt cho khuôn mẫu, nên hỏi chủ kênh trước khi đổi.

Nếu rút như trên, video còn khoảng 85–90 giây.

### 5. Kiểm tra trước khi xuất

- Xem bảng khung hình giây 0,5 / 2 / 3,5 / 4,5 / 5,5 / 6,5 / 8 / 10, tạo bằng `nghien-cuu\2026-12-13_giu-chan-shorts\du-lieu\to_khung.py`. Cứ 2–3 giây phải có hình khác hoặc chuyển động rõ.
- Hình phải khớp với lời ở từng giây. Video Chu Nguyên Chương từng hiện sai hình 1 giây ngay ở giây 4,5.
- Sau khi đăng 3–4 ngày, xem biểu đồ giữ chân ở 3 chỗ:
  - giây 4–8;
  - giây 30–42, lúc đáp án lộ ra;
  - lúc bắt đầu phần bài học.

## Những gì không đổi

- Nhãn "GIAI THOẠI", câu nói "sử sách chưa ghi rõ ngày giờ", và lời Bác năm 1946 có nhãn nguồn: giữ theo luật kiểm chứng của kênh.
- Giọng, phụ đề vàng cả câu, màu tự nhiên, 2 bản có nhạc và không nhạc: giữ như khuôn Bốn đức.
