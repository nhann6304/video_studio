// canh-2.js · cảnh câu 7–14 (Lầu Năm Góc → gặp Tố Hữu năm 1999 → bài học → khép sách)
// Cảnh tự thiêu: không vẽ lửa trên người, chỉ ánh cam hắt lên tường, khói và đám đông (luật TikTok, luật kênh).

// ---------- Lầu Năm Góc ----------
const pentagonTop = (cx, cy, r, sq = 0.5) => { // nhìn từ trên cao, nghiêng
  const ring = (rr, fill, sw = 5) => { const p = []; for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5 + 0.12; p.push(`${f1(cx + Math.cos(a) * rr)},${f1(cy + Math.sin(a) * rr * sq)}`); } return `<polygon points="${p.join(' ')}" fill="${fill}" stroke="#5E5A52" stroke-width="${sw}" stroke-linejoin="round"/>`; };
  return ring(r * 1.02, '#3E3A34', 0) + ring(r, '#C9C2B4', 6) + ring(r * 0.86, '#B2AA9A') + ring(r * 0.72, '#C9C2B4') + ring(r * 0.58, '#B2AA9A') + ring(r * 0.44, '#C9C2B4') + ring(r * 0.3, '#7E9A5E');
};
const facade = (y, lit = 0, glow = 0) => { // mặt tường đá có nhiều hàng cửa sổ
  let s = R(0, y - 520, W, 520, 0, '#C2BBAC', 0) + R(0, y - 540, W, 30, 0, '#A8A090', 0);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const x = 40 + c * 116, yy = y - 480 + r * 110;
    const on = lit && r === 1 && c === 5; s += R(x, yy, 70, 74, 3, on ? '#FFE7A6' : '#5E6A74', 4, '#8A8274'); if (on) s += C(x + 35, yy + 37, 90, 'url(#lampGlow)', 0); }
  if (glow > 0) s += E(540, y + 40, 760, 520, 'url(#fireGlow)', 0, '', op(glow));
  return s;
};
const lawn = (y, col = '#6E8A4E') => R(0, y, W, H - y, 0, col, 0) + [...Array(14)].map((_, k) => P(`M${(k * 83) % 1080},${y + 30 + (k * 53) % (H - y - 60)} l8,-18 l6,18`, 'none', 4, '#5A7440', 'opacity="0.6"')).join('');
const crowdRun = (t, a, side, n = 3) => { let s = ''; for (let j = 0; j < n; j++) { const k = pr(t, a + j * 0.25, a + 2.4 + j * 0.25); if (k <= 0) continue;
  const x = side < 0 ? lerp(-120, 120 + j * 50, eo(k)) : lerp(1200, 960 - j * 50, eo(k));
  s += sil(ngo([MY_A, MY_B, MY_C, MY_D][(j + (side > 0 ? 2 : 0)) % 4], x, 1560 + j * 20 + walkBob(t, j), 400 - j * 30, { pose: 'reach', expr: 'surprised', flip: side > 0, walk: t * 8 + j }, 50 + j)); }
  return s; };

// cột lửa (không có người trong lửa): các lưỡi lửa chồng lớp, lay theo thời gian
const cotLua = (x, y, h, t) => { if (h <= 1) return '';
  const lua = (w, hh, col, ph) => { const sw = Math.sin(t * 9 + ph) * w * 0.18, sw2 = Math.sin(t * 13 + ph * 2) * w * 0.12;
    return P(`M${f1(x - w)},${f1(y)} C${f1(x - w * 1.05)},${f1(y - hh * 0.35)} ${f1(x - w * 0.4 + sw2)},${f1(y - hh * 0.55)} ${f1(x - w * 0.25 + sw)},${f1(y - hh * 0.8)} Q${f1(x + sw)},${f1(y - hh * 1.05)} ${f1(x + w * 0.2 + sw)},${f1(y - hh * 0.75)} C${f1(x + w * 0.45 + sw2)},${f1(y - hh * 0.55)} ${f1(x + w * 1.05)},${f1(y - hh * 0.35)} ${f1(x + w)},${f1(y)} Z`, col, 0); };
  let s = C(x, y - h * 0.4, h * 0.9, 'url(#fireGlow)', 0, '', 'opacity="0.8"');
  s += lua(h * 0.36, h, '#E8742E', 0) + lua(h * 0.28, h * 0.86, '#F59A3A', 1.3) + lua(h * 0.2, h * 0.68, '#FFC85A', 2.1) + lua(h * 0.11, h * 0.46, '#FFF0B0', 3.4);
  for (let k = 0; k < 8; k++) { const q = ((t * 0.9 + k / 8) % 1); s += C(x + Math.sin(k * 2.3 + t * 3) * h * 0.25, y - h * (0.4 + q * 0.9), 4 + (k % 3) * 2, '#FFD27A', 0, '', op(0.9 * (1 - q))); }
  return s; };

