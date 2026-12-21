// canh-1.js · đồ vẽ chung + cảnh câu 0–8 (Vịnh Bắc Bộ → du kích Bình – Trị – Thiên)

// ======================== đồ vẽ chung ========================
const jet = (x, y, s = 1, ex = '') => G(
  P('M-150,0 Q-120,-15 -60,-17 L118,-15 L150,-44 L172,-44 L162,-8 L174,4 L118,12 L-60,15 Q-120,13 -150,0 Z', '#9AA3AC', 5) +
  P('M-30,4 L56,50 L90,50 L52,4 Z', '#7E8790', 5) + P('M120,-12 L150,-40 L160,-40 L150,-10 Z', '#7E8790', 0) +
  E(-84, -15, 30, 9, '#3E5262', 4) + P('M-140,2 L150,4', 'none', 3, '#6E7780', 'opacity="0.6"'), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`, ex);
const contrail = (x, y, s, len = 420) => [10, 5].map((w, i) => P(`M${f1(x + 165 * s)},${f1(y)} L${f1(x + 165 * s + len)},${f1(y + 6)}`, 'none', w * s, '#F4F1EA', `opacity="${i ? 0.6 : 0.35}"`)).join('');
const ship = (x, y, s = 1) => G(
  P('M-300,0 L-330,-40 L290,-40 L310,0 Z', '#5E6870', 5) + R(-120, -86, 170, 46, 4, '#6E7880', 5) + R(-60, -126, 80, 40, 4, '#7A848C', 5) +
  P('M-20,-126 L-20,-200 M-60,-176 L20,-176', 'none', 5, '#3E464C') + R(80, -64, 60, 24, 4, '#6E7880', 4) + P('M140,-56 L200,-62', 'none', 6, '#3E464C') +
  R(-230, -62, 60, 22, 4, '#6E7880', 4) + P('M-230,-54 L-284,-60', 'none', 6, '#3E464C') + P('M-300,-14 L300,-14', 'none', 3, '#3A4248', 'opacity="0.6"'), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const smoke = (x, y, t, a, sc = 1) => { if (t < a) return ''; let s = ''; for (let i = 0; i < 7; i++) { const k = ((t - a) * 0.35 + i / 7) % 1, r = (26 + 70 * k) * sc;
  s += C(x + Math.sin(i * 2.1 + t) * 30 * k * sc, y - 260 * k * sc, r, i % 2 ? '#8E8A86' : '#A39E98', 3, '#5E5A56', `opacity="${f3(0.75 * (1 - k) * Math.min(1, (t - a) * 2))}"`); } return s; };
const karst = (x, y, w, h, col, sw = 0) => P(`M${f1(x - w / 2)},${f1(y)} Q${f1(x - w / 2 - 10)},${f1(y - h * 0.7)} ${f1(x - w * 0.18)},${f1(y - h)} Q${f1(x + w * 0.1)},${f1(y - h * 1.08)} ${f1(x + w * 0.3)},${f1(y - h * 0.9)} Q${f1(x + w / 2 + 6)},${f1(y - h * 0.5)} ${f1(x + w / 2)},${f1(y)} Z`, col, sw, '#2E3A30');
const hills = (y, col, amp = 60, seed = 1, sw = 0) => { const pts = []; for (let i = 0; i <= 12; i++) pts.push([-60 + i * 100, y - amp * (0.5 + 0.5 * Math.sin(i * 1.3 + seed)) - 20 * Math.sin(i * 2.7 + seed)]);
  return P(curve(pts) + ` L1140,1920 L-60,1920 Z`, col, sw, '#2E3A30'); };
const bamboo = (x, y, h, col = '#4E6E3E', sc = 1) => { let s = ''; for (let i = 0; i < 6; i++) { const dx = (i - 2.5) * 16 * sc, bend = (i - 2.5) * 36 * sc, top = h * (0.84 + 0.03 * i);
    s += P(`M${f1(x + dx)},${y} Q${f1(x + dx + bend * 0.3)},${f1(y - top * 0.5)} ${f1(x + dx + bend)},${f1(y - top)}`, 'none', 9 * sc, '#5E7A44');
    for (let k = 0; k < 4; k++) { const ty = y - top * (0.45 + 0.15 * k), tx = x + dx + bend * (0.3 + 0.2 * k); s += E(tx + 20 * sc, ty, 46 * sc, 16 * sc, col, 3, '#2E4224', `transform="rotate(${-20 + k * 12 + i * 5} ${f1(tx)} ${f1(ty)})"`); } }
  return s; };
const hut = (x, y, s = 1, roof = '#B39A62') => G(R(-150, -150, 300, 150, 4, '#8A6A44', 5) + R(-40, -110, 80, 110, 2, '#3A2A1C', 4) + R(-120, -110, 54, 44, 2, '#3A2A1C', 4) + R(66, -110, 54, 44, 2, '#3A2A1C', 4) +
  P('M-200,-140 L0,-290 L200,-140 Z', roof, 6) + [0.3, 0.55, 0.8].map(k => P(`M${f1(-200 * k)},${f1(-290 + 150 * k)} L${f1(200 * k)},${f1(-290 + 150 * k)}`, 'none', 3, '#8E7646', 'opacity="0.6"')).join(''), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const banana = (x, y, s = 1) => G(P('M0,0 L-6,-220 L6,-220 L10,0 Z', '#7A8A4A', 4) + [-60, -20, 20, 60].map((a, i) => P('M0,-210 Q60,-260 150,-230 Q80,-210 0,-200 Z', '#6E9A4E', 4, '#2E4224', `transform="rotate(${a + (i % 2 ? 180 : 0)} 0 -210)"`)).join(''), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const ripples = (x, y, w, t, n = 3) => { let s = ''; for (let i = 0; i < n; i++) { const k = (t * 0.6 + i / n) % 1; s += E(x, y, w * (0.6 + 0.6 * k), w * 0.14 * (0.6 + 0.6 * k), 'none', 3, '#EAF2F2', `opacity="${f3(0.7 * (1 - k))}"`); } return s; };
const riceRows = (y0, y1, t, col = '#6E9A4E') => { let s = ''; for (let r = 0; r < 14; r++) { const k = r / 13, y = lerp(y0, y1, k * k), sc = lerp(0.35, 1.3, k * k);
    for (let i = -6; i <= 6; i++) { const x = 540 + i * 130 * sc + (r % 2) * 40 * sc, sw = Math.sin(t * 1.5 + i + r) * 3 * sc;
      s += P(`M${f1(x)},${f1(y)} q${f1(-8 * sc + sw)},${f1(-30 * sc)} ${f1(-14 * sc + sw)},${f1(-46 * sc)} M${f1(x)},${f1(y)} q${f1(6 * sc + sw)},${f1(-28 * sc)} ${f1(16 * sc + sw)},${f1(-40 * sc)} M${f1(x)},${f1(y)} l${f1(sw)},${f1(-50 * sc)}`, 'none', 4 * sc, col); } }
  return s; };
// đại bàng (chim bằng) sải cánh, nhìn từ dưới lên; flap -1..1
// đầu đại bàng nhìn nghiêng sang phải: lông gáy xù, mày gồ, mắt vàng sắc, mỏ khoằm vàng
const eagleHead = () =>
  P('M-30,-30 L-40,-52 L-30,-50 L-38,-70 L-24,-64 L-26,-86 L-12,-74 Q-4,-100 14,-106 Q36,-108 46,-94 L52,-88 L30,-44 L18,-48 L14,-32 L2,-44 L-6,-28 L-14,-42 Z', '#B07A34', 6) +
  P('M-20,-50 Q-10,-80 10,-96 Q-2,-76 -6,-56 Z M2,-56 Q8,-78 26,-92 Q16,-74 14,-58 Z', '#D6A65A', 0, '', 'opacity="0.75"') +
  P('M40,-96 Q64,-98 78,-84 Q86,-74 80,-60 Q76,-68 68,-70 L44,-72 Q38,-84 40,-96 Z', '#F2C64A', 5) +
  P('M80,-60 Q86,-74 78,-84 Q82,-72 76,-64 Z', '#3A2A1C', 0) + P('M44,-72 L68,-70 Q62,-62 48,-62 Z', '#E2B040', 4) +
  P('M40,-96 Q44,-86 44,-72', 'none', 4, '#9A7020') + C(52, -88, 3, '#5A3E1E', 0) +
  E(22, -86, 9, 8, '#F2C84B', 3, '#1E130D') + C(24, -86, 4.5, '#120C08', 0) + C(21, -89, 1.8, '#FFFFFF', 0) +
  P('M4,-96 Q20,-104 40,-94 Q24,-96 8,-90 Z', '#3A2614', 0) + P('M10,-78 Q22,-74 34,-80', 'none', 3, '#5A3E1E', 'opacity="0.7"');
const eagle = (x, y, s = 1, flap = 0, rot = 0) => { const f = flap * 60;
  const wing = sd => { const tipY = -40 - f, midY = -10 - f * 0.5;
    let w = P(`M0,-10 Q${sd * 120},${f1(midY - 40)} ${sd * 250},${f1(midY - 10)} L${sd * 380},${f1(tipY)} L${sd * 360},${f1(tipY + 30)} L${sd * 340},${f1(tipY + 22)} L${sd * 318},${f1(tipY + 50)} L${sd * 296},${f1(tipY + 40)} L${sd * 270},${f1(tipY + 66)} Q${sd * 150},${f1(midY + 60)} 0,40 Z`, '#5A3E2A', 6);
    w += P(`M${sd * 40},0 Q${sd * 140},${f1(midY - 10)} ${sd * 250},${f1(midY + 10)} Q${sd * 150},${f1(midY + 40)} ${sd * 40},30 Z`, '#7A5A3C', 0) + [0.5, 0.65, 0.8].map(k => P(`M${f1(sd * 250 * k)},${f1(midY * k)} l${sd * 30},${f1(40)}`, 'none', 3, '#3E2A1C', 'opacity="0.6"')).join('');
    return w; };
  return G(wing(-1) + wing(1) + P('M-36,40 L-56,140 L0,124 L56,140 L36,40 Z', '#4A3222', 6) + E(0, 10, 46, 80, '#6A4A30', 6) + E(0, 30, 26, 50, '#8A6A44', 0) +
    eagleHead(),
    `translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f3(s)})`); };
const eagleShadow = (x, y, s, flap = 0) => G(eagle(0, 0, 1, flap), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)} ${f3(s * 0.45)})`, 'filter="url(#sil)" opacity="0.28"');
const goldBoard = (x, y, s = 1) => G(P('M-260,-60 L240,-70 Q300,-60 300,0 Q300,60 240,70 L-260,60 Z', '#E2B64A', 8, '#6B4A12') + P('M-250,-40 L250,-46', 'none', 4, '#F7DE8E', 'opacity="0.8"') +
  [-170, -60, 50, 160].map(cx => star(cx, 0, 40, '#FFF2C4', 5)).join('') + C(250, 0, 16, '#B98B2B', 5, '#6B4A12'), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const tapeReel = (x, y, r, t, sp = 1) => G(C(0, 0, r, '#3A3A40', 5) + C(0, 0, r * 0.3, '#C9C9CE', 4) + [0, 1, 2].map(i => P(`M0,0 L0,${f1(-r * 0.85)}`, 'none', r * 0.18, '#7A7A82', `transform="rotate(${f1(i * 120)})"`)).join('') + C(0, 0, r * 0.12, '#222', 0), `translate(${f1(x)} ${f1(y)}) rotate(${f1(t * 140 * sp)})`);
const woodTag = (x, y, text, k = 1, size = 66) => { if (k <= 0) return ''; const w = mw(text, size, F_SERIF, false, 700) + 100;
  return G(R(-w / 2, -size * 1.05, w, size * 2.1, 16, 'url(#wood)', 8, '#2A1A10') + R(-w / 2 + 14, -size * 1.05 + 14, w - 28, size * 2.1 - 28, 10, 'none', 3, '#C9A45C') + T(0, size * 0.36, text, size, '#F2C84B', { font: F_SERIF }), `translate(${f1(x)} ${f1(y)}) scale(${f3(k)})`); };
const along = (pts, k) => { const segs = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); L += d; }
  let r = cl(k) * L;
  for (let i = 0; i < segs.length; i++) { if (r <= segs[i] || i === segs.length - 1) { const f = segs[i] ? r / segs[i] : 0, a = pts[i], b = pts[i + 1]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), Math.atan2(b[1] - a[1], b[0] - a[0])]; } r -= segs[i]; }
  return [pts[0][0], pts[0][1], 0]; };
