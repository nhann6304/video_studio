/*
 * Ảnh bìa (thumbnail dọc 1080×1920) cho Short "Bao Công: phim và sử" (Bao Chửng, MC Hoàng).
 * Tệp này KHÔNG tự chạy: chup_anh_bia.py mở video.html rồi nạp tệp này vào trang,
 * nên dùng lại được các cảnh có sẵn (công đường, ba lưỡi đao, Bao Công mặt đen, chánh điện, vua Tống, Hoàng).
 * Ba phương án, mỗi phương án một kiểu móc tò mò:
 *   1  ba lưỡi đao     : "BA LƯỠI ĐAO" + "CÓ THẬT KHÔNG?"          + Bao Công mặt đen cận mặt, ba lưỡi đao đầu thú phía trước
 *   2  phim và sử      : "BAO CÔNG THẬT" + "KHÁC PHIM RA SAO?"     + chia đôi: sân khấu (mặt đen) | sử sách (mặt thường, dấu hỏi)
 *   3  can vua         : "DÁM CAN VUA" + "ĐẾN BẮN NƯỚC BỌT?"       + Bao Chửng chỉ tay, vua Tống giật mình, Hoàng sốc ở góc
 * Không ghi số ngày (Ngày 7 còn trùng với tập Mẹ Mẫn, chưa chốt). Không dùng chữ bạo lực, không tông đỏ.
 * drawCover(v, safe) vẽ vào #stage; checkSafe() soát chữ quan trọng (class "imp") trong vùng giao diện TikTok/YouTube.
 */
