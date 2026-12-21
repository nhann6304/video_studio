/*
 * tran-phu.js — Tổng Bí thư Trần Phú (1904–1931), vẽ tay riêng theo nét cung đình (biến NV_TRAN_PHU).
 * Ảnh tham khảo: chân dung tư liệu chụp trước năm 1930 (Wikipedia tiếng Việt, mục "Trần Phú").
 * Nhận diện theo ảnh: mặt thon dài, trán cao; tóc đen dày chải ngược, rẽ ngôi nhẹ bên trái (phía người xem);
 * mày đậm thẳng; mắt bình thản; môi dày; không râu; áo khoác sẫm, cổ sơ mi trắng lớn bẻ ra ngoài ve áo.
 * Tuổi trong video: 22–27 (1926–1931). Không vẽ cảnh tra tấn, không máu (luật kênh).
 *
 * Toạ độ: tâm mặt (0,0), nhìn sang PHẢI 3/4. NV_TRAN_PHU.ve({tt, nhin, tay, chan, tayRieng, t})
 *   ao: 'aodai' (khăn đóng: khan:true) | 'dong' (áo dạ + khăn quàng) | 'canh' (áo cánh nâu); nho: true = cậu bé (thân thu 0.7)
 *   ngoi: true = ngồi (đùi + ống chân, mặt ghế ở y≈240)
 *   tu: true = trong tù (minh hoạ: sơ mi cũ sờn, má hóp, râu lún phún, tóc rối)
 *   tt: binh | quyet | nghi | cuoi_nhe   tay: 'xuoi' | 'khong' (tự vẽ tay) | 'viet' {x,y} (cầm bút, ngòi chạm giấy) | 'chi' {x,y}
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

  // ---------- áo trong tù (minh hoạ): sơ mi trắng cũ, sờn, cổ mở, vết bẩn nhạt; không áo khoác
  function aoTu() {
    const [d1, g1] = LG(-130, 230, 110, 110, '#8a8478', '#cfc8b8', '#e6e0d0');
    let s = `<defs>${d1}</defs>`;
    s += P('M-140 262Q-132 112-84 88L-36 72H36L84 88Q132 112 140 262Z', g1, INK, 6);
    s += P('M-140 262Q-130 114-82 90L-40 74Q-84 132-66 262Z', '#3a342a40', null);
    s += P('M-34 66L0 120L34 66', 'none', INK, 4.5) + P('M-30 70L0 116L30 70Z', M.da[1], null) + P('M-12 96Q0 104 12 96', 'none', '#c08670', 3);
    s += P('M0 120V262', 'none', '#9a9282', 3) + [150, 196, 240].map(y => E(-3, y, 4, 4, '#bdb6a6', INK, 1.5)).join('');
    s += P('M-96 150Q-80 170-92 196M70 200Q86 214 76 236M-40 220Q-30 232-44 246', 'none', '#7a7262', 2.5, 'opacity="0.6"');
    s += E(60, 160, 16, 10, '#8a806a', null, 0, 'opacity="0.35"') + E(-60, 228, 12, 8, '#8a806a', null, 0, 'opacity="0.3"');
    return s;
  }

  // ---------- áo dài the đen (thầy giáo trẻ 1922–1925): cổ đứng viền trắng, vạt cài chéo sang nách phải
  function aoDai() {
    const [d1, g1] = LG(-130, 230, 110, 110, '#0e1018', '#232838', '#3a4256');
    let s = `<defs>${d1}</defs>`;
    s += P('M-140 262Q-132 112-84 88L-34 74H34L84 88Q132 112 140 262Z', g1, INK, 6);
    s += P('M-140 262Q-130 114-82 90L-40 76Q-84 132-66 262Z', '#00000040', null);
    s += P('M-30 52Q0 64 30 52L32 80Q0 92-32 80Z', '#232838', INK, 4) + P('M-28 54Q0 64 28 54', 'none', '#f2ece0', 3);   // cổ đứng
    s += P('M0 84Q50 96 96 112', 'none', '#0a0c12', 4) + [[22, 90], [50, 98], [78, 106]].map(([x, y]) => E(x, y, 4, 4, '#c9b47a', INK, 1.5)).join('');
    return s;
  }
  // ---------- áo khoác dạ mùa đông + khăn quàng (Mát-xcơ-va 1927)
  function aoDong() {
    const [d1, g1] = LG(-130, 230, 110, 110, '#2a2620', '#4a4236', '#665a48');
    let s = `<defs>${d1}</defs>`;
    s += P('M-150 262Q-142 108-88 84L-40 70H40L88 84Q142 108 150 262Z', g1, INK, 6);
    s += P('M-150 262Q-138 110-86 86L-44 72Q-90 132-74 262Z', '#00000040', null);
    s += P('M-40 70L-6 200L-50 214L-96 100Z', '#5a4e3e', INK, 4) + P('M40 70L6 200L50 214L96 100Z', '#4a4236', INK, 4);
    s += E(-20, 226, 6, 6, '#2a2218', INK, 2) + E(-20, 250, 6, 6, '#2a2218', INK, 2);
    s += P('M-56 58Q0 84 56 58L60 92Q0 118-60 92Z', '#b89a56', INK, 4.5) + P('M-40 72Q0 92 40 72', 'none', '#8a7038', 3);   // khăn quàng len
    s += P('M18 96L30 196L58 190L44 92Z', '#b89a56', INK, 4) + [120, 146, 172].map(y => P(`M${26 + (y - 96) * 0.12} ${y}L${50 + (y - 96) * 0.1} ${y - 4}`, 'none', '#8a7038', 2.5)).join('');
    return s;
  }
  // ---------- áo cánh nâu (cậu bé 1908–1910)
  function aoCanh() {
    const [d1, g1] = LG(-130, 230, 110, 110, '#4a3020', '#7a5236', '#946a48');
    let s = `<defs>${d1}</defs>`;
    s += P('M-136 262Q-128 112-82 88L-34 74H34L82 88Q128 112 136 262Z', g1, INK, 6);
    s += P('M-136 262Q-126 114-80 90L-40 76Q-82 132-64 262Z', '#00000035', null);
    s += P('M-34 70Q0 96 34 70', 'none', INK, 4.5) + P('M0 88V262', 'none', '#3a2414', 3);
    s += [116, 156, 196].map(y => P(`M-12 ${y}H12`, 'none', '#d8c08a', 4)).join('');
    return s;
  }
  const AO = { kaki: null, aodai: aoDai, dong: aoDong, canh: aoCanh };
  const MAU_TAY = { aodai: '#232838', dong: '#4a4236', canh: '#7a5236' };

  // ---------- tay
  const TAY_XUOI = (sd, tu, ao) => G(P('M110 100Q146 124 148 222L114 228Q112 158 98 108Z', tu ? '#cfc8b8' : (MAU_TAY[ao] || M.ao), INK, 5) + (sd < 0 ? P('M110 100Q146 124 148 222L130 224Q126 158 104 106Z', '#0a080e45', null) : '') +
    (tu || ao ? P('M112 220L150 214', 'none', INK, 3) : P('M112 220L150 214L152 232L114 238Z', M.soMi, INK, 3)) + E(132, 250 - (tu ? 14 : 0), 19, 17, M.da_tay, INK, 4), `scale(${sd} 1)`);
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
    const tt = TT[o.tt] || TT.binh, t = o.t || 0, gl = 4 + 7 * (o.nhin || 0), ly = (tt.len ? -4 : 0) + 4 * (o.nhinY || 0) + 3 * (o.cui || 0);
    // quay: 1 = 3/4 sang phải (mặc định), 0 = nhìn thẳng, -1 = 3/4 sang trái (lật cả đầu); cui: 1 = cúi nhìn xuống, -1 = ngẩng lên
    const q = o.quay ?? 1, qa = Math.abs(q), cu = o.cui || 0, dx = (qa - 1) * 37, dy = 9 * cu;
    let f = '', hr = '';
    const fc = id('face'), [dd, gd] = LG(-60, 60, 71, -40, ...(o.tu ? ['#bc9480', '#e4cab6', '#f0e2d4'] : M.da));
    let h = `<defs>${dd}<clipPath id="${fc}"><ellipse cx="0" cy="4" rx="90" ry="94"/></clipPath></defs>`;
    h += E(-86 - 4 * (1 - qa), 12 + dy * 0.4, 15, 24, M.da[0], INK, 5);                              // tai trái
    if (qa < 0.5) h += E(86 + 4 * (1 - qa), 12 + dy * 0.4, 15, 24, M.da[0], INK, 5);                  // tai phải (khi nhìn thẳng)
    h += E(0, 4, 90, 94, gd, INK, 6);                                      // mặt thon dài hơn mẫu chung
    h += `<g clip-path="url(#${fc})">` + P('M-96-92H-24Q-62 52 62 70L16 104H-100Z', M.bongMa, null) +
      P('M-92-18Q-94 52-34 88', 'none', M.sangVen, 10) + `</g>`;
    // gò má + cằm (mặt thon)
    const mu = o.tu ? '#d2b2a2' : '#c08670';
    f += qa < 0.5 ? P('M36 24Q44 40 36 46Q40 50 46 46', 'none', mu, 4) : P('M74 30Q78 50 66 66', 'none', mu, 3) + P('M58 16Q70 28 60 36', 'none', mu, 4);   // mũi (thẳng: sống mũi ngắn giữa mặt)
    if (o.tu) {   // hốc hác theo kiểu nét: một mảng bóng cứng dưới gò má + quầng mắt ngắn; không chấm, không vệt
      f += `<g clip-path="url(#${fc})">` + P('M88 22Q70 30 66 52Q72 66 88 70Z', '#8a5050', null, 0, 'opacity="0.22"') + `</g>`;
      f += P('M4 22Q12 26 20 22M54 23Q62 27 70 23', 'none', '#b08a86', 2.5);
    }
    const BCx = root.BIEU_CAM && root.BIEU_CAM.BC[o.tt];   // tt là tên biểu cảm chung (happy, sad, angry...): dùng bieu-cam.js
    if (BCx) f += root.BIEU_CAM.ve(o.tt, { mat: [[12, 4], [62, 5]], r: [10, 14], may: 24, mieng: [46, 58, 22], ma: [[-4, 40, 18, 11], [80, 36, 11, 10]], da: o.tu ? '#e4cab6' : '#f2d2b8' }, { t, gl, ly, cu: o.cui || 0, chop: o.chop, lech: o.lech });
    else {
    // mắt bình thản + mày đậm thẳng
      for (const [i, ex] of [12, 62].entries()) {
        const ey = 4 + i;
        const chop = o.chop ?? (((t + (o.lech || 0.7)) % 3.4) < 0.12);   // tự chớp mắt mỗi ~3,4 giây
        if (chop) f += P(`M${ex - 11} ${ey}Q${ex} ${ey + 6} ${ex + 11} ${ey}`, 'none', '#120e17', 5);
        else f += E(ex + gl, ey + ly, 10, 14 * tt.mo * (1 - 0.3 * Math.max(0, cu)), '#120e17') + E(ex + gl + 3.5, ey - 6 + ly, 3.2, 3.6, '#fff');
        f += G(P('M-22 2Q0-6 22 0L22 5Q0-1-22 7Z', '#1a1416', INK, 2), `translate(${ex} ${ey - 24 + tt.mayY}) rotate(${(i ? -1 : 1) * tt.may * 57.3})`);
      }
      // môi dày: viền trên + môi dưới đầy
      f += P(tt.mieng, 'none', INK, 5) + P('M34 62Q46 70 58 62', 'none', '#b87866', 4);
    }
    h += G(f, `translate(${f1(dx)} ${f1(dy)})`);
    // tóc đen dày chải ngược, trán cao, rẽ ngôi nhẹ phía trái; khối tóc phồng trên đỉnh
    hr += P('M-90 14Q-104 -50-94 -86Q-70 -134-10 -142Q56 -146 92 -112Q110 -86 100 -44Q88 -54 70 -56Q36 -62 0 -60Q-40 -58-62 -46Q-80 -34-82 12Z', M.toc, INK, 5);
    hr += P('M-46 -134Q-36 -96-38 -62', 'none', '#6a5a54', 3);                                   // đường rẽ ngôi
    hr += P('M-30 -128Q30 -136 80 -104M-28 -110Q26 -118 74 -90M-60 -120Q-70 -96-72 -70', 'none', M.tocSang, 3.5);   // sợi chải ngược
    hr += P('M-18 -140Q30 -146 70 -128', 'none', '#ffffff', 4, 'opacity="0.25"');
    if (o.tu) hr += P('M88 -104Q112 -96 108 -76', 'none', M.toc, 7) + P('M-60 -128Q-84 -136-88 -116', 'none', M.toc, 6);
    if (o.khan) {   // khăn đóng đen: vành quấn nhiều lớp trên trán, chừa mặt
      hr += P('M-98 -46Q-104 -120-40 -146Q30 -160 86 -126Q112 -100 104 -50Q60 -66 0 -68Q-56 -66-98 -46Z', '#14161e', INK, 5);
      for (const k of [0, 1, 2, 3]) hr += P(`M${-96 + k * 2} ${-54 - k * 18}Q0 ${-78 - k * 20} ${102 - k * 4} ${-58 - k * 18}`, 'none', '#3a4050', 3);
    }
    h += G(hr, `translate(${f1(dx * 0.2)} ${f1(5 * cu)})`);
    if (BCx) h += G(root.BIEU_CAM.phu(o.tt, { mat: [[12, 4], [62, 5]] }, { t }), `translate(${f1(dx)} ${f1(dy)})`);
    const ph = t * 2.7;
    return G(h, `translate(0 ${f1(2 * Math.sin(ph) - 12)}) rotate(${(o.nghieng || 0) + 1.2 * Math.sin(ph)}) scale(${q < 0 ? -1.12 : 1.12} 1.12)`);
  }

  function ve(o = {}) {
    let s = '';
    if (o.chan) s += [-48, 48].map(x => P(`M${x - 26} 256L${x - 22} 326L${x + 22} 326L${x + 26} 256Z`, '#2a2830', INK, 5) + P(`M${x - 30} 318Q${x - 32} 352 ${x - 8} 352L${x + 42} 352Q${x + 46} 332 ${x + 26} 318Z`, '#1a1210', INK, 5)).join('');
    if (o.ngoi) {   // ngồi trên bục: đùi ra trước, ống chân thả xuống
      const q = o.tu ? '#4a4850' : '#2a2830';
      s += P('M-124 232Q-134 296-80 306L-14 306Q4 270-6 232Z', q, INK, 5) + P('M8 232Q-4 272 16 306L104 306Q150 300 130 232Z', q, INK, 5);   // hai đùi, đầu gối tròn ra trước
      s += P('M-118 240Q-124 290-84 298', 'none', '#00000040', 8) + P('M30 276Q70 284 110 280', 'none', '#ffffff22', 4);
      s += [-46, 62].map(x => P(`M${x - 24} 300L${x - 20} 338L${x + 22} 338L${x + 26} 300Z`, q, INK, 5) + P(`M${x - 28} 334Q${x - 30} 354 ${x - 8} 354L${x + 38} 354Q${x + 42} 340 ${x + 24} 334Z`, '#1a1210', INK, 5)).join('');
    }
    let b = o.tu ? aoTu() : (AO[o.ao] ? AO[o.ao]() : ao());
    const k = o.tay || 'xuoi';
    if (k === 'xuoi') b += TAY_XUOI(-1, o.tu, o.ao) + TAY_XUOI(1, o.tu, o.ao);
    else if (k !== 'khong') b += TAY_XUOI(-1, o.tu, o.ao);
    if (o.t != null) b = G(b, `translate(0 ${f1(1.2 * Math.sin(o.t * 2.2))})`);   // thở nhẹ
    s = o.nho ? G(s + b, 'translate(0 22) scale(0.7)') : s + b;
    s += dau(o);
    if ((k === 'viet' || k === 'chi') && !o.tayRieng) s += (root.TAY_TRUOC ? root.TAY_TRUOC.ve({ vai: [98, 132], dich: [o.dich.x, o.dich.y], mau: M.ao, mauToi: M.aoToi, kieu: k, da: M.da_tay, soc: '#6a6672', cuc: '#4a4652' }) : tayVoi(o, k));
    return s;
  }
  // tayRieng: true trong ve() rồi vẽ NV_TRAN_PHU.tay(o) SAU bàn/giấy để tay chạm vật
  // tay với xuống bàn: dùng tay-truoc.js (cấu trúc bản gốc) nếu đã nạp, không thì dùng bản cũ
  const tayMoi = o => root.TAY_TRUOC ? root.TAY_TRUOC.ve({ vai: [98, 132], dich: [o.dich.x, o.dich.y], mau: M.ao, mauToi: M.aoToi, kieu: o.tay === 'viet' ? 'viet' : 'chi', da: M.da_tay, soc: '#6a6672', cuc: '#4a4652', cong: o.dich.cong }) : tayVoi(o, o.tay);
  root.NV_TRAN_PHU = { ve, tay: tayMoi, M, TT };
})(typeof window !== 'undefined' ? window : globalThis);
