/*
 * nv.js — nét nhân vật "cung đình" cho Bàn Lịch Sử (biến toàn cục NV). Bản thử.
 *
 * Chuyển từ style nation-animated-chronicle của doorlessai/explainer-video (hàm puppet, costume, crown,
 * plume, glove, viết bằng canvas) sang chuỗi SVG, mở rộng thành bộ ghép được:
 *   da (màu da), toc, mu (mũ), rau, ao (kiểu áo + màu), tam trạng (mày, mắt, miệng), tay chỉ, chân.
 * Đặc trưng của nét này:
 *   - mặt elip lớn, da chuyển màu ấm → sáng; nét mực dày 6
 *   - HAI mảng bóng cứng trong mặt: má phía xa + bóng vành mũ; một dải sáng hẹp phía nguồn sáng
 *   - mắt bầu dục đen có chấm sáng, liếc được; mày là nêm dày, xoay theo tâm trạng
 *   - áo chuyển màu, nửa áo phía xa phủ bóng, viền vàng, nút, ngọc
 *
 * Toạ độ cục bộ: tâm mặt ở (0,0), mặt rộng ±94; vai ở y≈85; gấu áo y=253; chân (nếu có) tới y≈345.
 * Nhân vật nhìn sang PHẢI; nhìn trái thì đặt flip.
 * NV.dat(svg, {x, y, s, flip}) đặt vào khung; (x, y) là tâm mặt.
 * Chỉ phụ thuộc t: không Math.random().
 */
