// canh-1.js · đồ vẽ riêng tập Emily + cảnh câu 0–6 (trang sách lớp 5 → lá thư gửi vợ)
// Dùng lại đồ vẽ chung của tập Nguyễn Chí Thanh (do-vat-nct/): jet, smoke, hills, cloud, trunk, canopy, walkBob...

// ======================== đồ vẽ chung tập này ========================
const EBE = (o = {}) => NV.be(Object.assign({ pose: 'dung', expr: 'mim', noShadow: true, blink: BLS.song(NOW, 21).blink ? 1 : 0 }, o));
// bố bế con: bé ngồi trên cẳng tay phải (phía người xem), đầu tựa bên vai bố
const omBe = (o = {}) => `<g transform="translate(1.24 -1.4) scale(0.46)">${EBE(Object.assign({ pose: 'om', expr: 'cuoi', look: [-0.6, -0.3] }, o))}</g>`;
const nvBe = (x, y, h, o = {}, seed = 1) => nv('morrison', x, y, h, Object.assign({ pose: 'be', om: omBe(o.be || {}) }, o), seed);
// người thường kiểu Âu Mỹ (vẽ bằng nguoi.js), mỗi người một gương mặt
const MY_A = { gioi: 'nam', da: 'trang_hong', mat: 'vuong', eyes: 'hanh', brows: 'day', nose: 'moc', toc: 'ngoi_lech', mauToc: '#6B4A32', ao: 'so_mi', mauAo: '#6E7A88', quan: '#3A3E46', chan: 'giay' };
const MY_B = { gioi: 'nu', da: 'trang_hong', mat: 'trai_xoan', eyes: 'cong', brows: 'manh', nose: 'cham', toc: 'ngan', mauToc: '#8A6A44', ao: 'so_mi', mauAo: '#9A8A6E', quan: '#4A4640', chan: 'giay' };
const MY_C = { gioi: 'nam', tuoi: 'gia', da: 'trang_hong', mat: 'dai', eyes: 'gia', brows: 'ram', nose: 'to', toc: 'ngan', mauToc: '#C9C3BA', kinh: 'tron', ao: 'so_mi', mauAo: '#5E6650', quan: '#34362E', chan: 'giay' };
const MY_D = { gioi: 'nu', da: 'sang', mat: 'tron', eyes: 'tron', brows: 'manh', nose: 'cham', toc: 'bui', mauToc: '#4A3426', ao: 'so_mi', mauAo: '#7A6A8A', quan: '#3A3640', chan: 'giay' };
const ngo = (base, x, y, h, o = {}, seed = 1) => { const L = BLS.song(NOW, seed);
  return BLS.place(BLS.nguoi(Object.assign({}, base, { blink: L.blink, tilt: L.tilt, nod: L.nod }, o)), { x, y, h, flip: !!o.flip }); };

