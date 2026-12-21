/*
 * tran-phu.js — Tổng Bí thư Trần Phú (1904–1931), vẽ tay riêng theo nét cung đình (biến NV_TRAN_PHU).
 * Ảnh tham khảo: chân dung tư liệu chụp trước năm 1930 (Wikipedia tiếng Việt, mục "Trần Phú").
 * Nhận diện theo ảnh: mặt thon dài, trán cao; tóc đen dày chải ngược, rẽ ngôi nhẹ bên trái (phía người xem);
 * mày đậm thẳng; mắt bình thản; môi dày; không râu; áo khoác sẫm, cổ sơ mi trắng lớn bẻ ra ngoài ve áo.
 * Tuổi trong video: 22–27 (1926–1931). Không vẽ cảnh tra tấn, không máu (luật kênh).
 *
 * Toạ độ: tâm mặt (0,0), nhìn sang PHẢI 3/4. NV_TRAN_PHU.ve({tt, nhin, tay, chan, tayRieng, t})
 *   tt: binh | quyet | nghi | cuoi_nhe   tay: 'xuoi' | 'viet' {x,y} (cầm bút, ngòi chạm giấy) | 'chi' {x,y}
 */
(function (root) {
  const INK = '#20151e';
  const f1 = v => (+v).toFixed(1);
  let UID = 0; const id = p => `tp-${p}-${++UID}`;
  const P = (d, fill = 'none', st = INK, w = 4, ex = '') => `<path d="${d}" fill="${fill}"${st ? ` stroke="${st}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ''} ${ex}/>`;
  const E = (x, y, rx, ry, fill, st = null, w = 3, ex = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${Math.max(0.1, ry)}" fill="${fill}"${st ? ` stroke="${st}" stroke-width="${w}"` : ''} ${ex}/>`;
  const G = (inner, tr) => `<g transform="${tr}">${inner}</g>`;
  const LG = (x1, y1, x2, y2, ...c) => { const i = id('g'); return [`<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${c.map((v, k) => `<stop offset="${(k / (c.length - 1)).toFixed(3)}" stop-color="${v}"/>`).join('')}</linearGradient>`, `url(#${i})`]; };

  const M = {
    da: ['#d39a7e', '#f2d2b8', '#fbe8d6'], bongMa: '#6a3a3a50', sangVen: '#ffd9a8',
    toc: '#1c1614', tocSang: '#4a3a34',
    ao: '#34323a', aoToi: '#1e1c24', aoSang: '#5a5664', soMi: '#f6f2ea', soMiBong: '#d6d0c4',
    da_tay: '#f6dcc8',
  };

  // ---------- áo khoác sẫm + cổ sơ mi trắng lớn bẻ ra ngoài ve (nét nhận diện trong ảnh)
  function ao() {
    const [d1, g1] = LG(-130, 230, 110, 110, '#14121a', M.ao, M.aoSang);
    let s = `<defs>${d1}</defs>`;
    s += P('M-144 262Q-136 112-86 88L-40 72H40L86 88Q136 112 144 262Z', g1, INK, 6);
    s += P('M-144 262Q-132 114-84 90L-42 74Q-88 132-70 262Z', '#0a080e55', null);
    // ve áo khoác
    s += P('M-40 72L-10 176L-36 186L-76 96Z', M.aoSang, INK, 4) + P('M40 72L10 176L36 186L76 96Z', M.ao, INK, 4);
    // thân sơ mi trắng lộ giữa ve
    s += P('M-30 72L0 182L30 72Z', M.soMi, INK, 3.5) + P('M0 96V182', 'none', M.soMiBong, 3) + E(0, 120, 3.5, 3.5, M.soMiBong, INK, 1.5) + E(0, 150, 3.5, 3.5, M.soMiBong, INK, 1.5);
    // cổ sơ mi lớn bẻ ra NGOÀI ve áo (hai cánh nhọn)
    s += P('M-32 62Q-14 74-2 102L-108 150L-118 104Q-76 76-32 62Z', M.soMi, INK, 4.5) + P('M-104 146L-112 108Q-80 84-40 72', 'none', M.soMiBong, 3);
    s += P('M32 62Q14 74 2 102L108 150L118 104Q76 76 32 62Z', M.soMi, INK, 4.5) + P('M104 146L112 108', 'none', M.soMiBong, 3);
    // cúc áo khoác + túi dưới
    s += E(-14, 214, 5.5, 5.5, '#4a4652', INK, 2);
    for (const x of [-80, 80]) s += P(`M${x - 34} 226h68`, 'none', INK, 3) + P(`M${x - 34} 226h68l-2 10h-64Z`, M.aoToi, null);
    return s;
  }

  // ---------- tay
  const TAY_XUOI = sd => G(P('M110 100Q146 124 148 222L114 228Q112 158 98 108Z', M.ao, INK, 5) + (sd < 0 ? P('M110 100Q146 124 148 222L130 224Q126 158 104 106Z', '#0a080e45', null) : '') +
    P('M112 220L150 214L152 232L114 238Z', M.soMi, INK, 3) + E(132, 250, 20, 18, M.da_tay, INK, 4), `scale(${sd} 1)`);
  function tayVoi(o, kieu) { // hai đoạn: vai → khuỷu tì bàn → cổ tay; bàn tay nằm theo mặt bàn
    const { x, y } = o.dich, [kx, ky] = o.dich.khuyu || [x + 116, y - 66];
    let ux = x - kx, uy = y - ky; const L = Math.hypot(ux, uy) || 1; ux /= L; uy /= L;
    const lui = kieu === 'viet' ? 54 : 66, wx = x - ux * lui, wy = y - uy * lui, ang = Math.atan2(uy, ux) * 57.2958;
    const d = `M112 110Q${kx + 26} ${ky - 70} ${kx} ${ky} L${f1(wx)} ${f1(wy)}`;
    let s = P(d, 'none', INK, 58) + P(d, 'none', M.ao, 49) + P(`M118 120Q${kx + 36} ${ky - 60} ${kx + 10} ${ky + 8}`, 'none', '#0a080e50', 12) +
      P(`M${kx - 14} ${ky - 6}Q${kx - 2} ${ky + 10} ${kx + 14} ${ky - 2}`, 'none', M.aoToi, 4);
    let hand = P('M-8 -24h16v48h-16Z', M.soMi, INK, 4);
    if (kieu === 'viet') // nắm bút: ngón cái và trỏ kẹp bút, ngòi chạm giấy ở đầu (x, y)
      hand += P('M28 -26L70 10', 'none', '#2a2420', 9) + P('M62 3L74 13', 'none', '#c9a24a', 6) +
        P('M6 -18Q26 -26 42 -12Q50 0 44 12Q30 22 14 20Q4 18 6 6Z', M.da_tay, INK, 4.5) + P('M30 -16Q40 -10 44 -2', 'none', '#c98e7e', 3) + P('M18 16Q26 20 34 16', 'none', '#c98e7e', 3);
    else
      hand += P('M6 -20Q30 -24 44 -14L80 -10Q90 -8 88 0Q86 6 78 6L50 6Q44 22 22 22Q6 22 6 10Z', M.da_tay, INK, 4.5) + P('M40 6Q48 14 44 22M30 8Q36 18 32 24', 'none', '#c98e7e', 3) +
        P('M14 -20Q20 -34 36 -30Q40 -24 34 -18', '#efc9b4', INK, 4);
    return s + G(hand, `translate(${f1(wx)} ${f1(wy)}) rotate(${f1(ang)})`);
  }

  // ---------- đầu
  const TT = {
    binh: { may: 0.04, mayY: 0, mo: 0.95, mieng: 'M30 56Q46 59 60 55' },
    quyet: { may: 0.2, mayY: 3, mo: 0.9, mieng: 'M30 57L60 55' },
    nghi: { may: -0.04, mayY: 2, mo: 0.6, len: true, mieng: 'M32 57Q46 55 58 58' },
    cuoi_nhe: { may: -0.08, mayY: -2, mo: 0.85, mieng: 'M28 54Q46 66 62 52' },
  };
  function dau(o) {
    const tt = TT[o.tt || 'binh'], t = o.t || 0, gl = 4 + 7 * (o.nhin || 0), ly = tt.len ? -4 : 0;
    const fc = id('face'), [dd, gd] = LG(-60, 60, 71, -40, ...M.da);
    let h = `<defs>${dd}<clipPath id="${fc}"><ellipse cx="0" cy="4" rx="90" ry="94"/></clipPath></defs>`;
    h += E(-86, 12, 15, 24, M.da[0], INK, 5);                              // tai phía xa
    h += E(0, 4, 90, 94, gd, INK, 6);                                      // mặt thon dài hơn mẫu chung
    h += `<g clip-path="url(#${fc})">` + P('M-96-92H-24Q-62 52 62 70L16 104H-100Z', M.bongMa, null) +
      P('M-92-18Q-94 52-34 88', 'none', M.sangVen, 10) + `</g>`;
    // gò má + cằm (mặt thon)
    h += P('M74 30Q78 50 66 66', 'none', '#c08670', 3) + P('M58 16Q70 28 60 36', 'none', '#c08670', 4);   // mũi
    // mắt bình thản + mày đậm thẳng
    for (const [i, ex] of [12, 62].entries()) {
      const ey = 4 + i;
      if (o.chop) h += P(`M${ex - 11} ${ey}Q${ex} ${ey + 6} ${ex + 11} ${ey}`, 'none', '#120e17', 5);
      else h += E(ex + gl, ey + ly, 10, 14 * tt.mo, '#120e17') + E(ex + gl + 3.5, ey - 6 + ly, 3.2, 3.6, '#fff');
      h += G(P('M-22 2Q0-6 22 0L22 5Q0-1-22 7Z', '#1a1416', INK, 2), `translate(${ex} ${ey - 24 + tt.mayY}) rotate(${(i ? -1 : 1) * tt.may * 57.3})`);
    }
    // môi dày: viền trên + môi dưới đầy
    h += P(tt.mieng, 'none', INK, 5) + P('M34 62Q46 70 58 62', 'none', '#b87866', 4);
    // tóc đen dày chải ngược, trán cao, rẽ ngôi nhẹ phía trái; khối tóc phồng trên đỉnh
    h += P('M-90 14Q-104 -50-94 -86Q-70 -134-10 -142Q56 -146 92 -112Q110 -86 100 -44Q88 -54 70 -56Q36 -62 0 -60Q-40 -58-62 -46Q-80 -34-82 12Z', M.toc, INK, 5);
    h += P('M-46 -134Q-36 -96-38 -62', 'none', '#6a5a54', 3);                                   // đường rẽ ngôi
    h += P('M-30 -128Q30 -136 80 -104M-28 -110Q26 -118 74 -90M-60 -120Q-70 -96-72 -70', 'none', M.tocSang, 3.5);   // sợi chải ngược
    h += P('M-18 -140Q30 -146 70 -128', 'none', '#ffffff', 4, 'opacity="0.25"');
    const ph = t * 2.7;
    return G(h, `translate(0 ${f1(2 * Math.sin(ph) - 12)}) rotate(${(o.nghieng || 0) + 1.2 * Math.sin(ph)}) scale(1.12)`);
  }

  function ve(o = {}) {
    let s = '';
    if (o.chan) s += [-48, 48].map(x => P(`M${x - 26} 256L${x - 22} 326L${x + 22} 326L${x + 26} 256Z`, '#2a2830', INK, 5) + P(`M${x - 30} 318Q${x - 32} 352 ${x - 8} 352L${x + 42} 352Q${x + 46} 332 ${x + 26} 318Z`, '#1a1210', INK, 5)).join('');
    s += ao();
    const k = o.tay || 'xuoi';
    if (k === 'xuoi') s += TAY_XUOI(-1) + TAY_XUOI(1);
    else s += TAY_XUOI(-1);
    s += dau(o);
    if ((k === 'viet' || k === 'chi') && !o.tayRieng) s += tayVoi(o, k);
    return s;
  }
  // tayRieng: true trong ve() rồi vẽ NV_TRAN_PHU.tay(o) SAU bàn/giấy để tay chạm vật
  root.NV_TRAN_PHU = { ve, tay: o => tayVoi(o, o.tay), M, TT };
})(typeof window !== 'undefined' ? window : globalThis);
