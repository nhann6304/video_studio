// canh-3.js · cảnh câu 19–24: "con đại bàng trên trời cao", thơ Tố Hữu, Bác viếng, cậu con trai Nguyễn Chí Vịnh đi tiếp con đường

// ======================== 19 · Phạm Văn Đồng: "mất một con đại bàng trên trời cao" ========================
const peaks = (y, col, seed = 1, h = 420) => { let d = `M-60,${y}`; for (let k = 0; k <= 8; k++) { const x = -60 + k * 150, py = y - h * (0.45 + 0.55 * Math.abs(Math.sin(k * 1.7 + seed))); d += ` L${f1(x + 75)},${f1(py)} L${f1(x + 150)},${f1(y - h * 0.2 * Math.abs(Math.cos(k + seed)))}`; } return P(d + ` L1140,1920 L-60,1920 Z`, col, 0); };
const cloud = (x, y, s = 1, o = 0.9) => G(C(-60, 0, 50, '#FBFAF6', 0) + C(0, -24, 64, '#FBFAF6', 0) + C(66, 0, 48, '#FBFAF6', 0) + R(-110, 0, 220, 40, 20, '#FBFAF6', 0), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`, op(o));
const sDaiBang = (t) => {
  const i = 19, p2 = at(i, 0.26), p4 = at(i, 0.68);
  if (t < p2) {
    let s = R(0, 0, W, H, 0, 'url(#hall)', 0) + C(540, 600, 600, 'url(#warmGlow)', 0) + R(380, 240, 320, 380, 8, '#6E5034', 8, '#2A1A10') + R(400, 260, 280, 340, 4, '#EDE4CF', 0) +
      `<svg x="400" y="260" width="280" height="340" viewBox="-1.5 -5.2 3.0 3.64">${NV.ve({ ai: 'nct', ao: 'dai_tuong', expr: 'mim' })}</svg>` + P('M380,240 L470,240 L380,330 Z', '#1E1A18', 0);
    s += nv('dong', 540, 1640, 900, { expr: 'xuc_dong', talking: 1 }, 15);
    s += R(330, 1240, 420, 400, 12, '#5A3E26', 8, '#2A1A10') + P('M700,1240 L760,1100', 'none', 8, '#3A3A40') + G(R(-30, -30, 60, 60, 26, '#B9BCC2', 5), 'translate(760 1080) rotate(-30)');
    return s;
  }
  const k = pr(t, p2, ce(i)), zk = eio(pr(t, p4, ce(i)));
  let s = R(0, 0, W, H, 0, 'url(#skyHigh)', 0) + C(820, 260, 300, 'url(#sunGlow)', 0);
  let g = peaks(1300, '#9AAAB8', 1, 520) + cloud(200, 1000, 1.6) + peaks(1500, '#7E9488', 3, 460) + cloud(860, 1200, 1.4) + peaks(1700, '#5E7A6A', 5, 380);
  g += R(-200, 1700, 1480, 600, 0, '#8EA878', 0) + [0, 1, 2, 3].map(j => R(-200 + j * 380, 1720, 360, 160, 0, j % 2 ? '#A9C08A' : '#7E9A6A', 2, '#5E7A4E')).join('');
  for (let j = 0; j < 6; j++) g += ng('nong_dan', 120 + j * 170, 1830, 70, { pose: 'reach', expr: 'neutral' }, 60 + j);
  s += zoomAt(g, 540, lerp(1100, 1780, zk), lerp(1, 3.2, zk), 540, lerp(1100, 1300, zk));
  s += cloud(lerp(-200, 1300, k), 420, 1.0, 0.7) + eagle(lerp(260, 640, k), lerp(560, 460, k) + Math.sin(t * 1.5) * 20, lerp(1.0, 0.8, zk), Math.sin(t * 2.2) * 0.25, 6);
  return s;
};

// ======================== 20 · Tố Hữu: "Sáng trong như ngọc một con người" ========================
const sToHuu = (t) => {
  const i = 20, p2 = at(i, 0.4);
  if (t < p2 + 0.6) {
    let s = R(0, 0, W, H, 0, '#1E1814', 0) + R(0, 0, W, 1250, 0, 'url(#roomWall)', 0) + R(640, 260, 320, 420, 6, '#1E2A3A', 10, '#3A281C') + C(820, 380, 40, '#E9E3C8', 0, '', 'opacity="0.8"');
    s += C(300, 900, 520, 'url(#lampGlow)', 0);
    s += nv('to_huu', 560, 1660, 920, { expr: 'xuc_dong', look: [-0.3, 0.6] }, 16);
    s += R(60, 1260, 960, 90, 10, 'url(#wood)', 7, '#2A1A10') + R(0, 1350, W, 570, 0, '#2A1E16', 0);
    s += P('M210,1260 L250,1060 L330,1060 L360,1260 Z', '#3E5A4A', 6) + P('M230,1060 L350,1060 L320,980 L260,980 Z', '#E9D9A6', 5) + C(290, 1060, 140, 'url(#lampGlow)', 0);
    s += G(R(-150, -12, 300, 26, 4, '#FBF6EA', 4) + P('M100,-30 L150,-80', 'none', 8, '#2E3E5C'), 'translate(620 1248) rotate(-4)');
    return s;
  }
  const line = 'Sáng trong như ngọc một con người', n = Math.round(line.length * pr(t, p2 + 0.6, ce(i) - 0.3));
  let s = R(0, 0, W, H, 0, '#2A1E16', 0) + C(540, 700, 640, 'url(#lampGlow)', 0) + G(R(-420, -520, 840, 1040, 10, '#F6EEDA', 6, '#8A7A5E') + [...Array(10)].map((_, k) => P(`M-360,${-400 + k * 90} L360,${-400 + k * 90}`, 'none', 2, '#D9CDB0')).join(''), 'translate(540 760) rotate(-2)');
  s += G(T(0, 0, line.slice(0, n), 52, '#3A2A1E', { font: F_SERIF, italic: true, w: 600 }) + T(0, 120, n >= line.length ? '— Tố Hữu' : '', 40, '#6B5240', { font: F_SERIF, italic: true, w: 600 }), 'translate(540 700) rotate(-2)');
  return s;
};

// ======================== 21 · tối ấy Bác đến viếng; máy quay được mời ra ngoài ========================
const camera = (x, y, s = 1) => G(R(-80, -60, 160, 110, 10, '#2E2E34', 5) + C(-36, -84, 34, '#3A3A40', 5) + C(36, -84, 34, '#3A3A40', 5) + R(80, -36, 70, 60, 6, '#4A4A52', 5) + C(150, -6, 24, '#8EA6B8', 4), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const wreath = (x, y, s = 1) => G(C(0, 0, 120, 'none', 34, '#F2EEE4') + [...Array(10)].map((_, k) => C(Math.cos(k * 0.628) * 120, Math.sin(k * 0.628) * 120, 18, k % 3 ? '#FBF8F0' : '#E2D7A8', 3, '#8A8270')).join('') + P('M-30,110 L-60,260 M30,110 L60,260', 'none', 6, '#4A4A52') + R(-70, 100, 140, 40, 6, '#E9E3D6', 3, '#6A6458'), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const portraitFrame = (x, y, s = 1) => G(R(-170, -220, 340, 420, 10, '#4E3320', 8, '#1E130D') + R(-146, -196, 292, 372, 4, '#EDE4CF', 0) +
  `<svg x="-146" y="-196" width="292" height="372" viewBox="-1.5 -5.2 3.0 3.82">${NV.ve({ ai: 'nct', ao: 'dai_tuong', expr: 'mim' })}</svg>` + P('M-170,-220 L-90,-220 L-170,-140 Z', '#1E1A18', 0), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const sVieng = (t) => {
  const i = 21, p2 = at(i, 0.48), ke = eo(pr(t, cs(i) + 0.3, at(i, 0.35))), kc = eo(pr(t, p2, ce(i)));
  let s = R(0, 0, W, H, 0, 'url(#hall)', 0) + R(0, 1200, W, 720, 0, '#1A1614', 0) + C(540, 560, 520, 'url(#warmGlow)', 0);
  s += portraitFrame(540, 560, 1.0) + wreath(230, 760, 0.9) + wreath(850, 760, 0.9);
  s += R(40, 380, 150, 820, 6, '#0E0C0B', 6, '#3A302A') + C(115, 300, 160, 'url(#moonGlow)', 0);
  s += [0, 1, 2].map(j => sil(ng('can_bo', 330 + j * 160, 1520, 560, { pose: 'stand', expr: 'sad' }, 70 + j))).join('');
  s += nv('bac', lerp(-80, 260, ke), 1560, 760, { expr: 'xuc_dong', look: [0.6, 0] }, 7);
  s += ng('', lerp(870, 1240, kc), 1580, 720, Object.assign({}, CANBO, { mu: null, ao: 'so_mi', mauAo: '#5A6070', expr: 'sad', look: [-0.6, 0.3] }), 72) + camera(lerp(1010, 1380, kc), lerp(1180, 1240, kc), 0.9);
  return s;
};

// ======================== 22 · Bác đứng lặng đầu linh cữu, xoa đầu cậu bé ========================
const BE = { gioi: 'nam', tuoi: 'tre_em', da: 'sang', mat: 'tron', eyes: 'tre', brows: 'day', nose: 'tron', toc: 'mai_bang', mauToc: '#1C1410', ao: 'so_mi', mauAo: '#EDEAE2', quan: '#2E3440', chan: 'dep' };
const ME = { gioi: 'nu', da: 'sang', mat: 'trai_xoan', eyes: 'cong', brows: 'manh', nose: 'cham', toc: 'bui', mauToc: '#1A1210', ao: 'ba_ba', mauAo: '#2A2622', quan: '#1E1A18', chan: 'dep' };
const sLinhCuu = (t) => {
  const i = 22, p2 = at(i, 0.5);
  let s = R(0, 0, W, H, 0, 'url(#hall)', 0) + C(540, 420, 560, 'url(#warmGlow)', 0) + portraitFrame(540, 330, 0.7) + wreath(190, 520, 0.7) + wreath(890, 520, 0.7);
  s += R(0, 1000, W, 920, 0, '#1A1614', 0);
  s += P('M150,830 L930,830 L980,1010 L100,1010 Z', '#5E4632', 6) + P('M170,800 L910,800 L960,940 L120,940 Z', '#6E3E36', 6, '#2A1A14') + star(540, 868, 44, '#B99A4E', 4);
  s += P('M120,940 L960,940 L970,985 L110,985 Z', '#5A342E', 4, '#2A1A14') + [260, 400, 680, 820].map(x => C(x, 812, 16, '#FBF8F0', 3, '#8A8270')).join('');
  s += nv('bac', 230, 1500, 820, { expr: 'xuc_dong', pose: t < p2 ? 'om_nguc' : 'vo_vai', look: [0.4, 0.4] }, 7);
  if (t < p2) s += R(252, 1010, 46, 40, 6, '#FBF8F0', 3, '#8A8270');
  s += ng('', 555, 1500, 660, Object.assign({}, BE, { expr: 'sad', look: [-0.4, -0.3] }), 73) + ng('', 800, 1500, 800, Object.assign({}, ME, { expr: 'sad', look: [-0.5, 0.2] }), 74);
  return s;
};

// ======================== 23 · cậu bé ấy là Nguyễn Chí Vịnh; đưa bộ đội đi gìn giữ hòa bình ========================
// máy bay vận tải nhìn ngang, cửa đuôi hạ xuống
const cargoPlane = (x, y, s = 1) => G(
  P('M-470,40 L-560,-170 L-480,-170 L-380,-30 Z', '#C9CDD2', 6) + P('M-430,-10 Q-470,-70 -420,-80 L380,-80 Q470,-80 520,-20 Q540,20 500,40 L-430,40 Z', '#E4E7EA', 6) +
  P('M380,-80 Q470,-80 520,-20 L470,-20 Q440,-56 380,-60 Z', '#9EB8C8', 4) + [...Array(7)].map((_, k) => C(-280 + k * 90, -36, 13, '#8EA6B8', 4)).join('') +
  P('M-120,-20 L120,-20 L260,110 L170,110 Z', '#B9BEC4', 6) + R(-40, 60, 120, 50, 22, '#9AA0A8', 5) + R(150, 60, 120, 50, 22, '#9AA0A8', 5) +
  P('M-430,40 L-560,150 L-470,170 L-380,40 Z', '#7A8088', 6) + P('M-415,40 L-520,140 L-470,150 L-392,40 Z', '#3A3E44', 0) +
  C(-280, 64, 22, '#2A2622', 5) + C(330, 64, 22, '#2A2622', 5), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
// cờ xanh nhạt có biểu tượng tròn trắng (không chữ)
const flagLHQ = (x, y, t, s = 1) => { const w = Math.sin(t * 3) * 10;
  return G(P('M0,0 L0,-520', 'none', 12, '#5A5048') + C(0, -526, 12, '#C9A45C', 4) +
    P(`M6,-510 Q90,${f1(-530 + w)} 180,-510 Q270,${f1(-490 - w)} 330,-505 L330,-330 Q270,${f1(-315 - w)} 180,-335 Q90,${f1(-355 + w)} 6,-335 Z`, '#6FA8DC', 5) +
    C(168, -422, 46, 'none', 6, '#FFFFFF') + C(168, -422, 22, 'none', 4, '#FFFFFF') + P('M122,-422 L214,-422 M168,-468 L168,-376', 'none', 4, '#FFFFFF') +
    P('M112,-392 Q100,-440 132,-474 M224,-392 Q236,-440 204,-474', 'none', 6, '#FFFFFF'), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`); };
