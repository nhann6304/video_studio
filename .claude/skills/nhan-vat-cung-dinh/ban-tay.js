/*
 * ban-tay.js — bàn tay có xương cho nét cung đình (biến BT). Mỗi ngón ba đốt, gập từng khớp, xoay cổ tay được, trộn mượt giữa hai thế.
 * Dựng trong không gian 3D rồi chiếu xuống nét phẳng: ngón xa vẽ trước, ngón gần vẽ sau, nên che khuất luôn đúng.
 *
 * Trục của bàn tay: +x từ cổ tay ra đầu ngón; y ngang lòng bàn tay (ngón cái ở phía -y); +z là phía mu bàn tay.
 * Thế tay (BT.THE): n = [trỏ, giữa, áp út, út], mỗi ngón [gập gốc, gập giữa, gập đầu] (độ); x = độ xoè từng ngón;
 *   cai = [dang ra, khép vào lòng, gập 1, gập 2]; lan = góc lăn cổ tay (0 thấy mu, 90 thấy cạnh ngón cái, 180 thấy lòng bàn tay),
 *   ghi hai số [khi tay chỉ xuống hoặc vào trong thân, khi tay chỉ lên hoặc ra ngoài]: BT tự chọn theo hướng tay (goc) để không bao giờ vẽ tay bị vặn ngược.
 * BT.ve({ the, ben, goc, da, net, toi, lan }) → { s, diem }  ben: 1 = tay phía phải người xem (tay trái nhân vật), -1 = tay phía trái người xem.
 *   diem: các điểm chạm trong hệ cổ tay { tro (đầu ngón trỏ), but (ngòi bút), giua (đầu ngón giữa), long (giữa lòng) }.
 * BT.tron(a, b, u) trộn hai thế để chuyển động.
 */
