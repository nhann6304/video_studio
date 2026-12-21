/*
 * Ảnh bìa (thumbnail dọc 1080×1920) cho Short "Trăng kia khuyết đó lại tròn" (Huỳnh Thúc Kháng).
 * Tệp này KHÔNG tự chạy: chup_anh_bia.py mở video.html rồi nạp tệp này vào trang,
 * nên dùng lại được các cảnh có sẵn (nhà sàn Việt Bắc, mâm cơm, Bác, bóng người nấp trên gác, Nhân).
 * Ba phương án, mỗi phương án một kiểu móc tò mò:
 *   1  xích ở Côn Đảo   : "BỊ XÍCH Ở CÔN ĐẢO" + "ÔNG VẪN LÀM THƠ?"  + cụ Huỳnh đeo gông, xích, trăng khuyết ngoài song sắt
 *   2  trăng khuyết      : "TRĂNG KHUYẾT" + "RỒI SẼ TRÒN?"           + trăng khuyết to qua song sắt, bóng cụ ngồi
 *   3  ảnh thật + Nhân   : "TỪ TÙ CÔN ĐẢO" + "ĐẾN THAY BÁC LO VIỆC NƯỚC" + thẻ ảnh thật, Nhân chỉ
 * drawCover(v, safe) vẽ vào #stage; checkSafe() soát chữ quan trọng (class "imp") trong vùng giao diện TikTok/YouTube.
 */
