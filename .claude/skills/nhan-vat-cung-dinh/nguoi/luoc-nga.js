/*
 * luoc-nga.js — MẪU nhân vật Nam Bộ: nhân vật truyện "Chiếc lược ngà". Nạp sau nguoi/nam-bo.js. Nhân vật hư cấu, vẽ theo chi tiết trong truyện:
 *   ông Sáu: vết thẹo dài ở má PHẢI (phía trái hình). NV_SAU thường, NV_SAU_DO thẹo ửng đỏ khi xúc động, NV_SAU_ANH trẻ, chưa có thẹo (trong tấm ảnh cũ)
 *   bé Thu tám tuổi: tóc cắt ngang vai, áo bông đỏ, quần đen. NV_THU_LON: cô giao liên.
 */
(function (root) {
  const { baBa, baBaNu } = root.AO_MAU, T = root.NV_THAC, N = root.NV_NHU_ANH, S = root.SINH_VIEN;
  const DEN = { mau: '#474b57', toi: '#2e313b', sang: '#6a6f7e', bong: '#15161c', co: '#545968', cuc: '#d9d2c0', dai: .93 }, QD = { quan: '#2f3038', quanToi: '#1e1f26', dep: '#5a4030', da: '#dfae88' };
  const NAU = { mau: '#8a6446', toi: '#5f432d', sang: '#ab8361', bong: '#2e1a10', co: '#997253', cuc: '#e6d6b8', dai: .93 };
  const toc = (mau, chom, chan, soi, them) => Object.assign({ mau, toi: '#120d10', sang: '#4a3f42', anh: '#8d7f8a', chom, chan, soi }, them);
  const vien = [[88, 14], [66, 40], [0, 60], [-66, 40]];
  const sau = muc => Object.assign({}, T, { ten: 'Ông Sáu', lech: 1.1,
    da: ['#b57c5b', '#dfae88', '#f0d0b2'], daTay: '#e3b592', netDa: '#955640', maHong: .45, ham: .2, cam: 5,
    mat: { x: 31, y: 9, rx: 10.6, ry: 14.4 }, may: { y: -18, x0: 13, x1: 50, day: 11, vong: -1 }, mieng: [0, 58, 19],
    toc: toc('#2a2221', [[-88, 14], [-98, -18], [-101, -58], [-88, -98], [-54, -122], [-8, -132], [44, -126], [84, -102], [101, -60], [98, -18], ...vien],
      'M-87 20Q-83 2 -79 -16Q-76 -40 -58 -54Q-46 -62 -34 -60Q-12 -42 26 -42Q56 -42 72 -28Q80 -14 82 -2Q85 8 87 20', ['M-34 -66Q0 -100 48 -92', 'M-28 -60Q14 -78 70 -52', 'M-52 -62Q-70 -84 -72 -56']),
    kep: (C, K) => root.NB.theo(C, K, muc) + [-1, 1].map(e => K.P(C.d(`M${e * 22} 30Q${e * 31} 34 ${e * 40} 30`), 'none', '#955640', 2.8, 'opacity=".6"')).join(''),
    aoMacDinh: 'ba_ba', ao: { ba_ba: baBa(DEN, QD, { khan: '#33363f' }), khong_khan: baBa(DEN, QD) }, mu: {} });
  root.NV_SAU = sau(0); root.NV_SAU_DO = sau(1);
  root.NV_SAU_ANH = Object.assign({}, sau(0), { ten: 'Ông Sáu trong ảnh', da: ['#c98d6c', '#edc6a5', '#fbe6d0'], daTay: '#f0cdae', cam: 3, maHong: .7, kep: null });
  root.NV_BA = Object.assign({}, S[2], { ten: 'Ông Ba', lech: 2.9, da: ['#c08a66', '#e6bd97', '#f5dabd'], daTay: '#e9c4a0', netDa: '#a1614a', maHong: .5, ham: .05, cam: 1,
    mat: { x: 32, y: 9, rx: 10, ry: 13 }, may: { y: -17, x0: 15, x1: 52, day: 13, vong: 0 }, mieng: [0, 60, 20],
    toc: toc('#3a3230', [[-88, 14], [-98, -18], [-98, -56], [-82, -90], [-48, -110], [2, -115], [52, -110], [84, -90], [98, -56], [98, -18], ...vien],
      'M-87 20Q-84 -2 -80 -20Q-78 -50 -58 -66Q-20 -78 22 -74Q62 -70 77 -40Q81 -18 82 -2Q85 8 87 20', ['M-44 -80Q-20 -100 20 -98', 'M20 -84Q50 -86 66 -66']),
    // ria mép, để không lẫn với ông Sáu
    kep: (C, K) => K.P(C.d('M-20 49Q-10 40 0 43Q10 40 20 49Q10 48 0 49Q-10 48 -20 49Z', 1.03), '#3a3230', K.INK, 2.4) + root.NB.nep(C, K, '#a1614a', .55),
    aoMacDinh: 'ba_ba', ao: { ba_ba: baBa(NAU, { quan: '#3b3634', quanToi: '#262221' }, { khan: '#9c4038' }) }, mu: {} });

  // ---- bé Thu: tóc ngang vai. Khối tóc sau vẽ sau cổ (gay), hai mảng bên vẽ trước vai (tocTruoc)
  const MT = '#241c20';
  const DO = { mau: '#c4483c', toi: '#8c2d26', sang: '#dd7466', bong: '#4a1512', co: '#d86a5c', cuc: '#f4e2c2', dai: .9 };
  const tocNgangVai = (K, C, t) => [-1, 1].map(e => { const q = C.sy, d = Math.sin(t * 1.5 + e) * 2.4, x = e * 86 - q * 22, w = 21 + 7 * Math.max(0, -e * q * 2);
    return K.P(`M${f(x - w * (e > 0 ? 1 : .55))} 20Q${f(x + e * 14)} 60 ${f(x + e * 6 + d)} 132Q${f(x - e * 14 + d)} 140 ${f(x - e * 32 + d)} 130Q${f(x - e * 24)} 88 ${f(x - e * w * .9)} 40Z`, MT, K.INK, 5.5) + K.P(`M${f(x + e * 1)} 62Q${f(x + e * 2)} 96 ${f(x - e * 4 + d)} 122`, 'none', '#4a3f42', 3.6); }).join(''), f = v => (Math.round(v * 10) / 10).toString();
  root.NV_THU = Object.assign({}, N, { ten: 'Bé Thu', lech: 3.3, tile: .78, dang: { vai: 51, co: 19, tay: [86, 74], ong: [40, 32, 26], ban: .92 },
    da: ['#d99a7a', '#f6cfae', '#fde6d2'], daTay: '#f8d6b8', netDa: '#bb735c', maHong: 1.35, ham: .03, cam: -3, mi_dai: 1,
    mat: { x: 34, y: 17, rx: 13, ry: 18 }, may: { y: -13, x0: 18, x1: 48, day: 6.5, vong: -3 }, mieng: [0, 62, 13],
    toc: toc(MT, [[-95, 34], [-104, -4], [-105, -52], [-90, -96], [-54, -122], [0, -131], [54, -122], [90, -96], [105, -52], [104, -4], [95, 34], [84, 62], [50, 84], [0, 90], [-50, 84], [-84, 62]],
      'M-76 74Q-88 44 -83 8Q-82 -20 -76 -34Q-60 -27 -46 -33Q-36 -26 -20 -33Q-8 -26 8 -33Q24 -26 38 -33Q54 -27 76 -34Q82 -20 83 8Q88 44 76 74', ['M-50 -30Q-46 -76 -14 -106', 'M-6 -30Q0 -74 6 -108', 'M40 -30Q46 -72 24 -104', 'M-84 20Q-94 -10 -84 -50', 'x', 'x'].filter(d => d !== 'x'), { cheTai: true }),
    gay: (K, o) => { const q = (o.quay || 0) * 10; return K.P(`M${f(-96 - q)} 10Q${f(-106 - q)} 90 ${f(-92 - q)} 126Q${f(-q)} 142 ${f(92 - q)} 126Q${f(106 - q)} 90 ${f(96 - q)} 10Z`, '#171114', K.INK, 6); },
    tocTruoc: tocNgangVai, aoMacDinh: 'bong_do', ao: { bong_do: baBaNu(DO, { quan: '#2f3038', dep: '#f3cda9' }, { hoa: '#fbe3c6' }) } });

  // ---- Thu lớn: tóc dài buông sau lưng, một lọn trước vai; bà ba đen, khăn rằn
  const locDai = (K, C, t) => { const q = C.sy, d = Math.sin(t * 1.3) * 3, x = 70 - q * 26; return K.P(`M${f(x - 12)} 48Q${f(x + 26)} 110 ${f(x + 10 + d)} 214Q${f(x - 2 + d)} 236 ${f(x - 16 + d)} 212Q${f(x - 6)} 130 ${f(x - 26)} 84Z`, MT, K.INK, 5) + K.P(`M${f(x + 2)} 90Q${f(x + 8)} 150 ${f(x - 3 + d)} 206`, 'none', '#4a3f42', 3.6); };
  root.NV_THU_LON = Object.assign({}, N, { ten: 'Thu, cô giao liên', lech: 4.1, da: ['#d39775', '#f1c8a6', '#fbe2cb'], daTay: '#f4cfb0', netDa: '#b56f58', maHong: 1, ham: .16, cam: 1,
    mat: { x: 32, y: 11, rx: 11.6, ry: 16 }, may: { y: -16, x0: 16, x1: 48, day: 7, vong: -3 }, mieng: [0, 58, 16],
    toc: toc(MT, N.toc.chom, 'M-72 70Q-86 34 -81 0Q-76 -34 -52 -52Q-34 -66 -22 -78Q-4 -52 34 -44Q66 -36 78 -6Q86 34 72 70', ['M-26 -92Q-60 -78 -78 -34', 'M-16 -88Q30 -78 74 -36', 'M-10 -98Q40 -96 78 -56'], { cheTai: true }),
    tocSau: (K, C, t) => { const d = Math.sin(t * 1.1) * 3; return K.P(`M-88 0Q-96 120 ${f(-66 + d)} 236Q${f(d)} 258 ${f(66 + d)} 236Q96 120 88 0Z`, '#171114', K.INK, 6); },
    tocTruoc: locDai, aoMacDinh: 'giao_lien', ao: { giao_lien: baBaNu(DEN, QD, { khan: '#33363f' }) } });

  // ---- bà ngoại: tóc bạc búi sau gáy
  const TIM = { mau: '#7f6f86', toi: '#574b5e', sang: '#a394aa', bong: '#241c2a', co: '#90809a', cuc: '#e9dfe6', dai: .93 };
  root.NV_NGOAI = Object.assign({}, N, { ten: 'Bà ngoại', lech: 5.2, da: ['#c79274', '#e9c3a2', '#f6dcc2'], daTay: '#ecc9aa', netDa: '#a76a54', maHong: .6, mauMay: '#8d8583', mi_dai: 0, ham: .1, cam: 2,
    mat: { x: 31, y: 12, rx: 9.6, ry: 12 }, may: { y: -14, x0: 16, x1: 48, day: 6, vong: -4 }, mieng: [0, 60, 15],
    toc: { mau: '#b9b2ae', toi: '#7c7472', sang: '#ded8d2', anh: '#efeae4',
      chom: [[-88, 14], [-98, -18], [-98, -56], [-82, -92], [-46, -114], [0, -119], [46, -114], [82, -92], [98, -56], [98, -18], ...vien],
      chan: 'M-87 20Q-84 -4 -78 -22Q-66 -48 -36 -60Q-14 -68 0 -80Q14 -68 36 -60Q66 -48 78 -22Q84 -4 87 20', soi: ['M-6 -96Q-46 -84 -78 -40', 'x', 'x', 'M6 -96Q46 -84 78 -40'] },
    tocSau: (K, C) => { const q = C.sy; return K.E(-q * 120, 58, 40, 30, '#a9a19d', K.INK, 6); },
    tocTruoc: null, kep: (C, K) => root.NB.nep(C, K, '#a76a54', 1),
    aoMacDinh: 'ba_ba', ao: { ba_ba: baBaNu(TIM, { quan: '#2f3038', dep: '#5a4030' }) } });
  root.NV_NGOAI.toc.soi = ['M-6 -96Q-46 -84 -78 -40', 'M0 -90L0 -84', 'M0 -90L0 -84', 'M6 -96Q46 -84 78 -40'];

  // ---- má của Thu: tóc búi thấp, bà ba xanh
  const XANH = { mau: '#5f8486', toi: '#41605f', sang: '#86a9a8', bong: '#1c2e2e', co: '#6f9596', cuc: '#e8e4d2', dai: .93 };
  root.NV_MA = Object.assign({}, root.NV_THU_LON, { ten: 'Má bé Thu', lech: 2.2, ham: .13, tocTruoc: null, tocSau: (K, C) => K.E(-C.sy * 120, 62, 46, 34, '#171114', K.INK, 6), aoMacDinh: 'ba_ba', ao: { ba_ba: baBaNu(XANH, QD) } });

  // ---- bà con đến tiễn (người vô danh)
  const ao = (mau, toi, co) => Object.assign({}, NAU, { mau, toi, co }), nam = (i, m, t, c, k) => Object.assign({}, S[i], { ten: 'Bà con', lech: i * 1.3 + .7, da: root.NV_BA.da, daTay: root.NV_BA.daTay, netDa: '#a1614a', aoMacDinh: 'ba_ba', ao: { ba_ba: baBa(ao(m, t, c), QD, k ? { khan: k } : {}) } });
  root.BA_CON = [nam(0, '#7c8a5c', '#56613e', '#8d9b6b'), Object.assign({}, root.NV_MA, { ten: 'Bà con', lech: 4.4, ao: { ba_ba: baBaNu(Object.assign({}, TIM, { mau: '#a8734e', toi: '#7a4f33', co: '#b98560' }), QD) } }), nam(2, '#5d6c84', '#414d61', '#6d7c94', '#9c4038'), Object.assign({}, root.NV_NGOAI, { ten: 'Bà con', lech: 1.9, ao: { ba_ba: baBaNu(Object.assign({}, TIM, { mau: '#6f7b52', toi: '#4d5738', co: '#7f8b62' }), QD) } }), nam(3, '#94795a', '#6a553d', '#a4896a')];

  // ---- nhà văn Nguyễn Quang Sáng (1932–2014), người thật. Theo ảnh chân dung lúc lớn tuổi trên Wikipedia tiếng Việt:
  //   mặt vuông, tóc bạc dày hất ngược, kính gọng kim loại tròng nâu, sơ mi trắng kẻ sọc. Chưa tìm được ảnh thời 1966: NV_NHA_VAN_TRE chỉ giữ khuôn mặt và kiểu tóc, tóc đen, không kính.
  const HAT = [[-88, 14], [-101, -16], [-107, -58], [-94, -104], [-60, -138], [-8, -152], [48, -144], [92, -112], [107, -62], [101, -16], ...vien], CH = 'M-87 20Q-84 0 -80 -18Q-78 -50 -58 -66Q-30 -80 4 -78Q48 -78 70 -58Q80 -38 82 -8Q85 8 87 20';
  const kinh = (C, K) => { const o = e => C.d(`M${e * 9} -2Q${e * 32} -10 ${e * 56} -3Q${e * 60} 22 ${e * 46} 32Q${e * 26} 40 ${e * 14} 26Q${e * 8} 12 ${e * 9} -2Z`, 1.05); return [-1, 1].map(e => K.P(o(e), '#c98a58', null, 0, 'opacity=".38"') + K.P(o(e), 'none', K.INK, 6) + K.P(o(e), 'none', '#c9a45c', 3)).join('') + K.P(C.d('M-9 2Q0 -4 9 2M-10 -4H10', 1.07), 'none', K.INK, 5) + root.NB.nep(C, K, '#a1614a', .7); };
  const mat = { ham: .04, cam: 3, da: ['#c08a66', '#e6bd97', '#f5dabd'], daTay: '#e9c4a0', netDa: '#a1614a', maHong: .5, mat: { x: 32, y: 11, rx: 10, ry: 13 }, mieng: [0, 60, 20] };
  const KEM = { mau: '#ece4cf', toi: '#b9ab8c', sang: '#faf5e6', bong: '#5a4c38', co: '#f6f0df', cuc: '#ffffff', dai: .6 };
  root.NV_NHA_VAN = Object.assign({}, T, mat, { ten: 'Nguyễn Quang Sáng', lech: .8, mauMay: '#7d7672', may: { y: -20, x0: 14, x1: 52, day: 11, vong: 0 }, kep: kinh, toc: { mau: '#c4c0ba', toi: '#8b8682', sang: '#e9e5de', anh: '#fff', chom: HAT, chan: CH, soi: ['M-50 -74Q-34 -116 10 -134', 'M0 -80L0 -80', 'M0 -80L0 -80', 'M20 -80Q48 -104 84 -92'] }, aoMacDinh: 'so_mi', ao: { so_mi: root.AO_MAU.soMi(KEM, { quan: '#4a5468', quanToi: '#30384a' }) }, mu: {} });
  root.NV_NHA_VAN_TRE = Object.assign({}, root.NV_NHA_VAN, { mauMay: null, kep: null, toc: toc('#2a2221', HAT, CH, ['M-50 -74Q-34 -116 10 -134', 'M0 -80L0 -80', 'M0 -80L0 -80', 'M20 -80Q48 -104 84 -92']), aoMacDinh: 'ba_ba', ao: { ba_ba: baBa(DEN, QD, { khan: '#33363f' }) } });
})(typeof window !== 'undefined' ? window : globalThis);