const partPts = (pts, k) => { if (k <= 0) return null; const out = [pts[0]]; let L = 0; const segs = [];
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); L += d; }
  let r = cl(k) * L; for (let i = 0; i < segs.length; i++) { if (r >= segs[i]) { out.push(pts[i + 1]); r -= segs[i]; } else { const f = r / segs[i]; out.push([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]); break; } }
  return out; };
const smoothPts = (pts, n = 10) => { const out = []; const N = pts.length, a = i => pts[Math.max(0, Math.min(N - 1, i))];
  for (let i = 0; i < N - 1; i++) for (let k = 0; k < n; k++) { const u = k / n, p0 = a(i - 1), p1 = a(i), p2 = a(i + 1), p3 = a(i + 2);
    const c = (q) => 0.5 * ((2 * p1[q]) + (-p0[q] + p2[q]) * u + (2 * p0[q] - 5 * p1[q] + 4 * p2[q] - p3[q]) * u * u + (-p0[q] + 3 * p1[q] - 3 * p2[q] + p3[q]) * u * u * u); out.push([c(0), c(1)]); }
  out.push(pts[N - 1]); return out; };
const poly = (pts, col, w, dash = '', ex = '') => pts && pts.length > 1 ? P('M' + pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' L'), 'none', w, col, `${dash ? `stroke-dasharray="${dash}"` : ''} ${ex}`) : '';
const pin = (x, y, label, k = 1, side = 1, col = '#C0392B') => k <= 0 ? '' : G(C(0, 0, 16, col, 5, '#FBF6EA') + C(0, 0, 5, '#FBF6EA', 0) +
  T(side * 28, 12, label, 38, '#2A1E14', { a: side > 0 ? 'start' : 'end', stroke: '#FBF6EA', sw: 9, w: 800 }), `translate(${f1(x)} ${f1(y)}) scale(${f3(k)})`);

