/*
 * khung-song.js — khung nhân vật "sống" cho nét cung đình (biến KS). Bản nâng cấp 22/12/2026.
 *
 * Khác các tệp vẽ tay trước (tran-phu.js, nhan.js):
 *   1. Đầu là một khối tròn thật: mắt, mày, mũi, miệng, chân tóc vẽ ở mặt thẳng rồi CHIẾU lên khối, nên quay trái phải,
 *      cúi ngẩng tới góc nào cũng đúng phối cảnh, tóc và tai quay theo đầu.
 *   2. Biểu cảm là con số (theo skill banlichsu-nhan-vat-v5): mí, mày, khoé miệng, kèm cả tư thế đầu và vai. Trộn mượt bằng KS.tron.
 *   3. Tay hai đoạn có khuỷu (tự tính khuỷu từ điểm đặt tay), bàn tay có ngón, nhiều thế.
 *   4. Một nguồn sáng: bóng lưỡi liềm ở mép khuất, bóng tóc đổ lên trán, bóng cằm đổ lên cổ, viền sáng ấm.
 * KS.phang = true (mặc định, chủ kênh chọn 22/12/2026): 2D phẳng cho khớp cảnh nền của clip — màu trơn, không chuyển màu, không nếp vải, không bóng loáng.
 *   KS.phang = false: bản có đổ khối, chỉ dùng cho ảnh bìa hay cận cảnh đặc biệt.
 * Không ký hiệu kiểu emoji. Chỉ phụ thuộc t (không Math.random, không Date).
 *
 * KS.ve(NV, o) trả chuỗi SVG. NV: cấu hình nhân vật (nguoi/thac.js, nguoi/nhu-anh.js). Gốc (0,0) = tâm đầu; vai y≈150, hông y≈300, bàn chân y≈500.
 *   o.tt     tên tâm trạng hoặc đối tượng từ KS.tron(a, b, u)
 *   o.quay   -1 (3/4 trái) .. 0 (thẳng) .. 1 (3/4 phải), quá 1 được (tối đa 1.6)      o.cui  -1 ngẩng .. 1 cúi
 *   o.nghieng độ nghiêng đầu     o.nhin [x, y] liếc -1..1     o.than -1..1 xoay thân
 *   o.tayT / o.tayP  tay phía TRÁI / PHẢI người xem: { x, y, kieu, xoay, gap } ; bỏ trống = buông tự nhiên ; false = không vẽ
 *   o.chan true = vẽ chân (thêm o.buoc hoặc KS.di(t) thì chân bước, có đầu gối)     o.sang 1 | -1 phía có đèn     o.t giây (thở, chớp mắt, tóc đưa)     o.ao tên bộ đồ     o.mu tên mũ
 * KS.lop(NV, o) trả { nguoi, tayT, tayP } để vẽ tay SAU mặt bàn, tờ giấy.
 */
