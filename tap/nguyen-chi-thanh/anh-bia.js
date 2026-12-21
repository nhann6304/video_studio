/*
 * Ảnh bìa (thumbnail dọc 1080×1920) cho Short "Cánh chim bằng cõng lính qua suối" (Đại tướng Nguyễn Chí Thanh).
 * Tệp này KHÔNG tự chạy: chup_anh_bia.py mở video.html rồi nạp tệp này vào trang,
 * nên dùng lại được các cảnh có sẵn (con suối, cõng người nhìn nghiêng, hội trường phong Đại tướng, đại bàng trên núi).
 * Ba phương án, mỗi phương án một kiểu móc tò mò:
 *   1  cõng qua suối : "BIẾT AI CÕNG MÌNH" + "ANH TA TÁI MẶT!"            + ông cõng người cán bộ giữa suối, người trên lưng tái mặt
 *   2  tướng 4 sao   : chip "ĐÀI BBC (ANH) ĐƯA TIN" + "TƯỚNG 4 SAO RA TRẬN" + "LÀ AI?"  + cầu vai 4 sao, ông mặc quân phục Đại tướng
 *   3  đại bàng      : "“MẤT MỘT CON" + "ĐẠI BÀNG”" + "THỦ TƯỚNG PHẠM VĂN ĐỒNG"  + đại bàng sải cánh trên núi, ông ngước nhìn
 * Không tông đỏ, không chữ bạo lực. Ông chưa là Đại tướng lúc cõng người (1951) nên PA1 không ghi "đại tướng".
 * drawCover(v, safe) vẽ vào #stage; checkSafe() soát chữ quan trọng (class "imp") trong vùng giao diện TikTok/YouTube.
 */
