/*
 * canh-tong.js · bộ nền Trung Hoa thời Tống cho kênh "Bàn Lịch Sử" (17/12/2026, tập Bao Công)
 * Lý do: chủ kênh thấy nền cũ (tường gỗ nâu, một màu) giống các clip Việt Nam trước, xem xấu và chán;
 * sau này kênh còn làm nhiều tập Trung Quốc, cần bộ nền riêng: tông ngọc bích, xanh lục ngói, son trầm, vàng nhũ, thủy mặc.
 *
 * Nạp sau characters.js. Mỗi hàm trả về chuỗi SVG khung 1080×1920 (đơn vị px), t = giây (cho đèn lồng, khói, mây động).
 *   BLS.canh.defs()                       <defs> dùng chung (gradient, filter): chèn một lần vào mỗi khung
 *   BLS.canh.chanhDien(t, {gnd})          chánh điện: trần ô cờ, đấu củng, cột sơn, bình phong sơn thủy, bệ ngai ba bậc, ngai rồng, đèn lồng, lư trầm
 *   BLS.canh.ngai(x, y, s)                ngai vàng riêng (đặt nhân vật ngồi bằng BLS.tong({sit:true}) tại y - 125*s)
 *   BLS.canh.congDuong(t, {gnd, bien})    công đường: biển tiếng Việt, bình phong sóng biển mặt trời, án thư, giá binh khí, nến
 *   BLS.canh.thuyMac(t, {gnd, nuoc})      sơn thủy thủy mặc: núi chồng lớp, sương, sông, thuyền xa, chim
 *   BLS.canh.phoKinh(t, {gnd})            phố Khai Phong: mái cong, cờ hiệu quán, đèn lồng, cầu vồng, sông
 *   BLS.canh.langQue(t, {gnd, chieu})     làng quê: nhà mái ngói cong, rặng liễu, ruộng, núi xa
 * gnd = vạch mặt đất (mặc định 1235, nhân vật đứng trên vạch để phụ đề không che người).
 */
