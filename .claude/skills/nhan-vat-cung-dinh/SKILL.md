---
name: nhan-vat-cung-dinh
description: Nét nhân vật mới của Bàn Lịch Sử (chủ kênh duyệt 21/12/2026), lấy từ style nation-animated-chronicle của repo doorlessai/explainer-video. Mỗi nhân vật chính là một tệp vẽ tay riêng trong nguoi/ (mặt nghiêng 3/4, da chuyển màu, hai mảng bóng cứng, mắt bầu dục có chấm sáng, mày nêm, áo có khối và chi tiết riêng, tay với chạm đồ vật). Từ 22/12/2026 nhân vật mới dựng bằng khung-song.js + ban-tay.js: 2D phẳng, đầu quay thật, 14 biểu cảm, bàn tay có khớp. Dùng khi vẽ nhân vật mới hoặc cảnh cận, bàn bản đồ, đối thoại. Đọc kèm luat-kenh, giu-dung-lich-su, ban-do.
---

# Nhân vật nét mới

Mẫu đã duyệt: `nguoi/hitler.js`. Ảnh: `anh/hitler-bang.jpg` (6 trạng thái) và `anh/hitler-ban-do.jpg` (cảnh bàn bản đồ 1939).

> **Nhân vật mới (từ 22/12/2026):** dùng khung nhân vật sống, xem mục cuối tệp. Các mục dưới đây là cách vẽ của Hitler, Trần Phú và Nhân.

## Cách làm: vẽ tay riêng từng người, không ráp bộ phận

Đã thử ráp nhân vật từ bộ phận chung (`nv.js`, hàm `NV.nguoi`). Kết quả luôn xấu hơn bản gốc. Ảnh `anh/goc-va-ban-chuyen.jpg` cho thấy lý do:

- Mũ úp sát mày, che mặt.
- Mặt nhỏ, mắt mày nhỏ.
- Hai bên đầu trọc.
- Không có nét riêng.

Bản gốc đẹp vì vẽ tay từng người. Từ giờ, mỗi nhân vật chính là một tệp `nguoi/<ten>.js` có toạ độ riêng cho mặt, tóc, râu, áo, đồ đeo. Chép `hitler.js` làm khung.

`nv.js` chỉ còn dùng cho vai phụ đông người, và cho các hàm dùng chung `NV.rem` (rèm nhung), `NV.tay`, `NV.dat`.

## Quy tắc nét (đo từ bản gốc)

| Phần | Quy tắc |
|---|---|
| Đầu | Tâm (0,0). Mặt elip khoảng 96×90, nhìn sang phải 3/4, đầu phóng 1,12. Nét mực `#20151e`, dày 6 |
| Da | Chuyển màu từ má xa (tối) sang phía cửa sổ (sáng). Hai mảng bóng cứng: má xa, và bóng tóc hoặc vành mũ ở phần trên mặt (không đè lên mắt). Thêm một dải sáng hẹp mép trái |
| Mắt | Bầu dục đen khoảng 10×15, chấm sáng trắng. Liếc bằng cách dịch ngang (`nhin`) |
| Mày | Nêm dày, phóng 1,25–1,3, xoay theo tâm trạng. Nhíu vào giữa là giận, chếch lên là buồn |
| Miệng | Nét dày 5. Khi hét thì mở có răng và lưỡi |
| Mũ | Đặt TRÊN đỉnh đầu, nghiêng khoảng −5°, vành cách mắt xa. Có tóc mai lộ ra hai bên |
| Áo | Chuyển màu; nửa xa nguồn sáng phủ bóng cứng. Có đủ chi tiết nhận diện: ve, cúc, túi, đai, dây, cầu vai |
| Tay buông | Vẽ SAU áo, để thân áo không che tay |
| Tay chỉ vật | Hai đoạn: vai → khuỷu (tì lên bàn) → cổ tay. Cổ tay áo trắng vuông góc với cẳng tay. Bàn tay nằm theo mặt bàn, ngón trỏ duỗi chạm vật. Vẽ SAU đồ vật (`tayRieng: true` rồi `NV_HITLER.tay('chi', o)`) |

## Luật kênh áp vào nét này

- Không vẽ biểu tượng thù hận (chữ thập ngoặc, đại bàng Quốc xã, phù hiệu SS). Nhận diện bằng tóc, râu, áo; băng tay và phù hiệu mũ để trơn.
- Không chữ Hán. Không máu.
- Không rung màn hình.
- Tay luôn chạm thật vào đồ đang cầm hoặc đang chỉ.
- Nhân vật thật: ngoại hình theo ảnh tư liệu. Ghi nguồn ảnh tham khảo ở đầu tệp `nguoi/<ten>.js`.

