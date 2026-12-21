// canh-3.js · cảnh mới của lời bản 4 (chủ kênh duyệt 19/12/2026): người cha có thật, "Hãy thử nghĩ xem",
// Bác Hồ / Tố Hữu / con tem, Emily 15 tuổi dưới gốc cây, bài học lòng nhân ái.

const NONG = (g, da, seed, o = {}) => Object.assign({ gioi: g, da, mat: seed % 2 ? 'tron' : 'trai_xoan', eyes: 'hanh', brows: 'manh', nose: 'cham', toc: g === 'nu' ? 'bui' : 'ngan', mauToc: '#1C1410', mu: 'non_la', mauMu: '#E6D3A0', ao: 'ba_ba', mauAo: ['#5E4A3A', '#3E4A3E', '#6E5A44', '#4A4E5A'][seed % 4], quan: '#2A2622', chan: 'tran' }, o);

// ======================== 2 · người cha trong bài thơ là có thật ========================
const sCoThat = (t) => {
  const i = 2, k = pr(t, cs(i), cs(i) + 1.0), p2 = at(i, 0.45);
  let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + C(760, 520, 300, 'url(#sunGlow)', 0) + hills(820, '#6E6A78', 50, 3) + R(0, 820, W, 380, 0, '#7E8EA0', 0);
  s += [0, 1, 2, 3].map(j => P(`M${80 + j * 240},${880 + j * 60} l140,0`, 'none', 5, '#C9D6E0', `opacity="${f3(0.5 + 0.3 * Math.sin(t * 2 + j))}"`)).join('');
  s += R(0, 1200, W, 720, 0, '#3E4A38', 0);
  const lo = pr(t, p2, p2 + 1.2); // bóng người dần hiện màu thật
  const man = nvBe(540, 1300, 920, { expr: 'nghiem', look: [0.3, -0.2], be: { expr: 'ngo', look: [-0.4, -0.4] } }, 2);
  s += G(man, '', `filter="url(#sil)" opacity="${f3(1 - lo)}"`) + G(man, '', op(lo));
  s += smallChip(540, 120, 'NGƯỜI CHA CÓ THẬT', popS(t, p2 + 0.2), 30);
  return s + G(R(0, 0, W, H, 0, '#F4ECD6', 0), '', op(1 - k));
};