// bàn học, đèn bàn, cuốn sách Tiếng Việt 5 (vẽ lại kiểu kênh, không logo nhà xuất bản)
const deskBg = (t, warm = 1) => {
  let s = R(0, 0, W, H, 0, '#241A14', 0) + R(0, 0, W, 980, 0, 'url(#roomWall)', 0);
  s += R(700, 170, 300, 380, 8, '#2E3A4E', 10, '#3A281C') + P('M850,170 L850,550 M700,360 L1000,360', 'none', 8, '#3A281C') + C(930, 250, 34, '#E9E3C8', 0, '', 'opacity="0.7"');
  s += C(330, 760, 620 * warm, 'url(#lampGlow)', 0);
  s += P('M0,980 L1080,980 L1080,1920 L0,1920 Z', 'url(#wood)', 0) + R(0, 972, W, 22, 0, '#5E4026', 0) + [1100, 1320, 1600].map(y => P(`M0,${y} Q540,${y - 20} 1080,${y}`, 'none', 3, '#3E2A18', 'opacity="0.35"')).join('');
  // đèn bàn
  s += P('M140,1000 L180,1000 L170,640 L150,640 Z', '#3E5A4A', 6) + E(160, 1004, 90, 20, '#2E4236', 6) + P('M60,640 L260,640 L210,520 L110,520 Z', '#E9D9A6', 6) + C(160, 660, 200 * warm, 'url(#lampGlow)', 0);
  // chồng vở, bút, cốc
  s += G(R(-150, -40, 300, 50, 6, '#6E8A9A', 5) + R(-140, -80, 280, 44, 6, '#C9B48A', 5) + R(-160, -120, 300, 44, 6, '#8E6E9A', 5), 'translate(900 1120) rotate(-6)');
  s += G(R(-8, -110, 16, 220, 4, '#2E5E8E', 4) + P('M-8,110 L0,140 L8,110 Z', '#E9D9A6', 3), 'translate(780 1300) rotate(62)');
  return s;
};
// trang sách: chữ là các vạch xám (không chép thơ lên trang); tựa và tên tác giả viết rõ
const pageLines = (x, y, w, n, gap = 34, from = 0) => [...Array(n)].map((_, k) => R(x, y + k * gap, w * (k % 4 === 3 ? 0.62 : 0.94 - ((k * 37 + from) % 9) * 0.03), 9, 4, '#B8AC92', 0)).join('');
const THO = ['Ê-mi-li, con ôi!', 'Trời sắp tối rồi...', 'Cha không bế con về được nữa!', 'Khi đã sáng bùng lên ngọn lửa,', 'Con sẽ ôm lấy mẹ mà hôn', 'Cho cha nhé.'];
const bookOpen = (cx, cy, s, k = 1, glow = 0, doc = 1) => {
  // k: 0 = đang gập (thấy bìa), 1 = mở hẳn
  if (k < 0.5) { const sx = 1 - k * 2;
    return G(R(0, -330, 470, 660, 14, '#5E8A6E', 7, '#2A3A2E') + R(16, -314, 438, 628, 10, 'none', 3, '#E9DCA8', 'opacity="0.7"') +
      T(235, -235, 'TIẾNG VIỆT', 58, '#FBF3DA', { stroke: '#2A3A2E', sw: 8 }) + T(235, 20, '5', 170, '#F2C84B', { font: F_SERIF, stroke: '#2A3A2E', sw: 10 }) +
      T(235, 100, 'TẬP MỘT', 40, '#FBF3DA', { w: 700 }) + C(235, 215, 62, '#E9DCA8', 5, '#2A3A2E') + P('M203,233 Q235,180 267,233 Z', '#5E8A6E', 4, '#2A3A2E') + C(235, 196, 13, '#F2C84B', 3, '#2A3A2E') +
      P('M0,-330 L0,330', 'none', 10, '#2A3A2E'), `translate(${f1(cx - 235 * s * Math.max(sx, 0.02))} ${f1(cy)}) scale(${f3(s * Math.max(sx, 0.02))} ${f3(s)})`); }
  const k2 = (k - 0.5) * 2;
  let p = E(0, 340, 520, 30, '#000', 0, '', 'opacity="0.25"');
  p += P('M-500,-330 Q-250,-350 0,-320 L0,340 Q-250,320 -500,340 Z', '#F4ECD6', 6, '#8A7A5E') + P('M500,-330 Q250,-350 0,-320 L0,340 Q250,320 500,340 Z', '#F8F1DE', 6, '#8A7A5E');
  p += P('M-40,-322 Q0,-300 40,-322 L40,340 Q0,330 -40,340 Z', '#D9CDB0', 0, '', 'opacity="0.6"');
  p += T(-250, -250, 'Tập đọc', 28, '#6B5240', { font: F_SERIF, italic: true, w: 600 }) + T(-250, -190, 'Ê-mi-li, con...', 54, '#2A1E16', { font: F_SERIF, w: 700 }) + T(-250, -146, 'Tố Hữu', 30, '#6B5240', { font: F_SERIF, italic: true, w: 600 });
  p += pageLines(-440, -110, 380, 3, 30) + T(-250, 0, '. . .', 30, '#8A7A5E', { w: 600 });
  p += THO.map((l, j) => { const on = cl(doc * THO.length - j); return T(-470, 60 + j * 44, l, 30, on > 0 ? '#2A1E16' : '#B8AC92', { font: F_SERIF, italic: true, w: 600, a: 'start', ex: on > 0 && on < 1 ? `opacity="${f3(0.5 + 0.5 * on)}"` : '' }); }).join('');
  p += T(250, -250, '49', 26, '#8A7A5E', { w: 600 });
  // tranh nhỏ trên trang phải: bóng người cha bế con bên dòng sông
  p += R(80, -200, 340, 230, 8, '#E9DFC4', 4, '#A8987A') + R(80, -60, 340, 90, 0, '#9AB4BE', 0, '', 'opacity="0.7"') + C(330, -150, 34, '#F2D9A0', 0);
  p += G(nvBe(0, 0, 175, { expr: 'mim', blink: 0 }), 'translate(200 20)', 'filter="url(#silWarm)" opacity="0.85"');
  p += pageLines(90, 70, 320, 7, 36, 3);
  if (glow > 0) p += C(0, 0, 520, 'url(#warmGlow)', 0, '', op(glow));
  return G(p, `translate(${f1(cx)} ${f1(cy)}) scale(${f3(s * (0.6 + 0.4 * k2))} ${f3(s)})`);
};

