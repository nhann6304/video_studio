/*
 * hitler.js — nhân vật vẽ tay riêng theo nét nation-animated-chronicle (biến NV_HITLER).
 * Không ráp từ bộ phận chung: mặt, tóc, ria, áo đều có toạ độ riêng, như cách bản gốc vẽ từng người.
 * Không vẽ chữ thập ngoặc hay đại bàng: băng tay và phù hiệu mũ để trơn (video giáo dục, nhận diện bằng tóc, ria, áo).
 *
 * Toạ độ: tâm mặt (0,0), mặt elip 96×90, nhìn sang PHẢI (3/4). Thân tới y≈260.
 * NV_HITLER.ve({tt, mu, tay, nhin, t}) → chuỗi SVG.  tt: lanh | het | tram | cuoi_khay
 *   mu: true đội mũ kê-pi · tay: 'xuoi' | 'nam_dam' (giơ nắm đấm) | 'chi' {x,y,r} (với chạm vật)
 */
(function (root) {
  const INK = '#20151e';
  const f1 = v => (+v).toFixed(1);
  let UID = 0; const id = p => `hit-${p}-${++UID}`;
  const P = (d, fill = 'none', st = INK, w = 4, ex = '') => `<path d="${d}" fill="${fill}"${st ? ` stroke="${st}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ''} ${ex}/>`;
  const E = (x, y, rx, ry, fill, st = null, w = 3, ex = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${Math.max(0.1, ry)}" fill="${fill}"${st ? ` stroke="${st}" stroke-width="${w}"` : ''} ${ex}/>`;
  const G = (inner, tr) => `<g transform="${tr}">${inner}</g>`;
  const LG = (x1, y1, x2, y2, ...c) => { const i = id('g'); return [`<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${c.map((v, k) => `<stop offset="${(k / (c.length - 1)).toFixed(3)}" stop-color="${v}"/>`).join('')}</linearGradient>`, `url(#${i})`]; };

  // màu riêng của nhân vật
  const M = {
    da: ['#e2a796', '#fbe3d2', '#fff6ec'], bongMa: '#7a3a4655', bongMu: '#2a1a2266', sangVen: '#ffdcae',
    toc: '#2b1d17', tocSang: '#5a4032', ria: '#241812',
    ao: '#8a7350', aoToi: '#5e4c32', aoSang: '#b09870', so_mi: '#f4efe4', caVat: '#2a2420',
    day: '#3a2a1c', khoa: '#c9a24a', bangTay: '#9a2a2a', mu: '#7d6a4a', vanhMu: '#1c1614',
  };

  // ---------- áo: áo khoác nâu, sơ mi trắng, cà vạt, đai và dây chéo, túi có nắp, băng tay trơn
  function ao() {
    const [d1, g1] = LG(-130, 220, 110, 120, '#2a1c14', M.ao, M.aoSang);
    let s = `<defs>${d1}</defs>`;
    s += P('M-146 262Q-138 112-88 88L-42 72H42L88 88Q138 112 146 262Z', g1, INK, 6);
    // nửa xa nguồn sáng tối đi (bóng cứng kiểu gốc)
    s += P('M-146 262Q-134 114-86 90L-44 74Q-90 132-72 262Z', '#1e121a50', null);
    // ve áo + cổ sơ mi + cà vạt
    s += P('M-42 72L-6 150L-30 160L-70 92Z', M.aoSang, INK, 4) + P('M42 72L6 150L30 160L70 92Z', M.ao, INK, 4);
    s += P('M-34 70L0 96L34 70L22 62H-22Z', M.so_mi, INK, 3.5) + P('M-6 92L6 92L10 150L0 162L-10 150Z', M.caVat, INK, 3);
    // hàng cúc
    for (let i = 0; i < 4; i++) s += E(16, 176 + i * 24, 5, 5, M.khoa, INK, 2);
    // túi ngực có nắp
    for (const x of [-74, 74]) s += P(`M${x - 28} 128h56v34h-56Z`, 'none', M.aoToi, 2.5) + P(`M${x - 30} 124h60l-4 16q-26 8-52 0Z`, M.ao, INK, 3) + E(x, 134, 3.5, 3.5, M.khoa, INK, 1.5);
    // đai lưng + khoá + dây chéo vai
    s += P('M-140 214Q0 236 140 214L142 238Q0 260-142 238Z', M.day, INK, 4) + P('M-14 218h28v24h-28Z', M.khoa, INK, 3);
    s += P('M60 82L-118 222', 'none', INK, 14) + P('M60 82L-118 222', 'none', M.day, 9);
    // cầu vai
    for (const sd of [-1, 1]) s += G(P('M-128 108L-86 92L-82 104L-124 120Z', M.aoToi, INK, 3), `scale(${sd} 1)`);
    return s;
  }

  // ---------- tay (ống tay theo kiểu glove của bản gốc, cổ tay trắng, bàn tay da)
  function tay(kieu, o) {
    if (kieu === 'nam_dam') { // tay phải giơ nắm đấm lên trên vai
      const d = 'M96 104Q150 60 168 -20';
      return P(d, 'none', INK, 64) + P(d, 'none', M.ao, 55) + P(d, 'none', '#10082230', 14) +
        G(P('M-30 26h60v16h-60Z', M.so_mi, INK, 4) +
          P('M-30 26Q-38 -6-28 -26Q-24 -40-12 -38Q-6 -48 4 -44Q12 -50 20 -42Q32 -42 32 -26Q38 0 30 26Z', '#f6d2c0', INK, 5) +
          P('M-12 -38Q-14 -24-10 -16M4 -44Q2 -28 6 -18M20 -42Q20 -28 22 -18', 'none', '#c98e7e', 3) +
          P('M-30 0Q-14 -6 2 4Q-10 16-28 12Z', '#f0c4b0', INK, 4), `translate(170 -54) rotate(-10)`);
    }
    if (kieu === 'chi' && o.chi) { // tay hai đoạn: vai → khuỷu tì bàn → cổ tay; bàn tay nằm trên mặt giấy, ngón trỏ duỗi
      const { x, y } = o.chi, [kx, ky] = o.chi.khuyu || [x + 118, y - 70];
      let ux = x - kx, uy = y - ky; const L = Math.hypot(ux, uy) || 1; ux /= L; uy /= L;
      const wx = x - ux * 66, wy = y - uy * 66, ang = Math.atan2(uy, ux) * 57.2958;
      const d = `M112 110Q${kx + 26} ${ky - 70} ${kx} ${ky} L${f1(wx)} ${f1(wy)}`;
      let s = P(d, 'none', INK, 60) + P(d, 'none', M.ao, 51);
      s += P(`M118 120Q${kx + 36} ${ky - 60} ${kx + 10} ${ky + 8}`, 'none', '#10082240', 12);          // bóng mặt ngoài ống tay
      s += P(`M${kx - 14} ${ky - 6}Q${kx - 2} ${ky + 10} ${kx + 14} ${ky - 2}`, 'none', M.aoToi, 4);       // nếp khuỷu
      s += G(P('M-8 -26h16v52h-16Z', M.so_mi, INK, 4) +                                                     // cổ tay áo, vuông góc cẳng tay
        P('M6 -20Q30 -24 44 -14L80 -10Q90 -8 88 0Q86 6 78 6L50 6Q44 22 22 22Q6 22 6 10Z', '#ffe6d6', INK, 4.5) +  // mu bàn tay + ngón trỏ duỗi
        P('M40 6Q48 14 44 22M30 8Q36 18 32 24', 'none', '#c98e7e', 3) +                                        // ngón gập
        P('M14 -20Q20 -34 36 -30Q40 -24 34 -18', '#f6d2c0', INK, 4) +                                          // ngón cái
        P('M58 -10L58 4', 'none', '#d9a898', 2.5),                                                            // đốt ngón trỏ
        `translate(${f1(wx)} ${f1(wy)}) rotate(${f1(ang)})`);
      return s;
    }
    // xuôi hai bên
    return [-1, 1].map(sd => G(P('M110 100Q146 124 148 222L114 228Q112 158 98 108Z', M.ao, INK, 5) + (sd < 0 ? P('M110 100Q146 124 148 222L130 224Q126 158 104 106Z', '#1e121a40', null) : '') +
      E(131, 240, 21, 19, '#ffe6d6', INK, 4), `scale(${sd} 1)`)).join('');
  }

  // ---------- đầu
  const TT = {
    lanh: { may: 0.32, mayY: 2, mo: 0.95, mieng: 'M30 52L60 51', moMieng: 0 },
    het: { may: 0.46, mayY: 5, mo: 1.1, mieng: null, moMieng: 1 },
    tram: { may: 0.1, mayY: 4, mo: 0.5, mieng: 'M32 53Q46 49 60 53', moMieng: 0 },
    cuoi_khay: { may: 0.2, mayY: 0, mo: 0.8, mieng: 'M28 50Q46 58 62 46', moMieng: 0 },
  };
  function dau(o) {
    const tt = TT[o.tt || 'lanh'], t = o.t || 0, gl = 4 + 7 * (o.nhin || 0);
    const fc = id('face'), [dd, gd] = LG(-60, 54, 71, -38, ...M.da);
    let h = `<defs>${dd}<clipPath id="${fc}"><ellipse cx="0" cy="0" rx="96" ry="90"/></clipPath></defs>`;
    // tai phía xa (lộ sau mặt)
    h += E(-90, 10, 16, 24, M.da[0], INK, 5);
    h += E(0, 0, 96, 90, gd, INK, 6);
    // bóng cứng: má xa + vành tóc/mũ; dải sáng phía cửa sổ
    h += `<g clip-path="url(#${fc})">` + P('M-100-92H-22Q-62 48 66 64L18 100H-104Z', M.bongMa, null) +
      P('M-100-96H104V-40L28-30L-98 6Z', o.mu ? M.bongMu : '#3a1e2a30', null) + P('M-96-20Q-98 48-36 82', 'none', M.sangVen, 10) + `</g>`;
    // mũi nhỏ (bản gốc không vẽ mũi; ở đây cần để đặt ria) + nếp má
    h += P('M58 14Q72 26 60 32', 'none', '#c98e7e', 4);
    // mắt + mày (mày dày, nhíu)
    for (const [i, ex] of [12, 64].entries()) {
      const ey = 2 + i;
      if (o.chop) h += P(`M${ex - 11} ${ey}Q${ex} ${ey + 6} ${ex + 11} ${ey}`, 'none', '#120e17', 5);
      else h += E(ex + gl, ey, 10.5, 15 * tt.mo, '#120e17') + E(ex + gl + 3.5, ey - 6, 3.2, 3.6, '#fff');
      h += G(P('M-26-4L24-2L26 6L-16 3Z', '#1a1214', INK, 2.5), `translate(${ex} ${ey - 21 + tt.mayY}) rotate(${(i ? -1 : 1) * tt.may * 57.3}) scale(1.25)`);
    }
    // miệng
    if (tt.moMieng) h += P('M26 50Q44 42 62 50Q66 74 44 80Q24 74 26 50Z', '#4a1a22', INK, 4) + P('M30 52Q44 48 58 52L56 58Q44 55 32 58Z', '#fff', null) + P('M34 72Q44 66 54 72Q44 78 34 72Z', '#c75a5a', null);
    else h += P(tt.mieng, 'none', INK, 5);
    // ria vuông (nhận diện chính) — vẽ sau miệng, ngay dưới mũi
    h += P('M34 30h26v13q-13 3-26 0Z', M.ria, INK, 3);
    // tóc: chỏm sẫm, rẽ ngôi bên trái đầu (phía người xem), mái rủ chéo xuống trán phải
    if (!o.mu) {
      h += P('M-96 -4Q-112 -76-58 -104Q0 -128 62 -110Q104 -94 100 -40Q88 -66 60 -72Q30 -60 8 -64Q-30 -70-56 -54Q-80 -40-84 -2Z', M.toc, INK, 5);
      h += P('M-40 -104Q10 -96 40 -84Q74 -66 86 -24Q72 -36 58 -40Q40 -48 26 -46Q46 -58 30 -74Q6 -88-40 -104Z', M.toc, INK, 4);   // mái rủ chéo
      h += P('M-36 -102Q-20 -110 0 -112', 'none', '#e8dccf', 3, 'opacity="0.55"') + P('M-20 -94Q20 -86 48 -70', 'none', M.tocSang, 3);
    } else {
      // tóc mai ngắn lộ dưới mũ
      h += P('M-94 -10Q-100 -40-84 -52L-70 -46Q-80 -30-80 -4Z', M.toc, INK, 4);
      // mũ kê-pi: đỉnh nâu, dải sẫm, lưỡi trai đen bóng, phù hiệu trơn
      const [dm, gm] = LG(-110, -60, 120, -150, '#4a3e2a', M.mu, '#a8946a');
      h += G(`<defs>${dm}</defs>` + P('M-118 -64Q-130 -150 10 -158Q150 -156 140 -86Q120 -58 60 -56Q-40 -54-118 -64Z', gm, INK, 6) +
        P('M-104 -66Q0 -48 118 -70L116 -46Q0 -26-102 -42Z', '#3a2a1e', INK, 4) + P('M40 -48Q110 -52 150 -30Q120 -10 40 -22Z', M.vanhMu, INK, 5) +
        P('M60 -40Q100 -42 130 -32', 'none', '#ffffff', 3, 'opacity="0.35"') + E(6, -84, 14, 10, M.khoa, INK, 3) + P('M-80 -120Q-20 -146 60 -140', 'none', '#fff6e0', 5, 'opacity="0.35"'),
        'translate(-2 -6) rotate(-5)');
    }
    const ph = t * 2.7;
    return G(h, `translate(0 ${f1(2 * Math.sin(ph) - 10)}) rotate(${(o.nghieng || 0) + 1.5 * Math.sin(ph)}) scale(1.12)`);
  }

  function ve(o = {}) {
    let s = '';
    if (o.chan) s += [-48, 48].map(x => P(`M${x - 26} 256L${x - 22} 326L${x + 22} 326L${x + 26} 256Z`, '#3a3226', INK, 5) + P(`M${x - 30} 318Q${x - 32} 352 ${x - 8} 352L${x + 42} 352Q${x + 46} 332 ${x + 26} 318Z`, '#141010', INK, 5)).join('');
    const kieuTay = o.tay || 'xuoi';
    s += ao();
    if (kieuTay !== 'nam_dam' && kieuTay !== 'chi') s += tay('xuoi', o);
    if (o.bangTay !== false) s += G(P('M-148 150Q-130 146-112 150L-110 176Q-130 172-148 176Z', M.bangTay, INK, 3), 'translate(6 0)');   // băng tay trơn, phía tay xa
    s += dau(o);
    if ((kieuTay === 'nam_dam' || kieuTay === 'chi') && !o.tayRieng) s += G(P('M110 100Q146 124 148 222L114 228Q112 158 98 108Z', M.ao, INK, 5) + P('M110 100Q146 124 148 222L130 224Q126 158 104 106Z', '#1e121a40', null) + E(131, 240, 21, 19, '#ffe6d6', INK, 4), 'scale(-1 1)') + tay(kieuTay, o);
    return s;
  }
  // tayRieng: true trong ve() thì bỏ tay; vẽ tay sau đồ vật bằng NV_HITLER.tay('chi', o)
  const tayMoi = (k, o) => (k === 'chi' && root.TAY_TRUOC) ? root.TAY_TRUOC.ve({ vai: [98, 132], dich: [o.chi.x, o.chi.y], mau: M.ao, mauToi: M.aoToi, kieu: 'chi', da: '#ffe6d6', soc: M.aoSang, cuc: M.khoa, cong: o.chi.cong }) : tay(k, o);
  root.NV_HITLER = { ve, tay: tayMoi, M, TT };
})(typeof window !== 'undefined' ? window : globalThis);
