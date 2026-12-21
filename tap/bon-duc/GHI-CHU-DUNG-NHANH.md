# Ghi chú: dựng lại nhanh, sửa chỗ nào dựng chỗ đó

Chủ kênh yêu cầu (12/12/2026): mỗi lần sửa không dựng lại cả video từ đầu nữa (hiện mất khoảng 12 phút), mà chỉ dựng lại phần thay đổi rồi ghép với phần cũ.

## Việc cần làm trong `render.py`

### 1. Bộ nhớ khung hình theo nội dung (làm trước)

- Mỗi khung là chuỗi SVG do `frameAll(t)` trong `video.html` sinh ra. Sinh chuỗi chỉ mất vài mili-giây; tốn thời gian là bước chụp ảnh (khoảng 0,2 giây một khung).
- Trước khi chụp khung `i`, gọi trong trang để lấy mã băm (hash) của chuỗi SVG tại `t = i / fps`. Nếu `video/khung-cache/<hash>.jpg` đã có thì chép sang `video/khung/<i>.jpg`; nếu chưa có thì `seek(t)`, chụp, rồi lưu vào bộ nhớ.
- Mã băm phải cộng thêm thời điểm sửa (mtime) của các tệp ảnh mà SVG tham chiếu, ví dụ `tai-nguyen/ban_do_nen.png` và `characters.js`. Như vậy đổi bản đồ thì các khung có bản đồ tự chụp lại.
- Độ dài các đoạn chèn (mở đầu, đoạn trích lại, thẻ kết) phải làm tròn theo bước khung 1/30 giây. Khi đó các cảnh phía sau chỉ dời chỗ, nội dung khung không đổi, nên vẫn dùng lại được ảnh cũ.
- Kết quả mong đợi: sửa một cảnh khoảng 5 giây thì chỉ chụp lại khoảng 150 khung, tổng thời gian khoảng 2–3 phút thay vì 12 phút.

### 2. Chỉ sửa âm thanh thì không chụp lại hình

- Đã có tuỳ chọn `--chi-ghep`: dùng lại `video/khung` có sẵn, chỉ ghép lại âm thanh và nhạc (khoảng 1 phút).

### 3. Chụp song song

- Mở 3–4 phiên Edge chạy nền (mỗi phiên một cổng CDP và một thư mục hồ sơ riêng), chia đều các khung còn thiếu cho từng phiên.
- Dựng lại toàn bộ sẽ nhanh hơn khoảng 3 lần (khoảng 4–5 phút).

## Lệnh xuất hiện tại (bản đã duyệt hướng)

```
python -I render.py --nhan giong/nhan-take2.wav --tu giong/nhan-take2-tu.json --bo-cau-cuoi 1 --gioi-thieu giong/gioi-thieu.mp3 --loi-chao giong/loi-chao.mp3 --nhac giong/nhac-nen.mp3 --out video/ban-hoan-chinh.mp4
```

Ra 2 bản: `video/ban-hoan-chinh.mp4` (không nhạc) và `video/ban-hoan-chinh-co-nhac.mp4` (có nhạc). Bản nén để gửi điện thoại (dưới 30 MB) nén lại bằng `-crf 23`.