// ======================== 0 · trang sách lớp 5, Nhân đọc thơ ========================
const sSach = (t) => {
  // câu 0 = lời giới thiệu sách (khoảng 28% đầu) + thơ: sách đóng lúc giới thiệu, mở ra khi bắt đầu đọc thơ
  const k = eio(pr(t, at(0, 0.2), at(0, 0.28))), z = 1 + 0.06 * pr(t, 0, ce(0));
  let s = deskBg(t);
  const doc = pr(t, at(0, 0.31), ce(0) - 0.3), zi = eio(pr(t, at(0, 0.27), at(0, 0.34)));
  s += zoomAt(bookOpen(540, 880, 0.98, k, 0, doc), lerp(540, 300, zi), lerp(880, 960, zi), z * lerp(1, 1.75, zi), 540, 880);
  s += dust(t, 26, 3);
  return s;
};

// ======================== 1 · lớp học ngày xưa → bóng người cha bên sông ========================
const HS = (g, da, toc, mauAo, seed) => ({ gioi: g, tuoi: 'tre_em', da, mat: seed % 2 ? 'tron' : 'trai_xoan', eyes: 'tre', brows: 'manh', nose: 'cham', toc, mauToc: '#1C1410', ao: 'so_mi', mauAo, quan: '#2E3440', chan: 'dep' });
const sLop = (t) => {
  const i = 1, p2 = ce(i) + 99;
  if (t < p2 + 0.4) {
    let s = R(0, 0, W, H, 0, 'url(#classwall)', 0) + R(140, 200, 800, 420, 10, '#2E4A3E', 14, '#6E5236');
    s += T(540, 300, 'Tập đọc', 56, '#F4F1E6', { font: F_HAND, italic: true, w: 600 }) + T(540, 400, 'Ê-mi-li, con...', 80, '#F4F1E6', { font: F_HAND, italic: true, w: 600 }) + T(540, 480, '(Tố Hữu)', 44, '#E9E3C8', { font: F_HAND, italic: true, w: 600 });
    s += R(0, 620, W, 40, 0, '#B8A888', 0) + R(80, 140, 120, 60, 6, '#8A6A44', 4) + P('M880,660 L1000,660', 'none', 0);
    const kids = [[HS('nam', 'sang', 'mai_bang', '#F4F1EA', 1), 210, 0], [HS('nu', 'sang', 'tet', '#F4F1EA', 2), 440, 0.4], [HS('nam', 'ngam', 'ngan', '#F4F1EA', 3), 660, 0.9], [HS('nu', 'sang', 'duoi_ngua', '#F4F1EA', 4), 880, 1.3]];
    kids.forEach(([o, x, ph], j) => { s += ngo(o, x, 1330 + 6 * Math.sin(t * 2 + ph), 720, { pose: 'read', prop: 'sach', expr: 'smile', talk: BLS.noi(t + ph, 3 + j) * 0.6 }, 30 + j); });
    s += R(0, 1250, W, 70, 0, '#8A6A44', 6, '#4E3320') + R(0, 1320, W, 600, 0, '#5E4630', 0) + [180, 540, 900].map(x => R(x - 10, 1320, 20, 400, 0, '#4E3320', 0)).join('');
    return s + smallChip(540, 720, 'TIẾNG VIỆT 5 · TẬP 1 · TRANG 49', popS(t, cs(i) + 0.3), 30);
  }
  // bóng người cha bế con bên dòng sông, chưa lộ mặt
  const k = pr(t, p2, p2 + 1.2);
  let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + C(760, 520, 300, 'url(#sunGlow)', 0) + hills(820, '#6E6A78', 50, 3) + R(0, 820, W, 380, 0, '#7E8EA0', 0);
  s += [0, 1, 2, 3].map(j => P(`M${80 + j * 240},${880 + j * 60} l140,0`, 'none', 5, '#C9D6E0', `opacity="${f3(0.5 + 0.3 * Math.sin(t * 2 + j))}"`)).join('');
  s += R(0, 1200, W, 720, 0, '#3E4A38', 0);
  s += G(nvBe(540, 1280, 900, { expr: 'mim' }), '', 'filter="url(#sil)"');
  return s + mark(700, 430, '?', popS(t, p2 + 1.0, 0.4), 120) + G(R(0, 0, W, H, 0, '#F4ECD6', 0), '', op(1 - k));
};

