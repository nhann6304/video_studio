/*
 * nguoi.js · người thường nhiều gương mặt cho thư viện "Bàn Lịch Sử" (16/12/2026)
 * Lý do: các nhân vật cũ dùng chung một khuôn mặt (đầu tròn trắng, mắt chấm), xem nhiều tập thấy lặp.
 * Tệp này thêm người thường có màu da, khuôn mặt, mắt, lông mày, mũi, tóc, mũ, râu, kính, áo quần khác nhau,
 * và các tham số hoạt hình (chớp mắt, nói, quay đầu, gật, nghiêng, bước đi).
 *
 * Nạp SAU characters.js:   <script src="characters.js"></script> <script src="nguoi.js"></script>
 * Cùng hệ đơn vị với characters.js: R = bán kính đầu, gốc (0,0) ở giữa hai bàn chân; đặt vào cảnh bằng BLS.place().
 *
 *   BLS.nguoi(o)          vẽ một người. Thường dùng: BLS.nguoi(Object.assign({}, BLS.NGUOI.me_tay, { expr, pose, blink, talk }))
 *   BLS.NGUOI             bộ người dựng sẵn, mỗi người một gương mặt (xem cuối tệp)
 *   BLS.song(t, seed)     nhịp sống tự nhiên: { blink, tilt, nod } để mỗi người chớp mắt / nghiêng đầu một nhịp riêng
 *   BLS.noi(t, seed)      độ mở miệng khi nói (0–1) theo nhịp âm tiết
 *
 * Tham số o (đều tuỳ chọn):
 *   gioi 'nam' | 'nu'      tuoi 'tre_em' | 'thieu_nien' | 'nguoi_lon' | 'gia'
 *   da     'phan' | 'trang_hong' | 'sang' | 'ngam' | 'nau' | 'nau_dam'
 *   mat    khuôn mặt 'tron' | 'trai_xoan' | 'vuong' | 'dai' | 'tim' | 'bau'
 *   eyes   'cham' | 'tron' | 'hanh' | 'cong' (có mi cong) | 'mot_mi' | 'gia' | 'tre'
 *   brows  'day' | 'manh' | 'ram' | 'xech'          nose 'khong' | 'cham' | 'moc' | 'to' | 'tron'
 *   toc    'ngan' | 'ngoi_lech' | 'dung' | 'xoan' | 'bui' | 'dai' | 'tet' | 'hoi' | 'cua' | 'mai_bang' | 'duoi_ngua'
 *   mauToc, mu 'non_la' | 'khan_cham' | 'khan_vuong' | 'mu_cat' | 'luoi_trai', mauMu
 *   rau    'ria' | 'ria_ram' | 'de' | 'ria_de' | 'rau_dai'      kinh 'tron' | 'vuong'
 *   ao     'ba_ba' | 'cham' | 'kaki' | 'so_mi' | 'ao_thun' | 'hoodie' | 'ao_dai', mauAo, tay 'dai' | 'coc'
 *   quan (màu), xan (xắn ống), chan 'tran' | 'dep' | 'giay' | 'the_thao', build (độ rộng người 0,8–1,15)
 *   expr   'neutral' | 'smile' | 'happy' | 'laugh' | 'surprised' | 'worried' | 'sad' | 'serious' | 'determined' | 'angry' | 'thinking' | 'doubt'
 *   pose   'stand' | 'wave' | 'cheer' | 'point' | 'hip' | 'hold' | 'read' | 'reach' | 'talk' | 'fist' | 'think'
 *   armF / armB  [góc vai, góc khuỷu] (độ; 0 = buông thẳng, 90 = giơ ngang ra ngoài, 180 = thẳng lên), ghi đè pose
 *   prop   'sach' | 'giay' | 'dien_thoai' | 'co' | 'gay', mauProp
 *   Hoạt hình: blink, talk (0–1), turn (-1..1 quay mặt trái/phải), tilt (độ), nod (R, gật xuống), look [x, y] (-1..1),
 *              walk (pha bước, radian; bỏ trống = đứng yên), light 'left' | 'right'
 */