// ======================== 10 · Hãy thử nghĩ xem... ========================
const sNghiXem = (t) => {
  const i = 10, a = at(i, 0.22), b = at(i, 0.72);
  if (t < a + 0.2) { // hai bờ đại dương: ông ở bên này, Việt Nam ở bên kia
    let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + R(0, 820, W, 1100, 0, 'url(#sea)', 0);
    s += [0, 1, 2, 3, 4].map(j => P(`M${(j * 260 + t * 40) % 1200 - 100},${900 + j * 70} q40,-14 80,0 t80,0`, 'none', 4, '#C9D6E0', 'opacity="0.5"')).join('');
    s += P('M-20,1180 Q200,1120 360,1160 L360,1920 L-20,1920 Z', '#9A9488', 6) + P('M720,1150 Q900,1090 1100,1130 L1100,1920 L720,1920 Z', '#6E8A4E', 6);
    s += bamboo(900, 1140, 220, '#3E5A34', 0.6) + hut(1000, 1150, 0.35);
    s += nv('morrison', 190, 1560, 640, { expr: 'nghiem', look: [0.8, -0.2] }, 2);
    s += ngo(NONG('nu', 'sang', 1), 860, 1520, 480, { expr: 'neutral' }, 31) + ngo(NONG('nam', 'ngam', 2), 990, 1540, 500, { expr: 'neutral', flip: true }, 32);
    s += smallChip(190, 860, 'NƯỚC MỸ', 1, 26) + smallChip(900, 860, 'VIỆT NAM', 1, 26);
    return s;
  }
  if (t < b + 0.2) { // người Việt: không cùng dân tộc, không cùng tiếng nói
    let s = R(0, 0, W, H, 0, 'url(#skyDay)', 0) + C(860, 260, 220, 'url(#sunGlow)', 0) + hills(780, '#9AAAB8', 50, 6) + bamboo(100, 820, 260, '#4E6E3E', 0.7) + hut(330, 825, 0.45) + bamboo(980, 825, 260, '#4E6E3E', 0.7);
    s += R(0, 820, W, 1100, 0, 'url(#paddy)', 0) + riceRows(840, 1920, t);
    s += ngo(NONG('nu', 'sang', 1), 230, 1410, 640, { expr: 'smile', pose: 'hold' }, 33) + ngo(NONG('nam', 'ngam', 2), 520, 1430, 680, { expr: 'neutral', pose: 'stand' }, 34);
    s += ngo({ gioi: 'nu', tuoi: 'tre_em', da: 'sang', mat: 'tron', eyes: 'tre', brows: 'manh', nose: 'cham', toc: 'tet', mauToc: '#1C1410', ao: 'ba_ba', mauAo: '#E9E3D6', quan: '#2A2622', chan: 'tran' }, 760, 1440, 430, { expr: 'happy', pose: 'wave' }, 35);
    s += ngo(NONG('nu', 'ngam', 3, { tuoi: 'gia', mu: 'khan_vuong', mauMu: '#3A3430' }), 920, 1420, 600, { expr: 'smile' }, 36);
    return s;
  }
  // ông đã đặt con mình xuống
  let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + facade(1180, 0) + lawn(1180, '#4E6238') + R(0, 0, W, H, 0, '#2A1E30', 0, '', 'opacity="0.2"');
  s += C(540, 1400, 420, 'url(#warmGlow)', 0, '', op(0.7));
  s += G(EBE({ expr: 'ngo', look: [0.4, -0.5] }), 'translate(540 1420) scale(170)');
  return s;
};

// ======================== 11–13 · Bác Hồ, Tố Hữu, con tem và tên đường ========================
const sBac = (t) => { SV_I = 11; SV_A = ce(11) + 9; SV_B = SV_A; return sVietNam(t); };
const sToHuuViet = (t) => { SV_I = 12; SV_A = cs(12) - 99; SV_B = ce(12) + 9; return sVietNam(t); };
const tem = (x, y, s = 1) => { // con tem 12 xu năm 1965: chân dung ông trên nền lửa, đoàn người tuần hành vì hòa bình
  let g = R(-200, -260, 400, 520, 6, '#FBF6EA', 0) + [...Array(14)].map((_, k) => C(-200 + k * 30.8, -260, 9, '#2A1E16', 0) + C(-200 + k * 30.8, 260, 9, '#2A1E16', 0)).join('') +
    [...Array(18)].map((_, k) => C(-200, -260 + k * 30.6, 9, '#2A1E16', 0) + C(200, -260 + k * 30.6, 9, '#2A1E16', 0)).join('');
  g += R(-170, -230, 340, 400, 4, '#E9A65A', 4, '#6E4A2A') + E(0, -20, 150, 190, '#F2C46A', 0, '', 'opacity="0.8"') + E(0, 40, 110, 140, '#FBE3A0', 0, '', 'opacity="0.7"');
  g += `<g transform="translate(0 150) scale(62)" filter="url(#silWarm)">${NV.ve({ ai: 'morrison', expr: 'nghiem' })}</g>`;
  g += [-130, -80, -30, 20, 70, 120].map((dx, k) => G(C(0, -30, 12, '#4A3A2E', 0) + R(-10, -18, 20, 34, 6, '#4A3A2E', 0), `translate(${dx} ${130 + (k % 2) * 4})`)).join('');
  g += T(-150, -190, '12 xu', 28, '#4A2A1A', { a: 'start', w: 800 }) + T(0, 215, 'NORMAN MORRISON · 1965', 22, '#2A1E16', { w: 800 });
  return G(g, `translate(${f1(x)} ${f1(y)}) scale(${f3(s)}) rotate(-4)`);
};
const sTem = (t) => {
  const i = 13, p2 = at(i, 0.55);
  if (t < p2 + 0.2) {
    let s = R(0, 0, W, H, 0, '#2A1E16', 0) + C(540, 700, 640, 'url(#lampGlow)', 0) + P('M0,820 L1080,760 L1080,1920 L0,1920 Z', 'url(#wood)', 0);
    s += tem(540, 820, 1.25 * popS(t, cs(i) + 0.2, 0.5));
    return s + smallChip(540, 1480, '22/11/1965', popS(t, cs(i) + 0.8), 30);
  }
  SV_I = 13; SV_A = cs(13) - 99; SV_B = cs(13) - 99; return sVietNam(t);
};