// ======================== 2 · lộ mặt Norman Morrison → gia đình ở Baltimore ========================
const woodHouse = (x, y, s = 1) => G(R(-300, -330, 600, 330, 0, '#C9B898', 6) + [...Array(8)].map((_, k) => P(`M-300,${-300 + k * 40} L300,${-300 + k * 40}`, 'none', 3, '#A8977A')).join('') +
  P('M-340,-320 L0,-520 L340,-320 Z', '#5E4A3E', 7) + R(-60, -200, 120, 200, 6, '#4E3A2E', 6) + C(40, -100, 8, '#E2B64A', 0) +
  [-200, 200].map(cx => R(cx - 60, -260, 120, 100, 4, '#E9DFC4', 6, '#4E3A2E') + P(`M${cx},-260 L${cx},-160 M${cx - 60},-210 L${cx + 60},-210`, 'none', 5, '#4E3A2E')).join('') +
  R(-360, 0, 720, 30, 0, '#8A7A62', 6) + R(200, -470, 50, 110, 0, '#7A5A4A', 6), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const sMorrison = (t) => {
  const i = 3, p2 = at(i, 0.3), p3 = at(i, 0.6);
  if (t >= p3 - 0.2) return sQuaker(t, true);
  if (t < p2) {
    let s = R(0, 0, W, H, 0, '#3A3430', 0) + C(540, 640, 620, 'url(#warmGlow)', 0) + dust(t, 20, 5);
    // ảnh thật năm 1965 (báo The Evening Sun, Baltimore; Wikipedia ghi phạm vi công cộng ở Mỹ), đặt trong khung ảnh cũ, phóng chậm
    const z = 1 + 0.05 * pr(t, cs(i), p2);
    s += R(190, 200, 700, 860, 14, '#E9DFC4', 10, '#4E3A2E') + R(225, 235, 630, 790, 4, '#2A2420', 0);
    s += `<clipPath id="khungMor"><rect x="235" y="245" width="610" height="770"/></clipPath>`;
    s += G(`<image href="tai-nguyen/anh-that/norman-morrison-1965.jpg" x="${f1(540 - 330 * z)}" y="${f1(630 - 384 * z)}" width="${f1(660 * z)}" height="${f1(768 * z)}" preserveAspectRatio="xMidYMid slice"/>` +
      R(235, 245, 610, 770, 0, '#7A5A30', 0, '', 'opacity="0.18"'), '', 'clip-path="url(#khungMor)"');
    s += T(540, 1050, 'Ảnh: The Evening Sun (Baltimore), 1965', 24, '#6B5240', { w: 600, ex: op(pr(t, cs(i) + 0.6, cs(i) + 1.0)) });
    s += G(R(-390, -48, 780, 96, 48, '#1B0F0B', 4, '#C9A45C') + T(0, 16, 'NORMAN MORRISON (1933 – 1965)', 38, '#F2E3BF'), `translate(540 1130) scale(${f3(popS(t, cs(i) + 0.4))})`);
    return s;
  }
  let s = R(0, 0, W, H, 0, 'url(#skyDay)', 0) + cloud(220, 260, 1.1) + cloud(800, 330, 0.9) + hills(900, '#9AAAB8', 40, 4);
  s += trunk(120, 560, 1220, 60) + canopy(120, 520, 200, '#5E7A4A') + trunk(980, 600, 1220, 50) + canopy(980, 560, 170, '#6E8A52');
  s += woodHouse(540, 1180, 1.05) + R(0, 1180, W, 740, 0, '#7E9A5E', 0) + P('M440,1180 L640,1180 L760,1920 L320,1920 Z', '#C9B898', 0, '', 'opacity="0.7"');
  const bob = Math.sin(t * 3) * 6;
  s += nv('anne', 690, 1430, 760, { expr: 'cuoi', look: [-0.4, 0] }, 3);
  s += nvBe(400, 1440, 800, { expr: 'cuoi', look: [0.4, 0] }, 4);
  s += nv('ben_be', 840, 1430 + bob, 470, { expr: 'cuoi_lon' }, 5) + nv('chris_be', 200, 1430 - bob, 440, { expr: 'cuoi' }, 6);
  return s + smallChip(540, 120, 'BALTIMORE · NƯỚC MỸ', popS(t, p2 + 0.2), 30);
};

// ======================== 3 · buổi nhóm họp Quaker, ngồi lặng im ========================
const sQuaker = (t, cungNgay = false) => {
  const i = cungNgay ? 3 : 6;
  let s = R(0, 0, W, H, 0, '#C9B48E', 0) + [...Array(9)].map((_, k) => R(k * 130 - 20, 0, 8, 1250, 0, '#A8936E', 0, '', 'opacity="0.6"')).join('');
  s += [220, 860].map(x => R(x - 110, 220, 220, 420, 8, '#F4EED8', 10, '#6E5236') + P(`M${x},220 L${x},640 M${x - 110},430 L${x + 110},430`, 'none', 8, '#6E5236')).join('');
  s += [220, 860].map(x => P(`M${x - 110},640 L${x + 110},640 L${x + 300},1400 L${x - 80},1400 Z`, '#FFF3D0', 0, '', `opacity="${f3(0.18 + 0.05 * Math.sin(t * 1.5 + x))}"`)).join('');
  s += R(0, 1250, W, 670, 0, '#7A5E40', 0) + dust(t, 30, 9, '#FFF3D0');
  // vòng người đứng lặng, cúi đầu
  s += ngo(MY_C, 160, 1330, 560, { expr: 'serious', nod: 0.15 }, 41) + ngo(MY_D, 920, 1330, 540, { expr: 'serious', nod: 0.15 }, 42);
  s += nv('anne', 690, 1440, 640, { expr: 'nghiem', look: [0, 0.5] }, 3) + nv('morrison', 400, 1450, 700, { expr: 'nghiem', look: [0, 0.5] }, 2);
  s += R(130, 1430, 820, 50, 8, '#5E4630', 6, '#3A281C') + R(160, 1480, 30, 160, 0, '#4E3320', 0) + R(890, 1480, 30, 160, 0, '#4E3320', 0);
  return s + smallChip(540, 120, cungNgay ? 'QUAKER · HỘI NHỮNG NGƯỜI BẠN' : '3 NGÀY TRƯỚC · BUỔI HỌP QUAKER', popS(t, cungNgay ? at(3, 0.6) : cs(i) + 0.3), 30);
};

// ======================== 4 · 1965, bom Mỹ trút xuống miền Bắc ========================
const sBomBac = (t) => {
  const i = 4, a = cs(i);
  let s = R(0, 0, W, H, 0, '#B2D0DE', 0) + G(`<image href="tai-nguyen/ban_do_sach.png" x="0" y="0" width="1080" height="1920"/>`, 'translate(81 -330) scale(0.85)');
  s += R(0, 0, W, H, 0, '#2A2420', 0, '', 'opacity="0.18"');
  const hn = [81 + 0.85 * 310, -330 + 0.85 * 719];
  [[0, 0], [60, 40], [-50, 70], [110, -30]].forEach(([dx, dy], j) => { s += smoke(hn[0] + dx, hn[1] + dy + 40, t, a + 0.8 + j * 0.5, 0.55); });
  [0, 1, 2].forEach(j => { const k = pr(t, a + 0.3 + j * 0.6, a + 2.6 + j * 0.6); if (k > 0 && k < 1) s += jet(lerp(1150, -200, k), lerp(380 + j * 70, 230 + j * 60, k), 0.55); });
  return s + CHIP('1965 · MIỀN BẮC', popS(t, a + 0.3), 1180);
};

// ======================== 5 · đọc báo: lời vị linh mục ========================
const churchRuin = (x, y, s = 1) => G(P('M-160,0 L-160,-180 L-60,-260 L-20,-200 L40,-240 L60,-150 L160,-170 L160,0 Z', '#8A8478', 6, '#3A3430') + P('M-40,-260 L-40,-380 L-10,-380 L-10,-300', 'none', 10, '#4A4540') + P('M-55,-345 L5,-345', 'none', 10, '#4A4540') +
  R(-40, -90, 80, 90, 30, '#2A2420', 5) + P('M-200,0 L200,0', 'none', 8, '#5E564C') + [-120, 100].map(cx => E(cx, -40, 30, 18, '#5E564C', 0)).join(''), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const newspaper = (cx, cy, s, t) => G(R(-330, -440, 660, 880, 6, '#EFE9DA', 6, '#6E6658') +
  T(0, -360, "I. F. STONE'S WEEKLY", 44, '#2A2420', { font: F_SERIF, w: 700 }) + P('M-300,-330 L300,-330 M-300,-322 L300,-322', 'none', 3, '#2A2420') + T(0, -290, '1 / 11 / 1965', 24, '#4A4540', { w: 600 }) +
  R(-300, -260, 600, 340, 0, '#C9C2B0', 3, '#6E6658') + R(-300, -260, 600, 340, 0, 'url(#skyDusk)', 0, '', 'opacity="0.5"') + churchRuin(0, 60, 0.9) + smoke(-160, -100, t, 0, 0.5) +
  pageLines(-300, 120, 280, 8, 32) + pageLines(20, 120, 280, 8, 32, 5), `translate(${f1(cx)} ${f1(cy)}) scale(${f3(s)}) rotate(-2)`);
const kitchen = () => R(0, 0, W, H, 0, '#D9CBAE', 0) + R(0, 0, W, 300, 0, '#C2B08E', 0) + R(640, 220, 340, 420, 8, '#CFE2EA', 12, '#7A5E40') + P('M810,220 L810,640 M640,430 L980,430', 'none', 10, '#7A5E40') +
  C(820, 440, 300, 'url(#sunGlow)', 0) + R(60, 260, 400, 160, 6, '#B8986E', 6, '#6E5236') + [100, 200, 300, 400].map(x => E(x, 380, 30, 26, ['#E9DFC4', '#9AB4BE', '#E2C08A', '#C9D6C0'][x / 100 - 1], 4)).join('') + R(0, 1230, W, 690, 0, '#9A7A54', 0);
const sDocBao = (t) => {
  const i = 5, p2 = at(i, 0.45);
  if (t < p2 + 0.3) {
    let s = kitchen();
    s += nv('anne', 700, 1560, 820, { expr: 'nghiem', look: [-0.6, 0.6] }, 3) + nv('morrison', 380, 1560, 860, { expr: 'nghiem', look: [0.2, 0.7] }, 2);
    s += G(R(-150, -110, 300, 220, 4, '#EFE9DA', 5, '#6E6658') + pageLines(-130, -80, 260, 6, 30), 'translate(470 1150) rotate(-6)');
    s += R(40, 1250, 1000, 70, 10, 'url(#wood)', 7, '#2A1A10') + E(820, 1236, 50, 16, '#E9DFC4', 4) + P('M800,1236 L800,1190 Q820,1180 840,1190 L840,1236', '#E9DFC4', 4);
    return s;
  }
  let s = kitchen() + R(0, 0, W, H, 0, '#000', 0, '', 'opacity="0.35"');
  return s + newspaper(540, 760, 1.15 + 0.04 * pr(t, p2, ce(i)), t);
};

// ======================== 6 · lá thư gửi vợ, bỏ vào hòm thư ========================
const mailbox = (x, y, s = 1) => G(R(-110, -260, 220, 260, 0, '#2E5E9A', 7, '#1A2A44') + P('M-110,-260 Q0,-360 110,-260 Z', '#2E5E9A', 7, '#1A2A44') + R(-70, -230, 140, 24, 10, '#1A2A44', 0) +
  R(-90, 0, 40, 120, 0, '#2A3A5A', 6) + R(50, 0, 40, 120, 0, '#2A3A5A', 6), `translate(${f1(x)} ${f1(y)}) scale(${f3(s)})`);
const sThu = (t) => {
  const i = 7, p2 = at(i, 0.55);
  if (t < p2) {
    // viết chậm: 4 dòng trong cả nửa câu; bàn tay ôm lấy bút, đi theo ngòi bút
    const N = 4, k = pr(t, cs(i) + 0.2, p2 - 0.1);
    let s = R(0, 0, W, H, 0, '#3A2A1E', 0) + C(400, 700, 700, 'url(#lampGlow)', 0) + P('M0,700 L1080,600 L1080,1920 L0,1920 Z', 'url(#wood)', 0);
    s += G(R(-300, -400, 600, 800, 6, '#F8F1DE', 5, '#8A7A5E') + T(-240, -310, 'Dear Sir,', 40, '#2A2A40', { font: F_HAND, italic: true, w: 600, a: 'start' }) +
      [...Array(N)].map((_, r) => { const kr = cl(k * N - r); return kr > 0 ? P(`M-240,${-230 + r * 70} q30,-14 60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0`, 'none', 4, '#2A2A40', `stroke-dasharray="460" stroke-dashoffset="${f1(460 * (1 - kr))}"`) : ''; }).join(''), 'translate(540 1050) rotate(-3)');
    const r = Math.min(N - 1, Math.floor(k * N)), px = 540 - 240 + 420 * Math.min(1, k * N - r), py = 1050 - 230 + r * 70 + Math.sin(t * 22) * 3;
    s += G(
      // ống tay áo
      P('M100,120 L330,320 L250,420 L20,220 Z', '#7A6650', 6, '#33281E') +
      // mu bàn tay và các ngón ôm lấy bút
      P('M14,-24 C60,-58 140,-16 162,56 C178,116 142,178 92,184 C40,190 2,150 -6,100 C-12,52 -6,-6 14,-24 Z', '#F2CDB0', 6, INK) +
      // bút: thân nằm giữa ngón cái và ngón trỏ, ngòi chạm giấy ở gốc (0,0)
      P('M0,0 L10,-34 L150,-196 L174,-176 L34,-14 Z', '#2A2A40', 5, INK) + P('M0,0 L10,-34 L34,-14 Z', '#C9A96A', 3, INK) +
      // ngón trỏ và ngón cái đè lên thân bút
      P('M18,-6 C40,-40 70,-46 86,-30 C96,-18 88,0 70,6 C50,14 30,14 18,-6 Z', '#F2CDB0', 5, INK) +
      P('M60,-70 C84,-84 108,-74 110,-56 C112,-40 96,-30 80,-34 C66,-38 56,-54 60,-70 Z', '#EBC3A4', 5, INK) +
      P('M40,120 Q70,130 100,118 M30,90 Q60,100 92,90', 'none', 4, '#C99A7A', 'opacity="0.6"'),
      `translate(${f1(px)} ${f1(py)})`);
    return s;
  }
  // bom vẫn rơi: làng quê Việt Nam, máy bay lướt qua, khói bốc
  let s = R(0, 0, W, H, 0, 'url(#skyDusk)', 0) + hills(760, '#6E6A60', 50, 2) + bamboo(120, 900, 240, '#3E5A34', 0.7) + hut(360, 905, 0.5) + bamboo(620, 905, 260, '#3E5A34', 0.7) + hut(860, 905, 0.45, '#9A8458');
  s += R(0, 900, W, 1020, 0, 'url(#paddy)', 0) + R(0, 0, W, H, 0, '#2A1E1A', 0, '', 'opacity="0.25"');
  [300, 560, 820].forEach((x, j) => { s += smoke(x, 880, t, p2 + 0.3 + j * 0.35, 1.1); });
  [0, 1].forEach(j => { const k = pr(t, p2 + j * 0.7, p2 + 2.4 + j * 0.7); if (k > 0 && k < 1) s += jet(lerp(1200, -200, k), 300 + j * 120, 0.6); });
  return s;
};