(() => {
  const CX = 470;
  const SAFE = { l: 30, r: 940, t: 160, b: 1540 };
  const GOLD2 = '#F2C84B', GOLDL = '#C9A45C', DARK = '#1B0F0B', CREAM = '#FFF4DC';
  const SANS = F_SANS, SERIF = F_SERIF;
  const extraDefs = `<defs>
    <linearGradient id="cbGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A0"/><stop offset="0.55" stop-color="#F2C84B"/><stop offset="1" stop-color="#D99A2B"/></linearGradient>
    <linearGradient id="cbTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120A06" stop-opacity="0.95"/><stop offset="0.75" stop-color="#120A06" stop-opacity="0.7"/><stop offset="1" stop-color="#120A06" stop-opacity="0"/></linearGradient>
    <radialGradient id="cbSpot"><stop offset="0" stop-color="#FFE6A8" stop-opacity="0.55"/><stop offset="1" stop-color="#FFE6A8" stop-opacity="0"/></radialGradient>
    <radialGradient id="cbStage" cx="0.5" cy="0.45" r="0.7"><stop offset="0" stop-color="#4A3460"/><stop offset="1" stop-color="#140D1C"/></radialGradient>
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
  const mark = (x, y, ch, size = 120, rot = 8) => G(C(0, 0, size * 0.62, GOLD2, 8, DARK) +
    `<text x="0" y="${(size * 0.36).toFixed(0)}" font-family="${SANS}" font-weight="800" font-size="${size}" fill="${DARK}" text-anchor="middle">${ch}</text>`, `translate(${x} ${y}) rotate(${rot})`);
  // giọt nước bọt bay từ (x0,y0) tới (x1,y1)
  const spit = (x0, y0, x1, y1, n = 9) => { let s = ''; for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, x = lerp(x0, x1, k), y = lerp(y0, y1, k) - Math.sin(k * Math.PI) * 70 + (i % 3 - 1) * 14, r = 9 + (i % 3) * 3;
    s += C(f1(x), f1(y), r, '#CFEFFF', 3, '#4E86B0', `opacity="${f3(1 - k * 0.35)}"`); } return s; };

  // ===================== PA1 · ba lưỡi đao =====================
  const v1 = () => {
    // biển công đường để trống: chữ biển nằm sau tiêu đề, lộ ra thành chữ ma
    let sc = BLS.canh.congDuong(0, { gnd: GND, bien: ' ' }) + R(0, 0, W, H, 0, '#0A0C18', 0, '', 'opacity="0.35"');
    sc += `<ellipse cx="540" cy="820" rx="520" ry="460" fill="url(#cbSpot)"/>`;
    sc += tg(BAO_DEN({ expr: 'stern' }), 540, 1480, 1040) + desk(540, 1400, 820) + candle(200, 1270, 1.2, 1) + candle(880, 1270, 2.1, 2);
    // hổ đầu bên trái, cẩu đầu bên phải (lật gương cho cân), long đầu to ở giữa
    sc += guillotine(250, 1640, 1.0, 'ho', 0.55, 0.12) + G(guillotine(250, 1640, 1.0, 'cau', 0.55, 0.12), 'translate(1080 0) scale(-1 1)') + guillotine(560, 1560, 1.3, 'long', 1, 0.3);
    let s = sc + embers(1.7, 14, 3);
    s += `<rect width="${W}" height="${H}" fill="url(#vign)"/>`;
    s += `<rect width="${W}" height="640" fill="url(#cbTop)"/>`;
    s += brand(CX, 200);
    s += bigT(CX, 400, 'BA LƯỠI ĐAO', fit('BA LƯỠI ĐAO', 160, 880), 'url(#cbGold)');
    s += bigT(CX, 560, 'CÓ THẬT KHÔNG?', fit('CÓ THẬT KHÔNG?', 130, 880), CREAM);
    return s;
  };

  // ===================== PA2 · phim và sử =====================
  const v2 = () => {
    // trái: sân khấu, Bao Công mặt đen dưới đèn rọi
    let L = R(0, 0, W, H, 0, 'url(#cbStage)', 0) + C(290, 1050, 520, 'url(#spot)', 0, '', 'opacity="0.9"');
    L += stageCurtain(0.62, 0.5) + R(0, 1560, W, 360, 0, '#1A1222', 0);
    L += tg(BAO_DEN({ expr: 'stern' }), 290, 1620, 900);
    // phải: sử sách, Bao Chửng mặt thường
    let Rt = R(0, 0, W, H, 0, 'url(#paper)', 0) + dustIn(0.5, 26, 540, 1080, 600, 1500, 4, '#FFF6D8');
    for (let i = 0; i < 9; i++) Rt += P(`M${600 + i * 52},640 L${600 + i * 52},1180`, 'none', 5, '#B9A27A', 'opacity="0.35"');
    Rt += tg(BAO({ expr: 'serious' }), 800, 1620, 900, true);
    let s = `<clipPath id="cbL"><polygon points="0,0 600,0 480,1920 0,1920"/></clipPath><clipPath id="cbR"><polygon points="600,0 1080,0 1080,1920 480,1920"/></clipPath>`;
    s += `<g clip-path="url(#cbL)">${L}</g><g clip-path="url(#cbR)">${Rt}</g>`;
    s += P('M600,0 L480,1920', 'none', 18, DARK) + P('M600,0 L480,1920', 'none', 8, GOLD2);
    s += `<rect width="${W}" height="${H}" fill="url(#vign)" opacity="0.7"/>`;
    s += mark(905, 830, '?', 130, 10);
    s += G(C(0, 0, 74, DARK, 8, GOLD2) + T(0, 26, 'VS', 70, GOLD2), 'translate(540 1060)');
    s += label(270, 1420, 'TRÊN PHIM', 46, DARK, GOLD2, GOLDL, -4) + label(760, 1420, 'NGOÀI ĐỜI', 46, '#FBF3E0', INK, '#8A6A3C', 4);
    s += `<rect width="${W}" height="640" fill="url(#cbTop)"/>`;
    s += brand(CX, 200);
    s += bigT(CX, 400, 'BAO CÔNG THẬT', fit('BAO CÔNG THẬT', 150, 880), CREAM);
    s += bigT(CX, 560, 'KHÁC PHIM RA SAO?', fit('KHÁC PHIM RA SAO?', 130, 880), 'url(#cbGold)');
    return s;
  };

  // ===================== PA3 · can vua =====================
  const v3 = () => {
    let g = palace(0, 0.6) + throne(540, GND - 300);
    g += tg({ kind: 'vua', pose: 'surprised', expr: 'shocked', sit: true }, 600, GND - 400, 460, true);
    g += bao(300, GND, 640, { pose: 'command', expr: 'furious' });
    g += spit(425, 860, 585, 600, 11);
    let s = zoomAt(g, 470, 860, 1.42, 540, 1300);
    s += BLS.place(BLS.hoang({ pose: 'surprised', expr: 'shocked' }), { x: 850, y: 2080, h: 800, flip: true });
    s += mark(650, 1450, '!', 100, -8);
    s += `<rect width="${W}" height="${H}" fill="url(#vign)"/>`;
    s += `<rect width="${W}" height="640" fill="url(#cbTop)"/>`;
    s += brand(CX, 200);
    s += bigT(CX, 400, 'DÁM CAN VUA', fit('DÁM CAN VUA', 150, 880), CREAM);
    s += bigT(CX, 560, 'ĐẾN BẮN NƯỚC BỌT?', fit('ĐẾN BẮN NƯỚC BỌT?', 130, 880), 'url(#cbGold)');
    return s;
  };

  const safeOverlay = () => R(0, 0, W, SAFE.t, 0, '#FF0000', 0, '', 'opacity="0.25"') + R(0, SAFE.b, W, H - SAFE.b, 0, '#FF0000', 0, '', 'opacity="0.25"') + R(SAFE.r, 0, W - SAFE.r, H, 0, '#0060FF', 0, '', 'opacity="0.2"');
  window.drawCover = (v, safe = false) => {
    const body = v === 2 ? v2() : v === 3 ? v3() : v1();
    document.getElementById('stage').innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${CANH_DEFS}${extraDefs}${body}${safe ? safeOverlay() : ''}</svg>`;
    return true;
  };
  window.checkSafe = () => [...document.querySelectorAll('#stage .imp')].map(e => {
    const r = e.getBoundingClientRect();
    return { text: e.textContent.trim(), l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom),
      ok: r.left >= SAFE.l && r.right <= SAFE.r && r.top >= SAFE.t && r.bottom <= SAFE.b };
  });
})();
true;