(function (root) {
  const f1 = v => (+v).toFixed(1), f3 = v => (+v).toFixed(3);
  const INK = '#20151e', GOLD = '#e6b15b', IVORY = '#fff5dc';
  let UID = 0; const uid = p => `nv-${p}-${++UID}`;
  const P = (d, fill = 'none', st = INK, w = 4, ex = '') => `<path d="${d}" fill="${fill}"${st ? ` stroke="${st}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ''} ${ex}/>`;
  const E = (x, y, rx, ry, fill, st = null, w = 3, ex = '') => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(Math.max(0.1, ry))}" fill="${fill}"${st ? ` stroke="${st}" stroke-width="${w}"` : ''} ${ex}/>`;
  const G = (inner, tr) => `<g transform="${tr}">${inner}</g>`;
  const at = (x, y, s, inner, rDeg = 0) => G(inner, `translate(${f1(x)} ${f1(y)}) rotate(${f3(rDeg)}) scale(${f3(s)})`);
  // gradient tuyến tính theo userSpace; trả [defs, 'url(#id)']
  const lg = (x1, y1, x2, y2, ...cols) => { const id = uid('g'); return [`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${cols.map((c, i) => `<stop offset="${f3(i / (cols.length - 1))}" stop-color="${c}"/>`).join('')}</linearGradient>`, `url(#${id})`]; };
  const RAD = 57.2958;

  const jewel = (x, y, r, c = '#2a7589') => { const [d, g] = lg(x - r, y - r, x + r, y + r, '#fff4ae', GOLD, '#a66227'); return `<defs>${d}</defs>` + E(x, y, r, r, g, INK, 2) + E(x, y, r * 0.69, r * 0.69, c) + E(x - r * 0.2, y - r * 0.28, r * 0.24, r * 0.2, IVORY); };

  // ---------------------------------------------------------------------------
  // Bảng màu
  // ---------------------------------------------------------------------------
  const DA = {
    sang: { g: ['#e6ab9b', '#ffead5', '#fff9ee'], bong: '#792e4355', bongMu: '#401e3661', sangVen: '#ffda9a' },
    hong: { g: ['#e09a88', '#f8d6c0', '#fdeadb'], bong: '#7a2e3a50', bongMu: '#401e3661', sangVen: '#ffd8a0' },
    ngam: { g: ['#b47a58', '#d9a57c', '#ecc59e'], bong: '#5a243055', bongMu: '#2a121e66', sangVen: '#ffd090' },
    nau: { g: ['#7e4e34', '#a8714c', '#c48b62'], bong: '#3a141e55', bongMu: '#1a0a1266', sangVen: '#f0b878' },
    gia: { g: ['#e9c9b6', '#f9e8da', '#fff7ef'], bong: '#8a5a5a30', bongMu: '#4a2a3040', sangVen: '#ffe2b0' },
    benh: { g: ['#b9a89a', '#d8cbbd', '#e9e0d4'], bong: '#4a3a4a55', bongMu: '#2a1e2a66', sangVen: '#f0e6d0' },
  };
  // Tâm trạng: góc mày (rad, dương = nhíu vào giữa), mày lên/xuống, độ mở mắt, miệng
  const TT = {
    binh: { may: -0.06, mayY: -4, mo: 1, mieng: 'M28 40Q45 44 62 39' },
    quyet: { may: 0.24, mayY: 2, mo: 0.92, mieng: 'M24 40L62 37' },
    gian: { may: 0.38, mayY: 4, mo: 0.85, mieng: 'M22 42Q43 30 63 42' },
    vui: { may: -0.08, mayY: -3, mo: 0.9, mieng: 'M28 38Q48 58 68 33' },
    buon: { may: -0.34, mayY: -2, mo: 0.8, mieng: 'M26 46Q45 34 64 45' },
    ngac: { may: -0.16, mayY: -12, mo: 1.3, mieng: null },
    tram: { may: 0.04, mayY: 0, mo: 0.55, mieng: 'M30 41L58 41' },
    hien: { may: -0.12, mayY: -2, mo: 1, matCung: true, mieng: 'M30 40Q46 52 62 38' },
    nghi: { may: -0.05, mayY: 0, mo: 0.8, nhinLen: true, mieng: 'M32 42Q46 40 60 43' },
  };

  // ---------------------------------------------------------------------------
  // Mũ / tóc (vẽ sau mặt). Mỗi hàm trả chuỗi, toạ độ đầu.
  // ---------------------------------------------------------------------------
  const MU = {

    // ===== trang phục Việt =====
    // mũ trụ tướng Lý–Trần: chóp vàng, vành, chỏm lông (màu lông đổi được, mặc định nâu đỏ sẫm)
    mu_tru: (o, t) => { const [d, g] = lg(-96, -20, 96, -130, '#8a6224', '#d9a84a', '#f6d98a'); return `<defs>${d}</defs><g transform="translate(0 -8)">` +
      P(`M-6,-150 Q${f1(-30 + 4 * Math.sin(t * 3))},-200 ${f1(-10 + 6 * Math.sin(t * 3))},-232 Q14,-196 8,-150 Z`, o.mauLong || '#8a2e22', INK, 4) +
      P('M-100-8Q-104-148 0-150Q104-148 100-8Q0-34-100-8Z', g, INK, 6) + P('M-112-6Q0-38 112-6L106 18Q0-14-106 18Z', '#e6b15b', INK, 4) +
      E(0, -152, 12, 10, '#e6b15b', INK, 3) + P('M-66-118Q-30-140 10-142', 'none', '#fff4c8', 6, 'opacity="0.6"') + '</g>'; },
    mu_cat: (o) => { const [d, g] = lg(-100, -10, 100, -130, '#9a8a5c', '#cdbb88', '#e6d6a6'); return `<defs>${d}</defs><g transform="translate(0 -10)">` +
      P('M-150 -4Q-150 18-110 14L110 14Q150 18 150 -4Q120 -20 96 -18L-96 -18Q-120 -20-150 -4Z', '#c3b07c', INK, 5) +
      P('M-96 -16Q-100 -140 0 -142Q100 -140 96 -16Z', g, INK, 6) + P('M-96 -34Q0 -48 96 -34L96 -18Q0 -30-96 -18Z', '#8a7a4c', INK, 3) + E(0, -146, 12, 10, '#c3b07c', INK, 3) + P('M-60 -110Q-20 -130 20 -128', 'none', '#fff8e0', 6, 'opacity="0.5"') + '</g>'; },
    mu_vai: (o) => P('M-100 -6Q-106 -130 0 -134Q106 -130 100 -6Q0 -30-100 -6Z', o.mauMu || '#4a5040', INK, 6) + P('M-100 -6Q0 -30 100 -6L104 8Q0 -16-104 8Z', '#3a4032', INK, 4) + E(0, -84, 7, 7, '#2a2e24', INK, 2) + P('M-60 -104Q-20 -124 20 -122', 'none', '#ffffff', 5, 'opacity="0.2"'),
    // mũ ô sa đen cao (quan triều Trần)
    o_sa: (o) => P('M-92-20L-88-170Q0-186 88-170L92-20Q0-44-92-20Z', '#1b1620', INK, 6) + P('M-30-186L0-214L30-186Z', '#1b1620', INK, 5) +
      P('M-92-40Q0-62 92-40L92-20Q0-44-92-20Z', '#c9a24a', INK, 4) + P('M-14-120h28v22h-28z', '#e6b15b', INK, 3) + P('M-70-160L-66-50', 'none', '#ffffff', 5, 'opacity="0.15"'),
    // mũ vua triều Nguyễn (như Gia Long của kênh): chóp vàng, đai, vành phẳng cong
    mu_vua: (o) => { const [d, g] = lg(-90, -20, 90, -130, '#9a6a24', '#e0ac4e', '#f8dc90'); return `<defs>${d}</defs>` +
      P('M-130-10Q-120 4-100-6L100-6Q120 4 130-10L120-24H-120Z', '#d9a84a', INK, 5) + P('M-94-20Q-98-140 0-142Q98-140 94-20Z', g, INK, 6) +
      P('M-96-40Q0-58 96-40L96-20Q0-36-96-20Z', o.mauDai || '#2f4c86', INK, 4) + E(0, -150, 16, 14, '#e6b15b', INK, 3) + P('M-60-110Q-20-132 20-130', 'none', '#fff4c8', 6, 'opacity="0.6"'); },
    // mũ lính (chóp tròn, đai)
    mu_linh: (o) => P('M-96-10Q-100-130 0-132Q100-130 96-10Q0-30-96-10Z', o.mauMu || '#3e5a7a', INK, 6) + P('M-100-10Q0-34 100-10L98 10Q0-14-98 10Z', '#c9a24a', INK, 4) + E(0, -136, 12, 10, '#c9a24a', INK, 3) + P('M-60-100Q-20-122 20-120', 'none', '#ffffff', 6, 'opacity="0.3"'),
    // khăn xếp / khăn đóng (nho sĩ, quan văn thời Nguyễn)
    khan_dong: (o) => P('M-102-10Q-110-96-96-110Q0-130 96-110Q110-96 102-10Q0-36-102-10Z', '#1e1a22', INK, 6) +
      [-86, -66, -46, -26].map(y => P(`M-100 ${y}Q0 ${y - 22} 100 ${y}`, 'none', '#4a4452', 3)).join('') + P('M-40-112L0-60L40-112', 'none', '#4a4452', 3),
    // nón lá
    non_la: (o) => P('M-170 -6L0-170L170-6Q0 18-170-6Z', '#e8d29a', INK, 6) + [-120, -80, -40].map((x, i) => P(`M${x} ${-6 - i * 2}L0-170`, 'none', '#b89a5a', 2)).join('') + P('M-170-6Q0 18 170-6', 'none', '#b89a5a', 3) + P('M0-170L120-14', 'none', '#00000022', 30),
    // vương miện (crown() của style gốc), lòng mũ đổi màu được
    vuong_mien: (o, t) => at(-6, -100, 1.08, P('M-49 6Q-75-24-33-38Q0-59 33-38Q75-24 49 6Z', o.mauMu || '#2f4c86', '#1c2440', 4) +
      P('M-49 6Q-75-24-33-38Q0-59 33-38Q75-24 49 6M0-44V-69M-9-60H9M-34 0Q-40-34 0-45Q40-34 34 0M0-44V0', 'none', GOLD, 6) +
      P('M-49 18L-57-14L-28-1L0-22L28-1L57-14L49 18Q0 9-49 18Z', GOLD, INK, 3) + jewel(0, 0, 9) + [-39, -23, 23, 39].map(x => E(x, 5, 4, 4, IVORY)).join(''), -14),
    // khăn xếp (Saladin)
    khan: (o) => { const [d, g] = lg(-110, -40, 90, -150, '#cfc6b2', o.mauMu || '#f4efe2', '#ffffff'); return `<defs>${d}</defs><g transform="translate(0 -18)">` +
      P('M-104-6Q-128-118-30-150Q50-166 100-110Q120-60 104-4Q0-40-104-6Z', g, INK, 6) +
      P('M-100-40Q-10-92 100-58M-104-74Q-20-128 92-98M-80-118Q0-150 70-130', 'none', '#b8ad96', 4) +
      P('M-104-6Q0-40 104-4L102 14Q0-22-104 12Z', o.mauVanh || '#2f7a5a', INK, 4) + jewel(4, -88, 15, o.ngoc || '#2a7589') + '</g>'; },
    // mũ sắt có sống mũi (hiệp sĩ)
    mu_sat: (o) => { const [d, g] = lg(-96, -20, 96, -120, '#5d6670', '#c9d1d9', '#f2f5f8'); return `<defs>${d}</defs>` +
      P('M-100-10Q-104-150 0-152Q104-150 100-10Q0-40-100-10Z', g, INK, 6) + P('M-100-10Q0-40 100-10L100 8Q0-22-100 8Z', '#7e8894', INK, 4) +
      P('M-10-20L10-20L8 52L-8 52Z', '#a8b2bc', INK, 3) + P('M-70-120Q-40-140 0-142', 'none', '#ffffff', 6, 'opacity="0.7"'); },
    // mũ giám mục
    mu_giam_muc: (o) => P('M-70-60L-62-190L0-252L62-190L70-60Q0-80-70-60Z', '#f6f1e4', INK, 6) + P('M-10-66L-10-236L10-236L10-66Z', GOLD, INK, 3) +
      P('M-66-92Q0-112 66-92', 'none', GOLD, 7) + jewel(0, -150, 12, '#3a6ea8'),
    // mũ lông có lông vũ (quý tộc, style gốc)
    mu_long: (o, t) => at(4, -114, 1.15, P('M0 0Q7-67-50-111L-54-97L-78-125Q-90-71-58-47L-71-49Q-45-22-24-23L-32-17Z', '#f4e3c8', INK, 3), 0.15 * RAD + 3.4 * Math.sin(t * 4)) +
      (() => { const [d, g] = lg(-95, 0, 92, 0, '#542939', '#1b1423', '#290f1c'); return `<defs>${d}</defs>` + P('M-97-30L-94-111Q-82-143-14-131Q78-131 91-97L96-22Q0-58-97-30Z', g, INK, 5) +
        P('M-99-25L-97-58Q1-77 95-49L97-21Q-5-47-99-25Z', '#4b3036', INK, 4) + jewel(5, -107, 16, '#2a7589'); })(),
    // mũ ba góc (sĩ quan thế kỷ 18, style gốc)
    mu_3_goc: (o) => { const [d, g] = lg(-112, -41, 47, -126, '#080c18', o.mauMu || '#202f52'); return `<defs>${d}</defs>` +
      P('M-125-32Q-92-68-75-115Q-54-159 0-124Q46-96 124-116L105-61Q-3-25-125-32Z', g, INK, 6) + P('M-106-40Q-84-70-68-113Q-55-143-3-117Q51-84 113-107', 'none', GOLD, 5) +
      P('M-113-37Q-8-56 106-60Q64-37-113-37Z', '#090e1c', INK, 3) + jewel(69, -82, 16); },
  };
  // tóc lộ ra dưới mũ hoặc khi không mũ
  const TOC = {
    ngan: (o) => P('M-96 10Q-112-60-60-100Q0-126 60-104Q100-86 98-30Q70-66 10-70Q-50-62-80-20Z', o.mauToc || '#d6ae5c', INK, 5) + P('M-70-60Q-20-92 40-84', 'none', '#ffffff', 5, 'opacity="0.35"'),
    dai: (o) => P('M-98 60Q-120-40-70-100Q0-130 66-104Q104-80 98-20Q76-60 20-66Q-50-60-70 0Q-80 40-60 90Z', o.mauToc || '#3a2418', INK, 5),
    xoan: (o) => E(-26, -20, 99, 105, o.mauToc || '#ebe0cc', INK, 5) + [0, 1, 2, 3, 4, 5].map(i => { const cx = -91 + Math.abs(i - 2) * 9, cy = 61 - i * 28; return E(cx, cy, 27, 25, o.mauToc || '#ebe0cc', INK, 3); }).join(''),
    bac: (o) => G(P('M-92 -10Q-110 -70-70 -96Q-20 -124 40 -112Q92 -100 96 -40Q98 -16 92 0Q84 -40 60 -60Q20 -74-30 -72Q-70 -66-80 -20Z', o.mauToc || '#e4e2dc', INK, 5) +
      P('M-70 -80Q-20 -104 40 -96M-80 -56Q-30 -86 30 -82M60 -88Q84 -70 90 -36', 'none', '#b8b4ac', 3) + P('M-60 -90Q-10 -112 40 -104', 'none', '#ffffff', 4, 'opacity="0.7"'), 'translate(0 -20)'),
    hoi: (o) => [-1, 1].map(sd => G(P('M84 -40Q112 -30 106 10Q114 30 98 48Q84 30 86 10Q78 -14 84 -40Z', o.mauToc || '#d9d4cb', INK, 4) + P('M92 -20Q100 0 96 30', 'none', '#ffffff', 3, 'opacity="0.35"'), `scale(${sd} 1)`)).join(''),
  };
  const RAU = {
    bac: (o) => P('M38 54Q30 120 46 196Q52 200 56 194Q66 120 60 54Q49 62 38 54Z', o.mauRau || '#ecebe6', INK, 3.5) + P('M45 76L47 176M52 72L53 150', 'none', '#bdb9b0', 2) +
      P('M16 44Q30 30 47 37Q64 30 80 44Q74 50 66 47Q56 42 47 45Q38 42 28 47Q20 50 16 44Z', o.mauRau || '#ecebe6', INK, 3),
    ria_ngan: (o) => at(36, 36, 0.5, P('M0-6Q-12-21-37 0Q-60 12-66 4Q-50 30-18 18L0 10Q34 30 54 8L58 0Q44 12 30-2Q11-21 0-6Z', o.mauRau || '#1e1612', INK, 5)),
    ria: (o) => at(33, 37, 0.8, P('M0-6Q-12-21-37 0Q-65 19-79-2Q-72 39-22 22L0 10Q41 39 62 11L70-10Q53 14 34-2Q11-21 0-6Z', o.mauRau || o.mauToc || '#5a3a22', INK, 4)),
    ria_de: (o) => P('M6 56Q36 96 66 56Q62 76 36 82Q14 78 6 56Z', o.mauRau || '#1e1612', INK, 4) + at(33, 37, 0.62, P('M0-6Q-12-21-37 0Q-65 19-79-2Q-72 39-22 22L0 10Q41 39 62 11L70-10Q53 14 34-2Q11-21 0-6Z', o.mauRau || '#1e1612', INK, 4)),
    rau_dai: (o) => P('M-30 40Q-20 150 36 170Q90 150 100 40Q70 70 36 66Q0 70-30 40Z', o.mauRau || '#d9d4cb', INK, 5) + P('M10 90L20 140M40 92L42 150M66 88L60 136', 'none', '#a8a298', 3),
  };

  // ---------------------------------------------------------------------------
  // Áo (costume() của style gốc, mở rộng)
  // ---------------------------------------------------------------------------
  function ao(o) {
    const kieu = o.ao || 'quan_phuc', mau = o.mauAo || (kieu === 'kaki' ? '#bfae7e' : '#27395b'), hem = 253, hw = 141;
    const [d1, g1] = lg(-122, 207, 107, 128, '#281829', mau, mau);
    let s = `<defs>${d1}</defs>`;
    if (o.choang) s += P(`M-150 100Q-200 200-190 ${hem + 6}L190 ${hem + 6}Q200 200 150 100Z`, o.choang, INK, 6) + P(`M-150 100Q-200 200-190 ${hem + 6}L-120 ${hem + 6}Z`, '#00000033', null);
    s += P(`M-141 253Q-131 108-82 85L-45 69H45L82 85Q131 108 141 253L${hw} ${hem}H-${hw}Z`, g1, INK, 6);
    s += P(`M-141 253Q-128 110-80 87L-46 70Q-86 127-67 253V${hem}H-${hw}ZM87 253Q108 186 82 97Q125 129 141 253L${hw} ${hem}H87Z`, '#29142655', null);
    if (kieu === 'quan_phuc') {
      s += P('M-53 72L0 177L53 72Z', IVORY, INK, 4) + P('M-29 103L0 111L29 103M-20 121L0 129L20 121', 'none', '#bfa99c', 3);
      for (const sd of [-1, 1]) s += G(P('M-43 75L-72 98L-46 107L-63 122L0 181Z', o.mauVe || '#192f39', INK, 3) + P('M-115 123L-107 100L-62 84L-66 107Z', GOLD, INK, 3) +
        [0, 1, 2, 3, 4, 5, 6].map(i => P(`M${-111 + i * 6} ${117 - i * 2}l-2 16`, 'none', '#f0c470', 3)).join('') + [0, 1, 2, 3].map(i => E(-22, 175 + i * 20, 5, 5, GOLD, INK, 2)).join(''), `scale(${sd} 1)`);
    } else if (kieu === 'giap') { // lưới giáp + áo choàng ngắn có thập tự (hiệp sĩ)
      const [d2, g2] = lg(-100, 80, 100, 250, '#8e98a4', '#c3cad2', '#7e8894');
      s = `<defs>${d1}${d2}</defs>` + P(`M-141 253Q-131 108-82 85L-45 69H45L82 85Q131 108 141 253Z`, g2, INK, 6);
      for (let y = 96; y < 250; y += 14) s += P(`M-120 ${y}Q0 ${y + 8} 120 ${y}`, 'none', '#5d6670', 2, 'opacity="0.5"');
      s += P('M-70 96L70 96L84 253L-84 253Z', o.mauAo || '#f4f1ea', INK, 5) + P('M-70 96L-30 96L-40 253L-84 253Z', '#29142633', null);
      if (o.thapTu) s += P('M-9 130H9V158H34V174H9V226H-9V174H-34V158H-9Z', o.thapTu, INK, 3);
      s += P('M-84 196H84', 'none', '#5a3f26', 10) + P('M-84 196H84', 'none', INK, 2);
    } else if (kieu === 'ao_dai') { // áo dài có thắt lưng, viền vàng (vua, sultan)
      s += P('M-45 69L0 253M45 69L0 253', 'none', GOLD, 6) + P('M-45 69L0 140L45 69', o.mauLot || IVORY, INK, 4);
      s += P('M-128 190Q0 214 128 190L132 214Q0 238-132 214Z', o.mauThat || GOLD, INK, 4) + jewel(0, 204, 12, o.ngoc || '#2a7589');
    } else if (kieu === 'giap_vay') { // giáp vảy tướng Lý–Trần, cầu vai vàng
      const [d3, g3] = lg(-100, 80, 100, 250, '#5a1e18', o.mauAo || '#a33a2a', '#7a2a1e');
      s = `<defs>${d1}${d3}</defs>` + (o.choang ? P(`M-150 100Q-200 200-190 ${hem + 6}L190 ${hem + 6}Q200 200 150 100Z`, o.choang, INK, 6) : '') + P(`M-141 253Q-131 108-82 85L-45 69H45L82 85Q131 108 141 253Z`, g3, INK, 6);
      for (let y = 104, r = 0; y < 240; y += 18, r++) for (let x = -120 + (r % 2) * 12; x < 130; x += 24) s += P(`M${x - 12} ${y}Q${x} ${y + 14} ${x + 12} ${y}`, 'none', '#3a120e', 2.4, 'opacity="0.55"');
      s += P(`M-141 253Q-128 110-80 87L-46 70Q-86 127-67 253Z`, '#29142644', null);
      for (const sd of [-1, 1]) s += G(P('M-150 96Q-150 70-100 72L-70 78L-74 120Q-120 124-150 96Z', '#e6b15b', INK, 4), `scale(${sd} 1)`);
      s += P('M-120 200Q0 216 120 200L122 222Q0 240-122 222Z', '#e6b15b', INK, 4);
    } else if (kieu === 'ao_vien') { // áo bào đen có hai dải chéo (Trần Thủ Độ)
      s += P('M-60 74L60 200M60 74L-60 200', 'none', o.mauDai || '#8e2a26', 12) + P('M-60 74L60 200M60 74L-60 200', 'none', INK, 2, 'opacity="0.6"');
      s += P('M-128 196Q0 214 128 196L130 216Q0 234-130 216Z', '#3a2a1c', INK, 4) + P('M-14 198h28v20h-28z', '#e6b15b', INK, 3);
      for (const sd of [-1, 1]) s += G(P('M-130 96Q-128 74-96 74L-70 80L-74 110Q-110 116-130 96Z', '#d9b04a', INK, 4), `scale(${sd} 1)`);
    } else if (kieu === 'ao_khuy') { // áo có hàng khuy tết (Gia Long)
      for (let i = 0; i < 4; i++) s += P(`M-16 ${104 + i * 34}h32`, 'none', '#8a5a1e', 7) + E(0, 104 + i * 34, 6, 6, '#e6b15b', INK, 2);
      s += P('M-45 69Q0 92 45 69', 'none', '#8a5a1e', 6) + P('M50 130Q90 150 80 200', 'none', '#b8893a', 3, 'opacity="0.7"');
    } else if (kieu === 'ao_dai_viet') { // áo dài nam, khuy chéo bên vai
      s += P('M-12 72Q40 90 60 130', 'none', INK, 3) + E(56, 126, 5, 5, '#c9a24a', INK, 2) + P('M0 72V253', 'none', '#00000022', 6);
      s += P('M-30 72Q0 60 30 72Q0 86-30 72Z', IVORY, INK, 3);
    } else if (kieu === 'ao_linh') { // áo lính, đai vàng
      s += P('M-45 69L0 112L45 69', '#2a1e22', INK, 4) + P('M-128 196Q0 214 128 196L130 216Q0 234-130 216Z', '#c9a24a', INK, 4);
    } else if (kieu === 'kaki') {
      const ln = o.mauVien || '#6f6040', hi = o.mauSang || '#e0d2a4';
      s += P('M-50 62L50 62L54 92Q0 100-54 92Z', mau, INK, 5) + P('M0 92V253', 'none', ln, 3);
      for (let i = 0; i < 5; i++) s += E(6, 108 + i * 30, 5, 5, hi, INK, 2);
      for (const [x, y, w, h] of [[-62, 112, 46, 36], [62, 112, 46, 36], [-64, 182, 52, 50], [64, 182, 52, 50]]) s += P(`M${x - w / 2} ${y}h${w}v${h}h${-w}Z`, 'none', ln, 2.5) + P(`M${x - w / 2 - 2} ${y - 2}h${w + 4}l-3 14q-${w / 2} 8-${w - 2} 0Z`, mau, ln, 2.5) + E(x, y + 9, 3, 3, hi, ln, 1.5);
    } else if (kieu === 'ao_le') { // áo lễ giám mục
      s += P('M-30 69L-30 253M30 69L30 253', 'none', GOLD, 10) + P('M-12 120H12M0 108V140', 'none', GOLD, 6);
    }
    if (o.kepChoang) s += jewel(0, 84, 13, o.ngoc || '#2a7589');
    return s;
  }

  // Tay chỉ (glove() của style gốc): ống tay từ vai (ax, ay) tới cổ tay (x, y), xoay r (độ)
  function tay(x, y, rDeg, s, cloth, ax, ay) {
    const r = rDeg / RAD, bx = x - 70 * s * Math.cos(r), by = y - 70 * s * Math.sin(r), d = `M${f1(ax)},${f1(ay)} Q${f1(ax)},${f1(by - 30)} ${f1(bx)},${f1(by)}`;
    return P(d, 'none', INK, 69 * s) + P(d, 'none', cloth, 60 * s) + P(d, 'none', '#10082238', 15 * s) +
      at(x, y, s, P('M-83-30L-30-31L-21 27L-83 27Q-111-2-83-30Z', cloth, INK, 5) + P('M-56-35L-46 22', 'none', GOLD, 7) + P('M-36-38L-15-33L-9 32L-31 29Z', IVORY, INK, 4) +
        P('M-16-21Q14-45 36-24L76 10Q79 21 64 22L28 6Q32 37-10 21Z', '#ffefe3', INK, 5) + P('M-12 8Q13 23 27 6L70 20L64 22L28 6Q32 37-10 21Z', '#bc8978', null), rDeg);
  }

  // Chân ngắn + ủng (cho cảnh đứng toàn thân)
  const chan = o => [-50, 50].map(x => P(`M${x - 26} 250L${x - 22} 318L${x + 22} 318L${x + 26} 250Z`, o.mauQuan || '#3a2e28', INK, 5) +
    P(`M${x - 30} 312Q${x - 32} 346 ${x - 10} 346L${x + 40} 346Q${x + 44} 326 ${x + 26} 312Z`, o.mauUng || '#2a1c14', INK, 5)).join('');

  // Mặt nạ bạc (Baldwin IV): chừa hai lỗ mắt trùng mắt
  const matNa = () => { const [d, g] = lg(-90, -60, 90, 80, '#f4f7fa', '#c9d1d9', '#8e98a4'); return `<defs>${d}</defs>` +
    P('M-92 -18Q-96 60-40 84Q20 100 70 78Q100 50 94 -20Q0 -44 -92 -18Z M-6 6Q8-10 22 6Q8 22-6 6Z M46 6Q60-10 74 6Q60 22 46 6Z', g, INK, 5, 'fill-rule="evenodd"') +
    P('M34 -4L34 58M24 58Q34 64 44 58', 'none', '#7e8894', 3) + P('M14 74Q34 80 54 74', 'none', '#5a6470', 4); };

  // ---------------------------------------------------------------------------
  // Nhân vật (puppet() của style gốc). o:
  //   da, toc, mauToc, mu, mauMu, rau, ao, mauAo, mauVe, choang, kepChoang, thapTu, tt (tâm trạng),
  //   nhin (-1..1 liếc), nghieng (độ), chop (bool: đang chớp), chi: {x,y,r} tay chỉ, chan (bool), matNa
  // ---------------------------------------------------------------------------
  function nguoi(o = {}, t = 0) {
    const da = DA[o.da || 'sang'], tt = TT[o.tt || 'binh'], ph = t * 2.7 + (o.pha || 0);
    let s = '';
    if (o.chan) s += chan(o);
    s += ao(o);
    if (o.tayXuoi) for (const sd of [-1, 1]) { const c = sd < 0 ? '#29142640' : '#ffffff18';
      s += G(P('M112 96Q140 120 142 214L110 220Q108 150 96 104Z', o.mauAo || (o.ao === 'kaki' ? '#bfae7e' : '#27395b'), INK, 5) + P('M112 96Q140 120 142 214L126 216Q122 150 104 102Z', c, null) + E(126, 232, 20, 18, o.mauTay || '#fff0e4', INK, 4), `scale(${sd} 1)`); }
    if (o.chi) s += tay(o.chi.x, o.chi.y, o.chi.r || 0, o.chi.s || 0.8, o.mauAo || '#27395b', 70, 110);
    // đầu
    let h = '';
    if (o.toc === 'xoan' || o.toc === 'dai') h += TOC[o.toc](o);
    const face = uid('face'), [fd, fg] = lg(-60, 54, 71, -38, ...da.g);
    h += `<defs>${fd}<clipPath id="${face}"><ellipse cx="0" cy="0" rx="94" ry="88"/></clipPath></defs>`;
    h += E(0, 0, 94, 88, fg, INK, 6);
    h += `<g clip-path="url(#${face})">` + P('M-99-90H-19Q-61 50 63 63L17 99H-103Z', da.bong, null) +
      (o.mu && o.mu !== 'mu_giam_muc' ? P('M-100-93H103V-46L30-40L-95 -8Z', da.bongMu, null) : '') +
      P('M-95-22Q-96 47-34 81', 'none', da.sangVen, 10) + `</g>`;
    if (o.gia) h += P('M-20 -46Q20 -54 70 -44M-10 -32Q24 -38 64 -30', 'none', '#c9a08a', 3) + P('M78 0L90 -6M78 10L90 12M-6 2L-16 -4', 'none', '#c9a08a', 2.5) + P('M12 26Q8 40 20 50', 'none', '#d3a894', 3);
    if (o.toc === 'ngan' || o.toc === 'hoi' || o.toc === 'bac') h += TOC[o.toc](o);
    if (o.matNa) h += matNa();
    // mắt + mày
    const blink = o.chop ? 0.08 : 1, glance = 3 + 8 * (o.nhin || 0) + 2 * Math.sin(t * 1.7);
    for (const [i, ex] of [8, 60].entries()) {
      const ey = 4 + (i ? 1 : 0);
      if (tt.matCung) h += P(`M${ex - 11},${ey + 3} Q${ex},${ey - 10} ${ex + 11},${ey + 3}`, 'none', '#120e17', 5);
      else { const ly = tt.nhinLen ? -5 : 0; h += E(ex + glance, ey + ly, 10.5, 16 * tt.mo * blink, '#120e17');
      if (blink > 0.6) h += E(ex + glance + 3.5, ey - 7 + ly, 3.2, 3.6, '#fff'); }
      h += at(ex, ey - 22 + tt.mayY + Math.sin(ph) * 1.2, 1.3, P('M-23-3L22-1L23 5L-14 2Z', '#170f18', INK, 2), (i ? -1 : 1) * tt.may * RAD);
    }
    if (o.tt === 'ngac') h += E(44, 44, 9, 12, '#3a1a20', INK, 3);
    else if (o.rau !== 'ria' && o.rau !== 'ria_de' && o.rau !== 'bac' && !o.matNa) h += G(P(tt.mieng, 'none', INK, 5.5), 'translate(45 40) scale(1.35) translate(-45 -40)');
    if (o.rau) h += RAU[o.rau](o);
    if (o.mu && o.tocBen !== false && !['mu_giam_muc'].includes(o.mu)) h += [-1, 1].map(sd => G(P('M70 -64Q100 -40 98 6Q96 30 86 40Q82 10 74 -10Q66 -36 52 -50Z', o.mauToc || (o.toc === 'bac' ? '#e4e2dc' : '#1e1612'), INK, 4), `scale(${sd} 1)`)).join('');
    // 4. mũ nâng lên đỉnh đầu, nghiêng nhẹ như bản gốc (vành cách mắt xa)
    const DY = { mu_tru: -30, o_sa: -16, mu_vua: -24, mu_linh: -32, khan_dong: -30, non_la: -36, mu_cat: -28, mu_vai: -32, khan: -14, mu_sat: -30, mu_giam_muc: -10 };
    if (o.mu) h += G(MU[o.mu](o, t), `translate(${DY[o.mu] ? -4 : 0} ${DY[o.mu] || 0}) rotate(${DY[o.mu] ? (o.nghiengMu ?? -6) : 0}) scale(${DY[o.mu] ? 1.06 : 1})`);
    if (o.matNa && o.mu) {} // vương miện đè lên mặt nạ là đúng thứ tự
    // đầu lắc nhẹ + nghiêng
    s += G(h, `translate(0 ${f1(2 * Math.sin(ph) - 8)}) rotate(${f3((o.nghieng || 0) + 1.5 * Math.sin(ph))}) scale(1.14)`);
    return s;
  }

  const dat = (svg, { x = 0, y = 0, s = 1, flip = false } = {}) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f3(flip ? -s : s)} ${f3(s)})">${svg}</g>`;

  // Rèm nhung (drape() của style gốc) và ánh sáng cửa sổ: dựng phông cung đình nhanh
  function rem(x, side, W, H, t, mau = ['#0b1f39', '#1d3f73', '#3d6aa8', '#16335e', '#2f5a96', '#0a1c36']) {
    const sh = 8 * Math.sin(t * 1.6), [d, g] = lg(0, 0, 330, 0, ...mau);
    let s = `<defs>${d}</defs>` + P('M-40-70H360Q350 297 110 572Q222 789 277 1120H-40Z', g, '#0e1a2e', 6);
    for (let i = 0; i < 5; i++) { const a = 62 * i + 21; s += P(`M${f1(a + sh)} -25Q${a + 58} 287 ${52 + i * 12} 562Q${f1(a * 0.62)} 797 ${f1(a * 0.8)} 1100`, 'none', '#06122299', 12) + P(`M${f1(a + 13 + sh)} -25Q${a + 72} 287 ${62 + i * 12} 556`, 'none', '#9fc0f070', 6); }
    s += P('M352-20Q350 302 98 565Q205 771 266 1100', 'none', GOLD, 8) + P('M0 620Q123 631 145 538Q181 572 164 684', 'none', '#643023', 18) + P('M0 620Q123 631 145 538Q181 572 164 684', 'none', GOLD, 11);
    return `<g transform="translate(${f1(x)} 0) scale(${side * W / 350} ${H / 1080})">${s}</g>`;
  }

  root.NV = { nguoi, dat, tay, rem, jewel, DA, TT, MU, TOC, RAU };
})(typeof window !== 'undefined' ? window : globalThis);
