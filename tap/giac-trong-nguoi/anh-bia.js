/*
 * Ảnh bìa (thumbnail dọc 1080×1920) cho Short "Kẻ địch khó đánh nhất".
 * Tệp này KHÔNG tự chạy: chup_anh_bia.py mở video.html rồi nạp tệp này vào trang,
 * nên dùng lại được mọi cảnh có sẵn trong video (lán Bác, tờ đơn, kho quân nhu, Nhân...).
 * Ba phương án, mỗi phương án một kiểu móc tò mò; KHÔNG kể vụ án, KHÔNG lộ "kẻ địch là người mình":
 *   1  tờ đơn bị gạt  : "VÌ SAO / BÁC KHÔNG THA?"     + Bác nghiêm mặt, tờ ĐƠN XIN GIẢM ÁN bay khỏi bàn
 *   2  bóng người "?" : "KHÓ ĐÁNH HƠN / GIẶC PHÁP?"   + kho quân nhu, bóng người ôm cặp tiền, dấu hỏi lớn
 *   3  Nhân sốc       : "TỬ HÌNH" + "ÔNG ĐÃ LÀM GÌ?"  + Nhân sốc thật to, tập hồ sơ 1950 rơi
 * drawCover(v, safe) vẽ vào #stage; checkSafe() soát chữ quan trọng (class "imp") trong vùng giao diện TikTok/YouTube.
 */
