---
name: nhan-vat-cung-dinh
description: Nét nhân vật mới của Bàn Lịch Sử (chủ kênh duyệt 21/12/2026), lấy từ style nation-animated-chronicle của repo doorlessai/explainer-video. Mỗi nhân vật chính là một tệp vẽ tay riêng trong nguoi/ (mặt nghiêng 3/4, da chuyển màu, hai mảng bóng cứng, mắt bầu dục có chấm sáng, mày nêm, áo có khối và chi tiết riêng, tay với chạm đồ vật). Dùng khi vẽ nhân vật mới hoặc cảnh cận, bàn bản đồ, đối thoại. Đọc kèm luat-kenh, giu-dung-lich-su, ban-do.
---

# Nhân vật nét mới

Mẫu đã duyệt: `nguoi/hitler.js`. Ảnh: `anh/hitler-bang.jpg` (6 trạng thái) và `anh/hitler-ban-do.jpg` (cảnh bàn bản đồ 1939).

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