(function (root) {
  'use strict';
  const BLS = root.BLS || (root.BLS = {});
  const f1 = v => (+v).toFixed(1), f3 = v => (+v).toFixed(3);
  const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1E1A18';
  const R = (x, y, w, h, rx, fill, sw = 0, st = INK, ex = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${fill}" ${sw ? `stroke="${st}" stroke-width="${sw}"` : ''} ${ex}/>`;
  const C = (x, y, r, fill, sw = 0, st = INK, ex = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${fill}" ${sw ? `stroke="${st}" stroke-width="${sw}"` : ''} ${ex}/>`;
  const E = (x, y, rx, ry, fill, sw = 0, st = INK, ex = '') => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${fill}" ${sw ? `stroke="${st}" stroke-width="${sw}"` : ''} ${ex}/>`;
  const P = (d, fill, sw = 0, st = INK, ex = '') => `<path d="${d}" fill="${fill}" ${sw ? `stroke="${st}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"` : ''} ${ex}/>`;
  const G = (s, tr = '', ex = '') => `<g ${tr ? `transform="${tr}"` : ''} ${ex}>${s}</g>`;
  const T = (x, y, s, size, fill, o = {}) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${o.font || "'Lora',Georgia,serif"}" font-weight="${o.w || 700}" font-size="${size}" fill="${fill}" ${o.ex || ''}>${s}</text>`;
  const PAL = { ivory: '#EFE6D2', celadon: '#A9C2B2', jade: '#5E8C7A', jadeD: '#3E6658', teal: '#2F4F55', slate: '#4E6A7A', ochre: '#C9A462', gold: '#D9B45A', goldD: '#9A7A30', lac: '#6A3428', lacD: '#46201A', ink: '#2B3138', mist: '#F4F1E8' };

  const defs = () => `<defs>
    <linearGradient id="ct_wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9DDC2"/><stop offset="1" stop-color="#CDBB96"/></linearGradient>
    <linearGradient id="ct_wallDk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A4A4C"/><stop offset="1" stop-color="#232C2E"/></linearGradient>
    <linearGradient id="ct_floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E6B68"/><stop offset="1" stop-color="#2A302F"/></linearGradient>
    <linearGradient id="ct_floorWarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A6A54"/><stop offset="1" stop-color="#3A3024"/></linearGradient>
    <linearGradient id="ct_col" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#46201A"/><stop offset="0.35" stop-color="#7A3E2E"/><stop offset="1" stop-color="#3E1C16"/></linearGradient>
    <linearGradient id="ct_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2D88A"/><stop offset="1" stop-color="#B8903A"/></linearGradient>
    <linearGradient id="ct_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9D6D0"/><stop offset="1" stop-color="#F1EBDB"/></linearGradient>
    <linearGradient id="ct_dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6E7A92"/><stop offset="0.6" stop-color="#E2B38A"/><stop offset="1" stop-color="#F3DCB0"/></linearGradient>
    <linearGradient id="ct_water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8C0BC"/><stop offset="1" stop-color="#6E8C8A"/></linearGradient>
    <linearGradient id="ct_mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F1E8" stop-opacity="0"/><stop offset="0.5" stop-color="#F4F1E8" stop-opacity="0.85"/><stop offset="1" stop-color="#F4F1E8" stop-opacity="0"/></linearGradient>
    <radialGradient id="ct_lamp"><stop offset="0" stop-color="#FFD98A" stop-opacity="0.85"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
    <radialGradient id="ct_glow" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stop-color="#FFF0C8" stop-opacity="0.55"/><stop offset="1" stop-color="#FFF0C8" stop-opacity="0"/></radialGradient>
    <linearGradient id="ct_ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF2C8" stop-opacity="0.45"/><stop offset="1" stop-color="#FFF2C8" stop-opacity="0"/></linearGradient>
    <filter id="ct_blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="10"/></filter>
  </defs>`;

  // ---------- chi tiết kiến trúc ----------
  const dougong = (y, n = 9, col = PAL.jade) => { let s = R(0, y + 70, 1080, 26, 0, PAL.lacD, 0); for (let i = 0; i < n; i++) { const x = (i + 0.5) * 1080 / n;
    s += P(`M${x - 52},${y + 70} L${x - 52},${y + 40} L${x - 26},${y + 40} L${x - 26},${y + 18} L${x + 26},${y + 18} L${x + 26},${y + 40} L${x + 52},${y + 40} L${x + 52},${y + 70} Z`, col, 4, '#1E2A28') +
      R(x - 14, y, 28, 20, 3, PAL.gold, 3, '#5A4418') + P(`M${x - 40},${y + 52} L${x + 40},${y + 52}`, 'none', 3, PAL.gold, 'opacity="0.7"'); }
    return s + R(0, y + 92, 1080, 14, 0, PAL.gold, 0, '', 'opacity="0.85"'); };
  const coffer = (y0, y1) => { let s = R(0, y0, 1080, y1 - y0, 0, PAL.teal, 0); for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) { const x = c * 135 + 8, y = y0 + r * ((y1 - y0) / 3) + 6, w = 119, h = (y1 - y0) / 3 - 12;
    s += R(x, y, w, h, 6, PAL.jadeD, 3, '#1A2624') + C(x + w / 2, y + h / 2, Math.min(w, h) * 0.3, 'none', 3, PAL.gold, 'opacity="0.8"') + C(x + w / 2, y + h / 2, 5, PAL.gold); } return s; };
  const column = (x, y0, y1, w = 74) => R(x - w / 2, y0, w, y1 - y0, 4, 'url(#ct_col)', 4, '#2A120E') + R(x - w / 2 - 6, y0 + 40, w + 12, 18, 4, 'url(#ct_gold)', 3, '#5A4418') +
    R(x - w / 2 - 6, y1 - 70, w + 12, 18, 4, 'url(#ct_gold)', 3, '#5A4418') + P(`M${x - w / 2 - 22},${y1} L${x + w / 2 + 22},${y1} L${x + w / 2 + 10},${y1 - 26} L${x - w / 2 - 10},${y1 - 26} Z`, '#8A8478', 4, '#3A3632');
  const lantern = (x, y, t, i = 0, s = 1) => { const a = Math.sin(t * 1.3 + i) * 3;
    return G(P('M0,-120 L0,-60', 'none', 3, '#3A2A1C') + C(0, 30, 110, 'url(#ct_lamp)', 0, '', `opacity="${f3(0.55 + 0.15 * Math.sin(t * 3 + i))}"`) + R(-30, -64, 60, 12, 4, PAL.goldD, 3, '#3A2A1C') +
      E(0, 10, 44, 62, '#E8B04A', 4, '#6A4418') + [-26, -10, 10, 26].map(xx => P(`M${xx},-46 Q${xx * 1.5},10 ${xx},66`, 'none', 2, '#B8802A', 'opacity="0.8"')).join('') +
      R(-30, 66, 60, 12, 4, PAL.goldD, 3, '#3A2A1C') + P('M-6,78 L-10,130 M0,78 L0,136 M6,78 L10,130', 'none', 3, '#C9A462'), `translate(${x} ${y}) rotate(${f1(a)} 0 -120) scale(${s})`); };
  const censer = (x, y, t, s = 1) => { let smoke = ''; for (let i = 0; i < 3; i++) { const k = (t * 0.3 + i / 3) % 1;
    smoke += P(`M0,-70 q${f1(20 * Math.sin(t + i))},-60 ${f1(-10 + 20 * Math.sin(t * 0.7 + i))},-140 q-20,-50 ${f1(10 * Math.sin(t + i))},-120`, 'none', 6, '#E8E4DA', `opacity="${f3(0.35 * (1 - k))}" transform="translate(0 ${f1(-k * 60)})"`); }
    return G(smoke + E(0, -40, 60, 34, '#6E5A3A', 5, '#2A2014') + P('M-56,-46 Q0,-90 56,-46', 'none', 5, '#2A2014') + R(-70, -12, 140, 16, 4, '#5A4A30', 4, '#2A2014') + P('M-40,4 L-50,40 M40,4 L50,40 M0,4 L0,40', 'none', 7, '#4A3A24') +
      E(-56, -48, 10, 16, '#6E5A3A', 3, '#2A2014') + E(56, -48, 10, 16, '#6E5A3A', 3, '#2A2014'), `translate(${x} ${y}) scale(${s})`); };
  // tranh sơn thủy (bình phong, cuộn tranh)
  const sonThuy = (w, h, seed = 1) => { let s = R(0, 0, w, h, 0, '#EFE6D2', 0);
    const ridge = (y, amp, col, op, k) => { let d = `M0,${h}`; for (let i = 0; i <= 12; i++) { const x = i * w / 12, yy = y - Math.abs(Math.sin(i * 1.7 + seed * k)) * amp - rnd(i + seed * k) * amp * 0.4; d += ` L${f1(x)},${f1(yy)}`; } return P(d + ` L${w},${h} Z`, col, 0, '', `opacity="${op}"`); };
    s += ridge(h * 0.55, h * 0.35, '#7E9488', 0.55, 3) + R(0, h * 0.5, w, h * 0.12, 0, '#EFE6D2', 0, '', 'opacity="0.6"') + ridge(h * 0.75, h * 0.3, '#4E6A62', 0.75, 7) + ridge(h * 0.95, h * 0.2, '#2E4440', 0.85, 11);
    s += P(`M${w * 0.15},${h * 0.82} q${w * 0.08},-6 ${w * 0.16},0`, 'none', 3, '#2E4440') + C(w * 0.8, h * 0.2, Math.min(w, h) * 0.06, '#C98A6A', 0, '', 'opacity="0.7"');
    return s; };
  const screen3 = (cx, y, w, h) => { const pw = w / 3; let s = '';
    for (let i = 0; i < 3; i++) s += G(R(-8, -8, pw + 16, h + 16, 4, PAL.lacD, 5, '#1A0C08') + sonThuy(pw, h, i + 2) + R(0, 0, pw, h, 0, 'none', 3, PAL.gold), `translate(${f1(cx - w / 2 + i * pw)} ${y})`);
    return s + R(cx - w / 2 - 16, y - 30, w + 32, 26, 6, 'url(#ct_gold)', 4, '#5A4418') + R(cx - w / 2 - 16, y + h + 4, w + 32, 30, 6, PAL.lacD, 4, '#1A0C08'); };
  const rays = (t, xs, y0 = 0, len = 1300) => xs.map(([x, w, ang], i) => G(`<polygon points="${-w / 2},0 ${w / 2},0 ${w * 2},${len} ${-w * 2},${len}" fill="url(#ct_ray)" opacity="${f3(0.5 + 0.2 * Math.sin(t * 0.8 + i))}"/>`, `translate(${x} ${y0}) rotate(${ang})`)).join('');
  const dust = (t, n, seed = 3) => { let s = ''; for (let i = 0; i < n; i++) { const x = rnd(i + seed) * 1080 + Math.sin(t * 0.5 + i) * 20, y = ((rnd(i * 3 + seed) * 1400 - t * (10 + i % 5 * 4)) % 1400 + 1400) % 1400;
    s += C(x, y, 2 + i % 3, '#FFF3D0', 0, '', `opacity="${f3(0.2 + 0.3 * Math.abs(Math.sin(t + i)))}"`); } return s; };

  // ngai rồng: đặt tại (x, y) là mặt sàn trước ngai; người ngồi đặt ở y - 125*s (mặt ghế)
  function ngai(x, y, s = 1) {
    return G(P('M-190,-10 L-170,-150 L170,-150 L190,-10 Z', 'url(#ct_gold)', 6, '#5A4418') + R(-200, -14, 400, 22, 6, PAL.goldD, 5, '#3A2A10') +
      P('M-170,-150 L-170,-420 Q-170,-500 -90,-520 Q0,-560 90,-520 Q170,-500 170,-420 L170,-150 Z', 'url(#ct_gold)', 6, '#5A4418') +
      P('M-130,-170 L-130,-400 Q-120,-470 0,-480 Q120,-470 130,-400 L130,-170 Z', '#C98A3A', 4, '#6A4418') +
      C(0, -360, 70, 'none', 5, '#F2D88A') + P('M-40,-370 Q-10,-410 30,-380 Q60,-350 20,-330 Q-20,-320 -30,-350', 'none', 6, '#F2D88A') + C(0, -360, 12, '#F2D88A') +
      P('M-90,-520 Q-130,-600 -60,-590 Q-30,-560 0,-560 Q30,-560 60,-590 Q130,-600 90,-520', 'url(#ct_gold)', 5, '#5A4418') +
      [-1, 1].map(k => G(R(-28, -250, 56, 110, 14, 'url(#ct_gold)', 5, '#5A4418') + C(0, -262, 30, 'url(#ct_gold)', 5, '#5A4418') + C(-8 * k, -268, 6, '#3A2A10') + P(`M${-20 * k},-250 q${-10 * k},14 0,24`, 'none', 4, '#5A4418'), `translate(${200 * k} 0)`)).join('') +
      R(-150, -175, 300, 40, 14, '#E2C25A', 4, '#6A4418'), `translate(${x} ${y}) scale(${s})`);
  }

  // ---------- CHÁNH ĐIỆN ----------
  function chanhDien(t = 0, o = {}) {
    const gnd = o.gnd || 1235, dais = o.dais !== false;
    let s = R(0, 0, 1080, 1920, 0, 'url(#ct_wall)', 0);
    s += coffer(0, 200) + dougong(196, 8);
    s += R(0, 300, 1080, gnd - 300, 0, '#D8C8A2', 0, '', 'opacity="0.55"');
    // cửa sổ song ô trên cao, tia sáng
    [170, 910].forEach(x => { s += R(x - 80, 340, 160, 200, 8, '#F6EED8', 5, PAL.lacD); for (let i = 1; i < 5; i++) s += P(`M${x - 80 + i * 32},340 L${x - 80 + i * 32},540 M${x - 80},${340 + i * 40} L${x + 80},${340 + i * 40}`, 'none', 3, PAL.lacD, 'opacity="0.7"'); });
    s += rays(t, [[170, 90, -14], [910, 90, 14]], 380, 1100);
    // bình phong sơn thủy sau ngai
    s += screen3(540, 360, 620, 520);
    // cột, bệ
    s += column(70, 290, gnd) + column(1010, 290, gnd) + column(250, 300, gnd - 20, 60) + column(830, 300, gnd - 20, 60);
    s += R(0, gnd, 1080, 1920 - gnd, 0, 'url(#ct_floor)', 0);
    for (let i = 0; i < 6; i++) s += P(`M0,${gnd + 18 + i * i * 20} L1080,${gnd + 18 + i * i * 20}`, 'none', 3, '#1E2422', 'opacity="0.5"');
    for (let k = -5; k <= 5; k++) s += P(`M${540 + k * 70},${gnd} L${540 + k * 340},1920`, 'none', 3, '#1E2422', 'opacity="0.4"');
    if (dais) { // bệ ngai ba bậc, lan can chạm
      [[300, gnd - 300, 480], [260, gnd - 220, 560], [220, gnd - 140, 640]].forEach(([x, y, w], i) => { s += R(x, y, w, 80, 6, i === 0 ? '#B8A07A' : '#A89070', 5, '#4A3A26') + P(`M${x},${y + 14} L${x + w},${y + 14}`, 'none', 3, '#E6D2A8', 'opacity="0.7"'); });
      [[200, gnd - 140], [880, gnd - 140]].forEach(([x, y]) => { s += R(x - 6, y - 120, 12, 120, 3, '#E6DCC8', 4, '#5A5040'); });
      s += R(194, gnd - 190, 140, 16, 6, '#E6DCC8', 4, '#5A5040') + R(746, gnd - 190, 140, 16, 6, '#E6DCC8', 4, '#5A5040');
    }
    s += lantern(330, 330, t, 1, 0.9) + lantern(750, 330, t, 2, 0.9);
    s += censer(150, gnd + 10, t, 1.1) + censer(930, gnd + 10, t, 1.1);
    s += R(0, 0, 1080, 1920, 0, 'url(#ct_glow)', 0) + dust(t, 26, 5);
    return s;
  }

  // ---------- CÔNG ĐƯỜNG ----------
  const waveSun = (x, y, w, h) => { let s = R(x, y, w, h, 6, '#2F4F55', 6, PAL.lacD) + C(x + w / 2, y + h * 0.34, h * 0.16, '#D9A84A', 4, '#6A4418');
    for (let r = 0; r < 4; r++) { let d = ''; for (let i = 0; i <= 10; i++) { const xx = x + i * w / 10, yy = y + h * (0.6 + r * 0.1); d += (i ? ' Q' + f1(xx - w / 20) + ',' + f1(yy - 24) + ' ' : 'M') + f1(xx) + ',' + f1(yy); } s += P(d, 'none', 5, r % 2 ? '#7FA6A8' : '#A9C2B2'); }
    return s + R(x - 10, y - 10, w + 20, h + 20, 8, 'none', 8, PAL.gold); };
  function congDuong(t = 0, o = {}) {
    const gnd = o.gnd || 1235, bien = o.bien || 'GƯƠNG SÁNG TREO CAO', dim = o.toi ? 0.45 : 0;
    let s = R(0, 0, 1080, 1920, 0, 'url(#ct_wallDk)', 0);
    s += coffer(0, 150) + dougong(146, 8, '#4E7A6A');
    s += R(0, 250, 1080, gnd - 250, 0, '#3E4E4C', 0, '', 'opacity="0.5"');
    s += waveSun(250, 420, 580, 430);
    const bw = Math.max(440, bien.length * 30 + 120);
    s += G(R(-bw / 2, -60, bw, 120, 8, PAL.lacD, 8, '#1A0C08') + R(-bw / 2 + 12, -48, bw - 24, 96, 4, 'none', 3, PAL.gold) + T(0, 18, bien, 50, '#F2D88A'), 'translate(540 330)');
    s += column(60, 240, gnd) + column(1020, 240, gnd);
    // giá binh khí hai bên
    [[170, 1], [910, -1]].forEach(([x]) => { s += R(x - 60, gnd - 420, 120, 16, 4, PAL.lacD, 4, '#1A0C08') + R(x - 60, gnd - 120, 120, 16, 4, PAL.lacD, 4, '#1A0C08');
      for (let i = 0; i < 3; i++) { const xx = x - 40 + i * 40; s += P(`M${xx},${gnd - 60} L${xx},${gnd - 500}`, 'none', 7, '#3A2A1C') + P(`M${xx - 10},${gnd - 500} L${xx},${gnd - 560} L${xx + 10},${gnd - 500} Z`, '#C8CCD0', 3, '#4A4A4A') + R(xx - 9, gnd - 506, 18, 10, 3, '#B8352F', 0, '', 'opacity="0.8"'); } });
    s += R(0, gnd, 1080, 1920 - gnd, 0, 'url(#ct_floor)', 0);
    for (let i = 0; i < 6; i++) s += P(`M0,${gnd + 18 + i * i * 20} L1080,${gnd + 18 + i * i * 20}`, 'none', 3, '#1E2422', 'opacity="0.5"');
    s += lantern(160, 250, t, 3, 0.8) + lantern(920, 250, t, 4, 0.8);
    s += R(0, 0, 1080, 1920, 0, 'url(#ct_glow)', 0) + dust(t, 18, 9);
    if (dim) s += R(0, 0, 1080, 1920, 0, '#0A0E18', 0, '', `opacity="${dim}"`);
    return s;
  }

  // ---------- THỦY MẶC ----------
  function thuyMac(t = 0, o = {}) {
    const gnd = o.gnd || 1235, nuoc = o.nuoc !== false;
    let s = R(0, 0, 1080, 1920, 0, 'url(#ct_sky)', 0) + C(820, 360, 70, '#E2A27A', 0, '', 'opacity="0.55"');
    const peaks = (base, amp, col, op, seed, shift) => { let d = ''; for (let i = 0; i < 7; i++) { const x = -60 + i * 190 + rnd(i + seed) * 80 + shift, w = 260 + rnd(i * 3 + seed) * 220, h = amp * (0.45 + rnd(i * 7 + seed) * 0.55), tx = x + (rnd(i * 5 + seed) - 0.5) * w * 0.3;
      d += `M${f1(x - w / 2)},${base + 400} L${f1(x - w / 2)},${base} C${f1(x - w * 0.42)},${f1(base - h * 0.55)} ${f1(tx - w * 0.22)},${f1(base - h)} ${f1(tx)},${f1(base - h)} C${f1(tx + w * 0.2)},${f1(base - h)} ${f1(x + w * 0.4)},${f1(base - h * 0.5)} ${f1(x + w / 2)},${base} L${f1(x + w / 2)},${base + 400} Z `; }
      return P(d, col, 0, '', `opacity="${op}"`); };
    s += peaks(760, 420, '#9AAEA4', 0.6, 1, Math.sin(t * 0.05) * 10) + R(-50, 700, 1180, 160, 0, 'url(#ct_mist)', 0);
    s += peaks(900, 380, '#6E8A80', 0.8, 4, 0) + R(-50, 860, 1180, 160, 0, 'url(#ct_mist)', 0);
    s += peaks(1060, 300, '#3E5A54', 0.92, 9, 0);
    for (let i = 0; i < 5; i++) { const x = ((rnd(i) * 1300 + t * (14 + i * 3)) % 1400) - 160, y = 300 + rnd(i * 3) * 300; s += E(x, y, 140, 26, '#FFFFFF', 0, '', 'opacity="0.45" filter="url(#ct_blur)"'); }
    for (let i = 0; i < 3; i++) { const x = ((t * 30 + i * 90) % 1300) - 100, y = 420 + i * 22 + Math.sin(t * 3 + i) * 6; s += P(`M${f1(x - 14)},${f1(y)} q7,-8 14,0 q7,-8 14,0`, 'none', 3, '#2B3138'); }
    if (nuoc) { s += R(0, 1060, 1080, 860, 0, 'url(#ct_water)', 0); for (let i = 0; i < 12; i++) s += P(`M${f1(((i * 137 + t * 24) % 1200) - 60)},${1090 + i * 60} l${70 + i * 6},0`, 'none', 4, '#E4EEEA', 'opacity="0.55"');
      s += G(P('M-60,0 Q0,22 60,0 L50,-10 L-50,-10 Z', '#3A2E24', 0) + P('M0,-10 L0,-70 L30,-20 Z', '#EFE6D2', 2, '#3A2E24'), `translate(${f1(200 + Math.sin(t * 0.2) * 40)} 1110) scale(0.8)`, 'opacity="0.7"'); }
    else s += R(0, gnd, 1080, 1920 - gnd, 0, '#A89A78', 0);
    return s;
  }

  // ---------- PHỐ KHAI PHONG ----------
  const curvedRoof = (x, y, w, col = '#3E4E58', ridge = '#2A363E') => P(`M${x - w / 2 - 40},${y} Q${x - w / 2},${y - 10} ${x - w / 2 + 30},${y - 60} L${x + w / 2 - 30},${y - 60} Q${x + w / 2},${y - 10} ${x + w / 2 + 40},${y} Q${x},${y + 16} ${x - w / 2 - 40},${y} Z`, col, 4, '#1E2A30') +
    R(x - w / 2 + 20, y - 74, w - 40, 16, 6, ridge, 3, '#1E2A30') + P(`M${x - w / 2 - 40},${y} q-14,-20 -6,-34 M${x + w / 2 + 40},${y} q14,-20 6,-34`, 'none', 5, '#1E2A30');
  const shop = (x, y, w, h, i, t) => R(x - w / 2, y - h, w, h, 0, i % 2 ? '#D8C49A' : '#CBB78E', 4, '#3A2E24') + R(x - w / 2 + 20, y - h + 40, w - 40, h - 40, 0, '#6A4A30', 3, '#3A2E24') +
    curvedRoof(x, y - h, w, i % 3 ? '#4E5E68' : '#5E6E60') + G(R(-24, 0, 48, 150, 4, i % 2 ? '#F2E6C4' : '#E8C46A', 3, '#3A2E24') + T(0, 40, ['TRÀ', 'RƯỢU', 'VẢI', 'GẠO', 'THUỐC'][i % 5].split('').join(''), 22, '#3A2A1C', { font: "'Be Vietnam Pro',sans-serif", w: 800 }),
      `translate(${x + w / 2 - 50} ${y - h + 10}) rotate(${f1(Math.sin(t * 1.5 + i) * 3)} 0 0)`);
  function phoKinh(t = 0, o = {}) {
    const gnd = o.gnd || 1235;
    let s = R(0, 0, 1080, 1920, 0, 'url(#ct_sky)', 0);
    s += P('M-40,700 Q200,560 420,660 Q700,520 1120,640 L1120,900 L-40,900 Z', '#B4C2B8', 0, '', 'opacity="0.7"');
    // tường thành, lầu xa
    s += R(0, 760, 1080, 120, 0, '#9A9284', 3, '#4A4238') + curvedRoof(540, 700, 260, '#4E5E58') + R(440, 700, 200, 60, 0, '#8A3A2E', 3, '#3A1E14', 'opacity="0.85"');
    s += R(0, 860, 1080, gnd - 860, 0, '#D8CCAE', 0);
    [[120, 0], [360, 1], [620, 2], [880, 3]].forEach(([x, i]) => { s += shop(x, gnd - 20, 220, 300, i, t); });
    for (let i = 0; i < 6; i++) s += lantern(60 + i * 190, 880, t, i + 5, 0.55);
    s += R(0, gnd, 1080, 1920 - gnd, 0, '#B9A884', 0) + P(`M0,${gnd} L1080,${gnd}`, 'none', 5, '#6A5A40');
    for (let i = 0; i < 8; i++) s += R(i * 140 + 20, gnd + 30 + (i % 2) * 40, 100, 20, 6, '#A89874', 0, '', 'opacity="0.6"');
    return s + R(0, 0, 1080, 1920, 0, 'url(#ct_glow)', 0);
  }

  // ---------- LÀNG QUÊ ----------
  const willow = (x, y, h, t, i = 0) => { let s = P(`M${x - 18},${y} Q${x - 26},${y - h * 0.45} ${x - 4},${y - h * 0.8} L${x + 8},${y - h * 0.8} Q${x - 6},${y - h * 0.45} ${x + 14},${y} Z`, '#4A3A2A', 3, '#2A2018');
    s += E(x, y - h * 0.82, h * 0.34, h * 0.16, '#5E8A50', 0) + E(x - h * 0.12, y - h * 0.9, h * 0.22, h * 0.11, '#6E9A5A', 0) + E(x + h * 0.14, y - h * 0.86, h * 0.2, h * 0.1, '#7AA866', 0);
    for (let k = 0; k < 14; k++) { const sx = x - h * 0.3 + k * h * 0.6 / 13, sy = y - h * 0.8 + Math.abs(k - 6.5) * 4, L = h * (0.35 + rnd(k + i * 7) * 0.25), sw = Math.sin(t * 1.2 + k * 0.6 + i) * 8;
      s += P(`M${f1(sx)},${f1(sy)} Q${f1(sx + sw * 0.5)},${f1(sy + L * 0.5)} ${f1(sx + sw)},${f1(sy + L)}`, 'none', 4, k % 2 ? '#6E9A5A' : '#86B06E', 'opacity="0.9"'); }
    return s; };
  const house = (x, y, s = 1) => G(R(-170, -150, 340, 150, 0, '#E2D4B4', 5, '#3A2E24') + R(-40, -110, 80, 110, 0, '#5A4430', 4, '#3A2E24') + R(70, -110, 70, 50, 0, '#3A4448', 4, '#3A2E24') +
    curvedRoof(0, -150, 340, '#4E5E58'), `translate(${x} ${y}) scale(${s})`);
  function langQue(t = 0, o = {}) {
    const gnd = o.gnd || 1235;
    let s = R(0, 0, 1080, 1920, 0, o.chieu ? 'url(#ct_dusk)' : 'url(#ct_sky)', 0);
    s += P('M-40,860 Q180,640 420,780 Q660,600 900,760 Q1000,700 1120,740 L1120,1000 L-40,1000 Z', '#9AAEA4', 0, '', 'opacity="0.75"') + R(-40, 820, 1160, 120, 0, 'url(#ct_mist)', 0);
    s += R(0, 940, 1080, gnd - 940, 0, '#B8C48E', 0); for (let i = 0; i < 8; i++) s += P(`M0,${960 + i * 36} L1080,${950 + i * 38}`, 'none', 3, '#9AAA72', 'opacity="0.6"');
    s += house(760, gnd - 30, 1.05) + willow(160, gnd, 520, t, 1) + willow(980, gnd - 40, 420, t, 2);
    return s + R(0, gnd, 1080, 1920 - gnd, 0, '#9A8A64', 0) + R(0, 0, 1080, 1920, 0, 'url(#ct_glow)', 0);
  }

  BLS.canh = { defs, chanhDien, ngai, congDuong, thuyMac, phoKinh, langQue, lantern, censer, column, screen3, PAL };
})(typeof window !== 'undefined' ? window : this);