// ======================== 7 · 2/11/1965, bế con đến Lầu Năm Góc ========================
const sLauNamGoc = (t) => {
  const i = 8, p2 = at(i, 0.45);
  if (t < p2) {
    const z = 1 + 0.12 * pr(t, cs(i), p2);
    let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + cloud(200, 200, 0.9, 0.6) + cloud(860, 260, 0.8, 0.5);
    s += G(R(-200, 560, 1480, 1500, 0, '#7E9A5E', 0) + P('M-200,700 Q200,640 380,820 Q520,980 300,1300 Q160,1500 -200,1560 Z', '#6E8EA4', 0) + pentagonTop(640, 1000, 400) +
      P('M1000,1160 Q1100,1300 1280,1320', 'none', 26, '#9A9488') + P('M260,1300 Q520,1340 640,1260', 'none', 18, '#9A9488'), `translate(540 1000) scale(${f3(z)}) translate(-540 -1000)`);
    return s + CHIP('2/11/1965 · LẦU NĂM GÓC', popS(t, cs(i) + 0.3), 1180);
  }
  const k = pr(t, p2 - 0.3, ce(i) + 0.4);
  let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + facade(1180, 1) + lawn(1180);
  s += G(nvBe(0, 0, 820, { expr: 'nghiem', be: { expr: 'mim' } }, 2), `translate(${f1(lerp(220, 560, k))} ${f1(1500 + walkBob(t))})`);
  return s + smallChip(620 + 35, 600, 'VĂN PHÒNG McNAMARA', popS(t, p2 + 0.5), 26);
};

// ======================== 8 · đặt con xuống; ánh lửa hắt lên tường ========================
const sDatCon = (t) => {
  const i = 9, p2 = at(i, 0.25);
  if (t < p2 + 0.2) { // cận cảnh: bàn tay người cha vuốt tóc con
    const k = eio(pr(t, cs(i), p2));
    let s = R(0, 0, W, H, 0, '#6E8A4E', 0) + R(0, 0, W, 520, 0, 'url(#skyDusk)', 0) + facade(520, 0).replace(/opacity/g, 'opacity');
    s += lawn(520) + R(0, 0, W, H, 0, '#2A1E30', 0, '', 'opacity="0.18"');
    s += G(EBE({ expr: 'ngo', look: [-0.5, -0.6] }), 'translate(560 1420) scale(190)');
    s += G(E(0, 0, 150, 90, '#F2CDB0', 8, INK) + [0, 1, 2, 3].map(j => E(-120 + j * 70, 60, 34, 70, '#F2CDB0', 7, INK)).join('') + R(80, -110, 360, 180, 60, '#7A6650', 8, '#33281E'), `translate(${f1(lerp(860, 620, k))} ${f1(lerp(480, 720, k))}) rotate(-24)`);
    return s;
  }
  // tường đá, ánh cam bùng lên, khói, đám đông chạy tới (không lửa trên người)
  const a = p2 + 0.3, fl = 0.75 + 0.25 * Math.sin(t * 13) * Math.sin(t * 7.3);
  let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + facade(1260, 1, pr(t, a, a + 0.5) * fl) + lawn(1260, '#4E6238');
  s += G([400, 540, 680].map((x, j) => smoke(x, 1000, t, a + 0.3 + j * 0.2, 1.5)).join(''), '', 'filter="url(#blur6)" opacity="0.85"');
  s += E(540, 1300, 300, 70, '#FFB060', 0, '', op(0.55 * pr(t, a, a + 0.4) * fl));
  s += cotLua(540, 1290, 560 * eo(pr(t, a, a + 0.6)), t);
  s += crowdRun(t, a + 0.4, -1) + crowdRun(t, a + 0.6, 1);
  return s + R(0, 0, W, H, 0, '#000', 0, '', op(0.25 * (1 - pr(t, a, a + 0.3))));
};

