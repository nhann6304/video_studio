# Thư viện nhân vật – Bàn Lịch Sử (kiểu Short Gia Long)

- `characters.js`: thư viện nhân vật vẽ bằng SVG, tạo ra biến toàn cục `BLS`.
- `preview.html`: mở bằng trình duyệt để duyệt. Mục 1 so bản vẽ với ảnh chụp từ video (lấy từ `../img/`).
- `preview.jpg`: ảnh chụp bảng duyệt.
- `so-sanh.html`: so cỡ lớn bản vẽ với khung hình video (ảnh ở `../img/so_sanh_ref.jpg`).

Cách dùng và danh sách hàm: xem mục 10.3b trong `../banlichsu_prompt.md`.

Nhân vật được dựng lại từ video, vì không có code gốc. Lý Thường Kiệt và các nhân vật nhà Tống là thiết kế mới, chưa có trong video cũ.

## Hoàng (thêm 15/12/2026)

Hoàng là người đăng video, đồng hành với MC Nhân. Gọi bằng `BLS.hoang({pose, expr, light, phone})`.

- Hình dáng theo ảnh thật `anh-mau/nhan-va-hoang.jpg`: tóc ngắn vuốt dựng xéo sang phải, hai bên cạo sát, sơ mi đen cộc tay, dây chuyền bạc.
- Nhân là người tóc xoăn trong ảnh, khớp với MC trong các clip.
- Tư thế giống người dẫn, thêm `cheer` (hai tay giơ lên); tư thế này cũng dùng được cho Nhân.
- `phone: true` cho Hoàng cầm điện thoại.
- Ảnh mừng 1.000 follow TikTok: `anh-mung-1k/anh-mung-1k.html`, ảnh xuất `anh-mung-1000-follow-tiktok.png` (1080x1920).

## Người thường nhiều gương mặt: `nguoi.js` (thêm 16/12/2026)

Chủ kênh nhận xét các clip dùng chung một khuôn mặt, xem thấy lặp. `nguoi.js` thêm người thường có gương mặt riêng và có hoạt hình. Nạp sau `characters.js`.

- `BLS.nguoi(o)`: chọn màu da (`da`), khuôn mặt (`mat`), mắt (`eyes`), lông mày, mũi, tóc (`toc`), mũ hoặc khăn (`mu`), râu, kính, áo, quần, dép, dáng (`pose`), biểu cảm (`expr`). Danh sách lựa chọn nằm ở đầu tệp và trong `BLS.NGUOI_OPTIONS`.
- `BLS.NGUOI`: 14 người dựng sẵn: cán bộ, mẹ người Tày, ông lão, em bé chăn trâu, cô gái, nông dân, bà cụ, du kích, công nhân, học trò, chị dân tộc, em bé gái, bạn trẻ nữ, bạn trẻ nam.
- Hoạt hình: `blink` (chớp mắt), `talk` (0–1, miệng mở), `turn` (quay mặt), `tilt` (nghiêng đầu), `nod`, `look` (hướng nhìn), `walk` (pha bước chân). `BLS.song(t, seed)` cho nhịp chớp mắt và nghiêng đầu tự nhiên; `BLS.noi(t, seed)` cho nhịp miệng khi nói.
- Nhân vật cũ (Nhân, Bác, …) chớp mắt được bằng `BLS.blinking(() => BLS.host({...}))`. Mặc định không đổi gì.
- Xem thử: mở `nguoi-xem.html`.
- Dùng lần đầu ở tập "Dân ta phải biết sử ta" (`shorts/su-ta/video.html`, các hàm `ng`, `bac`, `hostAt`).

## Người miền Tây, nữ chính đầu tiên (thêm 16/12/2026, tập "Mẹ Mẫn")

Gọi bằng `BLS.mien_tay({variant, pose, expr, light, t, wind, skin, hair, cloth, nonTaiBeo, gun, baby, cane})`.

- Mẹ Trần Thị Quang Mẫn có 5 tuổi: `man_17` (tóc dài, bà ba trắng), `man_linh` (tóc ngắn, bà ba đen, khăn rằn), `man_32` (bà ba nâu, tóc búi), `man_tu` (áo tù sọc), `man_gia` (tóc bạc búi, nếp nhăn, đồi mồi, lưng hơi còng). Cùng một nốt ruồi dưới mắt để nhận ra qua các tuổi.
- Nhân vật phụ: `me_ba`, `tram` (bím tóc liền một dải), `han`, `han_nho`, `muoi_be`, `hung_nho`, `hung_linh`, `dong_doi_1..4`, `ban_tu_nu_1..2`. Mỗi người một màu áo, kiểu tóc, màu da (`skin`: pale, warm, tan, deep).
- Tư thế thêm: `cradle` (bế em bé, `baby: true | 'cry'`), `cut` (giơ kéo), `clasp`, `lamp` (đèn dầu), `reach`, `salute`, `hug`.
- Biểu cảm mới dùng chung: `teary` (một giọt nước mắt), `tender` (dịu dàng), `grief` (nhắm mắt đau buồn).
- `nho_si` có thêm `cha_man` (cha cô Mẫn: khăn đóng, áo dài nâu).
- Chủ kênh góp ý 16/12/2026: bím tóc phải liền, không đứt đoạn; người già không vẽ mắt trắng (trông ghê), thay bằng nếp nhăn, đồi mồi, lưng còng.

### Bản thử Hoàng tóc dựng (17/12/2026)

`BLS.hoang({ toc: 'dung' })` vẽ tóc dựng rối, mắt một mí, có tai; `ao: 'thun'` cho áo thun trắng viền cổ đỏ. Chủ kênh xem rồi chọn giữ bản cũ, nên mặc định vẫn là tóc vuốt, sơ mi đen (không đổi gì so với 15/12).

## Bộ nền Trung Hoa thời Tống: `canh-tong.js` (thêm 17/12/2026, tập Bao Công)

Chủ kênh thấy nền cũ một màu, giống các clip Việt Nam, và kênh sẽ còn làm nhiều tập Trung Quốc, nên làm bộ nền riêng tông ngọc bích, ngói xanh lục, cột son trầm, vàng nhũ, thủy mặc. Nạp sau `characters.js`; mỗi khung chèn `BLS.canh.defs()` một lần.

- `BLS.canh.chanhDien(t)`: chánh điện (trần ô cờ, đấu củng, bình phong sơn thủy, bệ ngai ba bậc, đèn lồng, lư trầm). Ngai riêng: `BLS.canh.ngai(x, y, s)`; vua ngồi: `BLS.tong({ kind: 'vua', sit: true })` đặt tại y − 125·s.
- `BLS.canh.congDuong(t, { bien, toi })`: công đường, biển tiếng Việt, bình phong sóng biển mặt trời, giá binh khí.
- `BLS.canh.thuyMac(t, { nuoc })`, `phoKinh(t)`, `langQue(t, { chieu })`.
- Nhân vật nhà Tống: `BLS.tong` trong `characters.js` (quan, vua, Công Tôn Sách, Triển Chiêu, hiệu úy, nha dịch, tội nhân, dân); có `walk`, `kneel`, `sit`.
- Xem thử: `shorts/bao-cong/xem-nen-tong.html`.
