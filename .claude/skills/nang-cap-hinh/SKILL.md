---
name: nang-cap-hinh
description: Nâng chất lượng hình của một tập Bàn Lịch Sử (video.html vẽ SVG) cho có ánh sáng, chiều sâu và nhịp. Gồm thư viện nang-cap.js (biến NCH) với bầu không khí theo cảnh, tia sáng, viền sáng nhân vật, bóng chân, bụi bay thị sai, tiền cảnh, camera đẩy chậm không rung, bản đồ giấy cổ, đường hành quân mực, chuyển cảnh fade. Kèm kiem-hinh.py soát mp4 thành phẩm (khung đứng yên, khung đen, cảnh quá dài, đoạn tối, vùng hình trơn). Dùng khi dựng cảnh mới, làm lại tập cũ cho đẹp hơn, hoặc soát video trước khi đăng. Đọc kèm luat-kenh và ve-nhan-vat.
---

# Nâng cấp hình

Ý tưởng mượn từ repo `doorlessai/explainer-video` (cinema.js, cinema-fx.js, sketch-fx.js, director-playbook.md, readcheck.mjs). Viết lại cho cách làm của kênh: SVG chuỗi, 2D phẳng, nét mực, Short 1080×1920.

Repo đó dùng Three.js, canvas, rung camera, neon và tông tối. Những thứ ấy trái luật kênh nên không lấy. Cũng không lấy giọng TTS và cách trộn tiếng −14 LUFS của repo đó: kênh dùng ElevenLabs và mức master riêng.

## Tệp

| Tệp | Dùng để |
|---|---|
| `nang-cap.js` | Thư viện `NCH`, chỉ trả chuỗi SVG, chỉ phụ thuộc `t` |
| `kiem-hinh.py` | Soát mp4 thành phẩm bằng ffmpeg, ghi `<tên>-kiem-hinh.md` và `<tên>-bang-loi.jpg` |
| `anh/truoc-sau-*.jpg` | Cảnh Baldwin IV trước (trái) và sau (phải) mỗi cặp |

## Bốn câu hỏi trước khi vẽ một cảnh (từ director-playbook)

1. **Câu tả cảnh:** "Người xem thấy [ai/vật] làm [hành động] ở [nơi chốn], hiểu ra [ý]." Không viết được câu này thì cảnh đang là slide.
2. **Thử 2 giây không chữ:** ẩn phụ đề và chip. Ánh sáng, cỡ người, hành động có tự kể được không?
3. **Ánh sáng là người kể:** mỗi cảnh chọn một bầu không khí (`NCH.KK`). Xen kẽ sáng và tối, đừng để năm cảnh liền một tông.
4. **Ngân sách chữ:** mỗi nhịp tối đa 1 chip + phụ đề. Chip tắt trước khi câu sau bắt đầu.

## Nhịp dựng (Progressive build)

- Mỗi 3,5–5 s đổi tiêu điểm: đẩy vào, cắt cận, đổi lớp, đổi người nói.
- Trong một nhịp: dựng khung (0–0,3 s), vẽ hành động chính (0,3–1,6 s), chốt điểm nhấn đúng chữ khoá của lời đọc (kèm tiếng động), giữ 0,8–1,2 s rồi mới chuyển.
- Không khung nào đứng yên quá 2,5 s. Cảnh tĩnh vẫn phải có `NCH.camera` đẩy chậm, `NCH.bui`, chớp mắt.

## Bầu không khí có sẵn (`NCH.KK`)

`ban_ngay`, `hoang_hon`, `sa_mac`, `nen_toi` (ánh nến), `dem`, `trong_nha`, `u_buon` (bệnh tật, mất mát), `ban_do`.
Mỗi kiểu có vị trí nguồn sáng, màu sáng, màu bóng, dải hơi xa, độ tối viền, màu viền sáng, màu bụi. Đổi `key: [x, y]` theo vị trí ngọn nến hay cửa sổ thật trong cảnh.

## Hai cách dùng

### A. Tập cũ, không sửa từng cảnh: bọc cảnh

```html
<script src="nang-cap.js"></script>
```
```js
// đặt ngay trước function frame(...)
NCH.bocCanh(SCENES, {
  sTeacher: { kk: 'nen_toi', key: [0.30, 0.55] },
  sCrusade: { kk: 'ban_do', bui: false, ban_do: true },
  sRide:    { kk: 'sa_mac', tienCanh: 'da' },
  sBlind:   { kk: 'u_buon', tia: { a: 0.25 } },
  sKerak:   { kk: 'hoang_hon', tia: true },
});
// trong frame(), ngay trước dòng phụ đề:
s += NCH.dauKhung(t);
```
Cách này chỉ phủ lớp lên trên cảnh. Nó an toàn cho ánh sáng, tia sáng, bụi, giấy bản đồ. Tiền cảnh bọc tự động thì dễ che người: luôn chụp ra xem (mục Soát).

