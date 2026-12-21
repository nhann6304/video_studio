/*
 * nct.js · Đại tướng Nguyễn Chí Thanh, vẽ riêng cho tập "Cánh chim bằng cõng lính qua suối" (17/12/2026)
 * Chủ kênh dặn "lần này làm nhân vật cho đẹp": vẽ sát ảnh thật, có đổ bóng, nếp áo, mắt có tròng, chớp mắt, nói.
 * Ảnh tham chiếu (Wikimedia Commons / vi.wikipedia): NguyenChiThanh1951.jpg, Nguyen_Chi_Thanh.jpg (chân dung vest),
 *   Hochiminhvanguyenchithanh.jpg (bên Bác, 1960), Nguyen Chi Thanh, Vietnam Review.jpg (chiến trường miền Nam).
 * Nét nhận dạng: tóc đen dày chải ngược, bồng cao lệch sang phải người xem; mặt vuông, gò má cao; mày rậm, thẳng;
 *   mắt một mí hơi sâu; mũi to cánh rộng; môi dày, cười rộng; da ngăm nông dân.
 *
 * Cùng hệ đơn vị với thư viện kênh (characters.js): gốc (0,0) giữa hai bàn chân, đầu bán kính ~1, đặt vào cảnh bằng BLS.place().
 *
 *   NCT.ve(o) -> chuỗi SVG
 *     o.ao     'dai_tuong' (1959–1967, quân phục ô-liu, cầu vai 4 sao) | 'bo_doi_1951' (áo ka-ki bạc màu, dép cao su)
 *              | 'mien_nam' (áo sáng màu xắn tay, 1965–1967) | 'thuong_gia' (vai "thương gia Hoa kiều" 1964: com-lê, mũ phớt, va-li)
 *     o.expr   'cuoi' | 'mim' | 'nghiem' | 'noi' | 'xuc_dong' | 'cuoi_lon'
 *     o.pose   'dung' | 'noi' (tay phải người xem đưa ra) | 'vay' | 'sau_lung' (chắp tay sau lưng) | 'va_li' | 'so' (cầm sổ)
 *     o.blink  0–1 (1 = nhắm)    o.talk 0–1 (độ mở miệng khi nói)    o.look [x, y] (-1..1)    o.tilt (độ)    o.gay (má hóp, 1951)
 */