## Soát trước khi gửi

Chụp từng trạng thái và một cảnh. Phóng to vùng mặt và vùng tay để soát. Các lỗi đã gặp:

- Mũ che mày.
- Nắm đấm trông như cái hộp.
- Tay buông bị áo che.
- Tay bị mặt bàn che.
- Tay chỉ không có khuỷu, bàn tay dựng đứng như găng rơi.

## Tệp

- `nguoi/hitler.js`: mẫu vẽ tay.
- `nguoi/tran-phu.js`: Tổng Bí thư Trần Phú, vẽ theo ảnh tư liệu trước 1930. Nghiên cứu và nguồn trong `nguoi/tran-phu-nghien-cuu.md`. Cảnh mẫu `vi-du/tran-phu-luan-cuong.html` (ảnh `anh/tran-phu-*.jpg`).
- `nv.js`: bộ ráp cũ, rèm nhung, tay.
- `vi-du/hitler-ban-do.html`: cảnh mẫu, cần `../../ban-do/ban-do.js`.
- `vi-du/canh-cung-dinh.html`, `vi-du/bang-nhan-vat.html`: bản thử nét ráp ban đầu.

## Cập nhật 21/12/2026: người dẫn Nhân, quay đầu, ảnh thật (dùng trong tập Trần Phú)

- **Nhân nét mới** `nguoi/nhan.js` (biến `NV_NHAN`): giữ nhận diện Nhân cũ (tóc xoăn bồng có vệt bóng cong, áo đỏ nâu mở, sơ mi trắng,
  huy chương vàng ruột đỏ bên ngực trái, 2 cúc vàng). `NV_NHAN.ve({ tt, tay, chan, quay, cui, nhin, t })`
  - `tt`: `vui` | `binh` | `ngac` | `cuoi` | `tram`; `tay`: `xuoi` | `vay` (vẫy) | `giai` (ngửa tay như đang nói) | `hai` (hai tay giơ).
  - Bảng: `vi-du/nhan-bang.html`, ảnh `anh/nhan-bang.jpg`.
- **Quay đầu, cúi, ngẩng** (Trần Phú và Nhân): `quay: 1` (3/4 sang phải, mặc định) | `0` (nhìn thẳng ống kính) | `-1` (3/4 sang trái, lật cả đầu);
  `cui: 1` cúi nhìn xuống, `-1` ngẩng lên; `nhinY` liếc lên xuống. Mắt, mày, mũi, miệng dời theo; nhìn thẳng thì hiện hai tai và mũi giữa mặt.
  Có thể cho quay dần trong cảnh (vd. hỏi cung: `quay: 1 - 0.85 * eo(pr(t, 1.6, 2.4))` = quay mặt nhìn thẳng ống kính khi nói câu đanh thép).
  Bảng: `vi-du/quay-dau.html`, ảnh `anh/quay-dau.jpg`.
- **Ảnh thật trong khung vàng**: xem `theAnh()` trong `tap/tran-phu/canh.js`. Ảnh nhúng base64 trong một tệp .js (`tai-nguyen/anh-that/*.js`)
  và được giải mã trước trong `preloadImages()` để khung chụp không thiếu ảnh. Ảnh có giấy phép CC BY-SA phải ghi nguồn ngay dưới khung (hai dòng, không tràn khung).
- **Biểu cảm: bài học** (chủ kênh chê 21/12/2026): bộ 29 biểu cảm kiểu emoji (giọt mồ hôi, dấu hỏi, mắt ><, gân giận, nước mắt chảy dòng, gạch má)
  bị chê "biến tướng, xấu". Không làm lại kiểu đó. Lần sau làm biểu cảm theo cách skill `banlichsu-nhan-vat-v5` đã duyệt: tham số số
  (chân mày trong/ngoài, độ vồng, độ mở mí, mí nghiêng cắt bằng clipPath, liếc, khoé miệng, mở miệng, nhếch, má hồng, nếp nhăn),
  6 tâm trạng trầm / ngầu lạnh / ngầu hét / bình thản / tự hào / đau xót, trộn mượt bằng hàm trộn. Gửi bảng biểu cảm cho chủ kênh duyệt trước khi đưa vào tập.

## Khung nhân vật sống (22/12/2026): khung-song.js + ban-tay.js

Cách mới để dựng nhân vật chính, thay cho việc vẽ tay từng góc mặt. Chủ kênh đã chê hai lần chỗ bàn tay và một lần chỗ áo quần quá bóng bẩy, nên:

- **Mặc định `KS.phang = true`: 2D phẳng.** Áo màu trơn, không nếp vải, không chuyển màu, không bóng loáng, mắt đen một chấm sáng. Nhân vật phải cùng mức chi tiết với cảnh nền;
  người đẹp hơn cảnh là hỏng. `KS.phang = false` (có đổ khối) chỉ dùng khi chủ kênh yêu cầu.
- **Đầu là khối 3D chiếu xuống nét phẳng**: `quay` -1..1, `cui` -1..1, `nghieng`, `nhin [x, y]`. Mắt, mũi, tóc, tai, mũ quay theo đúng phối cảnh.
- **Tâm trạng là con số** (`KS.TT`): binh, tram, kien, ngau, het, vui, cuoi, am, thuong, dauxot, lo, ngac, ngam, nham. `KS.dien([[giây, tên, thời gian chuyển], ...], t)` chuyển mượt.
- **Bàn tay có xương** (`BT.THE`): nghi, xoe, chi, nam, but, cam, dat, chao, do. Mỗi ngón ba khớp; `BT.tron(a, b, u)` trộn hai thế.
- **Không ghi `lan` nếu không thật cần.** Góc lăn cổ tay (0 mu, 180 lòng) được chọn theo hướng tay: chỉ lên hoặc ra ngoài thì thấy lòng, chỉ xuống hoặc vào trong thì thấy mu. Trước 22/12 mỗi thế dùng một góc cố định nên có hướng bị vặn ngược; chủ kênh đã chê.
- Bút luôn chúc ngòi xuống giấy; tay buông luôn rủ thẳng (chỉ ghi `xoay` khi muốn khác). Cỡ bàn tay đã thu nhỏ 18% theo ý chủ kênh (`kb = 1.0`), đừng phóng lại.
- **Tay**: `tayT` / `tayP` = `{ x, y, kieu, cham, xoay, lan, nguc, tren }`. `cham: 'tro' | 'but' | 'giua' | 'long'` đặt đúng điểm đó vào (x, y); khuỷu tự tính.
- **Tay trên bàn**: vẽ người đủ trước, vẽ bàn, rồi vẽ lại phần tay dưới mép bàn bằng mặt nạ mép mờ, không cắt thẳng vì lộ vệt chỉ (`trenBan` trong `vi-du/canh-thac.html`).
- Nhân vật là tệp cấu hình: `nguoi/thac.js` (sinh_vien, bo_doi, mũ cối), `nguoi/nhu-anh.js`. Người mới: chép một tệp rồi đổi `toc.chom`, `toc.chan`, `ham`, `mat`, `may`, `ao`.
- Nạp theo thứ tự: `ban-tay.js`, `khung-song.js`, `nguoi/<tên>.js`. Bảng soát: `vi-du/khung-song-bang.html?b=cam|quay|dang|tay&ai=thac|nhu_anh`, `vi-du/ban-tay-bang.html`.
- Ảnh: `anh/khung-song-dang.jpg`, `anh/khung-song-cam.jpg` (14 biểu cảm), `anh/tay-24-dang.jpg` (12 dáng, cả hai bên tay), `anh/ban-tay.jpg`, `anh/canh-thac.jpg`.
- Hitler, Trần Phú và `nguoi/nhan.js` vẫn là nét cũ. Chưa có dáng chạy.
- **Cánh tay (làm lại 22/12/2026 sau khi chủ kênh chê "khuỵu khuỵu", "đơ"):** khuỷu tính trong không gian 3D (`khuyu`), z dương là về phía người xem. Tay đưa ra trước thì tự ngắn lại, khuỷu rủ thấp sát hông.
  Không bao giờ để cánh tay chìa ngang rồi gập vuông xuống. Số liệu: tay buông khuỷu co khoảng 15 độ; tay thấp hơn ngực thì cánh tay dạng dưới 35 độ; bề dày vai : khuỷu : cổ tay khoảng 1 : 0,8 : 0,65.
  Chỉnh khi cần: `z` độ sâu cổ tay, `khuyu: [x, y, z]` hướng khuỷu rơi.
- **Hết đơ:** thân tự ngả nhẹ quanh hông (hai nhịp lệch nhau), ngực thở khoảng 4,5 giây một nhịp, vai quay theo đầu khoảng một phần tư, vai nhô khi giơ tay. Bàn tay đang chạm đồ vật thì đứng yên. `nga` là độ nghiêng thân (độ): cho nhân vật ngả khi quay, cười, nghĩ.
  Mắt liếc trước đầu khoảng 0,1 đến 0,2 giây. Tránh hai tay đối xứng.
