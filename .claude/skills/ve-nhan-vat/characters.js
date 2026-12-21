/*
 * Thư viện nhân vật kênh "Bàn Lịch Sử" – kiểu Short Gia Long (dựng lại từ video, nâng cấp nét).
 * Bản nét 3 (11/12/2026): người dẫn đo lại trên khung hình gốc; thêm bộ biểu cảm dùng chung; đổ bóng cel,
 * bóng cổ, ánh viền, nếp vải.
 *
 * Đơn vị R = bán kính đầu. Gốc (0,0) ở giữa hai bàn chân, y hướng xuống (nhân vật nằm ở y âm).
 * Đặt vào cảnh: BLS.place(svg, {x, y, h, flip}); h = chiều cao (px) ứng với 5,2R.
 *
 *   BLS.host({pose, expr, light, point, medal, armF, armB, kF, kB})  armF/armB: 3 điểm vai-khuỷu-tay tự đặt   người dẫn "Nhân"
 *       pose: point | point_left | wave | surprised | explain | think | cheer | stand
 *       light: 'left' (mặc định, nửa mặt trái sáng) | 'right'
 *       point: [x, y] toạ độ đầu gậy (theo đơn vị R) khi pose = point / point_left
 *   BLS.badge({expr, pose, text, light})          huy hiệu tròn người dẫn
 *   BLS.hoang({pose, expr, light, phone, armF, armB, kF, kB})        "Hoàng", người đăng video (tóc vuốt, sơ mi đen); pose như người dẫn
 *   BLS.tran_thu_do({variant, pose, expr, light}) variant: normal | dark | silhouette | old_1258
 *   BLS.gia_long({pose, expr, cape, light})
 *   BLS.nguyen_anh_young({pose, expr, light})
 *   BLS.ly_thuong_kiet({variant, pose, expr, light})  [ĐỀ XUẤT] variant: main | old_1104 | silhouette
 *   BLS.linh_ly_tran({expr}), BLS.linh_tong({expr}), BLS.quan_tong({expr})
 *   BLS.nho_si({variant, pose, expr, light, gong})  nho sĩ đầu thế kỷ XX: htk_1908 | htk_1946 | pct | ban_tu | tai_ong
 *   BLS.EXPRESSIONS: danh sách biểu cảm dùng chung; BLS.EXPR_LABELS: tên tiếng Việt.
 *   BLS.blinking(() => BLS.host({...})): vẽ nhân vật đang chớp mắt (dùng cho hoạt hình).
 *   Người thường nhiều gương mặt: xem nguoi.js (BLS.nguoi, BLS.NGUOI).
 *
 * Nhóm bộ phận: shadow, legs, cape, body, arm-b, head, eyes, brows, mouth, hair, hat, fx, prop, arm-f.
 */
