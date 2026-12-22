/*
 * nhu-anh.js — bà Phạm Thị Như Anh thời nữ sinh (Hà Nội, 1971). Dùng khung-song.js (KS.ve(NV_NHU_ANH, {...})).
 * Theo hai ảnh thời trẻ đăng trên Báo Quảng Ninh và Tiền Phong: mái bằng dày, mặt tròn, mắt to, bím tóc dài vắt trước vai (phía phải người xem),
 *   sơ mi cổ bẻ. Áo xanh da trời nhạt theo lời kể. Bà là người đang sống: vẽ trân trọng, không thêm tình tiết.
 */
(function (root) {
  const A = { mau: '#bfe0f0', toi: '#7fb0cd', sang: '#e6f5fb', bong: '#2c4a78', co: '#f7fbfd', cuc: '#ffffff', dai: 0.9 };
  // Áo cánh nữ cổ lá sen, dùng lại được: AO_MAU.nu({ mau, toi, sang, bong, co, cuc, dai }, { quan, dep }). Có khai quan và giay nên bước đi được.
  const giayNu = q => K => e => { const { P, INK } = K; return P(`M${e * 12} 482Q${e * 10} 503 ${e * 26} 505H${e * 56}Q${e * 62} 494 ${e * 50} 480Z`, '#f8dcc8', INK, 4.6) + P(`M${e * 8} 500H${e * 62}V508Q${e * 34} 512 ${e * 8} 508Z`, q.dep, INK, 3.8) + P(`M${e * 20} 500Q${e * 34} 484 ${e * 50} 500`, 'none', q.dep, 6); };
  const nu = (m, q = { quan: '#2c2a38', dep: '#7a4a34' }) => Object.assign({ quan: q.quan, giay: giayNu(q),
      chan: K => { const { P, INK, clip } = K, o = e => `M${e * 2} 312L${e * 60} 312Q${e * 64} 400 ${e * 58} 484H${e * 8}Q${e * 6} 400 ${e * 2} 330Z`;
        return [-1, 1].map(e => P(`M${e * 12} 482Q${e * 10} 503 ${e * 26} 505H${e * 56}Q${e * 62} 494 ${e * 50} 480Z`, '#f8dcc8', INK, 4.6) + P(`M${e * 8} 500H${e * 62}V508Q${e * 34} 512 ${e * 8} 508Z`, q.dep, INK, 3.8) + P(`M${e * 20} 500Q${e * 34} 484 ${e * 50} 500`, 'none', q.dep, 6) + P(o(e), q.quan, INK, 6) + (K.ph() ? '' : clip(o(e), P(`M${e * 34} 330Q${e * 38} 410 ${e * 34} 480M${e * 48} 340Q${e * 52} 410 ${e * 48} 480`, 'none', '#4a4860', 3.6)))).join(''); },
      than: (K, o) => { const { P, E, LG, clip, INK } = K, c = o.than * 10, v = 138 - o.vai, L = o.L;
        const d = `M${-22 + c * 0.4} 114Q-44 ${v - 12} -60 ${v + 1}Q-70 ${v + 14} -66 184Q-56 220 -52 252Q-58 292 -64 328Q0 340 64 328Q58 292 52 252Q56 220 66 184Q70 ${v + 14} 60 ${v + 1}Q44 ${v - 12} ${22 + c * 0.4} 114L${c} 150Z`;
        const [dg, g] = LG(-L * 80, 300, L * 70, 110, m.toi, m.mau, m.sang);
        let t = `<path d="M-200 60H200V400H-200ZM${L * 24 - 64} 60Q${L * 24 - 78} 180 ${L * 24 - 54} 250Q${L * 24 - 60} 320 ${L * 24 - 66} 400H${L * 24 + 80}V60Z" fill="${m.bong}" fill-rule="evenodd" opacity="${K.ph() ? 0 : 0.22}"/>`;
        t += P(`M${c} 150Q${c + 2} 250 ${c * 0.7} 336`, 'none', INK, 3.4) + (K.ph() ? [186, 236, 290] : [178, 210, 242, 274, 306]).map(y => E(c + 1, y, 3.6, 3.6, '#fff', INK, 1.7)).join('');
        if (!K.ph()) t += P('M-54 200Q-40 210 -34 226M52 196Q42 208 38 222M-48 254Q-34 262 -22 258M48 256Q36 264 24 260M-52 296Q-42 304 -38 320M50 296Q42 306 38 322', 'none', m.toi, 3, 'opacity="0.85"');
        const co = e => P(`M${e * 22 + c * 0.4} 106Q${e * 17 + c * 0.6} 130 ${c + e * 4} 153Q${c * 0.8 + e * 18} 168 ${c * 0.8 + e * 33} 158Q${e * 46 + c * 0.4} 140 ${e * 41 + c * 0.4} 121Q${e * 34} 110 ${e * 22 + c * 0.4} 106Z`, m.co, INK, 4.8) + (K.ph() ? '' : P(`M${e * 36 + c * 0.4} 128Q${c * 0.8 + e * 38} 146 ${c * 0.8 + e * 24} 155`, 'none', m.toi, 2.6));
        return { sau: P('M-26 110Q0 88 26 110L23 126Q0 110 -23 126Z', m.toi, INK, 4.8), g, nen: dg + P(d, g, INK, 6.5) + clip(d, t), co: co(-1) + co(1) }; } }, m);
  root.AO_MAU = Object.assign(root.AO_MAU || {}, { nu });
  root.NV_NHU_ANH = {
    ten: 'Phạm Thị Như Anh', lech: 1.7,
    da: ['#e6ad98', '#fde2d0', '#fff6ec'], bong: '#a0526a', netDa: '#c47f70', maHong: 1.25, mauMat: '#6a3f2c', mauMay: '#2a1d20',
    ham: 0.12, cam: 0, mi_dai: 1, mat: { x: 32, y: 11, rx: 11.4, ry: 16.4 }, may: { y: -15, x0: 16, x1: 47, day: 6.4, vong: -3 }, mieng: [0, 58, 15],
    toc: { mau: '#2b2026', toi: '#130c11', sang: '#4d3b44', anh: '#93828e', cheTai: true,
      chom: [[-94, 28], [-102, -8], [-103, -54], [-88, -96], [-52, -122], [0, -131], [52, -122], [88, -96], [103, -54], [102, -8], [94, 28], [78, 58], [48, 80], [0, 88], [-48, 80], [-78, 58]],
      chan: 'M-70 74Q-86 44 -80 10Q-79 -6 -73 -18Q-66 -30 -58 -25Q-50 -33 -40 -26Q-30 -35 -20 -27Q-10 -36 2 -28Q12 -36 22 -27Q32 -34 42 -25Q52 -32 62 -24Q74 -18 79 -4Q86 40 70 74',
      soi: ['M-56 -32Q-52 -74 -16 -104', 'M-30 -34Q-26 -76 0 -108', 'M-6 -36Q0 -74 8 -106', 'M18 -36Q24 -76 14 -104', 'M44 -32Q48 -72 24 -102', 'M66 -26Q74 -64 44 -98', 'M-74 -20Q-80 -60 -46 -100', 'M-84 40Q-94 6 -86 -28', 'M84 40Q94 6 86 -28'],
      bong: 'M-78 -62Q0 -104 78 -62Q0 -82 -78 -62Z' },
    // bím tóc: ba lọn đan, đưa nhẹ theo đầu (o.gio tăng độ đưa)
    tocTruoc(K, C, t, o) {
      const { P, E, INK, f1, muot } = K, g = o.gio || 0, s = o.bim || 1, x0 = s * 62 - C.sy * 26, n = 8; let r = '', net = '', to = '', soi = '';
      const at = i => { const u = i / n, d = Math.sin(t * 1.5 - u * 1.8) * (2 + 7 * g) * u; return [x0 + s * (10 * Math.sin(u * 2.4)) - s * 12 * u + d, 74 + u * 190]; };
      for (let i = 0; i < n; i++) { const a = at(i), b = at(i + 1), w = 17 - i * 0.75, e = i % 2 ? 1 : -1, cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2;
        const L1 = `M${f1(cx + e * w)} ${f1(cy - 15)}Q${f1(cx + e * (w + 5))} ${f1(cy + 6)} ${f1(cx - e * w * 0.55)} ${f1(cy + 21)}Q${f1(cx - e * w * 1.15)} ${f1(cy + 8)} ${f1(cx - e * w * 0.2)} ${f1(cy - 9)}Q${f1(cx + e * w * 0.3)} ${f1(cy - 19)} ${f1(cx + e * w)} ${f1(cy - 15)}Z`;
        r += P(L1, i % 2 ? '#2b2026' : '#362830', INK, 4.6) + (K.ph() ? '' : P(`M${f1(cx + e * w * 0.66)} ${f1(cy - 8)}Q${f1(cx + e * w * 0.7)} ${f1(cy + 4)} ${f1(cx - e * w * 0.1)} ${f1(cy + 11)}`, 'none', '#7d6b77', 2.8, 'opacity="0.8"')); }
      const z = at(n), q = at(n + 0.6);
      const duoi = P(`M${f1(z[0] - 7)} ${f1(z[1] + 2)}Q${f1(z[0] - 13)} ${f1(z[1] + 20)} ${f1(q[0] - 3)} ${f1(z[1] + 38)}Q${f1(q[0] + 14)} ${f1(z[1] + 22)} ${f1(z[0] + 8)} ${f1(z[1] + 2)}Z`, '#2b2026', INK, 4.6);
      const no = P(`M${f1(z[0])} ${f1(z[1])}Q${f1(z[0] - 22)} ${f1(z[1] - 14)} ${f1(z[0] - 22)} ${f1(z[1] + 6)}Q${f1(z[0] - 12)} ${f1(z[1] + 12)} ${f1(z[0])} ${f1(z[1] + 2)}Q${f1(z[0] + 14)} ${f1(z[1] + 14)} ${f1(z[0] + 22)} ${f1(z[1] + 4)}Q${f1(z[0] + 20)} ${f1(z[1] - 14)} ${f1(z[0])} ${f1(z[1])}Z`, '#e2574c', INK, 4) + E(z[0], z[1] + 1, 5.5, 5.5, '#f07a6c', INK, 3);
      return r + duoi + no;
    },
    daTay: '#feeadb', dang: { vai: 51, co: 19, tay: [79, 68], ong: [40, 32, 26], ban: 0.88 },
    aoMacDinh: 'nu_sinh',
    ao: { nu_sinh: nu(A) },
    mu: {},
  };
})(typeof window !== 'undefined' ? window : globalThis);
