---
name: nguoi-dan-nhan
ten: Người dẫn Nhân
description: Cách vẽ và đặt người dẫn chuyện Nhân bằng thư viện characters.js (biến BLS).
luon-dung: true
---

# Người dẫn Nhân

Chỉ vẽ theo kiểu Short Gia Long. Không dùng các kiểu vẽ cũ (v4b, dau_tron, prompt tranh AI).

## Không được đổi
- Áo khoác dài đỏ đô, áo trong trắng, tóc xoăn đen, gậy chỉ nâu đầu đỏ, má hồng, mặt chia đôi trắng ngà / xám nhạt.
- Nhân xưng "mình".

## Vẽ bằng thư viện
- Thư viện: `.claude/skills/ve-nhan-vat/characters.js` (trong repo này), biến toàn cục `BLS`. Cách dựng nhân vật mới: skill `ve-nhan-vat`.
- `BLS.host({pose, expr, light, point, medal})`
  - pose: point | point_left | wave | surprised | explain | think | stand
  - light: 'left' (mặc định) | 'right'
  - point: [x, y] đầu gậy, theo đơn vị R, khi pose là point / point_left
- `BLS.badge({expr, pose, text, light})`: huy hiệu tròn để Nhân phản ứng giữa cảnh.
- Đặt vào cảnh: `BLS.place(svg, {x, y, h, flip})`, h là chiều cao px ứng với 5,2R.
- Danh sách biểu cảm: `BLS.EXPRESSIONS`, tên tiếng Việt ở `BLS.EXPR_LABELS`.