// ======================== 0 · Vịnh Bắc Bộ 8/1964 ========================
const sVinh = (t) => {
  const i = 0, z = lerp(1.0, 1.1, eio(pr(t, 0, ce(i))));
  let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + C(800, 560, 300, 'url(#sunGlow)', 0) + C(800, 720, 70, '#F6E2B6', 0, '', 'opacity="0.7"');
  s += karst(90, 990, 220, 230, '#56695E') + karst(260, 990, 170, 170, '#4E6156') + karst(430, 990, 140, 120, '#5E7166') + karst(-40, 1000, 200, 300, '#46594E');
  s += R(0, 980, W, 940, 0, 'url(#sea)', 0) + P('M800,985 L760,1300 L840,1300 Z', '#F6E2B6', 0, '', 'opacity="0.18"');
  for (let k = 0; k < 16; k++) { const y = 1010 + k * k * 4.2, x = (k * 173 + t * 40) % 1200 - 60; s += P(`M${f1(x)},${f1(y)} q30,-8 60,0 q30,8 60,0`, 'none', 3 + k * 0.25, '#B7CCD6', 'opacity="0.45"'); }
  s += P('M-40,1050 Q80,1020 180,1040 Q260,1060 300,1110 Q340,1170 280,1240 Q200,1320 -40,1330 Z', '#5E7158', 5, '#2E3A30') + bamboo(60, 1120, 260, '#3E5A34', 0.7) + bamboo(180, 1100, 200, '#46603A', 0.6) + P('M-40,1250 Q120,1230 250,1260', 'none', 4, '#DDE8EA', 'opacity="0.6"');
  s += ship(820, 992, 0.62) + P('M560,995 Q700,1004 1000,996', 'none', 3, '#D9E4EA', 'opacity="0.5"');
  const ja = at(i, 0.2), jb = at(i, 0.62);
  [[0, 560, 1.0], [0.08, 660, 0.82], [0.16, 610, 0.68]].forEach(([d, y, sc]) => { const k = pr(t, ja + d, jb + d); if (k <= 0 || k >= 1) return; const x = lerp(1300, -400, k);
    s += contrail(x, y + 8 * sc, sc, 520) + jet(x, y - 120 * k, sc); });
  s += smoke(170, 1080, t, at(i, 0.6), 1.1) + smoke(360, 1110, t, at(i, 0.68), 0.9) + smoke(60, 1120, t, at(i, 0.75), 0.8);
  return zoomAt(s, 540, 900, z, 540, 900) + CHIP('8/1964 · VỊNH BẮC BỘ', popS(t, 3.45, 0.4), 120);
};

