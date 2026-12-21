/*
 * Ảnh bìa (thumbnail dọc 1080×1920) cho Short "Vị vua không biết đau" (Baldwin IV, vua Jerusalem).
 * Tệp này KHÔNG tự chạy: chup_anh_bia.py mở video.html rồi nạp tệp này vào trang,
 * nên dùng lại được nhân vật và đạo cụ có sẵn (Baldwin đeo mặt nạ bạc, ngựa, hiệp sĩ, lạc đà, cuộn phim).
 * Ba phương án, mỗi phương án một kiểu móc tò mò:
 *   1  vua mặt nạ     : "VỊ VUA KHÔNG BIẾT ĐAU" + "KHIẾN SALADIN BỎ CHẠY?"  + Baldwin đeo mặt nạ bạc cận mặt, tay quấn băng, dấu hỏi
 *   2  16 tuổi        : chip "MẮC BỆNH PHONG" + "16 TUỔI" + "ĐÁNH BẠI SALADIN?" + Baldwin 16 tuổi phi ngựa trắng, hiệp sĩ phía sau, Saladin cưỡi lạc đà ở xa
 *   4, 5 theo caption chủ kênh: "“VUA HỦI”" + "KHI THỂ XÁC VÀ SỰ ĐAU ĐỚN CỦA BỆNH TẬT KHÔNG CÒN LÀ RÀO CẢN" (PA5 để lửng "KHÔNG CÒN LÀ...") + vua đeo mặt nạ
 *   3  mặt nạ có thật : "MẶT NẠ BẠC" + "CÓ THẬT KHÔNG?"                 + chia đôi: trên phim (đeo mặt nạ) | sử ghi (không mặt nạ, dấu hỏi)
 * Không ghi số ngày. Không chữ bạo lực, không tông đỏ, không máu.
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
    <linearGradient id="cbPaper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3E6C4"/><stop offset="1" stop-color="#D9C393"/></linearGradient>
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
  const label = (x, y, text, size, bg, fg, bd, rot = 0) => {
    const w = mw2(text, size) + size * 1.6, h = size * 2;
    return G(R(-w / 2, -h / 2, w, h, h / 2, bg, 5, bd) + `<text x="0" y="${(size * 0.36).toFixed(1)}" font-family="${SANS}" font-weight="800" font-size="${size}" fill="${fg}" text-anchor="middle" class="imp">${text}</text>`,
      `translate(${x} ${y}) rotate(${rot})`);
  };
  const cmark = (x, y, ch, size = 120, rot = 8) => G(C(0, 0, size * 0.62, GOLD2, 8, DARK) +
    `<text x="0" y="${(size * 0.36).toFixed(0)}" font-family="${SANS}" font-weight="800" font-size="${size}" fill="${DARK}" text-anchor="middle">${ch}</text>`, `translate(${x} ${y}) rotate(${rot})`);
  const top = (h = 700) => `<rect width="${W}" height="${H}" fill="url(#vign)"/><rect width="${W}" height="${h}" fill="url(#cbTop)"/>`;
  const T0 = 10.3;   // thời điểm giả cho nhân vật (mắt mở, cờ bay)

  // ===================== PA1 · vua đeo mặt nạ =====================
  const v1 = () => {
    const t = T0;
    let s = R(0, 0, W, H, 0, 'url(#dusk)', 0) + C(790, 1010, 210, '#F6DDA2', 0, '', 'opacity="0.75"') + C(790, 1010, 480, 'url(#warmGlow)', 0);
    s += crenel(-20, 1100, 1420, 600, '#8A7250');
    s += C(480, 1150, 600, 'url(#goldGlow)', 0, '', 'opacity="0.55"');
    s += baldwin(t, 20, 480, 2250, 1720, { pose: 'stand', expr: 'determined', blink: false }, { band: true });
    s += cmark(850, 820, '?', 130, 10);
    s += top(720);
    s += brand(CX, 200);
    s += bigT(CX, 400, 'VỊ VUA KHÔNG BIẾT ĐAU', fit('VỊ VUA KHÔNG BIẾT ĐAU', 130, 880), CREAM);
    s += bigT(CX, 560, 'KHIẾN SALADIN BỎ CHẠY?', fit('KHIẾN SALADIN BỎ CHẠY?', 120, 880), 'url(#cbGold)');
    return s;
  };

  // ===================== PA2 · 16 tuổi ra trận =====================
  const v2 = () => {
    const t = T0;
    let s = R(0, 0, W, H, 0, 'url(#desertSky)', 0) + P('M-50,900 Q500,850 1130,960 L1130,1950 L-50,1950 Z', '#E2C48A', 0);
    s += camel(900, 1010, 0.55) + nameTag('SALADIN', 1, 900, 880, 28);
    s += dustCloud(t, 8, 760, 1080, 1030, 5, '#E8D0A0', 0.5);
    const kn = { gioi: 'nam', da: 'sang', toc: 'ngan', mauToc: '#3A2A1C', ao: 'kaki', mauAo: '#8E98A4', pose: 'hold', blink: false };
    [[130, 1300, 0.95, 0], [290, 1360, 1.05, 1]].forEach(([x, y, sc, i]) => {
      s += rider(t, x, y, sc, { o: kn, ex: { helm: true, tabard: i % 2 ? '#F4F1EA' : BW_COL, cross: i % 2 ? '#8E2A26' : null } }, { gallop: true, col: '#8A6A4A', dk: '#6A4E34', cloth: '#5E6A7A' });
    });
    const bx = 560, by = 1760, bs = 1.55;
    s += rider(t, bx, by, bs, { o: BWo(16, { pose: 'hold', expr: 'determined', blink: false }), ex: BWx(16, { band: false }) }, { gallop: true, col: '#EDE6DA', dk: '#6A4E34', cloth: BW_COL, cross: '#E2B43A' });
    { const bo = BWo(16, { pose: 'hold' }), [h1x, h1y] = riderHand(bx, by, bs, bo, 1), [h2x, h2y] = riderHand(bx, by, bs, bo, -1), mx = 925, my = 1322;   // dây cương: hai tay nắm, nối tới miệng ngựa
      s += P(`M${f1(h1x)},${f1(h1y)} Q${f1((h1x + mx) / 2)},${f1(Math.max(h1y, my) + 60)} ${mx},${my}`, 'none', 14, INK) + P(`M${f1(h1x)},${f1(h1y)} Q${f1((h1x + mx) / 2)},${f1(Math.max(h1y, my) + 60)} ${mx},${my}`, 'none', 7, '#6A4A2A');
      s += P(`M${f1(h2x)},${f1(h2y)} Q${f1((h2x + mx) / 2)},${f1(Math.max(h2y, my) + 90)} ${mx},${my}`, 'none', 14, INK) + P(`M${f1(h2x)},${f1(h2y)} Q${f1((h2x + mx) / 2)},${f1(Math.max(h2y, my) + 90)} ${mx},${my}`, 'none', 7, '#6A4A2A'); }
    s += dustCloud(t, 14, 0, 900, 1800, 7, '#E8D0A0', 0.75);
    s += top(760);
    s += brand(CX, 200);
    s += label(CX, 282, 'MẮC BỆNH PHONG', 38, '#2F4C86', '#FFF4DC', '#F6EEDA');
    s += bigT(CX, 515, '16 TUỔI', fit('16 TUỔI', 150, 880), CREAM);
    s += bigT(CX, 660, 'ĐÁNH BẠI SALADIN?', fit('ĐÁNH BẠI SALADIN?', 120, 880), 'url(#cbGold)');
    return s;
  };

  // ===================== PA3 · mặt nạ có thật không =====================
  const v3 = () => {
    const t = T0;
    let L = R(0, 0, W, H, 0, '#0E0B0A', 0) + rays([[300, -60, 110, 1500, 0]], t, 0.6) + dustIn(t, 24, 0, 600, 300, 1500, 8);
    L += R(-20, 700, 640, 1300, 0, 'url(#velvet)', 0) + C(290, 1100, 460, 'url(#goldGlow)', 0, '', 'opacity="0.45"');
    for (let i = 0; i < 14; i++) L += R(22, 720 + i * 90, 34, 50, 6, '#F6EEDA', 0, '', 'opacity="0.85"');
    L += baldwin(t, 22, 290, 1840, 1200, { pose: 'stand', expr: 'determined', blink: false }, { band: true });
    let Rt = R(0, 0, W, H, 0, 'url(#cbPaper)', 0) + dustIn(t, 20, 540, 1080, 600, 1500, 4, '#FFF6D8');
    for (let i = 0; i < 9; i++) Rt += P(`M${600 + i * 52},700 L${600 + i * 52},1240`, 'none', 5, '#B9A27A', 'opacity="0.35"');
    Rt += baldwin(t, 22, 790, 1840, 1200, { pose: 'stand', expr: 'serious', blink: false }, { band: true, mask: false }, true);
    let s = `<clipPath id="cbL"><polygon points="0,0 600,0 480,1920 0,1920"/></clipPath><clipPath id="cbR"><polygon points="600,0 1080,0 1080,1920 480,1920"/></clipPath>`;
    s += `<g clip-path="url(#cbL)">${L}</g><g clip-path="url(#cbR)">${Rt}</g>`;
    s += P('M600,0 L480,1920', 'none', 18, DARK) + P('M600,0 L480,1920', 'none', 8, GOLD2);
    s += `<rect width="${W}" height="${H}" fill="url(#vign)" opacity="0.7"/>`;
    s += cmark(905, 680, '?', 110, 10);
    s += G(C(0, 0, 74, DARK, 8, GOLD2) + T(0, 26, 'VS', 70, GOLD2), 'translate(540 1020)');
    s += label(270, 1440, 'TRÊN PHIM', 46, DARK, GOLD2, GOLDL, -4) + label(740, 1440, 'SỬ GHI', 46, '#FBF3E0', INK, '#8A6A3C', 4);
    s += `<rect width="${W}" height="660" fill="url(#cbTop)"/>`;
    s += brand(CX, 200);
    s += bigT(CX, 400, 'MẶT NẠ BẠC', fit('MẶT NẠ BẠC', 150, 880), CREAM);
    s += bigT(CX, 560, 'CÓ THẬT KHÔNG?', fit('CÓ THẬT KHÔNG?', 130, 880), 'url(#cbGold)');
    return s;
  };

  // ===================== PA4, PA5 · theo caption chủ kênh: "Vua hủi" + "Khi thể xác và sự đau đớn của bệnh tật không còn là..." =====================
  // PA4 kết câu bằng "RÀO CẢN"; PA5 để lửng "KHÔNG CÒN LÀ..." cho người xem tò mò.
  const v45 = (end) => {
    const t = T0;
    let s = R(0, 0, W, H, 0, 'url(#dusk)', 0) + C(800, 1060, 210, '#F6DDA2', 0, '', 'opacity="0.75"') + C(800, 1060, 480, 'url(#warmGlow)', 0);
    s += crenel(-20, 1100, 1450, 600, '#8A7250');
    s += C(470, 1220, 600, 'url(#goldGlow)', 0, '', 'opacity="0.55"');
    s += baldwin(t, 20, 470, 2330, 1640, { pose: 'stand', expr: 'determined', blink: false }, { band: true });
    s += top(860);
    s += brand(CX, 200);
    s += bigT(CX, 430, '“VUA HỦI”', fit('“VUA HỦI”', 190, 880), 'url(#cbGold)');
    const l2 = 'KHI THỂ XÁC VÀ SỰ ĐAU ĐỚN', l3 = end ? 'CỦA BỆNH TẬT KHÔNG CÒN LÀ' : 'CỦA BỆNH TẬT', l4 = end ? 'RÀO CẢN' : 'KHÔNG CÒN LÀ...';
    const fs = Math.min(fit(l2, 66, 880), fit(l3, 66, 880));
    s += bigT(CX, 545, l2, fs, CREAM) + bigT(CX, 630, l3, fs, CREAM);
    s += bigT(CX, end ? 778 : 755, l4, fit(l4, 110, 880), 'url(#cbGold)');
    return s;
  };

  // ===================== PA6 · "VUA HỦI" + "THỂ XÁC BỊ ĂN MÒN" (chủ kênh chê PA4, PA5 nhiều chữ) =====================
  // Hình: vua đeo mặt nạ, nửa phải thân tan thành mảnh nhỏ bay đi (không máu), mặt nạ nứt từ mép vỡ.
  const v6 = () => {
    const t = T0;
    let s = R(0, 0, W, H, 0, 'url(#dusk)', 0) + R(0, 0, W, H, 0, '#0E0A14', 0, '', 'opacity="0.35"') + C(820, 1000, 200, '#F6DDA2', 0, '', 'opacity="0.6"') + C(820, 1000, 470, 'url(#warmGlow)', 0, '', 'opacity="0.8"');
    s += crenel(-20, 1100, 1450, 600, '#6E5C44');
    s += C(470, 1200, 600, 'url(#goldGlow)', 0, '', 'opacity="0.45"');
    const edge = y => 742 + 34 * Math.sin(y / 41) + 26 * Math.sin(y / 13 + 1.7) - (y > 1400 ? (y - 1400) * 0.12 : 0);
    let pts = '-100,0 ' + f1(edge(0)) + ',0';
    for (let y = 0; y <= 1920; y += 18) pts += ` ${f1(edge(y) + (rnd(y) - 0.5) * 30)},${y}`;
    pts += ' -100,1920';
    s += `<clipPath id="cbErode"><polygon points="${pts}"/></clipPath>`;
    const fig = baldwin(t, 20, 480, 2310, 1720, { pose: 'stand', expr: 'determined', blink: false }, { band: true });
    s += `<g clip-path="url(#cbErode)">${fig}<g transform="translate(0 60)">` +
      P('M748,990 L690,1035 L716,1088 L652,1140 L676,1196', 'none', 7, '#3E4652', 'stroke-linecap="round"') + P('M716,1088 L770,1120', 'none', 5, '#3E4652', 'stroke-linecap="round"') + `</g></g>`;
    const cols = ['#D3D9E0', '#AEB7C2', '#EFE6D2', '#E2B43A', '#2F4C86', '#EFE6D2', '#C9CED6'];
    for (let i = 0; i < 190; i++) {
      const y = 760 + rnd(i) * 1100, x0 = edge(y), d = Math.pow(rnd(i * 7 + 1), 1.4) * 360, x = x0 - 10 + d, k = d / 360;
      const sz = (8 + rnd(i * 3 + 2) * 20) * (1 - 0.6 * k), rot = rnd(i * 5) * 180, yy = y - d * 0.35;
      s += G(P(`M${f1(-sz)},${f1(-sz * 0.6)} L${f1(sz * 0.8)},${f1(-sz)} L${f1(sz)},${f1(sz * 0.7)} L${f1(-sz * 0.5)},${f1(sz)} Z`, cols[i % cols.length], 2.5, INK),
        `translate(${f1(x)} ${f1(yy)}) rotate(${f1(rot)})`, `opacity="${f3(1 - 0.75 * k)}"`);
    }
    s += dustIn(t, 40, 760, 1080, 650, 1500, 11, '#F2E6CC');
    s += top(720);
    s += brand(CX, 200);
    s += bigT(CX, 450, '“VUA HỦI”', fit('“VUA HỦI”', 210, 880), 'url(#cbGold)');
    s += bigT(CX, 610, 'THỂ XÁC BỊ ĂN MÒN', fit('THỂ XÁC BỊ ĂN MÒN', 100, 880), CREAM);
    return s;
  };

  const safeOverlay = () => R(0, 0, W, SAFE.t, 0, '#FF0000', 0, '', 'opacity="0.25"') + R(0, SAFE.b, W, H - SAFE.b, 0, '#FF0000', 0, '', 'opacity="0.25"') + R(SAFE.r, 0, W - SAFE.r, H, 0, '#0060FF', 0, '', 'opacity="0.2"');
  window.drawCover = (v, safe = false) => {
    const body = v === 2 ? v2() : v === 3 ? v3() : v === 4 ? v45(true) : v === 5 ? v45(false) : v === 6 ? v6() : v1();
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
