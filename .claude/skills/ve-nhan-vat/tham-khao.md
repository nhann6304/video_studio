# Tham khảo thư viện `characters.js` (biến `BLS`)

Số liệu dưới đây đọc thẳng từ `characters.js` bản nét 3. Thư viện đổi thì đối chiếu lại với mã.

## 1. Hệ toạ độ và đặt vào cảnh

- Đơn vị R = bán kính đầu. Gốc (0, 0) ở giữa hai bàn chân, trục y hướng xuống, nên nhân vật nằm ở y âm.
- Tâm đầu ở (0, −3,45), đầu là hình tròn bán kính 1. Chiều cao danh nghĩa của nhân vật là 5,2R (mũ, tóc có thể cao hơn).
- Phía "f" (tay trước, `arm-f`) là bên phải ảnh (x dương), phía "b" (`arm-b`) là bên trái.
- `BLS.place(svg, { x, y, h, flip })`: (x, y) là điểm giữa hai bàn chân trên khung 1080×1920, h là chiều cao px ứng với 5,2R, `flip: true` lật ngang (quay sang trái).
- Đổi px trên khung sang đơn vị R của một nhân vật đã đặt: `k = h / 5.2; [(px - x) / k, (py - y) / k]`.

```js
// người dẫn đứng góc dưới trái, đầu gậy chạm đúng địa danh ở (700, 820) px
const hostH = 820, hx = 250, hy = 1480, k = hostH / 5.2;
const point = [(700 - hx) / k, (820 - hy) / k];
scene.innerHTML += BLS.place(BLS.host({ pose: 'point', expr: 'serious', point }), { x: hx, y: hy, h: hostH });
```

## 2. Các hàm

| Hàm | Tuỳ chọn |
|---|---|
| `BLS.host({pose, expr, light, point, medal})` | Người dẫn Nhân. pose: `point`, `point_left`, `explain`, `think`, `wave`, `surprised`, `stand`; expr: 20 biểu cảm trong `BLS.HOST_EXPRESSIONS`; `light`: `left`/`right`; `point`: [x, y] đầu gậy (đơn vị R); `medal`: −1/1 đổi bên huy hiệu |
| `BLS.badge({expr, pose, text, light})` | Huy hiệu tròn người dẫn, có chip chữ phía trên |
| `BLS.tran_thu_do({variant, pose, expr, light})` | variant: `normal`, `dark`, `silhouette`, `old_1258`; expr mặc định `stern` |
| `BLS.gia_long({pose, expr, cape, light})` | expr mặc định `stern`; `shout` vẽ mắt nhắm "> <"; pose thêm `raise_sword` (đại đao) |
| `BLS.nguyen_anh_young({pose, expr, light})` | expr mặc định `worried` |
| `BLS.ly_thuong_kiet({variant, pose, expr, light})` | [ĐỀ XUẤT] variant: `main`, `old_1104`, `silhouette`; expr mặc định `calm` |
| `BLS.linh_ly_tran({expr, light})`, `BLS.linh_tong({expr, light})` | Lính Lý–Trần, lính Tống (cầm giáo) |
| `BLS.quan_tong({expr, light, robe, robeD, wing, bo_tu})` | Quan mũ phốc đầu. `robe`/`robeD`: màu áo và màu bóng áo (vd quan triều Việt áo lam); `wing`: dài cánh mũ (2.1 kiểu Tống, 1.3 kiểu cánh chuồn); `bo_tu: true` thêm bổ tử trước ngực |
| `BLS.bac_ho({variant, pose, expr, light, ao})` | Chủ tịch Hồ Chí Minh. variant: `tran` (mặc định, chân dung), `mu_cat`, `mu_vai` (như video); `ao`: `kaki`, `oliu`; pose: `behind`, `wave`, `read`, `write`, `cane`; expr chỉ nhận `smile`, `neutral`, `thinking`, `serious`, `determined`, `calm` (biểu cảm khác tự đổi về mặc định) |
| `BLS.dan({kind, expr, light, pose, prop})` | Người Việt 1945–1954. kind: `bo_doi`, `nong_dan`, `nong_dan_nu`, `cong_nhan`, `hoc_sinh`; pose: `stand`, `wave`, `surprised`, `point` (và các tư thế chung); `prop: false` bỏ đồ cầm (đồ cầm chỉ hiện khi pose là `stand`) |
| `BLS.place(svg, {x, y, h, flip})` | Đặt nhân vật vào khung |