(function (root) {
  'use strict';
  const BLS = root.BLS;
  if (!BLS) throw new Error('nguoi.js: cần nạp characters.js trước');

  const LINE = '#1E130D', INK = '#120B08', LW = 0.058, HY = -3.45, MOUTH_IN = '#7A2418', TONGUE = '#E0786C';
  // ---------- tiện ích vẽ (giống characters.js) ----------
  const n = v => +(+v).toFixed(3);
  const g = (cls, inner, extra = '') => `<g class="${cls}" ${extra}>${inner}</g>`;
  const st = (lw, stroke = LINE) => lw ? ` stroke="${stroke}" stroke-width="${n(lw)}" stroke-linejoin="round" stroke-linecap="round"` : '';
  const circ = (cx, cy, r, fill, lw = LW, stroke = LINE, extra = '') => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${fill}"${st(lw, stroke)} ${extra}/>`;
  const ell = (cx, cy, rx, ry, fill, lw = LW, stroke = LINE, extra = '') => `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${st(lw, stroke)} ${extra}/>`;
  const path = (d, fill, lw = LW, stroke = LINE, extra = '') => `<path d="${d}" fill="${fill}"${st(lw, stroke)} ${extra}/>`;
  const rect = (x, y, w, h, rx, fill, lw = LW, stroke = LINE, extra = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(rx)}" fill="${fill}"${st(lw, stroke)} ${extra}/>`;
  const pl = pts => pts.map(p => n(p[0]) + ',' + n(p[1])).join(' ');
  const line = (pts, color, w, extra = '') => `<polyline points="${pl(pts)}" fill="none" stroke="${color}" stroke-width="${n(w)}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const tube = (pts, w, fill, lw = LW, stroke = LINE) => line(pts, stroke, w + 2 * lw) + line(pts, fill, w);
  const poly = (pts, fill, lw = LW, stroke = LINE, extra = '') => `<polygon points="${pl(pts)}" fill="${fill}"${st(lw, stroke)} ${extra}/>`;
  const rad = d => d * Math.PI / 180;
  const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => '#' + hx(a).map((v, i) => Math.round(v + (hx(b)[i] - v) * k).toString(16).padStart(2, '0')).join('').toUpperCase();
  const dark = (c, k = 0.25) => mix(c, '#000000', k), lite = (c, k = 0.25) => mix(c, '#FFFFFF', k);
  const hp = pts => pts.map(([x, y]) => [x, y + HY]);
  // đường cong trơn qua các điểm (Catmull-Rom → Bezier)
  const seg = (p0, p1, p2, p3) => ` C${n(p1[0] + (p2[0] - p0[0]) / 6)},${n(p1[1] + (p2[1] - p0[1]) / 6)} ${n(p2[0] - (p3[0] - p1[0]) / 6)},${n(p2[1] - (p3[1] - p1[1]) / 6)} ${n(p2[0])},${n(p2[1])}`;
  const closedCurve = pts => { const N = pts.length, at = i => pts[(i + N) % N]; let d = `M${n(pts[0][0])},${n(pts[0][1])}`; for (let i = 0; i < N; i++) d += seg(at(i - 1), at(i), at(i + 1), at(i + 2)); return d + ' Z'; };
  const openCurve = pts => { const N = pts.length, at = i => pts[Math.max(0, Math.min(N - 1, i))]; let d = ''; for (let i = 0; i < N - 1; i++) d += seg(at(i - 1), at(i), at(i + 1), at(i + 2)); return d; };
  // khối tóc: viền ngoài (nửa phải, từ đỉnh xuống) đối xứng + mép tóc trước trán (phải → trái)
  const hairShape = (outerR, fringe, sharp = false) => {
    const outer = [...outerR.slice().reverse().map(([x, y]) => [-x, y]), ...outerR.slice(1)], O = hp(outer), F = hp(fringe);
    return `M${n(O[0][0])},${n(O[0][1])}` + openCurve(O) + ` L${n(F[0][0])},${n(F[0][1])}` + (sharp ? F.slice(1).map(p => ` L${n(p[0])},${n(p[1])}`).join('') : openCurve(F)) + ' Z';
  };
  // nửa không có ánh sáng: cắt theo trục giữa
  const CLIPS = '<defs><clipPath id="nbR"><rect x="0" y="-9" width="9" height="12"/></clipPath><clipPath id="nbL"><rect x="-9" y="-9" width="9" height="12"/></clipPath></defs>';
  const shadeHalf = (d, color, light, op = 1) => `<g clip-path="url(#${light === 'right' ? 'nbL' : 'nbR'})">${path(d, color, 0, '', op < 1 ? `opacity="${op}"` : '')}</g>`;

  // ---------- da, khuôn mặt ----------
  const SKIN = {
    phan:       { l: '#F7F5F1', s: '#D6D3CF', line: '#B9B2A8', blush: '#EBA0A0' },
    trang_hong: { l: '#FBEAE0', s: '#EBCDBF', line: '#C79C8A', blush: '#F09C9C' },
    sang:       { l: '#F7E4D0', s: '#E5C6A8', line: '#BE977A', blush: '#EEA090' },
    ngam:       { l: '#EBC7A0', s: '#D2A77C', line: '#A67B55', blush: '#E2957A' },
    nau:        { l: '#D6A477', s: '#B78355', line: '#8A603E', blush: '#D4866A' },
    nau_dam:    { l: '#B48055', s: '#94663F', line: '#6E4B2C', blush: '#C0785A' }
  };
  // nửa phải khuôn mặt, từ đỉnh đầu xuống cằm (toạ độ so với tâm đầu)
  const SHAPE = {
    tron:      [[0, -1.0], [0.72, -0.72], [1.0, 0.0], [0.74, 0.68], [0, 1.0]],
    trai_xoan: [[0, -1.04], [0.68, -0.8], [0.93, -0.12], [0.8, 0.52], [0.42, 0.93], [0, 1.04]],
    vuong:     [[0, -1.0], [0.74, -0.78], [0.99, -0.18], [0.97, 0.42], [0.74, 0.86], [0, 0.98]],
    dai:       [[0, -1.08], [0.64, -0.86], [0.87, -0.2], [0.83, 0.52], [0.48, 1.0], [0, 1.1]],
    tim:       [[0, -1.0], [0.76, -0.76], [1.0, -0.12], [0.8, 0.48], [0.34, 0.92], [0, 1.03]],
    bau:       [[0, -0.96], [0.78, -0.72], [1.07, 0.04], [0.88, 0.66], [0.44, 0.95], [0, 1.0]]
  };
  const outline = sh => hp([...sh, ...sh.slice(1, -1).reverse().map(([x, y]) => [-x, y])]);

  // ---------- mắt ----------
  const eyeN = (kind, x, y, s, lk, sk) => {
    const xi = x - s * 0.15, xo = x + s * 0.15, lx = lk[0] * 0.04, ly = lk[1] * 0.035;
    switch (kind) {
      case '__closed': return path(`M${n(xi)},${n(y)} Q${n(x)},${n(y + 0.065)} ${n(xo)},${n(y - 0.01)}`, 'none', LW * 1.25, INK);
      case '__arc': return path(`M${n(xi)},${n(y + 0.04)} Q${n(x)},${n(y - 0.09)} ${n(xo)},${n(y + 0.03)}`, 'none', LW * 1.25, INK);
      case 'cham': return circ(x + lx, y + ly, 0.09, INK, 0) + circ(x + lx + 0.03, y + ly - 0.034, 0.03, '#fff', 0);
      case 'tron': return ell(x, y, 0.135, 0.155, '#fff', LW * 0.9, INK) + circ(x + lx, y + ly + 0.01, 0.072, INK, 0) + circ(x + lx + 0.025, y + ly - 0.018, 0.024, '#fff', 0);
      case 'tre': return ell(x + lx * 0.6, y + ly * 0.6, 0.1, 0.125, INK, 0) + circ(x + lx * 0.6 + 0.036, y + ly * 0.6 - 0.045, 0.042, '#fff', 0) + circ(x + lx * 0.6 - 0.03, y + ly * 0.6 + 0.045, 0.018, '#fff', 0);
      case 'mot_mi': return ell(x + lx, y + 0.035 + ly * 0.5, 0.064, 0.05, INK, 0) + circ(x + lx + 0.022, y + 0.018 + ly * 0.5, 0.016, '#fff', 0) +
        path(`M${n(xi)},${n(y + 0.012)} Q${n(x)},${n(y - 0.072)} ${n(xo)},${n(y - 0.026)}`, 'none', LW * 1.55, INK);
      case 'gia': return circ(x + lx, y + 0.025 + ly * 0.5, 0.056, INK, 0) + path(`M${n(xi)},${n(y - 0.02)} Q${n(x)},${n(y - 0.1)} ${n(xo)},${n(y + 0.012)}`, 'none', LW * 1.15, INK) +
        path(`M${n(x - s * 0.1)},${n(y + 0.11)} Q${n(x)},${n(y + 0.15)} ${n(x + s * 0.11)},${n(y + 0.1)}`, 'none', LW * 0.6, sk.line);
      case 'hanh': case 'cong': {
        let e = path(`M${n(xi)},${n(y + 0.01)} Q${n(x)},${n(y - 0.13)} ${n(xo)},${n(y - 0.02)} Q${n(x)},${n(y + 0.1)} ${n(xi)},${n(y + 0.01)} Z`, '#fff', 0) +
          circ(x + lx, y - 0.008 + ly * 0.5, 0.058, INK, 0) + circ(x + lx + 0.021, y - 0.03 + ly * 0.5, 0.019, '#fff', 0) +
          path(`M${n(xi - s * 0.01)},${n(y + 0.015)} Q${n(x)},${n(y - 0.15)} ${n(xo + s * 0.02)},${n(y - 0.03)}`, 'none', LW * 1.5, INK) +
          path(`M${n(xi + s * 0.02)},${n(y + 0.03)} Q${n(x)},${n(y + 0.1)} ${n(xo)},${n(y)}`, 'none', LW * 0.55, sk.line);
        if (kind === 'cong') e += line([[xo + s * 0.01, y - 0.03], [xo + s * 0.075, y - 0.085]], INK, LW * 0.8) + line([[xo - s * 0.035, y - 0.07], [xo + s * 0.015, y - 0.125]], INK, LW * 0.8);
        return e;
      }
    }
    return circ(x, y, 0.09, INK, 0);
  };
  const lidN = (x, y, s, k, skin) => { const xi = x - s * 0.17, xo = x + s * 0.17, yl = y - 0.12 + 0.15 * k;
    return poly([[xi, y - 0.24], [xo, y - 0.24], [xo, yl - 0.01], [xi, yl + 0.01]], skin, 0) + line([[xi, yl + 0.01], [xo, yl - 0.01]], INK, LW * 1.2); };

  // ---------- lông mày ----------
  const BOFF = { raise: [-0.07, -0.07], worry: [-0.08, 0.05], angry: [0.08, -0.05], flat: [0, 0] };
  const browN = (style, x, y, s, off, col) => {
    const xi = x - s * 0.13, xo = x + s * 0.15, yi = y + off[0], yo = y - 0.02 + off[1];
    if (style === 'manh') return path(`M${n(xi)},${n(yi)} Q${n(x)},${n((yi + yo) / 2 - 0.06)} ${n(xo)},${n(yo + 0.02)}`, 'none', LW * 0.95, col);
    if (style === 'ram') return path(`M${n(xi)},${n(yi + 0.035)} Q${n(x)},${n((yi + yo) / 2 - 0.09)} ${n(xo + s * 0.04)},${n(yo + 0.03)} Q${n(x)},${n((yi + yo) / 2 + 0.0)} ${n(xi)},${n(yi + 0.035)} Z`, col, LW * 0.5, dark(col, 0.2)) +
      line([[x - s * 0.04, (yi + yo) / 2 - 0.02], [x + s * 0.06, (yi + yo) / 2 - 0.045]], dark(col, 0.25), 0.014);
    if (style === 'xech') return line([[xi, yi + 0.035], [xo, yo - 0.045]], col, LW * 1.55);
    return line([[xi, yi], [xo, yo]], col, LW * 1.5);
  };

  // ---------- miệng ----------
  const MO = {
    smile_s: y => path(`M-0.1,${n(y)} Q0,${n(y + 0.06)} 0.1,${n(y)}`, 'none', LW * 0.9),
    smile: y => path(`M-0.16,${n(y - 0.015)} Q0,${n(y + 0.11)} 0.16,${n(y - 0.015)}`, 'none', LW),
    open_smile: y => path(`M-0.19,${n(y)} L0.19,${n(y)} Q0.18,${n(y + 0.21)} 0,${n(y + 0.22)} Q-0.18,${n(y + 0.21)} -0.19,${n(y)} Z`, MOUTH_IN, LW * 0.9) +
      path(`M-0.1,${n(y + 0.17)} Q0,${n(y + 0.1)} 0.1,${n(y + 0.17)} Q0,${n(y + 0.22)} -0.1,${n(y + 0.17)} Z`, TONGUE, 0) + rect(-0.14, y + 0.006, 0.28, 0.04, 0.015, '#FFFFFF', 0),
    open_big: y => path(`M-0.24,${n(y - 0.02)} L0.24,${n(y - 0.02)} Q0.23,${n(y + 0.29)} 0,${n(y + 0.3)} Q-0.23,${n(y + 0.29)} -0.24,${n(y - 0.02)} Z`, MOUTH_IN, LW * 0.9) +
      path(`M-0.13,${n(y + 0.23)} Q0,${n(y + 0.13)} 0.13,${n(y + 0.23)} Q0,${n(y + 0.3)} -0.13,${n(y + 0.23)} Z`, TONGUE, 0) + rect(-0.18, y - 0.014, 0.36, 0.05, 0.018, '#FFFFFF', 0),
    o: y => ell(0, y + 0.04, 0.075, 0.095, MOUTH_IN, LW * 0.85),
    wavy: y => path(`M-0.15,${n(y)} q0.05,-0.05 0.1,0 t0.1,0 t0.1,0`, 'none', LW * 0.9),
    frown: y => path(`M-0.14,${n(y + 0.05)} Q0,${n(y - 0.06)} 0.14,${n(y + 0.05)}`, 'none', LW),
    flat: y => line([[-0.12, y], [0.12, y]], INK, LW * 0.95),
    side: y => line([[0.0, y], [0.17, y - 0.02]], INK, LW * 0.95),
    tilt: y => line([[-0.12, y + 0.03], [0.13, y - 0.03]], INK, LW * 0.95)
  };
  const talkMouth = (y, k, wide) => { const h = 0.04 + 0.17 * k, w = wide ? 0.17 : 0.13;
    return path(`M${n(-w)},${n(y)} Q0,${n(y - 0.02)} ${n(w)},${n(y)} Q${n(w * 0.85)},${n(y + h)} 0,${n(y + h)} Q${n(-w * 0.85)},${n(y + h)} ${n(-w)},${n(y)} Z`, MOUTH_IN, LW * 0.9) +
      (h > 0.1 ? path(`M${n(-w * 0.55)},${n(y + h * 0.82)} Q0,${n(y + h * 0.45)} ${n(w * 0.55)},${n(y + h * 0.82)} Q0,${n(y + h)} ${n(-w * 0.55)},${n(y + h * 0.82)} Z`, TONGUE, 0) : '') +
      (h > 0.08 ? rect(-w * 0.7, y + 0.004, w * 1.4, 0.035, 0.012, '#FFFFFF', 0) : ''); };

  // biểu cảm: m = miệng, e = kiểu mắt thay thế, b = lông mày, lid = sụp mi, look = hướng nhìn
  const EXN = {
    neutral:    { m: 'smile_s' },
    smile:      { m: 'smile', e: '__arc', blush: 1.3 },
    happy:      { m: 'open_smile', blush: 1.2 },
    laugh:      { m: 'open_big', e: '__arc', blush: 1.4 },
    surprised:  { m: 'o', b: 'raise', wide: true },
    worried:    { m: 'wavy', b: 'worry' },
    sad:        { m: 'frown', b: 'worry', lid: 0.45 },
    serious:    { m: 'flat' },
    determined: { m: 'flat', b: 'angry', lid: 0.25 },
    angry:      { m: 'frown', b: 'angry', lid: 0.3 },
    thinking:   { m: 'side', b: 'one', look: [0.7, -0.9] },
    doubt:      { m: 'tilt', b: 'one', lid: 0.5 }
  };

  // ---------- tóc ----------
  const HAIR = {
    ngan: (W, T) => ({ front: hairShape([[0, -T - 0.12], [W * 0.76, -T * 0.82], [W + 0.07, -0.3], [W + 0.04, 0.02]],
      [[W - 0.07, 0.0], [W - 0.1, -0.3], [0.55, -0.56], [0.1, -0.63], [-0.4, -0.58], [-(W - 0.1), -0.32], [-(W - 0.07), 0.0]]) }),
    ngoi_lech: (W, T, hc) => ({ front: hairShape([[0, -T - 0.18], [W * 0.78, -T * 0.86], [W + 0.09, -0.32], [W + 0.05, 0.0]],
      [[W - 0.07, 0.0], [W - 0.08, -0.22], [0.6, -0.33], [0.2, -0.47], [-0.2, -0.63], [-0.42, -0.8], [-0.62, -0.6], [-(W - 0.08), -0.3], [-(W - 0.07), 0.0]]),
      extra: path(`M-0.42,${n(HY - 0.8)} Q-0.4,${n(HY - T * 0.95)} -0.3,${n(HY - T - 0.12)}`, 'none', 0.035, dark(hc, 0.4)) +
        path(`M-0.32,${n(HY - 0.86)} Q0.2,${n(HY - 0.8)} 0.62,${n(HY - 0.42)}`, 'none', 0.03, lite(hc, 0.3), 'opacity="0.8"') }),
    dung: (W, T) => { const pts = [];
      for (let i = 0; i <= 16; i++) { const a = Math.PI + Math.PI * i / 16, tip = i % 2 === 1, k = tip ? 1.2 : 1.0;
        pts.push([Math.cos(a) * (W + 0.06) * k + (tip ? 0.08 : 0), Math.sin(a) * (T + 0.08) * k]); }
      pts[0] = [-(W + 0.05), 0.02]; pts[16] = [W + 0.05, 0.02];
      const fr = [[W - 0.07, 0.0], [W - 0.08, -0.3], [0.62, -0.48], [0.46, -0.4], [0.3, -0.6], [0.12, -0.46], [-0.06, -0.64], [-0.26, -0.48], [-0.44, -0.62], [-0.62, -0.44], [-(W - 0.08), -0.3], [-(W - 0.07), 0.0]];
      const P = hp(pts), F = hp(fr);
      return { front: `M${n(P[0][0])},${n(P[0][1])}` + P.slice(1).map(p => ` L${n(p[0])},${n(p[1])}`).join('') + F.map(p => ` L${n(p[0])},${n(p[1])}`).join('') + ' Z' }; },
    xoan: (W, T) => { const N = 9, P = [];
      for (let i = 0; i <= N; i++) { const a = rad(165 + 210 * i / N); P.push([Math.cos(a) * (W + 0.14), Math.sin(a) * (T + 0.14)]); }
      let d = `M${n(P[0][0])},${n(P[0][1] + HY)}`;
      for (let i = 1; i <= N; i++) { const a = P[i - 1], b = P[i], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, L = Math.hypot(mx, my) || 1; d += ` Q${n(mx + mx / L * 0.2)},${n(my + my / L * 0.2 + HY)} ${n(b[0])},${n(b[1] + HY)}`; }
      const fr = [[W - 0.1, -0.3], [0.45, -0.5], [0, -0.56], [-0.45, -0.5], [-(W - 0.1), -0.3], [P[0][0], P[0][1]]];
      let p = P[N]; fr.forEach(b => { d += ` Q${n((p[0] + b[0]) / 2)},${n((p[1] + b[1]) / 2 + 0.14 + HY)} ${n(b[0])},${n(b[1] + HY)}`; p = b; });
      return { front: d + ' Z' }; },
    bui: (W, T, hc) => ({ back: circ(0.0, HY - T - 0.24, 0.36, hc, LW) + path(`M-0.2,${n(HY - T - 0.3)} Q0,${n(HY - T - 0.46)} 0.2,${n(HY - T - 0.3)}`, 'none', 0.03, lite(hc, 0.3)),
      front: hairShape([[0, -T - 0.07], [W * 0.75, -T * 0.84], [W + 0.05, -0.32], [W + 0.02, 0.04]],
        [[W - 0.06, 0.04], [W - 0.08, -0.3], [0.62, -0.62], [0.25, -0.8], [0, -0.74], [-0.25, -0.8], [-0.62, -0.62], [-(W - 0.08), -0.3], [-(W - 0.06), 0.04]]),
      extra: [-1, 1].map(s => path(`M${n(s * 0.04)},${n(HY - 0.76)} Q${n(s * 0.5)},${n(HY - T * 0.95)} ${n(s * (W - 0.05))},${n(HY - 0.42)}`, 'none', 0.025, lite(hc, 0.25), 'opacity="0.7"')).join('') }),
    dai: (W, T, hc, sk, len = 1.75) => ({ back: path(`M${n(-(W + 0.16))},${n(HY - 0.3)} Q${n(-(W + 0.2))},${n(HY - T - 0.2)} 0,${n(HY - T - 0.18)} Q${n(W + 0.2)},${n(HY - T - 0.2)} ${n(W + 0.16)},${n(HY - 0.3)} L${n(W + 0.32)},${n(HY + len)} Q0,${n(HY + len + 0.12)} ${n(-(W + 0.32))},${n(HY + len)} Z`, dark(hc, 0.12)),
      front: hairShape([[0, -T - 0.13], [W * 0.8, -T * 0.84], [W + 0.11, -0.2], [W + 0.16, 0.82]],
        [[W - 0.02, 0.84], [W - 0.07, 0.1], [W - 0.13, -0.32], [0.5, -0.6], [0.1, -0.78], [0, -0.7], [-0.1, -0.78], [-0.5, -0.6], [-(W - 0.13), -0.32], [-(W - 0.07), 0.1], [-(W - 0.02), 0.84]]) }),
    tet: (W, T, hc, sk) => { const h = HAIR.dai(W, T, hc, sk, 0.9); let b = '';
      for (let i = 0; i < 6; i++) { const y = HY + 0.9 + i * 0.2, x = W * 0.74 + 0.05 * Math.sin(i); b += ell(x, y, 0.13 - i * 0.008, 0.12, hc, LW * 0.8) + path(`M${n(x - 0.09)},${n(y - 0.04)} Q${n(x)},${n(y + 0.04)} ${n(x + 0.09)},${n(y - 0.04)}`, 'none', 0.02, lite(hc, 0.3)); }
      b += rect(W * 0.74 - 0.07, HY + 2.08, 0.14, 0.08, 0.03, '#B98B3E', LW * 0.6) + path(`M${n(W * 0.74 - 0.06)},${n(HY + 2.16)} L${n(W * 0.74)},${n(HY + 2.38)} L${n(W * 0.74 + 0.06)},${n(HY + 2.16)} Z`, hc, LW * 0.6);
      return Object.assign(h, { braid: b }); },
    hoi: (W, T, hc) => ({ front: [-1, 1].map(s => closedCurve(hp([[s * (W - 0.16), -0.62], [s * (W + 0.08), -0.45], [s * (W + 0.1), -0.1], [s * (W + 0.02), 0.08], [s * (W - 0.08), 0.0], [s * (W - 0.1), -0.35]]))).join(' '),
      extra: [[-0.4, -0.86, 0.1, -1.02], [-0.1, -0.92, 0.35, -0.98]].map(([a, b, c, d]) => path(`M${n(a)},${n(HY + b)} Q${n((a + c) / 2)},${n(HY + Math.min(b, d) - 0.08)} ${n(c)},${n(HY + d)}`, 'none', 0.028, hc)).join('') }),
    cua: (W, T, hc, sk) => ({ front: hairShape([[0, -T - 0.05], [W * 0.74, -T * 0.8], [W + 0.03, -0.32], [W + 0.01, -0.05]],
      [[W - 0.06, -0.05], [W - 0.09, -0.35], [0.5, -0.66], [0, -0.72], [-0.5, -0.66], [-(W - 0.09), -0.35], [-(W - 0.06), -0.05]]), fill: mix(hc, sk.s, 0.35),
      extra: [[-0.5, -0.85], [-0.2, -0.92], [0.15, -0.93], [0.45, -0.86], [-0.7, -0.6], [0.72, -0.6], [-0.05, -0.8], [0.3, -0.78]].map(([x, y]) => circ(x, HY + y, 0.018, dark(hc, 0.2), 0)).join('') }),
    mai_bang: (W, T) => ({ front: hairShape([[0, -T - 0.14], [W * 0.8, -T * 0.84], [W + 0.1, -0.3], [W + 0.08, 0.12]],
      [[W - 0.04, 0.12], [W - 0.05, -0.18], [0.62, -0.34], [0.4, -0.29], [0.2, -0.36], [0, -0.3], [-0.2, -0.36], [-0.4, -0.29], [-0.62, -0.34], [-(W - 0.05), -0.18], [-(W - 0.04), 0.12]]) }),
    duoi_ngua: (W, T, hc) => ({ back: path(`M0.2,${n(HY - T - 0.02)} Q${n(W + 0.75)},${n(HY - T * 0.7)} ${n(W + 0.5)},${n(HY + 0.6)} Q${n(W + 0.42)},${n(HY + 1.1)} ${n(W + 0.18)},${n(HY + 1.3)} Q${n(W + 0.32)},${n(HY + 0.5)} ${n(W * 0.5)},${n(HY - T * 0.45)} Z`, hc) +
        path(`M${n(W + 0.35)},${n(HY - 0.2)} Q${n(W + 0.45)},${n(HY + 0.4)} ${n(W + 0.3)},${n(HY + 0.95)}`, 'none', 0.025, lite(hc, 0.3)),
      front: hairShape([[0, -T - 0.12], [W * 0.78, -T * 0.84], [W + 0.07, -0.3], [W + 0.04, 0.05]],
        [[W - 0.06, 0.05], [W - 0.07, -0.3], [0.6, -0.62], [0.42, -0.8], [0.2, -0.62], [-0.2, -0.46], [-0.6, -0.34], [-(W - 0.08), -0.18], [-(W - 0.06), 0.05]]),
      extra: circ(W * 0.62, HY - T * 0.82, 0.08, '#D9553A', LW * 0.7) })
  };

  // ---------- mũ, khăn ----------
  const HAT = {
    non_la: (W, T, chin, light) => { const by = -T * 0.42, ay = -T - 1.12, hw = 1.9, B = HY + by, A = HY + ay;
      const cone = `M${-hw},${n(B)} Q${n(-hw * 0.48)},${n((B + A) / 2 - 0.05)} 0,${n(A)} Q${n(hw * 0.48)},${n((B + A) / 2 - 0.05)} ${hw},${n(B)} Q0,${n(B + 0.26)} ${-hw},${n(B)} Z`;
      let s = '';
      s += path(cone, '#E6CF96', 0) + shadeHalf(cone, '#C2A566', light, 0.75);
      s += [0.32, 0.56, 0.8].map(k => path(`M${n(-hw * k)},${n(A + (B - A) * k)} Q0,${n(A + (B - A) * k + 0.26 * k)} ${n(hw * k)},${n(A + (B - A) * k)}`, 'none', 0.026, '#A88C52')).join('');
      s += path(cone, 'none', LW) + [-1, 1].map(x => path(`M${n(x * (W - 0.02))},${n(HY + by + 0.16)} Q${n(x * (W - 0.02))},${n(HY + 0.72)} ${n(x * 0.1)},${n(HY + chin + 0.05)}`, 'none', 0.028, '#EFE6CF', 'opacity="0.85"')).join('');
      return g('hat', s); },
    khan_cham: (W, T, chin, light, col = '#2C3754') => { const y0 = -T - 0.12, y1 = -0.4, w = W + 0.12;
      const d = `M${n(-w)},${n(HY + y1)} Q${n(-w - 0.08)},${n(HY + (y0 + y1) / 2)} ${n(-w + 0.14)},${n(HY + y0 + 0.1)} Q0,${n(HY + y0 - 0.14)} ${n(w - 0.14)},${n(HY + y0 + 0.1)} Q${n(w + 0.08)},${n(HY + (y0 + y1) / 2)} ${n(w)},${n(HY + y1)} Q0,${n(HY + y1 - 0.14)} ${n(-w)},${n(HY + y1)} Z`;
      return g('hat', path(d, col, 0) + shadeHalf(d, dark(col, 0.3), light, 0.7) +
        [[-0.85, -0.5, 0.5, -0.98], [-0.9, -0.72, 0.75, -0.75], [-0.4, -1.0, 0.9, -0.55]].map(([a, b, c, e]) => path(`M${n(a)},${n(HY + b)} Q${n((a + c) / 2)},${n(HY + Math.min(b, e) - 0.12)} ${n(c)},${n(HY + e)}`, 'none', 0.04, lite(col, 0.22))).join('') + path(d, 'none', LW)); },
    khan_vuong: (W, T, chin, light, col = '#2A3450') => { const w = W + 0.1;
      const d = closedCurve(hp([[-w, -0.34], [-w - 0.06, -T * 0.55], [-w + 0.12, -T - 0.2], [0, -T - 0.26], [w - 0.12, -T - 0.2], [w + 0.06, -T * 0.55], [w, -0.34], [0, -0.48]]));
      return g('hat', path(d, col, 0) + shadeHalf(d, dark(col, 0.3), light, 0.7) + path(`M${n(-w + 0.05)},${n(HY - 0.52)} Q0,${n(HY - 0.66)} ${n(w - 0.05)},${n(HY - 0.52)}`, 'none', 0.035, lite(col, 0.3)) +
        path(`M${n(-w + 0.1)},${n(HY - T - 0.05)} Q0,${n(HY - T - 0.18)} ${n(w - 0.1)},${n(HY - T - 0.05)}`, 'none', 0.03, lite(col, 0.2)) + path(d, 'none', LW)); },
    khan_vuong_back: (W, T, chin, light, col = '#2A3450') => [-1, 1].map(s => path(`M${n(s * (W + 0.1))},${n(HY - 0.42)} L${n(s * (W + 0.18))},${n(HY + 0.62)} L${n(s * (W - 0.12))},${n(HY + 0.5)} L${n(s * (W - 0.08))},${n(HY - 0.3)} Z`, dark(col, 0.15))).join(''),
    mu_cat: (W, T, chin, light, col = '#B9A774') => { const dome = `M${n(-(W + 0.08))},${n(HY - 0.42)} Q${n(-(W + 0.1))},${n(HY - T - 0.52)} 0,${n(HY - T - 0.54)} Q${n(W + 0.1)},${n(HY - T - 0.52)} ${n(W + 0.08)},${n(HY - 0.42)} Z`;
      return g('hat', path(dome, col, 0) + shadeHalf(dome, dark(col, 0.25), light, 0.7) + path(dome, 'none', LW) + rect(-(W + 0.08), HY - 0.62, 2 * (W + 0.08), 0.14, 0.03, dark(col, 0.18), LW * 0.7) +
        ell(0, HY - 0.4, W + 0.42, 0.14, lite(col, 0.06), LW) + circ(0, HY - T - 0.56, 0.07, dark(col, 0.2), LW * 0.6) + path(`M${n(-W * 0.6)},${n(HY - T * 0.9)} Q${n(-W * 0.4)},${n(HY - T - 0.35)} -0.1,${n(HY - T - 0.42)}`, 'none', 0.05, lite(col, 0.3))); },
    luoi_trai: (W, T, chin, light, col = '#3F6E8C') => { const dome = `M${n(-(W + 0.06))},${n(HY - 0.38)} Q${n(-(W + 0.06))},${n(HY - T - 0.32)} 0,${n(HY - T - 0.34)} Q${n(W + 0.06)},${n(HY - T - 0.32)} ${n(W + 0.06)},${n(HY - 0.38)} Z`;
      return g('hat', path(dome, col, 0) + shadeHalf(dome, dark(col, 0.25), light, 0.7) + path(dome, 'none', LW) + line([[0, HY - T - 0.33], [0, HY - 0.42]], dark(col, 0.3), 0.025) +
        path(`M-0.82,${n(HY - 0.42)} Q0,${n(HY - 0.64)} 0.82,${n(HY - 0.42)} Q0.92,${n(HY - 0.26)} 0.62,${n(HY - 0.2)} Q0,${n(HY - 0.32)} -0.62,${n(HY - 0.2)} Q-0.92,${n(HY - 0.26)} -0.82,${n(HY - 0.42)} Z`, dark(col, 0.12)) + circ(0, HY - T - 0.35, 0.06, dark(col, 0.2), LW * 0.5)); }
  };

  // ---------- râu, kính, nếp nhăn ----------
  const BEARD = {
    ria: (my, c) => path(`M-0.3,${n(my + 0.02)} Q-0.18,${n(my - 0.1)} 0,${n(my - 0.07)} Q0.18,${n(my - 0.1)} 0.3,${n(my + 0.02)} Q0.16,${n(my - 0.03)} 0,${n(my - 0.02)} Q-0.16,${n(my - 0.03)} -0.3,${n(my + 0.02)} Z`, c, LW * 0.6),
    ria_ram: (my, c) => path(`M-0.36,${n(my + 0.04)} Q-0.3,${n(my - 0.14)} 0,${n(my - 0.11)} Q0.3,${n(my - 0.14)} 0.36,${n(my + 0.04)} Q0.2,${n(my - 0.01)} 0,${n(my + 0.0)} Q-0.2,${n(my - 0.01)} -0.36,${n(my + 0.04)} Z`, c, LW * 0.7),
    de: (my, c, chin) => path(`M-0.12,${n(my + 0.14)} Q0,${n(my + 0.1)} 0.12,${n(my + 0.14)} Q0.11,${n(HY + chin + 0.12)} 0,${n(HY + chin + 0.2)} Q-0.11,${n(HY + chin + 0.12)} -0.12,${n(my + 0.14)} Z`, c, LW * 0.7),
    rau_dai: (my, c, chin) => path(`M-0.36,${n(my - 0.02)} Q-0.2,${n(my + 0.08)} 0,${n(my + 0.08)} Q0.2,${n(my + 0.08)} 0.36,${n(my - 0.02)} Q0.42,${n(HY + chin + 0.3)} 0.14,${n(HY + chin + 0.75)} Q0.02,${n(HY + chin + 0.95)} 0,${n(HY + chin + 1.0)} Q-0.02,${n(HY + chin + 0.95)} -0.14,${n(HY + chin + 0.75)} Q-0.42,${n(HY + chin + 0.3)} -0.36,${n(my - 0.02)} Z`, c, LW * 0.75) +
      [[-0.12, 0.2, -0.06, 0.8], [0.1, 0.2, 0.06, 0.85], [0, 0.15, 0, 0.95]].map(([a, b, c2, d]) => path(`M${n(a)},${n(my + b)} Q${n((a + c2) / 2 + 0.03)},${n(my + (b + d) / 2)} ${n(c2)},${n(my + d)}`, 'none', 0.016, dark(c, 0.25))).join('')
  };
  const glassesN = (kind, dx, ey, col = '#2A2420') => g('glasses', [-1, 1].map(s => kind === 'vuong' ? rect(s * dx - 0.19, ey - 0.13, 0.38, 0.27, 0.07, '#DCE6EA', 0.034, col, 'fill-opacity="0.15"') : circ(s * dx, ey, 0.2, '#DCE6EA', 0.034, col, 'fill-opacity="0.15"')).join('') +
    path(`M${n(-dx + 0.19)},${n(ey - 0.03)} Q0,${n(ey - 0.1)} ${n(dx - 0.19)},${n(ey - 0.03)}`, 'none', 0.032, col) +
    [-1, 1].map(s => path(`M${n(s * dx - 0.1)},${n(ey - 0.08)} Q${n(s * dx - 0.04)},${n(ey - 0.14)} ${n(s * dx + 0.04)},${n(ey - 0.15)}`, 'none', 0.02, '#FFFFFF', 'opacity="0.8"')).join(''));
  const wrinkles = (dx, ey, my, c) => [-1, 1].map(s => line([[s * (dx + 0.19), ey - 0.03], [s * (dx + 0.27), ey - 0.08]], c, 0.018) + line([[s * (dx + 0.19), ey + 0.03], [s * (dx + 0.27), ey + 0.05]], c, 0.018) +
    path(`M${n(s * 0.2)},${n(my - 0.2)} Q${n(s * 0.3)},${n(my - 0.08)} ${n(s * 0.27)},${n(my + 0.04)}`, 'none', 0.018, c)).join('') +
    path(`M-0.26,${n(HY - 0.42)} Q0,${n(HY - 0.48)} 0.26,${n(HY - 0.42)}`, 'none', 0.016, c) + path(`M-0.2,${n(HY - 0.32)} Q0,${n(HY - 0.37)} 0.2,${n(HY - 0.32)}`, 'none', 0.016, c);
  const noseN = (kind, ny, c, sk) => {
    if (kind === 'cham') return path(`M-0.02,${n(ny - 0.02)} Q0.05,${n(ny + 0.03)} 0.07,${n(ny - 0.03)}`, 'none', LW * 0.75, c);
    if (kind === 'moc') return path(`M0.04,${n(ny - 0.2)} Q0.12,${n(ny - 0.02)} 0.01,${n(ny + 0.02)}`, 'none', LW * 0.75, c);
    if (kind === 'to') return path(`M-0.1,${n(ny - 0.02)} Q-0.13,${n(ny + 0.04)} -0.05,${n(ny + 0.05)} M0.1,${n(ny - 0.02)} Q0.13,${n(ny + 0.04)} 0.05,${n(ny + 0.05)}`, 'none', LW * 0.75, c) + path(`M0.03,${n(ny - 0.22)} Q0.06,${n(ny - 0.1)} 0.04,${n(ny - 0.04)}`, 'none', LW * 0.5, c);
    if (kind === 'tron') return ell(0, ny, 0.075, 0.055, sk.s, 0) + circ(-0.025, ny - 0.02, 0.018, '#FFFFFF', 0, '', 'opacity="0.6"');
    return '';
  };

  // ---------- thân, tay, chân ----------
  const torsoP = (w, y0, y1, r = 0.36, flare = 0) => { const wb = w + flare;
    return `M${n(-w)},${n(y0 + r)} Q${n(-w)},${n(y0)} ${n(-w + r)},${n(y0)} L${n(w - r)},${n(y0)} Q${n(w)},${n(y0)} ${n(w)},${n(y0 + r)} L${n(wb)},${n(y1 - 0.06)} Q${n(wb)},${n(y1)} ${n(wb - 0.06)},${n(y1)} L${n(-wb + 0.06)},${n(y1)} Q${n(-wb)},${n(y1)} ${n(-wb)},${n(y1 - 0.06)} Z`; };
  const sideBand = (color, w, y0, y1, k, side, r = 0.36, flare = 0) => { const s = side, xe = s * w, xi = s * (w - k), xb = s * (w + flare), xbi = s * (w + flare - k);
    return path(`M${n(xi)},${n(y0)} L${n(s * (w - r))},${n(y0)} Q${n(xe)},${n(y0)} ${n(xe)},${n(y0 + r)} L${n(xb)},${n(y1)} L${n(xbi)},${n(y1)} Z`, color, 0, '', 'opacity="0.7"'); };
  const handN = (pt, kind, ang, sk) => {
    const T = s => `<g transform="translate(${n(pt[0])} ${n(pt[1])}) rotate(${n(ang * 180 / Math.PI)})">${s}</g>`;
    const palm = ell(0.02, 0, 0.2, 0.165, sk.l, LW) + path('M-0.05,0.1 Q0.08,0.16 0.18,0.06', 'none', 0.022, sk.line);
    if (kind === 'finger') return g('hand', T(rect(0.04, -0.062, 0.44, 0.124, 0.062, sk.l, LW * 0.9) + palm + ell(0.03, -0.155, 0.105, 0.062, sk.l, LW * 0.8)));
    if (kind === 'open') return g('hand', T([-0.42, -0.14, 0.14, 0.42].map(a => `<g transform="rotate(${n(a * 57.3)})">${rect(0.1, -0.052, 0.28, 0.104, 0.052, sk.l, LW * 0.8)}</g>`).join('') + palm + ell(0.0, -0.17, 0.095, 0.062, sk.l, LW * 0.8, LINE, 'transform="rotate(-30)"')));
    return g('hand', T(palm + ell(0.05, -0.145, 0.095, 0.062, sk.l, LW * 0.8)));
  };
  const POSE = {
    stand: { f: [9, -6], b: [9, -6] }, wave: { f: [122, 44], b: [9, -6], kf: 'open' }, cheer: { f: [152, 12], b: [152, 12], kf: 'open', kb: 'open' },
    point: { f: [84, 6], b: [9, -6], kf: 'finger' }, hip: { f: [42, -128], b: [42, -128] }, hold: { f: [14, -104], b: [14, -104], front: true },
    read: { f: [24, -118], b: [24, -118], front: true }, reach: { f: [54, 8], b: [54, 8], kf: 'open', kb: 'open' }, talk: { f: [36, 70], b: [9, -6], kf: 'open' },
    fist: { f: [162, -18], b: [9, -6] }, think: { f: [[0.98, -1.9], [0.42, -2.36]], b: [9, -6] }
  };
  const armGeo = (side, spec, bw, swing) => {
    const S = [side * 0.66 * bw, -2.22];
    if (Array.isArray(spec[0])) return [S, [side * spec[0][0], spec[0][1]], [side * spec[1][0], spec[1][1]]];
    const a1 = spec[0] + swing, f = a1 + spec[1];
    const E = [S[0] + side * 0.56 * Math.sin(rad(a1)), S[1] + 0.56 * Math.cos(rad(a1))];
    return [S, E, [E[0] + side * 0.5 * Math.sin(rad(f)), E[1] + 0.5 * Math.cos(rad(f))]];
  };
  const armDraw = (pts, sk, cloth, sleeve, kind, cls) => {
    const [S, E, H] = pts, a = Math.atan2(H[1] - E[1], H[0] - E[0]);
    let s;
    if (sleeve === 'coc') { const M = [S[0] + (E[0] - S[0]) * 0.8, S[1] + (E[1] - S[1]) * 0.8]; s = tube([S, E, H], 0.31, sk.l) + tube([S, M], 0.4, cloth); }
    else { const C0 = [H[0] - Math.cos(a) * 0.15, H[1] - Math.sin(a) * 0.15]; s = tube([S, E, H], 0.37, cloth) + line([C0, H], dark(cloth, 0.18), 0.37); }
    return g(cls, s + handN(H, kind, a, sk));
  };
  const FEET = {
    tran: (cx, y, sk) => path(`M${n(cx - 0.25)},${n(y + 0.02)} Q${n(cx - 0.25)},${n(y - 0.15)} ${n(cx)},${n(y - 0.15)} Q${n(cx + 0.25)},${n(y - 0.15)} ${n(cx + 0.25)},${n(y + 0.02)} Z`, sk.l, LW) +
      [-0.12, -0.04, 0.04, 0.12].map(dx => line([[cx + dx, y - 0.02], [cx + dx, y + 0.01]], sk.line, 0.014)).join(''),
    dep: (cx, y, sk) => rect(cx - 0.27, y - 0.02, 0.54, 0.06, 0.03, '#3A2A1C', LW * 0.7) + path(`M${n(cx - 0.22)},${n(y - 0.01)} Q${n(cx - 0.22)},${n(y - 0.15)} ${n(cx)},${n(y - 0.15)} Q${n(cx + 0.22)},${n(y - 0.15)} ${n(cx + 0.22)},${n(y - 0.01)} Z`, sk.l, LW * 0.8) +
      line([[cx - 0.15, y - 0.08], [cx + 0.15, y - 0.08]], '#5A3F26', 0.055),
    giay: (cx, y) => path(`M${n(cx - 0.27)},${n(y + 0.02)} Q${n(cx - 0.27)},${n(y - 0.16)} ${n(cx)},${n(y - 0.16)} Q${n(cx + 0.27)},${n(y - 0.16)} ${n(cx + 0.27)},${n(y + 0.02)} Z`, '#1F1712', LW) + line([[cx - 0.14, y - 0.12], [cx + 0.02, y - 0.13]], '#4A3A30', 0.025),
    the_thao: (cx, y) => path(`M${n(cx - 0.28)},${n(y + 0.02)} Q${n(cx - 0.28)},${n(y - 0.17)} ${n(cx)},${n(y - 0.17)} Q${n(cx + 0.28)},${n(y - 0.17)} ${n(cx + 0.28)},${n(y + 0.02)} Z`, '#F4F1EA', LW) + rect(cx - 0.28, y - 0.03, 0.56, 0.06, 0.02, '#C9C3B8', LW * 0.6) + path(`M${n(cx - 0.16)},${n(y - 0.09)} Q${n(cx)},${n(y - 0.14)} ${n(cx + 0.16)},${n(y - 0.07)}`, 'none', 0.035, '#3F8C86')
  };

  // ---------- áo ----------
  function aoN(P, sk, bw, sh, nu) {
    const col = P.mauAo, shade = dark(col, 0.22), hi = lite(col, 0.18), w = 0.86 * bw;
    let y1 = -0.84, flare = 0, b = '';
    if (P.ao === 'ba_ba') { y1 = nu ? -0.64 : -0.72; flare = 0.04; }
    if (P.ao === 'cham') { y1 = nu ? -0.32 : -0.5; flare = 0.1; }
    if (P.ao === 'hoodie') y1 = -0.78;
    if (P.ao === 'ao_dai') { y1 = -0.26; flare = 0.16; }
    const T0 = torsoP(w, -2.5, y1, 0.36, flare);
    b += path(T0, col) + sideBand(shade, w, -2.5, y1, 0.3, sh, 0.36, flare) + sideBand(hi, w, -2.5, y1, 0.08, -sh, 0.36, flare).replace('opacity="0.7"', 'opacity="0.5"');
    b += path(`M${n(-sh * 0.55)},-2.3 Q${n(-sh * 0.62)},-1.6 ${n(-sh * 0.5)},${n(y1 + 0.15)}`, 'none', 0.026, hi);
    const neckU = (d = 0.26) => path(`M${n(-0.3)},-2.5 Q0,${n(-2.5 + d)} 0.3,-2.5 Z`, sk.s, LW * 0.8);
    if (P.ao === 'ba_ba') {
      b += neckU() + line([[0, -2.24], [0, y1 + 0.02]], shade, 0.03) + [-2.12, -1.82, -1.52, -1.22].map(y => circ(0.07, y, 0.042, lite(col, 0.35), LW * 0.45)).join('');
      b += [-1, 1].map(s => rect(s * 0.45 - 0.17, -1.3, 0.34, 0.3, 0.04, 'none', 0.026, shade)).join('');
    } else if (P.ao === 'cham') {
      b += neckU(0.2) + path(`M-0.14,-2.46 Q0.36,-2.3 0.6,-2.08 L0.62,${n(y1 + 0.05)}`, 'none', 0.04, lite(col, 0.28)) + [[0.12, -2.38], [0.36, -2.24], [0.56, -2.06]].map(([x, y]) => circ(x, y, 0.045, '#D9DCE0', LW * 0.45)).join('');
      b += rect(-w - 0.01, -1.22, 2 * w + 0.02, 0.17, 0.04, nu ? '#5E7BA8' : '#3E4C6E', LW * 0.75) + (nu ? path(`M${n(-0.62)},-1.06 L-0.74,-0.6 L-0.56,-0.62 Z`, '#5E7BA8', LW * 0.6) : '');
    } else if (P.ao === 'kaki') {
      b += [-1, 1].map(s => poly([[s * 0.04, -2.5], [s * 0.42, -2.5], [s * 0.22, -2.22]], shade, LW * 0.75) + rect(s * 0.42 - 0.18, -2.1, 0.36, 0.34, 0.04, 'none', 0.026, shade) + path(`M${n(s * 0.42 - 0.2)},-2.12 L${n(s * 0.42 + 0.2)},-2.12 L${n(s * 0.42 + 0.18)},-2.0 Q${n(s * 0.42)},-1.95 ${n(s * 0.42 - 0.18)},-2.0 Z`, hi, 0.024, shade)).join('');
      b += line([[0, -2.26], [0, y1]], shade, 0.03) + [-2.1, -1.75, -1.4].map(y => circ(0.06, y, 0.04, hi, LW * 0.45)).join('') + rect(-w, -1.16, 2 * w, 0.16, 0.02, '#5A3F26', LW * 0.7) + rect(-0.12, -1.18, 0.24, 0.2, 0.03, '#C9A15A', LW * 0.6);
    } else if (P.ao === 'so_mi') {
      b += [-1, 1].map(s => poly([[s * 0.02, -2.52], [s * 0.4, -2.54], [s * 0.3, -2.22], [s * 0.06, -2.3]], lite(col, 0.4), LW * 0.75)).join('') + line([[0, -2.3], [0, y1]], shade, 0.03) +
        [-2.1, -1.75, -1.4, -1.05].map(y => circ(0.06, y, 0.035, lite(col, 0.5), LW * 0.4)).join('') + rect(-0.6, -2.08, 0.32, 0.3, 0.03, 'none', 0.026, shade);
    } else if (P.ao === 'ao_thun') {
      b += path('M-0.3,-2.5 Q0,-2.24 0.3,-2.5', 'none', 0.07, shade) + neckU(0.22) + g('print', circ(0, -1.62, 0.32, lite(col, 0.55), LW * 0.6) + path('M-0.18,-1.68 L0,-1.6 L0.18,-1.68 L0.18,-1.46 L0,-1.4 L-0.18,-1.46 Z', col, LW * 0.6) + line([[0, -1.6], [0, -1.4]], shade, 0.02));
    } else if (P.ao === 'ao_dai') {
      b += rect(-0.3, -2.76, 0.6, 0.28, 0.06, col, LW * 0.8) + path('M-0.1,-2.5 Q0.34,-2.36 0.58,-2.1', 'none', 0.035, shade) + [[0.16, -2.44], [0.36, -2.3], [0.54, -2.14]].map(([x, y]) => circ(x, y, 0.035, lite(col, 0.4), LW * 0.4)).join('');
      b += [-1, 1].map(q => line([[q * (w - 0.04), -1.22], [q * (w + flare - 0.06), y1 - 0.02]], dark(col, 0.3), 0.03)).join('') + path(`M-0.3,-1.2 Q0,-1.14 0.3,-1.2`, 'none', 0.02, hi, 'opacity="0.6"');
    } else if (P.ao === 'hoodie') {
      b += path('M-0.42,-2.5 Q0,-2.12 0.42,-2.5', 'none', 0.09, shade) + neckU(0.18) + line([[-0.12, -2.34], [-0.14, -1.86]], '#EDE6D6', 0.03) + line([[0.12, -2.34], [0.14, -1.9]], '#EDE6D6', 0.03) +
        path(`M-0.5,-1.0 L-0.42,-1.46 L0.42,-1.46 L0.5,-1.0 Z`, shade, LW * 0.7) + rect(-w, y1 - 0.1, 2 * w, 0.1, 0.03, shade, 0);
    }
    return { body: g('body', b), y1 };
  }

  // ---------- nhân vật ----------
  const DEF = { gioi: 'nam', tuoi: 'nguoi_lon', da: 'ngam', mat: 'trai_xoan', eyes: 'hanh', brows: 'day', nose: 'cham', toc: 'ngan', mauToc: '#1E1612', mu: null, mauMu: null, rau: null, kinh: null,
    ao: 'ba_ba', mauAo: '#5A4632', tay: 'dai', quan: '#3A2E24', xan: false, chan: 'dep', build: null, expr: 'neutral', pose: 'stand', light: 'left', prop: null, mauProp: null };
  function nguoi(o = {}) {
    const P = Object.assign({}, DEF, o), nu = P.gioi === 'nu', kid = P.tuoi === 'tre_em', teen = P.tuoi === 'thieu_nien', old = P.tuoi === 'gia';
    const sk = SKIN[P.da] || SKIN.ngam, light = P.light === 'right' ? 'right' : 'left', sh = light === 'right' ? -1 : 1;
    const bs = kid ? 0.74 : teen ? 0.9 : 1, bw = P.build || (nu ? 0.92 : 1);
    const shape = SHAPE[P.mat] || SHAPE.trai_xoan, W = Math.max(...shape.map(p => p[0])), T = -shape[0][1], chin = shape[shape.length - 1][1];
    const walk = P.walk == null ? null : P.walk, up = walk == null ? 0 : 0.05 * Math.abs(Math.sin(walk));
    const E = EXN[P.expr] || EXN.neutral, PS = POSE[P.pose] || POSE.stand;
    const turn = P.turn || 0, fx = turn * 0.15;
    const eyeY = kid ? 0.2 : 0.12, mouthY = kid ? 0.58 : 0.36 + 0.2 * chin, dx = kid ? 0.35 : Math.min(0.35, 0.33 * W / 0.95);
    const ey = HY + eyeY, my = HY + mouthY, ny = HY + (eyeY + mouthY) / 2 + 0.05;
    const hc = P.mauToc, browCol = old ? lite(hc, 0.1) : hc;
    const headDY = 2.5 * (1 - bs) + (old ? 0.06 : 0) - up * bs + (P.nod || 0);
    const headT = `translate(${n(P.headX || 0)} ${n(headDY)}) rotate(${n(P.tilt || 0)} 0 -2.5)`;
    const H = (HAIR[P.toc] || HAIR.ngan)(W, T, hc, sk);
    const covered = ['dai', 'tet'].includes(P.toc);

    // --- sau lưng: tóc dài, búi, khăn rủ (theo đầu) ---
    const back = (H.back || '') + (P.mu === 'khan_vuong' ? HAT.khan_vuong_back(W, T, chin, light, P.mauMu || undefined) : '');
    let s = CLIPS + g('shadow', ell(0, -0.04, 1.1 * Math.max(bw, 0.9) * bs, 0.16 * bs, '#000', 0, '', 'opacity="0.2"'));
    if (back) s += `<g transform="${headT}">${back}</g>`;

    // --- thân (trẻ em thu nhỏ thân, giữ cỡ đầu) ---
    const swing = walk == null ? 0 : 16 * Math.sin(walk);
    const aF = armGeo(1, o.armF || PS.f, bw, swing), aB = armGeo(-1, o.armB || PS.b, bw, -swing);
    const kf = PS.kf || 'fist', kb = PS.kb || 'fist';
    const upT = up ? ` transform="translate(0 ${n(-up)})"` : '';
    let legs = '';
    [-1, 1].forEach((sd, i) => {
      const lift = walk == null ? 0 : Math.max(0, Math.sin(walk + i * Math.PI)) * 0.17, cx = sd * 0.3 * bw, top = -1.02 - up, bot = -0.08 - lift;
      if (P.xan) { const yr = bot - 0.34; legs += rect(cx - 0.2, top, 0.4, yr - top, 0.06, P.quan) + rect(cx - 0.15, yr, 0.3, bot - yr, 0.05, sk.l, LW * 0.9) + rect(cx - 0.22, yr - 0.04, 0.44, 0.1, 0.04, lite(P.quan, 0.15), LW * 0.7); }
      else legs += rect(cx - 0.2, top, 0.4, bot - top + 0.02, 0.06, P.quan);
      legs += (FEET[P.chan] || FEET.dep)(cx, bot + 0.06, sk);
    });
    const A = aoN(P, sk, bw, sh, nu);
    let body = '';
    if (!PS.front) body += `<g${upT}>` + armDraw(aB, sk, P.mauAo, P.tay, kb, 'arm-b') + '</g>';
    body += g('legs', legs);
    body += `<g${upT}>` + (P.ao === 'hoodie' ? path('M-0.98,-2.42 Q-0.94,-3.22 0,-3.28 Q0.94,-3.22 0.98,-2.42 Z', dark(P.mauAo, 0.22)) : '') +
      A.body + rect(-0.17, -2.74, 0.34, 0.3, 0.08, sk.s, LW * 0.8) + ell(0, -2.47, 0.36, 0.1, '#000', 0, '', 'opacity="0.18"') + '</g>';
    const scl = x => bs !== 1 ? `<g transform="scale(${n(bs)})">${x}</g>` : x;
    s += scl(body);

    // --- đầu ---
    const fp = closedCurve(outline(shape));
    let hd = '';
    if (!covered) hd += [-1, 1].map(q => { const ex = q * (W - 0.03) + fx * 0.3; return ell(ex, HY + 0.16, 0.13, 0.19, q === sh ? sk.s : sk.l, LW) + path(`M${n(ex - q * 0.04)},${n(HY + 0.08)} Q${n(ex + q * 0.05)},${n(HY + 0.16)} ${n(ex - q * 0.02)},${n(HY + 0.26)}`, 'none', 0.022, sk.line); }).join('');
    hd += path(fp, sk.l, 0) + shadeHalf(fp, sk.s, light, 0.85) + path(fp, 'none', LW);
    let ft = '';
    const bk = Math.min(1, 0.35 * (E.blush || 1) * (nu || kid ? 1.4 : 1));
    ft += [-1, 1].map(q => ell(q * (dx + 0.2), ey + 0.22, 0.15, 0.075, sk.blush, 0, '', `opacity="${n(bk)}"`)).join('');
    if (old) ft += wrinkles(dx, ey, my, sk.line);
    ft += noseN(P.nose, ny, sk.line, sk);
    ft += g('mouth', P.talk > 0 ? talkMouth(my, Math.min(1, P.talk), ['smile', 'happy', 'laugh'].includes(P.expr)) : MO[E.m](my));
    let ek = P.eyes; if (E.wide) ek = 'tron'; if (E.e) ek = E.e; if (P.blink && ek !== '__arc') ek = '__closed';
    const look = P.look || E.look || [turn * 0.8, 0];
    let eyes = '';
    [-1, 1].forEach(q => { const x = q * dx, skin = q === sh ? sk.s : sk.l;
      eyes += eyeN(ek, x, ey, q, look, sk);
      if (E.lid && !['__closed', '__arc', 'mot_mi', 'gia'].includes(ek)) eyes += lidN(x, ey, q, E.lid, skin); });
    ft += g('eyes', eyes);
    if (P.rau) { const parts = P.rau === 'ria_de' ? ['ria', 'de'] : [P.rau]; const bc = old ? lite(hc, 0.05) : hc; ft += parts.map(k => BEARD[k] ? BEARD[k](my, bc, chin) : '').join(''); }
    hd += g('face', ft, fx ? `transform="translate(${n(fx)} 0)"` : '');
    const hf = H.fill || hc;
    hd += g('hair', path(H.front, hf) + shadeHalf(H.front, dark(hf, 0.35), light, 0.55) +
      path(`M${n(-W * 0.5)},${n(HY - T * 0.72)} Q0,${n(HY - T - 0.04)} ${n(W * 0.5)},${n(HY - T * 0.72)}`, 'none', 0.04, lite(hf, 0.3), 'opacity="0.55"') + (H.extra || ''));
    let fb = '';
    const bo = E.b === 'one' ? null : BOFF[E.b || 'flat'];
    [-1, 1].forEach(q => fb += browN(P.brows, q * dx, ey - 0.31, q, bo || (q > 0 ? [-0.08, -0.08] : [0.02, 0.0]), browCol));
    if (P.kinh) fb += glassesN(P.kinh, dx, ey);
    hd += g('brows', fb, fx ? `transform="translate(${n(fx)} 0)"` : '');
    if (P.mu && HAT[P.mu]) hd += HAT[P.mu](W, T, chin, light, P.mauMu || undefined);
    if (H.braid) hd += H.braid;
    s += `<g transform="${headT}">${hd}</g>`;

    // --- đồ cầm + tay trước ---
    let prop = '';
    const hF = aF[2], hB = aB[2], mid = [(hF[0] + hB[0]) / 2, (hF[1] + hB[1]) / 2], pc = P.mauProp;
    if (P.prop === 'sach') prop = PS.front ? g('prop', rect(mid[0] - 0.5, mid[1] - 0.42, 1.0, 0.66, 0.04, pc || '#7A4E2C', LW) + rect(mid[0] - 0.42, mid[1] - 0.36, 0.84, 0.54, 0.02, '#F3EBD6', 0) + line([[mid[0], mid[1] - 0.36], [mid[0], mid[1] + 0.18]], '#B9A57A', 0.025) +
        [0, 1, 2].map(k => line([[mid[0] - 0.36, mid[1] - 0.24 + k * 0.12], [mid[0] - 0.06, mid[1] - 0.24 + k * 0.12]], '#C9BFA8', 0.02) + line([[mid[0] + 0.06, mid[1] - 0.24 + k * 0.12], [mid[0] + 0.36, mid[1] - 0.24 + k * 0.12]], '#C9BFA8', 0.02)).join(''))
      : g('prop', rect(hF[0] - 0.2, hF[1] - 0.5, 0.4, 0.56, 0.04, pc || '#7A4E2C', LW) + line([[hF[0] - 0.13, hF[1] - 0.5], [hF[0] - 0.13, hF[1] + 0.06]], dark(pc || '#7A4E2C', 0.3), 0.03));
    if (P.prop === 'giay') prop = g('prop', rect(mid[0] - 0.5, mid[1] - 0.62, 1.0, 0.78, 0.03, '#FBF6EA', LW * 0.8) + [0, 1, 2, 3].map(k => line([[mid[0] - 0.36, mid[1] - 0.46 + k * 0.14], [mid[0] + (k === 3 ? 0.05 : 0.36), mid[1] - 0.46 + k * 0.14]], '#C9BFA8', 0.03)).join(''));
    if (P.prop === 'dien_thoai') prop = g('prop', rect(hF[0] - 0.15, hF[1] - 0.46, 0.3, 0.52, 0.06, '#2B2B33', LW * 0.8) + rect(hF[0] - 0.11, hF[1] - 0.41, 0.22, 0.4, 0.03, '#BFE3F0', 0, '', 'opacity="0.9"'));
    if (P.prop === 'co') prop = g('prop', line([[hF[0], hF[1] + 0.1], [hF[0] + 0.02, hF[1] - 1.2]], '#5A3F26', 0.05) + path(`M${n(hF[0] + 0.02)},${n(hF[1] - 1.2)} L${n(hF[0] + 0.8)},${n(hF[1] - 1.15)} L${n(hF[0] + 0.8)},${n(hF[1] - 0.7)} L${n(hF[0] + 0.02)},${n(hF[1] - 0.74)} Z`, '#C8322A', LW * 0.7, '#5A1A14') +
      path(starD(hF[0] + 0.41, hF[1] - 0.95, 0.13), '#F6D04D', 0));
    if (P.prop === 'gay') prop = g('prop', tube([[hF[0] + 0.04, hF[1] - 0.1], [hF[0] + 0.12, -0.04 + up]], 0.075, '#6B4A2E', LW * 0.7));
    let front = '';
    if (PS.front) front += armDraw(aB, sk, P.mauAo, P.tay, kb, 'arm-b');
    front += armDraw(aF, sk, P.mauAo, P.tay, ['co', 'gay', 'dien_thoai'].includes(P.prop) ? 'fist' : kf, 'arm-f');
    s += scl(`<g${upT}>` + (P.prop === 'gay' ? '' : prop) + front + (P.prop === 'gay' ? prop : '') + '</g>');
    return g('nv nguoi ' + (o.ten || ''), s);
  }
  const starD = (x, y, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; d += (i ? ' L' : 'M') + n(x + Math.cos(a) * rr) + ',' + n(y + Math.sin(a) * rr); } return d + ' Z'; };

  // ---------- nhịp sống ----------
  const song = (t, seed = 0) => { const per = 2.7 + ((seed * 0.618) % 1) * 1.9, ph = (t + seed * 0.77) % per;
    return { blink: ph > per - 0.13, tilt: 2.2 * Math.sin(t * 0.8 + seed * 1.7), nod: 0.02 * Math.sin(t * 1.9 + seed) }; };
  const noi = (t, seed = 0) => { const a = Math.max(0, Math.sin(t * 13 + seed)), b = 0.5 + 0.5 * Math.sin(t * 3.1 + seed * 2); return Math.min(1, a * (0.45 + 0.55 * b)); };

  // ---------- bộ người dựng sẵn ----------
  const NGUOI = {
    can_bo:       { ten: 'can_bo', gioi: 'nam', da: 'ngam', mat: 'vuong', eyes: 'hanh', brows: 'day', nose: 'moc', toc: 'ngoi_lech', mauToc: '#1E1612', ao: 'kaki', mauAo: '#8C8456', quan: '#5E5A3E', chan: 'dep' },
    me_tay:       { ten: 'me_tay', gioi: 'nu', da: 'ngam', mat: 'trai_xoan', eyes: 'cong', brows: 'manh', nose: 'cham', toc: 'bui', mauToc: '#1A1210', mu: 'khan_vuong', ao: 'cham', mauAo: '#2B3550', quan: '#232B40', chan: 'dep' },
    ong_lao:      { ten: 'ong_lao', gioi: 'nam', tuoi: 'gia', da: 'ngam', mat: 'dai', eyes: 'gia', brows: 'ram', nose: 'to', toc: 'hoi', mauToc: '#E8E4DC', rau: 'rau_dai', mu: 'khan_cham', ao: 'cham', mauAo: '#26304A', quan: '#232B40', chan: 'tran' },
    be_chan_trau: { ten: 'be_chan_trau', gioi: 'nam', tuoi: 'tre_em', da: 'nau', mat: 'tron', eyes: 'tre', brows: 'day', nose: 'tron', toc: 'mai_bang', mauToc: '#21160F', ao: 'ba_ba', mauAo: '#7A5A3A', tay: 'coc', quan: '#4A3A2A', xan: true, chan: 'tran' },
    co_gai:       { ten: 'co_gai', gioi: 'nu', tuoi: 'thieu_nien', da: 'sang', mat: 'tim', eyes: 'cong', brows: 'manh', nose: 'cham', toc: 'tet', mauToc: '#1C1311', ao: 'ba_ba', mauAo: '#E3D7BD', quan: '#2A2420', chan: 'dep' },
    nong_dan:     { ten: 'nong_dan', gioi: 'nam', da: 'nau', mat: 'vuong', eyes: 'mot_mi', brows: 'day', nose: 'to', toc: 'dung', mauToc: '#1A120E', mu: 'non_la', ao: 'ba_ba', mauAo: '#5A4632', tay: 'coc', quan: '#3A2E24', xan: true, chan: 'tran' },
    ba_cu:        { ten: 'ba_cu', gioi: 'nu', tuoi: 'gia', da: 'sang', mat: 'bau', eyes: 'gia', brows: 'manh', nose: 'tron', toc: 'bui', mauToc: '#D9D4CB', ao: 'ba_ba', mauAo: '#3A2E2A', quan: '#2A2420', chan: 'dep' },
    du_kich:      { ten: 'du_kich', gioi: 'nam', da: 'ngam', mat: 'trai_xoan', eyes: 'hanh', brows: 'xech', nose: 'moc', toc: 'ngan', mauToc: '#1E1612', mu: 'mu_cat', mauMu: '#A79A68', ao: 'kaki', mauAo: '#6E6A48', quan: '#4E4A34', chan: 'dep' },
    cong_nhan:    { ten: 'cong_nhan', gioi: 'nam', da: 'sang', mat: 'bau', eyes: 'cham', brows: 'ram', nose: 'tron', toc: 'xoan', mauToc: '#2A1C14', rau: 'ria', ao: 'so_mi', mauAo: '#4E6A8A', tay: 'coc', quan: '#2E3A4A', chan: 'giay' },
    hoc_tro:      { ten: 'hoc_tro', gioi: 'nam', tuoi: 'thieu_nien', da: 'trang_hong', mat: 'dai', eyes: 'hanh', brows: 'manh', nose: 'cham', toc: 'ngoi_lech', mauToc: '#1C1410', kinh: 'tron', ao: 'so_mi', mauAo: '#EAE5DA', quan: '#2E3440', chan: 'giay' },
    chi_dan_toc:  { ten: 'chi_dan_toc', gioi: 'nu', da: 'nau', mat: 'vuong', eyes: 'hanh', brows: 'day', nose: 'to', toc: 'dai', mauToc: '#140E0B', ao: 'cham', mauAo: '#33405E', quan: '#232B40', chan: 'tran' },
    em_be_gai:    { ten: 'em_be_gai', gioi: 'nu', tuoi: 'tre_em', da: 'trang_hong', mat: 'bau', eyes: 'tre', brows: 'manh', nose: 'khong', toc: 'mai_bang', mauToc: '#2A1A12', ao: 'ba_ba', mauAo: '#C9A35A', quan: '#5A4632', chan: 'dep' },
    ban_tre_nu:   { ten: 'ban_tre_nu', gioi: 'nu', tuoi: 'thieu_nien', da: 'sang', mat: 'trai_xoan', eyes: 'cong', brows: 'manh', nose: 'cham', toc: 'duoi_ngua', mauToc: '#2B1A12', kinh: 'tron', ao: 'hoodie', mauAo: '#E0A93B', quan: '#34425C', chan: 'the_thao' },
    co_giao:      { ten: 'co_giao', gioi: 'nu', da: 'sang', mat: 'trai_xoan', eyes: 'cong', brows: 'manh', nose: 'cham', toc: 'bui', mauToc: '#2A1A12', kinh: 'vuong', ao: 'ao_dai', mauAo: '#6E8FB5', quan: '#F2EEE4', chan: 'giay' },
    ban_tre_nam:  { ten: 'ban_tre_nam', gioi: 'nam', tuoi: 'thieu_nien', da: 'ngam', mat: 'vuong', eyes: 'mot_mi', brows: 'day', nose: 'moc', toc: 'dung', mauToc: '#1A120E', ao: 'ao_thun', mauAo: '#3F8C86', quan: '#2E3440', chan: 'the_thao' }
  };

  Object.assign(BLS, { nguoi, NGUOI, song, noi, NGUOI_OPTIONS: { da: Object.keys(SKIN), mat: Object.keys(SHAPE), toc: Object.keys(HAIR), mu: Object.keys(HAT).filter(k => !k.endsWith('_back')), expr: Object.keys(EXN), pose: Object.keys(POSE) } });
})(typeof window !== 'undefined' ? window : globalThis);
