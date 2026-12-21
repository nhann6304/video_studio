/*
 * Ảnh bìa (thumbnail dọc 1080×1920) cho Short "Ê-mi-li, con..." (Norman Morrison). Chép khung từ tập Nguyễn Chí Thanh.
 * Tệp này KHÔNG tự chạy: chup_anh_bia.py mở video.html rồi nạp tệp này vào trang,
 * nên dùng lại được các cảnh có sẵn (con suối, cõng người nhìn nghiêng, hội trường phong Đại tướng, đại bàng trên núi).
 * Ba phương án (chủ kênh dặn: có sách, ngọn lửa, người Việt và người Mỹ). Không ghi chữ "tự thiêu" trên bìa (luật TikTok).
 *   1  sách + lửa      : "BÀI THƠ LỚP 5" + "LÀ CHUYỆN CÓ THẬT!"
 *   2  Mỹ / Việt Nam   : "NGƯỜI MỸ NÀY" + "HY SINH VÌ VIỆT NAM"
 *   3  ảnh thật        : "“Ê-MI-LI, CON...”" + "AI CŨNG THUỘC" + nhãn "NHƯNG ÍT AI BIẾT CHUYỆN THẬT"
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


  // ===================== PA1 · sách lớp 5 + ngọn lửa + người Mỹ, người Việt =====================
  const v1 = () => {
    const t = 3; NOW = t;
    let s = deskBg(t, 1.2);
    s += `<ellipse cx="${CX}" cy="1150" rx="560" ry="520" fill="url(#cbSpot)"/>`;
    s += G(bookOpen(0, 0, 0.92, 1, 0, 1), `translate(${CX} 1320)`);
    s += cotLua(CX, 1200, 430, 1.3);
    s += nvBe(170, 1880, 760, { expr: 'nghiem', look: [0.6, -0.4], be: { expr: 'ngo', look: [0.5, -0.5] } }, 2);
    s += ngo(NONG('nu', 'sang', 1), 800, 1880, 640, { expr: 'smile', look: [-0.6, -0.4], flip: true }, 31);
    s += top(720);
    s += brand(CX, 200);
    s += bigT(CX, 400, 'BÀI THƠ LỚP 5', fit('BÀI THƠ LỚP 5', 150, 880), CREAM2);
    s += bigT(CX, 570, 'LÀ CHUYỆN CÓ THẬT!', fit('LÀ CHUYỆN CÓ THẬT!', 130, 880), 'url(#cbGold)');
    return s;
  };

  // ===================== PA2 · nửa nước Mỹ, nửa Việt Nam, ngọn lửa ở giữa =====================
  const v2 = () => {
    const t = 5; NOW = t;
    let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + C(CX, 900, 460, 'url(#sunGlow)', 0, '', 'opacity="0.7"');
    s += `<clipPath id="cbL"><path d="M0,0 L560,0 L380,1920 L0,1920 Z"/></clipPath><clipPath id="cbR"><path d="M560,0 L1080,0 L1080,1920 L380,1920 Z"/></clipPath>`;
    s += G(facade(1260, 1) + lawn(1260), '', 'clip-path="url(#cbL)"');
    s += G(hills(1000, '#6E7A62', 50, 3) + bamboo(760, 1080, 260, '#3E5A34', 0.7) + hut(960, 1090, 0.45) + R(0, 1090, W, 900, 0, 'url(#paddy)', 0), '', 'clip-path="url(#cbR)"');
    s += P('M560,0 L380,1920', 'none', 8, '#F2E3BF', 'opacity="0.7"');
    s += cotLua(470, 1330, 520, 2.1);
    s += nvBe(200, 1900, 820, { expr: 'nghiem', look: [0.5, -0.2], be: { expr: 'ngo', look: [0.4, -0.4] } }, 2);
    s += ngo(NONG('nu', 'sang', 1), 740, 1880, 600, { expr: 'smile', look: [-0.5, -0.3], flip: true }, 33) + ngo(NONG('nam', 'ngam', 2), 930, 1900, 640, { expr: 'neutral', look: [-0.5, -0.3], flip: true }, 34);
    s += label(200, 1160, 'NƯỚC MỸ', 30, DARK, '#F2E3BF', GOLDL) + label(800, 1160, 'VIỆT NAM', 30, DARK, '#F2E3BF', GOLDL);
    s += top(720);
    s += brand(CX, 200);
    s += bigT(CX, 400, 'NGƯỜI MỸ NÀY', fit('NGƯỜI MỸ NÀY', 150, 880), CREAM2);
    s += bigT(CX, 570, 'HY SINH VÌ VIỆT NAM', fit('HY SINH VÌ VIỆT NAM', 120, 880), 'url(#cbGold)');
    return s;
  };

  // ===================== PA3 · ảnh thật của ông bên trang sách =====================
  const v3 = () => {
    const t = 4; NOW = t;
    let s = deskBg(t, 1.2);
    s += G(bookOpen(0, 0, 0.86, 1, 0.5, 1), `translate(${CX + 60} 1430) rotate(-4)`);
    s += cotLua(CX + 60, 1300, 300, 0.7);
    s += G(R(-210, -260, 420, 520, 10, '#E9DFC4', 8, '#4E3A2E') + R(-185, -235, 370, 470, 3, '#2A2420', 0) +
      `<image href="tai-nguyen/anh-that/norman-morrison-1965.jpg" x="-185" y="-235" width="370" height="470" preserveAspectRatio="xMidYMid slice"/>` + R(-185, -235, 370, 470, 0, '#7A5A30', 0, '', 'opacity="0.18"'),
      `translate(260 1000) rotate(-6)`);
    s += top(760);
    s += brand(CX, 200);
    s += bigT(CX, 390, '“Ê-MI-LI, CON...”', fit('“Ê-MI-LI, CON...”', 140, 880), CREAM2, { font: SERIF, w: 700 });
    s += bigT(CX, 550, 'AI CŨNG THUỘC', fit('AI CŨNG THUỘC', 130, 880), 'url(#cbGold)');
    s += label(CX, 670, 'NHƯNG ÍT AI BIẾT CHUYỆN THẬT', 30, '#2F6FE0', '#FFFFFF', '#FFFFFF');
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
