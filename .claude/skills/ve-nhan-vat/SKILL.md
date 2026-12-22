---
name: ve-nhan-vat
description: Vẽ nhân vật kênh YouTube Bàn Lịch Sử (@banlichsu) đúng nét Short Gia Long bằng thư viện SVG characters.js (biến toàn cục BLS), và làm phác thảo nhân vật mới cho một tập. Dùng khi cần vẽ hoặc đặt nhân vật vào cảnh video.html (người dẫn Nhân, Chủ tịch Hồ Chí Minh, Trần Thủ Độ, Gia Long, Nguyễn Ánh, Lý Thường Kiệt, lính, dân 1945–1954), đổi biểu cảm hay tư thế, hoặc khi kịch bản cần nhân vật chưa có trong thư viện (dựng từ BLS.dan, BLS.host, BLS.bac_ho: đổi màu áo, thêm ria mép, đổi mũ, tóc, ghép đầu) rồi chụp ảnh xem trước bằng Edge/Chrome headless.
---

# Vẽ nhân vật Bàn Lịch Sử (nét cũ)

> Tập mới từ 22/12/2026 dùng skill `nhan-vat-cung-dinh`. Skill này giữ lại để sửa các tập cũ và khi chủ kênh yêu cầu đúng nét này.

Kênh làm video lịch sử Việt Nam dạng hoạt hình vector 2D dựng bằng code: mỗi tập là một trang `video.html` vẽ SVG theo thời gian, xuất video bằng Edge headless + ffmpeg. Nhân vật luôn lấy từ `characters.js`, không vẽ lại từ đầu, không đổi ngoại hình nhân vật đã có.

Đọc kèm hai skill trong cùng repo: `luat-kenh` (luật hình bắt buộc: không chữ Hán, cờ, tay chạm đồ cầm...) và `nguoi-dan-nhan` (những gì không được đổi ở người dẫn Nhân).

## Tệp trong skill này

| Tệp | Dùng để |
|---|---|
| `characters.js` | Thư viện nhân vật (bản sao, nét 3). Không sửa khi làm một tập |
| `xem-truoc.html` | Bảng mọi nhân vật, biểu cảm, tư thế; mục 9 là các mẫu dựng thêm |
| `tham-khao.md` | Danh mục hàm, toạ độ mắt, miệng, vai, tay, mã màu đổi được, các nhóm SVG |
| `vi-du/nhan-vat-moi.js` | Công cụ `doiMau`, `layNhom`, `thayNhom`, `boNhom` và mẫu `ongRau`, `baoVe` (biến `BLS_MOI`) |
| `vi-du/phac-thao-mau.html` | Trang phác thảo mẫu: chép sang thư mục tập rồi khai báo nhân vật mới |
| `cong-cu/chup.py` | Chụp ảnh một trang bằng Edge/Chrome headless |
| `cong-cu/dong-goi.py` | Gộp các `<script src>` vào trang thành một tệp tự chứa |
| `anh/` | Ảnh chụp sẵn của `xem-truoc.html` và `phac-thao-mau.html`, để biết trang chạy đúng trông thế nào |

## Dùng thư viện trong một cảnh

```html
<script src="characters.js"></script>
<script>
  // vẽ theo đơn vị R (bán kính đầu); BLS.place đưa vào khung 1080×1920
  // (x, y) = điểm giữa hai bàn chân, h = chiều cao px, flip = quay sang trái
  scene.innerHTML += BLS.place(BLS.host({ pose: 'point', expr: 'serious' }), { x: 250, y: 1480, h: 820 });
  scene.innerHTML += BLS.place(BLS.bac_ho({ pose: 'wave', expr: 'smile' }), { x: 760, y: 1480, h: 780 });
</script>
```

Đặt đầu gậy người dẫn vào một toạ độ px, danh sách hàm và tuỳ chọn: xem `tham-khao.md`. Mỗi bộ phận là một nhóm `<g class="...">` (`head`, `eyes`, `mouth`, `arm-f`, `cape`...) để làm chuyển động.

## Làm phác thảo nhân vật mới

1. **Liệt kê.** Đọc kịch bản của tập (`kich-ban.md`), ghi các nhân vật cần có. So với `xem-truoc.html`: nhân vật nào dùng lại được, nhân vật nào phải dựng mới.
2. **Chọn gốc gần nhất.**

   | Cần vẽ | Gốc | Bắt buộc |
   |---|---|---|
   | Dân thường, bộ đội, công nhân, học sinh 1945–1954 | `BLS.dan({ kind })` | |
   | Người mặc áo khoác dài, vest | `BLS.host(...)` | Đổi hết màu áo, màu huy hiệu, thay tóc xoăn, không dùng gậy chỉ, để không ai nhầm với Nhân |
   | Cán bộ áo cổ đứng 4 túi | `BLS.bac_ho(...)` | Chỉ lấy thân; thay cả nhóm `head` (tóc bạc, ria, chòm râu là nét nhận diện của Bác) |
   | Quan lại áo dài mũ cánh | `BLS.quan_tong({ robe, robeD, wing, bo_tu })` | Quan triều Việt: đổi màu áo, cánh ngắn |
   | Lính cổ đại | `BLS.linh_ly_tran`, `BLS.linh_tong` | |

