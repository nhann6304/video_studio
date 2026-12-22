/*
 * nhan-vat-mau.js — KHUÔN nhân vật mới (biến NV_MAU). Chép thành nguoi/<ten>.js rồi đổi từng mục. Nạp sau nguoi/thac.js.
 * Người thật: tra ảnh tư liệu trước, ghi nguồn và nét nhận diện vào đầu tệp này. Nhận diện nằm ở TÓC, HÀM, CHÂN MÀY, ÁO; đổi ít nhất ba thứ đó.
 * Mẫu dưới đây: bác nông dân áo nâu, tóc ngắn, da sạm.
 */
(function (root) {
  const G = root.NV_THAC, { soMi, dep } = root.AO_MAU;   // áo khác: quanPhuc(mau, quan, giay)
  root.NV_MAU = Object.assign({}, G, {
    ten: 'Bác nông dân', lech: 2.3,                        // lech: số riêng mỗi người, để thở và chớp mắt lệch nhau
    // --- da: [tối, chính, sáng]; daTay = màu bàn tay (hơi sáng hơn màu chính)
    da: ['#b97f5e', '#e3b48f', '#f3d6ba'], daTay: '#e8bd9a', netDa: '#9c5c45', maHong: 0.5,
    // --- mặt, toạ độ ở mặt nhìn thẳng, tâm đầu (0,0), mặt rộng 176 cao 188
    ham: 0.24,                                             // 0.05 hàm vuông .. 0.3 cằm thon
    cam: 4,                                                // cằm dài thêm (0..6)
    mat: { x: 31, y: 9, rx: 10.4, ry: 14 },                // x: cách giữa hai mắt; ry nhỏ = mắt già hơn. Nữ thêm mi_dai: 1
    may: { y: -18, x0: 14, x1: 50, day: 11, vong: 0 },     // day: 6 nữ, 9 trẻ, 12 rậm
    mieng: [0, 57, 21],                                    // [x, y, nửa bề rộng]
    // --- tóc: chom = bóng ngoài (đi vòng từ thái dương trái lên đỉnh sang phải rồi xuống sau gáy); chan = đường chân tóc trái → phải, chỉ lệnh M L Q C viết hoa
    toc: { mau: '#2b2422', toi: '#14100f', sang: '#564a45', anh: '#8d7f8a',
      chom: [[-88, 14], [-98, -18], [-99, -56], [-84, -92], [-50, -116], [2, -122], [56, -114], [87, -90], [100, -54], [98, -18], [88, 14], [66, 40], [0, 60], [-66, 40]],
      chan: 'M-87 20Q-84 0 -79 -18Q-74 -46 -50 -58Q-10 -68 34 -62Q66 -54 76 -28Q81 -14 82 -2Q85 8 87 20',
      soi: ['M-46 -66Q-30 -94 8 -100'] },
    aoMacDinh: 'ao_nau',
    ao: { ao_nau: soMi({ mau: '#8a6244', toi: '#5f3f2a', sang: '#a97e5c', bong: '#2e1a10', co: '#97704f', cuc: '#e6d6b8', dai: 0.6 }, { quan: '#3b3634', quanToi: '#262221' }, dep) },
  });
})(typeof window !== 'undefined' ? window : globalThis);
