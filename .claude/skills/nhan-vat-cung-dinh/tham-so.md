# Tham số và công thức

Nạp theo thứ tự: `ban-tay.js`, `khung-song.js`, `dung-nguoi.js`, `nen.js`, `nguoi/thac.js`, `nguoi/sinh-vien.js`, `nguoi/nhu-anh.js`, rồi nhân vật mới.

## Bản đồ toạ độ của một người (đơn vị trước khi phóng `k`)

Gốc (0, 0) là tâm đầu. x dương sang phải hình, y dương xuống dưới.

| Điểm | Toạ độ |
|---|---|
| Đỉnh tóc, cằm | y −145, y 94 |
| Vai | x ±60, y 153 |
| Ngực trái người xem, giữa bụng | (−30, 205), (0, 250) |
| Hông, gót chân | y 316, y 511 |
| Bàn tay khi buông | x ±70, y 300 |
| Tầm với của tay từ vai (tính cả bàn tay) | khoảng 200 |

`tayT` là tay ở phía **trái hình**, `tayP` là tay ở phía **phải hình** (không phải tay trái, tay phải của nhân vật).

## Đặt người vào cảnh (`DN`)

| Hàm | Ghi chú |
|---|---|
| `DN.nguyenNguoi(NV, x, Y, k, o, mid)` | Cả người, Y là mặt đất. `o.balo` có ba lô (`baloX: -20` khi đi sang phải). `mid` là đồ ôm trước ngực, kèm `o.cam: 'T'` hoặc `'P'` |
| `DN.ngoiBan(NV, x, y, k, o)` | Trả `{ nguoi, tay }`, (x, y) là tâm đầu. Vẽ `nguoi`, rồi bàn và giấy, rồi `DN.trenBan(tay, mép bàn - 6)`. Mép bàn đặt ở khoảng `y + 236 * k` |
| `DN.camGiay(NV, x, y, k, o, noi, { rong, cao })` | Cầm giấy, bảng, giấy khen. `noi` là SVG nội dung, gốc ở giữa tờ giấy |
| `DN.tay(tên, bên, thêm)` | Thế tay dựng sẵn, xem mục Thế tay |
| `DN.vanToc(k)` | px mỗi giây mặt đất phải trôi khi đi ngang |
| `SV_DOI_AO(svg, SV_AO[1..3])` | Đổi màu áo sinh viên cho cảnh đông |

## Tuỳ chọn của nhân vật (`o`)

| Khoá | Giá trị |
|---|---|
| `t` | giây. Mỗi người trong đám đông cộng thêm một số khác nhau |
| `tt` | tâm trạng: `binh tram kien ngau het vui cuoi am thuong dauxot lo ngac ngam nham vung to`, hoặc `KS.dien(...)`, hoặc `KS.tron(a, b, u)` |
| `quay`, `cui` | −1 trái .. 1 phải; −1 ngẩng .. 1 cúi |
| `nhin` | `[x, y]` liếc mắt, −1..1 |
| `than`, `nga` | xoay thân −1..1; ngả thân (độ), −3..3 |
| `ao`, `mu` | tên bộ áo, mũ khai trong tệp nhân vật. `NV_THAC`: `sinh_vien`, `bo_doi`, mũ `coi` |
| `tayT`, `tayP` | xem dưới. Bỏ trống là buông tay |

Tay: `{ x, y, kieu, cham, xoay, neo, nguc, tren, z }`

| Khoá | Nghĩa |
|---|---|
| `kieu` | `nghi` thả lỏng, `xoe` xoè, `chi` chỉ, `nam` nắm, `but` cầm bút, `cam` cầm, `dat` đặt phẳng, `chao` chào, `do` ngửa tay mời |
| `cham` | điểm của bàn tay nằm đúng (x, y): `tro` đầu ngón trỏ, `giua` đầu ngón giữa, `but` ngòi bút, `long` lòng bàn tay |
| `xoay` | gập cổ tay thêm (độ), thường −20..20 |
| `nguc: true` | tay đặt lên ngực, bụng: vẽ trên cổ áo |
| `tren: true` | tay vẽ trên đầu: chào, chạm mũ, chống cằm |
| `neo` | `[X, Y, Z]` điểm trên khối đầu, tay đi theo khi đầu quay |
| `z` | tay đưa ra phía người xem, 0..60 |