Hằng số: `BLS.EXPRESSIONS` (mọi biểu cảm), `BLS.EXPR_LABELS` (tên tiếng Việt), `BLS.HOST_EXPRESSIONS`, `BLS.HOST_POSES`, `BLS.BAC_HO_EXPRESSIONS`, `BLS.DAN_KINDS`, `BLS.POSES`, `BLS.COLORS` (bảng màu chung).

Tư thế dùng chung (cho các hàm vẽ tay bằng khung chung): `stand`, `point`, `point_finger`, `surprised`, `wave`, `hand_on_hilt`, `raise_sword`, `command`.

Biểu cảm dùng chung: `neutral`, `happy`, `smile`, `laugh`, `wink`, `shy`, `surprised`, `shocked`, `scared`, `worried`, `sad`, `cry`, `angry`, `furious`, `smug`, `annoyed`, `thinking`, `confused`, `serious`, `determined`; thêm cho nhân vật lịch sử: `stern`, `shout`, `shout_shut`, `cold`, `proud`, `calm`. Một số biểu cảm có hiệu ứng đi kèm (mồ hôi, nước mắt, dấu nổi giận, dấu hỏi, bong bóng suy nghĩ).

## 3. Mốc trên mặt (để thêm ria, kính, sẹo...)

Toạ độ tuyệt đối theo đơn vị R. Mắt ở x = ±dx.

| Hàm | dx | mắt y | miệng y | ghi chú |
|---|---|---|---|---|
| `host` | 0,31 | −3,27 | −2,99 | |
| `dan` (mọi kind) | 0,32 | −3,25 | −2,87 | ria của `ongRau`: đáy ở −2,88, đỉnh ở −3,14, rộng ±0,62 |
| `bac_ho` `tran`, `mu_cat` | 0,32 | −3,33 | −2,99 | |
| `bac_ho` `mu_vai` | 0,33 | −3,35 | −2,95 | |
| `tran_thu_do` | 0,32 | −3,28 | −2,79 | ria ngang ở −2,99 |
| `gia_long` | 0,32 | −3,25 | −2,81 | ria cong ở −2,95, râu dê từ −2,79 |
| `nguyen_anh_young` | 0,32 | −3,23 | −2,85 | |
| `ly_thuong_kiet` | 0,32 | −3,29 | −2,87 | |
| `linh_ly_tran`, `linh_tong` | 0,32 | −3,25 | −2,87 | |
| `quan_tong` | 0,32 | −3,25 | −2,77 | ria ngang ở −2,99 |

## 4. Mốc trên thân

- Vai: tay trước mọc từ (0,66; −2,2), tay sau từ (−0,66; −2,2).
- Bàn tay khi `stand`: (±1,04; −1,25). `point`: tay trước ở (1,55; −2,55). `wave`: (1,4; −3,1). `surprised`: (±1,45; −2,65).
- Thân `dan`: x ±0,86, y từ −2,5 tới −0,82 (`nong_dan_nu` tới −0,72); cổ áo y −2,62 tới −2,42.
- Thân `host`: x ±0,9, y từ −2,55 tới −0,78; dải áo trong trắng x ±0,23.
- Thân `bac_ho`: x ±0,86, y từ −2,5 tới −0,86; cổ đứng y −2,74 tới −2,42.
- Chân: y từ −1,0 tới 0.
- Nét viền chung: màu `#1E130D`, dày 0,058 (nét phụ 0,045–0,05). Bàn tay và mặt: `#F7F5F1`, nửa tối `#D6D3CF`.

## 5. Mã màu đổi được (dùng với `BLS_MOI.doiMau`)

Mã viết hoa đúng như trong `characters.js`. Một mã có thể dùng ở nhiều bộ phận; đổi xong phải chụp ảnh xem lại.
Không đổi: da và tay `#F7F5F1`, `#D6D3CF`, `#DCD8D2`; viền `#1E130D`; mắt `#120B08`; má hồng `#EBA0A0`.

**`BLS.dan`**

