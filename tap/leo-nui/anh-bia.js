/*
 * Ảnh bìa (thumbnail dọc 1080×1920) cho Short "Học cái tốt thì khó, học cái xấu thì dễ".
 * Tệp này KHÔNG tự chạy: chup_anh_bia.py mở video.html rồi nạp tệp này vào trang,
 * nên dùng lại được các cảnh có sẵn (núi đá, người leo, viên kẹo "đạn bọc đường", Bác và hàng bộ đội).
 * Ba phương án, mỗi phương án một kiểu móc tò mò, không bày hết bài học:
 *   1  trượt chân    : "LEO CẢ NGÀY / RƠI 1 GIÂY"                 + người leo trượt khỏi đỉnh, đá lăn, vực sâu
 *   2  đạn bọc đường : "THỨ NÀY / NGUY HIỂM HƠN BOM ĐẠN?"         + giấy kẹo hé mở lộ viên đạn, tay với lấy
 *   3  Bác dặn       : "BÁC DẶN GÌ / TRƯỚC NGÀY VỀ HÀ NỘI?"       + Bác vẫy tay, hàng bộ đội nhìn từ sau lưng
 * drawCover(v, safe) vẽ vào #stage; checkSafe() soát chữ quan trọng (class "imp") trong vùng giao diện TikTok/YouTube.
 */
