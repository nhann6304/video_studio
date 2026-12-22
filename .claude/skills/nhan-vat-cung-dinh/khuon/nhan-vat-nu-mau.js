/*
 * nhan-vat-nu-mau.js — KHUÔN nhân vật nữ (biến NV_NU_MAU). Chép thành nguoi/<ten>.js, đổi tên biến, đổi từng mục. Nạp sau nguoi/thac.js và nguoi/nhu-anh.js.
 * Mẫu: cô gái làng, tóc rẽ ngôi giữa buộc hai túm thấp, áo cánh tím khoai, quần đen. Nhân vật hư cấu.
 * Giữ nguyên dòng Object.assign({}, root.NV_NHU_ANH, ...): các mục không ghi ở đây (mí mắt, vai, thân) lấy từ đó.
 * Tóc: đừng để tóc sát đầu như mũ úp. Tóc dài thì phải có phần buông (tocTruoc). Có sẵn hai kiểu: haiTum(màu tóc, màu dây) dưới đây và bím dài NV_NHU_ANH.tocTruoc.
 */
(function (root) {
  // K = bộ bút vẽ (P path, E elip, INK màu mực), C.sy = sin góc quay đầu (−0.5..0.5) để túm tóc dời theo đầu
  const haiTum = (toc, day) => (K, C, t) => [-1, 1].map(s => { const { P, INK, f1 } = K, x = s * 72 - C.sy * 24, d = Math.sin(t * 1.5 + s) * 3;
    return P(`M${f1(x - 15)} 58Q${f1(x + s * 34 - 6)} 104 ${f1(x + s * 16 + d - 10)} 176Q${f1(x + s * 6 + d)} 158 ${f1(x + s * 4 + d)} 168Q${f1(x - s * 2 + d)} 140 ${f1(x - 6)} 112Q${f1(x - 18)} 90 ${f1(x - 15)} 58Z`, toc, INK, 5)
      + P(`M${f1(x - 16)} 74Q${f1(x)} 86 ${f1(x + 15)} 74`, 'none', INK, 15) + P(`M${f1(x - 15)} 74Q${f1(x)} 85 ${f1(x + 14)} 74`, 'none', day, 8); }).join('');
  root.NV_NU_MAU = Object.assign({}, root.NV_NHU_ANH, {
    ten: 'Cô gái làng', lech: 3.1,
    da: ['#d69b80', '#f4cfb4', '#fde8d8'], daTay: '#f7d8c0',
    ham: 0.2, cam: 2, mat: { x: 31, y: 10, rx: 11, ry: 15 }, may: { y: -15, x0: 15, x1: 48, day: 6, vong: -5 }, mieng: [0, 58, 15],
    toc: { mau: '#1f1a1e', toi: '#0e0a0d', sang: '#3d3238', anh: '#7d707a', cheTai: true,
      chom: [[-90, 30], [-99, -6], [-100, -52], [-84, -92], [-48, -118], [0, -122], [48, -118], [84, -92], [100, -52], [99, -6], [90, 30], [72, 56], [44, 78], [0, 86], [-44, 78], [-72, 56]],
      chan: 'M-72 66Q-86 30 -80 -4Q-72 -44 -40 -58Q-16 -68 0 -82Q16 -68 40 -58Q72 -44 80 -4Q86 30 72 66',
      soi: ['M-4 -114Q-40 -100 -68 -54', 'M4 -114Q40 -100 68 -54', 'M-10 -98Q-44 -84 -76 -28', 'M10 -98Q44 -84 76 -28'] },
    tocTruoc: haiTum('#1f1a1e', '#c99a48'),
    aoMacDinh: 'ao_canh',
    ao: { ao_canh: root.AO_MAU.nu({ mau: '#8d6a88', toi: '#64475f', sang: '#b08cab', bong: '#2e1830', co: '#a17d9b', cuc: '#f1e2c8', dai: 0.9 }, { quan: '#2f2c36', dep: '#6f4630' }) },
  });
})(typeof window !== 'undefined' ? window : globalThis);