(function (root) {
  'use strict';

  const C = {
    line: '#1E130D', ink: '#120B08', face: '#F7F5F1', faceShade: '#D6D3CF', blush: '#EBA0A0', hand: '#F7F5F1', handShade: '#DCD8D2',
    hair: '#231914', hairSheen: '#33261F', hairArc: '#776A60', hairRim: '#B9AA95',
    coat: '#8E3826', coatShade: '#6E2618', coatLit: '#A6472F', lapel: '#B24B34', lapelHi: '#C9654B', shirt: '#FAF6EE', shirtShade: '#E6DFD3',
    gold: '#E0B25A', medal: '#E3A436', medalIn: '#A3301F', fold: '#6A2516',
    pants: '#2B1D16', shoe: '#1A110C', stick: '#4A2E1E', stickTip: '#C0392B',
    sweat: '#A9D3EE', tear: '#9CCBEA', mouthIn: '#7A2418', mouthIn2: '#9A3426', tongue: '#E0786C', vein: '#D9412B',
    black: '#211816', black2: '#34292A', red: '#A3301F', ep: '#C9A15A', epHi: '#E3C27E',
    cape: '#4A1E1C', cape2: '#6A3A30', mask: '#3A3335', glow: '#E0403A', armor: '#5A5550', armor2: '#45403C', white: '#ECE9E3',
    helm: '#CC9A45', helmShade: '#A0702F', helmHi: '#EBCB86', band: '#B0321F', bandD: '#86230F',
    robe: '#B98E3E', robeShade: '#8E6A2B', robeFold: '#7A5A22', robeHi: '#D7B261', moss: '#5C6B3E', mossD: '#46532E',
    beard: '#6A4A2A', capeRed: '#7A2418',
    anhHair: '#4A2A18', anhHairHi: '#6A4228', anhBand: '#C9973E', anhRobe: '#A87E3A', anhShade: '#82602A', strap: '#B03A2E',
    bronze: '#B48942', bronzeShade: '#86622C', plume: '#B3261E', scale: '#9A3220', scaleLine: '#6E2416',
    teal: '#2B4A63', tealD: '#1E3548', tealCape: '#22394D',
    tongBlue: '#4A5A70', tongBlueD: '#38465A', purple: '#5B3A6B', purpleD: '#46294F', blade: '#DDE2E6', wood: '#6B4A2E'
  };
  const LW = 0.058;
  const mixC = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
  const HY = -3.45;                 // tâm đầu
  let UID = 0;

  // ---------- tiện ích ----------
  const n = v => +(+v).toFixed(3);
  const g = (cls, inner, extra = '') => `<g class="${cls}" ${extra}>${inner}</g>`;
  const st = (lw, stroke = C.line) => lw ? ` stroke="${stroke}" stroke-width="${n(lw)}" stroke-linejoin="round" stroke-linecap="round"` : '';
  const circ = (cx, cy, r, fill, lw = LW, stroke = C.line, extra = '') => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${fill}"${st(lw, stroke)} ${extra}/>`;
  const ell = (cx, cy, rx, ry, fill, lw = LW, stroke = C.line, extra = '') => `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${st(lw, stroke)} ${extra}/>`;
  const path = (d, fill, lw = LW, stroke = C.line, extra = '') => `<path d="${d}" fill="${fill}"${st(lw, stroke)} ${extra}/>`;
  const rect = (x, y, w, h, rx, fill, lw = LW, stroke = C.line, extra = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(rx)}" fill="${fill}"${st(lw, stroke)} ${extra}/>`;
  const pl = pts => pts.map(p => n(p[0]) + ',' + n(p[1])).join(' ');
  const line = (pts, color, w, extra = '') => `<polyline points="${pl(pts)}" fill="none" stroke="${color}" stroke-width="${n(w)}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const tube = (pts, w, fill, lw = LW, stroke = C.line) => line(pts, stroke, w + 2 * lw) + line(pts, fill, w, 'class="tf"');
  const poly = (pts, fill, lw = LW, stroke = C.line, extra = '') => path('M' + pl(pts).replace(/ /g, ' L') + ' Z', fill, lw, stroke, extra);
  const qpath = (pts, close = true) => 'M' + n(pts[0][0]) + ',' + n(pts[0][1]) + pts.slice(1).map(p => p.length === 4 ? ` Q${n(p[0])},${n(p[1])} ${n(p[2])},${n(p[3])}` : ` L${n(p[0])},${n(p[1])}`).join('') + (close ? ' Z' : '');
  const hp = pts => pts.map(p => p.map((v, i) => i % 2 ? v + HY : v));   // toạ độ tương đối tâm đầu -> tuyệt đối
  const half = (cx, cy, r, fill, side) => `<path d="M${n(cx)},${n(cy - r)} A${n(r)},${n(r)} 0 0 ${side > 0 ? 1 : 0} ${n(cx)},${n(cy + r)} Z" fill="${fill}"/>`;
  const band = (cx, cy, r, y1, y2, fill) => {
    const a = Math.sqrt(Math.max(r * r - y1 * y1, 0)), b = Math.sqrt(Math.max(r * r - y2 * y2, 0));
    return `<path d="M${n(cx - a)},${n(cy + y1)} L${n(cx + a)},${n(cy + y1)} A${n(r)},${n(r)} 0 0 1 ${n(cx + b)},${n(cy + y2)} L${n(cx - b)},${n(cy + y2)} A${n(r)},${n(r)} 0 0 1 ${n(cx - a)},${n(cy + y1)} Z" fill="${fill}"/>`;
  };
  const toSilhouette = svg => svg
    .replace(/fill="#[0-9A-Fa-f]{6}"/g, 'fill="#0F0A08"').replace(/stroke="#[0-9A-Fa-f]{6}"/g, 'stroke="#C0392B"')
    .replace(/stroke="#C0392B"([^>]*?class="tf")/g, 'stroke="#0F0A08"$1')
    .replace(/<g class="(eyes|brows|mouth|fx)"[^]*?<\/g>/g, '');
  // khối có thuỳ tròn (tóc xoăn): outer = các điểm viền ngoài, bangs = các điểm mép mái (lượn xuống)
  const lobed = (outer, bangs, cen, bulge, depth) => {
    let d = `M${n(outer[0][0])},${n(HY + outer[0][1])}`;
    for (let i = 1; i < outer.length; i++) {
      const a = outer[i - 1], b = outer[i], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      let vx = mx - cen[0], vy = my - cen[1]; const L = Math.hypot(vx, vy) || 1; vx /= L; vy /= L;
      const k = Math.hypot(b[0] - a[0], b[1] - a[1]) * bulge;
      d += ` Q${n(mx + vx * k)},${n(HY + my + vy * k)} ${n(b[0])},${n(HY + b[1])}`;
    }
    let p = outer[outer.length - 1];
    for (const b of bangs) { d += ` Q${n((p[0] + b[0]) / 2)},${n(HY + (p[1] + b[1]) / 2 + depth)} ${n(b[0])},${n(HY + b[1])}`; p = b; }
    return d + ' Z';
  };

  // ---------- mặt và biểu cảm dùng chung ----------
  let FACE_SKIN = null;   // [sáng, tối]: đổi màu mặt tạm thời (mặt đen Bao Công sân khấu)
  const sideColors = light => { const f = FACE_SKIN ? FACE_SKIN[0] : C.face, sh = FACE_SKIN ? FACE_SKIN[1] : C.faceShade; return light === 'right' ? [sh, f] : [f, sh]; };
  const faceBase = (light = 'left') => { const [l, r] = sideColors(light); return circ(0, HY, 1, l, 0) + half(0, HY, 1, r, 1) + circ(0, HY, 1, 'none'); };

  const EYE = {
    dot: (x, y) => circ(x, y, 0.088, C.ink, 0) + circ(x + 0.03, y - 0.032, 0.03, '#fff', 0) + circ(x - 0.026, y + 0.03, 0.012, '#fff', 0, '', 'opacity="0.8"'),
    dot_big: (x, y) => circ(x, y, 0.115, C.ink, 0) + circ(x + 0.04, y - 0.04, 0.04, '#fff', 0) + circ(x - 0.032, y + 0.04, 0.016, '#fff', 0, '', 'opacity="0.8"'),
    ring: (x, y) => circ(x, y, 0.155, '#fff', LW * 0.95) + circ(x, y + 0.005, 0.066, C.ink, 0) + circ(x + 0.022, y - 0.02, 0.02, '#fff', 0),
    ring_small: (x, y) => circ(x, y, 0.13, '#fff', LW * 0.9) + circ(x, y, 0.035, C.ink, 0),
    arc_up: (x, y) => path(`M${n(x - 0.11)},${n(y + 0.035)} Q${n(x)},${n(y - 0.1)} ${n(x + 0.11)},${n(y + 0.035)}`, 'none', LW * 1.05),
    closed_down: (x, y) => path(`M${n(x - 0.11)},${n(y - 0.025)} Q${n(x)},${n(y + 0.085)} ${n(x + 0.11)},${n(y - 0.025)}`, 'none', LW * 1.05),
    shut: (x, y, s) => line([[x - 0.1 * s, y - 0.08], [x + 0.07 * s, y], [x - 0.1 * s, y + 0.08]], C.ink, LW * 1.0),
    slit: (x, y) => line([[x - 0.12, y], [x + 0.12, y]], C.ink, LW * 1.3),
    look_up: (x, y) => circ(x + 0.035, y - 0.04, 0.088, C.ink, 0) + circ(x + 0.06, y - 0.07, 0.028, '#fff', 0),
    // mắt trắng dữ (mặt đen)
    fierce: (x, y, s) => ell(x, y, 0.17, 0.1, '#F4F1EA', LW * 0.6) + circ(x + 0.02 * s, y, 0.062, C.ink, 0),
    // mắt một mí, hẹp (Hoàng)
    narrow: (x, y) => path(`M${n(x - 0.13)},${n(y + 0.02)} Q${n(x)},${n(y - 0.075)} ${n(x + 0.13)},${n(y + 0.01)} Q${n(x)},${n(y + 0.05)} ${n(x - 0.13)},${n(y + 0.02)} Z`, C.ink, 0) + circ(x + 0.03, y - 0.012, 0.018, '#fff', 0),
    glow: (x, y) =>circ(x, y, 0.17, C.glow, 0, '', 'opacity="0.35"') + circ(x, y, 0.08, C.glow, 0) + circ(x, y, 0.03, '#FFD9C9', 0)
  };
  // mắt có mí (che phần trên bằng màu da)
  const lidEye = (x, y, s, inner, outer, skin) => {
    const xi = x - s * 0.14, xo = x + s * 0.14;
    return EYE.dot(x, y + 0.01) + poly([[xi, y - 0.2], [xo, y - 0.2], [xo, y + outer], [xi, y + inner]], skin, 0) + line([[xi, y + inner], [xo, y + outer]], C.ink, LW * 0.95);
  };
  const LIDS = { half: [-0.005, -0.005], lid_sad: [-0.1, 0.0], lid_angry: [0.015, -0.1], lid_angry_s: [-0.03, -0.1] };

  const MOUTH = {
    smile_s: y => path(`M-0.1,${n(y)} Q0,${n(y + 0.065)} 0.1,${n(y)}`, 'none', LW * 0.9),
    open_smile: y => path(`M-0.24,${n(y)} L0.24,${n(y)} Q0.24,${n(y + 0.28)} 0,${n(y + 0.28)} Q-0.24,${n(y + 0.28)} -0.24,${n(y)} Z`, C.mouthIn, LW * 0.9) +
      path(`M-0.13,${n(y + 0.22)} Q0,${n(y + 0.12)} 0.13,${n(y + 0.22)} Q0,${n(y + 0.29)} -0.13,${n(y + 0.22)} Z`, C.tongue, 0),
    open_big: y => path(`M-0.3,${n(y - 0.02)} L0.3,${n(y - 0.02)} Q0.3,${n(y + 0.36)} 0,${n(y + 0.36)} Q-0.3,${n(y + 0.36)} -0.3,${n(y - 0.02)} Z`, C.mouthIn, LW * 0.9) +
      path(`M-0.16,${n(y + 0.28)} Q0,${n(y + 0.15)} 0.16,${n(y + 0.28)} Q0,${n(y + 0.37)} -0.16,${n(y + 0.28)} Z`, C.tongue, 0),
    o_small: y => ell(0, y + 0.04, 0.06, 0.08, C.mouthIn, LW * 0.85),
    o_big: y => ell(0, y + 0.08, 0.115, 0.165, C.mouthIn, LW * 0.95) + ell(0, y + 0.15, 0.065, 0.07, C.mouthIn2, 0),
    wavy: y => path(`M-0.17,${n(y)} q0.055,-0.06 0.11,0 t0.11,0 t0.11,0`, 'none', LW * 0.9),
    wavy_s: y => path(`M-0.11,${n(y)} q0.037,-0.045 0.073,0 t0.073,0 t0.073,0`, 'none', LW * 0.85),
    frown: y => path(`M-0.15,${n(y + 0.05)} Q0,${n(y - 0.07)} 0.15,${n(y + 0.05)}`, 'none', LW),
    frown_open: y => path(`M-0.18,${n(y + 0.12)} Q0,${n(y - 0.08)} 0.18,${n(y + 0.12)} Q0,${n(y + 0.17)} -0.18,${n(y + 0.12)} Z`, C.mouthIn, LW * 0.9),
    zigzag: y => line([[-0.2, y + 0.02], [-0.12, y - 0.04], [-0.04, y + 0.03], [0.04, y - 0.04], [0.12, y + 0.03], [0.2, y - 0.03]], C.ink, LW * 0.85),
    flat: y => line([[-0.12, y], [0.12, y]], C.ink, LW * 0.95),
    flat_tilt: y => line([[-0.12, y + 0.03], [0.13, y - 0.03]], C.ink, LW * 0.95),
    flat_side: y => line([[0.0, y], [0.18, y - 0.02]], C.ink, LW * 0.95),
    smirk: y => path(`M-0.13,${n(y + 0.03)} Q0.04,${n(y + 0.06)} 0.17,${n(y - 0.06)}`, 'none', LW * 0.9),
    shout: y => path(`M-0.22,${n(y)} Q0,${n(y - 0.06)} 0.22,${n(y)} Q0.2,${n(y + 0.26)} 0,${n(y + 0.26)} Q-0.2,${n(y + 0.26)} -0.22,${n(y)} Z`, C.mouthIn, LW * 0.9) +
      path(`M-0.12,${n(y + 0.19)} Q0,${n(y + 0.1)} 0.12,${n(y + 0.19)} Q0,${n(y + 0.26)} -0.12,${n(y + 0.19)} Z`, C.tongue, 0),
    shout_small: y => ell(0, y + 0.05, 0.12, 0.08, C.tongue, LW * 0.75)
  };
  const BROW = { flat: [[0, 0], [0, 0]], angry: [[0.07, -0.07], [0.07, -0.07]], worry: [[-0.07, 0.05], [-0.07, 0.05]], raise: [[-0.05, -0.05], [-0.05, -0.05]], confused: [[-0.07, -0.05], [0.06, -0.04]] };

  const EXPRS = {
    neutral:   { eyes: 'dot', mouth: 'smile_s' },
    happy:     { eyes: 'dot', mouth: 'open_smile', blush: 1.15 },
    smile:     { eyes: 'arc_up', mouth: 'smile_s', blush: 1.15 },
    laugh:     { eyes: 'arc_up', mouth: 'open_big', blush: 1.25 },
    wink:      { eyes: 'wink', mouth: 'open_smile', blush: 1.1 },
    shy:       { eyes: 'arc_up', mouth: 'wavy_s', blush: 1.6, shy: true },
    surprised: { eyes: 'dot_big', mouth: 'o_small', brows: 'raise' },
    shocked:   { eyes: 'ring', mouth: 'o_big', sweat: 2 },
    scared:    { eyes: 'ring_small', mouth: 'zigzag', brows: 'worry', sweat: 2, pale: true },
    worried:   { eyes: 'dot', mouth: 'wavy', brows: 'worry', sweat: 1 },
    sad:       { eyes: 'lid_sad', mouth: 'frown', brows: 'worry', blush: 0.6 },
    cry:       { eyes: 'closed_down', mouth: 'frown_open', brows: 'worry', tears: true },
    angry:     { eyes: 'lid_angry', mouth: 'frown', brows: 'angry', blush: 0.5 },
    furious:   { eyes: 'lid_angry', mouth: 'shout', brows: 'angry', vein: true },
    smug:      { eyes: 'half', mouth: 'smirk' },
    annoyed:   { eyes: 'half', mouth: 'flat_tilt', blush: 0.5 },
    thinking:  { eyes: 'look_up', mouth: 'flat_side', think: true },
    confused:  { eyes: 'dot', mouth: 'wavy', brows: 'confused', question: true },
    serious:   { eyes: 'dot', mouth: 'flat', blush: 0.5 },
    determined:{ eyes: 'lid_angry_s', mouth: 'flat', brows: 'angry', blush: 0.5 },
    // dành cho nhân vật lịch sử
    stern:     { eyes: 'dot', mouth: 'frown', brows: 'angry' },
    shout:     { eyes: 'dot', mouth: 'shout', brows: 'angry' },
    shout_shut:{ eyes: 'shut', mouth: 'shout_small', brows: 'angry' },
    cold:      { eyes: 'slit', mouth: 'flat', brows: 'angry' },
    proud:     { eyes: 'slit', mouth: 'flat', brows: 'flat' },
    calm:      { eyes: 'dot', mouth: 'flat', brows: 'flat' },
    // thêm cho tập "Mẹ Mẫn" (16/12/2026): rưng rưng một giọt nước mắt, dịu dàng, nhắm mắt đau buồn
    teary:     { eyes: 'lid_sad', mouth: 'flat', brows: 'worry', tear1: true, blush: 0.8 },
    tender:    { eyes: 'arc_up', mouth: 'smile_s', brows: 'worry', blush: 1.1 },
    grief:     { eyes: 'closed_down', mouth: 'frown', brows: 'worry', tear1: true }
  };
  const EXPR_LABELS = {
    neutral: 'bình thường', happy: 'vui', smile: 'cười mỉm', laugh: 'cười lớn', wink: 'nháy mắt', shy: 'ngại', surprised: 'ngạc nhiên',
    shocked: 'sốc', scared: 'sợ', worried: 'lo lắng', sad: 'buồn', cry: 'khóc', angry: 'giận', furious: 'nổi điên', smug: 'ranh mãnh',
    annoyed: 'khó chịu', thinking: 'suy nghĩ', confused: 'bối rối', serious: 'nghiêm', determined: 'quyết tâm', stern: 'nghiêm khắc',
    shout: 'quát', shout_shut: 'quát (nhắm mắt)', cold: 'lạnh lùng', proud: 'kiêu hãnh', calm: 'điềm tĩnh'
  };
  // cfg: eyeY, dx, mouthY, browY, browColor, blush (độ đậm má hồng gốc), light, fxTop (độ cao hiệu ứng trên đầu)
  let BLINK_ON = false;   // BLS.blinking(fn): nhân vật vẽ trong fn nhắm mắt (chớp mắt khi làm hoạt hình)
  function face(exprKey, cfg) {
    const e = EXPRS[exprKey] || EXPRS.neutral;
    const ey = HY + cfg.eyeY, dx = cfg.dx || 0.31, [skL, skR] = sideColors(cfg.light);
    let eyes = '';
    [-1, 1].forEach(s => {
      const x = s * dx, skin = s < 0 ? skL : skR;
      let k = e.eyes;
      if (cfg.eyeMap && cfg.eyeMap[k]) k = cfg.eyeMap[k];
      if (k === 'wink') k = s < 0 ? 'dot' : 'arc_up';
      if (BLINK_ON && !['arc_up', 'closed_down', 'shut', 'slit'].includes(k)) { eyes += path(`M${n(x - 0.11)},${n(ey + 0.01)} Q${n(x)},${n(ey + 0.07)} ${n(x + 0.11)},${n(ey + 0.01)}`, 'none', LW * 1.1); return; }
      eyes += LIDS[k] ? lidEye(x, ey, s, LIDS[k][0], LIDS[k][1], skin) : EYE[k](x, ey, s);
    });
    let brows = '';
    if (e.brows && BROW[e.brows]) {
      const by = HY + cfg.browY;
      [-1, 1].forEach((s, i) => { const b = BROW[e.brows][i]; brows += line([[s * dx - s * 0.14, by + b[0]], [s * dx + s * 0.14, by + b[1]]], cfg.browColor || C.ink, LW * (cfg.browW || 1.4)); });
    }
    const mouth = MOUTH[e.mouth](HY + cfg.mouthY);
    // má hồng, nước mắt (vẽ dưới tóc)
    let under = '';
    const bo = Math.min(1, (cfg.blush || 0) * (e.blush || 1)) || (e.shy ? 0.6 : 0);
    if (bo > 0) under += g('blush', [-1, 1].map(s => ell(s * 0.52, HY + cfg.eyeY + 0.21, 0.16, 0.08, C.blush, 0, '', `opacity="${n(bo)}"`)).join(''));
    if (e.shy) under += [-1, 1].map(s => [0, 1, 2].map(i => line([[s * 0.44 + i * 0.07 - 0.03, HY + cfg.eyeY + 0.25], [s * 0.44 + i * 0.07 + 0.02, HY + cfg.eyeY + 0.17]], '#C7676A', 0.022)).join('')).join('');
    if (e.pale) under += [-0.2, -0.07, 0.06, 0.19].map(x => line([[x, HY + cfg.eyeY - 0.2], [x, HY + cfg.eyeY - 0.08]], '#7FA6C9', 0.03, 'opacity="0.8"')).join('');
    if (e.tear1) { const x = -(dx + 0.04), y = ey + 0.2; under += path(`M${n(x)},${n(y - 0.1)} Q${n(x - 0.07)},${n(y + 0.05)} ${n(x)},${n(y + 0.09)} Q${n(x + 0.07)},${n(y + 0.05)} ${n(x)},${n(y - 0.1)} Z`, C.tear, LW * 0.5, '#5E8FB4') + circ(x + 0.015, y + 0.02, 0.018, '#fff', 0); }
    if (e.tears) under +=[-1, 1].map(s => { const x = s * (dx + 0.02); return path(`M${n(x - 0.045)},${n(ey + 0.06)} L${n(x + 0.045)},${n(ey + 0.06)} L${n(x + 0.05)},${n(ey + 0.5)} Q${n(x)},${n(ey + 0.6)} ${n(x - 0.05)},${n(ey + 0.5)} Z`, C.tear, LW * 0.5, '#5E8FB4'); }).join('');
    // hiệu ứng trên đầu (vẽ sau tóc / mũ)
    let fx = '';
    const top = HY - (cfg.fxTop || 1.25);
    if (e.sweat) {
      const drop = (x, y, k) => path(`M${n(x)},${n(y - 0.12 * k)} Q${n(x - 0.09 * k)},${n(y + 0.03 * k)} ${n(x)},${n(y + 0.07 * k)} Q${n(x + 0.09 * k)},${n(y + 0.03 * k)} ${n(x)},${n(y - 0.12 * k)} Z`, C.sweat, LW * 0.55, '#4E7FA6');
      fx += drop(-0.86, HY + cfg.eyeY - 0.02, 1);
      if (e.sweat > 1) fx += drop(0.86, top + 0.2, 0.7);
    }
    if (e.vein) { const vx = 0.62, vy = top + 0.35; fx += [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => path(`M${n(vx + a * 0.05)},${n(vy + b * 0.16)} Q${n(vx + a * 0.06)},${n(vy + b * 0.06)} ${n(vx + a * 0.16)},${n(vy + b * 0.05)}`, 'none', 0.05, C.vein)).join(''); }
    if (e.question) fx += `<text x="1.05" y="${n(top + 0.15)}" font-family="'Be Vietnam Pro','Segoe UI',Arial,sans-serif" font-weight="800" font-size="0.75" fill="#2A1A10" stroke="#FAF6EE" stroke-width="0.05" paint-order="stroke">?</text>`;
    if (e.think) fx += circ(1.0, top + 0.55, 0.07, '#fff', LW * 0.6) + circ(1.2, top + 0.3, 0.1, '#fff', LW * 0.6) + circ(1.48, top - 0.02, 0.15, '#fff', LW * 0.6);
    return { eyes, brows, mouth, under, fx };
  }
  // đầu hoàn chỉnh: hat = phần vẽ sau mặt (tóc, mũ); beard = ria/râu (vẽ đè miệng)
  function head(expr, cfg, hat = '', beard = '', extraFace = '') {
    const F = face(expr, cfg);
    return g('head', faceBase(cfg.light) + extraFace + F.under + g('eyes', F.eyes) + g('mouth', F.mouth + beard) + hat + g('brows', F.brows) + g('fx', F.fx));
  }

  // ---------- khung người dùng chung ----------
  const SH = { f: [0.66, -2.2], b: [-0.66, -2.2] };
  const POSES = {
    stand:        { f: [[0.98, -1.75], [1.04, -1.25]], b: [[-0.98, -1.75], [-1.04, -1.25]] },
    point:        { f: [[1.25, -2.0], [1.55, -2.55]],  b: [[-0.98, -1.75], [-1.04, -1.25]] },
    surprised:    { f: [[1.25, -1.95], [1.45, -2.65]], b: [[-1.25, -1.95], [-1.45, -2.65]] },
    wave:         { f: [[1.3, -2.4], [1.4, -3.1]],     b: [[-0.98, -1.75], [-1.04, -1.25]] },
    point_finger: { f: [[1.3, -2.2], [1.95, -2.25]],   b: [[-0.98, -1.75], [-1.04, -1.25]] },
    hand_on_hilt: { f: [[0.98, -1.75], [0.55, -1.45]], b: [[-0.98, -1.75], [-1.04, -1.25]] },
    raise_sword:  { f: [[1.25, -2.5], [1.3, -3.2]],    b: [[-0.98, -1.75], [-1.04, -1.25]] },
    command:      { f: [[1.3, -2.3], [1.9, -2.55]],    b: [[-0.98, -1.75], [-1.04, -1.25]] }
  };
  const armPts = (side, pose) => { const p = POSES[pose] || POSES.stand; return [SH[side], p[side][0], p[side][1]]; };
  const angOf = pts => { const a = pts[pts.length - 2], b = pts[pts.length - 1]; return Math.atan2(b[1] - a[1], b[0] - a[0]); };
  // bàn tay kiểu găng, có ngón cái; kind = fist | finger | open
  const hand = (pt, kind, ang, fill = C.hand) => {
    const [x, y] = pt, deg = ang * 180 / Math.PI;
    const T = s => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(deg)})">${s}</g>`;
    const palm = ell(0.02, 0, 0.21, 0.17, fill, LW) + path('M-0.05,0.1 Q0.08,0.16 0.18,0.06', 'none', 0.022, '#BDB7AF');
    if (kind === 'finger') return g('hand', T(rect(0.04, -0.065, 0.46, 0.13, 0.065, fill, LW * 0.9) + palm + ell(0.03, -0.16, 0.11, 0.065, fill, LW * 0.8)));
    if (kind === 'open') return g('hand', T([-0.42, -0.14, 0.14, 0.42].map(a => `<g transform="rotate(${n(a * 57.3)})">${rect(0.1, -0.055, 0.3, 0.11, 0.055, fill, LW * 0.8)}</g>`).join('') + palm + ell(0.0, -0.18, 0.1, 0.065, fill, LW * 0.8, C.line, 'transform="rotate(-30)"')));
    return g('hand', T(palm + ell(0.05, -0.15, 0.1, 0.065, fill, LW * 0.8) + line([[0.13, -0.05], [0.18, -0.03]], '#BDB7AF', 0.02) + line([[0.14, 0.03], [0.19, 0.04]], '#BDB7AF', 0.02)));
  };
  const armFrom = (pts, sleeve, kind = 'fist', cuff = null, cls = 'arm-f', w = 0.36) => {
    const a = angOf(pts); let s = tube(pts, w, sleeve);
    if (cuff) { const e = pts[pts.length - 1], s0 = [e[0] - Math.cos(a) * 0.16, e[1] - Math.sin(a) * 0.16]; s += line([s0, e], cuff, w); }
    return g(cls, s + hand(pts[pts.length - 1], kind, a));
  };
  const arm = (side, pose, sleeve, kind = 'fist', cuff = null) => armFrom(armPts(side, pose), sleeve, kind, cuff, 'arm-' + side, 0.38);
  const shadow = (w = 1.15) => g('shadow', ell(0, -0.04, w, 0.16, '#000', 0, '', 'opacity="0.2"'));
  const legs = (pants = C.pants, shoe = C.shoe) => g('legs',
    rect(-0.5, -1.0, 0.4, 0.92, 0.06, pants) + rect(0.1, -1.0, 0.4, 0.92, 0.06, pants) +
    path('M-0.56,-0.06 Q-0.56,-0.24 -0.3,-0.24 Q-0.05,-0.24 -0.05,-0.06 Z', shoe) + path('M0.05,-0.06 Q0.05,-0.24 0.3,-0.24 Q0.56,-0.24 0.56,-0.06 Z', shoe) +
    line([[-0.42, -0.2], [-0.24, -0.21]], '#3A2C24', 0.025) + line([[0.2, -0.21], [0.38, -0.2]], '#3A2C24', 0.025));
  const torso = (fill, w = 0.86, y0 = -2.5, y1 = -0.85, r = 0.36) =>
    path(`M${-w},${n(y0 + r)} Q${-w},${y0} ${n(-w + r)},${y0} L${n(w - r)},${y0} Q${w},${y0} ${w},${n(y0 + r)} L${w},${n(y1 - 0.06)} Q${w},${y1} ${n(w - 0.06)},${y1} L${n(-w + 0.06)},${y1} Q${-w},${y1} ${-w},${n(y1 - 0.06)} Z`, fill);
  // mảng tối phía khuất sáng (side = +1 phải, -1 trái)
  const sideShade = (color, w, y0, y1, k, side = 1, r = 0.36) => {
    const s = side, xe = s * w, xi = s * (w - k);
    return path(`M${n(xi)},${n(y0)} L${n(s * (w - r))},${n(y0)} Q${n(xe)},${n(y0)} ${n(xe)},${n(y0 + r)} L${n(xe)},${n(y1)} L${n(xi)},${n(y1)} Z`, color, 0, '', 'opacity="0.7"');
  };
  const neckShadow = (y = -2.5, rx = 0.56) => ell(0, y + 0.02, rx, 0.13, '#000', 0, '', 'opacity="0.22"');
  const collar = (fill, w = 0.42, y0 = -2.62, h = 0.24) => rect(-w, y0, 2 * w, h, 0.08, fill, LW * 0.9);
  const shadeSide = light => light === 'right' ? -1 : 1;

  // ======================================================================
  // NGƯỜI DẪN "NHÂN" (đo trên khung hình gốc: tóc cao 1,35R, rộng 1,17R; thân thẳng rộng 0,9R)
  // ======================================================================
  const HOST_HAIR_OUT = [[-1.04, 0.1], [-1.18, -0.32], [-1.12, -0.76], [-0.84, -1.1], [-0.43, -1.31], [0.02, -1.36], [0.47, -1.3], [0.85, -1.08], [1.11, -0.75], [1.16, -0.32], [1.03, 0.06]];
  const HOST_HAIR_BANG = [[0.68, -0.04], [0.34, -0.08], [0.0, -0.1], [-0.34, -0.08], [-0.68, -0.04], [-1.04, 0.1]];
  const hostHair = light => {
    const L = light === 'right' ? 1 : -1;                // phía có ánh sáng
    let s = path(lobed(HOST_HAIR_OUT, HOST_HAIR_BANG, [0, -0.45], 0.36, 0.17), C.hair);
    s += path(`M-0.78,${n(HY - 0.72)} Q-0.7,${n(HY - 1.12)} 0,${n(HY - 1.18)} Q0.7,${n(HY - 1.12)} 0.78,${n(HY - 0.72)} Q0,${n(HY - 0.92)} -0.78,${n(HY - 0.72)} Z`, C.hairSheen, 0);
    s += [[-0.54, -0.8], [0.02, -0.9], [0.56, -0.8]].map(([x, y]) => path(`M${n(x - 0.17)},${n(HY + y + 0.05)} Q${n(x)},${n(HY + y - 0.11)} ${n(x + 0.17)},${n(HY + y + 0.05)}`, 'none', 0.036, C.hairArc)).join('');
    s += [[-0.82, -0.38], [0.82, -0.4]].map(([x, y]) => path(`M${n(x - 0.12)},${n(HY + y + 0.04)} Q${n(x)},${n(HY + y - 0.07)} ${n(x + 0.12)},${n(HY + y + 0.04)}`, 'none', 0.028, C.hairArc, 'opacity="0.7"')).join('');
    s += path(`M${n(L * 0.06)},${n(HY - 1.23)} Q${n(L * 0.74)},${n(HY - 1.18)} ${n(L * 0.98)},${n(HY - 0.78)} Q${n(L * 1.1)},${n(HY - 0.5)} ${n(L * 1.06)},${n(HY - 0.3)}`, 'none', 0.046, C.hairRim);
    return g('hair', s);
  };
  const HOST_POSE = {
    point:      { f: [[0.62, -2.18], [0.95, -2.28], [1.2, -2.55]], b: null },
    point_left: { b: [[-0.62, -2.18], [-0.95, -2.28], [-1.2, -2.55]], f: null },
    wave:       { f: [[0.62, -2.25], [1.02, -2.42], [1.15, -2.98]], b: null, kf: 'open' },
    surprised:  { f: [[0.62, -2.25], [1.0, -2.36], [1.18, -2.86]], b: [[-0.62, -2.25], [-1.0, -2.36], [-1.18, -2.86]], kf: 'open', kb: 'open' },
    explain:    { f: [[0.62, -2.2], [0.98, -1.98], [1.38, -2.12]], b: null, kf: 'open' },
    think:      { f: [[0.6, -2.15], [0.98, -1.95], [0.45, -2.42]], b: null },
    cheer:      { f: [[0.62, -2.3], [1.08, -2.75], [1.22, -3.35]], b: [[-0.62, -2.3], [-1.08, -2.75], [-1.22, -3.35]], kf: 'open', kb: 'open' },
    stand:      { f: null, b: null }
  };
  const HOST_REST = { f: [[0.74, -2.3], [0.95, -1.85], [0.98, -1.45]], b: [[-0.74, -2.3], [-0.95, -1.85], [-0.98, -1.45]] };
  const hostBody = (light, medal) => {
    const sh = shadeSide(light), ms = medal || -1;
    const W = 0.9, Y0 = -2.55, Y1 = -0.78, Rr = 0.26;
    let s = torso(C.coat, W, Y0, Y1, Rr);
    s += sideShade(C.coatShade, W, Y0, Y1, 0.24, sh, Rr);
    s += sideShade(C.coatLit, W, Y0, Y1, 0.09, -sh, Rr).replace('opacity="0.7"', 'opacity="0.55"');
    s += [`M${n(-0.62)},-1.25 Q-0.55,-1.0 -0.6,-0.82`, `M0.62,-1.32 Q0.56,-1.05 0.6,-0.82`].map(d => path(d, 'none', 0.026, C.fold)).join('');
    s += rect(-0.23, Y0, 0.46, Y1 - Y0, 0, C.shirt, 0) + (sh > 0 ? rect(0, Y0, 0.23, Y1 - Y0, 0, C.shirtShade, 0) : rect(-0.23, Y0, 0.23, Y1 - Y0, 0, C.shirtShade, 0));
    s += line([[-0.23, Y0], [-0.23, Y1]], C.line, LW * 0.85) + line([[0.23, Y0], [0.23, Y1]], C.line, LW * 0.85);
    s += neckShadow(Y0, 0.6);
    // ve áo có khấc
    [-1, 1].forEach(x => {
      const P = [[0.23, Y0], [0.6, -2.48], [0.48, -2.34], [0.68, -2.25], [0.23, -1.72]].map(([a, b]) => [a * x, b]);
      s += poly(P, C.lapel, LW * 0.85) + line([[0.6 * x, -2.44], [0.5 * x, -2.36]], C.lapelHi, 0.03) + line([[0.64 * x, -2.22], [0.3 * x, -1.8]], C.lapelHi, 0.03);
    });
    s += line([[ms * 0.76, -1.95], [ms * 0.76, Y1 + 0.03]], C.gold, 0.04);
    s += circ(ms * 0.5, -1.72, 0.15, C.medal, LW * 0.85) + circ(ms * 0.5, -1.72, 0.07, C.medalIn, LW * 0.5) + path(`M${n(ms * 0.5 - 0.09)},-1.79 Q${n(ms * 0.5 - 0.05)},-1.85 ${n(ms * 0.5 + 0.01)},-1.85`, 'none', 0.025, '#FFE7A8');
    s += [-1.5, -1.18].map(y => circ(-ms * 0.5, y, 0.065, C.gold, LW * 0.6) + circ(-ms * 0.5 - 0.02, y - 0.02, 0.018, '#FFE7A8', 0)).join('');
    s += rect(-W, Y1 - 0.07, 2 * W, 0.07, 0, C.coatShade, 0, '', 'opacity="0.6"');
    return g('body', s);
  };
  const stickProp = (handPt, target) => {
    const dx = target[0] - handPt[0], dy = target[1] - handPt[1], L = Math.hypot(dx, dy) || 1;
    const back = [handPt[0] - dx / L * 0.28, handPt[1] - dy / L * 0.28];
    return g('prop', line([back, target], C.stick, 0.046) + line([back, target], '#7A5236', 0.012, 'opacity="0.6"') +
      circ(target[0], target[1], 0.092, C.stickTip, LW * 0.6) + circ(target[0] + 0.025, target[1] - 0.03, 0.025, '#F2A08F', 0));
  };
  const HOST_FACE = { eyeY: 0.18, dx: 0.31, mouthY: 0.46, browY: 0.06, browW: 1.1, blush: 0.75, fxTop: 1.35 };
  function host(o = {}) {
    const pose = o.pose || 'point', expr = o.expr || 'neutral', light = o.light || 'left';
    const P = HOST_POSE[pose] || HOST_POSE.stand;
    const fArm = o.armF || P.f || HOST_REST.f, bArm = o.armB || P.b || HOST_REST.b;
    let s = shadow(1.05) + legs();
    s += hostBody(light, o.medal);
    s += head(expr, Object.assign({ light }, HOST_FACE), hostHair(light));
    const tgtF = o.point || [fArm[2][0] + 1.3, fArm[2][1] - 1.05];
    const tgtB = o.point || [bArm[2][0] - 1.3, bArm[2][1] - 1.05];
    if (pose === 'point') s += stickProp(fArm[2], tgtF);
    if (pose === 'point_left') s += stickProp(bArm[2], tgtB);
    s += armFrom(bArm, C.coat, o.kB || P.kb || 'fist', C.coatShade, 'arm-b', 0.34);
    s += armFrom(fArm, C.coat, o.kF || P.kf || 'fist', C.coatShade, 'arm-f', 0.34);
    return g('nv host', s);
  }
  function badge(o = {}) {
    const id = 'bls-clip-' + (++UID), r = 1.7, cy = HY + 0.55;
    const inner = (o.who === 'hoang' ? hoang : host)({ pose: o.pose || 'wave', expr: o.expr || 'happy', light: o.light }).replace(/<g class="shadow"[^]*?<\/g>/, '');
    let s = `<defs><clipPath id="${id}"><circle cx="0" cy="${n(cy)}" r="${n(r - 0.12)}"/></clipPath></defs>`;
    s += circ(0, cy, r + 0.05, C.line, 0) + circ(0, cy, r, '#E3BD63', 0) + circ(0, cy, r - 0.12, '#FFF3D6', LW * 0.7);
    s += `<g clip-path="url(#${id})"><g transform="translate(0 -0.28) scale(0.85)">${inner}</g></g>` + circ(0, cy, r - 0.12, 'none', LW * 0.7);
    s += path(`M${n(-r * 0.62)},${n(cy - r * 0.68)} Q${n(-r * 0.2)},${n(cy - r * 0.98)} ${n(r * 0.3)},${n(cy - r * 0.93)}`, 'none', 0.05, '#FFF6D8', 'opacity="0.7"');
    if (o.text) {
      const fs = 0.36, w = Math.max(1.6, o.text.length * fs * 0.62 + 0.5), y = cy - r - 0.62;
      s += rect(-w / 2, y - 0.3, w, 0.6, 0.12, '#FCF8F3', LW);
      s += `<text x="0" y="${n(y + 0.13)}" text-anchor="middle" font-family="'Be Vietnam Pro','Segoe UI',Arial,sans-serif" font-weight="800" font-size="${fs}" fill="#7A2418">${o.text}</text>`;
    }
    return g('nv badge', s);
  }


  // ======================================================================
  // "HOÀNG" – người đăng video (đồng hành với Nhân). Tóc ngắn vuốt dựng phía trước, hai bên cạo ngắn,
  // sơ mi đen cổ bẻ, dây chuyền bạc. Dùng chung mặt, tay, chân với Nhân.
  //   BLS.hoang({pose, expr, light, phone})   pose như người dẫn + 'cheer'; phone: true = cầm điện thoại tay trước
  // ======================================================================
  const HG = { shirt: '#26211F', shirtShade: '#151211', shirtLit: '#3A3330', stitch: '#4A403B', chain: '#C9CDD2', fade: '#6B625C', phone: '#2B3440', screen: '#7FD3E8' };
  const hoangHair = light => {
    const L = light === 'right' ? 1 : -1;
    // tóc mai ngắn, cạo sát (xám mờ)
    let s = [-1, 1].map(k => path(`M${n(k * 0.99)},${n(HY - 0.34)} Q${n(k * 1.02)},${n(HY - 0.12)} ${n(k * 0.97)},${n(HY + 0.08)} L${n(k * 0.88)},${n(HY + 0.02)} Q${n(k * 0.9)},${n(HY - 0.16)} ${n(k * 0.86)},${n(HY - 0.36)} Z`, HG.fade, 0, '', 'opacity="0.8"')).join('');
    // khối tóc: ôm đầu, chỏm vuốt dựng xéo phải, mép mái lượn chéo
    const top = qpath(hp([[-0.99, -0.3], [-1.08, -0.78, -0.86, -1.1], [-0.72, -1.34, -0.42, -1.28], [-0.26, -1.5, 0.02, -1.4], [0.2, -1.56, 0.44, -1.42],
      [0.7, -1.46, 0.8, -1.24], [1.02, -1.16, 1.02, -0.84], [1.08, -0.54, 0.99, -0.3], [0.84, -0.46, 0.66, -0.5], [0.32, -0.66, -0.06, -0.58], [-0.46, -0.52, -0.72, -0.36], [-0.86, -0.28, -0.99, -0.3]]));
    s += path(top, C.hair);
    s += path(qpath(hp([[-0.62, -1.1], [-0.24, -1.36, 0.3, -1.34], [0.66, -1.28, 0.8, -1.02], [0.3, -1.12, -0.62, -1.1]])), C.hairSheen, 0);
    s += [[[-0.62, -0.5], [-0.5, -0.86, -0.28, -1.22]], [[-0.18, -0.62], [0.0, -0.98, 0.18, -1.36]], [[0.26, -0.66], [0.46, -0.96, 0.6, -1.3]], [[0.66, -0.56], [0.86, -0.8, 0.9, -1.06]]]
      .map(pp => path(qpath(hp(pp), false), 'none', 0.034, C.hairArc)).join('');
    return g('hair', s);
  };
  // tóc dựng rối (theo ảnh 17/12/2026): chỏm tóc nhọn dựng lên, mái ngắn lòa xòa, hai bên cạo
  const hoangHairDung = () => {
    let s = [-1, 1].map(k => path(`M${n(k * 0.99)},${n(HY - 0.36)} Q${n(k * 1.03)},${n(HY - 0.12)} ${n(k * 0.97)},${n(HY + 0.06)} L${n(k * 0.88)},${n(HY + 0.0)} Q${n(k * 0.9)},${n(HY - 0.18)} ${n(k * 0.86)},${n(HY - 0.38)} Z`, HG.fade, 0, '', 'opacity="0.8"')).join('');
    const out = [[-0.99, -0.3], [-1.06, -0.7], [-1.12, -0.98], [-0.94, -1.0], [-0.96, -1.3], [-0.74, -1.24], [-0.66, -1.56], [-0.46, -1.38], [-0.3, -1.66],
      [-0.14, -1.44], [0.04, -1.7], [0.18, -1.46], [0.38, -1.66], [0.5, -1.4], [0.72, -1.52], [0.76, -1.22], [0.98, -1.2], [0.96, -0.96], [1.1, -0.86], [1.0, -0.3],
      [0.84, -0.4], [0.7, -0.58], [0.56, -0.44], [0.4, -0.62], [0.16, -0.6], [0.02, -0.46], [-0.12, -0.62], [-0.4, -0.6], [-0.52, -0.46], [-0.7, -0.52], [-0.86, -0.3]];
    s += poly(hp(out), C.hair);
    s += poly(hp([[-0.56, -1.02], [-0.44, -1.3], [-0.26, -1.18], [-0.12, -1.38], [0.04, -1.2], [0.22, -1.38], [0.36, -1.16], [0.56, -1.24], [0.56, -0.98], [0.0, -1.0]]), C.hairSheen, 0);
    s += [[[-0.7, -0.56], [-0.72, -0.9], [-0.84, -1.18]], [[-0.42, -0.64], [-0.4, -1.0], [-0.5, -1.32]], [[-0.1, -0.66], [-0.1, -1.06], [-0.2, -1.4]],
      [[0.22, -0.66], [0.26, -1.06], [0.3, -1.42]], [[0.54, -0.62], [0.6, -0.98], [0.66, -1.28]], [[0.84, -0.5], [0.92, -0.74], [0.96, -0.98]]]
      .map(pp => path(qpath(hp([pp[0], [pp[1][0], pp[1][1], pp[2][0], pp[2][1]]]), false), 'none', 0.032, C.hairArc)).join('');
    return g('hair', s);
  };
  const hoangEars = light => g('ears', [-1, 1].map(k => ell(k * 1.0, HY + 0.18, 0.14, 0.2, k * (light === 'right' ? 1 : -1) > 0 ? C.faceShade : C.face, LW * 0.9) +
    path(`M${n(k * 1.03)},${n(HY + 0.08)} Q${n(k * 1.08)},${n(HY + 0.18)} ${n(k * 1.02)},${n(HY + 0.28)}`, 'none', 0.025, '#BDB7AF')).join(''));
  // áo thun trắng viền cổ đỏ (ảnh 17/12/2026)
  const TEE = { shirt: '#F4F1EC', shirtShade: '#D8D3CB', shirtLit: '#FFFFFF', rib: '#B8352F' };
  const hoangTee = light => {
    const sh = shadeSide(light);
    const W = 0.9, Y0 = -2.55, Y1 = -0.78, Rr = 0.26;
    let s = torso(TEE.shirt, W, Y0, Y1, Rr);
    s += sideShade(TEE.shirtShade, W, Y0, Y1, 0.24, sh, Rr);
    s += neckShadow(Y0, 0.6);
    s += path(`M-0.46,${Y0} Q0,-2.0 0.46,${Y0} L0.32,${Y0} Q0,-2.16 -0.32,${Y0} Z`, TEE.rib, LW * 0.8);
    s += path(`M-0.32,${Y0} Q0,-2.16 0.32,${Y0} Z`, C.face, 0) + neckShadow(Y0, 0.5);
    s += [`M-0.62,-1.25 Q-0.55,-1.0 -0.6,-0.82`, `M0.62,-1.32 Q0.56,-1.05 0.6,-0.82`].map(d => path(d, 'none', 0.022, '#BDB5AA')).join('');
    return g('body', s);
  };
  const hoangBody = light => {
    const sh = shadeSide(light);
    const W = 0.9, Y0 = -2.55, Y1 = -0.78, Rr = 0.26;
    let s = torso(HG.shirt, W, Y0, Y1, Rr);
    s += sideShade(HG.shirtShade, W, Y0, Y1, 0.24, sh, Rr);
    s += sideShade(HG.shirtLit, W, Y0, Y1, 0.09, -sh, Rr).replace('opacity="0.7"', 'opacity="0.55"');
    // cổ chữ V hở, da
    s += poly([[-0.24, Y0], [0.24, Y0], [0, -2.05]], C.face, LW * 0.85);
    s += path(`M-0.2,${Y0 + 0.02} Q0,-2.18 0.2,${Y0 + 0.02}`, 'none', 0.03, HG.chain);    // dây chuyền
    s += neckShadow(Y0, 0.6);
    // cổ bẻ
    [-1, 1].forEach(x => {
      const P = [[0.2, Y0 - 0.02], [0.62, -2.52], [0.5, -2.2], [0.06, -2.02]].map(([a, b]) => [a * x, b]);
      s += poly(P, HG.shirtLit, LW * 0.85) + line([[0.5 * x, -2.44], [0.26 * x, -2.14]], HG.stitch, 0.025);
    });
    // nẹp và cúc
    s += line([[0, -2.02], [0, Y1]], HG.stitch, 0.03);
    s += [-1.72, -1.36, -1.0].map(y => circ(0.06, y, 0.04, '#5A504A', LW * 0.4)).join('');
    s += [`M-0.62,-1.25 Q-0.55,-1.0 -0.6,-0.82`, `M0.62,-1.32 Q0.56,-1.05 0.6,-0.82`].map(d => path(d, 'none', 0.026, '#0C0A09')).join('');
    s += rect(-W, Y1 - 0.07, 2 * W, 0.07, 0, HG.shirtShade, 0, '', 'opacity="0.6"');
    return g('body', s);
  };
  const phoneProp = (pt, ang) => {
    const [x, y] = pt;
    return g('prop', `<g transform="translate(${n(x + 0.05)} ${n(y - 0.32)}) rotate(${n(ang)})">` + rect(-0.17, -0.3, 0.34, 0.6, 0.06, HG.phone, LW * 0.8) +
      rect(-0.13, -0.25, 0.26, 0.5, 0.03, HG.screen, 0) + path('M-0.04,-0.06 L0.07,0 L-0.04,0.06 Z', '#fff', 0) + '</g>');
  };
  function hoang(o = {}) {
    const pose = o.pose || 'wave', expr = o.expr || 'smile', light = o.light || 'left';
    const P = HOST_POSE[pose] || HOST_POSE.stand;
    let fArm = o.armF || P.f || HOST_REST.f; const bArm = o.armB || P.b || HOST_REST.b;
    if (o.phone && !P.f) fArm = [[0.62, -2.2], [0.98, -1.9], [0.62, -2.05]];
    const tee = o.ao === 'thun';   // ao: 'den' (sơ mi đen, mặc định) | 'thun' (áo thun trắng viền cổ đỏ)
    let s = shadow(1.05) + legs('#2E3440', C.shoe);
    // tay cộc: cánh tay da + ống tay áo (vẽ dưới thân để vai liền với áo), bàn tay vẽ sau cùng
    const sleeve = pts => {
      const a = pts[0], b = pts[1], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, vx = -uy, vy = ux;
      const a0 = [a[0] - ux * 0.12, a[1] - uy * 0.12], e = [a[0] + ux * Math.min(0.5, d * 0.75), a[1] + uy * Math.min(0.5, d * 0.75)], w = 0.24;
      return poly([[a0[0] + vx * w, a0[1] + vy * w], [e[0] + vx * w, e[1] + vy * w], [e[0] - vx * w, e[1] - vy * w], [a0[0] - vx * w, a0[1] - vy * w]], tee ? TEE.shirt : HG.shirt, LW * 0.9) +
        line([[e[0] + vx * w * 0.9 - ux * 0.07, e[1] + vy * w * 0.9 - uy * 0.07], [e[0] - vx * w * 0.9 - ux * 0.07, e[1] - vy * w * 0.9 - uy * 0.07]], tee ? TEE.shirtShade : HG.shirtLit, 0.05);
    };
    const kb = o.kB || P.kb || 'fist', kf = o.kF || P.kf || 'fist';
    s += g('arm-b', tube(bArm, 0.3, C.hand) + sleeve(bArm)) + g('arm-f', tube(fArm, 0.3, C.hand) + sleeve(fArm));
    s += tee ? hoangTee(light) : hoangBody(light);
    const cu = o.toc !== 'dung';   // mặc định kiểu 15/12 (tóc vuốt); toc: 'dung' = bản thử 17/12 (tóc dựng, mắt một mí, có tai), chủ kênh không chọn
    if (!cu) s += hoangEars(light);
    s += head(expr, Object.assign({ light }, HOST_FACE, { fxTop: cu ? 1.6 : 1.75 }, cu ? {} : { eyeMap: { dot: 'narrow' }, eyeY: 0.2 }), cu ? hoangHair(light) : hoangHairDung());
    s += hand(bArm[2], kb, angOf(bArm)) + hand(fArm[2], kf, angOf(fArm));
    if (o.phone) s += phoneProp(fArm[2], P.f ? 8 : -6);
    return g('nv hoang', s);
  }
  // ======================================================================
  // TRẦN THỦ ĐỘ
  // ======================================================================
  const ttdHat = () => g('hat',
    path(qpath(hp([[-1.02, -0.42], [-0.94, -1.62], [-0.16, -1.62], [0, -1.86], [0.16, -1.62], [0.94, -1.62], [1.02, -0.42]])), C.black) +
    path(qpath(hp([[0.5, -1.6], [0.92, -1.6], [0.99, -0.46], [0.6, -0.46]])), C.black2, 0) +
    line([[-0.7, HY - 1.5], [-0.72, HY - 0.85]], '#4A3E3C', 0.04) +
    rect(-1.03, HY - 0.72, 2.06, 0.18, 0.03, C.ep, LW * 0.85) + line([[-0.95, HY - 0.67], [0.95, HY - 0.67]], C.epHi, 0.025) +
    rect(-0.18, HY - 1.48, 0.36, 0.22, 0.04, C.ep, LW * 0.75) + line([[-0.11, HY - 1.42], [0.09, HY - 1.42]], C.epHi, 0.025));
  const mustacheBar = (y, color) => path(qpath(hp([[-0.34, y + 0.06], [-0.3, y - 0.08, -0.12, y - 0.07], [0, y - 0.03], [0.12, y - 0.07, 0.3, y - 0.08], [0.34, y + 0.06], [0.2, y + 0.04, 0.08, y + 0.05], [0, y + 0.08, -0.08, y + 0.05], [-0.2, y + 0.04, -0.34, y + 0.06]])), color, LW * 0.8);
  function tran_thu_do(o = {}) {
    const v = o.variant || 'normal', pose = o.pose || (v === 'old_1258' ? 'raise_sword' : 'hand_on_hilt'), light = o.light || 'left';
    if (v === 'silhouette') {
      const base = tran_thu_do({ variant: 'normal', pose, expr: 'stern' }).replace(/<g class="shadow"[^]*?<\/g>/, '');
      return g('nv tran-thu-do silhouette', toSilhouette(base).replace(/(<g class="hat")/, g('eyes2', EYE.glow(-0.32, HY + 0.17) + EYE.glow(0.32, HY + 0.17)) + '$1'));
    }
    const robe = v === 'old_1258' ? C.armor : C.black, sh = shadeSide(light);
    let s = shadow(1.25);
    s += g('cape', path('M-0.9,-2.4 Q-1.35,-1.3 -1.2,-0.28 L1.55,-0.2 Q1.6,-1.4 0.9,-2.4 Z', C.cape) + path('M0.9,-2.35 Q1.5,-1.4 1.48,-0.26 L1.12,-0.26 Q1.12,-1.35 0.7,-2.35 Z', C.cape2, 0, '', 'opacity="0.6"') +
      path('M-0.95,-1.6 Q-1.1,-1.0 -1.08,-0.35', 'none', 0.026, '#2E1110'));
    s += legs('#1A1210', '#0F0A08');
    s += arm('b', pose, robe);
    let b = torso(robe, 0.88, -2.5, -0.78);
    b += sideShade(C.black2, 0.88, -2.5, -0.78, 0.3, sh);
    b += neckShadow(-2.5, 0.55);
    if (v === 'old_1258') b += [-2.05, -1.75, -1.45].map(y => line([[-0.84, y], [0.84, y]], C.armor2, 0.05)).join('');
    else b += tube([[-0.55, -2.46], [0, -1.58]], 0.1, C.red, LW * 0.75) + tube([[0.55, -2.46], [0, -1.58]], 0.1, C.red, LW * 0.75);
    b += rect(-0.88, -1.5, 1.76, 0.2, 0.02, C.red, LW * 0.8) + rect(-0.16, -1.53, 0.32, 0.26, 0.04, C.ep, LW * 0.75) + line([[-0.09, -1.47], [0.07, -1.47]], C.epHi, 0.025);
    b += rect(-0.88, -1.0, 1.76, 0.12, 0, C.red, LW * 0.7);
    b += [[-1.02, -0.92], [0.56, 0.66]].map(([x0, x1]) => rect(x0, -2.56, 0.46, 0.3, 0.1, C.ep, LW * 0.85) + rect(x1, -2.49, 0.26, 0.12, 0.05, C.epHi, 0)).join('');
    s += g('body', b);
    if (pose === 'raise_sword') { const h = armPts('f', pose)[2]; s += g('prop', tube([[h[0], h[1] + 0.12], [h[0] + 0.04, h[1] - 1.85]], 0.13, C.blade, LW * 0.7) + line([[h[0] + 0.02, h[1] - 0.3], [h[0] + 0.04, h[1] - 1.6]], '#FFFFFF', 0.025) + tube([[h[0] - 0.24, h[1] - 0.12], [h[0] + 0.24, h[1] - 0.12]], 0.08, C.ep, LW * 0.6)); }
    else s += g('prop', tube([[0.28, -1.28], [1.32, -0.5]], 0.12, '#5A3A26', LW * 0.7) + tube([[0.06, -1.44], [0.42, -1.18]], 0.11, '#EDE6DA', LW * 0.7));
    const old = v === 'old_1258';
    const hat = old ? g('hair', path(qpath(hp([[-1.0, -0.22], [-1.2, -0.72], [-0.88, -0.8], [-1.0, -1.25], [-0.52, -1.08], [-0.42, -1.52], [-0.06, -1.18], [0.24, -1.58], [0.4, -1.12], [0.86, -1.32], [0.8, -0.88], [1.2, -0.78], [1.0, -0.22], [0.6, -0.58, 0, -0.56], [-0.6, -0.58, -1.0, -0.22]])), C.white)) : ttdHat();
    const extra = v === 'dark' ? band(0, HY, 1, -0.02, 0.34, C.mask) : '';
    let hd = head(o.expr || 'stern', { light, eyeY: 0.17, dx: 0.32, mouthY: 0.66, browY: -0.04, browW: 1.7, blush: 0, fxTop: 1.7 }, hat, mustacheBar(0.46, old ? C.white : C.ink), extra);
    if (v === 'dark') hd = hd.replace(/<g class="eyes"[^]*?<\/g>/, g('eyes', EYE.glow(-0.32, HY + 0.17) + EYE.glow(0.32, HY + 0.17)));
    s += hd;
    s += arm('f', pose, robe, pose === 'point_finger' ? 'finger' : 'fist');
    return g('nv tran-thu-do ' + v, s);
  }

  // ======================================================================
  // GIA LONG + NGUYỄN ÁNH TRẺ
  // ======================================================================
  const glHelmet = () => g('hat',
    path(qpath(hp([[-0.94, -0.66], [-1.0, -1.5, 0, -1.56], [1.0, -1.5, 0.94, -0.66]])), C.helm) +
    path(qpath(hp([[0.12, -1.54], [0.9, -1.42, 0.92, -0.68], [0.56, -0.68], [0.58, -1.28, 0.12, -1.54]])), C.helmShade, 0, '', 'opacity="0.6"') +
    path(`M-0.62,${n(HY - 1.12)} Q-0.5,${n(HY - 1.38)} -0.2,${n(HY - 1.46)}`, 'none', 0.08, C.helmHi) +
    circ(0, HY - 1.66, 0.15, C.helm, LW * 0.85) + circ(-0.04, HY - 1.7, 0.05, C.helmHi, 0) +
    rect(-0.98, HY - 0.8, 1.96, 0.26, 0.04, C.band, LW * 0.9) + rect(-0.98, HY - 0.62, 1.96, 0.08, 0, C.bandD, 0) + line([[-0.9, HY - 0.74], [0.5, HY - 0.74]], '#D2553F', 0.025) +
    path(qpath(hp([[-1.3, -0.62], [-1.15, -0.5, -0.95, -0.54], [0.95, -0.54], [1.15, -0.5, 1.3, -0.62], [1.28, -0.44], [1.1, -0.36, 0.95, -0.42], [-0.95, -0.42], [-1.1, -0.36, -1.28, -0.44]])), C.helm, LW * 0.85));
  const mustacheCurl = (y, color) => path(qpath(hp([[-0.5, y - 0.02], [-0.46, y + 0.1, -0.3, y + 0.06], [-0.12, y + 0.04, 0, y - 0.02], [0.12, y + 0.04, 0.3, y + 0.06], [0.46, y + 0.1, 0.5, y - 0.02], [0.36, y + 0.0, 0.24, y - 0.08], [0.1, y - 0.14, 0, y - 0.08], [-0.1, y - 0.14, -0.24, y - 0.08], [-0.36, y + 0.0, -0.5, y - 0.02]])), color, LW * 0.8);
  const goatee = (y, color) => path(qpath(hp([[-0.14, y], [0, y - 0.04, 0.14, y], [0.1, y + 0.2, 0.03, y + 0.42], [0, y + 0.45, -0.03, y + 0.42], [-0.1, y + 0.2, -0.14, y]])), color, LW * 0.8) +
    line([[0.0, HY + y + 0.08], [0.0, HY + y + 0.3]], '#8A6A44', 0.02);
  const frog = y => rect(-0.16, y - 0.035, 0.32, 0.07, 0.035, '#E8C278', LW * 0.5) + circ(0, y, 0.055, '#F0D592', LW * 0.5);
  const robeFolds = w => [
    `M${n(-w + 0.18)},-2.05 Q${n(-w + 0.32)},-1.75 ${n(-w + 0.2)},-1.45`, `M${n(-w + 0.22)},-1.3 Q${n(-w + 0.36)},-1.05 ${n(-w + 0.24)},-0.82`,
    `M${n(w - 0.2)},-1.95 Q${n(w - 0.34)},-1.62 ${n(w - 0.22)},-1.3`, `M-0.3,-1.15 Q-0.45,-1.0 -0.62,-1.02`
  ].map(d => path(d, 'none', 0.028, C.robeFold)).join('');
  function gia_long(o = {}) {
    const pose = o.pose || 'point_finger', light = o.light || 'left', sh = shadeSide(light);
    let expr = o.expr || 'stern'; if (expr === 'shout') expr = 'shout_shut';
    let s = shadow(1.3);
    if (o.cape) s += g('cape', path('M-0.95,-2.4 Q-1.5,-1.3 -1.35,-0.25 L1.5,-0.2 Q1.6,-1.4 0.95,-2.4 Z', C.capeRed));
    s += legs(C.mossD, C.shoe);
    s += arm('b', pose, C.robe, 'open', C.robeShade);
    let b = torso(C.robe, 1.0, -2.5, -0.62, 0.42);
    b += sideShade(C.robeShade, 1.0, -2.5, -0.62, 0.36, sh, 0.42);
    b += sideShade(C.robeHi, 1.0, -2.5, -0.62, 0.36, -sh, 0.42).replace('opacity="0.7"', 'opacity="0.45"');
    b += robeFolds(1.0);
    b += rect(-1.0, -0.98, 2.0, 0.36, 0.04, C.moss, LW * 0.85) + line([[-0.6, -0.9], [-0.55, -0.66]], C.mossD, 0.025) + line([[0.4, -0.9], [0.45, -0.66]], C.mossD, 0.025);
    b += [-2.12, -1.8, -1.48, -1.16].map(frog).join('');
    b += circ(0.5, -1.82, 0.24, 'none', 0.025, '#F0D592', 'opacity="0.8"') + circ(0.5, -1.82, 0.13, 'none', 0.025, '#F0D592', 'opacity="0.8"') + circ(0.5, -1.82, 0.04, '#F0D592', 0, '', 'opacity="0.8"');
    b += neckShadow(-2.46, 0.5) + collar(C.robeShade, 0.45, -2.66, 0.24);
    s += g('body', b);
    if (pose === 'raise_sword') {
      const q = armPts('f', pose)[2];
      s += g('prop', path(`M${n(q[0] - 0.05)},${n(q[1] + 0.05)} Q${n(q[0] - 0.85)},${n(q[1] - 0.9)} ${n(q[0] - 0.2)},${n(q[1] - 2.0)} Q${n(q[0] - 0.42)},${n(q[1] - 0.95)} ${n(q[0] + 0.12)},${n(q[1] - 0.02)} Z`, C.blade, LW * 0.7) +
        path(`M${n(q[0] - 0.25)},${n(q[1] - 0.6)} Q${n(q[0] - 0.4)},${n(q[1] - 1.2)} ${n(q[0] - 0.22)},${n(q[1] - 1.7)}`, 'none', 0.025, '#FFFFFF'));
    }
    s += head(expr, { light, eyeY: 0.2, dx: 0.32, mouthY: 0.64, browY: -0.02, browW: 1.6, browColor: '#2A1A10', blush: 0, fxTop: 1.8 }, glHelmet(), mustacheCurl(0.5, C.beard) + goatee(0.66, C.beard));
    s += arm('f', pose, C.robe, pose === 'point_finger' ? 'open' : 'fist', C.robeShade);
    return g('nv gia-long', s);
  }
  function nguyen_anh_young(o = {}) {
    const pose = o.pose || 'point_finger', light = o.light || 'left', sh = shadeSide(light);
    let s = shadow(1.15) + legs('#4A3424', C.shoe);
    s += arm('b', pose, C.anhRobe, 'fist', C.anhShade);
    let b = torso(C.anhRobe, 0.9, -2.5, -0.66, 0.4);
    b += sideShade(C.anhShade, 0.9, -2.5, -0.66, 0.34, sh, 0.4);
    b += robeFolds(0.9);
    b += tube([[-0.62, -2.4], [0.78, -1.0]], 0.05, C.strap, LW * 0.5);
    b += rect(-0.9, -1.0, 1.8, 0.2, 0.02, C.strap, LW * 0.75);
    b += neckShadow(-2.46, 0.48) + collar(C.anhShade, 0.42, -2.64, 0.22);
    s += g('body', b);
    const hair = g('hair',
      path(qpath(hp([[-1.03, 0.05], [-1.12, -1.05, 0, -1.08], [1.12, -1.05, 1.03, 0.05], [0.96, -0.32, 0.6, -0.42], [0, -0.46], [-0.6, -0.42], [-0.96, -0.32, -1.03, 0.05]])), C.anhHair) +
      path(`M-0.6,${n(HY - 0.8)} Q-0.2,${n(HY - 1.0)} 0.3,${n(HY - 0.92)}`, 'none', 0.05, C.anhHairHi) +
      ell(0, HY - 1.2, 0.3, 0.26, C.anhHair, LW) + path(`M-0.1,${n(HY - 1.34)} Q0.05,${n(HY - 1.42)} 0.16,${n(HY - 1.3)}`, 'none', 0.04, C.anhHairHi) +
      line([[0.12, HY - 1.32], [0.5, HY - 1.48]], C.line, 0.04) +
      path(qpath(hp([[-1.02, -0.46], [0, -0.78, 1.02, -0.46], [1.03, -0.3], [0, -0.62, -1.03, -0.3]])), C.anhBand, LW * 0.8));
    s += head(o.expr || 'worried', { light, eyeY: 0.22, dx: 0.32, mouthY: 0.6, browY: 0.0, browW: 1.3, browColor: C.anhHair, blush: 0.45, fxTop: 1.5 }, hair);
    s += arm('f', pose, C.anhRobe, pose === 'point_finger' ? 'finger' : 'fist', C.anhShade);
    return g('nv nguyen-anh-young', s);
  }

  // ======================================================================
  // LÝ THƯỜNG KIỆT [ĐỀ XUẤT]
  // ======================================================================
  const ltkHelmet = () => g('hat',
    path(qpath(hp([[-0.16, -1.66], [-0.55, -2.2, -0.08, -2.48], [0.0, -2.16, 0.28, -2.4], [0.45, -1.98, 0.16, -1.66]])), C.plume) +
    path(`M-0.08,${n(HY - 1.8)} Q-0.2,${n(HY - 2.1)} -0.06,${n(HY - 2.3)}`, 'none', 0.03, '#D9503F') +
    path(qpath(hp([[-1.06, 0.12], [-1.06, -0.5], [-1.1, -1.6, 0, -1.66], [1.1, -1.6, 1.06, -0.5], [1.06, 0.12], [0.94, 0.24, 0.82, 0.1], [0.82, -0.42], [-0.82, -0.42], [-0.82, 0.1], [-0.94, 0.24, -1.06, 0.12]])), C.bronze) +
    path(qpath(hp([[0.14, -1.64], [0.98, -1.5, 1.04, -0.56], [0.62, -0.56], [0.6, -1.3, 0.14, -1.64]])), C.bronzeShade, 0, '', 'opacity="0.55"') +
    path(`M-0.7,${n(HY - 1.1)} Q-0.55,${n(HY - 1.42)} -0.2,${n(HY - 1.52)}`, 'none', 0.07, '#D8B26A') +
    rect(-1.08, HY - 0.62, 2.16, 0.2, 0.04, C.gold, LW * 0.8) + circ(0, HY - 1.7, 0.11, C.gold, LW * 0.7));
  function ly_thuong_kiet(o = {}) {
    const v = o.variant || 'main', pose = o.pose || 'point_finger', light = o.light || 'left', sh = shadeSide(light);
    if (v === 'silhouette') {
      const base = ly_thuong_kiet({ variant: 'main', pose, expr: 'calm' }).replace(/<g class="shadow"[^]*?<\/g>/, '');
      return g('nv ly-thuong-kiet silhouette', toSilhouette(base).replace(/(<g class="hat")/, g('eyes2', EYE.glow(-0.32, HY + 0.16) + EYE.glow(0.32, HY + 0.16)) + '$1'));
    }
    let s = shadow(1.3);
    s += g('cape', path('M-0.9,-2.4 Q-1.45,-1.3 -1.3,-0.26 L1.5,-0.2 Q1.55,-1.4 0.9,-2.4 Z', C.tealCape) + path('M-0.95,-1.5 Q-1.12,-0.9 -1.1,-0.32', 'none', 0.026, '#16293A'));
    s += legs('#2A2420', C.shoe);
    s += arm('b', pose, C.teal, 'fist', C.tealD);
    let b = torso(C.scale, 0.9, -2.5, -0.66, 0.4);
    for (let row = 0; row < 6; row++) for (let i = -4; i <= 4; i++) {
      const x = i * 0.24 + (row % 2) * 0.12, y = -2.2 + row * 0.22;
      if (Math.abs(x) < 0.78) b += path(`M${n(x - 0.12)},${n(y)} Q${n(x)},${n(y + 0.15)} ${n(x + 0.12)},${n(y)}`, 'none', 0.024, C.scaleLine);
    }
    b += sideShade('#6E2416', 0.9, -2.5, -0.66, 0.3, sh, 0.4);
    b += rect(-0.9, -0.98, 1.8, 0.2, 0.02, C.gold, LW * 0.8) + line([[-0.82, -0.92], [0.82, -0.92]], '#F2D08A', 0.022);
    b += rect(-1.04, -2.58, 0.48, 0.32, 0.1, C.gold, LW * 0.85) + rect(0.56, -2.58, 0.48, 0.32, 0.1, C.gold, LW * 0.85);
    b += neckShadow(-2.46, 0.48) + collar(C.teal, 0.4, -2.64, 0.22);
    s += g('body', b);
    if (pose === 'raise_sword') { const q = armPts('f', pose)[2]; s += g('prop', tube([[q[0], q[1] + 0.12], [q[0] + 0.04, q[1] - 1.85]], 0.13, C.blade, LW * 0.7) + line([[q[0] + 0.02, q[1] - 0.3], [q[0] + 0.04, q[1] - 1.6]], '#FFFFFF', 0.025)); }
    else s += g('prop', tube([[-0.3, -1.02], [-1.22, -0.36]], 0.12, '#5A3A26', LW * 0.7) + tube([[-0.12, -1.14], [-0.42, -0.92]], 0.1, C.gold, LW * 0.7));
    const extra = v === 'old_1104' ? line([[-0.84, HY - 0.3], [-0.84, HY + 0.05]], '#D9D6D0', 0.12) + line([[0.84, HY - 0.3], [0.84, HY + 0.05]], '#D9D6D0', 0.12) : '';
    s += head(o.expr || 'calm', { light, eyeY: 0.16, dx: 0.32, mouthY: 0.58, browY: -0.06, browW: 1.8, blush: 0, fxTop: 2.4 }, ltkHelmet(), '', extra);
    s += arm('f', pose, C.teal, pose === 'point_finger' ? 'finger' : 'fist', C.tealD);
    return g('nv ly-thuong-kiet ' + v, s);
  }


  // ======================================================================
  // NGƯỜI NHÀ TỐNG (17/12/2026, tập Bao Công): tong({kind, robe, expr, pose, walk, kneel, beard, face, light, prop})
  //   kind: quan (phốc đầu cánh dài, áo bào cổ tròn, đai vàng, túi cá, cầm hốt) | vua (mũ cánh vểnh lên, áo vàng nhạt)
  //         van (mũ mềm dải buông, áo xanh nhạt: Công Tôn Sách) | ho_ve (khăn chít, áo chẽn, ủng: Vương Triều, Mã Hán…)
  //         kiem (búi tóc dải buộc, áo bào đỏ sẫm: Triển Chiêu) | nha_dich (mũ đen, áo đen, gậy nửa đỏ nửa đen)
  //         pham (tội nhân: áo trắng, tóc xõa) | dan (dân thường: khăn vải, áo nâu)
  //   face: 'den' = mặt đen, trăng khuyết (Bao Công sân khấu)
  //   beard: ba_chom | ria | de | ram | none     pose: stand | hot | point | command | wave | surprised | fan | sword | staff | bow | hands
  //   walk: pha bước (radian) · kneel: true quỳ · sit: true ngồi (mặt ghế cao 1,15R)
  // ======================================================================
  const TONG_KIND = {
    quan: { robe: '#5B3A6B', hat: 'phoc', beard: 'ria', prop: 'hot', boot: true },
    vua: { robe: '#E2BE5A', hat: 'vua', beard: 'ria', prop: 'hot', boot: true },
    van: { robe: '#7E9CB0', hat: 'mem', beard: 'de', prop: 'fan', boot: true },
    ho_ve: { robe: '#3E5A6A', hat: 'chit', beard: 'none', short: true, boot: true },
    kiem: { robe: '#7A2A26', hat: 'bui', beard: 'none', prop: 'sword', boot: true },
    nha_dich: { robe: '#2A2A30', hat: 'nha', beard: 'none', short: true, prop: 'staff', boot: true },
    pham: { robe: '#E9E4D8', hat: 'xoa', beard: 'none', short: true, boot: false },
    dan: { robe: '#7A5E44', hat: 'khan', beard: 'none', short: true, boot: false }
  };
  const TONG_POSE = {
    stand: { f: [[0.98, -1.75], [1.04, -1.2]], b: [[-0.98, -1.75], [-1.04, -1.2]] },
    hot: { f: [[0.62, -1.75], [0.12, -1.95]], b: [[-0.62, -1.75], [-0.1, -1.92]] },
    hands: { f: [[0.62, -1.65], [0.1, -1.6]], b: [[-0.62, -1.65], [-0.08, -1.58]] },
    point: { f: [[1.25, -2.0], [1.62, -2.5]], b: [[-0.98, -1.75], [-1.04, -1.2]] },
    command: { f: [[1.3, -2.3], [1.95, -2.5]], b: [[-0.98, -1.75], [-1.04, -1.2]] },
    wave: { f: [[1.3, -2.4], [1.4, -3.1]], b: [[-0.98, -1.75], [-1.04, -1.2]] },
    surprised: { f: [[1.25, -1.95], [1.45, -2.65]], b: [[-1.25, -1.95], [-1.45, -2.65]] },
    fan: { f: [[0.95, -1.7], [0.95, -2.35]], b: [[-0.98, -1.75], [-1.04, -1.2]] },
    sword: { f: [[0.9, -1.75], [0.62, -1.5]], b: [[-0.98, -1.75], [-1.04, -1.2]] },
    staff: { f: [[0.98, -1.85], [1.12, -1.6]], b: [[-0.98, -1.75], [-1.04, -1.2]] },
    bow: { f: [[0.6, -1.6], [0.1, -1.7]], b: [[-0.6, -1.6], [-0.08, -1.68]] }
  };
  const tongHat = (h, sh) => {
    const blk = C.black, blk2 = C.black2;
    const cap = path(qpath(hp([[-0.9, -0.42], [-0.92, -1.12, -0.6, -1.32], [0, -1.4, 0.6, -1.32], [0.92, -1.12, 0.9, -0.42]])), blk) + path(qpath(hp([[sh * 0.2, -1.36], [sh * 0.86, -1.18, sh * 0.88, -0.45], [sh * 0.5, -0.45]])), blk2, 0) +
      path(qpath(hp([[-0.5, -1.3], [-0.5, -1.72, 0, -1.74], [0.5, -1.72, 0.5, -1.3]])), blk) + line([[-0.88, HY - 0.5], [0.88, HY - 0.5]], '#4A3E3C', 0.04);
    if (h === 'phoc') return g('hat', tube([[-2.35, HY - 0.98], [-0.8, HY - 0.98]], 0.07, blk, LW * 0.55) + tube([[0.8, HY - 0.98], [2.35, HY - 0.98]], 0.07, blk, LW * 0.55) +
      circ(-2.35, HY - 0.98, 0.07, blk, LW * 0.5) + circ(2.35, HY - 0.98, 0.07, blk, LW * 0.5) + cap);
    if (h === 'vua') return g('hat', [-1, 1].map(k => tube([[k * 0.8, HY - 1.05], [k * 1.35, HY - 1.6], [k * 1.55, HY - 2.05]], 0.09, blk, LW * 0.55)).join('') + cap +
      rect(-0.32, HY - 1.12, 0.64, 0.18, 0.05, C.ep, LW * 0.6) + circ(0, HY - 1.03, 0.07, '#E9E1D2', LW * 0.4));
    if (h === 'mem') return g('hat', [-1, 1].map(k => tube([[k * 0.62, HY - 1.2], [k * 0.95, HY - 0.6], [k * 1.02, HY + 0.4]], 0.11, blk, LW * 0.55)).join('') +
      path(qpath(hp([[-0.92, -0.4], [-0.96, -1.2, -0.5, -1.46], [0, -1.6, 0.5, -1.46], [0.96, -1.2, 0.92, -0.4]])), blk) + path(qpath(hp([[-0.3, -1.52], [0, -1.72, 0.3, -1.52]])), blk2, LW * 0.6));
    if (h === 'chit') return g('hat', path(qpath(hp([[-0.98, -0.35], [-1.0, -1.28, 0, -1.36], [1.0, -1.28, 0.98, -0.35], [0.5, -0.55, 0, -0.52], [-0.5, -0.55, -0.98, -0.35]])), '#2E3A44') +
      rect(-1.0, HY - 0.6, 2.0, 0.2, 0.05, '#5A6E7A', LW * 0.7) + circ(-1.02, HY - 0.48, 0.12, '#5A6E7A', LW * 0.6) + tube([[-1.05, HY - 0.4], [-1.3, HY + 0.4]], 0.08, '#5A6E7A', LW * 0.5));
    if (h === 'bui') return g('hat', path(qpath(hp([[-1.0, -0.28], [-1.06, -1.3, 0, -1.34], [1.06, -1.3, 1.0, -0.28], [0.7, -0.62, 0, -0.66], [-0.7, -0.62, -1.0, -0.28]])), C.hair) +
      circ(0, HY - 1.48, 0.3, C.hair) + rect(-0.34, HY - 1.36, 0.68, 0.12, 0.04, '#B8352F', LW * 0.6) + rect(-1.02, HY - 0.72, 2.04, 0.16, 0.05, '#B8352F', LW * 0.6) +
      tube([[1.0, HY - 0.64], [1.35, HY - 0.2], [1.5, HY + 0.4]], 0.07, '#B8352F', LW * 0.4));
    if (h === 'nha') return g('hat', path(qpath(hp([[-0.98, -0.4], [-0.98, -1.5], [0.98, -1.5], [0.98, -0.4]])), blk) + rect(-1.1, HY - 0.56, 2.2, 0.16, 0.05, blk2, LW * 0.7) +
      circ(0.6, HY - 1.5, 0.12, '#B8352F', LW * 0.5) + line([[0.6, HY - 1.4], [0.7, HY - 1.0]], '#B8352F', 0.06));
    if (h === 'xoa') return g('hair', path(qpath(hp([[-1.04, 0.6], [-1.16, -1.4, 0, -1.4], [1.16, -1.4, 1.04, 0.6], [0.9, -0.5, 0.5, -0.64], [0, -0.5, -0.5, -0.64], [-0.9, -0.5, -1.04, 0.6]])), C.hair));
    return g('hat', path(qpath(hp([[-1.0, -0.4], [-1.04, -1.3, 0, -1.36], [1.04, -1.3, 1.0, -0.4], [0, -0.58, -1.0, -0.4]])), '#5A4A3A') + circ(0.7, HY - 1.2, 0.16, '#5A4A3A'));
  };
  const tongBeard = (k, col = C.ink) => {
    if (k === 'ba_chom') return g('beard', path('M-0.34,-2.88 Q-0.42,-2.2 -0.26,-1.75 Q-0.14,-2.25 -0.08,-2.84 Z', col, LW * 0.5) + path('M0.34,-2.88 Q0.42,-2.2 0.26,-1.75 Q0.14,-2.25 0.08,-2.84 Z', col, LW * 0.5) +
      path('M-0.17,-2.8 Q-0.04,-1.9 0,-1.4 Q0.04,-1.9 0.17,-2.8 Z', col, LW * 0.5) + mustacheBar(0.46, col));
    if (k === 'ria') return mustacheBar(0.46, col);
    if (k === 'de') return path('M-0.12,-2.82 Q0,-2.35 0,-2.3 Q0,-2.35 0.12,-2.82 Z', col, LW * 0.5) + path('M-0.26,-3.0 Q-0.1,-3.06 0,-3.0 Q0.1,-3.06 0.26,-3.0', 'none', 0.05, col);
    if (k === 'ram') return path(qpath([[-0.7, -3.1], [-0.8, -2.5, -0.3, -2.2], [0, -2.1, 0.3, -2.2], [0.8, -2.5, 0.7, -3.1], [0.3, -2.75, 0, -2.78], [-0.3, -2.75, -0.7, -3.1]]), col, LW * 0.6) + mustacheBar(0.46, col);
    return '';
  };
  function tong(o = {}) {
    const K = TONG_KIND[o.kind] || TONG_KIND.quan, kind = o.kind || 'quan', robe = o.robe || K.robe, robeD = o.robeD || mixC(robe, '#000000', 0.22), robeL = mixC(robe, '#FFFFFF', 0.18);
    const light = o.light || 'left', sh = shadeSide(light), pose = o.pose || (K.prop === 'hot' ? 'hot' : K.prop === 'staff' ? 'staff' : K.prop === 'sword' ? 'sword' : K.prop === 'fan' ? 'fan' : 'stand');
    const P = TONG_POSE[pose] || TONG_POSE.stand, ph = o.walk, walking = typeof ph === 'number' && !o.kneel;
    const hem = K.short ? -0.62 : -0.32, bob = walking ? -Math.abs(Math.sin(ph)) * 0.06 : 0;
    let s = shadow(1.15);
    // chân, ủng
    if (!o.kneel) {
      const sw = walking ? Math.sin(ph) * 0.28 : 0, lift = k => walking ? Math.max(0, Math.sin(ph * k)) * 0.12 : 0;
      const boot = K.boot ? '#1A1412' : C.face, pants = K.short ? mixC(robe, '#000000', 0.45) : '#1A1412';
      [[-0.3, -1, sw], [0.3, 1, -sw]].forEach(([x, k, d]) => {
        const xx = x + d, yy = -lift(k);
        if (K.short) s += rect(xx - 0.2, -1.0 + yy, 0.4, 0.8, 0.06, pants);
        s += path(`M${n(xx - 0.26)},${n(-0.04 + yy)} Q${n(xx - 0.26)},${n(-0.3 + yy)} ${n(xx)},${n(-0.32 + yy)} Q${n(xx + 0.3)},${n(-0.3 + yy)} ${n(xx + 0.32)},${n(-0.04 + yy)} Z`, boot) +
          (K.boot ? rect(xx - 0.2, -0.62 + yy, 0.4, 0.4, 0.05, boot) : '');
      });
    }
    // gậy / kiếm sau lưng tay sau
    let up = '';
    up += g('arm-b', armFrom([[-0.66, -2.2], ...P.b], robe, 'fist', null, 'arm-b', K.short ? 0.36 : 0.5));
    // thân áo: cổ tròn, đai, gối "lan", túi cá
    let b = path(`M-0.92,-2.12 Q-0.92,-2.52 -0.52,-2.52 L0.52,-2.52 Q0.92,-2.52 0.92,-2.12 L${K.short ? 1.0 : 1.12},${hem} L${K.short ? -1.0 : -1.12},${hem} Z`, robe);
    b += path(`M${n(sh * 0.62)},-2.5 Q${n(sh * 0.92)},-2.4 ${n(sh * 0.92)},-2.1 L${n(sh * (K.short ? 1.0 : 1.12))},${hem} L${n(sh * 0.7)},${hem} Z`, robeD, 0, '', 'opacity="0.75"');
    b += path(`M${n(-sh * 0.5)},-2.3 Q${n(-sh * 0.62)},-1.6 ${n(-sh * 0.55)},-0.9`, 'none', 0.035, robeL);
    if (!K.short) b += line([[-1.06, -0.78], [1.06, -0.78]], robeD, 0.05) + line([[-1.07, -0.72], [1.07, -0.72]], robeL, 0.025);
    b += neckShadow(-2.48, 0.5);
    if (kind === 'pham') b += line([[0, -2.46], [0, hem]], '#C9C2B4', 0.03);
    else b += path('M-0.42,-2.52 Q0,-2.12 0.42,-2.52', 'none', 0.12, robeD) + path('M-0.3,-2.52 Q0,-2.26 0.3,-2.52', 'none', 0.06, '#F1ECE2');
    const belt = kind === 'quan' || kind === 'vua' ? C.ep : kind === 'pham' ? '#B9B2A4' : '#2A2220';
    b += rect(-0.94, -1.56, 1.88, 0.18, 0.04, belt === C.ep ? '#3A2A20' : belt, LW * 0.75);
    if (belt === C.ep) b += [-0.7, -0.4, -0.1, 0.2, 0.5].map(x => rect(x, -1.53, 0.18, 0.12, 0.02, C.ep, LW * 0.4)).join('') + (kind === 'quan' ? rect(0.6, -1.4, 0.2, 0.34, 0.06, C.ep, LW * 0.5) + line([[0.7, -1.42], [0.7, -1.5]], C.ep, 0.03) : '');
    if (kind === 'ho_ve' || kind === 'nha_dich') b += rect(-0.2, -1.6, 0.4, 0.26, 0.04, '#8A7A5A', LW * 0.5);
    if (kind === 'nha_dich') b += circ(0, -2.0, 0.26, '#F1ECE2', LW * 0.5) + `<text x="0" y="-1.92" text-anchor="middle" font-family="'Be Vietnam Pro','Segoe UI',Arial,sans-serif" font-weight="800" font-size="0.24" fill="#2A2220">NHA</text>`;
    up += g('body', b);
    // đầu
    if (o.face === 'den') FACE_SKIN = ['#2E2826', '#1E1A18'];
    const den = o.face === 'den';
    // trăng khuyết giữa trán như Bao Công phim 1993 và sân khấu: lưng quay sang trái, hai đầu nhọn chĩa sang phải, hơi nghiêng
    // (vòng ngoài bán kính 0,15; vòng trong 0,12 lệch phải 0,07; hai mũi ở (0,093, ±0,118))
    const MY = HY - 0.33;
    const moon = den ? `<g transform="rotate(-14 0 ${n(MY)})">` + path(`M0.093,${n(MY - 0.118)} A0.15,0.15 0 1 0 0.093,${n(MY + 0.118)} A0.12,0.12 0 1 1 0.093,${n(MY - 0.118)} Z`, '#F2D36A', 0.02, '#8A6A22') + '</g>' : '';
    const cfg = { light, eyeY: 0.2, dx: 0.32, mouthY: 0.66, browY: -0.04, browW: 1.5, blush: kind === 'kiem' || kind === 'pham' || kind === 'dan' ? 0.5 : 0, fxTop: 1.8 };
    if (den) Object.assign(cfg, { eyeMap: { dot: 'fierce', dot_big: 'fierce', lid_angry: 'fierce', lid_angry_s: 'fierce', slit: 'fierce' }, browColor: '#F4F1EA' });
    const bk = o.beard || K.beard, bcol = o.beardColor || (den ? '#100C0B' : C.ink);
    up += head(o.expr || (den ? 'stern' : 'calm'), cfg, tongHat(K.hat, sh), tongBeard(bk, bcol), moon);
    FACE_SKIN = null;
    // tay trước + đạo cụ
    const fp = [[0.66, -2.2], ...P.f];
    let prop = '';
    if (pose === 'hot') prop = poly([[-0.08, -1.86], [0.1, -1.86], [0.13, -2.5], [-0.05, -2.5]], '#EDE3CC', LW * 0.6);
    if (pose === 'fan') prop = path(`M0.95,-2.35 L0.45,-3.0 Q0.95,-3.3 1.45,-3.0 Z`, '#F4ECDA', LW * 0.7) + [0.6, 0.8, 1.0, 1.2].map(x => line([[0.95, -2.35], [x, -3.05]], '#B9A27A', 0.02)).join('');
    if (pose === 'staff') prop = tube([[1.12, 0.0], [1.12, -2.2]], 0.14, '#A8322C', LW * 0.6) + tube([[1.12, -2.2], [1.12, -4.4]], 0.12, '#1E1A18', LW * 0.6);
    if (pose === 'sword') prop = tube([[0.5, -1.35], [1.5, -0.2]], 0.13, '#2A2220', LW * 0.6) + tube([[0.38, -1.5], [0.62, -1.28]], 0.1, C.ep, LW * 0.5) + circ(1.5, -0.2, 0.08, C.ep, LW * 0.4);
    const front = pose === 'hot' || pose === 'bow' || pose === 'hands';
    up += (front ? g('prop', prop) : '') + g('arm-f', armFrom(fp, robe, pose === 'point' || pose === 'command' ? 'finger' : pose === 'wave' ? 'open' : 'fist', null, 'arm-f', K.short ? 0.36 : 0.5)) + (front ? '' : g('prop', prop));
    if (o.sit) {   // ngồi (ngai, ghế): gốc (0,0) vẫn là sàn dưới chân; mặt ghế ở y = -1.15
      const id = 'ts' + (++UID);
      s = shadow(1.0);
      [-0.32, 0.32].forEach(x => { s += path(`M${n(x - 0.26)},-0.04 Q${n(x - 0.26)},-0.3 ${n(x)},-0.32 Q${n(x + 0.3)},-0.3 ${n(x + 0.32)},-0.04 Z`, '#1A1412'); });
      s += path('M-0.98,-1.2 L0.98,-1.2 L1.18,-0.3 Q0,-0.18 -1.18,-0.3 Z', robe) + path(`M${n(sh * 0.5)},-1.2 L${n(sh * 0.98)},-1.2 L${n(sh * 1.18)},-0.3 L${n(sh * 0.62)},-0.24 Z`, robeD, 0, '', 'opacity="0.7"') +
        line([[-1.12, -0.52], [1.12, -0.52]], robeD, 0.05) + line([[-0.05, -1.1], [0, -0.3]], robeD, 0.03);
      s += `<defs><clipPath id="${id}"><rect x="-4" y="-8" width="8" height="${n(8 - 1.12)}"/></clipPath></defs><g clip-path="url(#${id})"><g transform="translate(0 0.28)">${up}</g></g>`;
    } else if (o.kneel) {
      const id = 'tk' + (++UID);
      s += ell(0, -0.12, 1.25, 0.26, robeD, LW * 0.8) + ell(0, -0.18, 1.1, 0.2, robe, 0);
      s += `<defs><clipPath id="${id}"><rect x="-4" y="-8" width="8" height="7.95"/></clipPath></defs><g clip-path="url(#${id})"><g transform="translate(0 1.0)">${up}</g></g>`;
    } else s += `<g transform="translate(0 ${n(bob)})">${up}</g>`;
    return g('nv tong ' + kind, s);
  }

  // ======================================================================
  // NHÂN VẬT PHỤ
  // ======================================================================
  function soldier(cl, hat, o = {}) {
    let s = shadow(1.1) + legs(cl.pants || '#3A2A22', C.shoe);
    s += g('prop', tube([[1.08, -0.12], [1.08, -4.6]], 0.08, C.wood, LW * 0.7) + path('M0.98,-4.58 L1.08,-5.1 L1.18,-4.58 Z', C.blade, LW * 0.7));
    s += arm('b', 'stand', cl.tunic);
    s += g('body', torso(cl.tunic, 0.84, -2.5, -0.8) + sideShade(cl.shade, 0.84, -2.5, -0.8, 0.3) + rect(-0.84, -1.3, 1.68, 0.18, 0.02, cl.belt || C.ep, LW * 0.7) + neckShadow(-2.46, 0.45) + collar(cl.shade, 0.38, -2.62, 0.2));
    s += head(o.expr || 'serious', { light: o.light || 'left', eyeY: 0.2, dx: 0.32, mouthY: 0.58, browY: -0.02, blush: 0, fxTop: 1.5 }, hat);
    s += g('arm-f', tube([SH.f, [0.98, -1.95], [1.08, -1.72]], 0.38, cl.tunic) + hand([1.08, -1.72], 'fist', -Math.PI / 2));
    return s;
  }
  const roundCap = (fill, bandC, knob) =>
    path(qpath(hp([[-1.0, -0.38], [-1.04, -1.3, 0, -1.34], [1.04, -1.3, 1.0, -0.38]])), fill) + path(`M-0.6,${n(HY - 0.9)} Q-0.45,${n(HY - 1.18)} -0.1,${n(HY - 1.24)}`, 'none', 0.05, '#FFFFFF', 'opacity="0.25"') +
    rect(-1.04, HY - 0.56, 2.08, 0.2, 0.04, bandC, LW * 0.8) + (knob ? circ(0, HY - 1.4, 0.12, bandC, LW * 0.7) : '');
  const linh_ly_tran = (o = {}) => g('nv linh-ly-tran', soldier({ tunic: '#A8321E', shade: '#86230F' }, roundCap('#B3261E', C.ep, true), o));
  const linh_tong = (o = {}) => g('nv linh-tong', soldier({ tunic: C.tongBlue, shade: C.tongBlueD, belt: '#8A8A8A' }, roundCap('#3C4656', '#8A8A8A', false), o));
  // quan_tong({expr, robe, robeD, wing}): robe/robeD đổi màu áo (vd quan triều Việt áo lam), wing = độ dài cánh mũ (mặc định 2.1R kiểu Tống; 1.3R kiểu cánh chuồn)
  function quan_tong(o = {}) {
    const robe = o.robe || C.purple, robeD = o.robeD || C.purpleD, wing = o.wing || 2.1;
    let s = shadow(1.15) + legs('#2A2420', C.shoe);
    s += arm('b', 'stand', robe);
    s += g('body', torso(robe, 0.92, -2.5, -0.5, 0.4) + sideShade(robeD, 0.92, -2.5, -0.5, 0.32, 1, 0.4) + rect(-0.92, -1.32, 1.84, 0.18, 0.02, C.ep, LW * 0.75) +
      (o.bo_tu ? rect(-0.36, -2.15, 0.72, 0.6, 0.05, '#E9D7A6', LW * 0.7) + circ(0, -1.85, 0.16, '#B0321F', LW * 0.5) : '') + neckShadow(-2.46, 0.48) + collar('#E9E1D2', 0.4, -2.62, 0.2));
    const hat = g('hat', tube([[-wing, HY - 1.0], [-0.8, HY - 1.0]], 0.09, C.black, LW * 0.6) + tube([[0.8, HY - 1.0], [wing, HY - 1.0]], 0.09, C.black, LW * 0.6) +
      path(qpath(hp([[-0.9, -0.42], [-0.86, -1.3], [0.86, -1.3], [0.9, -0.42]])), C.black) + path(qpath(hp([[0.45, -1.28], [0.84, -1.28], [0.88, -0.45], [0.5, -0.45]])), C.black2, 0));
    s += head(o.expr || 'stern', { light: o.light || 'left', eyeY: 0.2, dx: 0.32, mouthY: 0.68, browY: -0.02, browW: 1.5, blush: 0, fxTop: 1.5 }, hat, mustacheBar(0.46, C.ink));
    s += arm('f', 'stand', robe);
    return g('nv quan-tong', s);
  }

  // ======================================================================
  // NGƯỜI VIỆT 1945–1954 (cùng nét): dan({kind, expr, light, pose, prop})
  //   kind: bo_doi (Vệ quốc quân, mũ lá ngụy trang, sao mũ, xà cạp, dép cao su, súng khoác vai)
  //         nong_dan (nón lá, áo cánh nâu, quần xắn, chân đất, bó lúa)
  //         nong_dan_nu (khăn mỏ quạ, áo nâu, yếm đỏ, dép, cầm liềm)
  //         cong_nhan (mũ vải, áo xanh lam, yếm quần, cầm búa)
  //   prop: false để bỏ đồ cầm tay; pose: stand | wave | surprised | point
  // ======================================================================
  const DAN = {
    bo_doi: { cloth: '#6F7A4C', shade: '#56603A', hi: '#8A9562', pants: '#5E6842' },
    nong_dan: { cloth: '#7A5534', shade: '#5E3F24', hi: '#94704A', pants: '#2B1D16' },
    nong_dan_nu: { cloth: '#7A5534', shade: '#5E3F24', hi: '#94704A', pants: '#231914' },
    cong_nhan: { cloth: '#3E5C7A', shade: '#2E4760', hi: '#557696', pants: '#34506B' },
    hoc_sinh: { cloth: '#F1EEE6', shade: '#D3CCBE', hi: '#FFFFFF', pants: '#2E3F5C' }
  };
  const starPts = (cx, cy, r) => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  const legsDan = (kind, pants) => {
    if (kind === 'cong_nhan' || kind === 'hoc_sinh') return legs(pants, C.shoe);
    const calf = kind === 'bo_doi' ? '#8E8A66' : C.face;
    let s = rect(-0.45, -0.56, 0.3, 0.48, 0.06, calf) + rect(0.15, -0.56, 0.3, 0.48, 0.06, calf);
    if (kind === 'bo_doi') for (const x0 of [-0.45, 0.15]) for (let k = 0; k < 3; k++) s += line([[x0 + 0.03, -0.5 + k * 0.13], [x0 + 0.27, -0.44 + k * 0.13]], '#6B6848', 0.024);
    s += path('M-0.6,-0.06 Q-0.6,-0.22 -0.3,-0.22 Q-0.05,-0.22 -0.05,-0.06 Z', C.face) + path('M0.05,-0.06 Q0.05,-0.22 0.3,-0.22 Q0.6,-0.22 0.6,-0.06 Z', C.face);
    if (kind !== 'nong_dan') s += rect(-0.62, -0.08, 0.6, 0.07, 0.03, '#2A2420', 0) + rect(0.02, -0.08, 0.6, 0.07, 0.03, '#2A2420', 0) +
      line([[-0.46, -0.2], [-0.22, -0.1]], '#2A2420', 0.045) + line([[0.22, -0.1], [0.46, -0.2]], '#2A2420', 0.045);
    s += rect(-0.5, -1.0, 0.4, 0.5, 0.06, pants) + rect(0.1, -1.0, 0.4, 0.5, 0.06, pants);
    s += rect(-0.53, -0.58, 0.46, 0.1, 0.04, pants, LW * 0.75) + rect(0.07, -0.58, 0.46, 0.1, 0.04, pants, LW * 0.75);
    return g('legs', s);
  };
  // nón lá: chóp nhọn, vành rộng, gân nón; mặt tối phía khuất sáng
  const nonLa = sh => g('hat',
    path(qpath(hp([[-1.9, -0.3], [0, -2.0], [1.9, -0.3], [0, -0.06, -1.9, -0.3]])), '#E8D09A') +
    path(qpath(hp([[0, -2.0], [sh * 1.9, -0.3], [sh * 0.95, -0.14, 0, -0.1]])), '#C9AE74', 0, '', 'opacity="0.75"') +
    [-1.25, -0.62, 0.62, 1.25].map(x => line([[0, HY - 1.96], [x, HY - 0.26 + Math.abs(x) * 0.02]], '#B39A62', 0.024)).join('') +
    path(`M${n(-1.9)},${n(HY - 0.3)} Q0,${n(HY - 0.06)} 1.9,${n(HY - 0.3)}`, 'none', 0.05, '#A88E55') +
    path(qpath(hp([[-1.9, -0.3], [0, -2.0], [1.9, -0.3], [0, -0.06, -1.9, -0.3]])), 'none'));
  const muBoDoi = sh => g('hat',
    ell(0, HY - 0.3, 1.36, 0.2, '#8E7D4C') +
    path(qpath(hp([[-1.06, -0.32], [-1.12, -1.44, 0, -1.48], [1.12, -1.44, 1.06, -0.32]])), '#B4A168') +
    path(qpath(hp([[sh * 0.2, -1.46], [sh * 1.1, -1.3, sh * 1.06, -0.32], [sh * 0.3, -0.32]])), '#9C8A55', 0, '', 'opacity="0.6"') +
    [[-0.85, -0.5, 0.35, -1.42], [-0.2, -0.36, 0.9, -1.1], [-0.95, -1.0, 0.6, -0.4], [0.2, -1.45, 1.0, -0.6]].map(([a, b, c, d]) => line([[a, HY + b], [c, HY + d]], '#55603A', 0.026)).join('') +
    [[-0.7, -1.2, -30], [-0.2, -1.42, 10], [0.5, -1.3, 40], [0.85, -0.8, 70], [-0.95, -0.7, -60]].map(([x, y, r]) => ell(x, HY + y, 0.22, 0.09, '#5C7A3A', LW * 0.6, C.line, `transform="rotate(${r} ${n(x)} ${n(HY + y)})"`)).join('') +
    circ(0, HY - 0.72, 0.22, '#B3261E', LW * 0.7) + poly(starPts(0, HY - 0.72, 0.15), '#F4C542', 0));
  // khăn mỏ quạ: khăn vuông đen quấn đầu, hai mối buộc chụm thành mỏ nhọn trên trán, nếp khăn chạy về mỏ
  const khanMoQua = () => g('hat',
    path(qpath(hp([[-1.1, 0.12], [-1.2, -1.28, 0, -1.32], [1.2, -1.28, 1.1, 0.12], [0.98, -0.3, 0.5, -0.42], [0, -0.36, -0.5, -0.42], [-0.98, -0.3, -1.1, 0.12]])), '#2A1E1A') +
    [[-0.95, -0.2], [-0.55, -0.4], [0.55, -0.4], [0.95, -0.2]].map(([x, y]) => path(`M${n(x)},${n(HY + y)} Q${n(x * 0.45)},${n(HY - 1.0)} 0,${n(HY - 1.5)}`, 'none', 0.03, '#56463F')).join('') +
    path(qpath(hp([[-0.36, -1.16], [-0.07, -1.68], [0.07, -1.68], [0.36, -1.16], [0, -1.07, -0.36, -1.16]])), '#2A1E1A', LW * 0.85) +
    line([[0, HY - 1.14], [0, HY - 1.62]], '#56463F', 0.028) + path(`M${n(-0.72)},${n(HY - 0.42)} Q0,${n(HY - 0.3)} 0.72,${n(HY - 0.42)}`, 'none', 0.03, '#56463F'));
  const muVaiCN = () => g('hat',
    path(qpath(hp([[-1.02, -0.42], [-1.04, -1.34, 0, -1.38], [1.04, -1.34, 1.02, -0.42]])), '#34506B') +
    rect(-1.05, HY - 0.56, 2.1, 0.17, 0.05, '#2A3F55', LW * 0.8) + ell(0.5, HY - 0.42, 0.72, 0.13, '#22344A', LW * 0.8) + circ(0, HY - 1.38, 0.08, '#2A3F55', LW * 0.6));
  // tóc học sinh: tóc ngắn đen, mái rẽ ngôi lệch
  const tocHS = sh => g('hair',
    path(qpath(hp([[-1.04, -0.28], [-1.12, -1.42, 0, -1.44], [1.12, -1.42, 1.04, -0.28], [0.9, -0.66, 0.42, -0.72], [-0.1, -0.86, -0.62, -0.62], [-0.94, -0.5, -1.04, -0.28]])), C.hair) +
    path(qpath(hp([[sh * 0.1, -1.4], [sh * 0.9, -1.2, sh * 1.0, -0.5], [sh * 0.7, -0.9, sh * 0.1, -1.24]])), C.hairSheen, 0) +
    path(`M${n(-0.2)},${n(HY - 1.36)} Q${n(0.3)},${n(HY - 1.1)} ${n(0.5)},${n(HY - 0.74)}`, 'none', 0.03, C.hairArc));
  const hairSides = () => path(qpath(hp([[-1.0, -0.32], [-0.64, -0.32], [-0.82, -0.06, -0.97, 0.06]])), C.hair, 0) + path(qpath(hp([[1.0, -0.32], [0.64, -0.32], [0.82, -0.06, 0.97, 0.06]])), C.hair, 0);
  function dan(o = {}) {
    const kind = DAN[o.kind] ? o.kind : 'nong_dan', K = DAN[kind], light = o.light || 'left', sh = shadeSide(light), pose = o.pose || 'stand', prop = o.prop !== false && pose === 'stand';
    let s = shadow(1.1) + legsDan(kind, K.pants);
    if (kind === 'bo_doi' && prop) s += g('prop', tube([[-0.78, -0.62], [0.02, -1.9]], 0.2, '#6B4A2E', LW * 0.8) + tube([[-0.02, -1.84], [1.4, -4.1]], 0.08, '#2E2A28', LW * 0.7) + tube([[1.12, -3.65], [1.4, -4.1]], 0.1, '#2E2A28', LW * 0.7));
    s += arm('b', pose, K.cloth, pose === 'surprised' ? 'open' : 'fist', K.shade);
    const y1 = kind === 'nong_dan_nu' ? -0.72 : -0.82;
    let b = torso(K.cloth, 0.86, -2.5, y1) + sideShade(K.shade, 0.86, -2.5, y1, 0.3, sh);
    b += path(`M${n(-sh * 0.55)},-2.3 Q${n(-sh * 0.62)},-1.6 ${n(-sh * 0.5)},-1.05`, 'none', 0.03, K.hi);
    if (kind === 'bo_doi') b += rect(-0.62, -2.2, 0.42, 0.36, 0.05, K.shade, LW * 0.7) + rect(0.2, -2.2, 0.42, 0.36, 0.05, K.shade, LW * 0.7) +
      rect(-0.86, -1.36, 1.72, 0.18, 0.02, '#6B4A2E', LW * 0.75) + rect(-0.12, -1.38, 0.24, 0.22, 0.03, '#C9A15A', LW * 0.6) +
      (prop ? line([[-0.72, -2.42], [0.78, -1.42]], '#5A3F26', 0.07) : '') + path('M-0.36,-2.5 L0,-2.2 L0.36,-2.5', 'none', 0.04, K.shade);
    if (kind === 'nong_dan') b += [-2.15, -1.8, -1.45].map(y => circ(0, y, 0.05, '#3A2616', LW * 0.5)).join('') + line([[0, -2.45], [0, -0.9]], K.shade, 0.03) + rect(-0.86, -1.2, 1.72, 0.12, 0.02, '#5A3A22', 0);
    if (kind === 'nong_dan_nu') b += poly([[-0.34, -2.5], [0.34, -2.5], [0, -2.06]], '#B3261E', LW * 0.7) + line([[-0.6, -2.42], [-0.86, -1.3]], K.shade, 0.03) + line([[0.6, -2.42], [0.86, -1.3]], K.shade, 0.03);
    if (kind === 'hoc_sinh') b += [-2.2, -1.85, -1.5].map(y => circ(0, y, 0.045, '#B9B2A4', LW * 0.4)).join('') + line([[0, -2.45], [0, -0.9]], K.shade, 0.03) + rect(0.2, -2.2, 0.4, 0.34, 0.04, K.shade, LW * 0.6) + rect(-0.86, -1.0, 1.72, 0.14, 0.02, '#2E3F5C', LW * 0.7);
    if (kind === 'cong_nhan') b += rect(-0.52, -2.05, 1.04, 1.25, 0.08, '#2E4760', LW * 0.8) + rect(-0.24, -1.88, 0.48, 0.32, 0.04, '#34506B', LW * 0.6) +
      line([[-0.44, -2.05], [-0.56, -2.48]], '#2E4760', 0.1) + line([[0.44, -2.05], [0.56, -2.48]], '#2E4760', 0.1) + circ(-0.44, -2.02, 0.05, '#C9A15A', LW * 0.5) + circ(0.44, -2.02, 0.05, '#C9A15A', LW * 0.5);
    b += neckShadow(-2.46, 0.45);
    if (kind !== 'nong_dan_nu') b += collar(K.shade, 0.36, -2.62, 0.2);
    s += g('body', b);
    if (kind === 'nong_dan' && prop) s += g('prop', [0, 1, 2, 3, 4].map(k => line([[0.96 + k * 0.035, -0.55], [0.9 + k * 0.1, -2.35]], '#B8923E', 0.035)).join('') +
      [0, 1, 2, 3, 4].map(k => ell(0.88 + k * 0.1 + 0.08, -2.38 - (k % 2) * 0.06, 0.07, 0.2, '#E3BD63', LW * 0.5, C.line, `transform="rotate(${20 + k * 6} ${n(0.96 + k * 0.1)} -2.38)"`)).join(''));
    const cfg = { light, eyeY: 0.2, dx: 0.32, mouthY: 0.58, browY: -0.02, blush: 0.45, fxTop: kind === 'nong_dan' ? 2.1 : 1.7 };
    const hat = kind === 'bo_doi' ? muBoDoi(sh) : kind === 'nong_dan' ? nonLa(sh) : kind === 'nong_dan_nu' ? khanMoQua() : kind === 'hoc_sinh' ? tocHS(sh) : muVaiCN();
    s += head(o.expr || 'smile', cfg, hat, '', kind === 'nong_dan' || kind === 'bo_doi' ? hairSides() : '');
    s += arm('f', pose, K.cloth, pose === 'point' ? 'finger' : pose === 'surprised' || pose === 'wave' ? 'open' : 'fist', K.shade);
    if (kind === 'nong_dan_nu' && prop) s += g('prop', tube([[1.04, -1.12], [1.06, -0.7]], 0.09, '#6B4A2E', LW * 0.7) + tube([[1.02, -1.36], [1.3, -1.66], [1.6, -1.5], [1.66, -1.18]], 0.06, '#B9BEC2', LW * 0.6));
    if (kind === 'cong_nhan' && prop) s += g('prop', tube([[1.05, -1.12], [1.1, -0.5]], 0.09, '#6B4A2E', LW * 0.7) + rect(0.88, -0.6, 0.44, 0.2, 0.04, '#7E868C', LW * 0.8));
    return g('nv dan ' + kind, s);
  }

  // ======================================================================
  // CHỦ TỊCH HỒ CHÍ MINH (theo cảnh mở đầu Short Gia Long: mũ vải ôm đầu, mắt cười, ria và chòm râu,
  // áo ka-ki ô liu cổ đứng 4 túi). Chỉ dùng biểu cảm trang trọng: smile, neutral, thinking, serious, determined, calm.
  //   variant: tran (mặc định, chân dung dễ nhận ra) | mu_cat (mũ cát) | mu_vai (giống cảnh trong video)
  //   ao: kaki (vàng nhạt, mặc định cho tran/mu_cat) | oliu (như video)
  //   pose: behind (chắp tay sau lưng) | wave (vẫy chào) | read (cầm tờ giấy đọc) | write (cầm bút) | cane (chống gậy)
  // ======================================================================
  const BH = { cloth: '#66654A', clothShade: '#4F4E38', clothHi: '#7D7B5C', clothLine: '#3E3D2C', cap: '#4F4F4A', capShade: '#3E3E3A', capHi: '#8A897E',
    beard: '#8C8C85', beardLine: '#6E6E67', goatee: '#5A5A53', goateeLine: '#7A7A72', hair: '#E2DED6', hairLine: '#B5AFA4', pith: '#C8B57E', pithShade: '#A8955F', pithHi: '#E0D09E',
    sole: '#2A2622', paper: '#FBF6EA', paperLine: '#C9BFA8', wood: '#7A5534', woodHi: '#9C7350', pen: '#2B2B2B' };
  const BH_ALLOWED = ['smile', 'neutral', 'thinking', 'serious', 'determined', 'calm'];
  const BH_AO = { kaki: { cloth: '#BFAE7E', clothShade: '#9E8C5C', clothHi: '#D4C597', clothLine: '#7F6F44' },
                  oliu: { cloth: '#66654A', clothShade: '#4F4E38', clothHi: '#7D7B5C', clothLine: '#3E3D2C' } };
  // --- nét chân dung dễ nhận ra: trán cao, tóc bạc chải ngược, lông mày mảnh, mắt sáng, ria mảnh rủ, chòm râu bạc dài và thưa ---
  const BHP = { hair: '#ECEAE5', hairShade: '#D3CFC7', strand: '#B9B3A8', beard: '#EFEEEA', beardLine: '#BDB8AF', brow: '#9E988F', line2: '#C4BEB5' };
  const bhpHair = light => {
    const sh = light === 'right' ? -1 : 1;
    let h = path(qpath(hp([[-1.0, 0.0], [-1.08, -0.58, -0.84, -0.92], [-0.48, -1.14, 0, -1.13], [0.48, -1.14, 0.84, -0.92], [1.08, -0.58, 1.0, 0.0],
      [0.92, -0.04], [0.94, -0.4, 0.8, -0.62], [0.62, -0.86, 0.36, -0.9], [0.16, -0.84, 0, -0.86], [-0.16, -0.84, -0.36, -0.9], [-0.62, -0.86, -0.8, -0.62], [-0.94, -0.4, -0.92, -0.04]])), BHP.hair, LW * 0.8);
    h += path(qpath(hp([[sh * 0.2, -1.12], [sh * 0.8, -1.02, sh * 1.04, -0.55], [sh * 1.0, 0.0], [sh * 0.92, -0.04], [sh * 0.94, -0.4, sh * 0.8, -0.62], [sh * 0.55, -0.98, sh * 0.2, -1.12]])), BHP.hairShade, 0, '', 'opacity="0.8"');
    h += [[0.66, -0.78, 0.52, -1.06], [0.34, -0.9, 0.24, -1.1], [0.02, -0.86, 0.04, -1.12], [-0.34, -0.9, -0.24, -1.1], [-0.66, -0.78, -0.52, -1.06], [0.96, -0.28, 0.88, -0.8], [-0.96, -0.28, -0.88, -0.8]]
      .map(([a, b, c, d]) => path(`M${n(a)},${n(HY + b)} Q${n((a + c) / 2 + (a > 0 ? 0.06 : -0.06))},${n(HY + (b + d) / 2)} ${n(c)},${n(HY + d)}`, 'none', 0.022, BHP.strand)).join('');
    h += path(`M-0.32,${n(HY - 0.55)} Q0,${n(HY - 0.61)} 0.32,${n(HY - 0.55)}`, 'none', 0.018, BHP.line2) + path(`M-0.24,${n(HY - 0.44)} Q0,${n(HY - 0.49)} 0.24,${n(HY - 0.44)}`, 'none', 0.018, BHP.line2);
    return g('hair', h);
  };
  const bhpMustache = () => path(qpath(hp([[0, 0.35], [-0.14, 0.33, -0.28, 0.37], [-0.38, 0.41, -0.4, 0.5], [-0.32, 0.46, -0.24, 0.43], [-0.1, 0.41, 0, 0.42], [0.1, 0.41, 0.24, 0.43], [0.32, 0.46, 0.4, 0.5], [0.38, 0.41, 0.28, 0.37], [0.14, 0.33, 0, 0.35]])), BHP.beard, LW * 0.7) +
    line([[-0.28, HY + 0.4], [-0.1, HY + 0.37]], BHP.beardLine, 0.016) + line([[0.1, HY + 0.37], [0.28, HY + 0.4]], BHP.beardLine, 0.016);
  const bhpBeard = () => path(qpath(hp([[-0.14, 0.57], [0, 0.53, 0.14, 0.57], [0.17, 0.86, 0.1, 1.16], [0.05, 1.42, 0.02, 1.74], [-0.03, 1.46, -0.09, 1.2], [-0.17, 0.88, -0.14, 0.57]])), BHP.beard, LW * 0.75) +
    [[-0.06, 0.64, -0.02, 1.3], [0.04, 0.64, 0.04, 1.42], [0.09, 0.7, 0.07, 1.1], [-0.1, 0.72, -0.06, 1.05]].map(([a, b, c, d]) => path(`M${n(a)},${n(HY + b)} Q${n((a + c) / 2 + 0.03)},${n(HY + (b + d) / 2)} ${n(c)},${n(HY + d)}`, 'none', 0.016, BHP.beardLine)).join('');
  const bhpBrows = eyeY => [-1, 1].map(s => path(`M${n(s * 0.17)},${n(HY + eyeY - 0.13)} Q${n(s * 0.31)},${n(HY + eyeY - 0.23)} ${n(s * 0.46)},${n(HY + eyeY - 0.15)}`, 'none', 0.034, BHP.brow)).join('');
  const bhpLines = eyeY => [-1, 1].map(s => line([[s * 0.47, HY + eyeY - 0.02], [s * 0.55, HY + eyeY - 0.06]], BHP.line2, 0.018) + line([[s * 0.47, HY + eyeY + 0.03], [s * 0.56, HY + eyeY + 0.04]], BHP.line2, 0.018) +
    path(`M${n(s * 0.24)},${n(HY + 0.3)} Q${n(s * 0.3)},${n(HY + 0.4)} ${n(s * 0.28)},${n(HY + 0.5)}`, 'none', 0.016, BHP.line2)).join('');
  const bhMustache = y => path(qpath(hp([[-0.46, y - 0.02], [-0.44, y + 0.1, -0.28, y + 0.08], [-0.12, y + 0.06, 0, y + 0.0], [0.12, y + 0.06, 0.28, y + 0.08], [0.44, y + 0.1, 0.46, y - 0.02],
    [0.36, y - 0.02, 0.26, y - 0.08], [0.1, y - 0.15, 0, y - 0.08], [-0.1, y - 0.15, -0.26, y - 0.08], [-0.36, y - 0.02, -0.46, y - 0.02]])), BH.beard, LW * 0.85) +
    line([[-0.3, HY + y - 0.03], [-0.1, HY + y - 0.06]], '#A9A9A2', 0.025) + line([[0.1, HY + y - 0.06], [0.3, HY + y - 0.03]], '#A9A9A2', 0.025);
  // chòm râu ngắn, nhọn, sẫm
  const bhBeard = y => path(qpath(hp([[-0.13, y], [0, y - 0.04, 0.13, y], [0.12, y + 0.22, 0.03, y + 0.44], [0, y + 0.48, -0.03, y + 0.44], [-0.12, y + 0.22, -0.13, y]])), BH.goatee, LW * 0.85) +
    line([[-0.03, HY + y + 0.08], [-0.01, HY + y + 0.36]], BH.goateeLine, 0.022) + line([[0.05, HY + y + 0.08], [0.03, HY + y + 0.3]], BH.goateeLine, 0.02);
  const bhBrows = eyeY => [-1, 1].map(s => path(`M${n(s * 0.18)},${n(HY + eyeY - 0.12)} Q${n(s * 0.31)},${n(HY + eyeY - 0.21)} ${n(s * 0.45)},${n(HY + eyeY - 0.13)}`, 'none', 0.035, '#55554F')).join('');
  const bhHead = variant => {
    if (variant === 'tran') return g('hair',
      // mảng tóc sau gáy và hai bên thái dương, đỉnh đầu chỉ còn dải mỏng (trán cao)
      path(qpath(hp([[-1.02, 0.02], [-1.1, -0.6, -0.86, -0.92], [-0.5, -1.13, 0, -1.12], [0.5, -1.13, 0.86, -0.92], [1.1, -0.6, 1.02, 0.02], [0.9, -0.12], [0.86, -0.5, 0.66, -0.78], [0.3, -0.92, 0, -0.9], [-0.3, -0.92, -0.66, -0.78], [-0.86, -0.5, -0.9, -0.12]])), BH.hair) +
      [[-0.55, -0.86, -0.15, -1.02], [-0.2, -0.92, 0.22, -1.04], [0.18, -0.9, 0.58, -0.88], [-0.96, -0.55, -0.93, -0.1], [0.96, -0.55, 0.93, -0.1], [-0.82, -0.8, -0.72, -0.98], [0.82, -0.8, 0.72, -0.98]]
        .map(([a, b, c, d]) => path(`M${n(a)},${n(HY + b)} Q${n((a + c) / 2)},${n(HY + Math.min(b, d) - 0.05)} ${n(c)},${n(HY + d)}`, 'none', 0.022, BH.hairLine)).join('') +
      line([[-0.32, HY - 0.5], [0.32, HY - 0.5]], '#C9C3BA', 0.018) + line([[-0.24, HY - 0.4], [0.24, HY - 0.4]], '#C9C3BA', 0.018));
    if (variant === 'mu_cat') return g('hat',
      path(qpath(hp([[-0.98, -0.5], [-1.02, -1.5, 0, -1.56], [1.02, -1.5, 0.98, -0.5]])), BH.pith) +
      path(qpath(hp([[0.15, -1.54], [0.9, -1.42, 0.94, -0.55], [0.56, -0.55], [0.58, -1.25, 0.15, -1.54]])), BH.pithShade, 0, '', 'opacity="0.6"') +
      path(`M-0.66,${n(HY - 1.1)} Q-0.52,${n(HY - 1.38)} -0.2,${n(HY - 1.46)}`, 'none', 0.07, BH.pithHi) +
      rect(-1.0, HY - 0.72, 2.0, 0.18, 0.03, BH.pithShade, LW * 0.8) + circ(0, HY - 1.58, 0.09, BH.pithShade, LW * 0.7) +
      path(qpath(hp([[-1.42, -0.42], [-1.2, -0.6, -0.98, -0.56], [0.98, -0.56], [1.2, -0.6, 1.42, -0.42], [1.2, -0.32, 0.98, -0.36], [-0.98, -0.36], [-1.2, -0.32, -1.42, -0.42]])), BH.pith, LW * 0.85));
    // mu_vai (như video): mũ ôm đầu, mép mũ vòng quanh trán rồi kéo xuống hai bên má; nút nhỏ phía trước
    return g('hat',
      path(qpath(hp([[-1.06, 0.14], [-1.14, -1.1, 0, -1.13], [1.14, -1.1, 1.06, 0.14], [0.98, 0.16], [0.86, -0.22, 0.5, -0.33], [0, -0.42, -0.5, -0.33], [-0.86, -0.22, -0.98, 0.16]])), BH.cap) +
      path(qpath(hp([[0.18, -1.1], [0.96, -1.02, 1.04, -0.05], [0.94, -0.12], [0.82, -0.3, 0.56, -0.36], [0.66, -0.86, 0.18, -1.1]])), BH.capHi, 0, '', 'opacity="0.55"') +
      path(`M-0.86,${n(HY - 0.5)} Q-0.76,${n(HY - 0.9)} -0.36,${n(HY - 1.02)}`, 'none', 0.05, '#6A6A62') +
      circ(-0.02, HY - 0.68, 0.06, '#2A2A27', LW * 0.5) + circ(-0.04, HY - 0.7, 0.018, '#B5B5AC', 0));
  };
  const BH_POSE = {
    behind: { f: [[0.7, -2.25], [0.84, -1.8], [0.5, -1.45]], b: [[-0.7, -2.25], [-0.84, -1.8], [-0.5, -1.45]], back: true },
    wave:   { f: [[0.66, -2.2], [1.25, -2.45], [1.35, -3.15]], b: [[-0.74, -2.25], [-0.96, -1.78], [-1.0, -1.35]], kf: 'open' },
    read:   { f: [[0.68, -2.2], [1.1, -1.72], [0.76, -1.24]], b: [[-0.68, -2.2], [-1.1, -1.72], [-0.76, -1.24]] },
    write:  { f: [[0.68, -2.2], [1.08, -1.78], [0.98, -1.38]], b: [[-0.74, -2.25], [-0.96, -1.78], [-1.0, -1.35]] },
    cane:   { f: [[0.68, -2.2], [1.04, -1.76], [1.12, -1.3]], b: [[-0.74, -2.25], [-0.96, -1.78], [-1.0, -1.35]] }
  };
  function bac_ho(o = {}) {
    const variant = o.variant || 'tran', portrait = variant !== 'mu_vai';
    const pose = o.pose || 'behind', light = o.light || (portrait ? 'left' : 'right'), sh = shadeSide(light);
    const expr = BH_ALLOWED.includes(o.expr) ? o.expr : (portrait ? 'neutral' : 'smile');
    const K = BH_AO[o.ao || (portrait ? 'kaki' : 'oliu')] || BH_AO.kaki;
    const P = BH_POSE[pose] || BH_POSE.behind;
    let s = shadow(1.2);
    // chân: quần ka-ki, dép cao su (thấy mu bàn chân)
    s += g('legs', rect(-0.5, -1.0, 0.4, 0.86, 0.06, K.cloth) + rect(0.1, -1.0, 0.4, 0.86, 0.06, K.cloth) + line([[-0.3, -0.95], [-0.3, -0.2]], K.clothShade, 0.022) + line([[0.3, -0.95], [0.3, -0.2]], K.clothShade, 0.022) +
      [-1, 1].map(x => path(`M${n(x * 0.3 - 0.27)},-0.04 L${n(x * 0.3 + 0.27)},-0.04 L${n(x * 0.3 + 0.25)},-0.1 L${n(x * 0.3 - 0.25)},-0.1 Z`, BH.sole, LW * 0.7) +
        path(`M${n(x * 0.3 - 0.22)},-0.1 Q${n(x * 0.3 - 0.22)},-0.24 ${n(x * 0.3)},-0.24 Q${n(x * 0.3 + 0.22)},-0.24 ${n(x * 0.3 + 0.22)},-0.1 Z`, C.hand, LW * 0.75) +
        line([[x * 0.3 - 0.16, -0.17], [x * 0.3 + 0.16, -0.17]], BH.sole, 0.06)).join(''));
    if (P.back) s += armFrom(P.f, K.cloth, 'fist', K.clothShade, 'arm-f', 0.34) + armFrom(P.b, K.cloth, 'fist', K.clothShade, 'arm-b', 0.34);
    // thân: áo ka-ki cổ đứng, 5 cúc, 4 túi có nắp
    let b = torso(K.cloth, 0.86, -2.5, -0.86, 0.36);
    b += sideShade(K.clothShade, 0.86, -2.5, -0.86, 0.26, sh) + sideShade(K.clothHi, 0.86, -2.5, -0.86, 0.08, -sh).replace('opacity="0.7"', 'opacity="0.6"');
    b += line([[0, -2.42], [0, -0.9]], K.clothLine, 0.03);
    b += [-2.25, -1.95, -1.65, -1.35, -1.05].map(y => circ(0.07, y, 0.045, K.clothHi, LW * 0.5)).join('');
    const pocket = (x, y, w, h) => rect(x - w / 2, y, w, h, 0.04, 'none', 0.028, K.clothLine) + path(`M${n(x - w / 2 - 0.02)},${n(y - 0.02)} L${n(x + w / 2 + 0.02)},${n(y - 0.02)} L${n(x + w / 2)},${n(y + 0.1)} Q${n(x)},${n(y + 0.16)} ${n(x - w / 2)},${n(y + 0.1)} Z`, K.clothHi, 0.028, K.clothLine) + circ(x, y + 0.08, 0.03, K.clothHi, 0.02, K.clothLine);
    b += pocket(-0.44, -2.12, 0.36, 0.32) + pocket(0.44, -2.12, 0.36, 0.32) + pocket(-0.46, -1.42, 0.4, 0.42) + pocket(0.46, -1.42, 0.4, 0.42);
    b += path('M-0.62,-1.65 Q-0.7,-1.3 -0.66,-1.0', 'none', 0.022, K.clothLine) + path('M0.66,-1.7 Q0.72,-1.35 0.68,-1.05', 'none', 0.022, K.clothLine);
    b += neckShadow(-2.44, 0.5) + rect(-0.5, -2.74, 1.0, 0.32, 0.1, K.cloth, LW * 0.9) + line([[-0.42, -2.6], [0.42, -2.6]], K.clothShade, 0.02) + circ(0.0, -2.52, 0.05, K.clothHi, LW * 0.5);
    s += g('body', b);
    // đầu
    if (portrait) {
      const cfg = { light, eyeY: 0.12, dx: 0.32, mouthY: 0.46, browY: -0.1, browW: 1.0, browColor: BHP.brow, blush: 0.3, fxTop: 1.4 };
      const top = variant === 'mu_cat' ? bhHead('mu_cat') + [-1, 1].map(x => path(qpath(hp([[x * 0.99, -0.34], [x * 0.86, -0.36, x * 0.85, -0.12], [x * 0.86, 0.02, x * 0.97, 0.04], [x * 1.02, -0.15, x * 0.99, -0.34]])), BHP.hair, LW * 0.6)).join('') : bhpHair(light);
      const softBrows = ['smile', 'neutral', 'calm', 'thinking'].includes(expr) ? g('brows2', bhpBrows(cfg.eyeY)) : '';
      s += head(expr, cfg, top + softBrows, bhpMustache() + bhpBeard(), bhpLines(cfg.eyeY));
    } else {
      const cfg = { light, eyeY: 0.1, dx: 0.33, mouthY: 0.5, browY: -0.08, browW: 1.0, browColor: '#55554F', blush: 0, fxTop: 1.4 };
      s += head(expr, cfg, bhHead('mu_vai') + (['smile', 'neutral', 'calm', 'thinking'].includes(expr) ? g('brows2', bhBrows(cfg.eyeY)) : ''), bhMustache(0.36) + bhBeard(0.5));
    }
    // đồ cầm + tay (bàn tay luôn chạm vật)
    if (pose === 'read') {
      const paper = g('prop', rect(-0.84, -1.86, 1.68, 0.86, 0.03, BH.paper, LW * 0.8) + [-1.7, -1.57, -1.44, -1.31, -1.18].map((y, i) => line([[-0.62, y], [i === 4 ? 0.1 : 0.62, y]], BH.paperLine, 0.03)).join('') +
        path('M0.6,-1.12 Q0.7,-1.06 0.82,-1.09', 'none', 0.02, BH.paperLine));
      s += paper + armFrom(P.b, K.cloth, 'fist', K.clothShade, 'arm-b', 0.34) + armFrom(P.f, K.cloth, 'fist', K.clothShade, 'arm-f', 0.34);
    } else if (pose === 'write') {
      const h = P.f[2];
      s += armFrom(P.b, K.cloth, 'fist', K.clothShade, 'arm-b', 0.34);
      s += g('prop', tube([[h[0] + 0.2, h[1] - 0.34], [h[0] - 0.3, h[1] + 0.5]], 0.07, BH.pen, LW * 0.5) + path(`M${n(h[0] - 0.33)},${n(h[1] + 0.47)} L${n(h[0] - 0.4)},${n(h[1] + 0.62)} L${n(h[0] - 0.25)},${n(h[1] + 0.53)} Z`, '#C9A15A', LW * 0.5) + line([[h[0] + 0.14, h[1] - 0.26], [h[0] + 0.05, h[1] - 0.1]], '#8A8A8A', 0.02));
      s += armFrom(P.f, K.cloth, 'fist', K.clothShade, 'arm-f', 0.34);
    } else if (pose === 'cane') {
      const h = P.f[2];
      s += armFrom(P.b, K.cloth, 'fist', K.clothShade, 'arm-b', 0.34);
      s += g('prop', tube([[h[0] + 0.05, h[1] - 0.05], [h[0] + 0.12, -0.05]], 0.07, BH.wood, LW * 0.6) + path(`M${n(h[0] + 0.05)},${n(h[1] - 0.05)} Q${n(h[0] + 0.05)},${n(h[1] - 0.32)} ${n(h[0] - 0.2)},${n(h[1] - 0.3)}`, 'none', 0.07 + 2 * LW * 0.6, C.line) + path(`M${n(h[0] + 0.05)},${n(h[1] - 0.05)} Q${n(h[0] + 0.05)},${n(h[1] - 0.32)} ${n(h[0] - 0.2)},${n(h[1] - 0.3)}`, 'none', 0.07, BH.wood));
      s += armFrom(P.f, K.cloth, 'fist', K.clothShade, 'arm-f', 0.34);
    } else if (!P.back) {
      s += armFrom(P.b, K.cloth, P.kb || 'fist', K.clothShade, 'arm-b', 0.34) + armFrom(P.f, K.cloth, P.kf || 'fist', K.clothShade, 'arm-f', 0.34);
    }
    return g('nv bac-ho ' + variant, s);
  }

  // ======================================================================
  // NHO SĨ ĐẦU THẾ KỶ XX (tập "Bài ca lưu biệt", 14/12/2026)
  //   BLS.nho_si({variant, pose, expr, light, gong})
  //   variant: htk_1908 (Huỳnh Thúc Kháng 32 tuổi: khăn đóng, áo dài the, ria mảnh)
  //          | htk_1946 (cụ Huỳnh 70 tuổi: khăn đóng, kính tròn, tóc râu bạc)
  //          | pct (Phan Châu Trinh: ria rậm, áo dài xanh đen) | ban_tu (bạn tù, đầu trần) | tai_ong (ông già biên ải, búi tóc, râu dài)
  //   pose: stand | wave | point_finger | surprised | command | point;  gong: true = đeo gông gỗ ở cổ
  // ======================================================================
  const NS = {
    htk_1908: { robe: '#2B2724', shade: '#1C1917', hi: '#4A443E', pants: '#E6DFD0', khan: '#1E1A18', khanHi: '#45403B', hair: C.hair, beard: C.ink, old: false },
    htk_1946: { robe: '#3A3029', shade: '#2A221D', hi: '#5A4D42', pants: '#E6DFD0', khan: '#1E1A18', khanHi: '#45403B', hair: '#E9E6E0', beard: '#EFEEEA', old: true, glasses: true },
    pct:      { robe: '#2C3442', shade: '#1F2530', hi: '#4A556E', pants: '#E6DFD0', khan: '#1E1A18', khanHi: '#45403B', hair: C.hair, beard: '#2A1E16', old: false, bigMus: true },
    ban_tu:   { robe: '#5E5A52', shade: '#46433D', hi: '#7A756C', pants: '#D9D2C2', khan: null, hair: C.hair, beard: null, old: false },
    tai_ong:  { robe: '#7A6A52', shade: '#5E513E', hi: '#96866C', pants: '#5E513E', khan: null, hair: '#ECEAE5', beard: '#EFEEEA', old: true, bun: true, longBeard: true },
    cha_man:  { robe: '#5A4632', shade: '#44352A', hi: '#76604A', pants: '#E6DFD0', khan: '#1E1A18', khanHi: '#45403B', hair: C.hair, beard: '#2A1E16', old: false }
  };
  const khanDong = (K, sh) => g('hat',
    path(qpath(hp([[-1.08, -0.34], [-1.16, -0.9, -1.04, -1.08], [-0.86, -1.22, -0.5, -1.22], [0.5, -1.22], [0.86, -1.22, 1.04, -1.08], [1.16, -0.9, 1.08, -0.34], [0.6, -0.5, 0, -0.52], [-0.6, -0.5, -1.08, -0.34]])), K.khan) +
    path(qpath(hp([[sh * 0.2, -1.21], [sh * 0.5, -1.21], [sh * 0.86, -1.21, sh * 1.04, -1.07], [sh * 1.15, -0.9, sh * 1.07, -0.38], [sh * 0.82, -0.44], [sh * 0.9, -0.96, sh * 0.2, -1.21]])), '#000', 0, '', 'opacity="0.25"') +
    [-0.68, -0.86, -1.03].map(y => path(`M${n(y < -1 ? -1.0 : -1.1)},${n(HY + y + 0.04)} Q0,${n(HY + y - 0.11)} ${n(y < -1 ? 1.0 : 1.1)},${n(HY + y + 0.04)}`, 'none', 0.03, K.khanHi)).join('') +
    line([[-0.38, HY - 0.5], [0.08, HY - 1.2]], K.khanHi, 0.04) + line([[0.38, HY - 0.5], [-0.08, HY - 1.2]], K.khanHi, 0.04) +
    path(`M${n(-sh * 0.8)},${n(HY - 1.1)} Q${n(-sh * 0.5)},${n(HY - 1.2)} ${n(-sh * 0.1)},${n(HY - 1.2)}`, 'none', 0.04, '#6A625A'));
  const nsSideHair = col => path(qpath(hp([[-1.0, -0.34], [-0.8, -0.34], [-0.86, -0.06, -0.97, 0.06]])), col, 0) + path(qpath(hp([[1.0, -0.34], [0.8, -0.34], [0.86, -0.06, 0.97, 0.06]])), col, 0);
  const nsBun = col => g('hair', path(qpath(hp([[-1.02, 0.0], [-1.1, -1.0, 0, -1.1], [1.1, -1.0, 1.02, 0.0], [0.9, -0.3, 0.62, -0.62], [0, -0.72], [-0.62, -0.62], [-0.9, -0.3, -1.02, 0.0]])), col, LW * 0.8) +
    ell(0, HY - 1.2, 0.34, 0.27, col, LW * 0.8) + rect(-0.24, HY - 1.05, 0.48, 0.1, 0.04, '#7A6A52', LW * 0.5) +
    [[-0.5, -0.9, -0.2, -1.04], [0.5, -0.9, 0.2, -1.04], [-0.9, -0.4, -0.8, -0.8], [0.9, -0.4, 0.8, -0.8]].map(([a, b, c, d]) => path(`M${n(a)},${n(HY + b)} Q${n((a + c) / 2)},${n(HY + Math.min(b, d) - 0.05)} ${n(c)},${n(HY + d)}`, 'none', 0.02, '#BDB8AF')).join(''));
  const nsGlasses = eyeY => g('glasses', [-1, 1].map(s => circ(s * 0.31, HY + eyeY, 0.2, '#DCE6EA', 0.034, '#2A2420', 'fill-opacity="0.16"')).join('') +
    path(`M-0.11,${n(HY + eyeY - 0.03)} Q0,${n(HY + eyeY - 0.1)} 0.11,${n(HY + eyeY - 0.03)}`, 'none', 0.032, '#2A2420') +
    [-1, 1].map(s => line([[s * 0.51, HY + eyeY - 0.04], [s * 0.99, HY + eyeY - 0.12]], '#2A2420', 0.032)).join('') +
    [-1, 1].map(s => path(`M${n(s * 0.31 - 0.1)},${n(HY + eyeY - 0.08)} Q${n(s * 0.31 - 0.04)},${n(HY + eyeY - 0.14)} ${n(s * 0.31 + 0.04)},${n(HY + eyeY - 0.15)}`, 'none', 0.02, '#FFFFFF', 'opacity="0.8"')).join(''));
  const nsMus = (y, col, big) => big ? mustacheBar(y, col) : path(qpath(hp([[-0.32, y + 0.06], [-0.2, y - 0.04, 0, y - 0.02], [0.2, y - 0.04, 0.32, y + 0.06], [0.18, y + 0.02, 0, y + 0.03], [-0.18, y + 0.02, -0.32, y + 0.06]])), col, LW * 0.6);
  const nsGoatee = col => path(qpath(hp([[-0.13, 0.66], [0, 0.62, 0.13, 0.66], [0.12, 0.88, 0.02, 1.08], [-0.02, 1.08], [-0.12, 0.88, -0.13, 0.66]])), col, LW * 0.7) + line([[0, HY + 0.72], [0.01, HY + 1.0]], '#BDB8AF', 0.016);
  const nsLongBeard = col => path(qpath(hp([[-0.36, 0.5], [-0.2, 0.62, 0, 0.62], [0.2, 0.62, 0.36, 0.5], [0.42, 1.0, 0.16, 1.5], [0.04, 1.8, 0, 1.86], [-0.04, 1.8, -0.16, 1.5], [-0.42, 1.0, -0.36, 0.5]])), col, LW * 0.75) +
    [[-0.12, 0.8, -0.06, 1.5], [0.1, 0.8, 0.06, 1.55], [0, 0.75, 0.0, 1.7]].map(([a, b, c, d]) => path(`M${n(a)},${n(HY + b)} Q${n((a + c) / 2 + 0.03)},${n(HY + (b + d) / 2)} ${n(c)},${n(HY + d)}`, 'none', 0.016, '#BDB8AF')).join('');
  const nsWrinkles = eyeY => [-1, 1].map(s => line([[s * 0.5, HY + eyeY - 0.02], [s * 0.58, HY + eyeY - 0.06]], '#C4BEB5', 0.018) + line([[s * 0.5, HY + eyeY + 0.04], [s * 0.58, HY + eyeY + 0.05]], '#C4BEB5', 0.018)).join('') +
    path(`M-0.26,${n(HY - 0.3)} Q0,${n(HY - 0.36)} 0.26,${n(HY - 0.3)}`, 'none', 0.016, '#C4BEB5');
  const nsGong = () => g('prop', rect(-1.6, -2.66, 3.2, 0.46, 0.06, '#8A6238', LW) + rect(-1.6, -2.66, 3.2, 0.12, 0.04, '#A57A4C', 0) +
    ell(0, -2.46, 0.46, 0.13, '#5A3F26', LW * 0.7) + line([[0, -2.66], [0, -2.2]], '#5A3F26', 0.03) + [-1.36, -0.8, 0.8, 1.36].map(x => circ(x, -2.43, 0.05, '#3A2A1C', 0)).join('') +
    line([[-1.56, -2.24], [1.56, -2.24]], '#5A3F26', 0.025));
  function nho_si(o = {}) {
    const v = NS[o.variant] ? o.variant : 'htk_1908', K = NS[v], pose = o.pose || 'stand', light = o.light || 'left', sh = shadeSide(light);
    let s = shadow(1.2) + legs(K.pants, C.shoe);
    s += arm('b', pose, K.robe, pose === 'surprised' ? 'open' : 'fist', K.shade);
    let b = torso(K.robe, 0.94, -2.5, -0.4, 0.38) + sideShade(K.shade, 0.94, -2.5, -0.4, 0.32, sh, 0.38);
    b += path(`M${n(-sh * 0.62)},-2.3 Q${n(-sh * 0.7)},-1.5 ${n(-sh * 0.58)},-0.8`, 'none', 0.03, K.hi);
    b += path('M0,-2.48 Q0.32,-2.4 0.58,-2.18 L0.62,-1.86', 'none', 0.036, K.hi) + [[0.24, -2.42], [0.48, -2.28], [0.62, -2.02], [0.62, -1.74]].map(([x, y]) => circ(x, y, 0.042, K.hi, LW * 0.4)).join('');
    b += line([[0, -1.05], [0, -0.44]], K.shade, 0.03) + path('M-0.94,-0.9 Q-0.7,-0.84 -0.5,-0.9', 'none', 0.022, K.hi, 'opacity="0.6"');
    b += neckShadow(-2.46, 0.45) + collar(K.shade, 0.34, -2.66, 0.24);
    s += g('body', b);
    if (v === 'tai_ong' && pose === 'stand') s += g('prop', tube([[1.06, -1.3], [1.2, -0.05]], 0.08, '#6B4A2E', LW * 0.7) + tube([[1.0, -1.3], [0.98, -4.3]], 0.08, '#6B4A2E', LW * 0.7));
    const cfg = { light, eyeY: 0.18, dx: 0.31, mouthY: 0.56, browY: -0.04, browW: K.old ? 1.0 : 1.3, browColor: K.old ? '#B9B3A8' : C.ink, blush: K.old ? 0.15 : 0.35, fxTop: 1.8 };
    let hat = '';
    if (K.khan) hat += nsSideHair(K.hair) + khanDong(K, sh);
    else if (K.bun) hat += nsBun(K.hair);
    else hat += tocHS(sh);
    if (K.glasses) hat += nsGlasses(cfg.eyeY);
    let beard = '';
    if (K.beard && !K.longBeard) beard += nsMus(0.42, K.beard, K.bigMus);
    if (K.old && !K.longBeard) beard += nsGoatee(K.beard);
    if (K.longBeard) beard += nsMus(0.42, K.beard, false) + nsLongBeard(K.beard);
    s += head(o.expr || 'calm', cfg, hat, beard, K.old ? nsWrinkles(cfg.eyeY) : '');
    s += arm('f', pose, K.robe, pose === 'point_finger' || pose === 'point' ? 'finger' : pose === 'wave' || pose === 'surprised' ? 'open' : 'fist', K.shade);
    if (o.gong) s += nsGong();
    return g('nv nho-si ' + v, s);
  }

  // ======================================================================
  // NGƯỜI MIỀN TÂY 1940–2020 (tập "Mẹ Mẫn", 16/12/2026) – lần đầu có nữ chính.
  //   BLS.mien_tay({variant, pose, expr, light, t, wind, skin, nonTaiBeo, gun, baby, scissors, lamp})
  //   variant: man_17 (cô Mẫn 17 tuổi, tóc dài, bà ba trắng) | man_32 (bà Mẫn 1952–1958: bà ba nâu, tóc búi) | man_linh ("anh" Mẫn: tóc ngắn, bà ba đen, khăn rằn)
  //          | man_tu (bà Mẫn trong tù: áo tù sọc xám, tóc cột) | man_gia (má Mẫn tuổi già: tóc bạc búi, mắt mờ)
  //          | me_ba (mẹ cô Mẫn: bà ba tím than, tóc búi) | tram (em gái: tóc thắt bím, bà ba xanh lá)
  //          | han (Ngọc Hân lớn: sơ mi xanh nhạt) | han_nho (Hân đi học) | muoi_be (anh Mười Bé) | hung_nho (Hưng 10 tuổi)
  //          | hung_linh (Hưng 15 tuổi) | dong_doi_1..4 (đồng đội, mỗi người một kiểu) | ban_tu_nu_1..2 (bạn tù nữ)
  //   pose: stand | wave | point | surprised | cradle (bế em bé) | cut (giơ kéo sau gáy) | clasp (hai tay đưa ra trước)
  //         | lamp (giơ đèn dầu) | reach (đưa tay về trước) | salute (chào) | hug (dang tay ôm)
  //   skin: 'pale' | 'warm' | 'tan' | 'deep' (đổi màu da để đám đông không một màu)
  //   hair: ghi đè kiểu tóc (long | boy | tail | bob | bun | braid | part | kid | buzz); cloth: [màu áo, bóng, sáng]
  //   baby: true | 'cry' (khi pose = cradle); wind: 0..1 tóc dài bay theo gió (dùng thêm t để lay)
  // ======================================================================
  const SKIN = { pale: null, warm: ['#F6E9DC', '#E2CDB8', '#EEDDCB'], tan: ['#EED8C0', '#D4B898', '#E4CAAC'], deep: ['#E2C2A0', '#C4A07C', '#D6B18C'] };
  const MT = {
    man_17:    { f: 1, cloth: '#EFE6D2', shade: '#D2C6AC', hi: '#FFFFFF', pants: '#231C18', hair: 'long', hc: C.hair, mole: 1, skin: 'warm' },
    man_linh:  { f: 1, cloth: '#2E2B28', shade: '#1E1C1A', hi: '#4E4A45', pants: '#26221F', hair: 'boy', hc: C.hair, mole: 1, khan: 1, skin: 'tan' },
    man_tu:    { f: 1, cloth: '#8A8E92', shade: '#6E7276', hi: '#A8ACB0', pants: '#6E7276', hair: 'tail', hc: '#2E241F', mole: 1, stripes: 1, thin: 1, skin: 'warm' },
    man_32:    { f: 1, cloth: '#6A5646', shade: '#524234', hi: '#86705E', pants: '#231C18', hair: 'bun', hc: C.hair, mole: 1, skin: 'tan' },
    man_gia:   { f: 1, cloth: '#B39674', shade: '#94785A', hi: '#CDB394', pants: '#3A2E26', hair: 'bun', hc: '#E9E6E0', mole: 1, old: 1, skin: 'warm' },
    me_ba:     { f: 1, cloth: '#3E3552', shade: '#2C253C', hi: '#5E5276', pants: '#1E1A18', hair: 'bun', hc: '#2A201C', aged: 1, skin: 'tan' },
    tram:      { f: 1, cloth: '#A9C29A', shade: '#8AA57C', hi: '#C8DABA', pants: '#231C18', hair: 'braid', hc: C.hair, skin: 'warm' },
    han:       { f: 1, cloth: '#A8C4DC', shade: '#88A6C0', hi: '#C8DCEE', pants: '#3A3A44', hair: 'tail', hc: '#2A1E18', shirt: 1, skin: 'warm' },
    han_nho:   { f: 1, cloth: '#F4F1EA', shade: '#D6CFC2', hi: '#FFFFFF', pants: '#2E3F5C', hair: 'braid', hc: '#2A1E18', shirt: 1, skin: 'warm' },
    muoi_be:   { f: 0, cloth: '#3E3C38', shade: '#2A2926', hi: '#5E5A54', pants: '#2A2622', hair: 'part', hc: C.hair, khan: 1, skin: 'tan' },
    hung_nho:  { f: 0, cloth: '#5A7EA6', shade: '#45658A', hi: '#7EA0C4', pants: '#4A3A2E', hair: 'kid', hc: C.hair, shorts: 1, patch: 1, skin: 'tan' },
    hung_linh: { f: 0, cloth: '#33302C', shade: '#22201D', hi: '#504B45', pants: '#26221F', hair: 'kid', hc: C.hair, khan: 1, skin: 'tan' },
    dong_doi_1:{ f: 0, cloth: '#5E6A44', shade: '#4A5534', hi: '#7A865C', pants: '#2A2622', hair: 'part', hc: C.hair, khan: 1, skin: 'deep' },
    dong_doi_2:{ f: 0, cloth: '#46505E', shade: '#353D48', hi: '#626E7E', pants: '#2A2622', hair: 'buzz', hc: '#2A201C', skin: 'warm' },
    dong_doi_3:{ f: 1, cloth: '#6A4A3A', shade: '#523828', hi: '#866250', pants: '#231C18', hair: 'tail', hc: C.hair, khan: 1, skin: 'tan' },
    dong_doi_4:{ f: 0, cloth: '#7A6A4E', shade: '#5E513A', hi: '#968668', pants: '#3A2E26', hair: 'kid', hc: '#3A2A20', aged: 1, skin: 'deep' },
    ban_tu_nu_1:{ f: 1, cloth: '#7E8286', shade: '#64686C', hi: '#9A9EA2', pants: '#64686C', hair: 'bun', hc: '#2A201C', stripes: 1, thin: 1, skin: 'tan' },
    ban_tu_nu_2:{ f: 1, cloth: '#868A84', shade: '#6C706A', hi: '#A2A6A0', pants: '#6C706A', hair: 'bob', hc: '#3A2A20', stripes: 1, thin: 1, skin: 'deep' }
  };
  const MT_POSE = {
    cradle: { f: [[0.66, -2.2], [0.96, -1.42], [-0.36, -1.32]], b: [[-0.66, -2.2], [-1.0, -1.7], [0.1, -1.9]], kf: 'open', kb: 'open' },
    cut:    { f: [[0.66, -2.2], [1.15, -2.85], [0.78, -3.55]], b: [[-0.66, -2.2], [-1.25, -2.95], [-0.86, -3.75]], kf: 'fist', kb: 'fist' },
    clasp:  { f: [[0.66, -2.2], [0.86, -1.72], [0.3, -1.58]], b: [[-0.66, -2.2], [-0.86, -1.72], [-0.2, -1.62]], kf: 'fist', kb: 'fist' },
    lamp:   { f: [[0.66, -2.2], [1.22, -2.05], [1.32, -2.62]], b: [[-0.66, -2.2], [-0.98, -1.75], [-1.04, -1.25]], kf: 'fist', kb: 'fist' },
    reach:  { f: [[0.66, -2.2], [1.3, -2.28], [1.95, -2.34]], b: [[-0.66, -2.2], [-0.98, -1.75], [-1.04, -1.25]], kf: 'open', kb: 'fist' },
    salute: { f: [[0.66, -2.2], [1.3, -2.7], [0.78, -3.55]], b: [[-0.66, -2.2], [-0.98, -1.75], [-1.04, -1.25]], kf: 'open', kb: 'fist' },
    hug:    { f: [[0.66, -2.2], [1.35, -2.4], [1.75, -2.9]], b: [[-0.66, -2.2], [-1.35, -2.4], [-1.75, -2.9]], kf: 'open', kb: 'open' }
  };
  const mtArm = (side, pose) => { const p = MT_POSE[pose]; if (p) return p[side]; return armPts(side, pose); };
  const mtKind = (side, pose) => { const p = MT_POSE[pose]; if (p) return side === 'f' ? p.kf : p.kb; if (side === 'f') return pose === 'point' ? 'finger' : pose === 'wave' || pose === 'surprised' ? 'open' : 'fist'; return pose === 'surprised' ? 'open' : 'fist'; };
  // tóc
  const mtCap = (col, part = 'mid') => {
    const inner = part === 'mid'
      ? [[0.94, 0.02], [0.9, -0.42, 0.6, -0.66], [0.3, -0.84, 0.04, -0.86], [0, -0.74], [-0.04, -0.86], [-0.3, -0.84, -0.6, -0.66], [-0.9, -0.42, -0.94, 0.02]]
      : [[0.94, -0.1], [0.84, -0.5, 0.5, -0.66], [0.1, -0.76, -0.3, -0.7], [-0.7, -0.6, -0.94, -0.1]];
    return path(qpath(hp([[-1.06, 0.12], [-1.16, -0.7, -0.84, -1.04], [-0.46, -1.22, 0, -1.22], [0.46, -1.22, 0.84, -1.04], [1.16, -0.7, 1.06, 0.12], ...inner])), col);
  };
  const mtSheen = (col, sh) => path(qpath(hp([[sh * 0.3, -1.16], [sh * 0.82, -1.02, sh * 0.98, -0.5], [sh * 0.86, -0.56], [sh * 0.72, -0.9, sh * 0.3, -1.04]])), col, 0, '', 'opacity="0.55"');
  const mtStrands = (col, pts) => pts.map(([a, b, c, d]) => path(`M${n(a)},${n(HY + b)} Q${n((a + c) / 2 + (a > 0 ? 0.05 : -0.05))},${n(HY + (b + d) / 2)} ${n(c)},${n(HY + d)}`, 'none', 0.024, col)).join('');
  // phần tóc nằm sau thân (tóc dài, đuôi tóc, bím)
  const mtHairBack = (K, wind, t) => {
    const col = K.hc, sw = Math.sin((t || 0) * 2.2) * 0.08 * (0.3 + wind), wx = wind * 0.9;
    if (K.hair === 'long') {
      const y2 = -1.15, dx = wx + sw;
      return g('hair-back', path(`M-1.02,${n(HY)} Q-1.3,${n(HY + 1.4)} ${n(-1.05 + dx)},${n(y2)} Q${n(0 + dx)},${n(y2 + 0.22)} ${n(1.05 + dx)},${n(y2)} Q1.3,${n(HY + 1.4)} 1.02,${n(HY)} Q0,${n(HY - 1.5)} -1.02,${n(HY)} Z`, col) +
        [-0.7, -0.25, 0.25, 0.7].map(x => path(`M${n(x * 1.2)},${n(HY + 0.8)} Q${n(x * 1.25 + dx * 0.5)},${n(HY + 1.8)} ${n(x + dx)},${n(y2 + 0.02)}`, 'none', 0.028, '#4A3C34', 'opacity="0.7"')).join(''));
    }
    if (K.hair === 'tail') return g('hair-back', path(`M-0.7,${n(HY + 0.7)} Q${n(-0.95 - sw)},${n(HY + 1.6)} ${n(-0.62 - sw)},${n(HY + 2.0)} L${n(0.62 + sw)},${n(HY + 2.0)} Q${n(0.95 + sw)},${n(HY + 1.6)} 0.7,${n(HY + 0.7)} Z`, col));
    if (K.hair === 'bob') return g('hair-back', path(`M-1.14,${n(HY - 0.2)} Q-1.24,${n(HY + 0.9)} -0.9,${n(HY + 1.05)} L0.9,${n(HY + 1.05)} Q1.24,${n(HY + 0.9)} 1.14,${n(HY - 0.2)} Z`, col));
    return '';
  };
  // bím tóc: một dải liền thon dần, vân tết chữ V chạy dọc, cột dây ở đuôi
  const mtBraids = (col) => g('hair', [-1, 1].map(s => {
    const x0 = s * 0.88, y0 = HY + 0.3, x1 = s * 0.74, y1 = HY + 1.95, w0 = 0.15, w1 = 0.09;
    let b = path(`M${n(x0 - w0)},${n(y0)} Q${n(x0 - w0 + s * 0.06)},${n((y0 + y1) / 2)} ${n(x1 - w1)},${n(y1)} L${n(x1 + w1)},${n(y1)} Q${n(x0 + w0 + s * 0.06)},${n((y0 + y1) / 2)} ${n(x0 + w0)},${n(y0)} Z`, col, LW * 0.8);
    for (let i = 1; i < 8; i++) { const k = i / 8, x = lerpN(x0, x1, k) + s * 0.03 * Math.sin(k * 3.1), y = lerpN(y0, y1, k), w = lerpN(w0, w1, k) * 0.85;
      b += path(`M${n(x - w)},${n(y - 0.07)} Q${n(x)},${n(y + 0.05)} ${n(x + w)},${n(y - 0.07)}`, 'none', 0.022, '#5A4A40'); }
    b += path(`M${n(x0 - w0 * 0.3)},${n(y0 + 0.1)} Q${n(lerpN(x0, x1, 0.5) - w0 * 0.3)},${n((y0 + y1) / 2)} ${n(x1 - w1 * 0.3)},${n(y1 - 0.1)}`, 'none', 0.02, '#4A3C34', 'opacity="0.6"');
    return b + rect(x1 - 0.1, y1 - 0.04, 0.2, 0.08, 0.03, '#C9564A', LW * 0.5) + path(`M${n(x1 - 0.08)},${n(y1 + 0.04)} L${n(x1)},${n(y1 + 0.26)} L${n(x1 + 0.08)},${n(y1 + 0.04)} Z`, col, LW * 0.6);
  }).join(''));
  const lerpN = (a, b, k) => a + (b - a) * k;
  const mtHairFront = (K, sh) => {
    const col = K.hc, light = K.hc === '#E9E6E0' ? '#FFFFFF' : C.hairSheen, arc = K.hc === '#E9E6E0' ? '#9E978C' : C.hairArc;
    switch (K.hair) {
      case 'long': case 'tail': case 'bob':
        return g('hair', mtCap(col, 'mid') + mtSheen(light, sh) + mtStrands(arc, [[-0.5, -0.9, -0.8, -0.4], [0.5, -0.9, 0.8, -0.4], [-0.2, -1.1, -0.45, -0.85], [0.2, -1.1, 0.45, -0.85]]) +
          (K.hair === 'long' ? [-1, 1].map(s => path(qpath(hp([[s * 0.98, -0.1], [s * 1.06, 0.5, s * 0.96, 1.1], [s * 0.82, 1.1], [s * 0.9, 0.5, s * 0.84, -0.1]])), col, LW * 0.8)).join('') : ''));
      case 'braid': return mtBraids(col) + g('hair', mtCap(col, 'mid') + mtSheen(light, sh));
      case 'bun':
        return g('hair', ell(0, HY - 1.08, 0.44, 0.34, col, LW * 0.85) + mtCap(col, 'mid') + mtSheen(light, sh) + mtStrands(arc, [[-0.55, -0.88, -0.86, -0.3], [0.55, -0.88, 0.86, -0.3], [-0.2, -1.12, -0.12, -1.3], [0.22, -1.12, 0.14, -1.3]]) +
          (K.old ? line([[-0.56, HY - 1.34], [0.52, HY - 1.2]], '#6E5640', 0.045) : rect(-0.3, HY - 1.02, 0.6, 0.08, 0.04, '#2E2A40', LW * 0.5)));
      case 'boy':
        return g('hair', path(qpath(hp([[-1.06, -0.1], [-1.16, -1.2, -0.2, -1.38], [0.4, -1.5, 0.8, -1.24], [1.16, -1.0, 1.06, -0.1], [0.92, -0.42], [0.78, -0.64, 0.56, -0.58], [0.4, -0.78], [0.18, -0.6], [-0.06, -0.8], [-0.3, -0.6], [-0.56, -0.74], [-0.8, -0.5], [-0.94, -0.42]])), col) +
          mtSheen(light, sh) + mtStrands(arc, [[-0.3, -1.3, 0.1, -1.0], [0.2, -1.36, 0.5, -1.0]]) + hairSides());
      case 'part': return tocHS(sh) + g('hair', hairSides());
      case 'kid':
        return g('hair', path(qpath(hp([[-1.04, -0.2], [-1.12, -1.3, 0, -1.36], [1.12, -1.3, 1.04, -0.2], [0.9, -0.56, 0.6, -0.6], [0.3, -0.66, 0, -0.62], [-0.3, -0.66, -0.6, -0.6], [-0.9, -0.56, -1.04, -0.2]])), col) + mtSheen(light, sh) + hairSides());
      case 'buzz':
        return g('hair', path(qpath(hp([[-1.0, -0.3], [-1.04, -1.14, 0, -1.18], [1.04, -1.14, 1.0, -0.3], [0.86, -0.7, 0, -0.74], [-0.86, -0.7, -1.0, -0.3]])), '#4A3E36') + hairSides());
    }
    return '';
  };
  // nón tai bèo
  const nonTaiBeo = (big = 1) => g('hat', `<g transform="translate(0 ${n(HY)}) scale(${n(big)}) translate(0 ${n(-HY)})">` +
    path(qpath(hp([[-0.98, -0.62], [-1.02, -1.46, 0, -1.5], [1.02, -1.46, 0.98, -0.62]])), '#6F7A4C') +
    path(qpath(hp([[0.2, -1.48], [0.94, -1.34, 0.96, -0.66], [0.6, -0.66], [0.64, -1.2, 0.2, -1.48]])), '#56603A', 0, '', 'opacity="0.6"') +
    rect(-0.99, HY - 0.86, 1.98, 0.18, 0.04, '#56603A', LW * 0.7) +
    path(qpath(hp([[-1.6, -0.36], [-1.36, -0.72, -0.96, -0.74], [0.96, -0.74], [1.36, -0.72, 1.6, -0.36], [1.1, -0.44, 0, -0.46], [-1.1, -0.44, -1.6, -0.36]])), '#7A8656') +
    [-0.5, 0, 0.5].map(k => path(`M${n(-1.42 - k * 0.04)},${n(HY - 0.44 - k * 0.08)} Q0,${n(HY - 0.62 - k * 0.1)} ${n(1.42 + k * 0.04)},${n(HY - 0.44 - k * 0.08)}`, 'none', 0.018, '#56603A', 'stroke-dasharray="0.06 0.05"')).join('') + '</g>');
  // khăn rằn quấn cổ: nền đen, ô trắng
  const khanRan = () => g('khan',
    path('M-0.62,-2.56 Q0,-2.3 0.62,-2.56 L0.6,-2.36 Q0,-2.1 -0.6,-2.36 Z', '#2A2826', LW * 0.8) +
    path('M-0.56,-2.46 Q0,-2.2 0.56,-2.46', 'none', 0.05, '#EDE8DC', 'stroke-dasharray="0.07 0.07"') +
    path('M0.12,-2.3 L0.04,-1.72 L0.24,-1.76 L0.3,-2.3 Z', '#2A2826', LW * 0.7) + line([[0.14, -2.2], [0.1, -1.82]], '#EDE8DC', 0.04, 'stroke-dasharray="0.06 0.06"') +
    path('M0.3,-2.32 L0.42,-1.82 L0.58,-1.9 L0.44,-2.36 Z', '#2A2826', LW * 0.7) + line([[0.4, -2.28], [0.48, -1.92]], '#EDE8DC', 0.04, 'stroke-dasharray="0.06 0.06"') +
    circ(0.22, -2.32, 0.09, '#2A2826', LW * 0.6));
  // em bé quấn khăn rằn
  const babyBundle = (cry) => g('prop', '<g transform="translate(0.05 -1.72) scale(-1.25 1.25) translate(-0.05 1.72)">' +
    `<g transform="rotate(-14 0.05 -1.7)">` + ell(0.05, -1.7, 0.62, 0.3, '#2A2826', LW * 0.9) +
    [-0.3, 0, 0.3].map(x => line([[x, -1.92], [x + 0.06, -1.48]], '#EDE8DC', 0.04, 'stroke-dasharray="0.06 0.06"')).join('') + '</g>' +
    circ(0.5, -1.86, 0.2, '#F6E1D2', LW * 0.8) + ell(0.5, -1.9, 0.2, 0.08, '#2A2826', 0, '', 'opacity="0.0"') +
    (cry ? line([[0.42, -1.9], [0.47, -1.88]], C.ink, 0.025) + line([[0.53, -1.88], [0.58, -1.9]], C.ink, 0.025) + ell(0.5, -1.78, 0.05, 0.04, C.mouthIn, 0)
      : path('M0.41,-1.89 Q0.445,-1.86 0.48,-1.89', 'none', 0.02, C.ink) + path('M0.52,-1.89 Q0.555,-1.86 0.59,-1.89', 'none', 0.02, C.ink) + ell(0.43, -1.8, 0.04, 0.02, C.blush, 0, '', 'opacity="0.8"') + ell(0.58, -1.8, 0.04, 0.02, C.blush, 0, '', 'opacity="0.8"')) + '</g>');
  const scissorsAt = ([x, y]) => g('prop', `<g transform="translate(${n(x)} ${n(y)}) rotate(-60)">` +
    line([[0, 0], [0.62, -0.06]], '#C9CED2', 0.07) + line([[0, 0], [0.62, 0.06]], '#AEB4B8', 0.07) + circ(-0.12, -0.08, 0.08, 'none', 0.035, '#4A4642') + circ(-0.12, 0.08, 0.08, 'none', 0.035, '#4A4642') + circ(0.02, 0, 0.03, '#4A4642', 0) + '</g>');
  const lampAt = ([x, y]) => g('prop', `<g transform="translate(${n(x)} ${n(y - 0.12)}) scale(1.9)">` + ell(0, 0, 0.18, 0.1, '#8C6A3C', LW * 0.7) +
    path('M-0.1,-0.04 Q-0.16,-0.36 0,-0.5 Q0.16,-0.36 0.1,-0.04 Z', '#F4ECDA', LW * 0.6, C.line, 'opacity="0.85"') + path('M0,-0.12 Q-0.05,-0.22 0,-0.34 Q0.05,-0.22 0,-0.12 Z', '#FFC24A', 0) + '</g>');
  function mien_tay(o = {}) {
    const v = MT[o.variant] ? o.variant : 'man_17', K = Object.assign({}, MT[v], o.hair ? { hair: o.hair } : {}, o.cloth ? { cloth: o.cloth[0], shade: o.cloth[1], hi: o.cloth[2] } : {}), pose = o.pose || 'stand', light = o.light || 'left', sh = shadeSide(light), t = o.t || 0;
    const w = K.thin ? 0.76 : K.f ? 0.8 : 0.86, y1 = K.shirt ? -0.9 : -0.7, aw = K.f ? 0.32 : 0.36;
    let s = shadow(1.1) + mtHairBack(K, o.wind || 0, t);
    // chân: quần ống rộng hoặc quần cụt, chân đất / dép
    let lg = '';
    if (K.shorts) lg += rect(-0.45, -0.62, 0.3, 0.56, 0.06, C.face) + rect(0.15, -0.62, 0.3, 0.56, 0.06, C.face) + rect(-0.54, -1.0, 0.5, 0.44, 0.06, K.pants) + rect(0.04, -1.0, 0.5, 0.44, 0.06, K.pants);
    else lg += rect(-0.56, -1.0, 0.5, 0.86, 0.08, K.pants) + rect(0.06, -1.0, 0.5, 0.86, 0.08, K.pants) + line([[-0.31, -0.9], [-0.33, -0.2]], '#000', 0.02, 'opacity="0.3"') + line([[0.31, -0.9], [0.33, -0.2]], '#000', 0.02, 'opacity="0.3"');
    lg += path('M-0.58,-0.06 Q-0.58,-0.2 -0.32,-0.2 Q-0.08,-0.2 -0.08,-0.06 Z', C.face) + path('M0.08,-0.06 Q0.08,-0.2 0.32,-0.2 Q0.58,-0.2 0.58,-0.06 Z', C.face);
    if (!K.shorts && v !== 'hung_linh') lg += rect(-0.6, -0.08, 0.56, 0.07, 0.03, '#3A2E26', 0) + rect(0.04, -0.08, 0.56, 0.07, 0.03, '#3A2E26', 0) + line([[-0.46, -0.18], [-0.22, -0.1]], '#3A2E26', 0.04) + line([[0.22, -0.1], [0.46, -0.18]], '#3A2E26', 0.04);
    s += g('legs', lg);
    if (o.gun) s += g('prop', tube([[-0.78, -0.62], [0.02, -1.9]], 0.2, '#6B4A2E', LW * 0.8) + tube([[-0.02, -1.84], [1.4, -4.1]], 0.08, '#2E2A28', LW * 0.7) + tube([[1.12, -3.65], [1.4, -4.1]], 0.1, '#2E2A28', LW * 0.7));
    s += armFrom(mtArm('b', pose), K.cloth, mtKind('b', pose), K.shade, 'arm-b', aw);
    // thân: áo bà ba (cổ tròn, hàng nút giữa, hai túi dưới, xẻ tà) hoặc sơ mi
    let b = torso(K.cloth, w, -2.5, y1, 0.34) + sideShade(K.shade, w, -2.5, y1, 0.26, sh, 0.34);
    if (K.stripes) for (let x = -w + 0.16; x < w - 0.05; x += 0.22) b += line([[x, -2.42], [x, y1 + 0.04]], K.shade, 0.05, 'opacity="0.8"');
    b += path(`M${n(-sh * (w - 0.24))},-2.3 Q${n(-sh * (w - 0.18))},-1.6 ${n(-sh * (w - 0.28))},${n(y1 + 0.2)}`, 'none', 0.03, K.hi);
    if (K.shirt) b += collar(K.shade, 0.36, -2.62, 0.2) + [-2.2, -1.85, -1.5, -1.15].map(y => circ(0, y, 0.04, K.shade, LW * 0.4)).join('') + line([[0, -2.45], [0, y1 + 0.05]], K.shade, 0.03) + rect(-0.58, -2.2, 0.36, 0.3, 0.04, K.shade, LW * 0.5);
    else {
      b += path('M-0.34,-2.5 Q0,-2.28 0.34,-2.5', 'none', 0.04, K.shade) + line([[0.02, -2.32], [0.02, y1 + 0.06]], K.shade, 0.028) +
        [-2.14, -1.84, -1.54, -1.24].map(y => circ(0.02, y, 0.04, K.hi, LW * 0.45)).join('') +
        rect(-w + 0.12, -1.3, 0.42, 0.36, 0.05, 'none', 0.03, K.shade) + rect(w - 0.54, -1.3, 0.42, 0.36, 0.05, 'none', 0.03, K.shade) +
        line([[-w + 0.06, y1 - 0.24], [-w + 0.06, y1]], K.shade, 0.03) + line([[w - 0.06, y1 - 0.24], [w - 0.06, y1]], K.shade, 0.03);
    }
    if (K.old) b += path(`M${n(-w)},-2.2 Q0,-2.62 ${n(w)},-2.2`, 'none', 0.04, K.shade) + path(`M${n(-w + 0.1)},-2.0 Q0,-2.3 ${n(w - 0.1)},-2.0`, 'none', 0.025, K.shade, 'opacity="0.6"');
    if (K.patch) b += rect(0.24, -1.9, 0.3, 0.26, 0.03, '#8A9AAE', LW * 0.6) + line([[0.27, -1.86], [0.5, -1.68]], '#45658A', 0.02, 'stroke-dasharray="0.04 0.03"');
    b += neckShadow(-2.46, 0.4);
    s += g('body', b);
    if (K.khan) s += khanRan();
    // đầu
    const cfg = { light, eyeY: 0.18, dx: K.f ? 0.3 : 0.32, mouthY: K.f ? 0.54 : 0.56, browY: -0.04, browW: K.f ? 1.1 : 1.35, browColor: K.old ? '#B9B3A8' : C.ink, blush: K.f ? (K.old ? 0.3 : 0.6) : 0.4, fxTop: 1.8 };
    let top = mtHairFront(K, sh);
    if (o.nonTaiBeo || (K.hair === 'kid' && v === 'hung_linh' && o.nonTaiBeo !== false)) top += nonTaiBeo(v === 'hung_linh' ? 1.14 : 1);
    if (K.f && !K.old) top += g('lash', [-1, 1].map(s2 => line([[s2 * (cfg.dx + 0.075), HY + cfg.eyeY - 0.015], [s2 * (cfg.dx + 0.145), HY + cfg.eyeY - 0.06]], C.ink, 0.026) + line([[s2 * (cfg.dx + 0.06), HY + cfg.eyeY - 0.06], [s2 * (cfg.dx + 0.11), HY + cfg.eyeY - 0.115]], C.ink, 0.022)).join('')) + ell(0, HY + cfg.mouthY + 0.06, 0.075, 0.03, '#D98C86', 0, '', 'opacity="0.55"');
    if (K.mole) top += circ(-0.4, HY + cfg.eyeY + 0.24, 0.028, '#6A4A3A', 0);
    if (K.cloudy) top += g('cloudy', [-1, 1].map(s2 => circ(s2 * cfg.dx, HY + cfg.eyeY + 0.01, 0.085, '#C4CBD2', 0, '', 'opacity="0.55"')).join(''));
    const WL = '#B9A898';
    const oldMarks = () => [-0.34, -0.25, -0.16].map((y, i) => path(`M${n(-0.36 + i * 0.04)},${n(HY + y - 0.2)} Q0,${n(HY + y - 0.26)} ${n(0.36 - i * 0.04)},${n(HY + y - 0.2)}`, 'none', 0.02, WL)).join('') +
      [-1, 1].map(s2 => path(`M${n(s2 * 0.2)},${n(HY + cfg.eyeY + 0.12)} Q${n(s2 * 0.3)},${n(HY + cfg.eyeY + 0.17)} ${n(s2 * 0.42)},${n(HY + cfg.eyeY + 0.12)}`, 'none', 0.02, WL) +
        [0, 1, 2].map(k => line([[s2 * 0.47, HY + cfg.eyeY - 0.04 + k * 0.05], [s2 * 0.6, HY + cfg.eyeY - 0.08 + k * 0.08]], WL, 0.018)).join('') +
        path(`M${n(s2 * 0.3)},${n(HY + 0.36)} Q${n(s2 * 0.4)},${n(HY + 0.52)} ${n(s2 * 0.3)},${n(HY + 0.68)}`, 'none', 0.022, WL) +
        path(`M${n(s2 * 0.62)},${n(HY + 0.5)} Q${n(s2 * 0.6)},${n(HY + 0.72)} ${n(s2 * 0.46)},${n(HY + 0.86)}`, 'none', 0.02, WL)).join('') +
      circ(0.56, HY - 0.12, 0.035, '#CDB49A', 0) + circ(0.64, HY + 0.02, 0.025, '#CDB49A', 0) + circ(-0.6, HY - 0.3, 0.03, '#CDB49A', 0);
    const extra = K.old ? oldMarks() : K.aged ? nsWrinkles(cfg.eyeY) : '';
    s += K.old ? `<g transform="translate(0.06 0.16) rotate(4 0 -2.5)">${head(o.expr || 'calm', cfg, top, '', extra)}</g>` : head(o.expr || 'calm', cfg, top, '', extra);
    if (o.cane) s += g('prop', tube([[1.04, -1.25], [1.16, -0.05]], 0.08, '#6B4A2E', LW * 0.7) + path('M1.04,-1.25 Q1.02,-1.5 0.78,-1.46', 'none', 0.08 + 2 * LW * 0.7, C.line) + path('M1.04,-1.25 Q1.02,-1.5 0.78,-1.46', 'none', 0.08, '#6B4A2E'));
    if (pose === 'lamp' && o.lamp !== false) s += lampAt(mtArm('f', pose)[2]);
    s += armFrom(mtArm('f', pose), K.cloth, mtKind('f', pose), K.shade, 'arm-f', aw);
    if (pose === 'cradle' && o.baby) s += `<g transform="translate(0 -1.66) scale(1.45) translate(0 1.66)">${babyBundle(o.baby === 'cry')}</g>`;
    if (pose === 'cut' && o.scissors !== false) s += scissorsAt(mtArm('b', pose)[2]);
    let out = g('nv mien-tay ' + v, s);
    const sk = SKIN[o.skin || K.skin];
    if (sk) out = out.split(C.face).join(sk[0]).split(C.faceShade).join(sk[1]).split(C.handShade).join(sk[2]);
    return out;
  }

  function place(svg, { x = 0, y = 0, h = 900, flip = false } = {}) {
    const s = h / 5.2;
    return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(flip ? -s : s)} ${n(s)})">${svg}</g>`;
  }

  root.BLS = {
    COLORS: C, POSES, HOST_POSES: Object.keys(HOST_POSE), host, badge, hoang, tran_thu_do, gia_long, nguyen_anh_young, ly_thuong_kiet,
    linh_ly_tran, linh_tong, quan_tong, tong, TONG_KINDS: Object.keys(TONG_KIND), TONG_POSES: Object.keys(TONG_POSE), dan, DAN_KINDS: Object.keys(DAN), bac_ho, BAC_HO_EXPRESSIONS: BH_ALLOWED, nho_si, NHO_SI_VARIANTS: Object.keys(NS), mien_tay, MIEN_TAY_VARIANTS: Object.keys(MT), MIEN_TAY_POSES: ['stand', 'wave', 'point', 'surprised', ...Object.keys(MT_POSE)], place,
    EXPRESSIONS: Object.keys(EXPRS), EXPR_LABELS, blinking: fn => { BLINK_ON = true; try { return fn(); } finally { BLINK_ON = false; } },
    HOST_EXPRESSIONS: ['neutral', 'happy', 'smile', 'laugh', 'wink', 'shy', 'surprised', 'shocked', 'scared', 'worried', 'sad', 'cry', 'angry', 'furious', 'smug', 'annoyed', 'thinking', 'confused', 'serious', 'determined']
  };
})(typeof window !== 'undefined' ? window : globalThis);