(() => {
  const CX = 470;
  const SAFE = { l: 30, r: 940, t: 160, b: 1540 };
  const GOLD2 = '#F2C84B', GOLDL = '#C9A45C', DARK = '#1B0F0B';
  const SANS = F_SANS, SERIF = F_SERIF;
  const extraDefs = `<defs>
    <linearGradient id="cbGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A0"/><stop offset="0.55" stop-color="#F2C84B"/><stop offset="1" stop-color="#D99A2B"/></linearGradient>
    <linearGradient id="cbTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120A06" stop-opacity="0.95"/><stop offset="0.75" stop-color="#120A06" stop-opacity="0.7"/><stop offset="1" stop-color="#120A06" stop-opacity="0"/></linearGradient>
    <radialGradient id="cbSpot"><stop offset="0" stop-color="#FFE6A8" stop-opacity="0.5"/><stop offset="1" stop-color="#FFE6A8" stop-opacity="0"/></radialGradient>
    <radialGradient id="cbPaper" cx="0.45" cy="0.62" r="0.8"><stop offset="0" stop-color="#FFF4D8"/><stop offset="0.6" stop-color="#EBD3A2"/><stop offset="1" stop-color="#B98A55"/></radialGradient>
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
  // bóng nói (nền kem, chữ đậm)
  const speech = (x, y, lines, size, tailX, tailY) => {
    const w = Math.max(...lines.map(l => mw2(l, size))) + size * 1.4, h = lines.length * size * 1.2 + size * 0.9;
    return G(P(`M${-w * 0.12},${h / 2 - 6} L${tailX},${tailY} L${w * 0.08},${h / 2 - 6} Z`, '#FBF6EA', 7) +
      R(-w / 2, -h / 2, w, h, 34, '#FBF6EA', 7) + P(`M${-w * 0.12 + 8},${h / 2 - 7} L${w * 0.08 - 8},${h / 2 - 7}`, 'none', 10, '#FBF6EA') +
      lines.map((l, i) => `<text x="0" y="${(-h / 2 + size * 0.45 + (i + 1) * size * 1.08).toFixed(0)}" font-family="${SANS}" font-weight="800" font-size="${size}" fill="${INK}" text-anchor="middle" class="imp">${l}</text>`).join(''),
      `translate(${x} ${y})`);
  };
  const tag6 = (y) => chip('NGÀY 6/100 · 100 NHÂN VẬT', 1, CX, y);

  // ===================== PA1 · xích ở Côn Đảo =====================
  const v1 = () => {
    let sc = cell(5, { f: 0.28 }) + nho('htk_1908', 560, 1500, 900, { gong: true, expr: 'calm' }) + chained(560, 1500, 900, 5);
    let s = G(sc, 'translate(0 330)');
    s += `<rect width="${W}" height="${H}" fill="url(#vign)"/>`;
    s += `<rect width="${W}" height="720" fill="url(#cbTop)"/>`;
    s += brand(CX, 200);
    s += bigT(CX, 390, 'BỊ XÍCH Ở CÔN ĐẢO', fit('BỊ XÍCH Ở CÔN ĐẢO', 130, 880), CREAM);
    s += bigT(CX, 560, 'ÔNG VẪN LÀM THƠ?', fit('ÔNG VẪN LÀM THƠ?', 150, 880), 'url(#cbGold)');
    return s;
  };

  // ===================== PA2 · trăng khuyết =====================
  const v2 = () => {
    let s = zoomAt(cell(5, { f: 0.18 }), 540, 430, 2.4, 540, 900);
    // vệt sáng trăng xiên qua song sắt rọi xuống cụ
    s += P('M560,560 L760,560 L560,1920 L60,1920 Z', '#FFF2C8', 0, '', 'opacity="0.10"') + P('M600,560 L700,560 L470,1920 L250,1920 Z', '#FFF2C8', 0, '', 'opacity="0.10"');
    s += `<ellipse cx="660" cy="650" rx="360" ry="300" fill="url(#cbSpot)" opacity="0.7"/>`;
    s += G(nho('htk_1908', 0, 0, 900, { gong: true, expr: 'calm' }), 'translate(330 1980)');
    s += `<ellipse cx="330" cy="1420" rx="300" ry="240" fill="url(#cbSpot)" opacity="0.35"/>`;
    // Nhân nhỏ ở góc phải dưới, ngước nhìn trăng
    s += BLS.place(BLS.host({ pose: 'think', expr: 'thinking' }), { x: 800, y: 1790, h: 560, flip: true });
    s += mark(870, 1150, '?', 1, 110);
    s += `<rect width="${W}" height="${H}" fill="url(#vign)"/>`;
    s += `<rect width="${W}" height="640" fill="url(#cbTop)"/>`;
    s += brand(CX, 200);
    s += bigT(CX, 390, 'TRĂNG KHUYẾT', fit('TRĂNG KHUYẾT', 150, 880), CREAM);
    s += bigT(CX, 560, 'RỒI SẼ TRÒN?', fit('RỒI SẼ TRÒN?', 160, 880), 'url(#cbGold)');
    return s;
  };

  // ===================== PA3 · ảnh thật + Nhân =====================
  const v3 = () => {
    let s = R(0, 0, W, H, 0, '#EBD3A2', 0) + `<rect width="${W}" height="${H}" fill="url(#cbPaper)"/>`;
    const ox = CX, oy = 1150;
    for (let i = 0; i < 24; i += 2) { const a0 = i * Math.PI / 12, a1 = (i + 1) * Math.PI / 12, L = 2000;
      s += P(`M${ox},${oy} L${(ox + Math.cos(a0) * L).toFixed(0)},${(oy + Math.sin(a0) * L).toFixed(0)} L${(ox + Math.cos(a1) * L).toFixed(0)},${(oy + Math.sin(a1) * L).toFixed(0)} Z`, '#FFF6DE', 0, '', 'opacity="0.45"'); }
    s += `<rect width="${W}" height="${H}" fill="url(#vign)" opacity="0.6"/>`;
    s += G(card(0, 0, 1, 'htk', 'Huỳnh Thúc Kháng', '1876 – 1947'), 'translate(250 1080) rotate(-5) scale(1.0)');
    s += BLS.place(BLS.host({ pose: 'point', expr: 'surprised' }), { x: 850, y: 2120, h: 1200, flip: true });
    s += brand(CX, 200);
    s += bigT(CX, 380, 'TỪ TÙ CÔN ĐẢO', fit('TỪ TÙ CÔN ĐẢO', 130, 880), INK, { stroke: '#FFF6DE', sw: 18, shOp: 0.25 });
    s += bigT(CX, 540, 'ĐẾN THAY BÁC', fit('ĐẾN THAY BÁC', 140, 880), 'url(#cbGold)', { stroke: INK, sw: 22, shOp: 0.35 });
    s += bigT(CX, 680, 'LO VIỆC NƯỚC', fit('LO VIỆC NƯỚC', 140, 880), 'url(#cbGold)', { stroke: INK, sw: 22, shOp: 0.35 });
    return s;
  };

  const safeOverlay = () => R(0, 0, W, SAFE.t, 0, '#FF0000', 0, '', 'opacity="0.25"') + R(0, SAFE.b, W, H - SAFE.b, 0, '#FF0000', 0, '', 'opacity="0.25"') + R(SAFE.r, 0, W - SAFE.r, H, 0, '#0060FF', 0, '', 'opacity="0.2"');
  window.drawCover = (v, safe = false) => {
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