// ======================== 1 · vị đại tướng lội ruộng ========================
const ruongBg = (t, o = {}) => {
  let s = R(0, 0, W, H, 0, 'url(#skyDay)', 0) + C(860, 260, 240, 'url(#sunGlow)', 0);
  s += hills(700, '#9AAAB8', 70, 2) + hills(760, '#7E9488', 50, 5);
  s += bamboo(80, 800, 260, '#4E6E3E', 0.7) + bamboo(220, 805, 220, '#56764A', 0.6) + hut(380, 805, 0.42) + bamboo(560, 805, 240, '#4E6E3E', 0.65) + hut(760, 808, 0.38, '#A88E5A') + bamboo(950, 808, 280, '#4E6E3E', 0.72);
  s += R(0, 800, W, 1120, 0, 'url(#paddy)', 0) + [0, 1, 2, 3, 4].map(k => P(`M-20,${f1(820 + k * k * 34)} L1100,${f1(816 + k * k * 34)}`, 'none', 6 + k * 2, '#8A7A52', 'opacity="0.7"')).join('');
  s += E(860, 900, 160, 18, '#FFF3D0', 0, '', 'opacity="0.35"');
  s += riceRows(830, 1920, t);
  return s;
};
const sRuong = (t) => {
  const i = 1, up = eo(pr(t, at(i, 0.5), at(i, 0.7)));
  let s = ruongBg(t);
  const farm = [['nong_dan', 160, 1010, 250, {}], ['me_tay', 330, 1000, 230, { mu: 'non_la' }], ['nong_dan', 520, 1030, 260, { mauAo: '#4A3A2C' }], ['me_tay', 900, 1015, 240, { mu: 'non_la', mauAo: '#3A3430' }]];
  farm.forEach(([k, x, y, h, o], j) => { s += ng(k, x, y, h, Object.assign({ pose: 'reach', expr: up > 0.3 ? 'surprised' : 'neutral', look: [0, -up], xan: true }, o), j + 3) +
    R(x - h * 0.3, y - h * 0.16, h * 0.6, h * 0.2, 6, '#7FA6B2', 0, '', 'opacity="0.55"') + ripples(x, y - h * 0.06, h * 0.25, t + j); });
  const k = pr(t, at(i, 0.52), at(i, 0.82)); if (k > 0 && k < 1) { const x = lerp(1250, -300, k); s += contrail(x, 300, 0.55, 380) + jet(x, 300, 0.55) + contrail(x + 220, 380, 0.45, 320) + jet(x + 220, 380, 0.45); }
  s += nv('nct', 760, 1800, 880, { ao: 'ao_nau', back: true, tilt: -6 * up }, 4);
  s += R(0, 1600, W, 320, 0, '#7FA6B2', 0, '', 'opacity="0.5"') + ripples(760, 1640, 220, t) + ripples(760, 1640, 140, t + 0.4);
  return s;
};

// ======================== 2 · đài BBC đưa tin ========================
const ANN = { gioi: 'nam', da: 'trang_hong', mat: 'dai', eyes: 'hanh', brows: 'manh', nose: 'moc', toc: 'ngoi_lech', mauToc: '#6B4A32', kinh: 'vuong', ao: 'so_mi', mauAo: '#5A6478', quan: '#2E3440', chan: 'giay' };
const sBBC = (t) => {
  const i = 2, q = pr(t, at(i, 0.62), at(i, 0.68)), z = lerp(1, 1.06, pr(t, cs(i), ce(i)));
  let s = R(0, 0, W, H, 0, 'url(#tiles)', 0) + R(0, 0, W, H, 0, '#000', 0, '', 'opacity="0.15"');
  s += R(600, 260, 420, 300, 10, '#2A3A44', 8, '#1E1A18') + R(620, 280, 380, 260, 4, '#5E7A88', 0, '', 'opacity="0.7"') + sil(ng('can_bo', 820, 560, 330, { pose: 'stand' }, 9)) + P('M620,280 L760,540 M700,280 L840,540', 'none', 8, '#FFFFFF', 'opacity="0.12"');
  s += C(170, 330, 34, '#E2B64A', 5, '#6B4A12', `opacity="${f3(0.6 + 0.4 * Math.sin(t * 4))}"`) + C(170, 330, 70, 'url(#warmGlow)', 0);
  s += ng('', 620, 1560, 1000, Object.assign({}, ANN, { pose: 'hold', expr: 'serious', talking: 1 }), 5);
  s += R(-20, 1180, 1120, 200, 10, 'url(#wood)', 8, '#2A1A10') + R(-20, 1380, 1120, 600, 0, '#3A281C', 0);
  s += P('M260,1180 L300,1040', 'none', 10, '#3A3A40') + G(R(-50, -65, 100, 130, 46, '#B9BCC2', 6) + [0, 1, 2, 3, 4].map(k => P(`M-40,${-40 + k * 22} L40,${-40 + k * 22}`, 'none', 4, '#7A7D84')).join(''), 'translate(330 990) rotate(25)') + R(230, 1170, 60, 20, 4, '#3A3A40', 4);
  s += R(700, 1040, 330, 150, 10, '#6E6A64', 6) + tapeReel(780, 1100, 52, t) + tapeReel(950, 1100, 52, t, 1.2) + P('M780,1148 L950,1148', 'none', 4, '#3A2A1C');
  if (q > 0) { let w = ''; for (let k = 0; k < 4; k++) { const u = (t * 0.7 + k / 4) % 1; w += C(330, 990, 80 + u * 700, 'none', 8 * (1 - u), '#F2C84B', `opacity="${f3(0.7 * (1 - u))}"`); }
    s += G(w, '', op(q)) + G(R(0, 0, W, 1180, 0, '#15100C', 0, '', 'opacity="0.86"') + goldBoard(540, 640, 1.25 * popS(t, at(i, 0.68), 0.45)) + T(540, 860, 'TƯỚNG 4 SAO', 64, '#F2C84B', { font: F_SERIF, stroke: INK, sw: 10 }), '', op(pr(t, at(i, 0.66), at(i, 0.72)))); }
  return zoomAt(s, 540, 900, z, 540, 900) + CHIP('9/1964 · ĐÀI BBC (ANH)', popS(t, cs(i) + 0.2, 0.4), 120) + smallChip(540, 222, 'GIỌNG TRÍCH PHIM TÀI LIỆU · HTV9, 2014', popS(t, cs(i) + 0.4, 0.4), 26);
};

