---
name: ban-do
description: Vẽ bản đồ lịch sử kiểu bản đồ cổ cho video.html của Bàn Lịch Sử bằng ban-do.js (biến BD). Gồm biển có sóng khắc và dải nước nông, bờ biển vẽ tay, đất đổ bóng, núi đổ bóng, ký hiệu núi, rừng thông, sông nhiều lớp, vùng phe tô lan dần, mũi tên chiến dịch thon, đường đi nét đứt, khối quân, doanh trại, huy hiệu chân dung tướng, ghim thành, dải năm giấy rách, thước thời đại, la bàn, lớp giấy cũ. Dùng khi dựng hoặc làm lại cảnh bản đồ. Đọc kèm luat-kenh.
---

# Bản đồ cổ

Lấy từ hai style của `doorlessai/explainer-video`: `bazbattles-war-parchment` và `ancient-civ-mapboard`. Repo gốc vẽ bằng canvas. Ở đây viết lại thành chuỗi SVG để ghép thẳng vào `video.html`.

Ảnh trước và sau nằm trong `anh/`. `vi-du/ap-vao-baldwin.py` là bản vá áp bộ này vào tập Baldwin IV mà không sửa tệp gốc.

## Thứ tự lớp trong một bản đồ

```js
let s = BD.defs() + BD.bien();
const L = BD.dat(BD.toD([...BD.etchPts(bờ_biển_px, 11, 0.22), ...góc_khung_px]), '#D8C9A2');
s += L.duoi;                                       // thềm nước + bóng đất + màu đất
let g = BD.vung(dVùng, màuPhe, { k, tu: [x, y] }); // vùng phe, tô lan dần từ tâm
g += BD.nuiBong(dãyNúi, { ro: 110 }) + BD.dayNui(dãy, { n: 6, co: 0.7 }) + BD.rung([[cx, cy, rx, ry]]);
s += `<g clip-path="url(#${L.clip})">${g}</g>` + L.tren; // viền sáng + mực bờ
s += BD.song(điểm, 5) + BD.ho(điểm);
s += BD.chu('AI CẬP', x, y, 'vung', { z }) + BD.ghim(x, y, k, { z, vong });
s += BD.muiTen(điểm, k, { mau: BD.MAU_TEN.luc, w: 36 }) + BD.khoiQuan(x, y, { mau, goc, co_phe, t });
// sau zoomAt (toạ độ màn hình):
s += BD.giay() + BD.giayNam(540, 160, 'NĂM 1177', k) + BD.huyHieu(x, y, s, nhânVậtSVG, 'SALADIN', { phu: 'SULTAN AI CẬP' });
```

- Cảnh có zoom thì truyền `z` vào `chu` và `ghim`. Khi đó chữ và ghim giữ nguyên cỡ trên màn hình.
- Chân dung trong `huyHieu` là nhân vật của tập, đặt sao cho tâm đầu ở khoảng (0, −40). Ví dụ `saladin(t, 0, 215, 330)`. Như vậy tướng trên bản đồ và người trong cảnh là cùng một người.

## Luật kênh

- Màu mũi tên có sẵn: `MAU_TEN.vang`, `lam`, `luc`, `nau`. Không có màu đỏ.
- Mỗi phe một màu cố định, có chú giải.
- Mỗi lần chỉ một khối quân di chuyển.
- Chỉ ghi địa danh mà lời đọc có nhắc tới.
- Cờ gắn vào cán, bay phía sau và cao hơn đầu (`khoiQuan` có `co_phe`).
- Khung nào có bờ biển Việt Nam thì vẫn phải ghi Hoàng Sa, Trường Sa, Biển Đông và các đảo theo `luat-kenh`.

## Đã soát trên Baldwin IV

- Khối quân không được to quá. Ở zoom 1,6 dùng `co: 1/1.6*0.85`; to hơn là đè lên thành.
- `dayNui` để `co` khoảng 0,6–0,75.
- Lớp giấy (`BD.giay`) đặt trên bản đồ, dưới chip và phụ đề.