## Thế tay đã kiểm

Ảnh cả hai bên: `anh/the-tay.jpg`. Gọi bằng tên, khung tự lật cho tay kia. Chỉnh thêm trong khoảng 15 đơn vị bằng tham số thứ ba.

```js
tayP: DN.tay('chi_ngang', 'P')                                  // tay phía phải hình
tayT: DN.tay('len_nguc', 'T')                                   // tay phía trái hình
tayP: DN.tay('vay', 'P', { y: 34 + 6 * Math.sin(t * 7) })       // vẫy qua lại
```

| Tên | Hành động | Tên | Hành động |
|---|---|---|---|
| `chao` | chào, đội mũ cối, luôn `'T'` | `moi` | ngửa tay mời, giới thiệu |
| `cham_mu` | chạm vành mũ | `nam_gio` | giơ nắm tay |
| `vay` | giơ tay xoè | `len_nguc` | đặt tay lên ngực |
| `chi_ngang` | chỉ sang bên, tay gập | `nghi_bung` | tay nghỉ trước bụng |
| `chi_len` | chỉ lên trên | `dat_ban` | đặt tay lên bàn |
| `chi_xuong` | chỉ xuống bàn, bản đồ | `chi_xa` | chỉ ra xa, tay duỗi |

**Viết:** `const n = KS.viet(t, -14, 36)`, rồi `tayT: { x: n.x, y: 262 + n.y, kieu: 'but', cham: 'but' }`.

**Ôm sách khi đi:** `cam: 'P'`, `...d.o`, rồi `tayP: { x: 32, y: 232, kieu: 'cam', cham: 'long', nguc: true, z: 46 }`; sách truyền vào `mid` (xem `vi-du/dung-nguoi.html`).

**Giơ tay lên:** `tayT: KS.dua('buong', DN.tay('chao', 'T'), pr(t, 0.9, 1.6))`. `'buong'` là tay đang buông.

**Hạ tay xuống:** đổi chiều `u`, vì `'buong'` chỉ đứng ở vị trí đầu: `KS.dua('buong', DN.tay('chao', 'T'), 1 - pr(t, 3, 3.7))`.

**Giơ rồi hạ:** `KS.dua('buong', the, pr(t, 0.9, 1.6) - pr(t, 3, 3.7))`.

**Chỉnh đường đi:** tham số thứ tư `{ vong, keo }`: `vong` 0.3 là vòng ra ngoài thân, `keo` 10 là độ cổ tay kéo trễ. Thường để mặc định.

**Thế này sang thế kia:** `KS.dua(DN.tay('chi_ngang', 'P'), DN.tay('len_nguc', 'P'), u)`.

## Đi

| | Sang phải | Sang trái |
|---|---|---|
| `KS.di(t, { huong })` | `1` | `-1` |
| `quay`, `than` | `0.8`, `0.7` | `-0.8`, `-0.7` |
| `baloX` | `-20` | `20` |
| Người đứng giữa hình, đất trôi | `dx: -DN.vanToc(k) * t` | `dx: DN.vanToc(k) * t` |
| Đất đứng yên, người tiến | `x = x0 + DN.vanToc(k) * t` | `x = x0 - DN.vanToc(k) * t` |