// ======================== 3 · cánh chim bằng lặng lẽ vào Nam ========================
// toạ độ px trên ban_do_sach.png (đo theo Hà Nội và Sài Gòn của ban_do_diem.json, phép chiếu Mercator)
const MAP = { ha_noi: [310, 719], quang_chau: [907, 536], kampong_som: [122, 1591], phnom_penh: [235, 1515], tay_ninh: [330, 1536] };
const RT1 = smoothPts([MAP.ha_noi, [480, 600], [700, 540], MAP.quang_chau], 8);
const RT2 = smoothPts([MAP.quang_chau, [800, 700], [690, 900], [622, 1100], [640, 1400], [680, 1700], [700, 1980]], 8);
const RT3 = smoothPts([[430, 1980], [300, 1860], [150, 1770], [92, 1680], MAP.kampong_som], 8);
const RT4 = smoothPts([MAP.kampong_som, MAP.phnom_penh, MAP.tay_ninh], 8);
const mapRoute = (t, a, b) => {
  const k = pr(t, a, b), seg = [[RT1, 0.18], [RT2, 0.32], [RT3, 0.26], [RT4, 0.24]];
  let s = R(0, 0, W, H, 0, '#B2D0DE', 0) + G(`<image href="tai-nguyen/ban_do_sach.png" x="0" y="0" width="1080" height="1920"/>`, 'translate(81 -330) scale(0.85)');
  let m = '', acc = 0, head = null;
  const style = [['#6B4A2E', 10, '2 20'], ['#2F6FE0', 9, '24 16'], ['#1E7A78', 9, '24 16'], ['#6B4A2E', 10, '2 20']];
  seg.forEach(([pts, w], j) => { const kk = pr(k, acc, acc + w); acc += w; const pp = partPts(pts, kk); if (!pp) return;
    m += poly(pp, '#FBF6EA', style[j][1] + 8) + poly(pp, style[j][0], style[j][1], style[j][2], 'stroke-linecap="round"'); if (kk > 0 && kk < 1) head = [along(pts, kk), j]; });
  m += pin(MAP.ha_noi[0], MAP.ha_noi[1], 'Hà Nội', 1, -1);
  m += pin(MAP.quang_chau[0], MAP.quang_chau[1], 'Quảng Châu', popS(k, 0.16, 0.05), -1);
  m += pin(MAP.tay_ninh[0], MAP.tay_ninh[1], 'Tây Ninh', popS(k, 0.98, 0.03), 1);
  if (head) { const [[x, y, a], j] = head; m += j === 1 ? G(jet(0, 0, 0.32), `translate(${f1(x)} ${f1(y)}) rotate(${f1(a * 180 / Math.PI + 180)})`) : j === 2 ? ship(x, y + 8, 0.18) : C(x, y, 12, '#2A1E14', 4, '#FBF6EA'); }
  s += G(m, 'translate(81 -330) scale(0.85)');
  const ki = pr(k, 0.4, 0.46) * (1 - pr(k, 0.62, 0.68));
  if (ki > 0) s += G(R(390, 1170, 360, 76, 38, '#2F6FE0', 4, '#FBF6EA') + T(570, 1220, 'IN-ĐÔ-NÊ-XI-A ↓', 36, '#FFFFFF'), '', op(ki));
  return s;
};
const sChim = (t) => {
  const i = 3, a1 = at(i, 0.36), a2 = at(i, 0.6);
  if (t < a1) { const k = pr(t, cs(i) - 0.4, a1), flap = Math.sin(t * 7);
    let s = G(ruongBg(t), `translate(0 ${f1(300 * eo(k))})`);
    return s + eagleShadow(540 + 120 * k, 1700, 0.9, flap) + eagle(lerp(420, 600, k), lerp(1450, 520, eo(k)), lerp(0.55, 1.25, k), flap, -8 + 10 * k); }
  if (t < a2) { const k = pr(t, a1, a2);
    let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + C(540, 820, 260, 'url(#sunGlow)', 0) + hills(860, '#5E6A66', 50, 3) + R(0, 860, W, 1060, 0, '#7A6A4C', 0);
    s += P('M470,860 L610,860 L1000,1920 L80,1920 Z', '#A08A64', 0) + P('M540,860 L540,1920', 'none', 8, '#C9B48A', 'stroke-dasharray="40 50" opacity="0.6"');
    s += bamboo(120, 1000, 380, '#46603A', 0.9) + bamboo(960, 1040, 420, '#46603A', 1.0) + eagle(800, 380, 0.3, Math.sin(t * 6), 0);
    const y = lerp(1700, 1180, k), h = lerp(760, 420, k);
    return s + E(540, y - 4, h * 0.22, h * 0.03, '#000', 0, '', 'opacity="0.3"') + nv('nct', 540, y + Math.abs(Math.sin(t * 6)) * -10, h, { ao: 'thuong_gia', back: true, pose: 'va_li' }, 4); }
  return mapRoute(t, a2 + 0.1, ce(i) + 0.1) + CHIP('10/10/1964 · TỚI TÂY NINH', popS(t, ce(i) - 0.5, 0.4), 120);
};