const sVinhCon = (t) => {
  const i = 23, p2 = at(i, 0.42), kx = eio(pr(t, p2 - 0.3, p2 + 0.3));
  let s = '';
  if (kx < 1) {   // cậu bé → Thượng tướng Nguyễn Chí Vịnh
    const km = eio(pr(t, cs(i) + 0.9, at(i, 0.24)));
    let a = R(0, 0, W, H, 0, 'url(#hall)', 0) + C(540, 760, 680, 'url(#warmGlow)', 0) + dust(t, 30, 6);
    if (km < 1) a += G(ng('', 540, 1640, 700, Object.assign({}, BE, { expr: 'sad', look: [0, -0.3] }), 73), `translate(540 1640) scale(${f3(lerp(1, 1.15, km))}) translate(-540 -1640)`, op(1 - km));
    if (km > 0) a += G(nv('vinh', 540, 1760, 1180, { expr: 'mim' }, 9), '', op(km));
    const kc = popS(t, at(i, 0.22), 0.45);
    if (kc > 0) a += G(R(-400, -90, 800, 180, 24, '#1B0F0B', 5, '#C9A45C', 'opacity="0.92"') + T(0, -6, 'NGUYỄN CHÍ VỊNH', 64, '#F2C84B', { font: F_SERIF }) +
      T(0, 52, '1959 – 2023 · THƯỢNG TƯỚNG', 30, '#E9D9B5', { w: 700 }), `translate(540 480) scale(${f3(kc)})`);
    s += G(a, '', op(1 - kx));
  }
  if (kx > 0) {   // tiễn bộ đội mũ nồi xanh lên máy bay
    const k = pr(t, p2, ce(i) + 0.4);
    let b = R(0, 0, W, H, 0, 'url(#skyDay)', 0) + C(860, 300, 260, 'url(#sunGlow)', 0) + hills(1010, '#A9B8C2', 30, 2) + R(0, 1020, W, 900, 0, '#A3A196', 0) +
      P('M-20,1140 L1100,1120', 'none', 8, '#F2EEE4', 'opacity="0.7" stroke-dasharray="70 50"');
    b += G(cargoPlane(0, 0, 1), `translate(${f1(lerp(660, 640, k))} 960) scale(-0.8 0.8)`) + flagLHQ(1010, 1240, t, 0.55);
    [0, 1, 2].forEach(j => { const x = lerp(470, 640, k) + j * 120; b += nv('linh_moi', x, 1380 + walkBob(t, j * 1.3) * 0.5, 430, { mu: 'noi_xanh', expr: 'cuoi', look: [0.8, 0] }, 20 + j); });
    b += nv('vinh', 230, 1720, 900, { pose: 'vay', expr: 'cuoi', look: [0.7, 0] }, 9);
    b += CHIP('MŨ NỒI XANH VIỆT NAM · TỪ NĂM 2014', popS(t, at(i, 0.6), 0.4), 120);
    s += G(b, '', op(kx));
  }
  return s;
};