(() => {
  const CX = 470;
  const SAFE = { l: 30, r: 940, t: 160, b: 1540 };
  const GOLD2 = '#F2C84B', GOLDL = '#C9A45C', DARK = '#1B0F0B', CREAM2 = '#FFF4DC';
  const SANS = F_SANS, SERIF = F_SERIF;
  const extraDefs = `<defs>
    <linearGradient id="cbGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A0"/><stop offset="0.55" stop-color="#F2C84B"/><stop offset="1" stop-color="#D99A2B"/></linearGradient>
    <linearGradient id="cbTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120A06" stop-opacity="0.95"/><stop offset="0.75" stop-color="#120A06" stop-opacity="0.7"/><stop offset="1" stop-color="#120A06" stop-opacity="0"/></linearGradient>
    <radialGradient id="cbSpot"><stop offset="0" stop-color="#FFE6A8" stop-opacity="0.55"/><stop offset="1" stop-color="#FFE6A8" stop-opacity="0"/></radialGradient>
  </defs>`;
  const cvs2 = document.createElement('canvas').getContext('2d');
  const mw2 = (s, size, font = SANS, italic = false, weight = 800) => { cvs2.font = `${italic ? 'italic ' : ''}${weight} ${size}px ${font}`; return cvs2.measureText(s).width; };
  const fit = (s, size, maxW, font = SANS, weight = 800) => { const w = mw2(s, size, font, false, weight); return w > maxW ? Math.floor(size * maxW / w) : size; };
  const bigT = (x, y, s, size, fill, o = {}) => {
    const font = o.font || SANS, w = o.w || 800, sw = o.sw ?? Math.round(size * 0.13), st = o.stroke || '#120B08';
    const base = `x="${x}" y="${y}" font-family="${font}" font-weight="${w}" font-size="${size}" text-anchor="middle"`;
    let r = '';
    if (o.shadow !== false) r += `<text ${base} fill="#000" stroke="#000" stroke-width="${sw}" stroke-linejoin="round" opacity="${o.shOp || 0.4}" transform="translate(${(size * 0.025).toFixed(1)} ${(size * 0.05).toFixed(1)})">${s}</text>`;
    if (sw) r += `<text ${base} fill="${st}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round">${s}</text>`;
    return r + `<text ${base} fill="${fill}" class="imp">${s}</text>`;
  };
  const brand = (x, y, size = 32, op = 0.92) => {
    const w1 = mw2('BÀN LỊCH SỬ', size, SERIF, false, 700), w2 = mw2('@banlichsu', size * 0.72, SANS, false, 600) + size * 0.7;
    const w = w1 + w2 + size * 1.3, h = size * 1.75;
    return R(x - w / 2, y - h / 2, w, h, h / 2, DARK, 4, GOLDL, `opacity="${op}"`) +
      `<text x="${x - w / 2 + size * 0.65}" y="${y + size * 0.35}" class="imp"><tspan font-family="${SERIF}" font-weight="700" font-size="${size}" fill="${GOLD2}">BÀN LỊCH SỬ</tspan>` +
      `<tspan font-family="${SANS}" font-weight="600" font-size="${size * 0.72}" fill="#E9D9B5" dx="${size * 0.7}">@banlichsu</tspan></text>`;
  };
  // nhãn nhỏ (chữ quan trọng, có class imp để soát vùng an toàn)
  const label = (x, y, text, size, bg, fg, bd, rot = 0) => {
    const w = mw2(text, size) + size * 1.6, h = size * 2;
    return G(R(-w / 2, -h / 2, w, h, h / 2, bg, 5, bd) + `<text x="0" y="${(size * 0.36).toFixed(1)}" font-family="${SANS}" font-weight="800" font-size="${size}" fill="${fg}" text-anchor="middle" class="imp">${text}</text>`,
      `translate(${x} ${y}) rotate(${rot})`);
  };
  // dấu hỏi / chấm than to, nền tròn vàng
  const cmark = (x, y, ch, size = 120, rot = 8) => G(C(0, 0, size * 0.62, GOLD2, 8, DARK) +
    `<text x="0" y="${(size * 0.36).toFixed(0)}" font-family="${SANS}" font-weight="800" font-size="${size}" fill="${DARK}" text-anchor="middle">${ch}</text>`, `translate(${x} ${y}) rotate(${rot})`);
  const drop = (x, y, k = 1) => G(P('M0,-22 Q14,0 0,12 Q-14,0 0,-22 Z', '#BFE0F2', 4, INK), `translate(${f1(x)} ${f1(y)}) scale(${f3(k)})`);
  const top = (h = 700) => `<rect width="${W}" height="${H}" fill="url(#vign)"/><rect width="${W}" height="${h}" fill="url(#cbTop)"/>`;

  // ===================== PA1 · cõng qua suối =====================
  const v1 = () => {
    const t = 80.3; NOW = t;
    const cx = 500, cy = 1700, h = 1040, u = h / 5.2, wl = cy - 0.9 * u;
    let s = streamBg(t) + rock(930, 1230, 200, 70) + rock(90, 1250, 180, 60);
    s += `<ellipse cx="${cx}" cy="${f1(cy - 3.6 * u)}" rx="520" ry="460" fill="url(#cbSpot)"/>`;
    s += carryGroup(t, cx, cy, h, { pale: true, rexpr: 'lo', expr: 'cuoi' });
    s += drop(cx - 0.55 * u, cy - 5.05 * u, 1.5) + drop(cx - 0.95 * u, cy - 4.6 * u, 1.2);
    s += R(0, wl, W, 2000, 0, '#4E7684', 0, '', 'opacity="0.62"') + P(`M-20,${f1(wl)} Q540,${f1(wl - 14)} 1100,${f1(wl)}`, 'none', 5, '#EAF2F2', 'opacity="0.7"');
    s += ripples(cx, wl + 4, 260, t) + ripples(cx, wl + 4, 180, t + 0.5);
    s += cmark(820, 860, '!', 130, 10);
    s += top(700);
    s += brand(CX, 200);
    s += bigT(CX, 400, 'BIẾT AI CÕNG MÌNH', fit('BIẾT AI CÕNG MÌNH', 140, 880), CREAM2);
    s += bigT(CX, 560, 'ANH TA TÁI MẶT!', fit('ANH TA TÁI MẶT!', 140, 880), 'url(#cbGold)');
    return s;
  };

  // ===================== PA2 · tướng 4 sao =====================
  const v2 = () => {
    const t = 95; NOW = t;
    let s = R(0, 0, W, H, 0, 'url(#hall)', 0) + C(470, 1100, 760, 'url(#warmGlow)', 0) + dust(t, 30, 5);
    s += nv('nct', 470, 2060, 1260, { ao: 'dai_tuong', expr: 'mim', look: [0, -0.1] }, 4);
    s += boardStars(470, 800, 0.82, 0, 99);
    s += top(760);
    s += brand(CX, 200);
    s += label(CX, 300, 'ĐÀI BBC (ANH) ĐƯA TIN', 34, '#2F6FE0', '#FFFFFF', '#FFFFFF');
    s += bigT(CX, 450, 'TƯỚNG 4 SAO RA TRẬN', fit('TƯỚNG 4 SAO RA TRẬN', 130, 880), CREAM2);
    s += bigT(CX, 640, 'LÀ AI?', 180, 'url(#cbGold)');
    return s;
  };

  // ===================== PA3 · đại bàng =====================
  const v3 = () => {
    const t = 150; NOW = t;
    let s = R(0, 0, W, H, 0, 'url(#skyHigh)', 0) + C(760, 760, 420, 'url(#sunGlow)', 0);
    s += cloud(170, 1080, 1.5) + peaks(1450, '#9AAAB8', 1, 520) + cloud(900, 1240, 1.3) + peaks(1650, '#7E9488', 3, 460) + peaks(1860, '#5E7A6A', 5, 380);
    s += eagle(640, 900, 1.05, 0.15, 6);
    s += nv('nct', 250, 2140, 1120, { ao: 'dai_tuong', expr: 'mim', look: [0.6, -0.6] }, 4);
    s += top(720);
    s += brand(CX, 200);
    s += bigT(CX, 400, '“MẤT MỘT CON', fit('“MẤT MỘT CON', 150, 880), CREAM2);
    s += bigT(CX, 570, 'ĐẠI BÀNG”', fit('ĐẠI BÀNG”', 170, 870), 'url(#cbGold)');
    s += label(CX, 690, 'THỦ TƯỚNG PHẠM VĂN ĐỒNG', 30, DARK, '#F2E3BF', GOLDL);
    return s;
  };

  const safeOverlay = () => R(0, 0, W, SAFE.t, 0, '#FF0000', 0, '', 'opacity="0.25"') + R(0, SAFE.b, W, H - SAFE.b, 0, '#FF0000', 0, '', 'opacity="0.25"') + R(SAFE.r, 0, W - SAFE.r, H, 0, '#0060FF', 0, '', 'opacity="0.2"');
  window.drawCover = (v, safe = false) => {
    NV.reset();
    const body = v === 2 ? v2() : v === 3 ? v3() : v1();
    document.getElementById('stage').innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${extraDefs}${body}${safe ? safeOverlay() : ''}</svg>`;
    return true;
  };
  window.checkSafe = () => [...document.querySelectorAll('#stage .imp')].map(e => {
    const r = e.getBoundingClientRect();
    return { text: e.textContent.trim(), l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom),
      ok: r.left >= SAFE.l && r.right <= SAFE.r && r.top >= SAFE.t && r.bottom <= SAFE.b };
  });
})();
true;