// ======================== 4 · báo Mỹ: đối thủ ngang hàng ========================
const sBao = (t) => {
  const i = 4, q = pr(t, at(i, 0.82), at(i, 0.95));
  let s = R(0, 0, W, H, 0, 'url(#wood)', 0) + R(0, 0, W, H, 0, '#000', 0, '', 'opacity="0.25"');
  let p = R(70, 220, 940, 980, 6, 'url(#news)', 6, '#5A4E3E');
  p += T(540, 330, 'TẠP CHÍ MỸ', 84, '#2A241E', { font: F_SERIF }) + P('M110,360 L970,360 M110,372 L970,372', 'none', 4, '#2A241E') + T(540, 410, 'SỐ RA NGÀY 14 · 7 · 1967', 28, '#5A5044', { w: 700 });
  p += [470, 500].map(y => R(110, y, 860, 18, 4, '#5A5044', 0, '', 'opacity="0.75"')).join('');
  p += R(110, 560, 410, 440, 6, '#D9D0BA', 5, '#3A3028') + R(560, 560, 410, 440, 6, '#D9D0BA', 5, '#3A3028');
  p += `<svg x="110" y="560" width="410" height="440" viewBox="-1.6 -5.2 3.2 3.44">${NV.ve({ ai: 'west', expr: 'nghiem', blink: BLS.song(NOW, 8).blink ? 1 : 0 })}</svg>`;
  p += `<svg x="560" y="560" width="410" height="440" viewBox="-1.6 -5.2 3.2 3.44"><g filter="url(#sil)">${NV.ve({ ai: 'nct', ao: 'dai_tuong', expr: 'nghiem' })}</g></svg>`;
  p += mark(765, 840, '?', popS(t, at(i, 0.35), 0.4), 220);
  p += [1030, 1060, 1090, 1120, 1150].map((y, k) => R(110, y, k === 4 ? 520 : 860, 12, 4, '#8A806E', 0, '', 'opacity="0.6"')).join('');
  s += G(p, 'rotate(-2 540 700)');
  s += smallChip(315, 1028, 'TƯỚNG WESTMORELAND', popS(t, at(i, 0.45), 0.4), 26) + smallChip(315, 1090, 'TƯ LỆNH QUÂN MỸ Ở MIỀN NAM', popS(t, at(i, 0.5), 0.4), 22);
  const z = lerp(1, 1.9, eio(q));
  return zoomAt(s, lerp(540, 765, eio(q)), lerp(760, 780, eio(q)), z, 540, 760) + CHIP('TIME · 14/7/1967', popS(t, cs(i) + 0.2, 0.4), 120) + (q > 0 ? mark(540, 640, '?', popS(t, at(i, 0.86), 0.4), 360) : '');
};

// ======================== 5 · lộ mặt: Nguyễn Chí Thanh; 16 tuổi đi cày thuê ========================
const buffalo = (x, y, s = 1, t = 0) => { const b = Math.sin(t * 3) * 4;
  return G(P('M-40,-60 L-50,90 L-20,90 L-14,-40 Z M150,-60 L160,90 L190,90 L180,-40 Z', '#4A4642', 5) + E(80, -120, 210, 110, '#5A5550', 6) + E(60, -150, 140, 50, '#6E6964', 0, '', 'opacity="0.6"') +
    P('M-10,-60 L-20,90 L10,90 L16,-40 Z M200,-70 L215,90 L245,90 L232,-50 Z', '#55504C', 5) + P('M288,-140 Q330,-120 320,-60', 'none', 8, '#4A4642') +
    G(E(-150, -150, 70, 56, '#5A5550', 6) + E(-196, -128, 34, 28, '#6E6964', 5) + C(-140, -170, 8, '#1E130D', 0) + P('M-160,-200 Q-230,-250 -260,-190 Q-220,-220 -170,-186 Z M-120,-200 Q-60,-260 -20,-210 Q-70,-230 -110,-190 Z', '#E8DDC4', 5), `rotate(${f1(b * 0.5)} -110 -150)`),
    `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`); };