(() => {
  const CX = 470;                                   // trục giữa vùng an toàn ngang (0 … 940)
  const SAFE = { l: 30, r: 940, t: 160, b: 1540 };  // 160 px trên, 380 px dưới, 140 px phải để trống cho giao diện
  const GOLD2 = '#F2C84B', GOLDL = '#C9A45C', DARK = '#1B0F0B', PAPER = '#F6F1E4';
  const SANS = F_SANS, SERIF = F_SERIF;
  const extraDefs = `<defs>
    <linearGradient id="cbGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A0"/><stop offset="0.55" stop-color="#F2C84B"/><stop offset="1" stop-color="#D99A2B"/></linearGradient>
    <linearGradient id="cbTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120A06" stop-opacity="0.94"/><stop offset="0.7" stop-color="#120A06" stop-opacity="0.62"/><stop offset="1" stop-color="#120A06" stop-opacity="0"/></linearGradient>
    <radialGradient id="cbPaper" cx="0.45" cy="0.62" r="0.8"><stop offset="0" stop-color="#FFF4D8"/><stop offset="0.6" stop-color="#EBD3A2"/><stop offset="1" stop-color="#B98A55"/></radialGradient>
    <radialGradient id="cbSpot"><stop offset="0" stop-color="#FFE6A8" stop-opacity="0.55"/><stop offset="1" stop-color="#FFE6A8" stop-opacity="0"/></radialGradient>
  </defs>`;

  const cvs2 = document.createElement('canvas').getContext('2d');
  const mw2 = (s, size, font = SANS, italic = false, weight = 800) => { cvs2.font = `${italic ? 'italic ' : ''}${weight} ${size}px ${font}`; return cvs2.measureText(s).width; };
  const fit = (s, size, maxW, font = SANS, weight = 800) => { const w = mw2(s, size, font, false, weight); return w > maxW ? Math.floor(size * maxW / w) : size; };

  // chữ tiêu đề: bóng đổ + viền dày + chữ (lớp chữ có class "imp" để soát vùng an toàn)
  const bigT = (x, y, s, size, fill, o = {}) => {
    const font = o.font || SANS, w = o.w || 800, sw = o.sw ?? Math.round(size * 0.13), st = o.stroke || '#120B08';
    const base = `x="${x}" y="${y}" font-family="${font}" font-weight="${w}" font-size="${size}" text-anchor="middle"`;
    let r = '';
    if (o.shadow !== false) r += `<text ${base} fill="#000" stroke="#000" stroke-width="${sw}" stroke-linejoin="round" opacity="${o.shOp || 0.4}" transform="translate(${(size * 0.025).toFixed(1)} ${(size * 0.05).toFixed(1)})">${s}</text>`;
    if (sw) r += `<text ${base} fill="${st}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round">${s}</text>`;
    return r + `<text ${base} fill="${fill}" class="imp">${s}</text>`;
  };

  // thương hiệu kênh: "BÀN LỊCH SỬ" + "@banlichsu" trong viên thuốc tối viền vàng
  const brand = (x, y, size = 32, op = 0.9) => {
    const w1 = mw2('BÀN LỊCH SỬ', size, SERIF, false, 700), w2 = mw2('@banlichsu', size * 0.72, SANS, false, 600) + size * 0.7;
    const w = w1 + w2 + size * 1.3, h = size * 1.75;
    return R(x - w / 2, y - h / 2, w, h, h / 2, DARK, 4, GOLDL, `opacity="${op}"`) +
      `<text x="${x - w / 2 + size * 0.65}" y="${y + size * 0.35}" class="imp"><tspan font-family="${SERIF}" font-weight="700" font-size="${size}" fill="${GOLD2}">BÀN LỊCH SỬ</tspan>` +
      `<tspan font-family="${SANS}" font-weight="600" font-size="${size * 0.72}" fill="#E9D9B5" dx="${size * 0.7}">@banlichsu</tspan></text>`;
  };

  // vệt gió sau vật đang bay
  const whoosh = (x, y, rot, col = '#F6F1E4', op = 0.6) => G([[-60, 0, 110], [-40, 34, 80], [-70, -34, 70]].map(([dx, dy, l]) => P(`M${dx},${dy} q${-l * 0.5},-6 ${-l},0`, 'none', 10, col)).join(''), `translate(${x} ${y}) rotate(${rot})`, `opacity="${op}"`);

  // tờ đơn xin giảm án (to, rõ chữ)
  const petition = (x, y, rot, s = 1) => G(
    R(-190, -250, 380, 500, 8, PAPER, 7) +
    T(0, -170, 'ĐƠN XIN', 56, '#2A1E14', { font: SERIF, ex: 'class="imp"' }) + T(0, -102, 'GIẢM ÁN', 56, '#2A1E14', { font: SERIF, ex: 'class="imp"' }) +
    P('M-120,-66 L120,-66', 'none', 4, '#8A6A44') +
    [-10, 30, 70, 110, 150].map((yy, i) => P(`M-140,${yy} L${i === 4 ? 40 : 140},${yy}`, 'none', 5, '#C2B597')).join('') +
    P('M40,200 q30,-30 60,0 t60,0', 'none', 5, '#5A4630'),
    `translate(${x} ${y}) rotate(${rot}) scale(${s})`);

  // tập hồ sơ có dấu "TỬ HÌNH" (mực nâu sẫm, không dùng đỏ)
  const dossier = (x, y, rot, s = 1) => G(
    P('M-230,-150 L-60,-150 L-30,-180 L230,-180 L230,170 L-230,170 Z', '#C9A86A', 7) +
    R(-210, -130, 420, 280, 6, '#E9DCB8', 5) +
    T(0, -60, 'HỒ SƠ · 1950', 46, '#3A2A1C', { font: SERIF }) +
    [0, 34, 68].map(yy => P(`M-160,${yy} L160,${yy}`, 'none', 4, '#B8A98A')).join('') +
    G(R(-150, -46, 300, 92, 10, 'none', 9, '#4A2E1E') + T(0, 22, 'TỬ HÌNH', 60, '#4A2E1E', { font: SANS }), 'translate(20 100) rotate(-12)', 'opacity="0.9"'),
    `translate(${x} ${y}) rotate(${rot}) scale(${s})`);

  // ===================== PHƯƠNG ÁN 1 · tờ đơn bị gạt =====================
  const v1 = () => {
    let s = hutWide(0.8, 'serious', 1.12);
    s += `<rect width="${W}" height="${H}" fill="url(#vign)"/>`;
    s += whoosh(560, 1250, 160) + petition(745, 1265, 24, 0.82);
    s += `<rect width="${W}" height="860" fill="url(#cbTop)"/>`;
    s += brand(CX, 200);
    s += bigT(CX, 420, 'VÌ SAO', 150, CREAM);
    const z = fit('BÁC KHÔNG THA?', 170, 880);
    s += bigT(CX, 600, 'BÁC KHÔNG THA?', z, 'url(#cbGold)');
    return s;
  };

  // ===================== PHƯƠNG ÁN 2 · bóng người và dấu hỏi =====================
  const v2 = () => {
    let s = warehouse(0.6) + R(0, 0, W, H, 0, '#000', 0, '', 'opacity="0.35"');
    s += `<ellipse cx="560" cy="1180" rx="520" ry="620" fill="url(#cbSpot)"/>`;
    s += official(560, 1720, 1050, 0.45);
    s += G(`<ellipse cx="0" cy="0" rx="170" ry="150" fill="#FBF6EA" stroke="${INK}" stroke-width="8"/>` + P('M-40,130 L-90,215 L20,145 Z', '#FBF6EA', 8) + T(0, 70, '?', 210, INK, { font: SERIF }), 'translate(250 1080) rotate(-8)');
    s += `<rect width="${W}" height="${H}" fill="url(#vign)"/>`;
    s += `<rect width="${W}" height="820" fill="url(#cbTop)"/>`;
    s += brand(CX, 200);
    const z1 = fit('KHÓ ĐÁNH HƠN', 150, 880);
    s += bigT(CX, 420, 'KHÓ ĐÁNH HƠN', z1, CREAM);
    const z2 = fit('GIẶC PHÁP?', 190, 880);
    s += bigT(CX, 630, 'GIẶC PHÁP?', z2, 'url(#cbGold)');
    return s;
  };

  // ===================== PHƯƠNG ÁN 3 · Nhân sốc + hồ sơ "TỬ HÌNH" =====================
  const v3 = () => {
    let s = R(0, 0, W, H, 0, '#EBD3A2', 0) + `<rect width="${W}" height="${H}" fill="url(#cbPaper)"/>`;
    const ox = CX, oy = 1180;
    for (let i = 0; i < 24; i += 2) { const a0 = i * Math.PI / 12, a1 = (i + 1) * Math.PI / 12, L = 2000; s += P(`M${ox},${oy} L${(ox + Math.cos(a0) * L).toFixed(0)},${(oy + Math.sin(a0) * L).toFixed(0)} L${(ox + Math.cos(a1) * L).toFixed(0)},${(oy + Math.sin(a1) * L).toFixed(0)} Z`, '#F7E3B4', 0, '', 'opacity="0.55"'); }
    s += `<rect width="${W}" height="${H}" fill="url(#vign)" opacity="0.6"/>`;
    s += BLS.place(BLS.host({ pose: 'surprised', expr: 'shocked' }), { x: CX + 40, y: 2230, h: 1480 });
    s += whoosh(250, 930, 150, '#3A2A1C', 0.5) + dossier(205, 1010, -16, 0.62);
    s += brand(CX, 200);
    const z1 = fit('TỬ HÌNH', 230, 880);
    s += bigT(CX, 470, 'TỬ HÌNH', z1, 'url(#cbGold)', { stroke: INK, sw: 28, shOp: 0.35 });
    const z2 = fit('ÔNG ĐÃ LÀM GÌ?', 120, 880);
    s += bigT(CX, 640, 'ÔNG ĐÃ LÀM GÌ?', z2, INK, { stroke: '#FFF6DE', sw: 18, shOp: 0.25 });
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