- `nguoi/nhan-song.js` (`NV_NHAN_S`): Nhân trên khung mới, chủ kênh duyệt 22/12/2026.

### Chân bước, tay cầm đồ (22/12/2026)

- Người đứng hay đi phải có đủ chân (`chan: true`), bàn chân đặt trên mặt đất. Chỉ cắt nửa người khi có bàn che thật.
- Đi bộ: `const d = KS.di(t, { huong })` (0 = đi về phía người xem, ±1 = đi ngang), rồi `KS.ve(NV, { chan: true, ...d.o })` đặt ở `y + d.y * cỡ`. Tay đánh ngược chân, đầu gối gập, chân trụ đứng yên.
- Cầm tờ giấy, tấm bảng: vẽ cả cánh tay SAU tờ giấy, chỉ vẽ bốn ngón ôm qua mép. Không để cẳng tay đè lên mặt giấy.
- Tay nghỉ sau bàn: đan hai tay trước bụng (`kieu: 'cam', nguc: true`), không để tay thẳng đuột khuất dưới bàn.
- Bảng soi: `vi-du/di-bo-bang.html`. Soi mỗi cảnh 6 tới 12 khung trước khi dựng. Ảnh: `anh/di-bo.jpg`.
- **Đặt vào cảnh:** `dung-nguoi.js` (biến `DN`): `DN.nguyenNguoi` đặt cả người trên mặt đất, có bóng chân và ba lô; `DN.camGiay` cầm giấy đúng lớp. Cảnh đông người: `nguoi/sinh-vien.js` (4 gương mặt, 4 màu áo), xếp so le, hàng xa vẽ trước. Mẫu: `vi-du/dung-nguoi.html`, ảnh `anh/dung-nguoi.jpg`.
- Muốn chân bước, bộ áo của nhân vật phải khai `quan` (màu quần) và `giay` (hàm vẽ giày), như `nguoi/thac.js`. Như Anh và Nhân chưa khai, nên chỉ đứng yên được.

### Đi ngang và chuyển tay (chủ kênh duyệt 22/12/2026)

`KS.di` đã làm sẵn mọi quy tắc đi bộ dưới đây. Chỉ cần nhớ khi vẽ dáng mới hoặc sửa khung.

- **Lớp vẽ khi đi ngang:** chân và tay gần người xem luôn nằm trên. Tay xa vẽ sau thân. Đi sang phải thì bên gần là bên trái hình. Không đổi lớp theo bước chân, vì nhìn sẽ như đi lùi.
- **Chân:** hai mũi giày cùng hướng đi, sải trước và sau bằng nhau. Thân xoay theo hướng đi: truyền `than` khoảng 0,7 cùng dấu với `huong`.
- **Tay:** duỗi gần thẳng, đánh từ vai như con lắc, ra trước 27 độ và ra sau 21 độ, ngược nhịp với chân. Không gập khuỷu, không bẻ cổ tay.
- **Bàn tay:** lòng bàn tay luôn úp vào đùi, ngón cái hướng về trước. Đi ngang thì tay gần thấy mu, tay xa thấy lòng và nắm hờ. Đi về phía người xem thì thấy cạnh ngón cái.
- **Mặt đất** trôi khớp với bước chân: khoảng 273 px mỗi giây ở cỡ 1,2 và nhịp mặc định. Đổi cỡ thì nhân theo tỉ lệ.
- **Chuyển tay giữa hai thế:** `tayT: KS.dua('buong', { x, y, kieu, cham }, u)`. `u` chạy đều từ 0 tới 1 trong 0,6 tới 0,8 giây, không bọc hàm gia tốc. Hàm này xoay hai xương nên vai đi trước, bàn tay tới sau. Không trộn thẳng x, y vì tay sẽ co rúm qua ngực.
- **Tay viết:** `KS.viet(t, a, b)` trả về `{ x, y }` để cộng vào điểm đặt bút; hết dòng thì nhấc bút rồi lướt về đầu dòng.
- **Tay chạm đầu hoặc mũ:** thêm `neo: [X, Y, Z]` vào đích để tay đi theo đầu khi đầu quay. Chào: `[-97, -42, 62]`; chạm vành mũ cối: `[97, -42, 52]`.
- Bảng soi: `vi-du/chuyen-tay-bang.html` (chào, chạm mũ, vẫy, viết; mỗi động tác 8 khung). Ảnh: `anh/chuyen-tay.jpg`.
- Động tác mới thì quay một đoạn ngắn cho chủ kênh xem trước khi đưa vào skill.