```js
const k = 1.2, d = KS.di(t, { huong: 1 }), n = NEN.langQue(t, { dx: -DN.vanToc(k) * t });
n.sau + DN.nguyenNguoi(SINH_VIEN[0], 540, 1150, k, { t, ao: 'bo_doi', mu: 'coi', tt: 'binh', quay: .8, than: .7, balo: true, baloX: -20, nhunY: d.y, ...d.o }) + n.truoc
```

- `...d.o` đặt SAU các khoá khác. Đoàn người thì mỗi người một `lech`: `KS.di(t, { lech: i * 1.9 })`. Đi về phía người xem: `huong: 0`, đất không trôi.
- Hai người gặp nhau: không dừng bước được trong cảnh, nên tính ngược từ điểm cuối. Người đi tới bên phải người đứng ở `xDung`: `x = xDung + 270 * k + DN.vanToc(k) * (dai - t)`, rồi cắt sang cảnh hai người đứng nói chuyện (xem cảnh 2 và 3 của khuôn).

## Nền (`NEN`, ảnh `anh/nen.jpg`)

Vẽ theo thứ tự `n.sau`, người, `n.truoc`, phụ đề. Người đứng ở Y 1110 tới 1170; từ Y 1190 trở xuống là dải phụ đề.

| Cảnh trọn | Tuỳ chọn |
|---|---|
| `NEN.langQue(t, { dx, cong, rao })` | `dx` đất đã trôi; `cong` x đặt cổng tre; `rao: [x0, x1]` hàng rào |
| `NEN.rung(t, { dx, linh, huong })` | `linh: true` có bóng đoàn quân phía xa |
| `NEN.chienTruong(t, { dx, linh, huong })` | đất sau trận bom: khói xa, cây cháy trụi, hố bom, cỏ khô |
| `NEN.phongDem(t, { x })` | `x` mép trái cửa sổ. Vẽ tiếp `NEN.ban(mep)` rồi `NEN.denDau(880, mep + 106, t)` |
| `NEN.thuVien(t)` | cửa vòm xanh, kệ sách. Vẽ tiếp `NEN.ban(mep)` |

Đồ rời, (x, y) là chân đồ vật: `tre(x, y, k, t)`, `nhaTranh(x, y, k)`, `chuoi(x, y, k, t)`, `cay(x, y, k)`, `co(x, y, k)`, `bui(x, y, k)`, `may(x, y, k)`, `hangRao(x0, x1, y)`, `cong(x, y)`, `nhaPho(x, y, rộng, cao, màu)`, `linhXa(x, y, k, t, i)`, `khoi(x, y, k, t, màu, độ đậm)`, `cayChay(x, y, k, i)`, `hoBom(x, y, k)`, `baoCat(x, y, số bao, số hàng)`, `cuaSo(t, { x, y, k })`, `keSach(lật)`, `ban(mep)`, `denDau(x, y, t)`, `dongChu(x, y, rộng, số dòng, tiến độ 0..1)`, `quang(x, y, r, màu, độ đậm)`, `troi(màu trên, ..., màu dưới)`, `nui(y)`, `ruong(y)`.

Cảnh mới (chiến khu, phố, bến sông...) thì ghép: `troi` + lớp xa (`nui`, `nhaPho`) + lớp gần (`cay`, `tre`) + `NEN.R(-40, 960, 1160, 1000, 0, màu đất)`. Đổi giờ trong ngày bằng màu của `troi`.

## Nhân vật mới

Nam chép `khuon/nhan-vat-mau.js`, nữ chép `khuon/nhan-vat-nu-mau.js`. Áo dựng sẵn, chỉ đổi màu: `AO_MAU.soMi(màu, quần, giày)`, `AO_MAU.quanPhuc(màu, quần, giày)`, `AO_MAU.nu(màu, { quan, dep })`. `màu = { mau, toi, sang, bong, co, cuc, dai }`. Cả ba đều bước đi được.

**Lính qua chiến trận** (nạp `nguoi/linh-tran.js` sau `sinh-vien.js`):