// ======================== 24 · cánh chim bằng đã bay đi; con ông đi tiếp ========================
const sKet = (t) => {
  const i = 24, k = pr(t, cs(i) - 0.3, ce(i) + 0.9), kp = eio(pr(t, at(i, 0.3), ce(i)));
  const kw = eio(pr(t, cs(i), ce(i) + 0.9));
  let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + C(540, 600, 420, 'url(#sunGlow)', 0) + C(540, 640, 110, '#F6E3B0', 0, '', 'opacity="0.9"');
  s += cloud(200, 240, 1.2, 0.5) + cloud(880, 180, 1.0, 0.45);
  s += peaks(1000, '#7A8494', 2, 300) + peaks(1100, '#5E6E66', 4, 240);
  s += R(0, 1080, W, 840, 0, '#6E7A4E', 0) + P('M300,1920 Q460,1400 520,1180 Q534,1110 538,1088 L546,1088 Q552,1110 566,1180 Q630,1400 800,1920 Z', '#C9B48A', 5, '#5A4A32');
  s += nv('vinh', lerp(552, 545, kw), lerp(1190, 1125, kw) + walkBob(t) * 0.25, lerp(300, 210, kw), { back: true }, 9);
  s += eagle(lerp(380, 900, k), lerp(720, 260, k) + Math.sin(t * 1.4) * 16, lerp(1.0, 0.45, k), Math.sin(t * 2.2) * 0.3, -14);
  return s;
};