// ======================== 9 · bé Emily được cứu; trời chiều trên bãi cỏ ========================
const sCuu = (t) => {
  const i = 9, p2 = at(i, 0.45);
  if (t < p2 + 0.3) {
    const k = pr(t, cs(i), p2 + 0.3);
    let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + facade(1220, 0) + lawn(1220, '#4E6238');
    s += smoke(260, 1150, t, cs(i) - 2, 1.6) + smoke(420, 1150, t, cs(i) - 2.4, 1.3);
    const x = lerp(520, 800, k), y = 1660 + walkBob(t);
    s += ngo(MY_A, x, y, 820, { pose: 'hold', expr: 'worried', walk: t * 7 }, 60);
    s += G(EBE({ pose: 'om', expr: 'ngac', look: [-0.8, -0.2] }), `translate(${f1(x + 120)} ${f1(y - 300)}) scale(${f3(0.46 * 820 / 5.5)})`);
    return s;
  }
  const k = pr(t, p2, ce(i));
  let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + R(0, 0, W, H, 0, '#3A2A4E', 0, '', op(0.35 + 0.3 * k)) + C(540, 980, 360, 'url(#sunGlow)', 0, '', op(0.6 - 0.4 * k));
  s += G(pentagonTop(540, 1180, 520, 0.22), '', 'opacity="0.85"') + lawn(1220, '#3E5030');
  s += [0, 1, 2, 3, 4].map(j => C(540 + Math.sin(t + j) * 30, 1100 - j * 140 - (t % 2) * 20, 60 + j * 26, '#8A8494', 0, '', op((0.35 - j * 0.06) * (1 - k * 0.7)))).join('');
  return s + T(540, 1080, '1933 – 1965', 44, '#F2E3BF', { font: F_SERIF, italic: true, w: 600, ex: op(pr(t, p2 + 0.6, p2 + 1.4)) });
};

// ======================== 10 · McNamara viết hồi ký, 1995 ========================
const sHoiKy = (t) => {
  const i = 14;
  let s = R(0, 0, W, H, 0, '#2A2420', 0) + R(0, 0, W, 1250, 0, 'url(#roomWall)', 0) + R(600, 180, 380, 460, 8, 'url(#skyNight)', 12, '#3A281C');
  s += G(pentagonTop(790, 560, 150, 0.3), '', 'opacity="0.55"') + [...Array(6)].map((_, k) => C(640 + k * 60, 250 + (k * 37) % 120, 3, '#F4F1E6', 0)).join('');
  s += C(260, 920, 520, 'url(#lampGlow)', 0) + [...Array(5)].map((_, k) => R(60 + k * 70, 300, 52, 300, 4, ['#5E4A3E', '#4E5A6A', '#6E5A3A', '#3E4A3E', '#5A3E3E'][k], 4)).join('') + R(40, 600, 400, 20, 0, '#4E3320', 0);
  s += nv('mcn_gia', 560, 1660, 960, { expr: 'buon', look: [-0.2, 0.7] }, 8);
  s += R(60, 1260, 960, 90, 10, 'url(#wood)', 7, '#2A1A10') + R(0, 1350, W, 570, 0, '#2A1E16', 0);
  s += G(R(-200, -20, 200, 30, 4, '#F8F1DE', 4, '#8A7A5E') + R(0, -20, 200, 30, 4, '#F4ECD6', 4, '#8A7A5E'), 'translate(560 1250)');
  s += P('M200,1260 L240,1060 L320,1060 L350,1260 Z', '#3E5A4A', 6) + P('M220,1060 L340,1060 L310,980 L250,980 Z', '#E9D9A6', 5);
  return s + smallChip(540, 120, 'IN RETROSPECT · 1995', popS(t, cs(i) + 0.3), 30);
};

