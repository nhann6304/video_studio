// canh-2.js · cảnh câu 9–18 (1951 dép cao su → con suối → miền Nam → lần gặp Bác cuối → ông mất)

// ======================== đồ vẽ ========================
const trunk = (x, y0, y1, w, col = '#5A4632') => P(`M${f1(x - w / 2)},${f1(y1)} Q${f1(x - w / 2 - 6)},${f1((y0 + y1) / 2)} ${f1(x - w * 0.4)},${f1(y0)} L${f1(x + w * 0.4)},${f1(y0)} Q${f1(x + w / 2 + 6)},${f1((y0 + y1) / 2)} ${f1(x + w / 2)},${f1(y1)} Z`, col, 5, '#2A1E14') +
  P(`M${f1(x - w * 0.15)},${f1(y0 + 40)} L${f1(x - w * 0.12)},${f1(y1 - 30)}`, 'none', 4, '#3A2A1C', 'opacity="0.5"');
const canopy = (x, y, r, col = '#3E5A34') => C(x - r * 0.5, y + r * 0.1, r * 0.7, col, 5, '#22341E') + C(x + r * 0.45, y + r * 0.15, r * 0.75, col, 5, '#22341E') + C(x, y - r * 0.3, r * 0.8, col, 5, '#22341E') + C(x - r * 0.1, y - r * 0.35, r * 0.4, '#5E7A4A', 0, '', 'opacity="0.6"');
const fern = (x, y, s = 1, col = '#4E7A3E') => G([-70, -35, 0, 35, 70].map(a => P('M0,0 Q30,-60 20,-150 Q-10,-80 0,0 Z', col, 3, '#22341E', `transform="rotate(${a})"`)).join(''), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const rock = (x, y, w, h, moss = true) => E(x, y, w, h, '#7A8478', 6, '#2E3430') + E(x - w * 0.25, y - h * 0.35, w * 0.5, h * 0.35, '#929C8E', 0, '', 'opacity="0.7"') + (moss ? P(`M${f1(x - w * 0.8)},${f1(y - h * 0.4)} Q${f1(x)},${f1(y - h * 1.15)} ${f1(x + w * 0.75)},${f1(y - h * 0.5)} Q${f1(x)},${f1(y - h * 0.8)} ${f1(x - w * 0.8)},${f1(y - h * 0.4)} Z`, '#5E7E46', 0, '', 'opacity="0.85"') : '');
const flowLines = (t, y0, y1, n = 18, col = '#E6F0F0') => { let s = ''; for (let i = 0; i < n; i++) { const k = ((t * 0.5 + i / n) % 1), y = lerp(y0, y1, (i * 0.37) % 1), x = -200 + 1480 * k;
  s += P(`M${f1(x)},${f1(y)} q40,-10 80,0 q40,10 80,0`, 'none', 4, col, `opacity="${f3(0.6 * Math.sin(k * Math.PI))}"`); } return s; };
const streamBg = (t, o = {}) => {
  let s = R(0, 0, W, H, 0, 'url(#forest)', 0);
  s += [[60, 900, 70], [250, 820, 50], [880, 880, 80], [1030, 860, 60], [600, 760, 40]].map(([x, y, w]) => trunk(x, -50, y, w, '#4A3A2A')).join('');
  s += canopy(150, 120, 230) + canopy(540, 60, 260, '#46603A') + canopy(950, 140, 240);
  s += R(0, 840, W, 1080, 0, '#5E6E4A', 0) + P('M-40,900 Q300,860 540,900 Q800,940 1120,890 L1120,1920 L-40,1920 Z', 'url(#water)', 0);
  s += flowLines(t, 930, 1900, 26);
  s += rock(120, 960, 150, 60) + rock(980, 940, 130, 50) + fern(40, 900, 1.0) + fern(1060, 880, 1.1);
  return s;
};
const jeep = (x, y, s = 1, lights = 0) => G(
  (lights > 0 ? P('M-250,-60 L-700,-140 L-700,40 Z', '#FFF0B8', 0, '', `opacity="${f3(0.35 * lights)}"`) : '') +
  P('M-240,-20 L-240,-90 L-150,-100 L-110,-170 L120,-170 L140,-100 L230,-96 L240,-20 Z', '#5E6A44', 6) + P('M-100,-166 L-70,-230 L130,-230 L130,-170 Z', '#7A7A5E', 6) +
  R(-70, -158, 80, 54, 6, '#9EB8C2', 4) + R(30, -158, 80, 54, 6, '#9EB8C2', 4) + P('M-240,-60 L240,-58', 'none', 4, '#3E4630') + C(-236, -66, 12, lights > 0 ? '#FFF6C8' : '#D9D2B8', 4) +
  [-150, 150].map(cx => C(cx, -20, 52, '#2A2622', 6) + C(cx, -20, 22, '#7A7468', 4)).join(''), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const clock = (x, y, r, hh, mm) => { const ah = ((hh % 12) + mm / 60) * 30, am = mm * 6;
  return G(C(0, 0, r + 18, 'url(#wood)', 6, '#2A1A10') + C(0, 0, r, '#FBF6EA', 5) + [...Array(12)].map((_, i) => P(`M0,${f1(-r * 0.86)} L0,${f1(-r * (i % 3 ? 0.78 : 0.7))}`, 'none', i % 3 ? 4 : 8, INK, `transform="rotate(${i * 30})"`)).join('') +
    P(`M0,0 L0,${f1(-r * 0.5)}`, 'none', 12, INK, `transform="rotate(${f1(ah)})"`) + P(`M0,0 L0,${f1(-r * 0.75)}`, 'none', 7, INK, `transform="rotate(${f1(am)})"`) + C(0, 0, 10, INK, 0), `translate(${f1(x)} ${f1(y)})`); };
const MY = { gioi: 'nam', da: 'trang_hong', mat: 'vuong', eyes: 'hanh', brows: 'day', nose: 'moc', toc: 'ngan', mauToc: '#7A5A3A', mu: 'mu_cat', mauMu: '#4E5A36', ao: 'kaki', mauAo: '#5A6A3E', quan: '#4A5634', chan: 'giay' };
const LINH51 = { gioi: 'nam', da: 'ngam', mat: 'trai_xoan', eyes: 'hanh', brows: 'day', nose: 'moc', toc: 'ngan', mu: 'mu_cat', mauMu: '#A79A68', ao: 'kaki', mauAo: '#8E8256', quan: '#6E6444', chan: 'dep' };
const CANBO = { gioi: 'nam', da: 'sang', mat: 'bau', eyes: 'hanh', brows: 'day', nose: 'tron', toc: 'ngoi_lech', mauToc: '#1E1612', ao: 'kaki', mauAo: '#7A7048', quan: '#5A5434', chan: 'giay' };
const walkBob = (t, ph = 0) => -Math.abs(Math.sin(t * 6 + ph)) * 12;

// ======================== 9 · 1951: dép cao su như lính ========================
const sRung = (t) => {
  const i = 9, k = pr(t, cs(i), ce(i)), zk = eio(pr(t, at(i, 0.55), at(i, 0.75))) * (1 - eio(pr(t, at(i, 0.92), ce(i) + 0.3)));
  let s = R(0, 0, W, H, 0, 'url(#forest)', 0);
  for (let j = 0; j < 7; j++) s += P(`M${f1(120 + j * 150)},0 L${f1(40 + j * 150)},1300 L${f1(110 + j * 150)},1300 L${f1(170 + j * 150)},0 Z`, '#FFF3D0', 0, '', 'opacity="0.07"');
  s += [[40, 1200, 90], [300, 1150, 60], [760, 1180, 70], [1010, 1220, 100]].map(([x, y, w]) => trunk(x - 40 * k, -50, y, w)).join('') + canopy(200, 100, 260) + canopy(820, 80, 280, '#46603A');
  s += R(0, 1150, W, 770, 0, '#5E5236', 0) + P('M-40,1260 Q540,1190 1120,1250 L1120,1520 Q540,1470 -40,1530 Z', '#8A7650', 0) + fern(60 - 30 * k, 1250, 1.2) + fern(1020 - 30 * k, 1240, 1.1);
  let grp = '';
  [[120, 0], [330, 1], [760, 3], [960, 4]].forEach(([x, j]) => { grp += ng('', x - 80 * k, 1470 + walkBob(t, j), 600, Object.assign({}, LINH51, { mauAo: ['#8E8256', '#7E7448', '#968A5E', '#857A50', '#8A7E52'][j], expr: 'neutral' }), 30 + j); });
  grp += nv('nct', 545 - 80 * k, 1500 + walkBob(t, 2), 640, { ao: 'bo_doi_1951', expr: 'cuoi', gay: 1 }, 4);
  s += zoomAt(grp, lerp(540, 470, zk), lerp(900, 1460, zk), lerp(1, 2.6, zk), 540, lerp(900, 1000, zk));
  s += smallChip(540, 640, 'DÉP CAO SU NHƯ LÍNH', popS(t, at(i, 0.7), 0.4) * (1 - pr(t, at(i, 0.92), ce(i))), 34);
  s += CHIP('1951 · CHỦ NHIỆM TỔNG CỤC CHÍNH TRỊ', popS(t, cs(i) + 0.2, 0.4) * (1 - pr(t, at(i, 0.5), at(i, 0.55))), 120) + CHIP('CHIẾN DỊCH HOÀNG HOA THÁM', popS(t, at(i, 0.56), 0.4), 120);
  return s;
};

// ======================== 10 · con suối: "Cậu nào cõng tớ qua suối tí?" ========================
const sSuoi1 = (t) => {
  const i = 10, p2 = at(i, 0.66), st = eo(pr(t, p2, p2 + 1.0));
  let s = streamBg(t) + rock(300, 1430, 260, 90);
  s += ng('', 300, 1420, 760, Object.assign({}, CANBO, { pose: 'hip', expr: t < p2 ? 'neutral' : 'surprised', talking: t < p2 ? 1 : 0, look: [0.7, 0] }), 12);
  s += ng('', 990, 1520, 600, Object.assign({}, LINH51, { expr: 'neutral', look: [-0.8, 0] }), 31) + ng('', 860, 1500, 560, Object.assign({}, LINH51, { mauAo: '#7E7448', expr: 'neutral', look: [-0.8, 0] }), 32);
  s += nv('nct', lerp(780, 650, st), 1560, 680, { ao: 'bo_doi_1951', gay: 1, expr: t < p2 ? 'mim' : 'cuoi', pose: t < p2 ? 'dung' : 'noi', flip: true, talking: t > p2 + 0.4 ? 1 : 0, look: [-0.8, 0] }, 4);
  s += R(0, 1560, W, 360, 0, '#4E7684', 0, '', 'opacity="0.45"') + ripples(650, 1570, 120, t);
  return s;
};

// ======================== 11 · giữa suối: "Lính tráng cõng nhau thì có làm sao!" ========================
// cõng người (nhìn nghiêng, NV.cong): ông khom đi sang phải, người cán bộ ôm cổ trên lưng, mặt ló sau gáy ông; gối gập ngang hông, cẳng chân thòng trên mặt nước.
// st: { expr, talking (ông); rexpr 'cuoi' | 'lo' | 'buon', rtalking, pale (người trên lưng); wig: độ lắc (độ) }
const carryGroup = (t, cx, cy, h, st = {}) => {
  const L = BLS.song(NOW, 4), L2 = BLS.song(NOW, 12);
  const o = { expr: st.expr || 'cuoi', talk: st.talking ? BLS.noi(NOW, 4) : 0, blink: L.blink ? 1 : 0, tilt: L.tilt * 0.4,
    rexpr: st.rexpr || 'cuoi', rtalk: st.rtalking ? BLS.noi(NOW, 12) : 0, rblink: L2.blink ? 1 : 0, pale: !!st.pale, wig: st.wig || 0, step: (t * 0.7) % 1 };
  return BLS.place(NV.cong(o), { x: cx, y: cy + Math.sin(t * 4.4) * 4, h });
};
const sSuoi2 = (t) => {
  const i = 11, pA = at(i, 0.42), pB = at(i, 0.76), afterName = t > at(i, 0.18);
  const cx = 540, cy = 1300, h = 960, u = h / 5.2, wl = cy - 0.9 * u;
  const wig = t > pA && t < pB ? Math.sin(t * 16) * 6 * (1 - pr(t, pB - 1.2, pB)) : 0;
  let s = streamBg(t) + rock(880, 1180, 200, 70) + rock(150, 1200, 180, 60);
  s += carryGroup(t, cx, cy, h, { wig, pale: afterName, rexpr: afterName ? (t < pB ? 'lo' : 'buon') : 'cuoi', rtalking: t > at(i, 0.26) && t < pA,
    expr: t < pA ? 'noi' : t < pB ? 'cuoi' : 'cuoi_lon', talking: t < at(i, 0.18) || t > pB });
  if (afterName) s += G(P('M0,-22 Q14,0 0,12 Q-14,0 0,-22 Z', '#BFE0F2', 4, INK), `translate(${f1(cx - 0.05 * u)} ${f1(cy - 4.9 * u + 30 * ((t * 1.6) % 1))})`, op(1 - (t * 1.6) % 1));
  s += R(0, wl, W, 2000, 0, '#4E7684', 0, '', 'opacity="0.62"') + P(`M-20,${f1(wl)} Q540,${f1(wl - 14)} 1100,${f1(wl)}`, 'none', 5, '#EAF2F2', 'opacity="0.7"');
  s += ripples(cx, wl + 4, 260, t) + ripples(cx, wl + 4, 180, t + 0.5);
  if (wig) for (let k = 0; k < 6; k++) s += C(cx + Math.sin(k * 2 + t * 9) * 220, wl - 10 - Math.abs(Math.sin(t * 8 + k)) * 60, 8, '#EAF2F2', 0, '', 'opacity="0.8"');
  return s + (FLASH ? '' : CHIP('THEO LỜI KỂ NHÀ THƠ HOÀNG CẦM', popS(t, cs(i) + 0.3, 0.4), 120));
};
let FLASH = false;
const flashSuoi = (tt) => { FLASH = true; try { return sSuoi2(tt); } finally { FLASH = false; } };

// ======================== 12 · 1959: cậu bé cày thuê năm nào được phong Đại tướng ========================
// cầu vai vàng phóng to, 4 sao hiện lần lượt
const boardStars = (x, y, s, t0, t) => G(P('M-260,-60 L240,-70 Q300,-60 300,0 Q300,60 240,70 L-260,60 Z', '#E2B64A', 8, '#6B4A12') + P('M-250,-40 L250,-46', 'none', 4, '#F7DE8E', 'opacity="0.8"') + C(250, 0, 16, '#B98B2B', 5, '#6B4A12') +
  [-170, -60, 50, 160].map((cx, j) => { const k = popS(t, t0 + j * 0.32, 0.35); return k > 0 ? G(star(0, 0, 40, '#FFF2C4', 5), `translate(${cx} 0) scale(${f3(k)})`) : ''; }).join(''), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const sPhong = (t) => {
  const i = 12, p2 = at(i, 0.36), kx = eio(pr(t, p2 - 0.35, p2 + 0.35));
  let s = '';
  if (kx < 1) {   // ký ức: cậu bé cày thuê (tông nâu vàng như ảnh cũ)
    const bx = lerp(380, 300, pr(t, cs(i), p2 + 0.4));
    let a = R(0, 0, W, H, 0, '#E9D3A6', 0) + C(800, 520, 520, 'url(#sunGlow)', 0) + hills(760, '#C9AE7E', 40, 4) + R(0, 790, W, 1130, 0, '#B8935E', 0) +
      [0, 1, 2, 3, 4, 5].map(k => P(`M-20,${f1(860 + k * k * 30)} Q540,${f1(840 + k * k * 30)} 1100,${f1(860 + k * k * 30)}`, 'none', 5 + k, '#9A7A4C', 'opacity="0.7"')).join('');
    a += buffalo(bx, 1290, 1.25, t) + P(`M${f1(bx + 30)},1160 L${f1(bx + 420)},1290 L${f1(bx + 470)},1350`, 'none', 14, '#6E5034') + P(`M${f1(bx + 470)},1350 L${f1(bx + 420)},1420`, 'none', 12, '#5A3E26');
    a += nv('nct', bx + 560, 1560, 700, { ao: 'ao_nau', gay: 1, expr: 'nghiem' }, 4) + R(0, 1440, W, 480, 0, '#8A6A40', 0, '', 'opacity="0.5"') + R(0, 0, W, H, 0, '#C9A06A', 0, '', 'opacity="0.2"');
    s += G(a, '', op(1 - kx));
  }
  if (kx > 0) {   // 1959: Đại tướng, vị đại tướng thứ hai
    const z = lerp(1.0, 1.05, pr(t, p2, ce(i) + 0.3));
    let b = R(0, 0, W, H, 0, 'url(#hall)', 0) + C(540, 700, 700, 'url(#warmGlow)', 0) + dust(t, 30, 5);
    b += G(nv('nct', 0, 0, 1240, { ao: 'dai_tuong', expr: t > at(i, 0.66) ? 'cuoi' : 'mim', look: [0, -0.1] }, 4), `translate(540 1760) scale(${f3(z)})`);
    b += boardStars(540, 470, 0.95, at(i, 0.42), t);
    s += G(b, '', op(kx));
  }
  return s + CHIP('31/8/1959 · PHONG ĐẠI TƯỚNG', popS(t, p2 + 0.2, 0.4), 120);
};

// ======================== 13 · miền Nam: "nắm thắt lưng địch mà đánh" ========================
const sMienNam = (t) => {
  const i = 13, p2 = at(i, 0.48);
  if (t < p2) {
    let s = R(0, 0, W, H, 0, 'url(#forest)', 0) + P('M-40,560 L540,260 L1120,560 Z', '#8E7A4E', 8, '#3A2A1C') + [0.3, 0.6].map(k => P(`M${f1(-40 + 580 * k)},${f1(560 - 300 * k)} L${f1(1120 - 580 * k)},${f1(560 - 300 * k)}`, 'none', 4, '#6E5A34')).join('');
    s += R(0, 560, W, 1360, 0, '#5E5236', 0) + trunk(120, 540, 1300, 40, '#6E5034') + trunk(960, 540, 1300, 40, '#6E5034');
    s += nv('nct', 560, 1480, 860, { ao: 'mien_nam', pose: 'so', expr: 'noi', talking: 1 }, 4);
    s += ng('', 200, 1560, 640, Object.assign({}, LINH51, { mu: null, mauAo: '#6E6A48', expr: 'serious', look: [0.8, 0] }), 33) + ng('', 920, 1580, 620, Object.assign({}, DK[1], { expr: 'serious', look: [-0.8, 0] }), 34);
    s += R(140, 1340, 800, 70, 8, 'url(#wood)', 6, '#2A1A10');
    return s + woodTag(540, 330, 'NẮM THẮT LƯNG ĐỊCH MÀ ĐÁNH', popS(t, at(i, 0.25), 0.45), 50);
  }
  const k = pr(t, p2, ce(i));
  let s = R(0, 0, W, H, 0, 'url(#skyDay)', 0) + R(0, 700, W, 1220, 0, '#6E7A4E', 0);
  for (let r = 0; r < 5; r++) { const sc = lerp(0.4, 1.3, r / 4), y = lerp(760, 1500, (r / 4) ** 1.4);
    for (let j = -3; j <= 3; j++) { const x = 540 + j * 300 * sc + (r % 2) * 150 * sc; s += trunk(x, y - 900 * sc, y, 34 * sc, '#8A7E6E') + P(`M${f1(x - 12 * sc)},${f1(y - 300 * sc)} l${f1(24 * sc)},${f1(14 * sc)}`, 'none', 3 * sc, '#5A4E40'); }
    s += P(`M-40,${f1(y - 900 * sc)} L1120,${f1(y - 900 * sc)} L1120,${f1(y - 820 * sc)} Q540,${f1(y - 760 * sc)} -40,${f1(y - 820 * sc)} Z`, '#4E6E3E', 0, '', 'opacity="0.85"'); }
  s += ng('', 820, 1420, 520, Object.assign({}, MY, { expr: 'worried', look: [-0.6, 0] }), 40) + ng('', 970, 1450, 540, Object.assign({}, MY, { expr: 'surprised', look: [-0.8, 0], mauToc: '#3A2A1C' }), 41);
  s += ng('', 300, 1520, 560, Object.assign({}, LINH51, { mu: 'mu_cat', mauMu: '#6E6A48', mauAo: '#5E5A3E', expr: 'determined', look: [0.8, 0], pose: 'stand' }), 42);
  s += ng('', 520, 1560, 540, Object.assign({}, DK[0], { mauAo: '#24201C', expr: 'determined', look: [0.8, 0] }), 43) + ng('', 160, 1580, 520, Object.assign({}, DK[1], { expr: 'determined', look: [0.8, 0] }), 44);
  s += P('M600,1300 L760,1300', 'none', 6, '#F2C84B', 'stroke-dasharray="14 12"') + smallChip(680, 1250, 'ÁP SÁT', popS(t, p2 + 0.5, 0.4), 30);
  const a = t * 1.1, px = 540 + Math.cos(a) * 340, py = 330 + Math.sin(a) * 90;
  s += G(jet(0, 0, 0.7), `translate(${f1(px)} ${f1(py)}) scale(${Math.sin(a) > 0 ? -1 : 1} 1)`) + mark(px, py - 110, '?', popS(t, p2 + 1.2, 0.4), 110);
  return s + CHIP('MÁY BAY MỸ KHÔNG DÁM BẮN', popS(t, at(i, 0.75), 0.4), 120);
};

// ======================== 14 · 5/7/1967: Bác mời cơm tiễn ông ========================
const nhaSan = (t, night = false) => {
  let s = R(0, 0, W, H, 0, night ? '#2A2018' : '#7A5A3A', 0);
  for (let k = 0; k < 14; k++) s += R(k * 80, 0, 80, 1300, 0, k % 2 ? '#86664A' : '#7A5A3E', 0, '', night ? 'opacity="0.55"' : '');
  s += R(600, 300, 360, 380, 6, night ? '#1E2A3A' : '#9CC08E', 10, '#4E3320') + (night ? '' : bamboo(700, 690, 300, '#46603A', 0.6) + bamboo(870, 690, 330, '#3E5A34', 0.7)) + P('M780,300 L780,680 M600,490 L960,490', 'none', 8, '#4E3320');
  s += R(120, 340, 300, 360, 6, '#5A3E26', 8, '#2A1A10') + [440, 540, 640].map(y => R(130, y, 280, 14, 2, '#3A2A1C', 0)).join('') + [0, 1, 2, 3, 4, 5].map(j => R(150 + j * 42, 380 + (j % 2) * 10, 30, 56, 3, ['#8A3A2A', '#2E4A6E', '#C9A45C', '#3E6E4A', '#6E4A2E', '#4A3A6E'][j], 3, '#1E130D')).join('');
  s += R(0, 1300, W, 620, 0, '#5A3E26', 0) + [1340, 1420, 1520, 1650].map(y => P(`M0,${y} L1080,${y}`, 'none', 4, '#3A2A1C', 'opacity="0.5"')).join('');
  return s;
};
const bowl = (x, y, s = 1, food = '#F4EEDD') => G(E(0, 0, 70, 22, '#F2E6C8', 5) + E(0, -4, 58, 14, food, 3) + P('M-70,0 Q-62,46 0,50 Q62,46 70,0', '#E8DCC0', 5), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const sCom = (t) => {
  const i = 14, p2 = at(i, 0.6);
  let s = nhaSan(t);
  s += nv('bac', 330, 1560, 880, { expr: t < p2 ? 'mim' : 'cuoi', look: [0.7, 0], talking: t > at(i, 0.35) && t < p2 ? 1 : 0 }, 7);
  s += nv('nct', 760, 1560, 900, { ao: 'dai_tuong', expr: t < p2 ? 'mim' : 'noi', look: [-0.7, 0], talking: t > p2 ? 1 : 0 }, 4);
  s += R(60, 1250, 960, 90, 10, 'url(#wood)', 7, '#2A1A10') + R(110, 1340, 40, 260, 4, '#4E3320', 5) + R(930, 1340, 40, 260, 4, '#4E3320', 5);
  s += bowl(300, 1236) + bowl(780, 1236) + bowl(540, 1226, 1.4, '#E7D9A8') + bowl(430, 1240, 0.9, '#7A9A4E') + bowl(650, 1240, 0.9, '#C98A5A') + P('M320,1200 L420,1180 M330,1210 L428,1192', 'none', 4, '#8A6A3E');
  return s + CHIP('5/7/1967', popS(t, cs(i) + 0.4, 0.4), 120);
};

// ======================== 15 · tiễn ra giàn nho, đứng lại rất lâu ========================
const trellis = (t) => { let s = '';
  [140, 540, 940].forEach(x => s += R(x - 14, 520, 28, 900, 4, '#6E5034', 5));
  s += R(80, 500, 920, 30, 6, '#6E5034', 5) + [200, 340, 480, 620, 760, 900].map(x => P(`M${x},500 L${x - 40},560`, 'none', 6, '#5A3E26')).join('');
  for (let k = 0; k < 26; k++) { const x = 70 + (k * 137) % 950, y = 470 + (k * 53) % 110; s += E(x, y, 60, 34, k % 3 ? '#5E8A4A' : '#4E7A3E', 4, '#2E4224', `transform="rotate(${(k * 37) % 60 - 30} ${x} ${y})"`); }
  [[260, 600], [620, 610], [860, 590]].forEach(([x, y]) => { for (let r = 0; r < 4; r++) for (let c = 0; c <= 3 - r; c++) s += C(x - (3 - r) * 11 + c * 22, y + r * 20, 11, '#5A4A7A', 3, '#2E2440'); });
  return s; };
const sNho = (t) => {
  const i = 15, k = pr(t, cs(i), ce(i)), z = lerp(1.25, 1.0, eio(k)), wk = eio(pr(t, at(i, 0.45), ce(i) + 0.3));
  let s = R(0, 0, W, H, 0, 'url(#skyDay)', 0) + hills(760, '#9AAAB8', 40, 2);
  s += G(P('M-200,-260 L0,-420 L200,-260 Z', '#7A5A3A', 6) + R(-220, -260, 440, 200, 4, '#9A7A54', 6) + R(-200, -60, 20, 180, 2, '#5A3E26', 4) + R(180, -60, 20, 180, 2, '#5A3E26', 4) + R(-40, -60, 20, 180, 2, '#5A3E26', 4), 'translate(820 900) scale(1.3)');
  s += R(0, 1100, W, 820, 0, '#7E8A5A', 0) + P('M380,1100 L700,1100 L900,1920 L180,1920 Z', '#B9A47A', 0) + trellis(t);
  s += nv('bac', 380, 1500, 760, { pose: 'sau_lung', expr: 'mim', look: [0.6 + 0.3 * wk, 0], talking: t < at(i, 0.45) ? 1 : 0 }, 7);
  s += nv('nct', lerp(700, 1180, wk), 1520 - 60 * wk, lerp(780, 600, wk), { ao: 'dai_tuong', expr: 'mim', back: wk > 0.15, look: [-0.6, 0] }, 4);
  return zoomAt(s, 540, 1100, z, 540, 1100);
};

// ======================== 16 · tối ấy quay lại; lần cuối ========================
const doorClose = (k) => k <= 0 ? '' : R(-560 + 1100 * eio(k) * 0.5, 0, 560, H, 0, 'url(#wood)', 8, '#1A100A') + R(1080 - 1100 * eio(k) * 0.5, 0, 560, H, 0, 'url(#wood)', 8, '#1A100A') +
  P(`M${f1(-560 + 550 * eio(k) + 400)},400 L${f1(-560 + 550 * eio(k) + 400)},1500`, 'none', 6, '#C9A45C', 'opacity="0.5"');
const sDem = (t) => {
  const i = 16, p2 = at(i, 0.8);
  let s = R(0, 0, W, H, 0, 'url(#skyNight)', 0) + C(860, 260, 160, 'url(#moonGlow)', 0) + C(860, 260, 46, '#F3E6BC', 0);
  for (let k = 0; k < 24; k++) s += C((k * 97.3) % 1080, 40 + (k * 151.7) % 600, 2.5, '#FFF6D8', 0, '', `opacity="${f3(0.3 + 0.3 * Math.sin(t * 2 + k))}"`);
  s += G(P('M-300,-300 L0,-470 L300,-300 Z', '#3A2A1E', 6) + R(-320, -300, 640, 300, 4, '#4E3A28', 6) + R(-200, -240, 160, 120, 4, '#F2C86A', 5) + R(60, -240, 160, 120, 4, '#F2C86A', 5) + C(-120, -180, 160, 'url(#lampGlow)', 0) + C(140, -180, 160, 'url(#lampGlow)', 0), 'translate(540 900) scale(1.4)');
  s += R(0, 1100, W, 820, 0, '#23201C', 0) + C(400, 1250, 380, 'url(#warmGlow)', 0);
  s += nv('bac', 370, 1540, 800, { expr: 'mim', look: [0.7, 0], talking: t > at(i, 0.3) && t < p2 ? 1 : 0 }, 7) + nv('nct', 730, 1560, 820, { ao: 'dai_tuong', expr: 'xuc_dong', look: [-0.7, 0] }, 4);
  s += R(0, 0, W, H, 0, '#0A0E18', 0, '', 'opacity="0.25"');
  return s + doorClose(pr(t, p2 + 0.1, ce(i) + 0.2));
};

// ======================== 17 · 3 giờ sáng lên đường; cơn đau tim ========================
const s3h = (t) => {
  const i = 17, p2 = at(i, 0.38), p3 = at(i, 0.78);
  if (t < p2) { const mm = lerp(48, 56, pr(t, cs(i), p2));
    let s = R(0, 0, W, H, 0, 'url(#skyNight)', 0) + R(0, 1000, W, 920, 0, '#26221E', 0) + P('M0,1000 L1080,1000', 'none', 6, '#3A3430');
    s += jeep(560, 1280, 1.5, 0) + ng('', 860, 1300, 520, Object.assign({}, LINH51, { mauAo: '#6F7A4C', mu: 'mu_cat', mauMu: '#7A845A', expr: 'neutral' }), 54);
    return s + G(clock(0, 0, 150, 2, mm), 'translate(540 470)') + T(540, 720, 'GẦN 3 GIỜ SÁNG', 44, '#F2E3BF', { stroke: INK, sw: 8 }); }
  if (t < p3) {
    let s = R(0, 0, W, H, 0, '#2A2018', 0) + C(300, 500, 500, 'url(#lampGlow)', 0) + R(0, 1200, W, 720, 0, '#1E1812', 0) + G(clock(0, 0, 90, 2, 58), 'translate(860 380)');
    s += nv('nct', 540, 1600, 960, { ao: 'dai_tuong', pose: 'om_nguc', expr: 'xuc_dong', tilt: 4 * Math.sin(t * 3) }, 4);
    return s + G(P('M0,-22 Q14,0 0,12 Q-14,0 0,-22 Z', '#BFE0F2', 4, INK), `translate(690 ${f1(620 + 40 * ((t * 1.4) % 1))})`, op(1 - (t * 1.4) % 1)); }
  const k = pr(t, p3, ce(i) + 0.3);
  let s = R(0, 0, W, H, 0, 'url(#skyNight)', 0) + R(0, 1000, W, 920, 0, '#26221E', 0);
  s += R(120, 520, 120, 520, 4, '#8A8478', 6) + R(840, 520, 120, 520, 4, '#8A8478', 6) + R(100, 400, 880, 140, 10, '#C9C2B0', 6) + T(540, 492, 'BỆNH VIỆN 108', 64, '#2A3A5A', { font: F_SERIF });
  return s + jeep(lerp(1300, 560, eo(k)), 1300, 1.3, 1);
};

// ======================== 18 · 7 giờ 10 sáng 6/7/1967 ========================
const sMat = (t) => {
  const i = 18, p2 = at(i, 0.42);
  if (t < p2) return R(0, 0, W, H, 0, '#D9CFB8', 0) + C(540, 640, 600, 'url(#sunGlow)', 0) + G(clock(0, 0, 240, 7, 10), 'translate(540 640)') + CHIP('6/7/1967', popS(t, cs(i) + 0.3, 0.4), 120);
  const k = pr(t, p2, ce(i));
  let s = R(0, 0, W, H, 0, '#E8E0CC', 0) + R(240, 220, 600, 760, 8, '#F6E7C0', 12, '#8A7A5E') + C(540, 500, 520, 'url(#sunGlow)', 0) + P('M540,220 L540,980 M240,600 L840,600', 'none', 10, '#8A7A5E');
  for (let j = 0; j < 5; j++) s += P(`M${300 + j * 120},980 L${120 + j * 160},1900 L${200 + j * 160},1900 L${360 + j * 120},980 Z`, '#FFF3D0', 0, '', 'opacity="0.12"');
  const sw = Math.sin(t * 1.3) * 20;
  s += P(`M200,200 Q${f1(260 + sw)},600 ${f1(220 + sw)},1000 L300,1000 Q${f1(320 + sw)},600 280,200 Z`, '#FBF8F0', 5, '#B9B0A0') + P(`M880,200 Q${f1(820 + sw)},600 ${f1(860 + sw)},1000 L780,1000 Q${f1(760 + sw)},600 800,200 Z`, '#FBF8F0', 5, '#B9B0A0');
  s += R(160, 1000, 760, 40, 6, '#B9A47A', 5) + R(0, 1040, W, 880, 0, '#CFC4AA', 0);
  s += G(R(-150, -200, 300, 360, 10, '#6E5034', 8, '#2A1A10') + R(-126, -176, 252, 312, 4, '#EDE4CF', 0) +
    `<svg x="-126" y="-176" width="252" height="312" viewBox="-1.5 -5.2 3.0 3.7">${NV.ve({ ai: 'nct', ao: 'dai_tuong', expr: 'mim' })}</svg>` + P('M-150,-200 L-90,-200 L-150,-140 Z', '#2A2622', 0), `translate(540 900) scale(${f3(lerp(0.85, 0.95, eo(k)))})`);
  s += G(E(0, 0, 40, 60, '#E8E6E0', 5) + [-30, 0, 30].map((dx, j) => C(dx, -90 - (j % 2) * 20, 26, '#F6F0E0', 4) + C(dx, -90 - (j % 2) * 20, 8, '#E2B64A', 0)).join(''), 'translate(820 960)');
  return s + CHIP('6/7/1967', 1, 120);
};