### B. Cảnh mới: gọi từng hàm đúng lớp

Thứ tự lớp, từ xa tới gần:
1. Nền trời, nền xa → `NCH.hoiXa(kk, yChânTrời)` (núi, thành xa nhạt đi, có chiều sâu).
2. Nền giữa (thành, lều, đám đông xa).
3. Nhân vật chính: bọc `NCH.vienSang(svg, kk, huong)` (huong = phía nguồn sáng, -1 trái, 1 phải). Thêm `NCH.bongChan(x, GND, rộng)` dưới chân người và ngựa.
4. Tiền cảnh: `NCH.tienCanh('da' | 'co' | 'la' | 'man' | 'cot' | 'dam_dong', t, { y, dx, a })`. Đặt ở mép, không đè mặt, tay hay chân ngựa.
5. `NCH.tiaSang`, `NCH.bui`.
6. `NCH.anhSang(kk, t)` phủ trên cùng, dưới phụ đề.

Camera: `const c = NCH.camera(t, a, b, { tu: [540, 960, 1], den: [600, 900, 1.08] })` rồi `zoomAt(canh, c.x, c.y, c.z)`. Lớp gần trượt nhiều hơn lớp xa: `NCH.thiSai(lop, dx, sau)`. Không có rung, đúng luật kênh.

Bản đồ: `NCH.giayBanDo()` phủ thớ giấy và cháy mép. `NCH.gonBo(dBờBiển)` vẽ gợn ven bờ kiểu bản đồ xưa. `NCH.duongMuc(d, k)` vẽ đường hành quân dần theo k (0..1). Nhịp bản đồ theo luật chủ kênh: dựng khoảng 6 s, mỗi lần chỉ một đạo quân di chuyển.

Chuyển cảnh: `NCH.chuyenCanh(t, mocCat, 'den' | 'kem' | 'giay')`. Dùng `kem` cho hồi ức hay khoảnh khắc thắng.

## Đã thử trên Baldwin IV (anh/)

- Ăn ngay: tia sáng cảnh tối (1183, nhà thờ), ánh nến ấm ở cảnh người thầy, bụi bay, bản đồ có thớ giấy nhẹ, đá tiền cảnh nét mực ở cảnh cưỡi ngựa một mình.
- Hỏng lần đầu, đã sửa ngưỡng: phủ màu multiply quá đậm làm mặt xỉn, thớ giấy bản đồ quá dày, tiền cảnh mờ trông như vết bẩn. Ngưỡng hiện tại là ngưỡng đã chỉnh.
- Không bọc tự động được: tiền cảnh ở cảnh đông người (che chân ngựa, cỏ trông như cọc), cột ở cảnh sân (đè mặt trẻ). Những cảnh này đặt tiền cảnh bằng tay hoặc bỏ.
- Viền sáng nhân vật (`anh/vien-sang.jpg`, phải có viền, trái không): tách người khỏi nền tối rõ nhất. Phải bọc đúng nhóm nhân vật trong hàm cảnh (cách B). `BLS.place` đã có bóng chân riêng, nên viền sáng cũng ăn vào bóng đó thành vòng sáng dưới đất. Nếu thấy vòng đó thì giảm `day`. `NCH.bongChan` chỉ dùng cho ngựa, đồ vật và nhân vật không có bóng.

## Soát

1. Chụp các mốc quan trọng của bản cũ và bản mới, ghép đôi, mở ra xem (`ve-nhan-vat/cong-cu/chup.py`). Soi mặt, tay, chân ngựa có bị lớp mới đè không, và chữ có ra ngoài khung không.
2. Xuất xong thì chạy:
   ```bash
   python kiem-hinh.py video/ban-nhap.mp4 --ffmpeg "<đường dẫn ffmpeg>"
   ```
   Sửa các mục "Đứng yên", "Khung đen", "Cảnh dài" trước khi đăng. Mục "Cảnh dài" là gợi ý: bản đồ dựng 6 s là bình thường, nhưng cảnh 15–20 s liền một khung thì nên chia nhịp.
3. Trên Short Baldwin IV (2:43), công cụ thấy 2 chỗ đứng yên (0:44.2 dài 3,3 s; 2:21.1 dài 2,7 s) và 11 cảnh dài hơn 6 s. Dài nhất là bản đồ Thập tự chinh, 22,6 s.

## Không làm

Rung màn hình, 3D, neon, tông đỏ, hạt phim nhảy theo khung (hạt ở đây tĩnh để cache khung của render.py vẫn dùng được), `Math.random()`.