3. **Dựng trong tệp của tập**, không sửa `characters.js`. Nạp `characters.js` rồi `vi-du/nhan-vat-moi.js` (chép tệp này sang tập nếu cần), viết hàm nhân vật mới trong `video.html` hoặc một tệp `.js` riêng của tập. Ba cách, từ dễ tới khó:
   - **Đổi màu:** `BLS_MOI.doiMau(svg, [[màuCũ, màuMới], ...])`. Mã màu cũ của từng gốc nằm ở `tham-khao.md` mục 5. Giữ nguyên màu da, viền, mắt.
   - **Thêm chi tiết:** nối thêm một đoạn SVG theo đơn vị R vào sau chuỗi (ria mép, kính, khăn, phù hiệu, đồ cầm). Toạ độ mắt, miệng, vai, tay ở `tham-khao.md` mục 3 và 4. Viền `stroke="#1E130D"`, dày 0.045–0.058.
   - **Thay hoặc bỏ cả bộ phận:** `BLS_MOI.thayNhom(svg, 'hat', muMoi)`, `BLS_MOI.boNhom(svg, 'prop')`; ghép đầu người này vào thân người kia: `BLS_MOI.thayNhom(than, 'head', BLS_MOI.layNhom(nguon, 'head'))`.

   Mẫu đã dùng thật (tập "Vị khách trên lầu"):

   ```js
   // Ông Râu: công nhân đổi sang áo sẫm, thêm ria mép to ngay trên miệng
   const ongRau = (o = {}) => BLS_MOI.doiMau(
       BLS.dan(Object.assign({ kind: 'cong_nhan', pose: 'stand', expr: 'serious', prop: false }, o)), BLS_MOI.RAU_COL
     ) + BLS_MOI.RIA_RAU;
   // Bảo vệ thời Việt Bắc: bộ đội đổi sang ka-ki nâu, giữ mũ nan lá ngụy trang
   const baoVe = (o = {}) => BLS_MOI.doiMau(
       BLS.dan(Object.assign({ kind: 'bo_doi', pose: 'stand', expr: 'neutral', prop: false }, o)), BLS_MOI.LINH_COL);
   scene.innerHTML += BLS.place(ongRau({ expr: 'smile' }), { x: 770, y: 1150, h: 620 });
   ```

   `BLS_MOI.minhHoa.canBo` (thân `bac_ho` + đầu `dan`) và `BLS_MOI.minhHoa.ongGiao` (thân `host` đổi màu, tóc bạc) là hai mẫu minh hoạ cách làm với gốc `bac_ho` và `host`, chưa dùng trong tập nào.

4. **Làm trang phác thảo.** Chép `vi-du/phac-thao-mau.html` vào thư mục tập thành `phac-thao-nhan-vat.html`, sửa hai đường dẫn `<script src>`, khai báo nhân vật trong mảng `MOI` (tên, hàm vẽ, gốc để so, biểu cảm, tư thế cần xem). Trang tự vẽ: gốc cạnh bản mới, `light: 'right'`, lật ngang, các biểu cảm, các tư thế, cảnh thử 1080×1920 cạnh người dẫn.
5. **Chụp ảnh và tự xem.** `python cong-cu/chup.py <trang.html> <anh.png>` (xem mục dưới). Mở ảnh, sửa, chụp lại tới khi ổn.
6. **Tự soát** theo danh sách dưới.
7. **Báo chủ kênh:** dùng lại nhân vật nào, dựng mới nhân vật nào (kèm đường dẫn ảnh), chỗ nào cần duyệt. Chỉ đưa nhân vật mới vào `characters.js` khi chủ kênh đồng ý.

## Tự soát trước khi báo xong

- Mặt vẫn chia đôi sáng tối, mắt chấm có đốm trắng, không mũi, không tai; tay găng trắng; viền tối đậm như nhân vật gốc.
- Không nhân vật mới nào trông giống người dẫn Nhân (tóc xoăn đen, áo đỏ đô, gậy đầu đỏ) hay Chủ tịch Hồ Chí Minh (tóc bạc, chòm râu).
- Đổi màu không lan sang chỗ không muốn (một mã màu có thể dùng ở nhiều bộ phận, xem `tham-khao.md`).
- Đồ cầm chạm tay; không có chữ Hán; trang phục đúng thời kỳ của tập.
- Đứng cạnh `BLS.host` cùng cỡ thấy cân; nhân vật phụ đứng hàng sau vẽ nhỏ hơn nhân vật chính khoảng 0,5–0,6 lần.
- Lật ngang và `light: 'right'` vẫn ổn; biểu cảm có hiệu ứng (mồ hôi, dấu hỏi) không bị mũ che.
- Trang không báo lỗi: nếu có lỗi JS, trang hiện ô đỏ "Lỗi khi vẽ" và tiêu đề trang không có chữ "xong".

## Chụp ảnh xem trước

```bash
# đứng ở thư mục skill này
python cong-cu/chup.py xem-truoc.html anh/xem-truoc.png --rong 1500 --cao 5800 --ti-le 0.5
python cong-cu/chup.py vi-du/phac-thao-mau.html anh/phac-thao-mau.png --rong 1400 --cao 3700 --ti-le 0.5
```

`chup.py` tự tìm Edge ở `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`, rồi Chrome, Chromium, Edge trên macOS/Linux; đặt biến môi trường `TRINH_DUYET` nếu trình duyệt nằm chỗ khác. Không có Python thì gọi thẳng trình duyệt:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --disable-gpu --hide-scrollbars `
  --user-data-dir="$env:TEMP\bls_chup" --window-size=1500,5800 --virtual-time-budget=5000 `
  --screenshot="$PWD\anh.png" "file:///D:/duong/dan/xem-truoc.html"
```

Trang tải font Be Vietnam Pro từ Google Fonts; không có mạng thì chữ nhãn dùng Segoe UI hoặc Arial, hình nhân vật không đổi. Cần mở trang ở nơi không nạp được tệp bên cạnh (khung trình duyệt mở dạng `data:`): `python cong-cu/dong-goi.py <trang.html>` tạo bản `-tu-chua.html`.