(() => {
  const CX = 470;
  const SAFE = { l: 30, r: 940, t: 160, b: 1540 };
  const GOLD2 = '#F2C84B', GOLDL = '#C9A45C', DARK = '#1B0F0B';
  const SANS = F_SANS, SERIF = F_SERIF;
  const extraDefs = `<defs>
    <linearGradient id="cbGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A0"/><stop offset="0.55" stop-color="#F2C84B"/><stop offset="1" stop-color="#D99A2B"/></linearGradient>
    <linearGradient id="cbTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120A06" stop-opacity="0.92"/><stop offset="0.7" stop-color="#120A06" stop-opacity="0.6"/><stop offset="1" stop-color="#120A06" stop-opacity="0"/></linearGradient>
    <linearGradient id="cbBot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120A06" stop-opacity="0"/><stop offset="1" stop-color="#120A06" stop-opacity="0.85"/></linearGradient>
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
  // nhãn nhỏ dưới (nền tối, viền vàng): nhắc đây là lời dặn của Bác
  const pill = (x, y, text, size = 38) => { const w = mw2(text, size, SERIF, false, 700) + size * 1.6, h = size * 1.8;
    return R(x - w / 2, y - h / 2, w, h, h / 2, DARK, 4, GOLDL, 'opacity="0.9"') + `<text x="${x}" y="${y + size * 0.36}" font-family="${SERIF}" font-weight="700" font-size="${size}" fill="#F2E3BF" text-anchor="middle" class="imp">${text}</text>`; };
  // chọn một thời điểm không ai đang chớp mắt (Bác 7, Nhân 11, người lính theo vị trí)
  const openEyes = () => { for (let x = 0.3; x < 30; x += 0.07) if (![7, 11, 3, 5, 9, 13].some(s => BLS.song(x, s).blink)) { NOW = x; return; } };

  // ===================== PA1 · trượt chân khỏi đỉnh =====================
  const v1 = () => {
    let sc = mountain(1, { sky: 'dawn', sunX: 880, sunY: 330 });
    sc += fallAt(1, 0.32, 'bo_doi', 200) + pebbles(1.3, 1) + mark(800, 300, '!', 1, 110);
    // trời kéo lên phía trên khung núi để đẩy đỉnh núi xuống giữa ảnh, chừa chỗ cho chữ
    let s = zoomAt(R(-600, -900, W + 1200, 905, 0, '#7E93A6', 0) + sc, 690, 440, 1.7, 560, 1000);
    s += `<rect width="${W}" height="${H}" fill="url(#vign)"/>`;
    s += `<rect width="${W}" height="720" fill="url(#cbTop)"/>` + `<rect y="1300" width="${W}" height="620" fill="url(#cbBot)"/>`;
    s += brand(CX, 200);
    s += bigT(CX, 400, 'LEO CẢ NGÀY', fit('LEO CẢ NGÀY', 140, 880), CREAM);
    s += bigT(CX, 600, 'RƠI 1 GIÂY', fit('RƠI 1 GIÂY', 190, 880), 'url(#cbGold)');
    s += pill(CX, 1450, 'Lời dặn của Bác năm 1954');
    return s;
  };

  // ===================== PA2 · đạn bọc đường =====================
  const v2 = () => {
    let s = R(0, 0, W, H, 0, '#2A1C14', 0) + `<circle cx="470" cy="1000" r="640" fill="url(#warmGlow)" opacity="0.6"/>` + dust(2, 40, 9);
    [[160, 760, 0.8], [860, 640, 0.9], [740, 1240, 0.7], [110, 1260, 0.75]].forEach(([x, y, sc]) => { s += bombAt(x, y, sc, 0.3); });
    s += G(candy(0.5), 'translate(470 1010) rotate(-6) scale(1.2)');
    s += limb([[1140, 1700], [1010, 1500], [800, 1330]], 74, '#7A6A48') + C(800, 1330, 46, HAND, 6);
    s += `<rect width="${W}" height="${H}" fill="url(#vign)"/>` + `<rect width="${W}" height="680" fill="url(#cbTop)"/>`;
    s += brand(CX, 200);
    s += bigT(CX, 390, 'THỨ NÀY', fit('THỨ NÀY', 130, 880), CREAM);
    s += bigT(CX, 545, 'NGUY HIỂM HƠN', fit('NGUY HIỂM HƠN', 120, 880), 'url(#cbGold)');
    s += bigT(CX, 690, 'BOM ĐẠN?', fit('BOM ĐẠN?', 140, 880), 'url(#cbGold)');
    s += pill(CX, 1460, 'Lời Bác dặn bộ đội năm 1954');
    return s;
  };

  // ===================== PA3 · Bác dặn trước ngày về Hà Nội =====================
  const v3 = () => {
    let sc = vietBac(1) + R(0, 1000, W, 920, 0, '#5C6E4A', 0);
    sc += bac(540, 1330, 1080, 'wave', 'smile');
    [[120, 1740, 1.25], [400, 1780, 1.35], [700, 1760, 1.3], [980, 1740, 1.25], [260, 1920, 1.6], [820, 1920, 1.6]].forEach(([x, y, k]) => { sc += backHead(x, y, k); });
    let s = R(0, 0, W, 400, 0, '#8DB2CC', 0) + G(sc, 'translate(540 1450) scale(1.0) translate(-540 -1080)');   // nền trời phía trên cùng màu đỉnh trời Việt Bắc, khỏi lộ đường nối
    s += `<rect width="${W}" height="${H}" fill="url(#vign)"/>` + `<rect width="${W}" height="700" fill="url(#cbTop)"/>`;
    s += brand(CX, 200);
    s += bigT(CX, 400, 'BÁC DẶN GÌ', fit('BÁC DẶN GÌ', 160, 880), CREAM);
    s += bigT(CX, 575, 'TRƯỚC NGÀY VỀ HÀ NỘI?', fit('TRƯỚC NGÀY VỀ HÀ NỘI?', 110, 880), 'url(#cbGold)');
    return s;
  };

  const safeOverlay = () => R(0, 0, W, SAFE.t, 0, '#FF0000', 0, '', 'opacity="0.25"') + R(0, SAFE.b, W, H - SAFE.b, 0, '#FF0000', 0, '', 'opacity="0.25"') + R(SAFE.r, 0, W - SAFE.r, H, 0, '#0060FF', 0, '', 'opacity="0.2"');
  window.drawCover = (v, safe = false) => {
    openEyes();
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