| kind | áo | bóng áo | sáng áo | quần | khác |
|---|---|---|---|---|---|
| `bo_doi` | `#6F7A4C` | `#56603A` | `#8A9562` | `#5E6842` | xà cạp `#8E8A66`; thắt lưng, báng súng `#6B4A2E`; dây súng `#5A3F26`; mũ: vành `#8E7D4C`, chóp `#B4A168`, bóng `#9C8A55`, nan `#55603A`, lá `#5C7A3A`, sao `#B3261E`/`#F4C542` |
| `nong_dan` | `#7A5534` | `#5E3F24` | `#94704A` | `#2B1D16` | cúc `#3A2616`; dây lưng `#5A3A22`; nón `#E8D09A`, `#C9AE74`, gân `#B39A62`, `#A88E55`; lúa `#B8923E`, `#E3BD63` |
| `nong_dan_nu` | `#7A5534` | `#5E3F24` | `#94704A` | `#231914` | yếm `#B3261E`; khăn `#2A1E1A`, nếp `#56463F`; liềm `#6B4A2E`, `#B9BEC2` |
| `cong_nhan` | `#3E5C7A` | `#2E4760` (cả yếm quần) | `#557696` | `#34506B` (cả túi yếm, mũ) | vành mũ `#22344A`; đai và núm mũ `#2A3F55`; búa `#6B4A2E`, `#7E868C` |
| `hoc_sinh` | `#F1EEE6` | `#D3CCBE` | `#FFFFFF` | `#2E3F5C` (cả thắt lưng) | cúc `#B9B2A4`; tóc `#231914`, `#33261F`, `#776A60` |

**`BLS.host`** (nhân vật dựng từ đây phải đổi hết màu áo, tóc và huy hiệu): áo `#8E3826`, bóng `#6E2618`, sáng `#A6472F`, ve `#B24B34`, ve sáng `#C9654B`, nếp `#6A2516`; áo trong `#FAF6EE`, `#E6DFD3`; viền vàng và cúc `#E0B25A`; huy hiệu `#E3A436`, `#A3301F`; tóc `#231914`, `#33261F`, `#776A60`, `#B9AA95`; quần `#2B1D16`; giày `#1A110C`; gậy `#4A2E1E`, đầu gậy `#C0392B`.

**`BLS.bac_ho`** (chọn `ao` trước rồi mới đổi): `kaki` áo `#BFAE7E`, bóng `#9E8C5C`, sáng `#D4C597`, nét `#7F6F44`; `oliu` áo `#66654A`, bóng `#4F4E38`, sáng `#7D7B5C`, nét `#3E3D2C`. Dép `#2A2622`.

## 6. Nhóm SVG (lớp `class`)

Mỗi hàm trả về `<g class="nv ...">`. Thứ tự vẽ thường là `shadow`, `cape`, `legs`, `arm-b`, `body`, `prop`, `head`, `arm-f` (người dẫn vẽ `prop` và `arm-b` sau `head`). Trong `head`: `blush`, `eyes`, `mouth` (gồm cả ria và râu), `hair` hoặc `hat`, `brows`, `fx`. Bàn tay là nhóm `hand` nằm trong `arm-f`/`arm-b`.

- Dùng các lớp này để làm chuyển động bằng CSS/JS: nhún cả `nv`, nháy `eyes`, vẫy `arm-f`, bay `cape`.
- Lấy, thay, bỏ một nhóm: `BLS_MOI.layNhom`, `thayNhom`, `boNhom` (đếm đúng cả nhóm lồng nhau, nên lấy được cả `head`, `arm-f`). Các hàm này chỉ đụng nhóm đầu tiên có lớp đó.
- Ghép đầu: đầu mọi nhân vật cùng tâm (0, −3,45) và cùng bán kính, nên `thayNhom(than, 'head', layNhom(nguon, 'head'))` khớp ngay.
- Bóng đen viền đỏ (dùng ở hook): `tran_thu_do` và `ly_thuong_kiet` có `variant: 'silhouette'`. Nhân vật khác: chép cách làm của hàm `toSilhouette` trong `characters.js` (đổi mọi `fill` sang `#0F0A08`, mọi `stroke` sang `#C0392B`, bỏ nhóm `eyes`, `brows`, `mouth`, `fx`).