// ======================== 15 · Emily 15 tuổi đọc bài thơ dưới gốc cây ========================
const firTree = (x, y, s = 1) => G(R(-24, -60, 48, 200, 6, '#5A4632', 5) + [0, 1, 2, 3].map(k => P(`M${-220 + k * 40},${-60 - k * 150} L0,${-330 - k * 150} L${220 - k * 40},${-60 - k * 150} Z`, ['#2E4A34', '#365638', '#3E6040', '#466A46'][k], 6, '#1A2A1E')).join(''), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const sLinhSam = (t) => {
  const i = 15, p2 = at(i, 0.6);
  let s = R(0, 0, W, H, 0, 'url(#skyDay)', 0) + cloud(260, 220, 1) + hills(900, '#9AAAB8', 40, 4) + R(0, 900, W, 1020, 0, '#7E9A5E', 0);
  s += firTree(300, 1240, 1.3) + firTree(820, 1180, 1.0) + firTree(980, 1260, 1.2);
  s += E(420, 1490, 260, 40, '#000', 0, '', 'opacity="0.15"');
  s += nv('emily', 440, 1500, 700, { expr: t < p2 ? 'buon' : 'xuc_dong', pose: 'so', look: [0, 0.7] }, 13);
  s += smallChip(540, 120, 'EMILY · 15 TUỔI', popS(t, cs(i) + 0.3), 30);
  return s;
};

// ======================== 17 · bài học: lòng nhân ái không cần chung dòng máu ========================
const sNhanAi = (t) => {
  const i = 17;
  let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + C(540, 600, 420, 'url(#sunGlow)', 0, '', op(0.8));
  s += hills(980, '#5E6A5A', 40, 3) + bamboo(120, 1020, 240, '#3E5A34', 0.7) + bamboo(960, 1020, 260, '#3E5A34', 0.7) + R(0, 1020, W, 900, 0, 'url(#paddy)', 0);
  s += G(nv('morrison', 540, 1000, 560, { expr: 'mim', look: [0, 0.4] }, 2), '', `opacity="${f3(0.35 + 0.1 * Math.sin(t * 1.5))}"`);
  s += ngo(NONG('nu', 'sang', 1), 220, 1370, 600, { expr: 'smile', look: [0.3, -0.6] }, 37) + ngo(NONG('nam', 'ngam', 2), 430, 1390, 640, { expr: 'smile', look: [0.2, -0.6] }, 38);
  s += ngo({ gioi: 'nam', tuoi: 'tre_em', da: 'sang', mat: 'tron', eyes: 'tre', brows: 'manh', nose: 'cham', toc: 'mai_bang', mauToc: '#1C1410', ao: 'ba_ba', mauAo: '#C9D6C0', quan: '#2A2622', chan: 'tran' }, 650, 1400, 420, { expr: 'happy', look: [-0.2, -0.7] }, 39);
  s += ngo(NONG('nu', 'ngam', 3), 860, 1380, 620, { expr: 'smile', look: [-0.3, -0.6], flip: true }, 40);
  const k = popS(t, cs(i) + 0.3, 0.5);
  s += G(T(0, 0, 'LÒNG NHÂN ÁI', 104, '#F2C84B', { font: F_SERIF, stroke: INK, sw: 14 }) + T(0, 110, 'KHÔNG CẦN CHUNG DÒNG MÁU', 58, '#FBEFD6', { stroke: INK, sw: 10 }), `translate(540 290) scale(${f3(k)})`);
  return s;
};