(function (root) {
  'use strict';
  const n = v => +(+v).toFixed(3);
  const LINE = '#1E130D', LW = 0.05, HY = -3.42;
  let UID = 0;
  const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => '#' + hx(a).map((v, i) => Math.round(v + (hx(b)[i] - v) * k).toString(16).padStart(2, '0')).join('').toUpperCase();
  const seg = (p0, p1, p2, p3) => ` C${n(p1[0] + (p2[0] - p0[0]) / 6)},${n(p1[1] + (p2[1] - p0[1]) / 6)} ${n(p2[0] - (p3[0] - p1[0]) / 6)},${n(p2[1] - (p3[1] - p1[1]) / 6)} ${n(p2[0])},${n(p2[1])}`;
  const closed = pts => { const N = pts.length, a = i => pts[(i + N) % N]; let d = `M${n(pts[0][0])},${n(pts[0][1])}`; for (let i = 0; i < N; i++) d += seg(a(i - 1), a(i), a(i + 1), a(i + 2)); return d + 'Z'; };
  const open = (pts, m = true) => { const N = pts.length, a = i => pts[Math.max(0, Math.min(N - 1, i))]; let d = m ? `M${n(pts[0][0])},${n(pts[0][1])}` : ` L${n(pts[0][0])},${n(pts[0][1])}`; for (let i = 0; i < N - 1; i++) d += seg(a(i - 1), a(i), a(i + 1), a(i + 2)); return d; };
  const poly = pts => 'M' + pts.map(p => n(p[0]) + ',' + n(p[1])).join(' L') + 'Z';
  const st = (lw, c = LINE) => lw ? ` stroke="${c}" stroke-width="${n(lw)}" stroke-linejoin="round" stroke-linecap="round"` : '';
  const P = (d, fill, lw = LW, stroke = LINE, ex = '') => `<path d="${d}" fill="${fill}"${st(lw, stroke)} ${ex}/>`;
  const S = (d, color, w, ex = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${n(w)}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
  const E = (cx, cy, rx, ry, fill, lw = LW, stroke = LINE, ex = '') => `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${st(lw, stroke)} ${ex}/>`;
  const Gc = (id, inner) => `<g clip-path="url(#${id})">${inner}</g>`;
  const mirror = pts => pts.map(([x, y]) => [-x, y]);
  const star = (cx, cy, r, fill, lw = 0.012, stroke = '#6B4A12') => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; p.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]); } return P(poly(p), fill, lw, stroke); };

  // ---------- màu ----------
  const SK = { l: '#E7B98E', s: '#C89067', d: '#A9734D', line: '#6E4128', feat: '#2A1810', lip: '#B36B55', blush: '#D9886C' };
  const HAIR = { base: '#2B221D', dark: '#17110E', strand: '#56483F', hi: '#75655A' };
  const AO = {
    dai_tuong:   { base: '#7A7D4B', shade: '#5E6137', hi: '#959868', line: '#3B3D22', quan: '#6E7143', quanS: '#555830' },
    bo_doi_1951: { base: '#B7A57B', shade: '#968559', hi: '#CDBE97', line: '#5E5234', quan: '#8C7D58', quanS: '#6F6243' },
    mien_nam:    { base: '#DCD4C1', shade: '#B8AE97', hi: '#EEE8DA', line: '#7A705C', quan: '#55524B', quanS: '#403E39' },
    thuong_gia:  { base: '#8E7E66', shade: '#6F614D', hi: '#A99A80', line: '#463A2B', quan: '#7E705A', quanS: '#625645' }
  };
  const GOLD = { base: '#E2B64A', shade: '#B98B2B', hi: '#F7DE8E', line: '#6B4A12' };

  // ---------- đầu (toạ độ quanh tâm đầu) ----------
  const FACE = [[-0.9, -0.45], [-0.96, -0.05], [-0.93, 0.32], [-0.82, 0.6], [-0.6, 0.84], [-0.3, 0.96], [0, 0.99], [0.3, 0.96], [0.6, 0.84], [0.82, 0.6], [0.93, 0.32], [0.96, -0.05], [0.9, -0.45], [0.7, -0.8], [0.35, -0.98], [0, -1.02], [-0.35, -0.98], [-0.7, -0.8]];
  // tóc chải ngược: viền ngoài (trái → đỉnh → phải) rồi đường chân tóc (phải → trái); bồng cao lệch sang phải người xem
  const HAIR_OUT = [[-0.93, 0.03], [-1.0, -0.36], [-1.0, -0.72], [-0.9, -1.0], [-0.72, -1.17], [-0.48, -1.25], [-0.22, -1.37], [0.06, -1.49], [0.36, -1.55], [0.63, -1.5], [0.86, -1.34], [1.01, -1.08], [1.06, -0.74], [1.04, -0.36], [0.95, 0.03]];
  const HAIR_IN = [[0.9, 0.03], [0.86, -0.3], [0.78, -0.49], [0.62, -0.56], [0.44, -0.66], [0.18, -0.72], [-0.1, -0.72], [-0.36, -0.66], [-0.58, -0.55], [-0.76, -0.48], [-0.86, -0.3], [-0.88, 0.03]];
  const hairD = () => open(HAIR_OUT) + open(HAIR_IN, false) + 'Z';

  function brows(expr, ink) {
    // [trong, đỉnh cung, ngoài] theo biểu cảm
    const B = {
      cuoi: [[0.14, -0.17], [0.36, -0.245], [0.61, -0.2]], mim: [[0.14, -0.165], [0.36, -0.235], [0.61, -0.195]],
      nghiem: [[0.13, -0.12], [0.36, -0.2], [0.61, -0.2]], noi: [[0.14, -0.165], [0.36, -0.235], [0.61, -0.195]],
      xuc_dong: [[0.13, -0.23], [0.34, -0.26], [0.61, -0.16]], cuoi_lon: [[0.14, -0.21], [0.36, -0.29], [0.61, -0.23]]
    }[expr] || [[0.14, -0.165], [0.36, -0.235], [0.61, -0.195]];
    const one = s => { const [i, a, o] = B.map(([x, y]) => [s * x, y]);
      return P(closed([[i[0], i[1] - 0.06], [a[0], a[1] - 0.05], [o[0], o[1] - 0.02], [o[0] + s * 0.015, o[1] + 0.015], [a[0], a[1] + 0.04], [i[0], i[1] + 0.05]]), ink, 0) +
        S(open([[i[0] + s * 0.04, i[1] - 0.03], [a[0], a[1] - 0.025], [o[0] - s * 0.06, o[1] - 0.01]]), '#4A3B33', 0.014, 'opacity="0.7"'); };
    return one(-1) + one(1);
  }

  function eyes(o, id) {
    const expr = o.expr, blink = o.blink || 0, look = o.look || [0, 0];
    const squint = expr === 'cuoi' ? 0.035 : expr === 'mim' ? 0.02 : 0;
    let s = '';
    [-1, 1].forEach(sd => {
      const X = x => sd * x;
      if (expr === 'cuoi_lon') {          // cười híp mắt: cung lồi lên
        s += S(open([[X(0.21), 0.15], [X(0.3), 0.07], [X(0.4), 0.05], [X(0.52), 0.12]]), SK.feat, 0.055);
        s += S(open([[X(0.27), 0.22], [X(0.38), 0.25], [X(0.5), 0.21]]), SK.line, 0.022, 'opacity="0.7"');
        return;
      }
      const top = 0.025 + blink * 0.13, bot = 0.17 - squint;
      if (blink > 0.65) {                  // nhắm: một đường mí cong xuống
        s += S(open([[X(0.19), 0.12], [X(0.3), 0.155], [X(0.44), 0.155], [X(0.56), 0.11]]), SK.feat, 0.05);
        s += S(open([[X(0.25), 0.02], [X(0.38), -0.0], [X(0.52), 0.04]]), SK.line, 0.02, 'opacity="0.6"');
        return;
      }
      const W = [[X(0.19), 0.12], [X(0.28), Math.max(top + 0.02, 0.05)], [X(0.4), top], [X(0.52), Math.max(top + 0.03, 0.06)], [X(0.565), 0.1], [X(0.48), bot - 0.005], [X(0.36), bot], [X(0.26), bot - 0.02]];
      const eid = id + (sd < 0 ? 'eL' : 'eR');
      s += `<defs><clipPath id="${eid}"><path d="${closed(W)}"/></clipPath></defs>`;
      s += P(closed(W), '#FAF5EC', 0);
      const ix = X(0.375) + look[0] * 0.05, iy = 0.1 + look[1] * 0.025;
      s += Gc(eid, E(ix, iy, 0.083, 0.088, '#4A2C1B', 0) + E(ix, iy + 0.01, 0.055, 0.06, '#2A170E', 0) + E(ix, iy, 0.033, 0.035, '#120A06', 0) +
        E(ix - 0.025, iy - 0.03, 0.022, 0.022, '#FFFFFF', 0) + E(ix + 0.03, iy + 0.035, 0.011, 0.011, '#FFFFFF', 0, '', 'opacity="0.7"') +
        P(open([[X(0.15), 0.0], [X(0.4), top - 0.03], [X(0.6), 0.02]]) + ` L${n(X(0.6))},${n(top + 0.05)} L${n(X(0.15))},${n(top + 0.05)}Z`, '#000', 0, '', 'opacity="0.16"'));
      // mí trên đậm, dày dần ra đuôi mắt; nếp mí; mí dưới mảnh
      s += S(open([[X(0.18), 0.125], [X(0.27), Math.max(top + 0.025, 0.055)], [X(0.4), top - 0.005], [X(0.52), Math.max(top + 0.03, 0.06)], [X(0.585), 0.1]]), SK.feat, 0.052);
      s += S(open([[X(0.5), 0.055], [X(0.59), 0.095]]), SK.feat, 0.04);
      s += S(open([[X(0.25), top - 0.045], [X(0.39), top - 0.07], [X(0.53), top - 0.03]]), SK.line, 0.02, 'opacity="0.75"');
      s += S(open([[X(0.29), bot + 0.005], [X(0.42), bot], [X(0.51), bot - 0.03]]), SK.line, 0.02, 'opacity="0.8"');
      if (squint) s += S(open([[X(0.29), bot + 0.065], [X(0.39), bot + 0.08], [X(0.48), bot + 0.06]]), SK.line, 0.016, 'opacity="0.3"');
      if (expr === 'xuc_dong') s += S(open([[X(0.25), bot - 0.005], [X(0.38), bot + 0.01], [X(0.5), bot - 0.02]]), '#BFE6F5', 0.03, 'opacity="0.9"');
    });
    return s;
  }

  function mouth(o) {
    const e = o.expr, t = o.talk == null ? (e === 'noi' ? 0.55 : 0) : o.talk;
    const MOUTH = '#5A2017', TEETH = '#F6F0E3', TONGUE = '#C2675A';
    let s = '';
    const lowerLip = (y, w = 0.11) => S(open([[-w, y], [0, y + 0.018], [w, y]]), SK.s, 0.035);
    const smileLines = k => S(open([[-0.21, 0.46], [-0.31, 0.56], [-0.34, 0.68]]), SK.line, 0.024, `opacity="${k}"`) + S(open([[0.21, 0.46], [0.31, 0.56], [0.34, 0.68]]), SK.line, 0.024, `opacity="${k}"`);
    const openMouth = (w, top, depth, corner) => {
      const d = closed([[-w, corner], [-w * 0.55, top + 0.01], [0, top + 0.025], [w * 0.55, top + 0.01], [w, corner], [w * 0.6, top + depth * 0.8], [0, top + depth], [-w * 0.6, top + depth * 0.8]]);
      const mid = 'm' + (++UID);
      return `<defs><clipPath id="${mid}"><path d="${d}"/></clipPath></defs>` + P(d, MOUTH, 0) +
        Gc(mid, `<rect x="-0.5" y="${n(top - 0.05)}" width="1" height="${n(0.065 + depth * 0.18)}" fill="${TEETH}"/>` + E(0, top + depth + 0.02, w * 0.55, depth * 0.38, TONGUE, 0)) +
        P(d, 'none', 0.042, SK.feat);
    };
    if (e === 'cuoi' && !t) { s += smileLines(0.6) + openMouth(0.27, 0.6, 0.17, 0.585) + lowerLip(0.825, 0.1); }
    else if (e === 'cuoi_lon') { s += smileLines(0.75) + openMouth(0.3, 0.585, 0.27, 0.57) + lowerLip(0.915, 0.12); }
    else if (t > 0.05) { const w = 0.19 + t * 0.04; s += smileLines(e === 'cuoi' ? 0.5 : 0.25) + openMouth(w, 0.62, 0.05 + t * 0.15, 0.625) + lowerLip(0.72 + t * 0.15, 0.09); }
    else if (e === 'mim') { s += smileLines(0.45) + S(open([[-0.25, 0.6], [-0.12, 0.665], [0.12, 0.665], [0.25, 0.6]]), SK.feat, 0.042) + lowerLip(0.745); }
    else if (e === 'xuc_dong') { s += S(open([[-0.17, 0.68], [0, 0.645], [0.17, 0.68]]), SK.feat, 0.042) + lowerLip(0.74, 0.09); }
    else { s += S(open([[-0.2, 0.655], [0, 0.645], [0.2, 0.66]]), SK.feat, 0.042) + lowerLip(0.73, 0.1); }   // nghiêm / thường
    return s;
  }

  function head(o) {
    const id = 'nct' + (++UID), fd = closed(o.gay ? FACE.map(([x, y]) => [y > -0.1 ? x * (0.95 - 0.05 * Math.max(0, y)) : x, y]) : FACE), hd = hairD();
    let s = `<defs><clipPath id="${id}f"><path d="${fd}"/></clipPath><clipPath id="${id}h"><path d="${hd}"/></clipPath></defs>`;
    // tai
    const ear = sd => { const X = x => sd * x;
      return P(closed([[X(0.86), -0.08], [X(1.03), -0.13], [X(1.11), 0.04], [X(1.07), 0.25], [X(0.96), 0.37], [X(0.86), 0.3]]), sd < 0 ? SK.l : SK.s) +
        S(open([[X(0.95), -0.01], [X(1.03), 0.07], [X(0.99), 0.22], [X(0.93), 0.26]]), SK.line, 0.028); };
    s += ear(-1) + ear(1);
    // mặt: nền bóng tối, mảng sáng từ trái chiếu sang
    s += P(fd, SK.s);
    s += Gc(id + 'f', E(-0.22, -0.18, 1.0, 1.08, SK.l, 0) +
      P(hd, SK.d, 0, '', 'transform="translate(0.04 0.09)" opacity="0.45"') +                 // bóng tóc đổ lên trán
      E(-0.64, 0.05, 0.1, 0.2, '#FFFFFF', 0, '', 'opacity="0.05"') +                            // ánh sáng gò má trái
      E(0.02, 1.02, 0.5, 0.12, SK.d, 0, '', 'opacity="0.35"'));                                   // bóng dưới cằm
    s += Gc(id + 'f', (o.gay ? S(open([[-0.66, 0.3], [-0.6, 0.48], [-0.5, 0.62]]), SK.s, 0.06, 'opacity="0.6"') + S(open([[0.66, 0.3], [0.6, 0.48], [0.5, 0.62]]), SK.d, 0.06, 'opacity="0.5"') : '') +
      E(-0.38, 0.03, 0.22, 0.09, SK.s, 0, '', 'opacity="0.35"') + E(0.38, 0.03, 0.22, 0.09, SK.s, 0, '', 'opacity="0.5"'));   // hốc mắt sâu dưới mày
    s += E(-0.5, 0.42, 0.14, 0.07, SK.blush, 0, '', 'opacity="0.22"') + E(0.5, 0.42, 0.14, 0.07, SK.blush, 0, '', 'opacity="0.2"');
    s += P(fd, 'none', LW);
    // mắt, mày
    s += eyes(o, id) + brows(o.expr, '#1F1510');
    // mũi to, cánh rộng
    s += P(closed([[0.04, 0.0], [0.1, 0.18], [0.14, 0.35], [0.07, 0.4], [0.05, 0.2]]), SK.s, 0, '', 'opacity="0.8"');
    s += E(-0.03, 0.355, 0.04, 0.03, '#FFFFFF', 0, '', 'opacity="0.35"');
    s += S(open([[-0.15, 0.33], [-0.185, 0.41], [-0.12, 0.465], [-0.04, 0.45]]), SK.line, 0.034);
    s += S(open([[0.15, 0.33], [0.185, 0.41], [0.12, 0.465], [0.04, 0.45]]), SK.line, 0.034);
    s += E(0.02, 0.5, 0.11, 0.028, SK.d, 0, '', 'opacity="0.45"');
    s += mouth(o);
    // tóc: nền tối, khối sáng, sợi chải ngược, ánh bóng
    if (o.ao === 'thuong_gia') s += `<defs><clipPath id="${id}m"><rect x="-2" y="-0.98" width="4" height="2"/></clipPath></defs><g clip-path="url(#${id}m)">`;
    s += P(hd, HAIR.dark);
    s += Gc(id + 'h', E(-0.32, -1.05, 1.12, 0.95, HAIR.base, 0) +
      [[[-0.4, -0.68], [-0.28, -1.0], [0.0, -1.3], [0.34, -1.47]], [[-0.16, -0.73], [0.0, -1.0], [0.3, -1.24], [0.66, -1.38]], [[0.14, -0.74], [0.32, -0.98], [0.6, -1.12], [0.9, -1.16]],
       [[0.44, -0.68], [0.62, -0.84], [0.86, -0.94], [1.02, -0.9]], [[-0.06, -0.92], [0.18, -1.14], [0.5, -1.3]],
       [[-0.58, -0.56], [-0.7, -0.82], [-0.8, -1.02]], [[-0.74, -0.48], [-0.88, -0.7]], [[-0.88, -0.15], [-0.96, -0.5]], [[0.86, -0.15], [0.98, -0.5]]]
        .map(p => S(open(p), HAIR.strand, 0.026, 'opacity="0.9"')).join('') +
      S(open([[-0.47, -0.64], [-0.54, -0.92], [-0.64, -1.14]]), HAIR.hi, 0.03, 'opacity="0.55"') +                                   // đường ngôi
      P(closed([[-0.2, -0.8], [0.2, -0.86], [0.56, -0.8], [0.74, -0.66], [0.5, -0.74], [0.18, -0.79]]), HAIR.hi, 0, '', 'opacity="0.55"') +   // mép mái bồng
      P(closed([[-0.1, -1.3], [0.2, -1.44], [0.55, -1.46], [0.8, -1.32], [0.5, -1.36], [0.2, -1.36]]), HAIR.hi, 0, '', 'opacity="0.7"') +
      E(-0.62, -1.0, 0.18, 0.08, HAIR.hi, 0, '', 'opacity="0.35" transform="rotate(-40 -0.62 -1.0)"'));
    s += P(hd, 'none', LW);
    if (o.ao === 'thuong_gia') s += '</g>';
    return s;
  }

  // ---------- tay ----------
  function limb(pts, w0, w1) {
    const N = pts.length, L = [], R = [];
    for (let i = 0; i < N; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      const w = (w0 + (w1 - w0) * i / (N - 1)) / 2;
      L.push([pts[i][0] - dy * w, pts[i][1] + dx * w]); R.push([pts[i][0] + dy * w, pts[i][1] - dx * w]);
    }
    return open(L) + open(R.slice().reverse(), false) + 'Z';
  }
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  function hand(at, from, kind, side) {
    const ang = Math.atan2(at[1] - from[1], at[0] - from[0]) * 180 / Math.PI - 90;
    const sd = side;   // ngón cái quay vào trong người
    let s;
    if (kind === 'mo') {
      s = P(closed([[-0.12, -0.02], [0.12, -0.02], [0.14, 0.12], [0.1, 0.2], [-0.1, 0.2], [-0.14, 0.12]]), SK.l) +
        [-0.09, -0.03, 0.03, 0.09].map((x, i) => P(closed([[x - 0.032, 0.17], [x + 0.032, 0.17], [x + 0.03, 0.29 + (i === 1 || i === 2 ? 0.03 : 0)], [x, 0.31 + (i === 1 || i === 2 ? 0.03 : 0)], [x - 0.03, 0.29 + (i === 1 || i === 2 ? 0.03 : 0)]]), SK.l, 0.035)).join('') +
        P(closed([[-sd * 0.1, 0.04], [-sd * 0.2, 0.06], [-sd * 0.25, 0.13], [-sd * 0.2, 0.16], [-sd * 0.11, 0.12]]), SK.l, 0.04);
    } else {
      s = P(closed([[-0.115, -0.02], [0.115, -0.02], [0.135, 0.1], [0.11, 0.21], [0, 0.245], [-0.11, 0.21], [-0.135, 0.1]]), SK.l) +
        P(closed([[-sd * 0.07, 0.02], [-sd * 0.16, 0.06], [-sd * 0.17, 0.14], [-sd * 0.1, 0.15]]), SK.l, 0.04) +
        S(open([[-0.04, 0.13], [-0.045, 0.21]]), SK.line, 0.022) + S(open([[0.03, 0.13], [0.03, 0.215]]), SK.line, 0.022) +
        P(closed([[0.02, 0.0], [0.11, 0.0], [0.12, 0.12], [0.08, 0.2], [0.05, 0.1]]), SK.s, 0, '', 'opacity="0.6"');
    }
    return `<g transform="translate(${n(at[0])} ${n(at[1])}) rotate(${n(ang)})">${s}</g>`;
  }
  // tay áo: vai → khuỷu → cổ tay; xắn tay thì lộ cẳng tay
  function arm(pts, K, kind, side, xan, part) {
    if (part === 'hand') return hand(pts[2], pts[1], kind, side);
    const [sh, el, wr] = pts;
    let s = '';
    if (xan) {
      const cuff = lerp(el, wr, 0.18);
      s += P(limb([lerp(el, wr, 0.1), lerp(el, wr, 0.55), wr], 0.21, 0.18), SK.l);
      s += P(limb([sh, el, cuff], 0.34, 0.3), K.base);
      s += P(limb([lerp(el, wr, 0.06), lerp(el, wr, 0.12), lerp(el, wr, 0.19)], 0.31, 0.3), K.hi, 0.04);
    } else {
      s += P(limb([sh, el, wr], 0.36, 0.3), K.base);
      s += S(open([lerp(el, sh, 0.25), el, lerp(el, wr, 0.18)]), K.line, 0.022, 'opacity="0.55"');           // nếp khuỷu
      s += P(limb([lerp(el, wr, 0.84), wr, lerp(wr, el, -0.02)], 0.31, 0.31), K.shade, 0.04);              // cổ tay áo
    }
    s += S(open([lerp(sh, el, 0.15), lerp(sh, el, 0.75)]), K.shade, 0.05, 'opacity="0.6"');
    return part === 'sleeve' ? s : s + hand(wr, el, kind, side);
  }
  const POSE = {
    dung:     { L: [[-0.8, -2.3], [-0.98, -1.72], [-0.97, -1.18]], R: [[0.8, -2.3], [0.98, -1.72], [0.97, -1.18]] },
    noi:      { L: [[-0.8, -2.3], [-0.98, -1.72], [-0.97, -1.18]], R: [[0.8, -2.3], [1.22, -1.8], [1.48, -2.12]], kR: 'mo' },
    vay:      { L: [[-0.8, -2.3], [-0.98, -1.72], [-0.97, -1.18]], R: [[0.8, -2.3], [1.28, -2.42], [1.38, -2.98]], kR: 'mo' },
    sau_lung: { L: [[-0.8, -2.3], [-0.97, -1.82], [-0.62, -1.48]], R: [[0.8, -2.3], [0.97, -1.82], [0.62, -1.48]], behind: true },
    va_li:    { L: [[-0.8, -2.3], [-0.98, -1.72], [-0.97, -1.18]], R: [[0.8, -2.3], [0.99, -1.72], [1.0, -1.16]] },
    so:       { L: [[-0.78, -2.3], [-0.86, -1.78], [-0.5, -1.5]], R: [[0.78, -2.3], [0.86, -1.78], [0.5, -1.48]] }
  };

  // ---------- thân ----------
  const TORSO = 'M-0.32,-2.56 C-0.6,-2.54 -0.86,-2.46 -0.92,-2.24 C-0.98,-1.9 -0.88,-1.4 -0.9,-0.92 Q0,-0.86 0.9,-0.92 C0.88,-1.4 0.98,-1.9 0.92,-2.24 C0.86,-2.46 0.6,-2.54 0.32,-2.56 Q0,-2.5 -0.32,-2.56 Z';
  function pocket(x, y, w, h, K, btn) {
    return P(`M${n(x - w / 2)},${n(y)} L${n(x + w / 2)},${n(y)} L${n(x + w / 2)},${n(y + h)} Q${n(x)},${n(y + h + 0.03)} ${n(x - w / 2)},${n(y + h)} Z`, 'none', 0.026, K.line) +
      S(`M${n(x)},${n(y + 0.1)} L${n(x)},${n(y + h)}`, K.line, 0.018, 'opacity="0.5"') +
      P(`M${n(x - w / 2 - 0.02)},${n(y - 0.02)} L${n(x + w / 2 + 0.02)},${n(y - 0.02)} L${n(x + w / 2)},${n(y + 0.09)} Q${n(x)},${n(y + 0.15)} ${n(x - w / 2)},${n(y + 0.09)} Z`, K.hi, 0.026, K.line) +
      E(x, y + 0.075, 0.028, 0.028, btn, 0.018, K.line);
  }
  function body(o, K, id) {
    const ao = o.ao;
    let s = `<defs><clipPath id="${id}t"><path d="${TORSO}"/></clipPath></defs>`;
    // cổ
    s += P('M-0.23,-2.8 L0.23,-2.8 L0.25,-2.46 L-0.25,-2.46 Z', SK.s) + E(0, -2.72, 0.24, 0.07, SK.d, 0, '', 'opacity="0.5"');
    s += P(TORSO, K.shade);
    s += Gc(id + 't', E(-0.28, -1.8, 0.98, 1.25, K.base, 0) + E(0, -2.52, 0.5, 0.13, K.line, 0, '', 'opacity="0.3"') +
      S(open([[-0.8, -2.08], [-0.72, -1.94]]), K.line, 0.022, 'opacity="0.5"') + S(open([[0.8, -2.08], [0.72, -1.94]]), K.line, 0.022, 'opacity="0.5"') +
      S(open([[-0.7, -1.12], [-0.55, -1.0]]), K.line, 0.02, 'opacity="0.4"') + S(open([[0.62, -1.18], [0.5, -1.02]]), K.line, 0.02, 'opacity="0.4"'));
    if (ao === 'dai_tuong' || ao === 'thuong_gia') {
      const shirt = '#ECE6D4', tie = ao === 'dai_tuong' ? '#2F3426' : '#3A2E2A';
      s += P(poly([[-0.31, -2.56], [0.31, -2.56], [0, -1.98]]), shirt, 0.04);
      s += P(poly([[-0.27, -2.6], [-0.03, -2.46], [-0.19, -2.36]]), shirt, 0.035) + P(poly([[0.27, -2.6], [0.03, -2.46], [0.19, -2.36]]), shirt, 0.035);
      s += P(poly([[-0.065, -2.47], [0.065, -2.47], [0.048, -2.37], [-0.048, -2.37]]), tie, 0.03) +
        P(poly([[-0.048, -2.37], [0.048, -2.37], [0.075, -2.1], [0, -2.0], [-0.075, -2.1]]), tie, 0.03) + S('M-0.02,-2.33 L0.01,-2.12', '#FFFFFF', 0.015, 'opacity="0.25"');
      const lap = sd => P(poly(mirror([[0.3, -2.57], [0.0, -1.96], [0.39, -2.2], [0.37, -2.29], [0.46, -2.35], [0.45, -2.5]]).map(([x, y]) => [-sd * x, y])), sd > 0 ? K.hi : K.base, 0.04, K.line);
      s += lap(-1) + lap(1);
      s += S('M0.02,-1.97 L0.02,-0.9', K.line, 0.026);
      const btn = ao === 'dai_tuong' ? GOLD.base : '#3B3129';
      s += [-1.8, -1.5, -1.2].map(y => E(-0.05, y, 0.045, 0.045, btn, 0.02, K.line) + E(-0.062, y - 0.014, 0.014, 0.014, '#FFFFFF', 0, '', 'opacity="0.5"')).join('');
      if (ao === 'dai_tuong') {
        s += pocket(-0.5, -2.1, 0.32, 0.3, K, GOLD.base) + pocket(0.5, -2.1, 0.32, 0.3, K, GOLD.base) + pocket(-0.52, -1.48, 0.38, 0.38, K, GOLD.base) + pocket(0.52, -1.48, 0.38, 0.38, K, GOLD.base);
        // phù hiệu cổ áo: cành vàng
        [-1, 1].forEach(sd => { const x = sd * 0.36, y = -2.36;
          s += `<g transform="translate(${n(x)} ${n(y)}) rotate(${sd * -32})">` + S('M0,0.06 L0,-0.07', GOLD.line, 0.014) +
            [[-0.028, -0.035, -35], [0.028, -0.035, 35], [-0.028, 0.015, -35], [0.028, 0.015, 35], [0, -0.075, 0]].map(([a, b, r]) => E(a, b, 0.014, 0.03, GOLD.base, 0.009, GOLD.line, `transform="rotate(${r} ${a} ${b})"`)).join('') + '</g>'; });
      } else {
        s += P('M-0.74,-1.5 L-0.34,-1.5', 'none', 0.03, K.line) + P('M0.34,-1.5 L0.74,-1.5', 'none', 0.03, K.line) +
          P('M0.34,-2.12 L0.62,-2.12', 'none', 0.03, K.line) + P(poly([[0.4, -2.14], [0.45, -2.24], [0.52, -2.24], [0.48, -2.14]]), '#F2EEE4', 0.02, K.line);
      }
    } else {
      // áo sơ mi / áo ka-ki cổ bẻ, mở cúc trên
      const under = ao === 'bo_doi_1951' ? '#3A3430' : SK.s;
      s += P(poly([[-0.24, -2.56], [0.24, -2.56], [0, -2.1]]), under, 0.035);
      const col = sd => P(poly([[0.3, -2.58], [0.02, -2.1], [0.2, -2.2], [0.44, -2.3], [0.46, -2.47]].map(([x, y]) => [sd * x, y])), sd < 0 ? K.hi : K.base, 0.04, K.line);
      s += col(-1) + col(1);
      s += S('M0.0,-2.1 L0.0,-0.9', K.line, 0.024);
      s += [-1.8, -1.5, -1.2].map(y => E(0.05, y, 0.035, 0.035, mix(K.base, '#FFFFFF', 0.4), 0.018, K.line)).join('');
      s += pocket(-0.46, -2.05, 0.3, 0.28, K, mix(K.base, '#FFFFFF', 0.3)) + pocket(0.46, -2.05, 0.3, 0.28, K, mix(K.base, '#FFFFFF', 0.3));
      if (ao === 'bo_doi_1951') s += P('M-0.18,-1.68 l0.09,0.05 l-0.03,0.07 z', K.shade, 0, '', 'opacity="0.6"') + S(open([[0.3, -1.3], [0.45, -1.22], [0.58, -1.3]]), K.line, 0.018, 'opacity="0.5"');
    }
    s += P(TORSO, 'none', LW);
    // cầu vai đại tướng: nền vàng, 4 sao xếp dọc cầu vai
    if (ao === 'dai_tuong') [-1, 1].forEach(sd => {
      const a = [sd * 0.36, -2.58], b = [sd * 0.86, -2.4];
      s += P(poly([[a[0], a[1] - 0.05], [b[0], b[1] - 0.06], [b[0] + sd * 0.03, b[1] + 0.06], [a[0], a[1] + 0.07]]), GOLD.base, 0.03, GOLD.line) +
        S(`M${n(a[0])},${n(a[1] + 0.01)} L${n(b[0])},${n(b[1] + 0.0)}`, GOLD.shade, 0.012, 'opacity="0.7"') +
        [0.2, 0.4, 0.6, 0.8].map(t => star(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + 0.005, 0.045, '#FFF2C4')).join('');
    });
    return s;
  }
  function legs(o, K) {
    const xan = o.ao === 'bo_doi_1951' || o.ao === 'mien_nam';
    let s = E(0, -0.03, 1.05, 0.13, '#000', 0, '', 'opacity="0.18"');
    const leg = sd => { const X = x => sd * x, bot = xan ? -0.42 : -0.16;
      let t = P(poly([[X(0.52), -1.0], [X(0.04), -1.0], [X(0.08), bot], [X(0.46), bot]]), sd < 0 ? K.quan : K.quanS);
      t += S(`M${n(X(0.27))},-0.92 L${n(X(0.27))},${n(bot + 0.05)}`, K.line, 0.018, 'opacity="0.45"');
      if (xan) {   // ống xắn, bắp chân, dép cao su
        t += P(poly([[X(0.47), bot], [X(0.08), bot], [X(0.09), bot + 0.08], [X(0.47), bot + 0.08]]), mix(K.quan, '#FFFFFF', 0.15), 0.035);
        t += P(poly([[X(0.42), bot + 0.08], [X(0.13), bot + 0.08], [X(0.15), -0.12], [X(0.4), -0.12]]), sd < 0 ? SK.l : SK.s);
        t += P(closed([[X(0.5), -0.03], [X(0.48), -0.14], [X(0.28), -0.17], [X(0.08), -0.13], [X(0.06), -0.03]]), SK.l, 0.04) +
          P(poly([[X(0.52), -0.0], [X(0.04), -0.0], [X(0.05), -0.05], [X(0.51), -0.05]]), '#24201D', 0.03) +
          S(`M${n(X(0.12))},-0.1 L${n(X(0.44))},-0.12`, '#24201D', 0.055) + S(`M${n(X(0.28))},-0.15 L${n(X(0.3))},-0.05`, '#24201D', 0.04);
      } else {
        t += P(`M${n(X(0.5))},-0.02 L${n(X(0.5))},-0.12 Q${n(X(0.45))},-0.21 ${n(X(0.27))},-0.21 Q${n(X(0.08))},-0.21 ${n(X(0.04))},-0.11 L${n(X(0.04))},-0.02 Z`, '#231C18') +
          S(open([[X(0.4), -0.16], [X(0.27), -0.18], [X(0.16), -0.16]]), '#FFFFFF', 0.022, 'opacity="0.3"');
      }
      return t; };
    return s + leg(-1) + leg(1);
  }

  function hat() {   // mũ phớt (vai thương gia): chóp có nếp lõm giữa, vành rộng hơi cong lên hai bên
    return P('M-0.72,-0.94 C-0.76,-1.2 -0.74,-1.42 -0.62,-1.52 Q-0.3,-1.66 -0.08,-1.52 Q0,-1.44 0.08,-1.52 Q0.3,-1.66 0.62,-1.52 C0.74,-1.42 0.76,-1.2 0.72,-0.94 Z', '#5A4D43') +
      P('M0.2,-1.58 Q0.45,-1.6 0.62,-1.52 C0.72,-1.42 0.74,-1.2 0.71,-0.96 L0.42,-0.96 C0.46,-1.2 0.4,-1.44 0.2,-1.58 Z', '#463B33', 0, '', 'opacity="0.8"') +
      S(open([[-0.42, -1.5], [-0.5, -1.25], [-0.48, -1.05]]), '#7B6C60', 0.035, 'opacity="0.7"') + S(open([[0, -1.48], [0.0, -1.3]]), '#2E2621', 0.03, 'opacity="0.7"') +
      P('M-0.74,-0.94 L0.74,-0.94 L0.73,-1.09 Q0,-1.04 -0.73,-1.09 Z', '#262019', 0.035) +
      P('M-1.3,-0.98 Q-1.2,-0.84 -0.9,-0.8 Q0,-0.7 0.9,-0.8 Q1.2,-0.84 1.3,-0.98 Q1.18,-0.9 0.9,-0.92 Q0,-0.98 -0.9,-0.92 Q-1.18,-0.9 -1.3,-0.98 Z', '#4E4239') +
      S(open([[-1.0, -0.84], [0, -0.77], [1.0, -0.84]]), '#776858', 0.022, 'opacity="0.6"');
  }
  function suitcase() {
    return P('M0.82,-1.12 Q0.82,-1.24 0.98,-1.24 L1.04,-1.24 Q1.2,-1.24 1.2,-1.12', 'none', 0.05, '#2A1E16') +
      `<rect x="0.6" y="-1.12" width="0.82" height="0.6" rx="0.06" fill="#7A4E2E"${st(LW)}/>` +
      `<rect x="0.6" y="-1.12" width="0.82" height="0.12" rx="0.04" fill="#8E6040" stroke="none"/>` +
      S('M0.72,-1.1 L0.72,-0.54 M1.3,-1.1 L1.3,-0.54', '#4E321D', 0.03) + `<rect x="0.95" y="-1.02" width="0.12" height="0.06" fill="${GOLD.base}"${st(0.015)}/>`;
  }
  function notebook() {
    return `<g transform="rotate(-4 0 -1.5)"><rect x="-0.5" y="-1.72" width="0.98" height="0.5" rx="0.03" fill="#EDE6D2"${st(LW)}/>` +
      S('M-0.01,-1.72 L-0.01,-1.22', '#8C826D', 0.025) + [-1.62, -1.54, -1.46, -1.38].map(y => S(`M-0.4,${y} L-0.1,${y} M0.08,${y} L0.38,${y}`, '#A39A84', 0.014)).join('') + '</g>';
  }

  function ve(o = {}) {
    o = Object.assign({ ao: 'dai_tuong', expr: 'cuoi', pose: 'dung', blink: 0 }, o);
    const K = AO[o.ao] || AO.dai_tuong, id = 'nb' + (++UID);
    const Pz = POSE[o.pose] || POSE.dung, xan = o.ao === 'bo_doi_1951' || o.ao === 'mien_nam';
    let s = legs(o, K);
    if (Pz.behind) s += arm(Pz.L, K, 'nam', 1, xan) + arm(Pz.R, K, 'nam', -1, xan);
    // tay buông: ống tay vẽ sau lưng thân cho vai liền, bàn tay vẽ đè lên
    const arms = [[Pz.L, Pz.kL || 'nam', 1], [Pz.R, Pz.kR || 'nam', -1]];
    const hangs = pts => !Pz.behind && o.pose !== 'so' && o.pose !== 'va_li' && pts[2][1] > -1.3;
    arms.forEach(([pts, k, sd]) => { if (hangs(pts)) s += arm(pts, K, k, sd, xan, 'sleeve'); });
    s += body(o, K, id);
    if (o.pose === 'va_li') s += suitcase();
    if (!Pz.behind && o.pose !== 'so') arms.forEach(([pts, k, sd]) => { s += hangs(pts) ? arm(pts, K, k, sd, xan, 'hand') : arm(pts, K, k, sd, xan); });
    if (o.pose === 'so') s += notebook();
    let h = head(o);
    if (o.ao === 'thuong_gia') h += hat();
    s += `<g transform="translate(0 ${HY}) rotate(${n(o.tilt || 0)} 0 1)">${h}</g>`;
    if (o.pose === 'so') s += arm(Pz.L, K, 'nam', 1, xan) + arm(Pz.R, K, 'nam', -1, xan);
    return `<g class="nv nct">${s}</g>`;
  }
  root.NCT = { ve, AO: Object.keys(AO), EXPR: ['cuoi', 'mim', 'nghiem', 'noi', 'xuc_dong', 'cuoi_lon'], POSE: Object.keys(POSE) };
})(typeof window !== 'undefined' ? window : globalThis);