(function (root) {
  const INK = '#20151e', TOI = '#120e17';
  const f1 = v => (Math.round(v * 10) / 10).toString();
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lp = (a, b, u) => a + (b - a) * u;
  let U = 0; const id = p => `ks${p}${++U}`;
  const P = (d, fill = 'none', st = INK, w = 4, ex = '') => `<path d="${d}" fill="${fill || 'none'}"${st ? ` stroke="${st}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ''} ${ex}/>`;
  const E = (x, y, rx, ry, fill, st = null, w = 3, ex = '') => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(Math.max(0.1, ry))}" fill="${fill}"${st ? ` stroke="${st}" stroke-width="${w}"` : ''} ${ex}/>`;
  const G = (s, tr, ex = '') => `<g${tr ? ` transform="${tr}"` : ''} ${ex}>${s}</g>`;
  let KSx = null; const ph = () => KSx.phang;
  const LG = (x1, y1, x2, y2, ...c) => { if (ph()) return ['', c[c.length >> 1]]; const i = id('g'); return [`<defs><linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${c.map((v, k) => `<stop offset="${(k / (c.length - 1)).toFixed(2)}" stop-color="${v}"/>`).join('')}</linearGradient></defs>`, `url(#${i})`]; };
  const clip = (d, inner, rule = '') => { const i = id('c'); return `<defs><clipPath id="${i}"><path d="${d}"${rule ? ` clip-rule="${rule}"` : ''}/></clipPath></defs><g clip-path="url(#${i})">${inner}</g>`; };
  // đường cong mượt qua các điểm (Catmull-Rom)
  function muot(p, kin = true, k = 1) {
    const n = p.length, g = i => kin ? p[(i + n) % n] : p[cl(i, 0, n - 1)];
    let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
    for (let i = 0; i < (kin ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2), q = k / 6;
      d += `C${f1(b[0] + (c[0] - a[0]) * q)} ${f1(b[1] + (c[1] - a[1]) * q)} ${f1(c[0] - (e[0] - b[0]) * q)} ${f1(c[1] - (e[1] - b[1]) * q)} ${f1(c[0])} ${f1(c[1])}`; }
    return d + (kin ? 'Z' : '');
  }

  // ======================= TÂM TRẠNG =======================
  // mT/mN: đầu trong / đầu ngoài chân mày (- lên, + xuống); mC: độ vồng; mi: mở mắt; miN: mí nghiêng (+ quyết, - buồn); duoi: mí dưới đẩy lên (cười thật)
  // lx, ly: liếc; cuoi -1..1; mo 0..2 há; lech nhếch; ma má hồng; nep nếp mày; uot mắt long lanh; dau: [nghiêng độ, cúi]; vai: + rụt lên, - xuôi xuống
  const TT = {
    binh:   { mT: 0, mN: 0, mC: -4, mi: 0.96, miN: 0, duoi: 0, lx: 0, ly: 0, cuoi: 0.3, mo: 0, lech: 0, ma: 0.5, nep: 0, uot: 0, dn: 0, dc: 0, vai: 0 },
    tram:   { mT: 3, mN: 3, mC: -2, mi: 0.62, miN: -1.5, duoi: 0, lx: 0, ly: 0.5, cuoi: -0.25, mo: 0, lech: 0, ma: 0.25, nep: 0.35, uot: 0, dn: -3, dc: 0.3, vai: -3 },
    kien:   { mT: 8, mN: -5, mC: 0, mi: 0.8, miN: 3.2, duoi: 0.08, lx: 0, ly: 0, cuoi: -0.05, mo: 0, lech: 0, ma: 0.4, nep: 0.5, uot: 0, dn: 0, dc: -0.12, vai: 2 },
    ngau:   { mT: 8, mN: -7, mC: 1, mi: 0.62, miN: 3.6, duoi: 0.1, lx: 0.3, ly: 0, cuoi: 0.35, mo: 0, lech: 1, ma: 0.3, nep: 0.4, uot: 0, dn: 4, dc: 0.12, vai: 0 },
    het:    { mT: 13, mN: -10, mC: 2, mi: 0.92, miN: 5.5, duoi: 0.2, lx: 0, ly: 0, cuoi: 0, mo: 2, lech: 0, ma: 0.9, nep: 0.8, uot: 0, dn: 0, dc: -0.1, vai: 6 },
    vui:    { mT: -5, mN: -3, mC: -7, mi: 0.94, miN: 0, duoi: 0.24, lx: 0, ly: 0, cuoi: 1, mo: 0.8, lech: 0, ma: 0.95, nep: 0, uot: 0, dn: 4, dc: -0.1, vai: 2 },
    cuoi:   { mT: -7, mN: -3, mC: -9, mi: 0, miN: 0, duoi: 0, lx: 0, ly: 0, cuoi: 1, mo: 1.25, lech: 0, ma: 1.1, nep: 0, uot: 0, dn: 6, dc: -0.2, vai: 5 },
    am:     { mT: -5, mN: 1, mC: -5, mi: 0.78, miN: -0.8, duoi: 0.2, lx: 0, ly: 0, cuoi: 0.75, mo: 0, lech: 0.2, ma: 0.85, nep: 0, uot: 0.25, dn: 5, dc: 0.08, vai: -2 },
    thuong: { mT: -8, mN: 3, mC: -3, mi: 0.7, miN: -2.4, duoi: 0.1, lx: 0, ly: 0.2, cuoi: 0.35, mo: 0, lech: 0, ma: 0.7, nep: 0.2, uot: 0.8, dn: -6, dc: 0.15, vai: -3 },
    dauxot: { mT: -11, mN: 6, mC: -1, mi: 0.52, miN: -4, duoi: 0.15, lx: 0, ly: 0.7, cuoi: -0.7, mo: 0, lech: 0, ma: 0.4, nep: 0.7, uot: 1, dn: -8, dc: 0.45, vai: -6 },
    lo:     { mT: -9, mN: 4, mC: -2, mi: 0.92, miN: -1.6, duoi: 0, lx: 0.4, ly: 0, cuoi: -0.35, mo: 0, lech: 0.35, ma: 0.35, nep: 0.45, uot: 0.2, dn: -3, dc: 0, vai: 5 },
    ngac:   { mT: -15, mN: -12, mC: -6, mi: 1.12, miN: 0, duoi: 0, lx: 0, ly: 0, cuoi: 0, mo: 0.6, lech: 0, ma: 0.5, nep: 0, uot: 0, dn: 0, dc: -0.25, vai: 6 },
    ngam:   { mT: 0, mN: -3, mC: -4, mi: 0.8, miN: 0.6, duoi: 0, lx: 0.75, ly: -0.8, cuoi: 0.05, mo: 0, lech: 0.5, ma: 0.4, nep: 0.2, uot: 0, dn: 7, dc: -0.22, vai: 0 },
    nham:   { mT: -3, mN: 3, mC: -4, mi: 0, miN: 0, duoi: 0, lx: 0, ly: 0, cuoi: 0.25, mo: 0, lech: 0, ma: 0.4, nep: 0, uot: 0, dn: -4, dc: 0.3, vai: -4 },
  };
  const TEN = { binh: 'bình thản', tram: 'trầm', kien: 'kiên định', ngau: 'ngầu lạnh', het: 'hét', vui: 'vui', cuoi: 'cười lớn', am: 'ấm áp', thuong: 'thương nhớ', dauxot: 'đau xót', lo: 'lo', ngac: 'ngạc nhiên', ngam: 'ngẫm nghĩ', nham: 'nhắm mắt' };
  const lay = x => typeof x === 'object' && x ? x : (TT[x] || TT.binh);
  const tron = (a, b, u) => { const A = lay(a), B = lay(b), k = cl(u), r = {}; for (const n in A) r[n] = lp(A[n], B[n], k); return r; };
  TT.vung = tron('binh', 'kien', 0.4); TEN.vung = 'vững vàng'; TT.to = tron('binh', 'ngac', 0.45); TEN.to = 'hơi ngỡ ngàng';   // hai sắc nhẹ, hay dùng cho vai chính
  // dòng diễn: [[giây, tâm trạng, thời gian chuyển], ...] → tâm trạng tại t (chuyển mượt, hơi vọt nhẹ rồi về)
  function dien(ds, t) { let r = lay(ds[0][1]); for (let i = 1; i < ds.length; i++) { const [t0, tt, d = 0.45] = ds[i]; if (t < t0) break; const x = cl((t - t0) / d); r = tron(r, tt, 1 - Math.pow(1 - x, 3)); } return r; }

  // ======================= KHỐI ĐẦU =======================
  const RX = 88, RY = 94, RZ = 86;
  function mayChieu(quay, cui) {
    const y = quay * 0.56, p = cui * 0.36, cy = Math.cos(y), sy = Math.sin(y), cp = Math.cos(p), sp = Math.sin(p);
    const C = (u, v, k = 1) => { const a = u / RX, b = v / RY, r = a * a + b * b, z = r < 1 ? Math.sqrt(1 - r) : 0;
      const X = u * k, Y = v * k, Z = z * RZ * k, x = X * cy + Z * sy, z1 = Z * cy - X * sy; return [x, Y * cp + z1 * sp, z1 * cp - Y * sp]; };
    // chiếu cả một chuỗi path viết ở mặt thẳng (lệnh hoa M L Q C Z)
    C.d = (d, k = 1) => d.replace(/(-?[\d.]+(?:e-?\d+)?)[ ,]+(-?[\d.]+(?:e-?\d+)?)/g, (_, u, v) => { const q = C(+u, +v, k); return f1(q[0]) + ' ' + f1(q[1]); });
    C.p = (X, Y, Z) => { const x = X * cy + Z * sy, z1 = Z * cy - X * sy; return [x, Y * cp + z1 * sp, z1 * cp - Y * sp]; };   // điểm 3D bất kỳ (mũ)
    C.sy = sy; C.sp = sp; return C;
  }
  function vienMat(NV, C) {   // đường viền mặt: má, hàm, cằm đổi theo góc quay
    const h = NV.ham ?? 0.16, pts = [];
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, sx = Math.sin(a), sv = -Math.cos(a);
      let x = sx * RX, y = sv * RY; const w = Math.max(0, sv);
      x *= 1 - h * w * w; x += C.sy * 17 * w * w;
      const cung = Math.sign(sx) === Math.sign(C.sy) ? Math.abs(C.sy) : 0;     // phía mặt quay tới: gò má nhô, hốc mắt lõm nhẹ
      x += Math.sign(sx) * cung * (7 * Math.exp(-Math.pow((y - 34) / 20, 2)) - 5 * Math.exp(-Math.pow((y + 4) / 15, 2)));
      y += (NV.cam || 0) * Math.pow(w, 6) + C.sp * 5 * w;
      pts.push([x, y]); }
    return muot(pts);
  }

  // ======================= MẮT, MÀY, MŨI, MIỆNG (viết ở mặt thẳng rồi chiếu) =======================
  const elip = (x, y, rx, ry) => { const k = 0.5523; return `M${x - rx} ${y}C${x - rx} ${y - ry * k} ${x - rx * k} ${y - ry} ${x} ${y - ry}C${x + rx * k} ${y - ry} ${x + rx} ${y - ry * k} ${x + rx} ${y}C${x + rx} ${y + ry * k} ${x + rx * k} ${y + ry} ${x} ${y + ry}C${x - rx * k} ${y + ry} ${x - rx} ${y + ry * k} ${x - rx} ${y}Z`; };
  function mat(NV, C, p, o, s, chop) {   // s = -1 mắt trái, 1 mắt phải (phía người xem)
    const M = NV.mat, cx = s * M.x, cy = M.y, rx = M.rx, ry = M.ry * (p.mi > 1 ? p.mi : 1);
    const mo = cl(p.mi) * (1 - 0.28 * Math.max(0, C.sp / 0.35)) * (1 - chop);
    const nu = NV.mi_dai || 0;
    if (mo < 0.13) {   // nhắm: cười thì cong lên, còn lại là hàng mi khép
      const cong = p.cuoi > 0.6 ? -ry * 0.85 : ry * 0.42, y = cy + (p.cuoi > 0.6 ? ry * 0.3 : ry * 0.25);
      let r = P(C.d(`M${cx - rx * 1.3} ${y}Q${cx} ${y + cong} ${cx + rx * 1.3} ${y}`), 'none', TOI, 5.5);
      if (nu) r += P(C.d(`M${cx + s * rx * 1.25} ${y}L${cx + s * rx * 1.75} ${y + (cong < 0 ? 3 : 5)}M${cx + s * rx * 0.75} ${y + cong * 0.4}L${cx + s * rx * 1.15} ${y + cong * 0.4 + 7}`), 'none', TOI, 3.2);
      return r;
    }
    const lx = cl(p.lx + (o.nhin ? o.nhin[0] : 0), -1.2, 1.2) * rx * 0.62, ly = cl(p.ly + (o.nhin ? o.nhin[1] : 0), -1.2, 1.2) * ry * 0.3;
    const ex = cx + lx, ey = cy + ly;
    const top = ey - ry * 1.02 + (1 - Math.min(1, mo)) * 1.75 * ry;
    const tr = cx - s * rx * 1.75 + lx * 0.5, ng = cx + s * rx * 1.75 + lx * 0.5, yT = top + p.miN * 1.5, yN = top - p.miN * 1.5, vong = ry * 0.24 * mo;
    const day = cy + ry * 1.05 - p.duoi * ry * 1.1, duoiCong = p.duoi > 0.03 ? ry * 0.55 * Math.min(1, p.duoi * 4) : -ry * 0.6;
    const vung = C.d(`M${ng} ${yN + vong}Q${(tr + ng) / 2} ${(yT + yN) / 2 - vong} ${tr} ${yT + vong}L${tr} ${day + 4}Q${cx} ${day - duoiCong} ${ng} ${day + 4}Z`);
    let trong = P(C.d(elip(ex, ey, rx, ry)), TOI, null) + (ph() ? '' : P(C.d(elip(ex, ey + ry * 0.5, rx * 0.6, ry * 0.32)), NV.mauMat || '#6b4431', null, 0, `opacity="${f1(0.9 * cl((mo - 0.6) / 0.3) * cl(1 - p.duoi * 2.6))}"`));
    const L = o.sang || 1;
    trong += P(C.d(elip(ex + L * rx * 0.34, Math.max(ey - ry * 0.4, Math.min(top + ry * 0.5, ey + ry * 0.3)), rx * 0.34, ry * 0.26)), '#fff', null) + (ph() ? '' : P(C.d(elip(ex - L * rx * 0.36, ey + ry * 0.42, rx * 0.17, ry * 0.12)), '#fff', null, 0, 'opacity="0.85"'));
    if (p.uot > 0.05) trong += P(C.d(elip(ex - L * rx * 0.1, ey + ry * (0.6 + 0.03 * Math.sin((o.t || 0) * 5)), rx * 0.42, ry * 0.1)), '#fff', null, 0, `opacity="${f1(0.9 * p.uot)}"`);   // ngấn nước: một vệt sáng nhỏ ở đáy mắt
    let r = clip(vung, trong);
    // mí trên: nét dày ôm sát vòm mắt; mắt khép bớt thì đi theo đường mí
    const yy = x => { const q = (x - tr) / (ng - tr); return lp(yT, yN, q) + vong - 4 * q * (1 - q) * vong; };
    const vomMat = x => { const q = cl((x - ex) / rx, -1, 1); return ey - ry * Math.sqrt(Math.max(0, 1 - q * q)); };
    const hang = []; for (let i = 0; i <= 10; i++) { const x = ex - s * rx * 1.02 + s * rx * 2.12 * i / 10; hang.push([x, Math.max(yy(x), Math.min(vomMat(x), ey - ry * (i > 8 ? 0.3 : 0.12)))]); }
    r += P(C.d(muot(hang, false)), 'none', TOI, nu ? 5.4 : 4.6);
    const [hx, hy] = hang[10];
    if (nu) r += P(C.d(`M${hx} ${hy}L${hx + s * 6} ${hy - 5}M${hx - s * 4} ${hy - 5}L${hx + s * 1.5} ${hy - 11}`), 'none', TOI, 3.4);
    if (!ph() && p.duoi > 0.12) r += P(C.d(`M${cx - rx * 0.95} ${day - duoiCong * 0.2 + 1}Q${cx} ${day - duoiCong * 0.72} ${cx + rx * 0.95} ${day - duoiCong * 0.2 + 1}`), 'none', '#a8685a', 2.8, 'opacity="0.45"');
    return r;
  }
  function may(NV, C, p, s) {   // chân mày: lưỡi nêm thon, đầu trong dày
    const B = NV.may, cy = B.y, xi = s * B.x0, xo = s * B.x1, yi = cy + p.mT * 1.15, yo = cy + (B.xuoi || 0) + p.mN * 1.15, mx = lp(xi, xo, 0.55), my = lp(yi, yo, 0.55) + p.mC + (B.vong || 0), d = B.day;
    return P(C.d(`M${xo} ${yo}Q${mx} ${my - d * 0.45} ${xi} ${yi - d * 0.5}Q${xi - s * 3} ${yi} ${xi} ${yi + d * 0.5}Q${mx} ${my + d * 0.62} ${xo} ${yo}Z`, 1.02), NV.mauMay || '#1b1315', INK, 1.6);
  }
  function mui(NV, C) {   // mũi: chỉ một nét gợi khối, phía khuất sáng
    const q = C.sy, a = C(0, 25, 1.07), b = C(0, 34, 1.12), s = Math.abs(q) < 0.12 ? 1 : Math.sign(q);
    const c = C(-s * 8, 37, 1.02);
    if (Math.abs(q) < 0.12) { const l = C(-6, 35, 1.08), r = C(6, 35, 1.08), m = C(0, 39, 1.1); return P(`M${f1(l[0])} ${f1(l[1])}Q${f1(m[0])} ${f1(m[1])} ${f1(r[0])} ${f1(r[1])}`, 'none', NV.netDa, 3.6); }
    return P(`M${f1(a[0])} ${f1(a[1])}Q${f1(b[0] + s * 4)} ${f1(b[1] - 2)} ${f1(b[0])} ${f1(b[1] + 2)}Q${f1((b[0] + c[0]) / 2)} ${f1(c[1] + 1)} ${f1(c[0])} ${f1(c[1])}`, 'none', NV.netDa, 3.6);
  }
  function mieng(NV, C, p) {
    const [x, y, w0] = NV.mieng, s = p.cuoi, a = p.lech, o = p.mo, D = '#6E2322', H = '#E8736E', R = '#FFF8EE';
    const mm = cl(o / 0.35), w = w0 * (0.78 + 0.22 * Math.abs(s));
    const yl = y - 6 * s + 1.5 * a, yr = y - 6 * s - 6.5 * a;
    if (o < 0.18) {
      let r = P(C.d(`M${x - w} ${yl}Q${x} ${y + 7.5 * s} ${x + w} ${yr}`), 'none', INK, 5);
      r += P(C.d(`M${x - w - 2} ${yl - 3}Q${x - w - 4} ${yl} ${x - w - 1} ${yl + 3}M${x + w + 2} ${yr - 3}Q${x + w + 4} ${yr} ${x + w + 1} ${yr + 3}`), 'none', NV.netDa, 2.8, `opacity="${f1(cl(Math.abs(s) * 1.1))}"`);
      return r + P(C.d(`M${x - w * 0.42} ${y + 12 + 4 * Math.max(0, s)}Q${x} ${y + 15 + 5 * Math.max(0, s)} ${x + w * 0.42} ${y + 12 + 4 * Math.max(0, s)}`), 'none', NV.netDa, 3.2, 'opacity="0.8"');
    }
    const oo = Math.min(o, 2), ww = s > 0.5 ? w0 * (0.95 + 0.12 * oo) : w0 * (0.42 + 0.3 * oo), d = 9 + 15 * oo * mm, t = y - 5 - 3 * Math.max(0, s), cg = 5 * s;
    const hinh = C.d(`M${x - ww} ${t - cg}Q${x} ${t + (s > 0.5 ? 4 : -4)} ${x + ww} ${t - cg - 3 * a}C${x + ww * 0.95} ${t + d * 0.85} ${x + ww * 0.45} ${t + d} ${x} ${t + d}C${x - ww * 0.45} ${t + d} ${x - ww * 0.95} ${t + d * 0.85} ${x - ww} ${t - cg}Z`);
    let tr = P(C.d(elip(x, t + d * 0.98, ww * 0.62, d * 0.36)), H, null);
    if (s > 0.4 || oo > 1.2) tr += P(C.d(`M${x - ww} ${t - cg - 4}Q${x} ${t + 2} ${x + ww} ${t - cg - 4}L${x + ww} ${t + d * 0.14}Q${x} ${t + d * 0.3 + 3} ${x - ww} ${t + d * 0.14}Z`), R, null);
    return P(hinh, D, null) + clip(hinh, tr) + P(hinh, 'none', INK, 4.6);
  }

  // ======================= TÓC =======================
  // NV.toc: { chom: [[x,y],...] bóng ngoài của tóc; chan: 'M..' đường chân tóc ở mặt thẳng (trái → phải); soi: ['M..'] sợi sáng; bong: 'M..' vệt bóng }
  function khoiToc(NV, C) { const q = C.sy, sp = C.sp; return muot(NV.toc.chom.map(([x, y]) => [x * (1 + 0.03 * Math.abs(q)) - q * 15, y + sp * 7 * (y < 0 ? 1 : 0.3)])); }
  function toc(NV, C, o, chom) {
    const T = NV.toc, i = id('m'), k = 1.07, B = [];
    // lỗ mặt: chân tóc, rồi vòng xuống dưới cằm
    const ch = C.d(T.chan, k), so = ch.match(/-?[\d.]+ -?[\d.]+/g), a = so[0].split(' ').map(Number), b = so[so.length - 1].split(' ').map(Number);
    const lo = ch + `L${f1(b[0] + (T.xoe || 0))} 230L${f1(a[0] - (T.xoe || 0))} 230Z`;
    const [dg, g] = LG(-90, 40, 80, -130, T.toi, T.mau, T.sang);
    let s = `${dg}<defs><mask id="${i}" maskUnits="userSpaceOnUse" x="-220" y="-260" width="440" height="560"><rect x="-220" y="-260" width="440" height="560" fill="#fff"/><path d="${lo}" fill="#000"/></mask></defs>`;
    let r = P(chom, g, INK, 7);
    const L = o.sang || 1;
    r += clip(chom, `<path d="M-260 -300H260V300H-260Z${chom}" transform="translate(${L * 16} -8)" fill="#000" fill-rule="evenodd" opacity="${ph() ? 0 : 0.32}"/>` +
      (T.bong && !ph() ? P(C.d(T.bong, 1.06), T.anh, null, 0, 'opacity="0.55"') : '') + (T.soi || []).filter((d, n) => !ph() || n % 3 === 0).map((d, n) => ph() ? P(C.d(d, 1.06), 'none', T.sang, 4) : P(C.d(d, 1.06), 'none', n % 3 === 2 ? T.toi : T.anh, n % 3 === 2 ? 4 : 3.4, 'opacity="0.7"')).join(''));
    s += `<g mask="url(#${i})">${r}</g>`;
    s += clip(chom, P(ch, 'none', INK, 6));
    return { s, ch, lo };
  }
  function tai(NV, C, s) {
    const c = C(s * 86, 12, 1.02); if (c[2] < -10) return '';
    const w = 14 * cl(0.75 + c[2] / 90, 0.5, 1.15), x = c[0] + s * 5, y = c[1];
    return E(x, y, w, 21, NV.da[1], INK, 5) + P(`M${f1(x + s * w * 0.35)} ${f1(y - 9)}Q${f1(x - s * w * 0.5)} ${f1(y - 8)} ${f1(x - s * w * 0.2)} ${f1(y + 7)}`, 'none', NV.netDa, 3);
  }

  function dau(NV, o, p) {
    if (o.mu && NV.tocMu) NV = Object.assign({}, NV, { toc: NV.tocMu });   // đội mũ: tóc xẹp gọn trong mũ
    const t = o.t || 0, C = mayChieu(cl(o.quay || 0, -1.15, 1.15), cl((o.cui || 0) + p.dc, -1.3, 1.3)), L = o.sang || 1;
    const nhip = (t + (NV.lech || 0)) % 4.3, chop = o.chop ?? (o.t == null ? 0 : Math.max(0, 1 - Math.abs(nhip - 3.1) / 0.09, nhip > 3.3 && Math.floor(t / 4.3) % 3 === 1 ? 1 - Math.abs(nhip - 3.42) / 0.08 : 0));
    const vm = vienMat(NV, C), chom = khoiToc(NV, C), [dg, g] = LG(-L * 70, 70, L * 70, -60, ...NV.da), T = toc(NV, C, o, chom);
    const taiGan = s => s * C.sy <= 0.12;   // tai phía gần vẽ sau tóc, phía xa vẽ trước mặt
    let s = dg + P(chom, NV.toc.toi, INK, 7);
    for (const e of [-1, 1]) if (!taiGan(e)) s += tai(NV, C, e);
    s += P(vm, g, INK, 6.5);
    // mảng bóng cứng: lưỡi liềm phía khuất sáng + bóng tóc trên trán + viền sáng ấm
    const bongToc = `M-220 -260H220V260H-220Z`;
    let trong = `<path d="M-200 -200H200V200H-200Z${elip(L * 25, -13, 88, 95)}" fill="${NV.bong}" fill-rule="evenodd" opacity="${ph() ? 0.2 : 0.42}"/>`;
    const mt = id('n');
    trong += `<defs><mask id="${mt}" maskUnits="userSpaceOnUse" x="-220" y="-260" width="440" height="560"><rect x="-220" y="-260" width="440" height="560" fill="#fff"/><path d="${T.lo}" transform="translate(${-L * 4} 13)" fill="#000"/></mask></defs><g mask="url(#${mt})">${P(bongToc, NV.bong, null, 0, `opacity="${ph() ? 0.2 : 0.55}"`)}</g>`;
    if (o.mu && NV.mu[o.mu]) trong += P(C.d(NV.mu[o.mu].bong), NV.bong, null, 0, `opacity="${ph() ? 0.25 : 0.6}"`);
    if (!ph()) trong += `<path d="M-200 -200H200V200H-200Z${elip(L * 9 + C.sy * 6, -9, 90, 99)}" fill="#ffdca6" fill-rule="evenodd" opacity="0.85"/>`;
    s += clip(vm, trong);
    // má hồng, nếp mày
    if (p.ma > 0.05) s += clip(vm, [-1, 1].map(e => P(C.d(elip(e * 50, 38, 17, 10)), '#ee7f73', null, 0, `opacity="${f1(0.42 * p.ma * (NV.maHong || 1))}"`)).join(''));
    if (p.nep > 0.1) s += P(C.d(`M-5 ${NV.may.y - 7}Q-2 ${NV.may.y} -5 ${NV.may.y + 7}M5 ${NV.may.y - 7}Q2 ${NV.may.y} 5 ${NV.may.y + 7}`), 'none', NV.netDa, 3, `opacity="${f1(p.nep)}"`);
    s += clip(vm, mat(NV, C, p, o, -1, chop) + mat(NV, C, p, o, 1, chop)) + mui(NV, C) + mieng(NV, C, p);
    s += T.s;
    for (const e of [-1, 1]) if (taiGan(e) && !NV.toc.cheTai) s += tai(NV, C, e);
    s += may(NV, C, p, -1) + may(NV, C, p, 1);   // chân mày vẽ trên tóc mái để tâm trạng luôn đọc được
    if (NV.kep) s += NV.kep(C, { P, E, INK });
    if (o.mu && NV.mu[o.mu]) s += NV.mu[o.mu].ve(C, KIT, L);
    return { s, C };
  }

  // ======================= TAY =======================
  // Khuỷu tính trong không gian 3D (z dương = về phía người xem) rồi chiếu thẳng, nên cánh tay tự ngắn lại khi đưa ra trước, không gãy vuông trên mặt giấy.
  // S vai, W cổ tay (2D), z độ sâu cổ tay, pr hướng khuỷu muốn rơi về. Trả { K: [x, y, z], W: [x, y] }
  function khuyu(S, W, a, b, z, pr) {
    let dx = W[0] - S[0], dy = W[1] - S[1], d2 = Math.hypot(dx, dy) || 1;
    let dan = 1; { const m = dan = lp(1, cl(d2 * 1.17 / (a + b), 1, 1.38), cl((S[1] + 30 - W[1]) / 60)); a *= m; b *= m; }   // đầu to nên tay với lên mặt được phép dài thêm
    const mx = (a + b) * 0.985; if (d2 > mx) { dx *= mx / d2; dy *= mx / d2; d2 = mx; z = 0; }
    z = Math.min(z, Math.sqrt(Math.max(0, mx * mx - d2 * d2))); const mn = Math.abs(a - b) + 46; let D = Math.hypot(d2, z); if (D < mn) { z = Math.sqrt(mn * mn - d2 * d2); D = mn; }
    const n = [dx / D, dy / D, z / D], x = (a * a - b * b + D * D) / (2 * D), h = Math.sqrt(Math.max(0, a * a - x * x)), q = pr[0] * n[0] + pr[1] * n[1] + pr[2] * n[2];
    let r = [pr[0] - q * n[0], pr[1] - q * n[1], pr[2] - q * n[2]]; const l = Math.hypot(...r) || 1; r = r.map(v => v / l);
    return { K: [S[0] + n[0] * x + r[0] * h, S[1] + n[1] * x + r[1] * h, n[2] * x + r[2] * h], W: [S[0] + dx, S[1] + dy], z, dan };
  }
  // Ống tay liền một đường cong: vai → khuỷu → cổ tay, khuỷu bo tròn, bề dày thon dần (vai dày, khuỷu thắt nhẹ, bắp cẳng tay phình nhẹ, cổ tay nhỏ).
  // w = [vai, khuỷu, cổ tay]; đoạn vẽ từ tu đến den (0..0.5 là cánh tay, 0.5..1 là cẳng tay). Trả { d, e, re, goc } với e là điểm cắt ở den.
  function ong(S, Kh, W, w, tu = 0, den = 1) {
    const l1 = Math.hypot(Kh[0] - S[0], Kh[1] - S[1]), l2 = Math.hypot(W[0] - Kh[0], W[1] - Kh[1]), c1 = 1 - Math.min(0.5, 12 / (l1 || 1)), c2 = Math.min(0.5, 12 / (l2 || 1));
    const M = (a, b, u) => [lp(a[0], b[0], u), lp(a[1], b[1], u)], A = M(S, Kh, c1), B = M(Kh, W, c2);
    const cr = (Kh[0] - S[0]) * (W[1] - Kh[1]) - (Kh[1] - S[1]) * (W[0] - Kh[0]), ch = cl(cr / 1800, -1, 1), n1 = [(Kh[1] - S[1]) / (l1 || 1), -(Kh[0] - S[0]) / (l1 || 1)], n2 = [(W[1] - Kh[1]) / (l2 || 1), -(W[0] - Kh[0]) / (l2 || 1)];
    const tam0 = u => { const k = u * 2; if (k <= c1) return M(S, Kh, k); if (k >= 1 + c2) return M(Kh, W, k - 1); const v = (k - c1) / (1 + c2 - c1), p = M(A, Kh, v), q = M(Kh, B, v); return M(p, q, v); };
    const tam = u => { const q = tam0(u), v = cl(u < 0.5 ? u * 2 : u * 2 - 1), b = Math.sin(v * Math.PI) * 0.05 * ch, [n, l] = u < 0.5 ? [n1, l1] : [n2, l2]; return [q[0] + n[0] * b * l * (u < 0.5 ? 1 : 0.6), q[1] + n[1] * b * l * (u < 0.5 ? 1 : 0.6)]; };   // cánh tay và cẳng tay hơi cong ra phía ngoài khuỷu
    const day = u => (u < 0.5 ? lp(w[0], w[1], Math.pow(u * 2, 0.9)) : lp(w[1], w[2], u * 2 - 1) + (w[1] - w[2]) * 0.32 * Math.sin(Math.min(1, (u * 2 - 1) * 1.25) * Math.PI)) / 2;   // vai dày, khuỷu thắt, bắp cẳng tay đầy ở một phần ba trên, cổ tay nhỏ
    const N = 20, Tr = [], Ph = []; let goc = 0, e, re;
    for (let i = 0; i <= N; i++) { const u = lp(tu, den, i / N), c = tam(u), a = tam(Math.max(0, u - 0.02)), b = tam(Math.min(1, u + 0.02)), g = Math.atan2(b[1] - a[1], b[0] - a[0]), r = day(u); Tr.push([c[0] - Math.sin(g) * r, c[1] + Math.cos(g) * r]); Ph.push([c[0] + Math.sin(g) * r, c[1] - Math.cos(g) * r]); goc = g; e = c; re = r; }
    const tron = (c, r) => `M${f1(c[0] - r)} ${f1(c[1])}a${f1(r)} ${f1(r)} 0 1 0 ${f1(r * 2)} 0a${f1(r)} ${f1(r)} 0 1 0 ${f1(-r * 2)} 0Z`;
    let d = 'M' + Tr.concat(Ph.reverse()).map(q => f1(q[0]) + ' ' + f1(q[1])).join('L') + 'Z';
    d += tron(tam(tu), day(tu)); if (tu < 0.5 && den > 0.5) d += tron(tam(0.5), day(0.5) * 0.98);   // khớp vai và khuỷu luôn đầy
    return { d, e, re, goc: goc * 57.3, khuyu: tam(0.5) };
  }
  const vien = (d, mau, w) => P(d, INK, INK, w * 2) + P(d, mau, null);   // viền ngoài liền, không lộ nét giữa hai đốt
  // tay: trả { vien, tay }. `vien` là viền mực vẽ TRƯỚC thân áo, `tay` vẽ sau thân áo và bỏ nét ở vai, nên tay áo liền với thân thành một khối.
  // cấu hình: { x, y, kieu: tên thế trong ban-tay.js hoặc đối tượng BT.tron, cham: 'tro'|'giua'|'but'|'long' (điểm đó nằm đúng (x, y)), xoay: gập cổ tay (độ), lan: lăn cổ tay (bỏ trống thì tự chọn theo hướng tay, xem BT.lanTuNhien), gap: ±1 ép khuỷu, tren: vẽ trên đầu }
  function tayVe(NV, A, o, s, p, gThan, co) {
    const cfg = s < 0 ? o.tayT : o.tayP; if (cfg === false) return { vien: '', tay: '', ban: '' };
    const D = NV.dang, kb = 1.0 * (D.ban || 1), t = o.t, S = o.vaiThat(s); let c = cfg || {}, the = c.kieu || 'nghi', lanEp = null;
    const ban = (goc, xo) => root.BT.ve({ the, ben: s, goc, gapCo: xo, da: NV.daTay || NV.da[1], toi: NV.da[0], net: NV.netDa, lan: lanEp ?? c.lan, w: 3.7, phang: ph() });
    const giaiThe = cfg => { c = cfg || {}; the = c.kieu || 'nghi';
      // buông tay: khuỷu hơi co, bàn tay ngang hông, đung đưa trễ hơn thân một nhịp
      let W = cfg ? [c.x, c.y] : [S[0] + s * 9 + (t != null ? 2.2 * Math.sin(t * 0.9 + s * 0.5 - 0.7) : 0), S[1] + (D.tay[0] + D.tay[1]) * 0.93];
      const sau = W => { if (c.z != null) return c.z; if (!cfg) return 34; if (c.nguc) return 30; const m = (D.tay[0] + D.tay[1]) * (the === 'dat' ? 0.72 : 0.8), d = Math.hypot(W[0] - S[0], W[1] - S[1]); const ra = cl(s * (W[0] - S[0]) / 90) * cl((230 - W[1]) / 40); return (d < m ? Math.sqrt(m * m - d * d) : 0) * (1 - ra); };
      const dich = !cfg ? 90 - s * 4 : root.BT.lay(the).but ? 90 - s * 40 : root.BT.lay(the).mo ? 90 - s * 100 : null, gap2 = g => c.xoay != null || dich == null ? (c.xoay || 0) : cl(((dich - g + 540) % 360) - 180, -48, 48);
      // khuỷu rủ thấp; nếu cẳng tay bị chiếu ngắn hơn 0.62 (cầm bút) hay 0.5 (thế khác) chiều dài thật thì đưa khuỷu ra ngoài vừa đủ (tìm nhị phân nên liên tục theo t)
      const khop = W => { const z = sau(W), g = v => khuyu(S, W, D.tay[0], D.tay[1], z, c.khuyu || [s * lp(0.42, 1.5, v), lp(0.9, 0.35, v), -0.25]), dai = q => Math.hypot(q.W[0] - q.K[0], q.W[1] - q.K[1]), can = D.tay[1] * (root.BT.lay(the).but ? 0.62 : 0.5); let q = g(0); if (!cfg || c.khuyu || dai(q) >= can) return q; let a = 0, b = 1; for (let i = 0; i < 9; i++) { const m = (a + b) / 2; if (dai(g(m)) < can) a = m; else b = m; } return g(b); };
      const huong = () => { const q = khop(W), Kh = q.K, w2 = q.W, g = Math.atan2(w2[1] - Kh[1] + (w2[1] - S[1]) * 0.12, w2[0] - Kh[0] + (w2[0] - S[0]) * 0.12) * 57.3, x = gap2(g); return { Kh, w2, z: q.z, dan: q.dan, goc: g, xoay: x, B: ban(g + x, x) }; };
      let H = huong();
      if (cfg && c.cham) for (let k = 0; k < 8; k++) { const q = H.B.diem[c.cham === true ? 'tro' : c.cham], g = (H.goc + H.xoay) / 57.3; W = [c.x - (Math.cos(g) * q[0] - Math.sin(g) * q[1]) * kb, c.y - (Math.sin(g) * q[0] + Math.cos(g) * q[1]) * kb]; H = huong(); }
      return H; };
    const giai = cfg => { const H = giaiThe(cfg), r = { U: [H.Kh[0] - S[0], H.Kh[1] - S[1], H.Kh[2]], F: [H.w2[0] - H.Kh[0], H.w2[1] - H.Kh[1], H.z - H.Kh[2]], xoay: H.xoay, the, lan: c.lan ?? root.BT.lanTuNhien(root.BT.lay(the), s, H.goc + H.xoay) }; c = cfg0; return r; };
    const cfg0 = c; let H = c.tu ? null : giaiThe(cfg);
    if (c.tu) {   // đang chuyển từ thế này sang thế kia: trộn HƯỚNG hai đốt xương trong 3D nên bàn tay đi theo cung, không trộn điểm đặt tay
      const X = giai(c.tu === 'buong' ? null : c.tu), Y = giai(c.den), u = cl(c.u), em = v => { const q = cl(v); return q * q * (3 - 2 * q); };
      const uV = em(u / 0.8), uC = em((u - 0.04) / 0.82), uB = em((u - 0.22) / 0.78);   // vai đi trước, cẳng tay sau, bàn tay sau cùng
      const len = v => Math.hypot(...v), nor = v => { const l = len(v) || 1; return v.map(q => q / l); };
      const cau = (p, q, v) => { const d = cl(p[0] * q[0] + p[1] * q[1] + p[2] * q[2], -1, 1), g = Math.acos(d); if (g < 0.02 || g > 3.1) return nor(p.map((e, i) => lp(e, q[i], v))); return p.map((e, i) => (e * Math.sin((1 - v) * g) + q[i] * Math.sin(v * g)) / Math.sin(g)); };
      const qua = (p, q, v, via) => { const m = nor(p.map((e, i) => (e + q[i]) * 0.5 + via[i])); return cau(cau(p, m, v), cau(m, q, v), v); };
      const xa = cl((1 - (X.F[0] * Y.F[0] + X.F[1] * Y.F[1] + X.F[2] * Y.F[2]) / (len(X.F) * len(Y.F))) / 1.2), vg = c.vong ?? 0.3, via = [s * vg * xa, 0, 0.6 * xa];   // hai hướng càng ngược nhau càng vòng ra ngoài thân
      const the3 = v => { const a = cau(nor(X.U), nor(Y.U), uV + v).map(q => q * lp(len(X.U), len(Y.U), uV)), f = qua(nor(X.F), nor(Y.F), uC + v, via).map(q => q * lp(len(X.F), len(Y.F), uC)); return [a, f]; };
      const [a, f] = the3(0), [, f2] = the3(0.02), K2 = [S[0] + a[0], S[1] + a[1], a[2]], W2 = [K2[0] + f[0], K2[1] + f[1]], g1 = Math.atan2(f[1], f[0]) * 57.3, g2 = Math.atan2(f2[1], f2[0]) * 57.3;
      const keo = -cl((((g2 - g1 + 540) % 360) - 180) / 3, -1, 1) * (c.keo ?? 10) * Math.sin(Math.PI * uC);   // cổ tay kéo trễ ngược chiều chuyển động
      the = root.BT.tron(X.the, Y.the, uB); lanEp = lp(X.lan, Y.lan, uB);
      const ga = Math.atan2(W2[1] - K2[1] + (W2[1] - S[1]) * 0.12, W2[0] - K2[0] + (W2[0] - S[0]) * 0.12) * 57.3, xo = lp(X.xoay, Y.xoay, uB) + keo;
      H = { Kh: K2, w2: W2, goc: ga, xoay: xo, B: ban(ga + xo, xo) };
    }
    const { Kh, w2, goc, xoay, B } = H;
    const w = D.ong, dai = A.dai ?? 0.93, wd = [w[0] * 0.62, w[1] * 0.74, 17.4 * kb], da = ong(S, Kh, w2, wd, dai > 0.8 ? 0.8 : 0.5, 1), ao = ong(S, Kh, w2, w, 0, dai);
    const cang = Math.min(0.5, dai), tayHinh = G(B.s, `translate(${f1(w2[0])} ${f1(w2[1])}) rotate(${f1(goc + xoay)}) scale(${f1(kb * 100) / 100})`);
    let r = vien(da.d, NV.daTay || NV.da[1], 2.9) + tayHinh;
    const ban2 = vien(ong(S, Kh, w2, wd, Math.min(0.97, dai + 0.09), 1).d, NV.daTay || NV.da[1], 2.9) + tayHinh;   // riêng cẳng tay + bàn tay, để vẽ lại trên cổ áo khi đặt tay lên ngực
    // ống tay: nét viền tan dần quanh khớp vai, màu lấy đúng màu thân áo
    const mk = id('v'), rg = w[0] * 0.98, vx = S[0] - s * 5, vy = S[1] + 1;
    r += `<defs><radialGradient id="${mk}g" gradientUnits="userSpaceOnUse" cx="${f1(vx)}" cy="${f1(vy)}" r="${f1(rg)}"><stop offset="0.86" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient><mask id="${mk}" maskUnits="userSpaceOnUse" x="-420" y="-420" width="840" height="1000"><rect x="-420" y="-420" width="840" height="1000" fill="url(#${mk}g)"/></mask></defs>`;
    r += `<g mask="url(#${mk})">${P(ao.d, INK, INK, 6)}</g>` + P(ao.d, gThan, null);
    // cổ tay áo / gấu xắn: mép cong ôm cẳng tay
    const rc = ao.re + 2.2;
    const gau = G(P(`M-10 ${f1(-rc)}Q-6 0 -10 ${f1(rc)}L3 ${f1(rc)}Q7 0 3 ${f1(-rc)}Z`, A.co || A.sang, INK, 4.8), `translate(${f1(ao.e[0])} ${f1(ao.e[1])}) rotate(${f1(ao.goc)})`);
    if (c.tren && co) {   // tay vẽ trên đầu: trả lại cổ áo ở chỗ cánh tay đè lên, rồi vẽ lại cẳng tay ở trên cùng
      r += clip(ong(S, Kh, w2, w.map(q => q + 7), 0, 0.5).d, co);
      const mk2 = id('v'), e = ong(S, Kh, w2, w, 0, 1).khuyu, r2 = w[1] * 0.72, d2 = dai > 0.55 ? ong(S, Kh, w2, w, 0.5, dai).d : '';
      r += vien(da.d, NV.daTay || NV.da[1], 2.9) + (d2 ? `<defs><radialGradient id="${mk2}g" gradientUnits="userSpaceOnUse" cx="${f1(e[0])}" cy="${f1(e[1])}" r="${f1(r2)}"><stop offset="0.9" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient><mask id="${mk2}" maskUnits="userSpaceOnUse" x="-420" y="-420" width="840" height="1000"><rect x="-420" y="-420" width="840" height="1000" fill="url(#${mk2}g)"/></mask></defs><g mask="url(#${mk2})">${P(d2, INK, INK, 6)}</g>` + P(d2, gThan, null) : '') + tayHinh;
    }
    r += gau;
    const gx = (goc + xoay) / 57.3, dm = cfg && !cfg.tu && cfg.cham ? B.diem[cfg.cham === true ? 'tro' : cfg.cham] : [0, 0];
    const xuong = { dan: H.dan || 1, vai: S, khuyu: Kh, co: w2, goc: goc + xoay, lech: cfg && !cfg.tu && dm ? Math.hypot(w2[0] + (Math.cos(gx) * dm[0] - Math.sin(gx) * dm[1]) * kb - cfg.x, w2[1] + (Math.sin(gx) * dm[0] + Math.cos(gx) * dm[1]) * kb - cfg.y) : 0 };   // cho soat.js đo
    return { vien: P(ao.d, INK, INK, 6.5), tay: r, ban: ban2 + gau, xuong };
  }

  // ======================= CHÂN BƯỚC =======================
  // Hai đốt có đầu gối, tính 3D như tay. b = { w: pha bước (radian), huong: -1..1 hướng đi trên hình (0 = đi về phía người xem), nhun: độ nhấc thân, để bàn chân trụ đứng yên trên đất }
  // A.quan = màu quần, A.giay(KIT)(e) = giày hay dép vẽ ở tư thế đứng.
  function chanBuoc(A, b) {
    const h = b.huong || 0, a = Math.abs(h), chan = e => { const mui = a > 0.35 ? Math.sign(h) : e, w = b.w + (e > 0 ? Math.PI : 0), f = Math.sin(w), nhac = Math.max(0, Math.cos(w)), H = [e * lp(34, 11, a) - h * 4, 318], Y = 481 - (b.nhun || 0);
      const W = [e * lp(34, 7, a) - h * 4 + h * 62 * f, Y - 24 * nhac * (0.75 + 0.25 * a) + (1 - a) * 6 * f], z = (1 - a) * 46 * f;
      const { K: Kn, W: w2 } = khuyu(H, W, 88, 86, z + 10 * nhac, [h * 0.9 + e * 0.12, -0.1, 0.9]), d = ong(H, Kn, w2, [66, 52, 43], 0, 1).d;
      return { f, s: G(A.giay(KIT)(mui), `translate(${f1(w2[0] - mui * 34)} ${f1(w2[1] - 481)}) rotate(${f1(h * (nhac * 16 - 8 * f))} ${mui * 34} 490)`) + P(d, INK, INK, 6.5) + P(d, A.quan, null) }; };
    const c = [chan(-1), chan(1)]; if (a > 0.35 ? h < 0 : c[0].f > c[1].f) c.reverse();   // đi ngang: chân xa vẽ trước, chân gần luôn nằm trên (đi sang phải thì chân gần là chân bên trái hình); đi về phía người xem: chân sau vẽ trước
    return c[a > 0.35 ? 1 : 0].s + c[a > 0.35 ? 0 : 1].s;
  }
  // Nhịp đi: một nguồn cho chân, tay đánh ngược chân, thân nhún và ngả. Dùng: const d = KS.di(t, { nhip: 0.95, huong: 0 }); KS.ve(NV, { chan: true, ...d.o, ... }) đặt ở y + d.y * cỡ
  // Bàn tay khi đi: lòng bàn tay luôn úp vào đùi, ngón cái hướng về trước. Đi ngang: tay gần thấy mu, tay xa thấy lòng; đi về phía người xem: thấy cạnh ngón cái.
  const tayDi = (cai, nam = 0.35) => ({ ...root.BT.tron('nghi', 'nam', nam), cai });
  function di(t, c = {}) {
    const w = t * Math.PI * 2 * (c.nhip || 0.92) + (c.lech || 0), h = c.huong || 0, a = Math.abs(h), nhun = -9 * Math.cos(w) ** 2, k = c.tay ?? 1;
    const tay = s => { const f = -Math.sin(w + (s > 0 ? Math.PI : 0) - 0.25) * k, r = Math.max(0, f), l = Math.max(0, -f);   // tay cùng bên ngược pha với chân, trễ một chút
      // đi ngang: tay duỗi gần thẳng, đánh như con lắc từ vai, bàn tay thẳng theo cẳng tay (chủ kênh chọn 22/12/2026)
      if (a > 0.35) { const g = (f > 0 ? 27 : 21) * f / 57.3, d = 157 - 4 * r; return { x: s * 48 - h * 8 + h * d * Math.sin(g), y: 152 + d * Math.cos(g), z: 0, kieu: s * h < 0 ? tayDi([33, 20, 10, 8]) : tayDi([16, 40, 16, 20], 0.62), lan: s * h < 0 ? 5 : 165, xoay: 0, khuyu: [-h, 0.3, 0] }; }
      return { x: s * lp(86 - 15 * r + 2 * l, 27, a) + h * (58 * f + 5), y: 281 - 24 * r * lp(1, 1.1, a) - l * lp(7, -7, a), z: 34 * (1 - a) + (1 - a) * (46 * r - 26 * l), kieu: tayDi([14, 20, 10, 10]), lan: 75, xoay: (a ? -Math.sign(h) : 0) * 11 * a * Math.cos(w + (s > 0 ? Math.PI : 0) - 0.25 - 0.5) * k, khuyu: [s * 0.3 * (1 - a) - h * 0.9, 0.7, -0.6 * (1 - a)] }; };
    return { y: nhun, o: { ngang: h, buoc: { w, huong: h, nhun }, nga: h * 2.2 + 1.3 * Math.sin(w) * (1 - a), tayT: tay(-1), tayP: tay(1) } };
  }

  // Tay viết: đi đều hết dòng (84% nhịp), nhấc bút rồi lướt về đầu dòng. Cộng { x, y } này vào điểm đặt bút.
  function viet(t, a, b, nhip = 0.42) { const p = (t * nhip) % 1, v = cl((p - 0.84) / 0.16), q = v * v * (3 - 2 * v), n = Math.sin(Math.PI * v); return { x: p < 0.84 ? lp(a, b, p / 0.84) : lp(b, a, q), y: 3 * Math.sin(t * 15) * (1 - n) - 11 * n }; }
  // Chuyển tay giữa hai thế: tayT: KS.dua('buong', { x, y, ... }, u) với u chạy ĐỀU 0..1 (gia tốc đã nằm bên trong), nên kéo dài 0,6 tới 0,8 giây. 'buong' = tay buông.
  // them: { vong: vòng ra ngoài thân (mặc định 0.3), keo: độ cổ tay kéo trễ (mặc định 10) }. Đích có thể gắn neo: [X, Y, Z] để tay đi theo đầu (chạm vành mũ).
  function dua(tu, den, u, them) { if (u <= 0) return tu === 'buong' ? undefined : tu; if (u >= 1) return den; return Object.assign({ tu, den, u, kieu: den.kieu, x: den.x, y: den.y, tren: !!(u > 0.4 ? den.tren : tu.tren), nguc: !!(u < 0.4 ? tu.nguc : u > 0.75 && den.nguc) }, them); }

  // ======================= GHÉP NGƯỜI =======================
  const KIT = { P, E, G, LG, clip, muot, INK, f1, lp, cl };
  function lop(NV, o = {}) {
    o = Object.assign({}, o, { than: cl((o.than || 0) + (o.quay || 0) * 0.28, -1, 1) });   // đầu quay thì vai quay theo khoảng một phần tư
    const t = o.t || 0, p = lay(o.tt), A = NV.ao[o.ao || NV.aoMacDinh], tho = o.t == null ? 0 : Math.sin(t * 1.4 + (NV.lech || 0)) * (1 + 0.15 * Math.sin(t * 0.33)), L = o.sang || 1;
    const lac = o.t == null ? 0 : Math.sin(t * 0.9 + (NV.lech || 0)) * 0.9;
    const H = dau(NV, o, p), ng = (o.nghieng || 0) + p.dn * (o.quay < -0.2 ? -1 : 1) + lac;
    const dy = tho * 1.4 - p.vai * 0.35, dx = (o.quay || 0) * 4 + (o.than || 0) * 3;
    const than = A.than(KIT, { than: o.than || 0, vai: p.vai, L, t }), y0 = f1(tho * 1.1);
    let duoi = '';
    if (o.chan) duoi += o.buoc && A.quan ? chanBuoc(A, o.buoc) : A.chan(KIT, { L });
    if (NV.tocSau) duoi += G(NV.tocSau(KIT, H.C, t, o), `translate(${f1(dx)} ${f1(dy)}) rotate(${f1(ng * 0.6)} 0 90)`);
    const cb = D => { const cd = `M${-D.co + dx * 0.6} 60L${-D.co - 2} 134L-14 176H14L${D.co + 2} 134L${D.co + dx * 0.6} 60Z`, [d, g] = LG(-L * 26, 0, L * 26, 0, NV.da[0], NV.da[1]);
      return d + P(cd, g, INK, 5.5) + clip(cd, P(`M-60 40H60V${104}Q${L * 6} ${128} -60 ${116}Z`, NV.bong, null, 0, `opacity="${ph() ? 0.28 : 0.62}"`)); };
    // Thân sống: ngả nhẹ quanh hông (hai nhịp lệch nhau nên không lặp máy móc), ngực thở; bàn tay đang chạm đồ vật thì đứng yên, khuỷu tự bù.
    const lech = NV.lech || 0, nga = (o.nga || 0) + (o.t == null ? 0 : 1.0 * Math.sin(t * 0.86 + lech) + 0.6 * Math.sin(t * 0.53 + lech * 2.3)), gn = nga / 57.3, y0n = 330;
    const ngang = o.ngang || 0, kx = 1 - 0.2 * Math.abs(ngang), hep = x => ngang ? G(x, `scale(${f1(kx * 100) / 100} 1)`) : x, xa = Math.abs(ngang) > 0.35 ? Math.sign(ngang) : 0;   // xa = phía tay khuất sau thân (đi sang phải thì là tay bên phải hình)
    const xoayDiem = (x, y) => [x * Math.cos(gn) - (y - y0n) * Math.sin(gn), y0n + x * Math.sin(gn) + (y - y0n) * Math.cos(gn)];
    // neo: [X, Y, Z] điểm trên khối đầu (đơn vị của C.p) → toạ độ người, đi qua đúng các phép xoay của đầu
    const neo = c => { if (!c || typeof c !== 'object') return c; if (c.tu) return Object.assign({}, c, { tu: neo(c.tu), den: neo(c.den) }); if (!c.neo) return c;
      const q = H.C.p(...c.neo), a = ng / 57.3, x1 = q[0] * Math.cos(a) - (q[1] - 88) * Math.sin(a) + dx, y1 = 88 + q[0] * Math.sin(a) + (q[1] - 88) * Math.cos(a) + dy, w = xoayDiem(x1, y1); return Object.assign({}, c, { x: w[0], y: w[1] }); };
    o = Object.assign({}, o, { tayT: neo(o.tayT), tayP: neo(o.tayP) });
    const nangVai = (s, c = s < 0 ? o.tayT : o.tayP) => { if (c && c.tu) return lp(nangVai(s, c.tu === 'buong' ? null : c.tu) || 0, nangVai(s, c.den), cl(c.u / 0.7)); return c ? cl((150 - c.y) / 200) * 12 + (root.BT.lay(c.kieu || 'nghi').but ? 4 : 0) : 0; };   // tay giơ cao thì vai nhô lên theo
    o = Object.assign({}, o, { vaiThat: s => { const [x, y] = xoayDiem(s * NV.dang.vai * kx - (o.than || 0) * 5 - (o.ngang || 0) * 5, 153 - p.vai + tho * 1.6 - nangVai(s)); return [x - s * nangVai(s) * 0.4, y]; } });
    const gThan = `rotate(${f1(nga * 10) / 10} 0 ${y0n}) translate(0 ${f1(tho * 1.6)})`, gv = x => G(x, gThan), dauG = `rotate(${f1(nga * 10) / 10} 0 ${y0n})`;
    const aT = tayVe(NV, A, o, -1, p, than.g, gv(than.co)), aP = tayVe(NV, A, o, 1, p, than.g, gv(than.co));
    if (KSx.theoDoi) KSx.theoDoi(NV, o, { T: aT.xuong, P: aP.xuong });
    const sau = xa < 0 ? aT : xa > 0 ? aP : null, nguoi = duoi + gv(hep(than.sau || '')) + (sau ? sau.vien + sau.tay : '') + (sau === aT ? '' : aT.vien) + (sau === aP ? '' : aP.vien) + gv(cb(NV.dang)) + gv(hep(than.nen));
    const vat = NV.tocTruoc ? G(G(NV.tocTruoc(KIT, H.C, t, o), `translate(${f1(dx * 0.5)} ${f1(dy)})`), dauG) : '';
    return { nguoi, tayT: sau === aT ? '' : aT.tay, tayP: sau === aP ? '' : aP.tay, banT: aT.ban, banP: aP.ban, co: gv(hep(than.co)), vat, dau: G(G(H.s, `translate(${f1(dx)} ${f1(dy)}) rotate(${f1(ng)} 0 88)`), dauG) };
  }
  function ve(NV, o = {}) {   // thứ tự mặc định: thân → tay → bím tóc → đầu; tay cờ `tren: true` vẽ sau đầu (tay lên mặt, chỉnh mũ)
    const K = lop(NV, o), tr = c => c && c.tren;
    const n = c => c && c.nguc;   // tay đặt lên ngực: vẽ trên cổ áo
    return K.nguoi + (tr(o.tayT) ? '' : K.tayT) + (tr(o.tayP) ? '' : K.tayP) + K.co + (n(o.tayT) ? K.banT : '') + (n(o.tayP) ? K.banP : '') + K.vat + K.dau + (tr(o.tayT) ? K.tayT : '') + (tr(o.tayP) ? K.tayP : '');
  }
  KIT.ph = ph;
  root.KS = KSx = { ve, lop, di, dua, viet, tron, dien, TT, TEN, KIT, INK, phang: true };
})(typeof window !== 'undefined' ? window : globalThis);
