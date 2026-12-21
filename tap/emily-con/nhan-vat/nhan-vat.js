/*
 * Bản chép cho tập "Ê-mi-li, con..." (19/12/2026), từ shorts/tinh-bao-chong-my/nhan-vat/nhan-vat.js (không sửa tệp gốc).
 * Thêm người: morrison (Norman Morrison 1965), anne / anne_gia (vợ, 1965 và 1999), emily_be (bé Emily 18 tháng), emily (năm 1999),
 *   christina (chị, 1999), mcn / mcn_gia (McNamara 1965 và 1995), to_huu_gia (Tố Hữu năm 1999).
 * Thêm tóc ngắn ngang cằm kiểu Âu Mỹ (bob), váy (AO có vay), dáng bế con (pose 'be', vẽ đứa bé bằng o.om ở giữa thân và hai tay).
 * Ảnh tham chiếu: Norman Morrison (ảnh chân dung 1965 trên Wikipedia, Bảo tàng Lịch sử Quốc gia: mặt dài gầy, tóc nâu sẫm ngắn rẽ ngôi lệch),
 *   Robert McNamara (ảnh chính thức 1961–1968: tóc đen chải ngược bóng, kính gọng mảnh; ảnh 1995 tóc bạc).
 *
 * Bản chép cho tập "Cuộc chiến không tiếng súng" (19/12/2026), từ shorts/nguyen-chi-thanh/nhan-vat/nhan-vat.js (không sửa tệp gốc).
 * Thêm người: an (Phạm Xuân Ẩn), tu (Tư Cang), vo / vo_gia (vợ ông Tư lúc trẻ và năm 1975), gl (nữ giao liên),
 *   my_nb (nhà báo Mỹ), my_qc (quan chức Mỹ). Thêm dáng nữ (o.nu qua bảng AI), bụng bầu (o.bau), nón lá (o.mu 'non_la'),
 *   tóc búi, kính, ria, tàn nhang, nốt ruồi; nét mặt mới: so, ngac_nhien, kien_quyet, nhay, nhech, buon.
 * Ảnh tham chiếu: Phạm Xuân Ẩn ảnh cưới 1962 và ảnh phóng viên Time (người gầy, mặt dài, tóc chải ngược bồng, sơ mi trắng);
 *   Tư Cang ảnh thời trẻ báo Nhân Dân / SGGP (mặt vuông, da trắng, tóc chải ngược, áo ka-ki).
 *
 * nhan-vat.js · nhân vật lịch sử vẽ đẹp cho tập "Cánh chim bằng cõng lính qua suối" (17/12/2026)
 * Chủ kênh dặn "lần này làm nhân vật cho đẹp". Bản 1 (nct-ban1.js) bị chê mặt gắt, "khác video cũ";
 * chủ kênh dặn tiếp "nét dịu hơn là ok, đừng sửa giống clip cũ quá, lại 1 màu" và duyệt bản 2.
 * Kiểu bản 2: đầu to kiểu kênh, da màu thật, tóc có khối và ánh bóng, đổ bóng mềm; mặt dịu: mắt tròn nâu có đốm sáng
 * và một nét mi, má hồng, mũi một nét, không rãnh cười.
 *
 * Người (o.ai) và ảnh tham chiếu đã xem (Wikimedia Commons, Wikipedia, báo Hà Tĩnh):
 *   nct     Nguyễn Chí Thanh: tóc đen dày chải ngược bồng cao lệch phải, mặt vuông, mày rậm, da ngăm.
 *           (NguyenChiThanh1951.jpg, chân dung com-lê, ảnh bên Bác 1960, ảnh chiến trường miền Nam)
 *   giap    Võ Nguyên Giáp 1945: mặt tròn đầy, tóc đen chải ngược ngôi lệch, com-lê trắng, cà vạt sọc (Giap-Ho.jpg, 1945)
 *   dong    Phạm Văn Đồng: mặt dài, má hóp, tóc muối tiêu chải ngược, mày rậm, áo đại cán xám (ảnh 1972, vi.wikipedia)
 *   to_huu  Tố Hữu: mặt tròn, tóc đen chải ngược bồng gợn sóng, mắt cười, áo khoác tối, khăn quàng hoa văn (ảnh tư liệu, báo Hà Tĩnh)
 *   bac     Bác Hồ những năm 1960: mặt thon, trán cao, tóc bạc chải ngược, râu bạc dài, áo ka-ki, dép cao su
 *   west    William Westmoreland: tóc chải ngược hoa râm hai bên thái dương, mày đậm, hàm vuông, cằm chẻ,
 *           quân phục lục quân Mỹ xanh sẫm, 4 sao bạc, dải huân chương (ảnh 1969, en.wikipedia)
 *
 * Cùng hệ đơn vị với thư viện kênh (characters.js): gốc (0,0) giữa hai bàn chân, đầu bán kính ~1, đặt vào cảnh bằng BLS.place().
 *
 *   NV.ve(o) -> chuỗi SVG          NCT.ve(o) = NV.ve với ai 'nct' (giữ cho các trang cũ)
 *     o.ai     'morrison' | 'anne' | 'anne_gia' | 'emily_be' | 'emily' | 'christina' | 'mcn' | 'mcn_gia' | 'to_huu_gia' | 'nct' | 'giap' | 'dong' | 'to_huu' | 'bac' | 'west'
 *     o.ao     bộ đồ, mặc định theo người: 'dai_tuong' | 'bo_doi_1951' | 'mien_nam' | 'thuong_gia' | 'ao_nau' (áo nâu, quần xắn, chân trần)
 *              | 'com_le_trang' | 'dai_can' | 'ao_to_huu' | 'ao_bac' | 'quan_phuc_my'
 *     o.expr   'cuoi' | 'mim' | 'nghiem' | 'noi' | 'xuc_dong' | 'cuoi_lon'
 *     o.pose   'dung' | 'noi' | 'vay' | 'chi' | 'sau_lung' | 'va_li' | 'so'
 *     o.blink 0–1   o.talk 0–1   o.look [x, y]   o.tilt (độ)   o.gay (mặt gầy, ông Thanh 1951 / lúc trẻ)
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
  const R = (x, y, w, h, rx, fill, lw = LW, stroke = LINE, ex = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(rx)}" fill="${fill}"${st(lw, stroke)} ${ex}/>`;
  const Gc = (id, inner) => `<g clip-path="url(#${id})">${inner}</g>`;
  const mirror = pts => pts.map(([x, y]) => [-x, y]);
  const star = (cx, cy, r, fill, lw = 0.012, stroke = '#6B4A12') => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; p.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]); } return P(poly(p), fill, lw, stroke); };
  const fullFace = h => [...h, ...h.slice(1, -1).reverse().map(([x, y]) => [-x, y])];

  // ---------- khuôn mặt (nửa phải, đỉnh → cằm) ----------
  const FACES = {
    vuong:      fullFace([[0, -1.02], [0.35, -0.98], [0.7, -0.8], [0.9, -0.45], [0.96, -0.05], [0.93, 0.32], [0.82, 0.6], [0.6, 0.84], [0.3, 0.96], [0, 0.99]]),
    tron:       fullFace([[0, -1.02], [0.36, -0.98], [0.7, -0.8], [0.9, -0.46], [0.97, -0.06], [0.96, 0.3], [0.87, 0.6], [0.66, 0.85], [0.35, 0.98], [0, 1.01]]),
    dai:        fullFace([[0, -1.05], [0.31, -1.01], [0.6, -0.86], [0.8, -0.52], [0.85, -0.1], [0.83, 0.3], [0.75, 0.64], [0.57, 0.93], [0.28, 1.09], [0, 1.12]]),
    thon:       fullFace([[0, -1.04], [0.34, -1.0], [0.66, -0.84], [0.86, -0.5], [0.91, -0.1], [0.87, 0.28], [0.76, 0.58], [0.55, 0.85], [0.27, 1.0], [0, 1.03]]),
    vuong_rong: fullFace([[0, -1.02], [0.36, -0.98], [0.7, -0.8], [0.91, -0.45], [0.97, -0.05], [0.97, 0.32], [0.9, 0.62], [0.72, 0.87], [0.38, 0.99], [0, 1.01]])
  };

  // ---------- tóc: viền ngoài (trái → đỉnh → phải), đường chân tóc (phải → trái), sợi tóc, đường ngôi ----------
  const HAIRS = {
    nct: { top: -1.55,
      out: [[-0.93, 0.03], [-1.0, -0.36], [-1.0, -0.72], [-0.9, -1.0], [-0.72, -1.17], [-0.48, -1.25], [-0.22, -1.37], [0.06, -1.49], [0.36, -1.55], [0.63, -1.5], [0.86, -1.34], [1.01, -1.08], [1.06, -0.74], [1.04, -0.36], [0.95, 0.03]],
      in: [[0.9, 0.03], [0.86, -0.3], [0.78, -0.49], [0.62, -0.56], [0.44, -0.66], [0.18, -0.72], [-0.1, -0.72], [-0.36, -0.66], [-0.58, -0.55], [-0.76, -0.48], [-0.86, -0.3], [-0.88, 0.03]],
      strands: [[[-0.4, -0.68], [-0.28, -1.0], [0.0, -1.3], [0.34, -1.47]], [[-0.16, -0.73], [0.0, -1.0], [0.3, -1.24], [0.66, -1.38]], [[0.14, -0.74], [0.32, -0.98], [0.6, -1.12], [0.9, -1.16]],
        [[0.44, -0.68], [0.62, -0.84], [0.86, -0.94], [1.02, -0.9]], [[-0.06, -0.92], [0.18, -1.14], [0.5, -1.3]], [[-0.88, -0.15], [-0.96, -0.5]]],
      part: [[-0.47, -0.64], [-0.54, -0.92], [-0.64, -1.14]],
      edge: [[-0.2, -0.8], [0.2, -0.86], [0.56, -0.8], [0.74, -0.66], [0.5, -0.74], [0.18, -0.79]],
      sheen: [[-0.1, -1.3], [0.2, -1.44], [0.55, -1.46], [0.8, -1.32], [0.5, -1.36], [0.2, -1.36]],
      col: { base: '#2B221D', dark: '#17110E', strand: '#56483F', hi: '#75655A' } },
    giap: { top: -1.4,
      out: [[-0.94, 0.02], [-1.0, -0.38], [-0.99, -0.74], [-0.87, -1.02], [-0.64, -1.22], [-0.32, -1.34], [0.04, -1.4], [0.4, -1.38], [0.7, -1.26], [0.92, -1.04], [1.03, -0.72], [1.03, -0.36], [0.95, 0.02]],
      in: [[0.9, 0.02], [0.86, -0.32], [0.76, -0.52], [0.55, -0.62], [0.3, -0.68], [0.05, -0.72], [-0.2, -0.74], [-0.45, -0.68], [-0.66, -0.58], [-0.82, -0.42], [-0.88, 0.02]],
      strands: [[[-0.36, -0.72], [-0.24, -1.0], [-0.04, -1.26]], [[-0.12, -0.74], [0.04, -1.02], [0.26, -1.3]], [[0.14, -0.7], [0.32, -0.98], [0.52, -1.22]], [[0.42, -0.64], [0.62, -0.88], [0.8, -1.06]], [[-0.8, -0.44], [-0.88, -0.76]], [[0.86, -0.3], [0.94, -0.62]]],
      part: [[-0.52, -0.66], [-0.6, -0.92], [-0.68, -1.08]],
      edge: [[-0.32, -0.84], [0.06, -0.88], [0.46, -0.82], [0.66, -0.7], [0.42, -0.77], [0.04, -0.82]],
      sheen: [[-0.2, -1.22], [0.12, -1.32], [0.46, -1.3], [0.7, -1.18], [0.42, -1.24], [0.1, -1.26]],
      col: { base: '#2A221E', dark: '#16110E', strand: '#56483F', hi: '#77685C' } },
    to_huu: { top: -1.56,
      out: [[-0.93, 0.03], [-1.0, -0.36], [-1.0, -0.74], [-0.9, -1.04], [-0.7, -1.26], [-0.44, -1.42], [-0.12, -1.52], [0.22, -1.56], [0.52, -1.48], [0.8, -1.3], [0.98, -1.06], [1.05, -0.74], [1.04, -0.36], [0.95, 0.03]],
      in: [[0.9, 0.03], [0.86, -0.3], [0.77, -0.5], [0.6, -0.6], [0.36, -0.7], [0.1, -0.74], [-0.16, -0.73], [-0.42, -0.66], [-0.62, -0.56], [-0.78, -0.46], [-0.86, -0.3], [-0.88, 0.03]],
      strands: [[[-0.5, -0.64], [-0.44, -0.98], [-0.26, -1.3], [0.0, -1.48]], [[-0.24, -0.72], [-0.14, -1.02], [0.08, -1.3], [0.36, -1.48]], [[0.06, -0.74], [0.2, -1.02], [0.46, -1.24], [0.74, -1.3]],
        [[0.36, -0.7], [0.56, -0.9], [0.8, -1.02], [0.98, -1.0]], [[-0.78, -0.48], [-0.84, -0.84], [-0.76, -1.1]], [[0.86, -0.15], [0.98, -0.5]]],
      part: null,
      edge: [[-0.36, -0.82], [0.0, -0.9], [0.4, -0.86], [0.66, -0.72], [0.38, -0.8], [0.0, -0.84]],
      sheen: [[-0.36, -1.34], [-0.02, -1.48], [0.36, -1.48], [0.66, -1.34], [0.34, -1.4], [0.0, -1.4]],
      col: { base: '#2A2220', dark: '#15100E', strand: '#55483F', hi: '#786A5E' } },
    dong: { top: -1.36,
      out: [[-0.818, 0.0], [-0.883, -0.4], [-0.865, -0.78], [-0.744, -1.06], [-0.53, -1.24], [-0.242, -1.33], [0.056, -1.36], [0.353, -1.32], [0.623, -1.18], [0.818, -0.96], [0.902, -0.66], [0.902, -0.32], [0.828, 0.0]],
      in: [[0.79, 0.0], [0.763, -0.36], [0.67, -0.6], [0.465, -0.76], [0.186, -0.82], [-0.112, -0.82], [-0.391, -0.76], [-0.595, -0.63], [-0.725, -0.42], [-0.772, 0.0]],
      strands: [[[-0.512, -0.7], [-0.465, -1.0], [-0.372, -1.24]], [[-0.233, -0.8], [-0.186, -1.06], [-0.093, -1.3]], [[0.047, -0.82], [0.093, -1.08], [0.167, -1.33]], [[0.326, -0.78], [0.391, -1.04], [0.465, -1.27]],
        [[0.577, -0.66], [0.67, -0.9], [0.744, -1.08]], [[-0.744, -0.3], [-0.8, -0.7]], [[0.763, -0.3], [0.818, -0.7]]],
      part: null,
      edge: [[-0.372, -0.86], [0.0, -0.92], [0.372, -0.88], [0.558, -0.78], [0.335, -0.84], [0.0, -0.87]],
      sheen: [[-0.279, -1.2], [0.0, -1.29], [0.335, -1.27], [0.558, -1.14], [0.316, -1.2], [0.019, -1.23]],
      col: { base: '#4A4440', dark: '#2E2A27', strand: '#958E86', hi: '#A49D95' } },
    bac: { top: -1.34,
      out: [[-0.9, -0.02], [-0.97, -0.4], [-0.94, -0.78], [-0.8, -1.06], [-0.56, -1.24], [-0.25, -1.32], [0.08, -1.34], [0.4, -1.28], [0.67, -1.14], [0.88, -0.92], [0.98, -0.62], [0.98, -0.3], [0.91, -0.02]],
      in: [[0.86, -0.02], [0.84, -0.4], [0.76, -0.7], [0.58, -0.9], [0.3, -1.0], [0, -1.03], [-0.3, -1.0], [-0.56, -0.9], [-0.74, -0.7], [-0.83, -0.4], [-0.84, -0.02]],
      strands: [[[-0.6, -0.94], [-0.48, -1.12], [-0.34, -1.25]], [[-0.22, -1.04], [-0.1, -1.18], [0.05, -1.29]], [[0.24, -1.02], [0.36, -1.14], [0.48, -1.23]], [[0.6, -0.9], [0.72, -1.0], [0.82, -1.04]],
        [[-0.84, -0.5], [-0.9, -0.82]], [[0.86, -0.5], [0.92, -0.8]]],
      part: null, edge: null,
      sheen: [[-0.3, -1.2], [0.0, -1.28], [0.34, -1.25], [0.56, -1.14], [0.32, -1.19], [0.02, -1.22]],
      col: { base: '#EDEAE4', dark: '#C9C3BA', strand: '#A9A399', hi: '#FFFFFF' } },
    west: { top: -1.38,
      out: [[-0.94, 0.02], [-1.0, -0.38], [-0.98, -0.76], [-0.86, -1.04], [-0.6, -1.24], [-0.28, -1.34], [0.06, -1.38], [0.4, -1.34], [0.7, -1.2], [0.92, -0.98], [1.02, -0.68], [1.02, -0.34], [0.95, 0.02]],
      in: [[0.9, 0.02], [0.86, -0.32], [0.76, -0.54], [0.56, -0.64], [0.3, -0.7], [0.02, -0.72], [-0.28, -0.7], [-0.54, -0.62], [-0.74, -0.5], [-0.86, -0.3], [-0.88, 0.02]],
      strands: [[[0.4, -0.7], [0.2, -1.0], [-0.1, -1.26]], [[0.12, -0.73], [-0.1, -1.0], [-0.4, -1.2]], [[-0.22, -0.71], [-0.44, -0.92], [-0.68, -1.05]], [[0.64, -0.62], [0.8, -0.86], [0.9, -1.0]]],
      part: [[0.52, -0.66], [0.6, -0.94], [0.66, -1.12]],
      edge: [[-0.5, -0.8], [-0.1, -0.86], [0.3, -0.84], [0.46, -0.76], [0.2, -0.8], [-0.12, -0.82]],
      sheen: [[-0.3, -1.22], [0.0, -1.32], [0.3, -1.3], [0.5, -1.2], [0.28, -1.25], [0.0, -1.26]],
      temple: '#B3ADA6',
      col: { base: '#5A544F', dark: '#3A3532', strand: '#9A948D', hi: '#B5AFA8' } },
    vinh: { top: -1.5,
      out: [[-0.93, 0.0], [-0.99, -0.4], [-0.97, -0.78], [-0.85, -1.08], [-0.6, -1.3], [-0.28, -1.44], [0.06, -1.5], [0.4, -1.46], [0.7, -1.32], [0.92, -1.08], [1.02, -0.74], [1.02, -0.38], [0.94, 0.0]],
      in: [[0.9, 0.0], [0.86, -0.34], [0.76, -0.56], [0.55, -0.7], [0.3, -0.78], [0.04, -0.8], [-0.22, -0.79], [-0.46, -0.72], [-0.68, -0.6], [-0.82, -0.42], [-0.88, 0.0]],
      strands: [[[-0.3, -0.8], [-0.25, -1.1], [-0.15, -1.4]], [[0.0, -0.8], [0.05, -1.12], [0.12, -1.45]], [[0.3, -0.78], [0.36, -1.08], [0.42, -1.4]], [[0.55, -0.7], [0.66, -0.98], [0.72, -1.25]],
        [[-0.55, -0.72], [-0.6, -1.0], [-0.52, -1.25]], [[-0.84, -0.3], [-0.92, -0.65]], [[0.86, -0.3], [0.95, -0.62]]],
      part: null,
      edge: [[-0.4, -0.88], [0.0, -0.94], [0.4, -0.9], [0.62, -0.78], [0.38, -0.84], [0.0, -0.88]],
      sheen: [[-0.3, -1.32], [0.05, -1.42], [0.4, -1.38], [0.66, -1.24], [0.38, -1.3], [0.05, -1.34]],
      col: { base: '#B4AFA7', dark: '#878178', strand: '#DAD6CF', hi: '#F2EFEA' } }
  };

  // tóc mới của tập tình báo
  const _mk = (base, col, ex) => Object.assign({}, HAIRS[base], { col }, ex || {});
  HAIRS.an = _mk('to_huu', { base: '#231C19', dark: '#120D0B', strand: '#4E433C', hi: '#6E6056' });
  HAIRS.tu = _mk('west', { base: '#1F1A17', dark: '#0F0C0A', strand: '#4A403A', hi: '#6A5D54' }, { temple: null });
  HAIRS.my_vang = _mk('giap', { base: '#D6B26A', dark: '#A8833E', strand: '#EFD596', hi: '#FFF0C8' }, { part: [[0.5, -0.66], [0.58, -0.94], [0.64, -1.1]] });
  HAIRS.my_nau = _mk('dong', { base: '#6A4A33', dark: '#432E1F', strand: '#8E6A4E', hi: '#A8846A' });
  const BUI = { top: -1.32,
    out: [[-0.97, 0.12], [-1.04, -0.3], [-1.0, -0.72], [-0.84, -1.04], [-0.56, -1.24], [-0.2, -1.32], [0.2, -1.32], [0.56, -1.24], [0.84, -1.04], [1.0, -0.72], [1.04, -0.3], [0.97, 0.12]],
    in: [[0.9, 0.12], [0.88, -0.24], [0.78, -0.5], [0.56, -0.66], [0.26, -0.74], [0.02, -0.64], [-0.26, -0.74], [-0.56, -0.66], [-0.78, -0.5], [-0.88, -0.24], [-0.9, 0.12]],
    strands: [[[0.02, -0.66], [0.3, -0.98], [0.66, -1.08]], [[0.02, -0.66], [-0.3, -0.98], [-0.66, -1.08]], [[0.3, -0.72], [0.64, -0.86], [0.88, -0.6]], [[-0.3, -0.72], [-0.64, -0.86], [-0.88, -0.6]]],
    part: [[0.02, -0.66], [0.0, -0.98], [0.0, -1.26]], edge: null,
    sheen: [[-0.36, -1.12], [-0.06, -1.24], [0.3, -1.2], [0.56, -1.08], [0.3, -1.14], [-0.04, -1.16]],
    bun: [0, -1.42, 0.46, 0.3] };
  // tóc tập Emily
  HAIRS.morrison = _mk('giap', { base: '#4A3526', dark: '#2C1F16', strand: '#6E5442', hi: '#8E735E' });
  HAIRS.mcn = _mk('west', { base: '#26211E', dark: '#120F0D', strand: '#4A423C', hi: '#6E645C' }, { temple: null });
  HAIRS.mcn_gia = _mk('west', { base: '#BDB8B0', dark: '#8E8981', strand: '#DEDAD3', hi: '#F4F1EC' }, { temple: null });
  HAIRS.to_huu_gia = _mk('to_huu', { base: '#CFCAC2', dark: '#9E9890', strand: '#E8E4DE', hi: '#FAF8F4' });
  const BOB = { top: -1.38,
    out: [[-1.16, 0.78], [-1.2, 0.3], [-1.14, -0.3], [-1.02, -0.78], [-0.8, -1.1], [-0.46, -1.3], [0.0, -1.38], [0.46, -1.3], [0.8, -1.1], [1.02, -0.78], [1.14, -0.3], [1.2, 0.3], [1.16, 0.78]],
    in: [[0.9, 0.78], [0.9, 0.3], [0.9, -0.1], [0.84, -0.42], [0.6, -0.6], [0.32, -0.62], [0.06, -0.72], [-0.28, -0.66], [-0.6, -0.56], [-0.86, -0.4], [-0.9, -0.1], [-0.9, 0.3], [-0.9, 0.78]],
    strands: [[[0.06, -0.72], [0.4, -0.98], [0.82, -0.98]], [[0.06, -0.72], [-0.36, -0.98], [-0.8, -0.96]], [[1.0, -0.6], [1.08, 0.0], [1.04, 0.6]], [[-1.0, -0.6], [-1.08, 0.0], [-1.04, 0.6]], [[0.96, -0.2], [1.0, 0.5]], [[-0.96, -0.2], [-1.0, 0.5]]],
    part: [[0.06, -0.72], [0.1, -1.0], [0.12, -1.3]], edge: null,
    sheen: [[-0.5, -1.12], [-0.1, -1.26], [0.34, -1.22], [0.66, -1.06], [0.34, -1.14], [-0.08, -1.17]] };
  const _bob = col => Object.assign({}, BOB, { col });
  HAIRS.bob_anne = _bob({ base: '#5A4030', dark: '#38261B', strand: '#7E624E', hi: '#A08470' });
  HAIRS.bob_bac = _bob({ base: '#C9C3BA', dark: '#9A948B', strand: '#E4E0DA', hi: '#F7F5F1' });
  HAIRS.bob_emily = _bob({ base: '#7A5A3E', dark: '#523A26', strand: '#9E7E60', hi: '#C4A684' });
  HAIRS.bob_chris = _bob({ base: '#4E3828', dark: '#30221A', strand: '#725846', hi: '#947866' });
  HAIRS.morrison_be = _mk('giap', { base: '#8A6A48', dark: '#5E4630', strand: '#AE8E6A', hi: '#CCB08E' });
  HAIRS.be = _bob({ base: '#B48C5C', dark: '#8A6638', strand: '#D2AE7E', hi: '#EED2A6' });
  HAIRS.bui = Object.assign({}, BUI, { col: { base: '#221B18', dark: '#110D0B', strand: '#4E433C', hi: '#6E6056' } });
  HAIRS.bui_bac = Object.assign({}, BUI, { col: { base: '#A9A39B', dark: '#7E786F', strand: '#D6D1CA', hi: '#EEEAE4' } });

  // ---------- người ----------
  const AI = {
    an:     { face: 'dai', hair: 'an', ao: 'so_mi_trang', brow: '#231812', browK: 0.78, eyeK: 0.94, nose: 1.2,
              sk: { l: '#E8BE96', s: '#D1A077', d: '#B58259', line: '#86583A', feat: '#2A1810', blush: '#E28E78' } },
    tu:     { face: 'vuong', hair: 'tu', ao: 'kaki_tu', brow: '#1B120C', browK: 1.25, nose: 1.1,
              sk: { l: '#F6DCC2', s: '#E2BE9C', d: '#C9A27E', line: '#9C7456', feat: '#2A1810', blush: '#EEA08C' } },
    vo:     { face: 'thon', hair: 'bui', ao: 'ba_ba_vo', brow: '#2A1D16', browK: 0.62, nu: true,
              sk: { l: '#F2D2AE', s: '#DDB28C', d: '#C4966E', line: '#93684A', feat: '#2A1810', blush: '#F0948A' } },
    vo_gia: { face: 'thon', hair: 'bui_bac', ao: 'ba_ba_gia', brow: '#6E655C', browK: 0.6, nu: true, age: 2,
              sk: { l: '#EECDAA', s: '#D8AD88', d: '#BE916A', line: '#8E6447', feat: '#2A1810', blush: '#E89A88' } },
    gl:     { face: 'tron', hair: 'bui', ao: 'ba_ba_den', brow: '#21160F', browK: 0.66, nu: true, mole: true,
              sk: { l: '#E0B088', s: '#C99464', d: '#AE7A4C', line: '#7E5232', feat: '#2A1810', blush: '#DC8670' } },
    my_nb:  { face: 'thon', hair: 'my_vang', ao: 'com_le_xam', brow: '#B08A4A', browK: 0.85, glasses: true, freckles: true, iris: '#4C7AA6',
              sk: { l: '#FBE6D6', s: '#EDCBB4', d: '#D6AC92', line: '#A8806A', feat: '#2A1810', blush: '#F2A496' } },
    my_qc:  { face: 'vuong_rong', hair: 'my_nau', ao: 'com_le_toi', brow: '#4A3424', browK: 1.1, mustache: '#5A3E2A', iris: '#5E7058', age: 1, nose: 1.4, dy: 0.02,
              sk: { l: '#F5D9C4', s: '#E4BEA4', d: '#CB9F84', line: '#A07862', feat: '#2A1810', blush: '#F0A090' } },
    morrison:  { face: 'dai', hair: 'morrison', ao: 'ao_khoac_nau', brow: '#3A2A1E', browK: 0.9, iris: '#5A6A78', nose: 1.35,
              sk: { l: '#F6DAC6', s: '#E5BDA3', d: '#CC9E82', line: '#9E765E', feat: '#2A1810', blush: '#EE9E8E' } },
    anne:      { face: 'thon', hair: 'bob_anne', ao: 'vay_anne', brow: '#4A3426', browK: 0.62, nu: true, iris: '#6A7458',
              sk: { l: '#F8E0CF', s: '#E9C4AC', d: '#D0A68A', line: '#A27C64', feat: '#2A1810', blush: '#F2A294' } },
    anne_gia:  { face: 'thon', hair: 'bob_bac', ao: 'ao_len_gia', brow: '#8E877E', browK: 0.58, nu: true, age: 2, iris: '#6A7458',
              sk: { l: '#F4DACA', s: '#E2BEA8', d: '#C9A08A', line: '#9C7A66', feat: '#2A1810', blush: '#EC9E92' } },
    emily_be:  { face: 'tron', hair: 'be', ao: 'ao_be', brow: '#B08A5E', browK: 0.45, nu: true, iris: '#5E7E9E', nose: 0.6, eyeK: 1.08,
              sk: { l: '#FCE6D8', s: '#F0CDB8', d: '#DCB09A', line: '#B08A76', feat: '#2A1810', blush: '#F6A89A' } },
    emily:     { face: 'thon', hair: 'bob_emily', ao: 'vay_emily', brow: '#6E5038', browK: 0.62, nu: true, iris: '#5E7E9E',
              sk: { l: '#F8E0CF', s: '#E9C4AC', d: '#D0A68A', line: '#A27C64', feat: '#2A1810', blush: '#F2A294' } },
    ben_be:    { face: 'tron', hair: 'morrison_be', ao: 'ao_be_trai', brow: '#6E5038', browK: 0.5, iris: '#5A6A78', nose: 0.6, eyeK: 1.06,
              sk: { l: '#FCE4D4', s: '#F0C8B2', d: '#DAAA94', line: '#AE8672', feat: '#2A1810', blush: '#F4A496' } },
    chris_be:  { face: 'tron', hair: 'bob_chris', ao: 'ao_be_gai', brow: '#4A3426', browK: 0.45, nu: true, iris: '#6A5A48', nose: 0.6, eyeK: 1.06,
              sk: { l: '#FCE6D8', s: '#F0CDB8', d: '#DCB09A', line: '#B08A76', feat: '#2A1810', blush: '#F6A89A' } },
    christina: { face: 'tron', hair: 'bob_chris', ao: 'ao_chris', brow: '#4A3426', browK: 0.64, nu: true, iris: '#6A5A48',
              sk: { l: '#F6DCCA', s: '#E6C0A6', d: '#CDA286', line: '#A07A60', feat: '#2A1810', blush: '#F0A090' } },
    mcn:       { face: 'vuong', hair: 'mcn', ao: 'com_le_toi', brow: '#2A221E', browK: 0.95, glasses: true, iris: '#5A5048', nose: 1.3,
              sk: { l: '#F7DDCA', s: '#E6C0A8', d: '#CDA186', line: '#A07862', feat: '#2A1810', blush: '#F0A090' } },
    mcn_gia:   { face: 'vuong', hair: 'mcn_gia', ao: 'com_le_xam', brow: '#9A948C', browK: 0.85, glasses: true, iris: '#5A5048', nose: 1.35, age: 2,
              sk: { l: '#F7DDCA', s: '#E6C0A8', d: '#CDA186', line: '#A07862', feat: '#2A1810', blush: '#F0A090' } },
    to_huu_gia: { face: 'tron', hair: 'to_huu_gia', ao: 'ao_to_huu', brow: '#B8B2AA', browK: 0.8, eyeK: 0.9, age: 2,
              sk: { l: '#F0D2B4', s: '#DAAE8C', d: '#C0936E', line: '#91664A', feat: '#2A1810', blush: '#EA9A88' } },
    nct:    { face: 'vuong', hair: 'nct', ao: 'dai_tuong', brow: '#22170F', browK: 1,
              sk: { l: '#EDC39A', s: '#D6A47A', d: '#B9845C', line: '#8A5A3C', feat: '#2A1810', blush: '#E8907A' } },
    giap:   { face: 'tron', hair: 'giap', ao: 'com_le_trang', brow: '#241913', browK: 0.82,
              sk: { l: '#F3D3B0', s: '#DDB18A', d: '#C4946B', line: '#93664A', feat: '#2A1810', blush: '#EE9C88' } },
    dong:   { face: 'dai', hair: 'dong', ao: 'dai_can', brow: '#2E2724', browK: 1.15, age: 1, dy: 0.05,
              sk: { l: '#EAC6A2', s: '#D2A67F', d: '#B78762', line: '#8A5E40', feat: '#2A1810', blush: '#E49A84' } },
    to_huu: { face: 'tron', hair: 'to_huu', ao: 'ao_to_huu', brow: '#231914', browK: 0.9, eyeK: 0.92,
              sk: { l: '#F2D4B4', s: '#DCB28E', d: '#C39770', line: '#93684B', feat: '#2A1810', blush: '#EE9E8A' } },
    bac:    { face: 'thon', hair: 'bac', ao: 'ao_bac', brow: '#E4DFD6', browK: 0.75, browLine: true, eyeK: 0.86, age: 2, beard: true, dy: 0.04,
              sk: { l: '#F0D5B9', s: '#D9B796', d: '#C09B7A', line: '#9A7458', feat: '#2A1810', blush: '#EBA28E' } },
    west:   { face: 'vuong_rong', hair: 'west', ao: 'quan_phuc_my', brow: '#3A302B', browK: 1.1, cleft: true, iris: '#4E6070', nose: 1.5,
              sk: { l: '#F7DDCA', s: '#E6C0A8', d: '#CDA186', line: '#A07862', feat: '#2A1810', blush: '#F0A090' } },
    vinh:   { face: 'vuong_rong', hair: 'vinh', ao: 'thuong_tuong', brow: '#4E4741', browK: 1.0, age: 1, glasses: true, nose: 1.2, dy: 0.03,
              sk: { l: '#EEC9A4', s: '#D7A982', d: '#BC8C64', line: '#8E6244', feat: '#2A1810', blush: '#E4967E' } },
    linh_moi: { face: 'tron', hair: 'giap', ao: 'linh_moi', brow: '#241913', browK: 0.95,
              sk: { l: '#E9BF96', s: '#D29E74', d: '#B68056', line: '#875838', feat: '#2A1810', blush: '#E28E76' } }
  };
  let SK = AI.nct.sk, HAIR = HAIRS.nct.col;

  // ---------- bộ đồ ----------
  const AO = {
    dai_tuong:    { base: '#7A7D4B', shade: '#5E6137', hi: '#959868', line: '#3B3D22', quan: '#6E7143', quanS: '#555830', chan: 'giay' },
    bo_doi_1951:  { base: '#B7A57B', shade: '#968559', hi: '#CDBE97', line: '#5E5234', quan: '#8C7D58', quanS: '#6F6243', chan: 'dep', xan: true },
    mien_nam:     { base: '#DCD4C1', shade: '#B8AE97', hi: '#EEE8DA', line: '#7A705C', quan: '#55524B', quanS: '#403E39', chan: 'dep', xan: true },
    thuong_gia:   { base: '#8E7E66', shade: '#6F614D', hi: '#A99A80', line: '#463A2B', quan: '#7E705A', quanS: '#625645', chan: 'giay' },
    ao_nau:       { base: '#6E5238', shade: '#563F2A', hi: '#87684A', line: '#33241A', quan: '#4A3A2C', quanS: '#3A2D22', chan: 'tran', xan: true },
    com_le_trang: { base: '#EFE9DA', shade: '#D3CAB4', hi: '#FBF8F0', line: '#8E846E', quan: '#E6DFCD', quanS: '#CBC2AC', chan: 'giay' },
    dai_can:      { base: '#7E8389', shade: '#62676D', hi: '#979CA2', line: '#3C4045', quan: '#72777D', quanS: '#5A5F65', chan: 'giay' },
    ao_to_huu:    { base: '#46413F', shade: '#322E2D', hi: '#5C5653', line: '#171414', quan: '#3A3634', quanS: '#2A2725', chan: 'giay' },
    ao_bac:       { base: '#CDBB8C', shade: '#AE9C6E', hi: '#DDCFA6', line: '#6E6142', quan: '#C0AE80', quanS: '#A39265', chan: 'dep' },
    quan_phuc_my: { base: '#56603F', shade: '#424A30', hi: '#6B7653', line: '#262B1B', quan: '#525B3C', quanS: '#3E452D', chan: 'giay' },
    thuong_tuong: { base: '#41603F', shade: '#304A30', hi: '#5A7A57', line: '#1C2A1C', quan: '#3C5A3B', quanS: '#2E472E', chan: 'giay' },
    linh_moi:     { base: '#4A6A45', shade: '#375234', hi: '#63845D', line: '#1E2C1D', quan: '#435F3F', quanS: '#334B31', chan: 'giay' },
    so_mi_trang:  { base: '#F4F1EA', shade: '#D8D2C5', hi: '#FFFFFF', line: '#8E877A', quan: '#C8B48C', quanS: '#AC9A72', chan: 'giay' },
    kaki_tu:      { base: '#CDBE96', shade: '#AE9E74', hi: '#DDD0AC', line: '#6E6142', quan: '#3E3936', quanS: '#2C2826', chan: 'giay' },
    com_le_xam:   { base: '#8B939C', shade: '#6E767F', hi: '#A5ADB5', line: '#3E444A', quan: '#7D858E', quanS: '#646C74', chan: 'giay' },
    com_le_toi:   { base: '#4F4842', shade: '#3A3430', hi: '#67605A', line: '#1E1A17', quan: '#46403B', quanS: '#34302C', chan: 'giay' },
    ba_ba_vo:     { base: '#9AA88A', shade: '#7C8A6C', hi: '#B2BEA2', line: '#46503A', quan: '#2A2624', quanS: '#1E1B1A', chan: 'dep', baba: true },
    ba_ba_gia:    { base: '#7C7268', shade: '#60584F', hi: '#958B80', line: '#35302A', quan: '#2A2624', quanS: '#1E1B1A', chan: 'dep', baba: true },
    ao_khoac_nau: { base: '#7A6650', shade: '#5E4E3C', hi: '#94806A', line: '#33281E', quan: '#4A4540', quanS: '#38342F', chan: 'giay' },
    vay_anne:     { base: '#7A8EA0', shade: '#5E7284', hi: '#94A6B6', line: '#36424E', quan: '#EBCBB2', quanS: '#D9B49A', chan: 'giay', vay: '#4E5A66' },
    ao_len_gia:   { base: '#9A8E80', shade: '#7C7164', hi: '#B2A698', line: '#463E36', quan: '#E8CAB4', quanS: '#D6B49C', chan: 'giay', vay: '#5A5048' },
    vay_emily:    { base: '#5E7A6A', shade: '#48604F', hi: '#789482', line: '#26342C', quan: '#EBCBB2', quanS: '#D9B49A', chan: 'giay', vay: '#3E4A44' },
    ao_chris:     { base: '#A08A6A', shade: '#826E50', hi: '#B8A486', line: '#4A3E2C', quan: '#EBCBB2', quanS: '#D9B49A', chan: 'giay', vay: '#4A4038' },
    ao_be_trai:   { base: '#7E9AB4', shade: '#62809A', hi: '#98B2C8', line: '#34465A', quan: '#5A5248', quanS: '#463F37', chan: 'giay' },
    ao_be_gai:    { base: '#A8B88E', shade: '#8C9C72', hi: '#BECBA6', line: '#4A5438', quan: '#F4D6C4', quanS: '#E6C2AE', chan: 'giay', vay: '#A8B88E' },
    ao_be:        { base: '#EDE2B8', shade: '#D4C798', hi: '#F8F1D6', line: '#8A7E56', quan: '#F4D6C4', quanS: '#E6C2AE', chan: 'giay', vay: '#EDE2B8' },
    ba_ba_den:    { base: '#34302E', shade: '#232020', hi: '#4A4542', line: '#0E0D0C', quan: '#2A2624', quanS: '#1E1B1A', chan: 'dep', baba: true }
  };
  const LAPEL = ['dai_tuong', 'thuong_gia', 'com_le_trang', 'quan_phuc_my', 'com_le_xam', 'com_le_toi', 'ao_khoac_nau', 'vay_emily'], CLOSE = ['dai_can', 'ao_to_huu', 'ao_bac', 'vay_anne', 'ao_len_gia', 'ao_chris', 'ao_be', 'ao_be_gai', 'ao_be_trai'];
  const GOLD = { base: '#E2B64A', shade: '#B98B2B', hi: '#F7DE8E', line: '#6B4A12' };

  // ---------- nét mặt ----------
  function brows(expr, p) {
    const B = {
      cuoi: [[0.15, -0.2], [0.36, -0.265], [0.58, -0.225]], mim: [[0.15, -0.195], [0.36, -0.255], [0.58, -0.22]],
      nghiem: [[0.14, -0.15], [0.36, -0.22], [0.58, -0.22]], noi: [[0.15, -0.195], [0.36, -0.255], [0.58, -0.22]],
      xuc_dong: [[0.14, -0.255], [0.34, -0.275], [0.58, -0.19]], cuoi_lon: [[0.15, -0.23], [0.36, -0.3], [0.58, -0.25]],
      so: [[0.13, -0.3], [0.35, -0.28], [0.58, -0.19]], buon: [[0.14, -0.26], [0.34, -0.27], [0.58, -0.2]],
      ngac_nhien: [[0.15, -0.31], [0.36, -0.38], [0.58, -0.32]], kien_quyet: [[0.13, -0.12], [0.36, -0.2], [0.58, -0.235]],
      nhay: [[0.15, -0.21], [0.36, -0.28], [0.58, -0.24]], nhech: [[0.15, -0.19], [0.36, -0.25], [0.58, -0.22]]
    }[expr] || [[0.15, -0.195], [0.36, -0.255], [0.58, -0.22]];
    const k = p.browK || 1;
    const one = sd => { const [i, a, o] = B.map(([x, y]) => [sd * x, y + (expr === 'nhech' && sd > 0 ? -0.07 : 0)]);
      return P(closed([[i[0] - sd * 0.01, i[1] - 0.035 * k], [a[0], a[1] - 0.04 * k], [o[0], o[1] - 0.02 * k], [o[0] + sd * 0.02, o[1] + 0.012], [a[0], a[1] + 0.035 * k], [i[0], i[1] + 0.035 * k]]), p.brow, p.browLine ? 0.014 : 0, '#8C8378'); };
    return one(-1) + one(1);
  }

  function eyes(o, p) {
    const e = o.expr, blink = o.blink || 0, look = o.look || [0, 0], K = p.eyeK || 1;
    let s = '';
    [-1, 1].forEach(sd => {
      const x = sd * 0.36, y = 0.1;
      if (e === 'cuoi_lon' || (e === 'nhay' && sd > 0)) { s += S(`M${n(x - 0.12)},${n(y + 0.045)} Q${n(x)},${n(y - 0.1)} ${n(x + 0.12)},${n(y + 0.045)}`, SK.feat, 0.052); return; }
      if (blink > 0.65) { s += S(`M${n(x - 0.115)},${n(y + 0.0)} Q${n(x)},${n(y + 0.07)} ${n(x + 0.115)},${n(y + 0.0)}`, SK.feat, 0.048); return; }
      const ry = 0.11 * K * (1 - 0.75 * blink) * (e === 'cuoi' ? 0.86 : e === 'ngac_nhien' || e === 'so' ? 1.14 : e === 'nhech' || e === 'kien_quyet' ? 0.9 : 1), lx = x + look[0] * 0.035, ly = y + look[1] * 0.03 + (e === 'cuoi' ? 0.01 : 0);
      s += E(lx, ly, 0.084 * (0.5 + 0.5 * K), ry, p.iris || '#3A2316', 0) + E(lx + 0.004, ly + ry * 0.18, 0.05, ry * 0.6, '#160D08', 0) +
        E(lx - 0.024, ly - ry * 0.36, 0.028, 0.028, '#FFFFFF', 0) + E(lx + 0.026, ly + ry * 0.38, 0.013, 0.013, '#FFFFFF', 0, '', 'opacity="0.8"');
      s += S(`M${n(lx - sd * 0.1)},${n(ly - ry * 0.2)} Q${n(lx - sd * 0.01)},${n(ly - ry * 1.25)} ${n(lx + sd * 0.115)},${n(ly - ry * 0.45)}`, SK.feat, 0.044);
      if (e === 'xuc_dong') s += E(x + sd * 0.01, y + ry + 0.03, 0.07, 0.022, '#BFE6F5', 0, '', 'opacity="0.9"');
      if (p.nu) s += S(`M${n(lx + sd * 0.1)},${n(ly - ry * 0.5)} l${n(sd * 0.06)},${n(-0.045)} M${n(lx + sd * 0.07)},${n(ly - ry * 0.8)} l${n(sd * 0.045)},${n(-0.055)}`, SK.feat, 0.026);
    });
    return s;
  }

  function mouth(o) {
    const e = o.expr, t = o.talk == null ? (e === 'noi' ? 0.55 : 0) : o.talk;
    const MOUTH = '#7A2A1E', TEETH = '#FBF7EE', TONGUE = '#E07D6C';
    const op = (w, y, h) => {
      const d = `M${n(-w)},${n(y)} Q0,${n(y + 0.03)} ${n(w)},${n(y)} Q${n(w * 0.92)},${n(y + h)} 0,${n(y + h + 0.01)} Q${n(-w * 0.92)},${n(y + h)} ${n(-w)},${n(y)} Z`, mid = 'nvm' + (++UID);
      return `<defs><clipPath id="${mid}"><path d="${d}"/></clipPath></defs>` + P(d, MOUTH, 0) +
        Gc(mid, `<rect x="-0.5" y="${n(y - 0.02)}" width="1" height="${n(0.04 + h * 0.18)}" fill="${TEETH}"/>` + E(0, y + h + 0.01, w * 0.55, h * 0.4, TONGUE, 0)) + P(d, 'none', 0.04, SK.feat);
    };
    if (e === 'cuoi_lon') return op(0.25, 0.57, 0.27);
    if (e === 'nhay') return op(0.2, 0.58, 0.15);
    if (e === 'ngac_nhien') return E(0, 0.68, 0.085, 0.11, MOUTH, 0.04, SK.feat) + E(0, 0.73, 0.05, 0.04, TONGUE, 0);
    if (e === 'so') return S('M-0.15,0.66 Q-0.075,0.61 0,0.66 Q0.075,0.71 0.15,0.66', SK.feat, 0.042);
    if (e === 'kien_quyet') return S('M-0.15,0.655 Q0,0.635 0.15,0.655', SK.feat, 0.05);
    if (e === 'nhech') return S('M-0.14,0.64 Q0.04,0.69 0.19,0.58', SK.feat, 0.045);
    if (e === 'buon') return S('M-0.13,0.68 Q0,0.62 0.13,0.68', SK.feat, 0.042);
    if (t > 0.05) return op(0.15 + t * 0.03, 0.6, 0.05 + t * 0.15);
    if (e === 'cuoi') return op(0.21, 0.58, 0.17);
    if (e === 'mim') return S('M-0.17,0.6 Q0,0.71 0.17,0.6', SK.feat, 0.045);
    if (e === 'xuc_dong') return S('M-0.13,0.67 Q0,0.62 0.13,0.67', SK.feat, 0.042);
    return S('M-0.14,0.645 Q0,0.665 0.14,0.645', SK.feat, 0.042);
  }

  // râu Bác: ria bạc rủ hai bên, chòm râu dài thưa
  function beardBac() {
    const W = '#EFECE6', L = '#9C958B';
    return P(closed([[-0.33, 0.66], [-0.24, 0.53], [-0.08, 0.5], [0, 0.53], [0.08, 0.5], [0.24, 0.53], [0.33, 0.66], [0.2, 0.6], [0, 0.6], [-0.2, 0.6]]), W, 0.026, L) +
      P(closed([[-0.15, 0.88], [0, 0.84], [0.15, 0.88], [0.12, 1.12], [0.06, 1.42], [0, 1.62], [-0.06, 1.42], [-0.12, 1.12]]), W, 0.026, L) +
      S('M-0.05,0.92 Q-0.03,1.2 -0.02,1.45 M0.05,0.92 Q0.04,1.2 0.02,1.42', '#C9C3BA', 0.016);
  }

  function head(o, p) {
    const H = HAIRS[p.hair], id = 'nvf' + (++UID);
    const base = FACES[p.face];
    const fpts = o.gay ? base.map(([x, y]) => [y > -0.1 ? x * (0.95 - 0.05 * Math.max(0, y)) : x, y]) : base;
    const fd = closed(fpts), hd = open(H.out) + open(H.in, false) + 'Z';
    const W = Math.max(...base.map(q => q[0]));
    let s = `<defs><clipPath id="${id}f"><path d="${fd}"/></clipPath><clipPath id="${id}h"><path d="${hd}"/></clipPath></defs>`;
    const ear = sd => { const X = x => sd * (x - 0.96 + W);
      return P(closed([[X(0.86), -0.08], [X(1.03), -0.13], [X(1.11), 0.04], [X(1.07), 0.25], [X(0.96), 0.37], [X(0.86), 0.3]]), sd < 0 ? SK.l : SK.s) +
        S(open([[X(0.95), -0.01], [X(1.03), 0.07], [X(0.99), 0.22], [X(0.93), 0.26]]), SK.line, 0.028); };
    s += ear(-1) + ear(1);
    s += P(fd, SK.s);
    s += Gc(id + 'f', E(-0.2, -0.16, 1.02, 1.1, SK.l, 0) +
      P(hd, SK.d, 0, '', 'transform="translate(0.04 0.09)" opacity="0.3"') +
      E(0.02, 1.04, 0.5, 0.12, SK.d, 0, '', 'opacity="0.25"') +
      (p.age ? E(-0.56, 0.5, 0.16, 0.22, SK.s, 0, '', 'opacity="0.35"') + E(0.56, 0.5, 0.16, 0.22, SK.d, 0, '', 'opacity="0.3"') : ''));
    s += E(-0.55, 0.4, 0.15, 0.08, SK.blush, 0, '', 'opacity="0.42"') + E(0.55, 0.4, 0.15, 0.08, SK.blush, 0, '', 'opacity="0.38"');
    s += P(fd, 'none', LW);
    const dy = p.dy || 0;
    let f = eyes(o, p) + brows(o.expr, p);
    if (p.glasses) f += [-1, 1].map(sd => R(sd * 0.36 - 0.19, -0.03, 0.38, 0.26, 0.07, '#FFFFFF', 0.03, '#5E554C', 'fill-opacity="0.12"') +
      S(`M${n(sd * 0.55)},0.04 L${n(sd * 0.86)},0.0`, '#5E554C', 0.026)).join('') + S('M-0.17,0.05 Q0,0.0 0.17,0.05', '#5E554C', 0.026) +
      [-1, 1].map(sd => S(`M${n(sd * 0.36 - 0.12)},0.02 L${n(sd * 0.36 - 0.04)},-0.0`, '#FFFFFF', 0.02, 'opacity="0.6"')).join('');
    // dấu tuổi: rất mờ
    if (p.age) f += [-1, 1].map(sd => S(`M${n(sd * 0.26)},${n(0.46)} Q${n(sd * 0.33)},${n(0.56)} ${n(sd * 0.32)},${n(0.66)}`, SK.line, 0.022, 'opacity="0.35"')).join('');
    if (p.age === 2) f += [-1, 1].map(sd => S(`M${n(sd * 0.53)},0.06 L${n(sd * 0.6)},0.03 M${n(sd * 0.53)},0.13 L${n(sd * 0.6)},0.14`, SK.line, 0.018, 'opacity="0.45"')).join('') +
      S('M-0.3,-0.55 Q0,-0.6 0.3,-0.55', SK.line, 0.018, 'opacity="0.35"');
    f += S(`M0.05,${n(0.4 - 0.16 * (p.nose || 1) + dy)} Q0.11,${n(0.36 + dy)} 0.03,${n(0.4 + dy)}`, SK.line, 0.03, 'opacity="0.75"') + E(0.04, 0.42 + dy, 0.08, 0.02, SK.d, 0, '', 'opacity="0.25"');
    f += `<g transform="translate(0 ${n(dy + (p.beard ? 0.05 : 0))})">${mouth(o)}</g>`;
    if (p.freckles) f += [[-0.5, 0.3], [-0.42, 0.36], [-0.56, 0.4], [0.48, 0.31], [0.56, 0.37], [0.44, 0.4]].map(([x, y]) => E(x, y, 0.016, 0.016, '#B9805E', 0, '', 'opacity="0.7"')).join('');
    if (p.mole) f += E(0.3, 0.52, 0.022, 0.022, '#3A2418', 0);
    if (p.mustache) f += P('M-0.26,0.56 Q-0.14,0.46 0,0.5 Q0.14,0.46 0.26,0.56 Q0.14,0.55 0,0.57 Q-0.14,0.55 -0.26,0.56 Z', p.mustache, 0.02, '#2E2016');
    if (p.cleft) f += S('M-0.03,0.88 Q0,0.94 0.03,0.88', SK.line, 0.02, 'opacity="0.55"');
    if (p.beard) f += beardBac();
    s += f;
    // tóc
    const C = H.col;
    if (o.ao === 'thuong_gia') s += `<defs><clipPath id="${id}m"><rect x="-2" y="-0.98" width="4" height="2"/></clipPath></defs><g clip-path="url(#${id}m)">`;
    if (H.bun && o.mu !== 'non_la') { const [bx, by, brx, bry] = H.bun; s += E(bx, by, brx, bry, C.base, LW) + S(`M${n(bx - brx * 0.6)},${n(by)} Q${n(bx)},${n(by - bry * 0.7)} ${n(bx + brx * 0.6)},${n(by)}`, C.strand, 0.022, 'opacity="0.7"') + E(bx - 0.12, by - 0.1, 0.14, 0.06, C.hi, 0, '', 'opacity="0.5"'); }
    s += P(hd, C.dark);
    s += Gc(id + 'h', E(-0.32, -1.05, 1.12, 0.95, C.base, 0) +
      (H.temple ? E(-0.92, -0.3, 0.14, 0.3, H.temple, 0, '', 'opacity="0.8"') + E(0.92, -0.3, 0.14, 0.3, H.temple, 0, '', 'opacity="0.7"') : '') +
      H.strands.map(q => S(open(q), C.strand, 0.024, 'opacity="0.6"')).join('') +
      (H.part ? S(open(H.part), C.hi, 0.03, 'opacity="0.55"') : '') +
      (H.edge ? P(closed(H.edge), C.hi, 0, '', 'opacity="0.55"') : '') +
      P(closed(H.sheen), C.hi, 0, '', 'opacity="0.7"') +
      E(-0.62, -1.0, 0.18, 0.08, C.hi, 0, '', 'opacity="0.3" transform="rotate(-40 -0.62 -1.0)"'));
    s += P(hd, 'none', LW);
    if (o.ao === 'thuong_gia') s += '</g>';
    if (o.mu === 'non_la') s += P('M-1.75,-0.72 Q0,-0.52 1.75,-0.72 L0.06,-2.02 Q0,-2.06 -0.06,-2.02 Z', '#E6D3A0', LW) +
      [0.25, 0.5, 0.75].map(k => S(`M${n(-1.75 * (1 - k))},${n(-0.72 + (-2.02 + 0.72) * k + 0.03)} Q0,${n(-0.52 + (-2.02 + 0.52) * k)} ${n(1.75 * (1 - k))},${n(-0.72 + (-2.02 + 0.72) * k + 0.03)}`, '#B89E66', 0.02, 'opacity="0.8"')).join('') +
      P('M0.06,-2.0 L1.75,-0.72 Q1.2,-0.66 0.7,-0.62 Z', '#C9B27A', 0, '', 'opacity="0.55"') + S('M-1.75,-0.72 Q0,-0.52 1.75,-0.72', '#8E7646', 0.04);
    if (o.mu === 'noi_xanh') s += P('M-1.0,-0.72 C-1.08,-1.18 -0.6,-1.62 0.1,-1.62 C0.86,-1.62 1.34,-1.32 1.2,-1.0 C1.1,-0.8 0.9,-0.74 0.86,-0.7 Q0,-0.92 -1.0,-0.72 Z', '#3F8ED4') +
      P('M-0.2,-1.5 C0.4,-1.56 0.9,-1.4 1.1,-1.12 C0.9,-1.3 0.4,-1.46 -0.2,-1.44 Z', '#7FB8E8', 0, '', 'opacity="0.8"') +
      P('M-1.0,-0.72 Q0,-0.94 0.88,-0.7 L0.86,-0.6 Q0,-0.82 -0.98,-0.62 Z', '#2B3A4E', 0.03) + E(-0.5, -0.9, 0.11, 0.12, '#E2B64A', 0.025, GOLD.line);
    return s;
  }

  // ---------- tay ----------
  function limb(pts, w0, w1) {
    const N = pts.length, L = [], Rr = [];
    for (let i = 0; i < N; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      const w = (w0 + (w1 - w0) * i / (N - 1)) / 2;
      L.push([pts[i][0] - dy * w, pts[i][1] + dx * w]); Rr.push([pts[i][0] + dy * w, pts[i][1] - dx * w]);
    }
    return open(L) + open(Rr.slice().reverse(), false) + 'Z';
  }
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  function hand(at, from, kind, side) {
    const ang = Math.atan2(at[1] - from[1], at[0] - from[0]) * 180 / Math.PI - 90;
    const sd = side;
    let s;
    if (kind === 'mo') {
      s = P(closed([[-0.12, -0.02], [0.12, -0.02], [0.14, 0.12], [0.1, 0.2], [-0.1, 0.2], [-0.14, 0.12]]), SK.l) +
        [-0.09, -0.03, 0.03, 0.09].map((x, i) => P(closed([[x - 0.032, 0.17], [x + 0.032, 0.17], [x + 0.03, 0.29 + (i === 1 || i === 2 ? 0.03 : 0)], [x, 0.31 + (i === 1 || i === 2 ? 0.03 : 0)], [x - 0.03, 0.29 + (i === 1 || i === 2 ? 0.03 : 0)]]), SK.l, 0.035)).join('') +
        P(closed([[-sd * 0.1, 0.04], [-sd * 0.2, 0.06], [-sd * 0.25, 0.13], [-sd * 0.2, 0.16], [-sd * 0.11, 0.12]]), SK.l, 0.04);
    } else {
      s = (kind === 'chi' ? R(-0.04, 0.12, 0.08, 0.3, 0.04, SK.l, 0.035) : '') +
        P(closed([[-0.115, -0.02], [0.115, -0.02], [0.135, 0.1], [0.11, 0.21], [0, 0.245], [-0.11, 0.21], [-0.135, 0.1]]), SK.l) +
        P(closed([[-sd * 0.07, 0.02], [-sd * 0.16, 0.06], [-sd * 0.17, 0.14], [-sd * 0.1, 0.15]]), SK.l, 0.04) +
        S(open([[-0.04, 0.13], [-0.045, 0.21]]), SK.line, 0.022) + S(open([[0.03, 0.13], [0.03, 0.215]]), SK.line, 0.022) +
        P(closed([[0.02, 0.0], [0.11, 0.0], [0.12, 0.12], [0.08, 0.2], [0.05, 0.1]]), SK.s, 0, '', 'opacity="0.6"');
    }
    return `<g transform="translate(${n(at[0])} ${n(at[1])}) rotate(${n(ang)})">${s}</g>`;
  }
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
      s += S(open([lerp(el, sh, 0.25), el, lerp(el, wr, 0.18)]), K.line, 0.022, 'opacity="0.55"');
      s += P(limb([lerp(el, wr, 0.84), wr, lerp(wr, el, -0.02)], 0.31, 0.31), K.shade, 0.04);
    }
    s += S(open([lerp(sh, el, 0.15), lerp(sh, el, 0.75)]), K.shade, 0.05, 'opacity="0.6"');
    return part === 'sleeve' ? s : s + hand(wr, el, kind, side);
  }
  const POSE = {
    dung:     { L: [[-0.8, -2.3], [-0.98, -1.72], [-0.97, -1.18]], R: [[0.8, -2.3], [0.98, -1.72], [0.97, -1.18]] },
    noi:      { L: [[-0.8, -2.3], [-0.98, -1.72], [-0.97, -1.18]], R: [[0.8, -2.3], [1.22, -1.8], [1.48, -2.12]], kR: 'mo' },
    vay:      { L: [[-0.8, -2.3], [-0.98, -1.72], [-0.97, -1.18]], R: [[0.8, -2.3], [1.28, -2.42], [1.38, -2.98]], kR: 'mo' },
    chi:      { L: [[-0.8, -2.3], [-0.98, -1.72], [-0.97, -1.18]], R: [[0.8, -2.3], [1.26, -2.14], [1.62, -2.26]], kR: 'chi' },
    sau_lung: { L: [[-0.8, -2.3], [-0.97, -1.82], [-0.62, -1.48]], R: [[0.8, -2.3], [0.97, -1.82], [0.62, -1.48]], behind: true },
    va_li:    { L: [[-0.8, -2.3], [-0.98, -1.72], [-0.97, -1.18]], R: [[0.8, -2.3], [0.99, -1.72], [1.0, -1.16]] },
    so:       { L: [[-0.78, -2.3], [-0.86, -1.78], [-0.5, -1.5]], R: [[0.78, -2.3], [0.86, -1.78], [0.5, -1.48]] },
    om_nguc:  { L: [[-0.8, -2.3], [-0.98, -1.72], [-0.97, -1.18]], R: [[0.8, -2.3], [0.92, -1.72], [0.22, -1.98]] },
    cong:     { L: [[-0.8, -2.3], [-1.1, -1.86], [-1.12, -1.42]], R: [[0.8, -2.3], [1.1, -1.86], [1.12, -1.42]] },
    gai_dau:  { L: [[-0.8, -2.3], [-0.98, -1.72], [-0.97, -1.18]], R: [[0.8, -2.3], [1.24, -2.66], [0.86, -3.9]] },
    be:       { L: [[-0.8, -2.3], [-0.98, -1.72], [-0.97, -1.18]], R: [[0.8, -2.3], [0.98, -1.62], [1.56, -1.74]], kL: 'nam', kR: 'nam' },
    vo_vai:   { L: [[-0.8, -2.3], [-0.98, -1.72], [-0.97, -1.18]], R: [[0.8, -2.3], [1.3, -2.24], [1.72, -2.5]], kR: 'mo' }
  };

  // ---------- thân ----------
  const TORSO = 'M-0.32,-2.56 C-0.6,-2.54 -0.86,-2.46 -0.92,-2.24 C-0.98,-1.9 -0.88,-1.4 -0.9,-0.92 Q0,-0.86 0.9,-0.92 C0.88,-1.4 0.98,-1.9 0.92,-2.24 C0.86,-2.46 0.6,-2.54 0.32,-2.56 Q0,-2.5 -0.32,-2.56 Z';
  function pocket(x, y, w, h, K, btn) {
    return P(`M${n(x - w / 2)},${n(y)} L${n(x + w / 2)},${n(y)} L${n(x + w / 2)},${n(y + h)} Q${n(x)},${n(y + h + 0.03)} ${n(x - w / 2)},${n(y + h)} Z`, 'none', 0.026, K.line) +
      S(`M${n(x)},${n(y + 0.1)} L${n(x)},${n(y + h)}`, K.line, 0.018, 'opacity="0.5"') +
      P(`M${n(x - w / 2 - 0.02)},${n(y - 0.02)} L${n(x + w / 2 + 0.02)},${n(y - 0.02)} L${n(x + w / 2)},${n(y + 0.09)} Q${n(x)},${n(y + 0.15)} ${n(x - w / 2)},${n(y + 0.09)} Z`, K.hi, 0.026, K.line) +
      E(x, y + 0.075, 0.028, 0.028, btn, 0.018, K.line);
  }
  const shoulderBoard = (sd, fill, line, starFill, starLine, nStar = 4) => {
    const a = [sd * 0.36, -2.58], b = [sd * 0.86, -2.4];
    return P(poly([[a[0], a[1] - 0.05], [b[0], b[1] - 0.06], [b[0] + sd * 0.03, b[1] + 0.06], [a[0], a[1] + 0.07]]), fill, 0.03, line) +
      (nStar === 3 ? [0.3, 0.5, 0.7] : [0.2, 0.4, 0.6, 0.8]).map(t => star(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + 0.005, 0.045, starFill, 0.012, starLine)).join('');
  };
  function body(o, K, id) {
    const ao = o.ao;
    let s = `<defs><clipPath id="${id}t"><path d="${TORSO}"/></clipPath></defs>`;
    s += P('M-0.23,-2.8 L0.23,-2.8 L0.25,-2.46 L-0.25,-2.46 Z', SK.s) + E(0, -2.72, 0.24, 0.07, SK.d, 0, '', 'opacity="0.5"');
    s += P(TORSO, K.shade);
    s += Gc(id + 't', E(-0.28, -1.8, 0.98, 1.25, K.base, 0) + E(0, -2.52, 0.5, 0.13, K.line, 0, '', 'opacity="0.3"') +
      S(open([[-0.8, -2.08], [-0.72, -1.94]]), K.line, 0.022, 'opacity="0.5"') + S(open([[0.8, -2.08], [0.72, -1.94]]), K.line, 0.022, 'opacity="0.5"') +
      S(open([[-0.7, -1.12], [-0.55, -1.0]]), K.line, 0.02, 'opacity="0.4"') + S(open([[0.62, -1.18], [0.5, -1.02]]), K.line, 0.02, 'opacity="0.4"'));
    if (LAPEL.includes(ao)) {
      const shirt = { dai_tuong: '#ECE6D4', thuong_gia: '#ECE6D4', com_le_trang: '#FFFFFF', quan_phuc_my: '#CDBE95', com_le_xam: '#F6F4EE', com_le_toi: '#EFEBE2' }[ao];
      const tie = { dai_tuong: '#2F3426', thuong_gia: '#3A2E2A', com_le_trang: '#2B2A33', quan_phuc_my: '#1F1F1C', com_le_xam: '#2F4C7C', com_le_toi: '#3E5466' }[ao];
      s += P(poly([[-0.31, -2.56], [0.31, -2.56], [0, -1.98]]), shirt, 0.04);
      s += P(poly([[-0.27, -2.6], [-0.03, -2.46], [-0.19, -2.36]]), shirt, 0.035) + P(poly([[0.27, -2.6], [0.03, -2.46], [0.19, -2.36]]), shirt, 0.035);
      s += P(poly([[-0.065, -2.47], [0.065, -2.47], [0.048, -2.37], [-0.048, -2.37]]), tie, 0.03) +
        P(poly([[-0.048, -2.37], [0.048, -2.37], [0.075, -2.1], [0, -2.0], [-0.075, -2.1]]), tie, 0.03);
      if (ao === 'com_le_trang') s += [-2.3, -2.2, -2.1].map(y => S(`M-0.05,${y + 0.03} L0.05,${y - 0.03}`, '#9A98A6', 0.016)).join('');
      else s += S('M-0.02,-2.33 L0.01,-2.12', '#FFFFFF', 0.015, 'opacity="0.25"');
      const lap = sd => P(poly(mirror([[0.3, -2.57], [0.0, -1.96], [0.39, -2.2], [0.37, -2.29], [0.46, -2.35], [0.45, -2.5]]).map(([x, y]) => [-sd * x, y])), sd > 0 ? K.hi : K.base, 0.04, K.line);
      s += lap(-1) + lap(1);
      s += S('M0.02,-1.97 L0.02,-0.9', K.line, 0.026);
      const btn = { dai_tuong: GOLD.base, thuong_gia: '#3B3129', com_le_trang: '#D8CFB8', quan_phuc_my: '#C9A54A', com_le_xam: '#4A5058', com_le_toi: '#2A2420' }[ao];
      s += [-1.8, -1.5, -1.2].map(y => E(-0.05, y, 0.045, 0.045, btn, 0.02, K.line) + E(-0.062, y - 0.014, 0.014, 0.014, '#FFFFFF', 0, '', 'opacity="0.5"')).join('');
      if (ao === 'dai_tuong' || ao === 'quan_phuc_my') {
        const pb = ao === 'dai_tuong' ? GOLD.base : '#C9A54A';
        s += pocket(-0.5, -2.1, 0.32, 0.3, K, pb) + pocket(0.5, -2.1, 0.32, 0.3, K, pb) + pocket(-0.52, -1.48, 0.38, 0.38, K, pb) + pocket(0.52, -1.48, 0.38, 0.38, K, pb);
      }
      if (ao === 'dai_tuong') {
        [-1, 1].forEach(sd => { const x = sd * 0.36, y = -2.36;
          s += `<g transform="translate(${n(x)} ${n(y)}) rotate(${sd * -32})">` + S('M0,0.06 L0,-0.07', GOLD.line, 0.014) +
            [[-0.028, -0.035, -35], [0.028, -0.035, 35], [-0.028, 0.015, -35], [0.028, 0.015, 35], [0, -0.075, 0]].map(([a, b, r]) => E(a, b, 0.014, 0.03, GOLD.base, 0.009, GOLD.line, `transform="rotate(${r} ${a} ${b})"`)).join('') + '</g>'; });
      } else if (ao === 'quan_phuc_my') {
        // dải huân chương trên ngực trái (bên phải người xem), phù hiệu đồng trên ve áo
        const cols = ['#B23A3A', '#2F4C8C', '#E2C04A', '#2E7A4A', '#8C2F6A', '#D7D2C4'];
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += R(0.34 + c * 0.1, -2.36 + r * 0.06, 0.1, 0.06, 0, cols[(r * 3 + c) % cols.length], 0.008, '#222');
        s += E(-0.3, -2.34, 0.04, 0.03, '#C9A54A', 0.01, '#6B4A12') + E(0.3, -2.42, 0.04, 0.03, '#C9A54A', 0.01, '#6B4A12');
      } else {
        s += P('M-0.74,-1.5 L-0.34,-1.5', 'none', 0.03, K.line) + P('M0.34,-1.5 L0.74,-1.5', 'none', 0.03, K.line) +
          P('M0.34,-2.12 L0.62,-2.12', 'none', 0.03, K.line) + P(poly([[0.4, -2.14], [0.45, -2.24], [0.52, -2.24], [0.48, -2.14]]), '#F2EEE4', 0.02, K.line);
      }
    } else if (K.vay) {
      // áo nữ kiểu Âu Mỹ (tập Emily): cổ tròn trắng, hàng cúc giữa, không túi
      s += P('M-0.42,-2.62 Q-0.36,-2.36 -0.04,-2.4 L0,-2.56 Z', '#F6F1E6', 0.03, K.line) + P('M0.42,-2.62 Q0.36,-2.36 0.04,-2.4 L0,-2.56 Z', '#ECE6D8', 0.03, K.line);
      s += S('M0.0,-2.42 L0.0,-1.15', K.line, 0.02, 'opacity="0.7"');
      s += [-2.2, -1.85, -1.5].map(y => E(0.0, y, 0.04, 0.04, mix(K.base, '#FFFFFF', 0.45), 0.016, K.line)).join('');
      if (ao !== 'ao_be' && ao !== 'ao_be_gai') s += S('M-0.62,-1.2 Q0,-1.1 0.62,-1.2', K.shade, 0.05, 'opacity="0.6"');
    } else if (CLOSE.includes(ao)) {
      // áo cổ đứng cài kín (áo ka-ki của Bác, áo đại cán)
      s += P(poly([[-0.34, -2.6], [-0.02, -2.52], [-0.05, -2.38], [-0.38, -2.45]]), K.hi, 0.035, K.line) + P(poly([[0.34, -2.6], [0.02, -2.52], [0.05, -2.38], [0.38, -2.45]]), K.base, 0.035, K.line);
      s += S('M0.0,-2.5 L0.0,-0.9', K.line, 0.024);
      s += [-2.3, -2.0, -1.7, -1.4, -1.1].map(y => E(0.045, y, 0.035, 0.035, mix(K.base, '#FFFFFF', 0.35), 0.018, K.line)).join('');
      s += pocket(-0.46, -2.1, 0.3, 0.28, K, mix(K.base, '#FFFFFF', 0.3)) + pocket(0.46, -2.1, 0.3, 0.28, K, mix(K.base, '#FFFFFF', 0.3)) +
        pocket(-0.5, -1.5, 0.36, 0.36, K, mix(K.base, '#FFFFFF', 0.3)) + pocket(0.5, -1.5, 0.36, 0.36, K, mix(K.base, '#FFFFFF', 0.3));
      if (ao === 'ao_to_huu') {
        // khăn quàng hoa văn
        const sc = '#B79E74', sl = '#5A4632', sid = 'nvs' + (++UID);
        const wrap = closed([[-0.4, -2.64], [0, -2.58], [0.4, -2.64], [0.44, -2.42], [0, -2.34], [-0.44, -2.42]]);
        const endL = poly([[-0.28, -2.42], [-0.06, -2.38], [-0.14, -1.62], [-0.36, -1.66]]), endR = poly([[0.0, -2.38], [0.3, -2.42], [0.22, -1.72], [-0.02, -1.76]]);
        const pat = [...Array(9)].map((_, i) => S(`M-0.6,${n(-2.7 + i * 0.13)} L0.6,${n(-2.6 + i * 0.13 - 0.25)}`, sl, 0.016, 'opacity="0.55"')).join('') +
          [...Array(9)].map((_, i) => S(`M-0.6,${n(-2.9 + i * 0.13)} L0.6,${n(-2.6 + i * 0.13)}`, '#E6D7B6', 0.012, 'opacity="0.6"')).join('');
        s += `<defs><clipPath id="${sid}"><path d="${wrap} ${endL} ${endR}"/></clipPath></defs>`;
        s += P(endL, mix(sc, '#000000', 0.12), 0.035, sl) + P(endR, sc, 0.035, sl) + P(wrap, sc, 0.035, sl) + Gc(sid, pat) +
          P(endL, 'none', 0.035, sl) + P(endR, 'none', 0.035, sl) + P(wrap, 'none', 0.035, sl) +
          [-0.3, -0.24, -0.18].map(x => S(`M${x},-1.64 L${x - 0.02},-1.54`, sl, 0.016)).join('') + [0.0, 0.08, 0.16].map(x => S(`M${x},-1.74 L${x - 0.01},-1.64`, sl, 0.016)).join('');
      }
    } else if (ao === 'ao_nau' || K.baba) {
      // áo nâu nông dân: cổ tròn, cài cúc giữa, hai túi dưới
      s += P('M-0.3,-2.56 Q0,-2.3 0.3,-2.56 Z', SK.s, 0.035);
      s += S('M0.0,-2.34 L0.0,-0.9', K.line, 0.024);
      s += [-2.15, -1.85, -1.55, -1.25].map(y => E(0.045, y, 0.034, 0.034, mix(K.base, '#FFFFFF', 0.3), 0.016, K.line)).join('');
      s += [-1, 1].map(sd => R(sd * 0.48 - 0.17, -1.34, 0.34, 0.3, 0.04, 'none', 0.026, K.line)).join('');
      s += S(open([[-0.5, -1.9], [-0.38, -1.8], [-0.44, -1.7]]), K.line, 0.018, 'opacity="0.5"') + P('M0.3,-2.0 l0.1,0.04 l-0.02,0.08 z', K.shade, 0, '', 'opacity="0.7"');
    } else {
      // áo cổ bẻ mở cúc trên (1951, miền Nam)
      const under = ao === 'bo_doi_1951' ? '#3A3430' : ao === 'thuong_tuong' || ao === 'linh_moi' ? '#2C3B2C' : SK.s;
      s += P(poly([[-0.24, -2.56], [0.24, -2.56], [0, -2.1]]), under, 0.035);
      const col = sd => P(poly([[0.3, -2.58], [0.02, -2.1], [0.2, -2.2], [0.44, -2.3], [0.46, -2.47]].map(([x, y]) => [sd * x, y])), sd < 0 ? K.hi : K.base, 0.04, K.line);
      s += col(-1) + col(1);
      s += S('M0.0,-2.1 L0.0,-0.9', K.line, 0.024);
      s += [-1.8, -1.5, -1.2].map(y => E(0.05, y, 0.035, 0.035, mix(K.base, '#FFFFFF', 0.4), 0.018, K.line)).join('');
      s += pocket(-0.46, -2.05, 0.3, 0.28, K, mix(K.base, '#FFFFFF', 0.3)) + pocket(0.46, -2.05, 0.3, 0.28, K, mix(K.base, '#FFFFFF', 0.3));
      if (ao === 'bo_doi_1951') s += P('M-0.18,-1.68 l0.09,0.05 l-0.03,0.07 z', K.shade, 0, '', 'opacity="0.6"') + S(open([[0.3, -1.3], [0.45, -1.22], [0.58, -1.3]]), K.line, 0.018, 'opacity="0.5"');
      if (ao === 'thuong_tuong') [-1, 1].forEach(sd => { s += P(poly([[sd * 0.2, -2.42], [sd * 0.36, -2.48], [sd * 0.4, -2.34], [sd * 0.24, -2.28]]), '#9C4038', 0.02, '#5A1E18') + star(sd * 0.3, -2.38, 0.035, GOLD.base, 0.008, GOLD.line); });
      if (ao === 'thuong_tuong' || ao === 'linh_moi') s += R(-0.66, -1.95, 0.32, 0.09, 0.01, '#E9E4D6', 0.012, K.line) + R(-0.66, -1.95, 0.07, 0.09, 0.01, '#9C4038', 0);
    }
    s += P(TORSO, 'none', LW);
    if (o.bau) { const rim = 'M-0.9,-1.78 C-1.02,-1.3 -0.72,-0.84 0.04,-0.8 C0.8,-0.84 1.1,-1.3 0.96,-1.78';
      s += P(rim + ' Z', K.base, 0) + P(rim + ' Z', K.shade, 0, '', 'opacity="0.35" transform="translate(0.08 0.02)"') + E(-0.2, -1.4, 0.42, 0.26, K.hi, 0, '', 'opacity="0.45"') +
        S(rim, LINE, LW) + S('M-0.3,-0.92 Q0.04,-0.86 0.4,-0.92', K.line, 0.02, 'opacity="0.45"'); }
    if (ao === 'dai_tuong') [-1, 1].forEach(sd => { s += shoulderBoard(sd, GOLD.base, GOLD.line, '#FFF2C4', '#6B4A12'); });
    if (ao === 'quan_phuc_my') [-1, 1].forEach(sd => { s += shoulderBoard(sd, K.hi, K.line, '#E4E7EA', '#6A6E73'); });
    if (ao === 'thuong_tuong') [-1, 1].forEach(sd => { s += shoulderBoard(sd, GOLD.base, GOLD.line, '#FFF2C4', '#6B4A12', 3); });
    if (ao === 'linh_moi') [-1, 1].forEach(sd => { s += P(poly([[sd * 0.36, -2.63], [sd * 0.86, -2.46], [sd * 0.89, -2.34], [sd * 0.36, -2.51]]), K.shade, 0.03, K.line); });
    return s;
  }
  function legs(o, K) {
    const xan = !!K.xan, chan = K.chan || 'giay';
    let s = o.noShadow ? '' : E(0, -0.03, 1.05, 0.13, '#000', 0, '', 'opacity="0.18"');
    const leg = sd => { const X = x => sd * x, bot = xan ? -0.42 : -0.16;
      let t = P(poly([[X(0.52), -1.0], [X(0.04), -1.0], [X(0.08), bot], [X(0.46), bot]]), sd < 0 ? K.quan : K.quanS);
      t += S(`M${n(X(0.27))},-0.92 L${n(X(0.27))},${n(bot + 0.05)}`, K.line, 0.018, 'opacity="0.45"');
      if (xan) {
        t += P(poly([[X(0.47), bot], [X(0.08), bot], [X(0.09), bot + 0.08], [X(0.47), bot + 0.08]]), mix(K.quan, '#FFFFFF', 0.15), 0.035);
        t += P(poly([[X(0.42), bot + 0.08], [X(0.13), bot + 0.08], [X(0.15), -0.12], [X(0.4), -0.12]]), sd < 0 ? SK.l : SK.s);
      }
      if (chan === 'giay') {
        t += P(`M${n(X(0.5))},-0.02 L${n(X(0.5))},-0.12 Q${n(X(0.45))},-0.21 ${n(X(0.27))},-0.21 Q${n(X(0.08))},-0.21 ${n(X(0.04))},-0.11 L${n(X(0.04))},-0.02 Z`, '#231C18') +
          S(open([[X(0.4), -0.16], [X(0.27), -0.18], [X(0.16), -0.16]]), '#FFFFFF', 0.022, 'opacity="0.3"');
      } else {
        t += P(closed([[X(0.5), -0.03], [X(0.48), -0.14], [X(0.28), -0.17], [X(0.08), -0.13], [X(0.06), -0.03]]), SK.l, 0.04);
        if (chan === 'dep') t += P(poly([[X(0.52), -0.0], [X(0.04), -0.0], [X(0.05), -0.05], [X(0.51), -0.05]]), '#24201D', 0.03) +
          S(`M${n(X(0.12))},-0.1 L${n(X(0.44))},-0.12`, '#24201D', 0.055) + S(`M${n(X(0.28))},-0.15 L${n(X(0.3))},-0.05`, '#24201D', 0.04);
        else t += [0.14, 0.22, 0.3, 0.38].map(x => S(`M${n(X(x))},-0.05 L${n(X(x))},-0.02`, SK.line, 0.014)).join('');
      }
      return t; };
    s += leg(-1) + leg(1);
    if (K.vay) s += P('M-0.62,-1.12 L0.62,-1.12 L0.74,-0.5 Q0,-0.42 -0.74,-0.5 Z', K.vay) + S('M-0.2,-1.06 L-0.26,-0.52 M0.2,-1.06 L0.26,-0.52', K.line, 0.02, 'opacity="0.4"');
    return s;
  }

  function hat() {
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

  // ---------- nhìn từ sau lưng (cảnh không lộ mặt) ----------
  function headBack(o, p) {
    const H = HAIRS[p.hair], C = H.col, id = 'nvk' + (++UID), base = FACES[p.face];
    const fd = closed(base), ho = closed(H.out), W = Math.max(...base.map(q => q[0]));
    let s = `<defs><clipPath id="${id}"><path d="${fd} ${ho}"/></clipPath></defs>`;
    s += [-1, 1].map(sd => { const X = x => sd * (x - 0.96 + W);
      return P(closed([[X(0.86), -0.08], [X(1.03), -0.13], [X(1.11), 0.04], [X(1.07), 0.25], [X(0.96), 0.37], [X(0.86), 0.3]]), sd < 0 ? SK.l : SK.s); }).join('');
    s += P(fd, C.dark, 0) + P(ho, C.dark, 0);
    s += Gc(id, E(-0.3, -0.7, 1.1, 1.2, C.base, 0) + E(0, 1.0, 0.5, 0.3, SK.s, 0) + E(-0.1, 0.95, 0.36, 0.2, SK.l, 0, '', 'opacity="0.7"') +
      [-0.6, -0.3, 0, 0.3, 0.6].map(x => S(open([[x * 0.9, -1.2], [x, -0.4], [x * 0.85, 0.5]]), C.strand, 0.024, 'opacity="0.55"')).join('') +
      P(closed(H.sheen), C.hi, 0, '', 'opacity="0.6"'));
    s += P(fd, 'none', LW) + P(ho, 'none', LW);
    if (o.ao === 'thuong_gia') s += hat();
    return s;
  }
  function bodyBack(o, K, id) {
    let s = `<defs><clipPath id="${id}t"><path d="${TORSO}"/></clipPath></defs>`;
    s += P('M-0.23,-2.8 L0.23,-2.8 L0.25,-2.46 L-0.25,-2.46 Z', SK.s);
    s += P(TORSO, K.shade) + Gc(id + 't', E(-0.28, -1.8, 0.98, 1.25, K.base, 0) + S('M0,-2.4 L0,-0.9', K.line, 0.02, 'opacity="0.35"') +
      S(open([[-0.6, -2.2], [-0.4, -2.0]]), K.line, 0.02, 'opacity="0.35"') + S(open([[0.55, -1.4], [0.4, -1.2]]), K.line, 0.02, 'opacity="0.35"'));
    s += P('M-0.36,-2.6 Q0,-2.66 0.36,-2.6 L0.34,-2.46 Q0,-2.52 -0.34,-2.46 Z', K.ao_nau ? K.shade : K.hi, 0.035, K.line);
    s += P(TORSO, 'none', LW);
    if (o.ao === 'dai_tuong') [-1, 1].forEach(sd => { s += shoulderBoard(sd, GOLD.base, GOLD.line, '#FFF2C4', '#6B4A12'); });
    return s;
  }

  function ve(o = {}) {
    const p = AI[o.ai] || AI.nct;
    o = Object.assign({ ai: 'nct', ao: p.ao, expr: 'cuoi', pose: 'dung', blink: 0 }, Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)));
    SK = p.sk; HAIR = HAIRS[p.hair].col;
    const K = AO[o.ao] || AO.dai_tuong, id = 'nvb' + (++UID);
    const Pz = POSE[o.pose] || POSE.dung, xan = !!K.xan;
    if (o.back) {
      let b = legs(o, K) + bodyBack(o, K, id);
      b += arm(Pz.L, K, 'nam', -1, xan) + arm(Pz.R, K, 'nam', 1, xan);
      if (o.pose === 'va_li') b += suitcase();
      b += `<g transform="translate(0 ${HY}) rotate(${n(o.tilt || 0)} 0 1)">${headBack(o, p)}</g>`;
      return `<g class="nv nv-${o.ai} nv-back">${b}</g>`;
    }
    let s = legs(o, K);
    const NU = !!p.nu;
    if (Pz.behind) s += arm(Pz.L, K, 'nam', 1, xan) + arm(Pz.R, K, 'nam', -1, xan);
    const arms = [[Pz.L, Pz.kL || 'nam', 1], [Pz.R, Pz.kR || 'nam', -1]];
    const hangs = pts => !Pz.behind && o.pose !== 'so' && o.pose !== 'va_li' && o.pose !== 'be' && pts[2][1] > -1.3;
    arms.forEach(([pts, k, sd]) => { if (hangs(pts)) s += arm(pts, K, k, sd, xan, 'sleeve'); });
    s += body(o, K, id);
    if (o.pose === 'va_li') s += suitcase();
    if (o.om) s += o.om;
    if (!Pz.behind && o.pose !== 'so') arms.forEach(([pts, k, sd]) => { s += hangs(pts) ? arm(pts, K, k, sd, xan, 'hand') : arm(pts, K, k, sd, xan); });
    if (o.pose === 'so') s += notebook();
    let h = head(o, p);
    if (o.ao === 'thuong_gia') h += hat();
    s += `<g transform="translate(0 ${HY}) rotate(${n(o.tilt || 0)} 0 1)">${h}</g>`;
    if (o.pose === 'so') s += arm(Pz.L, K, 'nam', 1, xan) + arm(Pz.R, K, 'nam', -1, xan);
    return `<g class="nv nv-${o.ai}"${NU ? ' transform="scale(0.94 0.96)"' : ''}>${s}</g>`;
  }
  // ---------- nhìn nghiêng: cõng người qua suối ----------
  // Mặt quay sang phải (+x), tâm đầu ở (0,0), bán kính ~1. Viền da đi từ gáy trên, qua đỉnh, trán, mũi, cằm, về gáy.
  const SIDE_FACE = [[-0.9, -0.45], [-0.55, -0.88], [0, -1.02], [0.55, -0.86], [0.86, -0.5], [0.96, -0.12], [0.95, 0.12], [1.05, 0.3], [0.97, 0.41],
    [0.98, 0.52], [0.94, 0.62], [0.96, 0.7], [0.86, 0.86], [0.6, 0.98], [0.25, 0.96], [-0.05, 0.82], [-0.45, 0.7], [-0.82, 0.35], [-0.98, -0.05]];
  const SIDE_HAIR = {
    nct: { out: [[0.98, -0.6], [1.02, -0.86], [0.9, -1.2], [0.6, -1.44], [0.2, -1.56], [-0.22, -1.5], [-0.62, -1.3], [-0.92, -0.98], [-1.07, -0.55], [-1.06, -0.12], [-0.96, 0.18], [-0.8, 0.32],
      [-0.62, 0.26], [-0.36, 0.0], [-0.12, -0.1], [0.08, -0.02], [0.18, -0.06], [0.28, -0.24], [0.44, -0.4], [0.74, -0.52]],
      strands: [[[0.82, -0.66], [0.66, -1.1], [0.24, -1.38]], [[0.5, -0.5], [0.24, -0.98], [-0.26, -1.24]], [[0.12, -0.32], [-0.3, -0.72], [-0.76, -0.9]], [[-0.36, -0.2], [-0.72, -0.4], [-0.98, -0.36]]],
      sheen: [[0.62, -1.3], [0.2, -1.47], [-0.3, -1.38], [-0.06, -1.38], [0.32, -1.36]], col: HAIRS.nct.col },
    linh: { out: [[0.94, -0.56], [0.95, -0.82], [0.76, -1.1], [0.4, -1.3], [0.0, -1.36], [-0.45, -1.26], [-0.82, -0.96], [-1.03, -0.5], [-1.03, -0.08], [-0.93, 0.2], [-0.78, 0.3],
      [-0.6, 0.24], [-0.36, -0.02], [-0.12, -0.1], [0.07, 0.04], [0.15, 0.06], [0.21, -0.14], [0.4, -0.34], [0.72, -0.48]],
      strands: [[[0.78, -0.6], [0.5, -0.98], [0.04, -1.22]], [[0.4, -0.46], [0.0, -0.84], [-0.5, -1.04]], [[0.0, -0.3], [-0.44, -0.6], [-0.86, -0.64]]],
      sheen: [[0.5, -1.16], [0.1, -1.3], [-0.34, -1.22], [-0.1, -1.24], [0.26, -1.22]], col: { base: '#3B2C22', dark: '#24190F', strand: '#6A5546', hi: '#8A7262' } }
  };
  const SK_LINH = { l: '#F2D3B2', s: '#DCB18C', d: '#C3956C', line: '#93664A', feat: '#2A1810', blush: '#EE9C88' };
  const SK_TAI = { l: '#EFE6DA', s: '#DACDBF', d: '#C4B6A6', line: '#9A8C7E', feat: '#2A1810', blush: '#E6C2B6' };

  function headSide(o, sk, hs) {
    const id = 'nvq' + (++UID), fd = closed(SIDE_FACE), hd = closed(hs.out), C = hs.col, e = o.expr || 'cuoi', blink = o.blink || 0, look = o.look || [0, 0];
    let s = `<defs><clipPath id="${id}f"><path d="${fd}"/></clipPath><clipPath id="${id}h"><path d="${hd}"/></clipPath></defs>`;
    s += P(fd, sk.s);
    s += Gc(id + 'f', E(0.28, -0.18, 0.92, 0.98, sk.l, 0) + P(hd, sk.d, 0, '', 'transform="translate(0.05 0.08)" opacity="0.3"') + E(0.3, 1.02, 0.6, 0.14, sk.d, 0, '', 'opacity="0.3"'));
    s += E(0.52, 0.45, 0.15, 0.075, sk.blush, 0, '', 'opacity="0.45"');
    s += P(fd, 'none', LW);
    // tai
    s += P(closed([[-0.2, 0.0], [-0.06, -0.06], [0.02, 0.08], [-0.01, 0.25], [-0.1, 0.32], [-0.21, 0.24]]), sk.l) + S(open([[-0.07, 0.03], [-0.03, 0.1], [-0.05, 0.2], [-0.1, 0.23]]), sk.line, 0.026);
    // mắt
    const ex = 0.63 + look[0] * 0.025, ey = 0.1 + look[1] * 0.025;
    if (e === 'cuoi_lon') s += S(`M${n(ex - 0.1)},${n(ey + 0.04)} Q${n(ex)},${n(ey - 0.08)} ${n(ex + 0.08)},${n(ey + 0.03)}`, sk.feat, 0.05);
    else if (blink > 0.65) s += S(`M${n(ex - 0.1)},${n(ey)} Q${n(ex)},${n(ey + 0.06)} ${n(ex + 0.08)},${n(ey - 0.01)}`, sk.feat, 0.046);
    else {
      const ry = 0.115 * (1 - 0.75 * blink) * (e === 'cuoi' ? 0.88 : 1);
      s += E(ex, ey, 0.066, ry, '#3A2316', 0) + E(ex + 0.008, ey + ry * 0.18, 0.04, ry * 0.6, '#160D08', 0) +
        E(ex - 0.018, ey - ry * 0.36, 0.024, 0.024, '#FFFFFF', 0) + E(ex + 0.02, ey + ry * 0.4, 0.011, 0.011, '#FFFFFF', 0, '', 'opacity="0.8"');
      s += S(`M${n(ex + 0.075)},${n(ey - ry * 0.3)} Q${n(ex)},${n(ey - ry * 1.3)} ${n(ex - 0.1)},${n(ey - ry * 0.55)}`, sk.feat, 0.042);
      if (e === 'lo' || e === 'buon') s += E(ex - 0.01, ey + ry + 0.03, 0.06, 0.02, '#BFE6F5', 0, '', 'opacity="0.85"');
    }
    // lông mày
    const B = { lo: [[0.48, -0.16], [0.62, -0.23], [0.78, -0.3]], buon: [[0.48, -0.17], [0.62, -0.22], [0.78, -0.27]], cuoi_lon: [[0.48, -0.22], [0.63, -0.29], [0.78, -0.25]] }[e] || [[0.48, -0.2], [0.63, -0.26], [0.78, -0.23]];
    s += P(closed([[B[0][0] - 0.01, B[0][1] - 0.035], [B[1][0], B[1][1] - 0.04], [B[2][0] + 0.01, B[2][1] - 0.02], [B[2][0] + 0.02, B[2][1] + 0.012], [B[1][0], B[1][1] + 0.035], [B[0][0], B[0][1] + 0.035]]), o.brow || '#22170F', 0);
    // mũi, miệng
    s += S('M0.97,0.35 Q0.92,0.4 0.95,0.43', sk.line, 0.026, 'opacity="0.7"');
    const t = o.talk || 0, MO = '#7A2A1E';
    const opn = (x0, x1, y, h) => { const d = `M${n(x0)},${n(y)} L${n(x1)},${n(y - 0.01)} Q${n(x1 - 0.02)},${n(y + h)} ${n((x0 + x1) / 2)},${n(y + h)} Q${n(x0 + 0.01)},${n(y + h * 0.7)} ${n(x0)},${n(y)} Z`;
      return P(d, MO, 0.036, sk.feat) + P(`M${n(x0 + 0.02)},${n(y + 0.005)} L${n(x1 - 0.01)},${n(y - 0.005)} L${n(x1 - 0.02)},${n(y + 0.035)} L${n(x0 + 0.03)},${n(y + 0.04)} Z`, '#FBF7EE', 0); };
    if (e === 'cuoi_lon') s += opn(0.74, 0.96, 0.57, 0.15);
    else if (t > 0.05) s += opn(0.79, 0.95, 0.6, 0.04 + t * 0.1);
    else if (e === 'cuoi') s += opn(0.76, 0.95, 0.585, 0.1);
    else if (e === 'lo') s += S('M0.77,0.67 Q0.8,0.63 0.84,0.66 Q0.88,0.69 0.92,0.64', sk.feat, 0.036);
    else if (e === 'buon') s += S('M0.78,0.68 Q0.85,0.61 0.93,0.66', sk.feat, 0.038);
    else s += S('M0.76,0.59 Q0.84,0.68 0.93,0.61', sk.feat, 0.04);
    // tóc
    s += P(hd, C.dark);
    s += Gc(id + 'h', E(0.22, -1.08, 1.0, 0.85, C.base, 0) + hs.strands.map(q => S(open(q), C.strand, 0.026, 'opacity="0.6"')).join('') + P(closed(hs.sheen), C.hi, 0, '', 'opacity="0.7"'));
    s += P(hd, 'none', LW);
        return s;
  }

  // Cả nhóm: gốc (0,0) ở giữa hai bàn chân ông, ông khom 14°, người cán bộ ôm cổ trên lưng (mặt ló sau gáy ông), hai chân quặp hông, ông đỡ dưới khoeo.
  // o: { expr, talk, blink (ông); rexpr, rtalk, rblink, pale (người trên lưng); wig: độ lắc người trên lưng; step: nhịp bước 0..1 }
  function cong(o = {}) {
    const K = AO.bo_doi_1951, KR = { base: '#7A7048', shade: '#5F5736', hi: '#958B62', line: '#3A341F', quan: '#4E4A36', quanS: '#3C3929' };
    const skN = AI.nct.sk, skR = o.pale ? SK_TAI : SK_LINH, id = 'nvc' + (++UID);
    const lean = (o.lean == null ? 14 : o.lean) * Math.PI / 180, sn = Math.sin(lean), cn = Math.cos(lean);
    const HIP = [0, -0.95], rot = (p, c, s2, o2) => [o2[0] + p[0] * c - p[1] * s2, o2[1] + p[0] * s2 + p[1] * c];
    const N = p => rot(p, cn, sn, HIP);
    const rl = (18 + (o.wig || 0) * 0.5) * Math.PI / 180, RS = Math.sin(rl), RC = Math.cos(rl), SEAT = [-0.8, -1.55];
    const Rr = p => rot(p, RC, RS, SEAT);
    const TOR = [[0.42, 0], [0.47, -0.4], [0.5, -0.95], [0.44, -1.4], [0.25, -1.6], [0.15, -1.63], [-0.12, -1.63], [-0.32, -1.55], [-0.45, -1.25], [-0.47, -0.7], [-0.44, -0.25], [-0.42, 0], [-0.3, 0.06], [0.3, 0.06]];
    const step = o.step || 0, sw = Math.sin(step * Math.PI * 2) * 0.12;
    let s = '';
    const leg = (hip, knee, ank, toe, Kq, sk, w0, w1, shoe) => {
      let t = P(limb([hip, knee, ank], w0, w1), Kq);
      if (shoe === 'none') return t;
      if (shoe === 'giay') t += P(closed([[ank[0] - 0.13, ank[1] - 0.06], [ank[0] + 0.06, ank[1] - 0.1], [toe[0], toe[1] - 0.05], [toe[0] + 0.03, toe[1] + 0.05], [ank[0] - 0.14, ank[1] + 0.09]]), '#231C18', 0.04);
      else t += P(closed([[ank[0] - 0.1, ank[1] - 0.04], [ank[0] + 0.08, ank[1] - 0.06], [toe[0], toe[1] - 0.02], [toe[0] + 0.02, toe[1] + 0.05], [ank[0] - 0.11, ank[1] + 0.06]]), sk.l, 0.04);
      return t; };
    // 1 · chân ông (dưới nước), xắn quần tới gối
    const lN = (dx, ph) => { const kx = 0.22 * ph + dx, hp = [0.02 + dx * 0.2, -0.98], kn = [kx + 0.06, -0.5], an = [kx - 0.12 + 0.05 * ph, -0.1], to = [an[0] + 0.3, -0.03];
      return P(limb([hp, kn, lerp(kn, an, 0.15)], 0.42, 0.36), ph > 0 ? K.quan : K.quanS) + P(limb([lerp(kn, an, 0.1), an], 0.26, 0.22), ph > 0 ? skN.l : skN.s) + leg(an, an, an, to, K.quan, skN, 0.1, 0.1, 'dep'); };
    s += lN(-0.1, -1 + sw) + lN(0.06, 1 - sw);
    // 2 · người cán bộ: thân sau lưng ông
    const RT = TOR.map(Rr);
    s += P(closed(RT), KR.shade);
    s += `<defs><clipPath id="${id}r"><path d="${closed(RT)}"/></clipPath></defs>` + Gc(id + 'r', E(...Rr([0.1, -0.95]), 0.55, 0.9, KR.base, 0) + P(closed([Rr([-0.5, -0.12]), Rr([0.5, -0.12]), Rr([0.5, 0.2]), Rr([-0.5, 0.2])]), KR.quan, 0) +
      P(closed([Rr([-0.5, -0.24]), Rr([0.5, -0.24]), Rr([0.5, -0.12]), Rr([-0.5, -0.12])]), '#3E3426', 0.03) + S(open([Rr([-0.3, -1.45]), Rr([-0.42, -0.9]), Rr([-0.36, -0.3])]), KR.line, 0.024, 'opacity="0.5"') +
      S(open([Rr([-0.2, -1.5]), Rr([0.1, -1.38])]), KR.line, 0.022, 'opacity="0.5"'));
    s += P(closed(RT), 'none', LW);
    // chân và tay phía xa của cán bộ (chỉ ló ra trước bụng / trước ngực ông)
    s += leg([0.36, -1.52], [0.42, -1.36], [0.48, -1.22], [0.8, -1.14], KR.quanS, skR, 0.3, 0.26, 'giay');
    s += `<g transform="translate(0.86 -2.08) rotate(-20)">` + P(closed([[-0.1, -0.08], [0.1, -0.08], [0.13, 0.08], [0.06, 0.2], [-0.08, 0.2], [-0.13, 0.06]]), skR.s) + '</g>';
    // 3 · thân ông
    const NT = TOR.map(N);
    s += P(closed(NT), K.shade);
    s += `<defs><clipPath id="${id}n"><path d="${closed(NT)}"/></clipPath></defs>` + Gc(id + 'n', E(...N([0.18, -0.9]), 0.56, 0.95, K.base, 0) +
      P(closed([N([-0.5, -0.12]), N([0.55, -0.12]), N([0.55, 0.1]), N([-0.5, 0.1])]), '#4A3E2C', 0.03) + P(closed([N([0.3, -0.13]), N([0.46, -0.13]), N([0.46, 0.08]), N([0.3, 0.08])]), '#C9B27A', 0.025) +
      S(open([N([0.4, -1.45]), N([0.44, -0.9]), N([0.42, -0.14])]), K.line, 0.024) + [-1.15, -0.8, -0.45].map(y => E(...N([0.4, y]), 0.03, 0.03, mix(K.base, '#FFFFFF', 0.4), 0.016, K.line)).join('') +
      pocket(...N([0.16, -1.2]), 0.26, 0.26, K, mix(K.base, '#FFFFFF', 0.3)));
    s += P(closed(NT), 'none', LW);
    // cổ áo ông
    s += P(closed([N([0.02, -1.62]), N([0.22, -1.63]), N([0.36, -1.5]), N([0.2, -1.44])]), K.hi, 0.03, K.line) + P(closed([N([0.22, -1.6]), N([0.3, -1.5]), N([0.26, -1.46])]), '#3A3430', 0);
    // 4 · tay gần của ông: cánh tay buông, cẳng tay luồn dưới đùi cán bộ
    const nsh = N([0.0, -1.42]), nel = [0.1, -1.78], nwr = [-0.26, -1.44];
    s += P(limb([lerp(nel, nwr, 0.1), nwr], 0.22, 0.2), skN.l) + P(limb([nsh, lerp(nsh, nel, 0.55), nel], 0.37, 0.33), K.base) + S(open([lerp(nsh, nel, 0.12), lerp(nsh, nel, 0.7)]), K.shade, 0.06, 'opacity="0.6"');
    // 4b · tay gần của cán bộ: từ sau gáy ông vòng qua vai, bàn tay đặt trên ngực ông
    const rsh = Rr([0.02, -1.4]), rel = [0.22, -2.5], rwr = [0.6, -2.2];
    s += P(limb([rsh, lerp(rsh, rel, 0.5), rel, rwr], 0.36, 0.3), KR.base) + S(open([lerp(rsh, rel, 0.3), rel]), KR.shade, 0.05, 'opacity="0.6"');
    SK = skR; s += hand(lerp(rwr, rel, -0.08), rel, 'mo', 1); SK = skN;
    // 5 · đầu ông (mặt nhìn phía trước)
    const nTop = N([0.03, -1.66]), hc = [nTop[0] - 0.1, nTop[1] - 0.85];
    s += P(limb([nTop, [nTop[0] - 0.02, nTop[1] - 0.3]], 0.42, 0.4), skN.s);
    s += `<g transform="translate(${n(hc[0])} ${n(hc[1])}) rotate(${n(o.tilt || 0)})">${headSide({ expr: o.expr, talk: o.talk, blink: o.blink, look: [0.4, 0] }, skN, SIDE_HAIR.nct)}</g>`;
    // 6 · đầu cán bộ: ló sau gáy ông, nghiêng nhẹ tựa vào
    const rTop = Rr([0.03, -1.66]), rc = [-0.52, -4.0], ra = 9 + (o.wig || 0);
    s += P(limb([rTop, [rc[0] + 0.1, rc[1] + 0.75]], 0.4, 0.38), skR.s);
    s += `<g transform="translate(${n(rc[0])} ${n(rc[1])}) rotate(${n(ra)}) scale(0.9)">${headSide({ expr: o.rexpr || 'cuoi', talk: o.rtalk, blink: o.rblink, look: [0.5, 0.2], brow: '#1E1612' }, skR, SIDE_HAIR.linh)}</g>`;
    // 8 · chân gần của cán bộ: đùi vòng qua hông ông, cẳng chân buông
    // một khối quần ngồi: thắt lưng → mông → mặt dưới đùi → gối → mặt trên đùi; cẳng chân thòng xuống trước hông ông
    const PANTS = [Rr([-0.44, -0.2]), Rr([-0.5, 0.02]), Rr([-0.28, 0.19]), [-0.3, -1.36], [0.1, -1.38], [0.28, -1.48], [0.24, -1.68], [-0.1, -1.72], Rr([0.44, -0.2])];
    const rkb = [0.18, -1.5], ran = [0.3, -1.17];
    s += P(closed(PANTS), KR.quan) + S(open([Rr([-0.3, 0.06]), [-0.1, -1.5], [0.18, -1.56]]), KR.line, 0.024, 'opacity="0.45"') + S(open([[-0.26, -1.4], [0.08, -1.42]]), KR.quanS, 0.05, 'opacity="0.7"');
    s += P(limb([rkb, lerp(rkb, ran, 0.5), ran], 0.32, 0.27), KR.quan) + S(open([lerp(rkb, ran, 0.1), lerp(rkb, ran, 0.8)]), KR.quanS, 0.05, 'opacity="0.6"');
    s += P(closed([[ran[0] - 0.15, ran[1] - 0.04], [ran[0] + 0.13, ran[1] - 0.06], [ran[0] + 0.14, ran[1] + 0.05], [ran[0] - 0.15, ran[1] + 0.07]]), mix(KR.quan, '#FFFFFF', 0.12), 0.035);
    s += P(closed([[ran[0] - 0.12, ran[1] + 0.06], [ran[0] + 0.08, ran[1] + 0.04], [ran[0] + 0.3, ran[1] + 0.1], [ran[0] + 0.32, ran[1] + 0.2], [ran[0] - 0.13, ran[1] + 0.21]]), '#231C18', 0.04) +
      S(open([[ran[0] + 0.02, ran[1] + 0.09], [ran[0] + 0.2, ran[1] + 0.12]]), '#FFFFFF', 0.02, 'opacity="0.3"');
    // ngón tay ông ló dưới đùi (tay luồn đỡ)
    s += P(closed([[-0.36, -1.37], [-0.18, -1.38], [-0.16, -1.3], [-0.24, -1.26], [-0.36, -1.29]]), skN.l, 0.04) + S('M-0.3,-1.36 L-0.3,-1.29 M-0.24,-1.37 L-0.24,-1.28', skN.line, 0.02);
    return `<g class="nv nv-cong">${s}</g>`;
  }


  // ---------- bé Emily 18 tháng (vẽ riêng, không thu nhỏ người lớn) ----------
  // Đầu to (bán kính 1), má phúng phính, tóc tơ có lọn trên đỉnh, mắt tròn to không mi, tay chân ngắn mũm mĩm.
  // o.pose 'dung' (đứng, gốc ở giữa hai bàn chân) | 'om' (ngồi trên tay người lớn, gốc ở chỗ ngồi, một tay với lên cổ người bế)
  // o.expr 'cuoi' | 'mim' | 'ngac' | 'ngo'   o.look [x, y]   o.blink   o.tilt
  function be(o = {}) {
    const K = { l: '#FCE6D8', s: '#F2CDB8', d: '#DDB09A', line: '#B08A76', blush: '#F6A096' };
    const HC = { base: '#C9A06A', dark: '#A27A48', hi: '#E9CC98' }, DR = { base: '#F0E4B6', shade: '#D9CB96', line: '#8A7E56' };
    const om = o.pose === 'om', ex = o.expr || 'cuoi', lk = o.look || [0, 0];
    const L = LINE, lw = 0.07;
    const lim = (pts, w0, w1, col) => P(limb(pts, w0, w1), col, lw);
    const C = (x, y, r, fill, w = lw) => E(x, y, r, r, fill, w);
    const G0 = (inner, tr) => `<g transform="${tr}">${inner}</g>`;
    let s = '';
    // chân
    if (om) {
      s += lim([[-0.3, -0.7], [-0.42, -0.25], [-0.36, 0.1]], 0.36, 0.3, K.l) + lim([[0.3, -0.7], [0.5, -0.3], [0.56, 0.05]], 0.36, 0.3, K.s);
      s += E(-0.36, 0.16, 0.22, 0.14, '#F6F2EA', lw) + E(0.58, 0.1, 0.22, 0.14, '#F6F2EA', lw);
    } else {
      s += lim([[-0.27, -0.8], [-0.3, -0.42], [-0.29, -0.14]], 0.46, 0.38, K.l) + lim([[0.27, -0.8], [0.3, -0.42], [0.29, -0.14]], 0.46, 0.38, K.s) +
        S('M-0.4,-0.42 Q-0.3,-0.38 -0.2,-0.42 M0.2,-0.42 Q0.3,-0.38 0.4,-0.42', K.line, 0.03, 'opacity="0.6"');
      s += P('M-0.56,0 Q-0.56,-0.24 -0.3,-0.26 Q-0.06,-0.24 -0.06,0 Z', '#E9E2D2', lw) + P('M0.06,0 Q0.06,-0.24 0.3,-0.26 Q0.56,-0.24 0.56,0 Z', '#E9E2D2', lw);
    }
    // tay sau (tay với lên cổ người bế nằm sau thân khi bế)
    const armBack = om ? [[-0.46, -1.95], [-0.86, -2.2], [-1.02, -2.55]] : [[-0.5, -1.9], [-0.72, -1.5], [-0.74, -1.18]];
    // thân: váy chữ A, cổ tròn trắng
    const y0 = om ? -0.7 : -0.78;
    s += lim(armBack, 0.34, 0.3, om ? K.s : K.l) + C(armBack[2][0], armBack[2][1], 0.17, om ? K.s : K.l, lw);
    s += P(`M-0.5,-2.02 Q0,-2.12 0.5,-2.02 Q0.7,${y0 - 0.4} 0.78,${y0} Q0,${y0 + 0.12} -0.78,${y0} Q-0.7,${y0 - 0.4} -0.5,-2.02 Z`, DR.base, lw);
    s += P(`M0.3,-1.9 Q0.6,${y0 - 0.5} 0.7,${y0 + 0.02} Q0.5,${y0 + 0.08} 0.36,${y0 + 0.06} Q0.42,${y0 - 0.5} 0.3,-1.9 Z`, DR.shade, 0, '', 'opacity="0.7"');
    s += P('M-0.34,-2.06 Q-0.26,-1.82 0,-1.86 Q0.26,-1.82 0.34,-2.06 Q0,-2.0 -0.34,-2.06 Z', '#FFFFFF', 0.045, DR.line);
    // tay trước
    const armF = om ? [[0.46, -1.9], [0.6, -1.5], [0.42, -1.2]] : [[0.5, -1.9], [0.72, -1.5], [0.74, -1.18]];
    s += lim(armF, 0.34, 0.3, K.s) + C(armF[2][0], armF[2][1], 0.17, K.l, lw);
    // đầu
    const tilt = (o.tilt || 0) + (om ? -8 : 0);
    let h = E(-1.0, -0.05, 0.16, 0.2, K.s, lw) + E(1.0, -0.05, 0.16, 0.2, K.s, lw);
    h += E(0, 0, 1.02, 0.95, K.l, lw);
    h += E(0.3, 0.32, 0.6, 0.4, K.s, 0, '', 'opacity="0.45"');
    h += E(-0.56, 0.3, 0.24, 0.15, K.blush, 0, '', 'opacity="0.6"') + E(0.56, 0.3, 0.24, 0.15, K.blush, 0, '', 'opacity="0.55"');
    // tóc tơ: mảng tóc phủ đỉnh đầu, mái lượn, lọn xoăn trên đỉnh
    h += P('M-1.0,-0.12 C-1.08,-0.7 -0.62,-1.02 0,-1.02 C0.62,-1.02 1.08,-0.7 1.0,-0.12 C0.9,-0.36 0.72,-0.46 0.5,-0.42 C0.36,-0.56 0.14,-0.5 0.02,-0.4 C-0.12,-0.54 -0.36,-0.52 -0.5,-0.4 C-0.72,-0.48 -0.92,-0.34 -1.0,-0.12 Z', HC.base, lw);
    h += S('M-0.5,-0.9 Q-0.3,-0.6 -0.42,-0.46 M0.0,-0.98 Q0.1,-0.7 0.02,-0.44 M0.5,-0.88 Q0.36,-0.6 0.46,-0.44', HC.dark, 0.035, 'opacity="0.7"');
    h += P('M-0.36,-0.86 Q0,-0.98 0.36,-0.86 Q0,-0.92 -0.36,-0.86 Z', HC.hi, 0, '', 'opacity="0.8"');
    h += P('M-0.04,-1.0 C-0.12,-1.2 0.08,-1.28 0.14,-1.14', 'none', 0.05, L) + S('M-0.04,-1.0 C-0.12,-1.2 0.08,-1.28 0.14,-1.14', HC.base, 0.025);
    h += [-1, 1].map(sd => P(`M${n(sd * 1.0)},-0.14 C${n(sd * 1.06)},0.1 ${n(sd * 0.98)},0.26 ${n(sd * 0.9)},0.3 C${n(sd * 0.92)},0.12 ${n(sd * 0.86)},-0.04 ${n(sd * 0.84)},-0.2 Z`, HC.base, 0.05)).join('');
    h += G0(P('M0,0 L-0.24,-0.14 L-0.24,0.14 Z M0,0 L0.24,-0.14 L0.24,0.14 Z', '#8EB4D6', 0.045) + E(0, 0, 0.07, 0.07, '#6E96BE', 0.04), 'translate(0.62 -0.62) rotate(-25)');
    // mặt
    const ey = 0.02, dx = lk[0] * 0.06, dy = lk[1] * 0.05;
    if (o.blink) h += [-1, 1].map(sd => S(`M${n(sd * 0.36 - 0.13)},${ey + 0.02} Q${n(sd * 0.36)},${ey + 0.1} ${n(sd * 0.36 + 0.13)},${ey + 0.02}`, '#2A1810', 0.05)).join('');
    else h += [-1, 1].map(sd => E(sd * 0.36 + dx, ey + dy, 0.14, 0.17, '#3A2A24', 0) + E(sd * 0.36 + dx, ey + dy + 0.03, 0.1, 0.12, '#5E7E9E', 0, '', 'opacity="0.55"') +
      C(sd * 0.36 + dx - 0.05, ey + dy - 0.06, 0.05, '#FFFFFF', 0) + C(sd * 0.36 + dx + 0.05, ey + dy + 0.06, 0.022, '#FFFFFF', 0)).join('');
    const by = ex === 'ngac' ? -0.3 : -0.24;
    h += [-1, 1].map(sd => S(`M${n(sd * 0.24)},${by} Q${n(sd * 0.36)},${by - 0.05} ${n(sd * 0.48)},${by + 0.01}`, HC.dark, 0.035, 'opacity="0.6"')).join('');
    h += S('M-0.04,0.24 Q0,0.27 0.04,0.24', K.line, 0.035);
    if (ex === 'cuoi') h += P('M-0.17,0.4 Q0,0.62 0.17,0.4 Q0,0.46 -0.17,0.4 Z', '#B8483C', 0.04, L) + P('M-0.08,0.5 Q0,0.56 0.08,0.5 Q0,0.48 -0.08,0.5 Z', '#E8857A', 0);
    else if (ex === 'ngac') h += E(0, 0.46, 0.07, 0.09, '#B8483C', 0.04, L);
    else if (ex === 'ngo') h += S('M-0.08,0.46 Q0,0.44 0.08,0.46', L, 0.04);
    else h += S('M-0.12,0.42 Q0,0.52 0.12,0.42', L, 0.045);
    s += `<g transform="translate(0 -2.95) rotate(${n(tilt)})">${h}</g>`;
    return `<g class="nv nv-be">${o.noShadow ? '' : E(0, 0, 0.7, 0.1, '#000', 0, '', 'opacity="0.18"')}${s}</g>`;
  }
  // reset(): đặt lại bộ đếm id mỗi khung, để cùng một khung luôn ra cùng chuỗi SVG (render.py lấy lại khung đã chụp theo mã băm)
  root.NV = { ve, cong, be, reset: () => { UID = 0; }, AI: Object.keys(AI), AO: Object.keys(AO), EXPR: ['cuoi', 'mim', 'nghiem', 'noi', 'xuc_dong', 'cuoi_lon', 'so', 'ngac_nhien', 'kien_quyet', 'nhay', 'nhech', 'buon'], POSE: Object.keys(POSE) };
  root.NCT = { ve: o => ve(Object.assign({}, o, { ai: 'nct' })), AO: Object.keys(AO), EXPR: root.NV.EXPR, POSE: Object.keys(POSE) };
})(typeof window !== 'undefined' ? window : globalThis);