// ======================== 11 · Bác gửi thư; Tố Hữu viết bài thơ; đường Mo-ri-xơn ========================
const moto = (x, y, s = 1, col = '#5E7A8E') => G(C(-60, 0, 30, '#2A2420', 6) + C(60, 0, 30, '#2A2420', 6) + P('M-60,0 L-20,-50 L40,-50 L60,0', col, 6) + P('M-30,-50 L-10,-110 L20,-110', 'none', 8, '#3A3430') +
  ngo({ gioi: 'nam', da: 'sang', mat: 'tron', eyes: 'hanh', brows: 'day', nose: 'cham', toc: 'ngan', mauToc: '#1C1410', mu: 'luoi_trai', mauMu: '#4E6A8A', ao: 'so_mi', mauAo: '#9AAA8A', quan: '#3A3E46', chan: 'dep' }, 0, -40, 200, { pose: 'reach' }, 70), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
let SV_I = 11, SV_A = 0, SV_B = 0;
const sVietNam = (t) => {
  const i = SV_I, a = SV_A, b = SV_B;
  if (t < a + 0.2) { // Bác viết thư chia buồn
    let s = R(0, 0, W, H, 0, '#1E1814', 0) + R(0, 0, W, 1250, 0, 'url(#roomWall)', 0) + C(300, 900, 560, 'url(#lampGlow)', 0);
    s += R(620, 220, 340, 420, 6, '#1E2A3A', 10, '#3A281C') + C(800, 360, 40, '#E9E3C8', 0, '', 'opacity="0.8"');
    s += nv('bac', 560, 1660, 920, { expr: 'xuc_dong', look: [-0.3, 0.7] }, 9);
    s += R(60, 1260, 960, 90, 10, 'url(#wood)', 7, '#2A1A10') + R(0, 1350, W, 570, 0, '#2A1E16', 0);
    s += P('M210,1260 L250,1060 L330,1060 L360,1260 Z', '#3E5A4A', 6) + P('M230,1060 L350,1060 L320,980 L260,980 Z', '#E9D9A6', 5) + C(290, 1060, 140, 'url(#lampGlow)', 0);
    s += G(R(-150, -12, 300, 26, 4, '#FBF6EA', 4) + P('M100,-30 L150,-80', 'none', 8, '#2E3E5C'), 'translate(620 1248) rotate(-4)');
    return s;
  }
  if (t < b + 0.2) { // Tố Hữu viết; báo Nhân Dân 8/11/1965
    let s = R(0, 0, W, H, 0, '#2A1E16', 0) + C(540, 700, 640, 'url(#lampGlow)', 0);
    s += nv('to_huu', 300, 1250, 820, { expr: 'xuc_dong', look: [0.5, 0.5] }, 10);
    s += G(R(-300, -400, 600, 800, 6, '#EFE9DA', 6, '#6E6658') + T(0, -320, 'NHÂN DÂN', 70, '#2A2420', { font: F_SERIF, w: 700 }) + P('M-270,-290 L270,-290', 'none', 4, '#2A2420') + T(0, -250, '8 – 11 – 1965', 28, '#4A4540', { w: 600 }) +
      T(0, -170, 'Ê-mi-li, con...', 50, '#2A2420', { font: F_SERIF, italic: true, w: 700 }) + T(0, -120, 'Tố Hữu', 30, '#4A4540', { font: F_SERIF, italic: true, w: 600 }) + pageLines(-150, -80, 300, 12, 34), `translate(760 900) rotate(3) scale(${f3(0.96 + 0.04 * pr(t, a, b))})`);
    return s;
  }
  // phố có biển tên đường Mo-ri-xơn
  const sc = (t * 120) % 1400;
  let s = R(0, 0, W, H, 0, 'url(#skyDay)', 0) + cloud(260, 220, 1) + cloud(820, 300, 0.8);
  s += [[60, '#E9D9A6'], [300, '#C9B8A0'], [560, '#E2C9A0'], [820, '#D4C2A8']].map(([x, col]) => R(x, 520, 240, 700, 0, col, 6) + [0, 1, 2].map(r => R(x + 40, 580 + r * 200, 160, 110, 4, '#7E8E9A', 5)).join('') + R(x, 900, 240, 40, 0, '#8A5E3E', 5)).join('');
  s += trunk(180, 760, 1240, 40) + canopy(180, 700, 160, '#5E7A4A') + R(0, 1220, W, 700, 0, '#7A7670', 0) + R(0, 1220, W, 40, 0, '#B8B2A6', 0) + [0, 1, 2, 3].map(k => R(k * 300 + 40 - (t * 200) % 300, 1560, 160, 16, 0, '#E9E3D6', 0)).join('');
  s += moto(lerp(1200, -200, (sc / 1400)), 1500, 1.4, '#5E7A8E') + moto(lerp(-200, 1200, ((sc + 700) % 1400) / 1400), 1680, 1.5, '#8E6E4E');
  s += R(746, 700, 18, 560, 4, '#6E7478', 5) + G(R(-200, -70, 400, 140, 12, '#2E5E9A', 8, '#F4F1E6') + T(0, -16, 'ĐƯỜNG', 34, '#F4F1E6', { w: 700 }) + T(0, 46, 'MO-RI-XƠN', 64, '#FFFFFF'), `translate(755 640) scale(${f3(popS(t, b + 0.3, 0.45))})`);
  return s;
};

// ======================== 12 · năm 1999, Emily gặp Tố Hữu ========================
const hoa = (x, y, s = 1) => G(P('M-40,0 L-60,-120 L60,-120 L40,0 Z', '#9AB4BE', 5) + [...Array(7)].map((_, k) => { const a = -Math.PI / 2 + (k - 3) * 0.4; return P(`M0,-120 L${f1(Math.cos(a) * 110)},${f1(-120 + Math.sin(a) * 110)}`, 'none', 5, '#4E6E3E') + C(Math.cos(a) * 120, -120 + Math.sin(a) * 120, 26, ['#F4E2A0', '#F4F1E6', '#E9C9D6'][k % 3], 4); }).join(''), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const sGap1999 = (t) => {
  const i = 16, p2 = at(i, 0.4);
  let s = R(0, 0, W, H, 0, '#EDE2C2', 0) + R(0, 1200, W, 720, 0, '#9A7A54', 0) + R(0, 1190, W, 20, 0, '#7A5E40', 0);
  s += R(620, 220, 360, 440, 8, '#CFE2EA', 12, '#7A5E40') + canopy(800, 420, 140, '#6E9A4E') + P('M800,220 L800,660 M620,440 L980,440', 'none', 8, '#7A5E40');
  s += R(860, 1060, 200, 140, 8, 'url(#wood)', 6, '#2A1A10') + hoa(960, 1060, 0.8);
  const reading = t >= p2;
  s += nv('anne_gia', 150, 1470, 720, { expr: 'cuoi', look: [0.6, 0] }, 11) + nv('christina', 330, 1480, 740, { expr: 'cuoi', look: [0.6, 0] }, 12);
  s += nv('emily', 520, 1500, 780, { expr: reading ? 'noi' : 'cuoi', pose: reading ? 'so' : 'noi', look: reading ? [0, 0.7] : [0.7, 0], talking: reading ? 1 : 0 }, 13);
  s += nv('to_huu_gia', 820, 1500, 800, { expr: reading ? 'xuc_dong' : 'cuoi', pose: reading ? 'dung' : 'noi', flip: true, look: [-0.7, 0] }, 14);
  s += smallChip(540, 120, '4/1999 · HÀ NỘI', popS(t, cs(i) + 0.3), 30);
  return s + smallChip(540, 200, 'GỬI ÔNG TỐ HỮU · EMILY MORRISON', popS(t, p2 + 0.3), 26);
};

// ======================== 13 · Lương tri không có biên giới ========================
const sBaiHoc = (t) => {
  const i = 18;
  let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + C(540, 760, 420, 'url(#sunGlow)', 0);
  // nửa trái: bãi cỏ Lầu Năm Góc, bé Emily; nửa phải: đê làng Việt Nam, trẻ em chạy
  s += `<clipPath id="nuaTrai"><path d="M0,560 L640,560 L440,1920 L0,1920 Z"/></clipPath><clipPath id="nuaPhai"><path d="M640,560 L1080,560 L1080,1920 L440,1920 Z"/></clipPath>`;
  s += G(R(0, 560, W, 1360, 0, '#C2BBAC', 0) + facade(1180, 0) + lawn(1180) + G(EBE({ expr: 'cuoi', look: [0.5, -0.3] }), 'translate(250 1420) scale(140)'), '', 'clip-path="url(#nuaTrai)"');
  s += G(R(0, 560, W, 1360, 0, '#9AB0A0', 0) + bamboo(760, 900, 260, '#4E6E3E', 0.7) + bamboo(980, 910, 240, '#56764A', 0.62) + R(0, 900, W, 300, 0, '#8A9A6A', 0) + R(0, 1180, W, 740, 0, 'url(#paddy)', 0) +
    [0, 1].map(j => ngo(HS(j ? 'nu' : 'nam', 'sang', j ? 'tet' : 'mai_bang', j ? '#E9E3D6' : '#C9D6C0', j), 700 + j * 170 + Math.sin(t * 2 + j) * 20, 1380 + walkBob(t, j), 420, { pose: 'cheer', expr: 'laugh', walk: t * 8 + j }, 80 + j)).join(''), '', 'clip-path="url(#nuaPhai)"');
  s += P('M640,560 L440,1920', 'none', 10, '#F2E3BF', 'opacity="0.8"');
  const k = popS(t, cs(i) + 0.2, 0.5);
  s += G(T(0, 0, 'ĐOÀN KẾT', 120, '#F2C84B', { font: F_SERIF, stroke: INK, sw: 14 }) + T(0, 130, 'VÌ HÒA BÌNH', 86, '#FBEFD6', { stroke: INK, sw: 12 }), `translate(540 300) scale(${f3(k)})`);
  return s;
};

// ======================== 14 · khép sách, ánh đèn ấm lên ========================
const sKhepSach = (t) => {
  const i = 19, k = 1 - eio(pr(t, at(i, 0.35), ce(i) - 0.4));
  let s = deskBg(t, 1 + 0.25 * pr(t, cs(i), ce(i)));
  s += bookOpen(540, 880, 0.98, k, 0.6 * pr(t, cs(i), at(i, 0.5)));
  return s + dust(t, 30, 3);
};