(function (root) {
  const INK = '#20151e', R = Math.PI / 180, f1 = v => (Math.round(v * 10) / 10).toString(), lp = (a, b, u) => a + (b - a) * u;
  const THE = {
    nghi: { n: [[16, 30, 18], [22, 36, 20], [28, 40, 22], [34, 42, 24]], x: [-3, 0, 2, 5], cai: [26, 30, 12, 14], lan: [34, 150] },
    xoe:  { n: [[2, 5, 4], [0, 5, 4], [3, 6, 4], [6, 8, 5]], x: [-13, -3, 7, 19], cai: [52, 6, 4, -4], lan: [12, 176] },
    chi:  { n: [[2, 6, 4], [78, 96, 55], [80, 98, 55], [80, 96, 52]], x: [-2, 0, 0, 0], cai: [10, 62, 26, 34], lan: [16, 158] },
    nam:  { n: [[80, 98, 55], [82, 100, 55], [82, 100, 55], [80, 98, 52]], x: [-1, 0, 0, 1], cai: [6, 74, 30, 46], lan: [20, 164] },
    but:  { n: [[42, 44, 14], [54, 54, 22], [66, 66, 34], [74, 70, 36]], x: [-3, 0, 1, 3], cai: [24, 52, 10, 20], lan: [52, 110], but: true },
    cam:  { n: [[26, 30, 16], [30, 32, 16], [34, 34, 18], [40, 36, 18]], x: [-7, -1, 4, 9], cai: [30, 46, 14, 14], lan: [14, 160] },
    dat:  { n: [[8, 12, 8], [8, 12, 8], [10, 14, 9], [13, 16, 10]], x: [-7, -1, 5, 12], cai: [38, 14, 8, 8], lan: [12, 12] },
    chao: { n: [[2, 4, 3], [1, 4, 3], [2, 5, 3], [5, 7, 4]], x: [-1, 0, 0, 1], cai: [12, 16, 8, 10], lan: [128, 128] },
    do:   { n: [[20, 22, 12], [22, 24, 12], [25, 26, 14], [28, 28, 14]], x: [-8, -2, 4, 11], cai: [48, 10, 6, 4], lan: [90, 212], mo: true },   // ngửa tay đỡ, mời
  };
  const lay = t => typeof t === 'object' ? t : (THE[t] || THE.nghi);
  const tron = (a, b, u) => { const A = lay(a), B = lay(b), m = (p, q) => Array.isArray(p) ? p.map((v, i) => m(v, q[i])) : lp(p, q, u); return { n: m(A.n, B.n), x: m(A.x, B.x), cai: m(A.cai, B.cai), lan: m(A.lan, B.lan), but: u < 0.5 ? A.but : B.but, mo: u < 0.5 ? A.mo : B.mo }; };
  // góc lăn tự nhiên theo hướng bàn tay trên hình: chỉ lên / ra ngoài thì ngửa lòng về phía người xem, chỉ xuống / vào trong thì thấy mu
  const lanTuNhien = (the, s, goc) => { const [a, b] = lay(the).lan, g = goc * R, v = -Math.sin(g) * 0.8 + s * Math.cos(g) * 0.6, u = Math.max(0, Math.min(1, (v + 0.25) / 0.55)); return lp(a, b, u * u * (3 - 2 * u)); };
  // bao lồi của nhiều hình tròn → đa giác mịn
  function bao(ds) {
    const p = []; for (const [x, y, r] of ds) for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; p.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
    p.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), L = [], U = [];
    for (const q of p) { while (L.length > 1 && cr(L[L.length - 2], L[L.length - 1], q) <= 0) L.pop(); L.push(q); }
    for (const q of p.slice().reverse()) { while (U.length > 1 && cr(U[U.length - 2], U[U.length - 1], q) <= 0) U.pop(); U.push(q); }
    return 'M' + L.slice(0, -1).concat(U.slice(0, -1)).map(q => f1(q[0]) + ' ' + f1(q[1])).join('L') + 'Z';
  }
  const tron2 = (a, b, u) => { const h = c => [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)), A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(lp(v, B[i], u)).toString(16).padStart(2, '0')).join(''); };

  function ve(o) {
    const T = lay(o.the), s = o.ben || 1, m = -s, goc = o.goc ?? (s > 0 ? 0 : 180), lan = (o.lan ?? lanTuNhien(T, s, goc)) * s * R, cl = Math.cos(lan), sl = Math.sin(lan), da = o.da, toi = o.toi, net = o.net, W = o.w || 4.4;
    const Q = ([x, y, z]) => { const Y = y * m; return [x, Y * cl - z * sl, Y * sl + z * cl]; };   // lăn quanh trục cổ tay rồi chiếu
    const vat = [], GOC = [[27, -10], [29.5, -3.4], [28, 3.4], [24, 9.6]], DAI = [[14, 9.5, 7], [15.5, 10.5, 7.5], [14, 9.8, 7.2], [11, 7.6, 6.2]], BK = [[5.4, 5.1, 4.8, 4.3], [5.5, 5.2, 4.9, 4.4], [5.3, 5, 4.7, 4.2], [4.8, 4.5, 4.2, 3.8]];
    const dau = [];
    T.n.forEach((g, i) => { let p = [GOC[i][0], GOC[i][1], 0], a = 0; const x = T.x[i] * R, P = [p.concat(BK[i][0])];
      g.forEach((d, j) => { a += d * R; const l = DAI[i][j]; p = [p[0] + Math.cos(a) * l * Math.cos(x), p[1] + Math.cos(a) * l * Math.sin(x), p[2] - Math.sin(a) * l]; P.push(p.concat(BK[i][j + 1])); });
      dau.push(p); vat.push({ P, i, gap: g[0] }); });
    { // ngón cái: gốc ở cạnh lòng bàn tay, dang ra (-y), khép vào phía lòng (-z)
      const [d, k, g1, g2] = T.cai, P = []; let p = [5, -9, -3]; P.push(p.concat(6.6)); const u = [15, 10.6, 8.2], b = [6.2, 5.4, 4.6];
      [0, g1, g1 + g2].forEach((g, j) => { const c = (d - g * 0.55) * R, h = (k + g * 0.35) * R; p = [p[0] + Math.cos(c) * Math.cos(h * 0.72) * u[j], p[1] - Math.sin(c) * u[j] * Math.cos(h * 0.5) + (k > 40 && j ? 3.2 * (k - 40) / 34 * j : 0), p[2] - Math.sin(h) * u[j] * 0.78]; P.push(p.concat(b[j])); });
      dau.push(p); vat.push({ P, i: 4, gap: 0 }); }
    const LONG = [[0, -5.5, 0, 8.6], [0, 5, 0, 8.4], [12, -8.5, -1, 8.2], [14, 7.5, -1, 8.2], [25.5, -8.4, 0, 6.4], [24, 7.8, 0, 6.2]];
    const pj = P => P.map(q => { const v = Q(q); return [v[0], v[1], q[3], v[2]]; });
    const ds = vat.map(v => { const q = pj(v.P), n = q.length; return { ...v, q, z: v.i === 4 ? (q[1][3] + q[2][3] + q[3][3]) / 3 : (q[1][3] * 0.5 + q[2][3] + q[3][3]) / 2.5 }; });
    const lq = pj(LONG), zl = lq.reduce((a, q) => a + q[3], 0) / lq.length; ds.push({ long: true, z: zl });
    if (cl > 0) for (const d of ds) if (d.i < 4 && d.gap < 45) d.z = Math.max(d.z, zl + 0.2 - d.i * 0.01);   // thấy mu tay, ngón duỗi: ngón mọc liền từ mu, không có nét cắt ngang như găng
    let but = null; const diem = { tro: Q(dau[0]), giua: Q(dau[1]), long: Q([16, 0, 0]) };
    if (T.but) {   // bút dựng theo hướng thật trên hình: ngòi luôn chúc xuống giấy, đuôi ngả lên về phía vai
      const kep = Q([0, 1, 2].map(i => dau[0][i] * 0.5 + dau[4][i] * 0.5)), g = -goc * R, wx = s * 0.17, wy = -0.985, u = [wx * Math.cos(g) - wy * Math.sin(g), wx * Math.sin(g) + wy * Math.cos(g)];
      const B = [kep[0] - u[0] * 17, kep[1] - u[1] * 17], A = [kep[0] + u[0] * 44, kep[1] + u[1] * 44]; but = { A, B }; diem.but = B; for (const d of ds) if (d.i === 0 || d.i === 4) d.z = zl + 40 + (d.i === 4 ? 1 : 0); ds.push({ but: true, z: zl + 39 }); }
    ds.sort((a, b) => a.z - b.z);
    const mau = z => tron2(da, toi, z >= zl - 2 ? 0 : (o.phang ? 0.35 : 1) * (0.22 + 0.4 * Math.min(1, (zl - 2 - z) / 16)));   // ngón nằm sau lòng bàn tay thì tối dần
    const P = (d, f, st, w, ex = '') => `<path d="${d}" fill="${f}"${st ? ` stroke="${st}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ''} ${ex}/>`;
    const ngon = q => { let d = ''; for (let i = 0; i < q.length - 1; i++) d += bao([[q[i][0], q[i][1], q[i][2]], [q[i + 1][0], q[i + 1][1], q[i + 1][2]]]); return d; };
    const long = bao(lq), mu = cl > 0.25, lb = cl < -0.3;
    let r = '';
    // bóng viền ngoài một lượt để hình liền khối
    for (const d of ds) { if (d.but) continue; const h = d.long ? long : ngon(d.q); r += P(h, INK, INK, W * 2); }
    if (but) r += P(`M${f1(but.A[0])} ${f1(but.A[1])}L${f1(but.B[0])} ${f1(but.B[1])}`, 'none', INK, 11);
    for (const d of ds) {
      if (d.but) { const { A, B } = but, x = u => f1(lp(A[0], B[0], u)) + ' ' + f1(lp(A[1], B[1], u)); r += P(`M${x(0)}L${x(1)}`, 'none', INK, 11) + P(`M${x(0.03)}L${x(0.8)}`, 'none', '#2c4a78', 5.6) + P(`M${x(0.84)}L${x(0.98)}`, 'none', '#e0b04e', 4) + P(`M${x(0.06)}L${x(0.36)}`, 'none', '#e0b04e', 2.2); continue; }
      const c = d.long ? da : mau(d.z);
      if (d.long) { r += P(long, INK, INK, 3) + P(long, c, null);
        if (lb && !o.phang) r += P(`M${f1(Q([20, -11, -3])[0])} ${f1(Q([20, -11, -3])[1])}Q${f1(Q([10, -1, -3])[0])} ${f1(Q([10, -1, -3])[1])} ${f1(Q([1, -2, -3])[0])} ${f1(Q([1, -2, -3])[1])}M${f1(Q([22, 9, -3])[0])} ${f1(Q([22, 9, -3])[1])}Q${f1(Q([15, 3, -3])[0])} ${f1(Q([15, 3, -3])[1])} ${f1(Q([19, -6, -3])[0])} ${f1(Q([19, -6, -3])[1])}`, 'none', net, 2.4, 'opacity="0.8"');
        continue; }
      const h = ngon(d.q); r += P(h, INK, INK, d.z >= zl - 2 ? 5.4 : 4) + P(h, c, null);
      // xoá nét ngang ở gốc ngón khi ngón duỗi, để ngón mọc liền từ bàn tay
      const [a, b] = d.q; if (d.i === 4) { const e = 0.55; r += P(bao([[a[0] - 1, a[1], a[2] * 0.92], [lp(a[0], b[0], e), lp(a[1], b[1], e), b[2] * 0.98]]), c, null); }
      else if (d.gap < 48 && d.z > zl - 9) r += P(bao([[a[0] - 7, a[1], a[2] * 0.9], [lp(a[0], b[0], 0.3), lp(a[1], b[1], 0.3), a[2] * 0.94]]), c, null);
      // nếp khớp giữa
      if (!o.phang && d.i !== 4 && d.gap < 60) { const j = d.q[1], k = d.q[2], vx = k[0] - a[0], vy = k[1] - a[1], l = Math.hypot(vx, vy) || 1; if (l > 12 && mu) r += P(`M${f1(j[0] - vy / l * 2.4)} ${f1(j[1] + vx / l * 2.4)}L${f1(j[0] + vy / l * 1.6)} ${f1(j[1] - vx / l * 1.6)}`, 'none', net, 1.8, 'opacity="0.55"'); }
    }
    // nối cổ tay liền với cẳng tay
    const gc = (o.gapCo || 0) * R; r += P(bao([[-7 * Math.cos(gc), 7 * Math.sin(gc), 8.2], [2, 0, 9]]), da, null);   // miếng nối nằm theo hướng CẲNG TAY, nên gập cổ tay không lòi cục da
    if (!o.phang && mu && T.n[1][0] < 48) r += [0, 1, 2].map(i => { const q = Q([GOC[i][0] - 2, (GOC[i][1] + GOC[i + 1][1]) / 2, 2]), w = Q([GOC[i][0] - 9, (GOC[i][1] + GOC[i + 1][1]) / 2 * 0.9, 2]); return P(`M${f1(q[0])} ${f1(q[1])}L${f1(w[0])} ${f1(w[1])}`, 'none', net, 1.7, 'opacity="0.35"'); }).join('');
    return { s: r, diem };
  }
  root.BT = { ve, tron, THE, lay, lanTuNhien };
})(typeof window !== 'undefined' ? window : globalThis);
