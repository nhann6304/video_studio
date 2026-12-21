/*
 * Ảnh bìa (thumbnail dọc 1080×1920) cho Short "Vị khách trên lầu".
 * Tệp này KHÔNG tự chạy: chup_anh_bia.py mở video.html rồi nạp tệp này vào trang,
 * nên dùng lại được các cảnh có sẵn (nhà sàn Việt Bắc, mâm cơm, Bác, bóng người nấp trên gác, Nhân).
 * Ba phương án, mỗi phương án một kiểu móc tò mò, không kể kết:
 *   1  bóng người trên gác : "AI ĐANG NẤP / TRÊN LẦU?"      + cắt ngang nhà: Bác ngồi mâm cơm, bóng người cầm súng trên gác
 *   2  Bác gọi lên lầu     : "XUỐNG ĐÂY / ĂN CƠM ĐI!"       + bóng người giật mình, Bác vẫy tay, bóng nói
 *   3  Nhân sốc            : "ĐẾN ĐỂ HẠI BÁC" + "LẠI ĐƯỢC MỜI CƠM?" + Nhân sốc to, bóng người và mâm cơm
 * Không dùng từ "giết", "ám sát" trên ảnh (tránh bị hạn chế).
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
  const house = (o) => cutaway(10, o);

  // ===================== PA1 · bóng người trên gác =====================
  const v1 = () => {
    let sc = house({ upper: hider(10) + `<ellipse cx="340" cy="${FL - 160}" rx="230" ry="200" fill="url(#cbSpot)"/>`,
      back: bac(380, 1208, 780, 'behind', 'smile'), front: baoVe(790, SF - 12, 620, { expr: 'smile', flip: true }), mam: { b2: 1 } });
    let s = G(sc, 'translate(0 430)');
    s += mark(560, 790, '?', 1, 130);
    s += `<rect width="${W}" height="${H}" fill="url(#vign)"/>`;
    s += `<rect width="${W}" height="700" fill="url(#cbTop)"/>`;
    s += brand(CX, 200);
    s += bigT(CX, 400, 'AI ĐANG NẤP', fit('AI ĐANG NẤP', 150, 880), CREAM);
    s += bigT(CX, 580, 'TRÊN LẦU?', fit('TRÊN LẦU?', 180, 880), 'url(#cbGold)');
    return s;
  };

  // ===================== PA2 · Bác gọi xuống ăn cơm =====================
  const v2 = () => {
    const sc = house({ upper: hider(10, { startle: 1, shake: 4, sweat: true }), back: bac(380, 1208, 780, 'wave', 'smile'),
      front: baoVe(790, SF - 12, 620, { expr: 'surprised' }), mam: { b2: 1 } });
    let s = G(sc, 'translate(540 1080) scale(1.18) translate(-460 -560)');
    s += mark(480, 640, '!', 1, 130);
    s += `<rect width="${W}" height="${H}" fill="url(#vign)"/>`;
    s += `<rect width="${W}" height="620" fill="url(#cbTop)"/>`;
    s += brand(CX, 200);
    s += bigT(CX, 380, 'BÁC BIẾT CẢ RỒI?', fit('BÁC BIẾT CẢ RỒI?', 130, 880), CREAM);
    s += speech(640, 880, ['Xuống ăn cơm', 'với Bác nào!'], 60, -170, 250);
    return s;
  };

  // ===================== PA3 · Nhân sốc =====================
  const v3 = () => {
    let s = R(0, 0, W, H, 0, '#EBD3A2', 0) + `<rect width="${W}" height="${H}" fill="url(#cbPaper)"/>`;
    const ox = CX, oy = 1180;
    for (let i = 0; i < 24; i += 2) { const a0 = i * Math.PI / 12, a1 = (i + 1) * Math.PI / 12, L = 2000;
      s += P(`M${ox},${oy} L${(ox + Math.cos(a0) * L).toFixed(0)},${(oy + Math.sin(a0) * L).toFixed(0)} L${(ox + Math.cos(a1) * L).toFixed(0)},${(oy + Math.sin(a1) * L).toFixed(0)} Z`, '#FFF6DE', 0, '', 'opacity="0.45"'); }
    s += `<rect width="${W}" height="${H}" fill="url(#vign)" opacity="0.6"/>`;
    s += BLS.place(BLS.host({ pose: 'surprised', expr: 'shocked' }), { x: 720, y: 2200, h: 1300 });
    // khung tròn: bóng người cầm súng | mâm cơm
    s += G(C(0, 0, 150, '#2A2430', 8) + gunSil(-10, 20, 1.15, '#0C0A0E', false, { eye: true, rot: 8 }), 'translate(190 880) scale(0.85)');
    s += G(C(0, 0, 150, '#E9D4A6', 8) + mam(0, 30, 0.62, { b2: 1 }), 'translate(190 1250) scale(0.85)');
    s += G(T(0, 0, '→', 90, INK, { font: SANS }), 'translate(160 1040) rotate(90)');
    s += brand(CX, 200);
    s += bigT(CX, 420, 'ĐẾN ĐỂ HẠI BÁC', fit('ĐẾN ĐỂ HẠI BÁC', 140, 880), 'url(#cbGold)', { stroke: INK, sw: 24, shOp: 0.35 });
    s += bigT(CX, 590, 'LẠI ĐƯỢC MỜI CƠM?', fit('LẠI ĐƯỢC MỜI CƠM?', 120, 880), INK, { stroke: '#FFF6DE', sw: 18, shOp: 0.25 });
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