const sLoMat = (t) => {
  const i = 5, a = at(i, 0.5);
  if (t < a) { const k = pr(t, cs(i) - 0.2, cs(i) + 0.8);
    let s = R(0, 0, W, H, 0, '#3A2A1E', 0) + C(540, 640, 700, 'url(#warmGlow)', 0) + dust(t, 30, 3);
    const fig = nv('nct', 540, 1880, 1650, { ao: 'dai_tuong', expr: 'cuoi' }, 4);
    s += G(sil(fig), '', op(1 - k)) + G(fig, '', op(k));
    const kc = popS(t, cs(i) + 0.6, 0.45);
    s += kc > 0 ? G(R(-400, -90, 800, 180, 24, '#1B0F0B', 5, '#C9A45C', 'opacity="0.92"') + T(0, -6, 'NGUYỄN CHÍ THANH', 64, '#F2C84B', { font: F_SERIF }) + T(0, 52, '1914 – 1967 · TÊN THẬT: NGUYỄN VỊNH', 30, '#E9D9B5', { w: 700 }), `translate(540 1060) scale(${f3(kc)})`) : '';
    return s; }
  let s = R(0, 0, W, H, 0, 'url(#skyDay)', 0) + hills(720, '#9AAAB8', 40, 4) + R(0, 700, W, 120, 0, '#9FB8C0', 0) + P('M0,712 L1080,708', 'none', 4, '#EAF2F2', 'opacity="0.6"');
  s += hut(150, 790, 0.4) + bamboo(320, 795, 220, '#4E6E3E', 0.6) + hut(560, 792, 0.36, '#A88E5A') + bamboo(820, 795, 260, '#4E6E3E', 0.7) + hut(980, 795, 0.4);
  s += R(0, 790, W, 1130, 0, '#7A6248', 0) + [0, 1, 2, 3, 4, 5].map(k => P(`M-20,${f1(860 + k * k * 30)} Q540,${f1(840 + k * k * 30)} 1100,${f1(860 + k * k * 30)}`, 'none', 5 + k, '#5E4A36', 'opacity="0.7"')).join('');
  const k = pr(t, a, ce(i) + 0.3), bx = lerp(360, 300, k);
  s += buffalo(bx, 1290, 1.25, t) + P(`M${f1(bx + 30)},1160 L${f1(bx + 420)},1290 L${f1(bx + 470)},1350`, 'none', 14, '#6E5034') + P(`M${f1(bx + 470)},1350 L${f1(bx + 420)},1420`, 'none', 12, '#5A3E26');
  s += nv('nct', bx + 560, 1560, 700, { ao: 'ao_nau', gay: 1, expr: 'nghiem' }, 4) + R(0, 1440, W, 480, 0, '#6A523A', 0, '', 'opacity="0.55"');
  return s;
};

