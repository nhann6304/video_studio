/*
 * nhan.js — người dẫn "Nhân" của Bàn Lịch Sử, vẽ lại theo nét cung đình (biến NV_NHAN).
 * Giữ nhận diện của Nhân nét cũ (thu-vien-nhan-vat/characters.js, BLS.host):
 *   tóc đen xoăn bồng như đám mây, có vệt bóng cong trên đỉnh; mặt tròn trẻ, má hồng;
 *   áo khoác đỏ nâu mở, ve áo đỏ sáng, sơ mi trắng; huy chương vàng ruột đỏ bên ngực trái (phía người xem), 2 cúc vàng bên kia.
 * Nét mới: mặt lớn da chuyển màu, hai mảng bóng cứng, mắt bầu dục có chấm sáng, mày nêm theo tâm trạng, áo đổ khối.
 *
 * Toạ độ: tâm mặt (0,0), hơi nghiêng 3/4 sang PHẢI. NV_NHAN.ve({tt, tay, nhin, chan, t})
 *   tt: vui (cười mở miệng) | binh (mỉm cười) | ngac (ngạc nhiên) | cuoi (cười híp mắt) | tram (trầm, nghiêm)
 *   tay: xuoi | vay (tay phải vẫy) | giai (tay phải ngửa ra như đang nói) | hai (hai tay giơ, phấn khích)
 */