```js
const ANH = LT.damSuong(NV_THAC);                       // bất kỳ nhân vật nào
const NHE = LT.damSuong(SINH_VIEN[1], { sam: .15, bun: 0, la: false });   // chỉ sạm nhẹ, không bùn, không lá
DN.nguyenNguoi(LINH_TRAN[2], x, 1150, k, { t, ao: 'bo_doi', mu: 'coi', tt: 'vung' })
```

`sam` 0 tới 0.4 là độ sạm da (mặc định 0.3), `bun` 0 bỏ bùn và vệt khói, `la: false` bỏ lá ngụy trang.

Soát người mới: thêm người đó vào một cảnh, chụp `quay` −0,9, 0, 0,9 và ba tâm trạng `binh`, `vui`, `thuong`. Tóc phải liền với trán, không lộ da đầu, tai không trôi.

## Nam Bộ: áo bà ba, trẻ em, bế, trao, chạy, chèo

Nạp `nguoi/nam-bo.js` sau `nhu-anh.js`, `nen-nam-bo.js` sau `nen.js`. Bảng chạy được: `vi-du/nam-bo-bang.html`, `vi-du/nen-nam-bo-bang.html`.

| Hàm | Dùng |
|---|---|
| `AO_MAU.baBa(màu, quần, { khan })`, `AO_MAU.baBaNu(màu, quần, { khan, hoa })` | Áo bà ba nam, nữ. `khan: '#33363f'` là quàng khăn rằn; `hoa` là màu bông in |
| `NB.treEm(NV, x, Y, k, o, mid)` | Như `DN.nguyenNguoi` cho trẻ em: thân nhỏ còn `NV.tile` (0,78), đầu giữ nguyên. Đất trôi: `DN.vanToc(k * NV.tile, nhip)` |
| `NB.nua(NV, x, y, k, o, mid)` | Nửa người sau bàn, trong xuồng. Trả `{ nguoi, tay }`, (x, y) là tâm đầu |
| `NB.be(CHA, CON, x, Y, k, { t, cha, con })` | Bế con. Chủ kênh dặn 23/12/2026: một tay đỡ DƯỚI MÔNG, con ngồi trên cẳng tay; tay kia vòng qua lưng. Không để hai tay đặt bên hông trẻ |
| `NB.trao(A, B, x, Y, k, { t, a, b, d })` | A trao cây lược cho B. Tay duỗi ra, A cầm đầu lược, B ngửa tay đỡ. Người tay ngắn (nữ): `d: 192` |
| `NB.chay(t, { huong })` | Chạy, dùng như `KS.di`; đất trôi `DN.vanToc(k, d.nhip)`. Chưa duyệt riêng |
| `NB.cheo(NV, x, y, k, t, o)` | Chèo xuồng, vẽ giữa `x.sau` và `x.truoc` của `NNB.xuong`. Chưa duyệt riêng |
| `NB.theo(C, K, 0..1)`, `NB.nep(C, K, màu)` | Vết thẹo ở má phải nhân vật (phía trái hình), nếp nhăn; gọi trong `kep` của nhân vật |

Chìa tay mời khi thân đã xoay (`quay`, `than` lớn): `DN.tay('moi')` sẽ hụt. Dùng `{ x: 170, y: 212, kieu: 'do', cham: 'long', xoay: 0, z: 0 }`.

Bắt đầu chạy từ thế đứng: hạ tay về buông trong 0,45 giây trước khi chạy, nếu không cổ tay nhảy.

## Số đo để đối chiếu

- Cổ tay di chuyển tối đa khoảng 38 đơn vị mỗi khung (30 khung/giây) trong các động tác đã duyệt. Trên 52 là máy báo lỗi.
- Khi đi, tay ra trước 27 độ, ra sau 21 độ. Cánh tay bị kéo dài quá 18% là máy báo lỗi.
- Bàn tay đã thu nhỏ theo ý chủ kênh. Đừng phóng lại.