// ======================== 6–7 · Tân Trào 8/1945: tên Bác đặt ========================
const hutIn = (t) => {
  let s = R(0, 0, W, H, 0, 'url(#phen)', 0) + R(0, 0, W, H, 0, '#2A1A10', 0, '', 'opacity="0.25"');
  s += R(620, 330, 340, 300, 6, '#6E9A6A', 10, '#4E3320') + bamboo(700, 640, 260, '#3E5A34', 0.6) + bamboo(880, 640, 300, '#46603A', 0.7) + P('M790,330 L790,630 M620,480 L960,480', 'none', 10, '#4E3320');
  s += P('M-20,0 L1100,0 L1100,150 Q540,230 -20,150 Z', '#B39A62', 0) + [40, 90, 130].map(y => P(`M-20,${y} Q540,${y + 70} 1100,${y}`, 'none', 4, '#8E7646', 'opacity="0.7"')).join('');
  s += [60, 1020].map(x => R(x - 24, 0, 48, 1920, 10, '#8A6A3E', 6, '#3A2A1C')).join('');
  s += R(0, 1250, W, 670, 0, '#6E5232', 0);
  return s;
};
const backHead = (x, y, s, col = '#3E3A34', hair = '#1E1612') => G(P('M-150,0 Q-152,-118 -64,-150 L64,-150 Q152,-118 150,0 Z', col, 6) + C(0, -240, 84, hair, 6) + P('M-40,-300 Q0,-320 40,-300', 'none', 5, '#3A302A', 'opacity="0.7"'), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const sTanTrao = (t) => {
  const i = 6, p2 = at(i, 0.7);
  let s = hutIn(t) + CHIP('8/1945 · TÂN TRÀO', popS(t, cs(i) + 0.2, 0.4), 120);
  s += ng('can_bo', 300, 1480, 820, { pose: 'read', prop: 'giay', expr: 'serious', talking: t < p2 ? 1 : 0 }, 6);
  const lk = t < p2 ? [-0.6, 0] : [Math.sin(t * 4) > 0 ? -1 : 1, 0];
  s += nv('nct', 770, 1520, 820, { ao: 'ao_nau', expr: t < p2 ? 'mim' : 'nghiem', pose: t < p2 ? 'dung' : 'gai_dau', look: lk }, 4) + mark(900, 560, '?', popS(t, p2 + 0.2, 0.4), 140);
  s += R(-20, 1560, 1120, 400, 10, 'url(#wood)', 0) + backHead(150, 1900, 1.1) + backHead(470, 1930, 1.15, '#4A4238') + backHead(840, 1910, 1.1, '#3A3A3E');
  return s;
};
const sGiap = (t) => {
  const i = 7, kq = pr(t, at(i, 0.45), at(i, 0.62));
  let s = hutIn(t);
  s += nv('giap', 300, 1500, 840, { pose: 'chi', expr: 'cuoi', talking: t > at(i, 0.22) ? 1 : 0, look: [0.7, 0] }, 7);
  s += nv('nct', 800, 1520, 820, { ao: 'ao_nau', expr: kq > 0.5 ? 'cuoi' : 'nghiem', look: [-0.7, 0], pose: kq > 0.5 ? 'dung' : 'gai_dau' }, 4);
  let c = R(-400, -120, 800, 240, 10, '#FBF6EA', 6, '#5A4E3E') + T(0, -60, 'DANH SÁCH', 30, '#8A806E', { w: 800 });
  c += G(T(0, 30, 'NGUYỄN VỊNH', 60, '#3A2E24', { font: F_SERIF }) + P(`M-190,12 L${f1(-190 + 380 * pr(kq, 0, 0.4))},12`, 'none', 8, '#6B4A2E'), '', op(1 - pr(kq, 0.45, 0.6)));
  c += G(T(0, 30, 'NGUYỄN CHÍ THANH', 58, '#1E4E8A', { font: F_SERIF }), '', op(pr(kq, 0.6, 0.8)));
  s += G(c, `translate(540 330) scale(${f3(popS(t, cs(i) - 0.1, 0.4))})`);
  s += R(-20, 1560, 1120, 400, 10, 'url(#wood)', 0) + backHead(160, 1910, 1.1) + backHead(860, 1920, 1.1, '#3A3A3E');
  return s;
};

// ======================== 8 · "Vị tướng du kích" (Bình – Trị – Thiên) ========================
const DK = [
  { gioi: 'nam', da: 'nau', mat: 'vuong', eyes: 'mot_mi', brows: 'day', nose: 'to', toc: 'ngan', mu: 'non_la', ao: 'ba_ba', mauAo: '#3A3430', quan: '#2A2420', xan: true, chan: 'tran' },
  { gioi: 'nu', da: 'ngam', mat: 'trai_xoan', eyes: 'cong', brows: 'manh', nose: 'cham', toc: 'bui', ao: 'ba_ba', mauAo: '#4A3A2C', quan: '#2A2420', chan: 'dep', mu: 'khan_vuong', mauMu: '#3A3E4A' },
  { gioi: 'nam', tuoi: 'thieu_nien', da: 'ngam', mat: 'tron', eyes: 'tre', brows: 'day', nose: 'tron', toc: 'mai_bang', ao: 'ba_ba', mauAo: '#5A4632', tay: 'coc', quan: '#3A2E24', xan: true, chan: 'tran' },
  { gioi: 'nam', tuoi: 'gia', da: 'nau', mat: 'dai', eyes: 'gia', brows: 'ram', nose: 'to', toc: 'hoi', mauToc: '#CFC9C0', mu: 'khan_cham', ao: 'ba_ba', mauAo: '#3A3430', quan: '#2A2420', chan: 'tran', rau: 'ria' }];
const tamVong = (x, y, h) => P(`M${f1(x)},${f1(y)} L${f1(x + 10)},${f1(y - h)}`, 'none', 12, '#B9A46A') + [0.25, 0.5, 0.75].map(k => P(`M${f1(x + 10 * k - 7)},${f1(y - h * k)} l14,0`, 'none', 4, '#7E6A3E')).join('') + P(`M${f1(x + 10)},${f1(y - h)} l-6,30 l12,0 Z`, '#D9C79A', 3, '#5A4A2A');
const sDuKich = (t) => {
  const i = 8, p2 = at(i, 0.55);
  let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + C(820, 700, 260, 'url(#sunGlow)', 0) + hills(820, '#5E6A5E', 70, 6) + R(0, 820, W, 1100, 0, '#7A6248', 0);
  s += bamboo(60, 900, 420, '#3E5A34', 1.0) + hut(300, 880, 0.55) + banana(470, 900, 0.9) + bamboo(640, 890, 360, '#46603A', 0.9) + hut(860, 885, 0.5, '#A88E5A') + bamboo(1040, 900, 460, '#3E5A34', 1.0);
  s += P('M380,1440 L560,1400 L700,1460 M470,1380 L520,1480 M620,1420 l40,-20 l-6,30', 'none', 6, '#4A3624', 'opacity="0.8"') + C(560, 1400, 14, '#4A3624', 0);
  s += nv('nct', 250, 1480, 760, { ao: 'ao_nau', pose: 'noi', expr: 'noi', talking: 1, look: [0.6, 0.2] }, 4);
  DK.forEach((o, j) => { const x = [610, 760, 900, 1010][j], y = [1500, 1460, 1520, 1470][j], h = [640, 620, 560, 600][j];
    if (j !== 2) s += tamVong(x + h * 0.2, y - h * 0.05, h * 1.05);
    s += ng('', x, y, h, Object.assign({}, o, { pose: j === 2 ? 'stand' : 'hold', expr: t > p2 ? 'happy' : 'neutral', look: [-0.8, 0] }), 20 + j); });
  s += CHIP('1948 – 1950 · BÌNH – TRỊ – THIÊN', popS(t, cs(i) + 0.2, 0.4) * (1 - pr(t, p2 - 0.3, p2)), 120);
  const kt = popS(t, p2 + 0.1, 0.45);
  s += woodTag(540, 420, 'VỊ TƯỚNG DU KÍCH', kt, 76) + smallChip(540, 560, 'DANH HIỆU BÁC HỒ TẶNG', kt, 30);
  return s;
};