(function (root) {
  const INK = '#20151e';
  const f1 = v => (+v).toFixed(1);
  let UID = 0; const id = p => `nh-${p}-${++UID}`;
  const P = (d, fill = 'none', st = INK, w = 4, ex = '') => `<path d="${d}" fill="${fill}"${st ? ` stroke="${st}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ''} ${ex}/>`;
  const E = (x, y, rx, ry, fill, st = null, w = 3, ex = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${Math.max(0.1, ry)}" fill="${fill}"${st ? ` stroke="${st}" stroke-width="${w}"` : ''} ${ex}/>`;
  const G = (inner, tr) => `<g transform="${tr}">${inner}</g>`;
  const LG = (x1, y1, x2, y2, ...c) => { const i = id('g'); return [`<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${c.map((v, k) => `<stop offset="${(k / (c.length - 1)).toFixed(3)}" stop-color="${v}"/>`).join('')}</linearGradient>`, `url(#${i})`]; };

  const M = {
    da: ['#d8a184', '#f4d6bc', '#fcebdb'], bongMa: '#7a3e3a48', sangVen: '#ffdcae', ma: '#f08a80',
    toc: '#211814', tocBong: '#3a2c26', tocVien: '#b9aa95',
    ao: '#8E3826', aoToi: '#5e2014', aoSang: '#b04a32', ve: '#B24B34', veSang: '#d06a4e',
    soMi: '#faf6ee', soMiBong: '#e2dbcf', vang: '#E0B25A', vangSang: '#ffe7a8', huy: '#E3A436', huyRuot: '#A3301F',
    quan: '#2a2026', giay: '#17100e',
  };

  // ---------- áo khoác đỏ nâu mở + sơ mi trắng + huy chương
  function ao() {
    const [d1, g1] = LG(-140, 240, 120, 100, M.aoToi, M.ao, M.aoSang);
    let s = `<defs>${d1}</defs>`;
    s += P('M-146 264Q-138 112-88 88L-42 72H42L88 88Q138 112 146 264Z', g1, INK, 6);
    s += P('M-146 264Q-134 114-86 90L-46 74Q-92 134-76 264Z', '#3a0c0640', null);                 // khối tối phía xa
    s += P('M120 140Q134 190 136 262', 'none', '#ffffff', 5, 'opacity="0.18"');                    // viền sáng phía gần
    s += P('M-30 72L-26 264H26L30 72Z', M.soMi, INK, 4) + P('M4 74L6 264H26L30 72Z', M.soMiBong, null);  // sơ mi trắng
    s += P('M-30 72L-26 264', 'none', INK, 4) + P('M30 72L26 264', 'none', INK, 4);
    // ve áo có khấc (hai bên)
    s += P('M-30 70L-84 92L-70 116L-96 128L-28 206Z', M.ve, INK, 4.5) + P('M-74 100L-62 112M-86 126L-40 186', 'none', M.veSang, 3);
    s += P('M30 70L84 92L70 116L96 128L28 206Z', M.ve, INK, 4.5) + P('M74 100L62 112M86 126L40 186', 'none', M.veSang, 3);
    // huy chương vàng ruột đỏ (ngực trái phía người xem) + dải ruy băng
    s += P('M-84 132L-76 160H-56L-48 132Z', '#c0392b', INK, 3) + P('M-70 132V160', 'none', M.vang, 3);
    s += E(-66, 178, 20, 20, M.huy, INK, 4) + E(-66, 178, 10, 10, M.huyRuot, INK, 2.5) + P('M-78 168Q-72 160-62 160', 'none', M.vangSang, 3);
    // 2 cúc vàng bên kia
    for (const y of [176, 222]) s += E(66, y, 8, 8, M.vang, INK, 2.5) + E(64, y - 3, 2.5, 2.5, M.vangSang, null);
    // dây viền vàng mép áo + nếp gấp dưới
    s += P('M-120 200V262', 'none', M.vang, 4) + P('M-100 236Q-96 250-100 262M104 230Q100 246 104 262', 'none', M.aoToi, 3);
    return s;
  }

  // ---------- bàn tay
  const DA_TAY = '#f8dfcb';
  const tayMo = (x, y, ang, k = 1) => G(   // bàn tay xoè (vẫy/giải thích): lòng bàn tay + 4 ngón + ngón cái
    P('M-22 6Q-26 -18-8 -24L16 -24Q26 -18 24 6Q20 24 0 26Q-18 24-22 6Z', DA_TAY, INK, 4.5) +
    [[-16, -22, -12], [-5, -26, -4], [6, -26, 4], [16, -22, 12]].map(([fx, fy, r]) => G(P('M-6 0V-22Q-6 -30 0 -30Q6 -30 6 -22V0', DA_TAY, INK, 4), `translate(${fx} ${fy + 6}) rotate(${r})`)).join('') +
    P('M-20 2Q-38 -6-40 -18Q-38 -26-30 -22L-16 -10', DA_TAY, INK, 4) +
    P('M-8 4Q0 10 10 4', 'none', '#d79a86', 3), `translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)}) scale(${k})`);
  const tayNam = (x, y) => E(x, y, 19, 17, DA_TAY, INK, 4) + P(`M${x - 8} ${y - 6}Q${x} ${y - 10} ${x + 8} ${y - 6}`, 'none', '#d79a86', 2.5);

  // tay buông (một bên; sd = -1 trái, 1 phải)
  const TAY_XUOI = sd => G(P('M112 100Q148 124 150 222L116 228Q114 158 100 108Z', M.ao, INK, 5) + (sd < 0 ? P('M112 100Q148 124 150 222L132 224Q128 158 106 106Z', '#3a0c0645', null) : '') +
    P('M114 220L152 214L154 232L116 238Z', M.soMi, INK, 3) + tayNam(134, 252), `scale(${sd} 1)`);
  // tay gập hai đoạn: vai → khuỷu → cổ tay, đầu là bàn tay xoè
  function tayGap(vai, khuyu, co, angTay, sd = 1) {
    const d = `M${vai[0]} ${vai[1]}Q${(vai[0] + khuyu[0]) / 2 + 14 * sd} ${(vai[1] + khuyu[1]) / 2 + 10} ${khuyu[0]} ${khuyu[1]}L${co[0]} ${co[1]}`;
    let s = P(d, 'none', INK, 54) + P(d, 'none', M.ao, 45) + P(`M${vai[0] + 4} ${vai[1] + 12}Q${khuyu[0]} ${khuyu[1] + 8} ${khuyu[0] - 6 * sd} ${khuyu[1] + 14}`, 'none', '#3a0c0640', 10);
    const ang = Math.atan2(co[1] - khuyu[1], co[0] - khuyu[0]);
    const cx = co[0] + Math.cos(ang) * 6, cy = co[1] + Math.sin(ang) * 6;
    s += G(P('M-10 -24h20v48h-20Z', M.soMi, INK, 3.5), `translate(${f1(cx)} ${f1(cy)}) rotate(${f1(ang * 57.2958)})`);
    s += tayMo(co[0] + Math.cos(ang) * 40, co[1] + Math.sin(ang) * 40, angTay);
    return s;
  }

  // ---------- tóc xoăn bồng: vẽ viền mực bằng các hình tròn to hơn, rồi tô đè các hình tròn màu tóc (ra khối mây liền)
  const MAY = [[-96, 0, 30], [-108, -40, 34], [-98, -84, 38], [-66, -118, 40], [-22, -136, 42], [26, -138, 42], [70, -122, 40], [102, -88, 38], [112, -46, 32], [104, -6, 26],
    [-40, -96, 44], [10, -104, 46], [56, -92, 42], [-70, -70, 34], [84, -60, 32]];
  const MAI = [[-78, -56, 22], [-46, -66, 24], [-10, -70, 24], [26, -70, 24], [60, -64, 22], [88, -50, 18]];   // mái lượn sóng trên trán
  function toc(t) {
    let s = MAY.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 5}" fill="${INK}"/>`).join('') + MAI.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 5}" fill="${INK}"/>`).join('');
    s += MAY.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${M.toc}"/>`).join('') + MAI.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${M.toc}"/>`).join('');
    // khối bóng tối phía xa + các lọn xoăn (vòng cung sáng) + vệt bóng cong lớn trên đỉnh như Nhân cũ
    s += P('M-118 -30Q-120 -96-70 -132', 'none', '#000000', 10, 'opacity="0.25"');
    s += [[-60, -100], [-6, -116], [46, -108], [-90, -52], [92, -74], [-30, -74], [24, -80], [70, -60]].map(([x, y]) => P(`M${x - 14} ${y + 6}Q${x} ${y - 8} ${x + 14} ${y + 6}`, 'none', M.tocBong, 4.5)).join('');
    s += P('M-46 -158Q30 -180 96 -130Q122 -100 124 -62', 'none', M.tocVien, 6, 'opacity="0.85"');
    s += P('M-20 -150Q22 -162 60 -146', 'none', '#ffffff', 4, 'opacity="0.22"');
    return s;
  }

  // ---------- đầu
  const TT = {
    vui: { may: -0.12, mayY: -6, mo: 1.0, mieng: 'mo', ma: 0.9 },
    binh: { may: 0.0, mayY: 0, mo: 0.95, mieng: 'M8 58Q24 68 40 58', ma: 0.75 },
    ngac: { may: -0.2, mayY: -12, mo: 1.15, mieng: 'tron', ma: 0.6 },
    cuoi: { may: -0.1, mayY: -4, mo: 0, mieng: 'mo', ma: 1.0, hip: true },
    tram: { may: 0.16, mayY: 2, mo: 0.85, mieng: 'M10 62L38 60', ma: 0.4 },
  };
  function dau(o) {
    const tt = TT[o.tt] || TT.vui, t = o.t || 0, gl = 3 + 6 * (o.nhin || 0);
    // quay: 1 = 3/4 sang phải (mặc định), 0 = nhìn thẳng, -1 = 3/4 sang trái; cui: 1 = cúi xuống, -1 = ngẩng lên
    const q = o.quay ?? 1, qa = Math.abs(q), cu = o.cui || 0, dx = (qa - 1) * 16, dy = 8 * cu, ly = 4 * (o.nhinY || 0) + 3 * cu;
    let f = '';
    const fc = id('face'), [dd, gd] = LG(-70, 70, 80, -40, ...M.da);
    let h = `<defs>${dd}<clipPath id="${fc}"><ellipse cx="0" cy="6" rx="96" ry="92"/></clipPath></defs>`;
    h += E(-92 - 3 * (1 - qa), 16 + dy * 0.4, 16, 24, M.da[0], INK, 5) + P('M-96 8Q-90 16-94 26', 'none', '#b07a66', 3);       // tai trái
    if (qa < 0.5) h += E(92 + 3 * (1 - qa), 16 + dy * 0.4, 16, 24, M.da[0], INK, 5) + P('M96 8Q90 16 94 26', 'none', '#b07a66', 3);   // tai phải
    h += E(0, 6, 96, 92, gd, INK, 6);                                                               // mặt tròn trẻ
    h += `<g clip-path="url(#${fc})">` + P('M-100-92H-34Q-74 56 50 80L10 110H-104Z', M.bongMa, null) + P('M-96-10Q-98 56-40 92', 'none', M.sangVen, 10) + `</g>`;
    f += qa < 0.5 ? P('M24 26Q30 36 24 40Q28 43 32 40', 'none', '#c08670', 4) : P('M30 22Q40 34 32 40', 'none', '#c08670', 4);                                             // mũi nhỏ
    const BCx = root.BIEU_CAM && root.BIEU_CAM.BC[o.tt];   // tt là tên biểu cảm chung (happy, sad, angry...): dùng bieu-cam.js
    if (BCx) f += root.BIEU_CAM.ve(o.tt, { mat: [[-24, 4], [52, 5.5]], r: [11, 15], may: 28, mieng: [24, 60, 22], ma: [[-38, 44, 20, 12], [70, 42, 16, 11]], da: '#f4d6bc' }, { t, gl, ly, cu, chop: o.chop, lech: o.lech });
    else {
    f += E(-38, 44, 20, 12, M.ma, null, 0, `opacity="${tt.ma * 0.55}"`) + E(70, 42, 16, 11, M.ma, null, 0, `opacity="${tt.ma * 0.55}"`);   // má hồng
      // mắt + mày nêm
      for (const [i, ex] of [-24, 52].entries()) {
        const ey = 4 + i * 1.5;
        const chop = o.chop ?? (((t + (o.lech || 0.4)) % 3.6) < 0.12);
        if (tt.hip) f += P(`M${ex - 13} ${ey + 4}Q${ex} ${ey - 10} ${ex + 13} ${ey + 4}`, 'none', '#120e17', 5.5);
        else if (chop) f += P(`M${ex - 12} ${ey}Q${ex} ${ey + 6} ${ex + 12} ${ey}`, 'none', '#120e17', 5);
        else f += E(ex + gl, ey + ly, 11, 15 * tt.mo * (1 - 0.3 * Math.max(0, cu)), '#120e17') + E(ex + gl + 4, ey - 6 + ly, 3.6, 4, '#fff') + E(ex + gl - 3, ey + 6 + ly, 1.6, 1.8, '#fff', null, 0, 'opacity="0.7"');
        f += G(P('M-22 2Q0-7 22 0L21 5Q0-2-22 7Z', '#1c1416', INK, 2), `translate(${ex} ${ey - 28 + tt.mayY}) rotate(${(i ? -1 : 1) * tt.may * 57.3})`);
      }
      // miệng
      if (tt.mieng === 'mo') f += P('M2 54Q24 52 46 54Q44 82 24 84Q4 82 2 54Z', '#7a2420', INK, 5) + P('M6 56Q24 55 42 56L40 62Q24 61 8 62Z', '#fff', null) + P('M12 76Q24 70 36 76Q30 82 24 82Q16 82 12 76Z', '#e8857a', null);
      else if (tt.mieng === 'tron') f += E(24, 64, 9, 12, '#7a2420', INK, 4.5);
      else f += P(tt.mieng, 'none', INK, 5);
    }
    h += G(f, `translate(${f1(dx)} ${f1(dy)})`);
    h += G(toc(t), `translate(${f1(dx * 0.15)} ${f1(4 * cu)})`);
    if (BCx) h += G(root.BIEU_CAM.phu(o.tt, { mat: [[-24, 4], [52, 5.5]] }, { t }), `translate(${f1(dx)} ${f1(dy)})`);
    const ph = t * 2.6;
    return G(h, `translate(0 ${f1(2 * Math.sin(ph) - 14)}) rotate(${(o.nghieng || 0) + 1.4 * Math.sin(ph)}) scale(${q < 0 ? -1.12 : 1.12} 1.12)`);
  }

  function ve(o = {}) {
    const t = o.t || 0, k = o.tay || 'xuoi';
    let s = '';
    if (o.chan) s += [-48, 48].map(x => P(`M${x - 26} 258L${x - 22} 328L${x + 22} 328L${x + 26} 258Z`, M.quan, INK, 5) + P(`M${x - 30} 320Q${x - 32} 354 ${x - 8} 354L${x + 42} 354Q${x + 46} 334 ${x + 26} 320Z`, M.giay, INK, 5)).join('');
    let b = ao();
    const vay = Math.sin(t * 7) * 14;   // cổ tay đưa qua lại khi vẫy
    if (k === 'xuoi') b += TAY_XUOI(-1) + TAY_XUOI(1);
    else if (k === 'vay') b += TAY_XUOI(-1) + tayGap([112, 108], [184, 150], [206, 40], -8 + vay);
    else if (k === 'giai') b += TAY_XUOI(-1) + tayGap([112, 110], [160, 212], [236, 176], 70);
    else if (k === 'hai') b += tayGap([-112, 108], [-186, 140], [-206, 30], 8 - vay, -1) + tayGap([112, 108], [186, 140], [206, 30], -8 + vay);
    if (o.t != null) b = G(b, `translate(0 ${f1(1.3 * Math.sin(t * 2.2))})`);   // thở
    return s + b + dau(o);
  }
  root.NV_NHAN = { ve, M, TT };
})(typeof window !== 'undefined' ? window : globalThis);
