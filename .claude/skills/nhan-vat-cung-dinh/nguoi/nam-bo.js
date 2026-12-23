/*
 * nam-bo.js — đồ và người Nam Bộ (biến NB). Nạp sau thac.js và nhu-anh.js.
 *   AO_MAU.baBa(m, q, { khan })     áo bà ba nam: cổ tròn, hàng nút giữa, hai túi vạt dưới
 *   AO_MAU.baBaNu(m, q, { khan, hoa })  áo bà ba nữ, trẻ em; hoa = màu bông in trên vải
 *     m = { mau, toi, sang, bong, co, cuc, dai }, q = { quan, quanToi, dep }, khan = '#màu sọc' thì quàng khăn rằn
 *   NB.theo(C, K, do)               vết thẹo dài ở má PHẢI của nhân vật (phía trái hình); do 0..1 là mức ửng đỏ
 *   NB.nep(C, K, mau, muc)          nếp nhăn người già
 *   NB.treEm(NV, x, Y, k, o, mid)   như DN.nguyenNguoi nhưng thân nhỏ lại còn NV.tile (0.8), đầu giữ nguyên: ra dáng trẻ em
 */
(function (root) {
  const { P, E, G, INK, f1, lp, cl } = KS.KIT, A = root.AO_MAU;
  // khăn rằn quàng cổ: một vòng ôm cổ và hai đầu khăn rủ trước ngực, kẻ ô
  function khanRan(K, c, soc, nen = '#efe9dc', dai = 1) {
    const ke = (d, x0, x1, y0, y1, g) => { let s = ''; for (let x = x0; x <= x1; x += 11) s += `M${f1(x)} ${y0}V${y1}`; for (let y = y0; y <= y1; y += 11) s += `M${x0} ${f1(y)}H${x1}`; return P(d, nen, INK, 5) + K.clip(d, G(P(s, 'none', soc, 3.2, 'opacity="0.9"'), g ? `rotate(${g} 0 170)` : '')); };
    const dau = (x, y, e) => { const h = 74 * dai, d = `M${f1(x - 15)} ${y}L${f1(x + 15)} ${y - 4}L${f1(x + 18 + e * 5)} ${y + h}L${f1(x - 15 + e * 5)} ${y + h + 4}Z`;
      return ke(d, x - 36, x + 40, y - 12, y + h + 12, 0) + P([0, 1, 2, 3].map(i => `M${f1(x - 12 + e * 5 + i * 9)} ${y + h + 4 - i}v9`).join(''), 'none', INK, 3); };
    const vong = `M${-40 + c * .4} 110Q${-46 + c * .5} 140 ${c - 14} 166Q${c} 174 ${c + 15} 165Q${46 + c * .5} 140 ${40 + c * .4} 110Q${28 + c * .4} 116 ${26 + c * .4} 118Q${20 + c * .6} 134 ${c} 141Q${-20 + c * .6} 134 ${-26 + c * .4} 118Q${-28 + c * .4} 116 ${-40 + c * .4} 110Z`;
    return dau(c - 15, 156, -1) + dau(c + 17, 158, 1) + ke(vong, -60, 60, 96, 184, 0);
  }
  const coTron = (c, m, r) => P(`M${-r + c * .4} 109Q${-r * .8 + c * .6} 138 ${c} 146Q${r * .8 + c * .6} 138 ${r + c * .4} 109L${r + 9 + c * .4} 113Q${r * .9 + 8 + c * .6} 148 ${c} 157Q${-r * .9 - 8 + c * .6} 148 ${-r - 9 + c * .4} 113Z`, m.co, INK, 4.6);
  const baBa = (m, q, x = {}) => Object.assign({}, A.soMi(m, q, K => e => A.dep(K)(e).replaceAll('#f4d3ba', q.da || '#e3b592')), { than(K, o) {
    const c = o.than * 11, v = 138 - o.vai;
    const d = `M${-27 + c * .4} 115Q-52 ${v - 14} -71 ${v}Q-82 ${v + 14} -78 188L-70 262L-78 338Q0 352 78 338L70 262L78 188Q82 ${v + 14} 71 ${v}Q52 ${v - 14} ${27 + c * .4} 115L${c} 148Z`;
    const tui = e => { const t = e * 42 + c * .6; return P(`M${f1(t - 20)} 276H${f1(t + 20)}V314Q${f1(t)} 320 ${f1(t - 20)} 314Z`, m.mau, INK, 4) + P(`M${f1(t - 20)} 285H${f1(t + 20)}`, 'none', m.toi, 3); };
    const t = P(`M${c} 150Q${c + 3} 250 ${f1(c * .7)} 350`, 'none', INK, 3.6) + [186, 224, 262, 300].map(y => E(c + 3, y, 3.8, 3.8, m.cuc, INK, 1.8)).join('') + tui(-1) + tui(1) + P('M-72 318L-66 340M72 318L66 340', 'none', INK, 3.4);
    return { sau: P('M-31 112Q0 88 31 112L28 128Q0 114 -28 128Z', m.toi, INK, 5), g: m.mau, nen: P(d, m.mau, INK, 6.5) + K.clip(d, t), co: coTron(c, m, 27) + (x.khan ? khanRan(K, c, x.khan) : '') }; } });
  const BONG = [[-44, 178], [-20, 206], [30, 184], [48, 222], [-46, 236], [-14, 258], [22, 246], [46, 280], [-40, 296], [8, 306], [-14, 170], [40, 318]];
  const baBaNu = (m, q, x = {}) => Object.assign({}, A.nu(m, q), { than(K, o) {
    const c = o.than * 10, v = 138 - o.vai;
    const d = `M${-22 + c * .4} 114Q-44 ${v - 12} -60 ${v + 1}Q-70 ${v + 14} -66 184Q-58 222 -56 252Q-62 294 -70 334Q0 348 70 334Q62 294 56 252Q58 222 66 184Q70 ${v + 14} 60 ${v + 1}Q44 ${v - 12} ${22 + c * .4} 114L${c} 146Z`;
    const hoa = x.hoa ? BONG.map(([a, b], i) => G([0, 1, 2, 3, 4].map(j => E(0, -5.4, 3.5, 4.6, x.hoa, null, 0, `transform="rotate(${j * 72})"`)).join('') + E(0, 0, 2.8, 2.8, '#f2c65a'), `translate(${f1(a + c * .5)} ${b}) rotate(${i * 31}) scale(${i % 3 ? 1 : 1.25})`)).join('') : '';
    const t = hoa + P(`M${c} 148Q${c + 2} 250 ${f1(c * .7)} 344`, 'none', INK, 3.4) + [184, 222, 260, 298].map(y => E(c + 2, y, 3.5, 3.5, m.cuc, INK, 1.7)).join('') + P('M-63 312L-58 336M63 312L58 336', 'none', INK, 3.2);
    return { sau: P('M-26 110Q0 90 26 110L23 126Q0 112 -23 126Z', m.toi, INK, 4.8), g: m.mau, nen: P(d, m.mau, INK, 6.5) + K.clip(d, t), co: coTron(c, m, 21) + (x.khan ? G(khanRan(K, c, x.khan), 'translate(0 8) scale(.92)') : '') }; } });
  Object.assign(A, { baBa, baBaNu });

  // vết thẹo: nét thon hai đầu, chạy chéo từ gò má xuống gần khoé miệng
  function theo(C, K, muc = 0) {
    const a = C(-66, 12, 1.01), b = C(-55, 38, 1.02), c = C(-33, 55, 1.02), z = Math.min(a[2], b[2]); if (z < 6) return '';
    const d = `M${f1(a[0])} ${f1(a[1])}Q${f1(b[0] - 3)} ${f1(b[1])} ${f1(c[0])} ${f1(c[1])}`, hx = (p, q, u) => '#' + [1, 3, 5].map(i => Math.round(parseInt(p.substr(i, 2), 16) * (1 - u) + parseInt(q.substr(i, 2), 16) * u).toString(16).padStart(2, '0')).join('');
    const m = (p, q, u) => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u], ngang = [.36, .66].map(u => { const p = m(m(a, b, u), m(b, c, u), u), g = Math.atan2(c[1] - a[1], c[0] - a[0]) + Math.PI / 2, x = Math.cos(g) * 5.5, y = Math.sin(g) * 5.5; return `M${f1(p[0] - x)} ${f1(p[1] - y)}L${f1(p[0] + x)} ${f1(p[1] + y)}`; }).join('');
    return (muc > .05 ? K.P(d, 'none', '#e0584a', 22, `opacity="${f1(.32 * muc)}"`) : '') + K.P(ngang, 'none', hx('#a05a46', '#a8382c', muc), 3) + K.P(d, 'none', hx('#8c4a3a', '#8e2c22', muc), 7.4) + K.P(d, 'none', hx('#d58a72', '#ea6552', muc), 3.8);
  }
  function nep(C, K, mau, muc = 1) {   // nếp khoé mắt, rãnh mũi má, nếp trán: vài nét mảnh
    const l = s => K.P(C.d(s, 1.01), 'none', mau, 3.2, `opacity="${f1(.85 * muc)}"`);
    return [-1, 1].map(e => l(`M${e * 52} 4L${e * 63} -1M${e * 53} 13L${e * 64} 15`) + l(`M${e * 17} 38Q${e * 30} 44 ${e * 30} 58`) + l(`M${e * 22} 30Q${e * 32} 34 ${e * 42} 29`)).join('') + (muc > .8 ? l('M-26 -40Q0 -46 26 -40') : '');
  }
  const thanNho = (s, x) => x ? G(x, `translate(0 ${f1(112 * (1 - s))}) scale(${s})`) : '';
  function treEm(NV, x, Y, k, o, mid = '') {
    const s = NV.tile || .8, K = KS.lop(NV, Object.assign({ chan: true }, o)), chan = 112 * (1 - s) + 511 * s, y = Y - chan * k + (o.nhunY || 0) * k * s, n = c => c && c.nguc, tr = c => c && c.tren;
    const T = thanNho.bind(null, s);
    return DN.bongChan(x, Y, k * .78) + G((NV.gay ? NV.gay(KS.KIT, o) : '') + T(K.nguoi + (tr(o.tayT) ? '' : K.tayT) + (tr(o.tayP) ? '' : K.tayP) + K.co + mid + (n(o.tayT) || o.cam === 'T' ? K.banT : '') + (n(o.tayP) || o.cam === 'P' ? K.banP : '')) + K.vat + K.dau + T((tr(o.tayT) ? K.tayT : '') + (tr(o.tayP) ? K.tayP : '')), `translate(${f1(x)} ${f1(y)}) scale(${k})`);
  }
  // cây lược ngà: dài 100 đơn vị (cỡ 1), một hàng răng thưa; rang 0..1 số răng đã cưa, chu 0..1 chữ khắc hiện dần. Gốc ở giữa sống lược
  function luoc(x, y, k = 1, g = 0, o = {}) { const n = 13, r = o.rang ?? 1, N = '#f3e8cf', T = '#cbb78f'; let s = '';
    const song = 'M-52 -14Q0 -24 52 -14Q57 0 53 9H-53Q-57 0 -52 -14Z';
    for (let i = 0; i < n; i++) { const X = -48 + i * 8, xong = i < Math.round(n * r); s += xong ? P(`M${f1(X - 2.4)} 6H${f1(X + 2.4)}L${f1(X + 1.4)} 30Q${f1(X)} 33 ${f1(X - 1.4)} 30Z`, N, INK, o.net || 2) : ''; }
    if (r < 1) { const X = -52 + Math.round(n * r) * 8; if (X < 50) s += P(`M${X} 6H53V31H${X}Z`, N, INK, o.net || 2); }
    s += P(song, N, INK, (o.net || 2) * 1.4) + P('M-48 -9Q0 -18 48 -9', 'none', '#fffaf0', 2.4) + P('M-50 5H50', 'none', T, 2);
    if (o.chu) { const i = 'nbl' + Math.round(x * 7 + y * 3); s += `<defs><clipPath id="${i}"><rect x="-50" y="-20" width="${f1(100 * o.chu)}" height="30"/></clipPath></defs><text clip-path="url(#${i})" x="0" y="1.5" font-family="Be Vietnam Pro, Arial" font-style="italic" font-weight="600" font-size="6.6" text-anchor="middle" textLength="88" lengthAdjust="spacingAndGlyphs" fill="#7a5a34">Yêu nhớ tặng Thu con của ba</text>`; }
    return G(s, `translate(${f1(x)} ${f1(y)}) rotate(${g}) scale(${k} ${f1(k * 86) / 100})`); }
  // cha bế con: con ở phía TRÁI hình (bên má phải của cha). x, Y chỗ cha đứng. o = { t, cha: {tt, quay, cui}, con: {tt, quay, cui}, chat: 0..1 độ áp sát }
  // Cách đỡ (chủ kênh dặn 23/12/2026): cẳng tay cha nằm ngang DƯỚI MÔNG con, bàn tay ngửa ôm mông từ phía ngoài; tay kia vòng qua lưng con.
  // Con ngồi trên cẳng tay ấy, đùi vắt qua bụng cha, cẳng chân buông trước cẳng tay; chân bên kia khuất sau hông cha.
  function be(CHA0, CON, x, Y, k, o = {}) {
    const t = o.t || 0, u = o.chat ?? 1, s = CON.tile || .8, nh = 1.4 * Math.sin(t * 1.4), n = .84;
    const CHA = Object.assign({}, CHA0, { dang: Object.assign({}, CHA0.dang, { tay: [98, 80] }) });
    const oc = Object.assign({ t, quay: .75, cui: .1, tt: 'am' }, o.con), cx = -112 - 14 * (1 - u), cy = -10 + nh, d = 3 * Math.sin(t * 1.4 - .6);
    const A1 = KS.lop(CHA, Object.assign({ t, chan: true, quay: -.35, cui: .12, tt: 'thuong' }, o.cha, {
      tayT: Object.assign({ x: -139, y: 266 + nh, kieu: 'cam', cham: 'long', lan: 180, z: 0, khuyu: [1, .7, 0], xoay: 26 }, o.duoi),
      tayP: Object.assign({ x: -104, y: 186 + nh, kieu: 'dat', cham: 'long', nguc: true, z: 60 }, o.lung) }));
    const B = KS.lop(CON, Object.assign({}, oc, { than: .55, chan: false, tayT: { x: 130, y: 150, kieu: 'dat', cham: 'long', z: 20 }, tayP: false }));   // tay bên kia vòng sau gáy cha, khuất
    const Q = CON.ao[oc.ao || CON.aoMacDinh].quan, dt = CON.daTay, TN = thanNho.bind(null, s), con = g => G(g, `translate(${f1(cx)} ${f1(cy)}) rotate(${f1(3 + nh * .4)}) scale(${n})`), y0 = nh;
    // mông, đùi, cẳng chân: một nét liền có gối bo tròn; gấu quần cắt phẳng; bàn chân trần
    const px = -42 + d, py = 322 + y0, bo = (w, m) => E(-134, 238 + y0, w / 2 + 3, w / 2, m) + P(`M-134 ${f1(238 + y0)}Q-92 ${f1(236 + y0)} -62 ${f1(240 + y0)}Q-36 ${f1(243 + y0)} -37 ${f1(268 + y0)}L${f1(px)} ${f1(py)}`, 'none', m, w).replace('stroke-linecap="round"', 'stroke-linecap="butt"');
    const chanCon = () => banChan + bo(48, INK) + bo(37, Q) + P(`M${f1(px - 21)} ${f1(py - 1)}H${f1(px + 21)}`, 'none', INK, 5);
    const banChan = P(`M${f1(px - 9)} ${f1(py - 4)}L${f1(px - 10)} ${f1(py + 14)}Q${f1(px - 9)} ${f1(py + 25)} ${f1(px + 6)} ${f1(py + 26)}Q${f1(px + 25)} ${f1(py + 27)} ${f1(px + 23)} ${f1(py + 18)}Q${f1(px + 17)} ${f1(py + 11)} ${f1(px + 10)} ${f1(py + 8)}L${f1(px + 10)} ${f1(py - 4)}Z`, dt, INK, 4.6);
    const con0 = `M-420 ${f1(236 + y0)}H200V600H-420Z`, cat = (g, d0) => KS.KIT.clip(d0, g), dy = Y - 511 * k;
    return DN.bongChan(x - 14 * k, Y, k * 1.05) + G(
      A1.nguoi + A1.tayT + A1.co
      + con((CON.gay ? CON.gay(KS.KIT, oc) : '')) + bo(48, INK) + bo(37, Q) + con(TN(B.nguoi))
      + cat(A1.tayT, `M-420 ${f1(246 + y0)}H-20V600H-420Z`)            // cẳng tay và bàn tay nằm dưới mông, vẽ trên quần áo con
      + cat(chanCon(), con0) + A1.banT
      + A1.tayP + A1.vat + A1.dau
      + con(TN(B.co + B.tayT) + B.vat + B.dau), `translate(${f1(x)} ${f1(dy)}) scale(${k})`);
  }
  // hai người trao cây lược: a (trái hình) đưa, b (phải hình) đón. x là chính giữa hai người
  function trao(A0, B0, x, Y, k, o = {}) {
    const t = o.t || 0, d = o.d || 205, y = 226 + 1.4 * Math.sin(t * 1.3), oa = Object.assign({ t, quay: .75, than: .3, tt: 'thuong' }, o.a), ob = Object.assign({ t, quay: -.75, than: -.3, tt: 'lo' }, o.b);
    const Bt = Object.assign({ x: -d + 14, y: y + 24, kieu: 'do', cham: 'long', xoay: 0 }, o.bt), At = Object.assign({ x: d - 34, y: y - 6, kieu: 'cam', cham: 'long', xoay: 0 }, o.at);
    return DN.nguyenNguoi(B0, x + d * k, Y, k, Object.assign(ob, { tayT: Bt })) + DN.nguyenNguoi(A0, x - d * k, Y, k, Object.assign(oa, { tayP: At, cam: 'P' }), luoc(d + 14, y - 10, 1.05, -5));
  }
  // chạy: chân như KS.di nhưng nhịp nhanh, thân ngả tới, hai tay gập khuỷu đánh mạnh. Dùng như KS.di; tốc độ đất = DN.vanToc(k, nhip)
  function chay(t, c = {}) { const nhip = c.nhip || 1.55, h = c.huong || 1, d = KS.di(t, { nhip, huong: h, lech: c.lech || 0 }), w = d.o.buoc.w;
    const tay = e => { const f = -Math.sin(w + (e > 0 ? Math.PI : 0) - .2), r = Math.max(0, f), l = Math.max(0, -f); const v = cl(t / .3); return { x: lp(e * 66, e * 46 + h * (66 * r - 44 * l + 6), v), y: lp(292, 236 - 26 * r + 8 * l, v), z: 0, kieu: 'nam', lan: e * h < 0 ? 5 : 165, xoay: 0, khuyu: [-h, .35, 0] }; };
    return { y: d.y * 1.9, nhip, o: Object.assign(d.o, { nga: h * 7, tayT: tay(-1), tayP: tay(1) }) }; }
  // nửa người ngồi sau bàn, trong xuồng, sau mép giường; (x, y) tâm đầu; đúng cho cả trẻ em. Trả { nguoi, tay }; mid = đồ ôm trước ngực
  function nua(NV, x, y, k, o = {}, mid = '') { const s = NV.tile || 1, K = KS.lop(NV, Object.assign({ cuaBan: 1 }, o)), T = q => s < 1 ? thanNho(s, q) : q, tr = `translate(${f1(x)} ${f1(y)}) scale(${k})`, n = c => c && c.nguc, u = c => c && c.tren;
    return { nguoi: G((NV.gay ? NV.gay(KS.KIT, o) : '') + T(K.nguoi + (o.giua || '') + (u(o.tayT) ? '' : K.tayT) + (u(o.tayP) ? '' : K.tayP) + K.co + mid + (n(o.tayT) || /T/.test(o.cam || '') ? K.banT : '') + (n(o.tayP) || /P/.test(o.cam || '') ? K.banP : '')) + K.vat + K.dau + T((u(o.tayT) ? K.tayT : '') + (u(o.tayP) ? K.tayP : '')), tr), tay: G(T((n(o.tayP) ? '' : K.tayP) + (n(o.tayT) ? '' : K.tayT)), tr) }; }
  // chèo xuồng: hai tay nắm cây dầm, nhịp quạt nước đều; huong 1 mũi xuồng sang phải
  function cheo(NV, x, y, k, t, o = {}) { const w = t * 2.6, a = Math.sin(w), h = o.huong || 1, p1 = [h * (22 + 14 * a), 178 - 6 * Math.cos(w)], p2 = [h * (62 + 34 * a), 246 - 8 * Math.cos(w)], v = [p2[0] - p1[0], p2[1] - p1[1]], l = Math.hypot(...v), q = d => [p1[0] + v[0] / l * d, p1[1] + v[1] / l * d], A = q(-46), B = q(l + 120), C1 = q(l + 210), n = [-v[1] / l, v[0] / l];
    const dam = P(`M${f1(A[0])} ${f1(A[1])}L${f1(B[0])} ${f1(B[1])}`, 'none', INK, 17) + P(`M${f1(A[0])} ${f1(A[1])}L${f1(B[0])} ${f1(B[1])}`, 'none', '#b98a52', 9) + P(`M${f1(B[0] + n[0] * 8)} ${f1(B[1] + n[1] * 8)}L${f1(C1[0] + n[0] * 22)} ${f1(C1[1] + n[1] * 22)}L${f1(C1[0] - n[0] * 22)} ${f1(C1[1] - n[1] * 22)}L${f1(B[0] - n[0] * 8)} ${f1(B[1] - n[1] * 8)}Z`, '#b98a52', INK, 5);
    const T = { x: p1[0], y: p1[1], kieu: 'nam', cham: 'long', z: 20 }, U = { x: p2[0], y: p2[1], kieu: 'nam', cham: 'long', z: 20 };
    return nua(NV, x, y, k, Object.assign({ t, quay: h * .55, than: h * .3, nga: h * (2 + 3 * a) }, o, { giua: dam, tayT: h > 0 ? T : U, tayP: h > 0 ? U : T })).nguoi; }
  root.NB = { chay, nua, cheo, trao, khanRan, theo, nep, treEm, thanNho, luoc, be };
})(typeof window !== 'undefined' ? window : globalThis);
