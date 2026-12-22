/*
 * nang-cap.js — lớp nâng cấp hình cho video.html của Bàn Lịch Sử (biến toàn cục NCH).
 *
 * Ý tưởng mượn từ doorlessai/explainer-video (cinema.js, cinema-fx.js, sketch-fx.js, director-playbook.md),
 * viết lại cho SVG chuỗi + luật kênh: 2D phẳng, không 3D, không rung màn hình, không neon, màu tự nhiên.
 *
 * Mọi hàm trả về chuỗi SVG và chỉ phụ thuộc vào t (giây) và seed: không Math.random(), không Date.now().
 * Toạ độ khung 1080×1920 (Short dọc). Đổi NCH.W / NCH.H nếu làm bản 16:9.
 *
 * Cách dùng nhanh (không sửa cảnh cũ): sau khi khai báo SCENES, bọc từng cảnh một lần.
 *   NCH.bocCanh(SCENES, { sTeacher: 'nen_toi', sBreak: { kk: 'sa_mac', tienCanh: 'da' } });
 * và thêm NCH.dauKhung(t) vào frame() ngay trước phụ đề (hạt phim + vệt sáng chung).
 */
(function (root) {
  const W = 1080, H = 1920;
  const f1 = v => (+v).toFixed(1), f3 = v => (+v).toFixed(3);
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const pr = (t, a, b) => cl((t - a) / (b - a));
  const eio = x => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  // số giả ngẫu nhiên cố định theo (i, seed)
  const rnd = (i, seed = 0) => { const x = Math.sin(i * 127.1 + seed * 311.7 + 74.7) * 43758.5453; return x - Math.floor(x); };

  // ---------------------------------------------------------------------------
  // 1. Bầu không khí (mượn ý "Light behaves like an author" + drawCinemaAtmosphere)
  //    Mỗi cảnh chọn MỘT kiểu. Đổi kiểu xen kẽ để video không một màu.
  //    key: vị trí nguồn sáng chính (tỉ lệ khung). tint: màu phủ multiply. glow: màu sáng screen.
  //    haze: dải hơi xa ở đường chân trời (y px). vig: độ tối viền.
  // ---------------------------------------------------------------------------
  const KK = {
    ban_ngay:   { key: [0.78, 0.10], glow: '#FFF4D6', glowA: 0.28, tint: '#FFF8EC', tintA: 0.00, shade: '#3A4A6A', shadeA: 0.05, haze: '#EAF1F4', hazeA: 0.35, vig: 0.18, rim: '#FFF6DC', bui: '#FFF7E0' },
    hoang_hon:  { key: [0.15, 0.30], glow: '#FFC27A', glowA: 0.42, tint: '#F6C9A0', tintA: 0.10, shade: '#4A3020', shadeA: 0.10, haze: '#F7C898', hazeA: 0.40, vig: 0.38, rim: '#FFD08A', bui: '#FFE0A8' },
    sa_mac:     { key: [0.82, 0.06], glow: '#FFF0C2', glowA: 0.38, tint: '#F4DFB4', tintA: 0.06, shade: '#6A4A2A', shadeA: 0.07, haze: '#F6E4BE', hazeA: 0.55, vig: 0.26, rim: '#FFF2C8', bui: '#F2DDB0' },
    nen_toi:    { key: [0.30, 0.42], glow: '#FFD68A', glowA: 0.30, tint: '#5A4632', tintA: 0.00, shade: '#120C08', shadeA: 0.22, haze: '#3A2C20', hazeA: 0.00, vig: 0.50, rim: '#FFD98A', bui: '#FFE6A8' },
    dem:        { key: [0.70, 0.12], glow: '#CFE0FF', glowA: 0.25, tint: '#6A80B0', tintA: 0.18, shade: '#0A1020', shadeA: 0.25, haze: '#2A3A5A', hazeA: 0.30, vig: 0.55, rim: '#CFE0FF', bui: '#DDE8FF' },
    trong_nha:  { key: [0.20, 0.18], glow: '#FFE2A8', glowA: 0.36, tint: '#E8D2B0', tintA: 0.06, shade: '#2A1C12', shadeA: 0.14, haze: '#000000', hazeA: 0.00, vig: 0.42, rim: '#FFE6B0', bui: '#FFEBC0' },
    u_buon:     { key: [0.50, 0.05], glow: '#E4E8EE', glowA: 0.20, tint: '#B8C2CC', tintA: 0.14, shade: '#1A2230', shadeA: 0.18, haze: '#C8D0D8', hazeA: 0.30, vig: 0.50, rim: '#E8EEF4', bui: '#E8EEF4' },
    ban_do:     { key: [0.30, 0.15], glow: '#FFF1D0', glowA: 0.22, tint: '#EAD6AE', tintA: 0.18, shade: '#4A3218', shadeA: 0.10, haze: '#000000', hazeA: 0.00, vig: 0.45, rim: '#FFF1D0', bui: '#F4E2BC' },
  };

  let UID = 0;
  const id = p => `nch-${p}-${++UID}`;

  // defs dùng chung: hạt giấy (tĩnh), mờ. Đặt một lần mỗi khung qua NCH.dauKhung hoặc NCH.defs().
  const defs = (o = {}) => `<defs>
    <filter id="nch-giay" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${o.giayTan || 0.85}" numOctaves="2" seed="7" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.12  0 0 0 0 0.08  0 0 0 0 0.05  0 0 0 -1.4 1.05"/>
    </filter>
    <filter id="nch-xo" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.09" numOctaves="3" seed="11" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.24  0 0 0 0 0.12  0 0 0 -2.2 1.25"/>
    </filter>
    <filter id="nch-mo8" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="8"/></filter>
    <filter id="nch-mo3" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="nch-mo30" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="30"/></filter>
  </defs>`;

  // Lớp ánh sáng phủ lên cả cảnh: phủ màu (multiply) + bóng phía xa nguồn sáng + sáng phía nguồn (screen) + viền tối.
  function anhSang(kieu, t = 0, o = {}) {
    const k = typeof kieu === 'string' ? KK[kieu] : kieu; if (!k) return '';
    const [kx, ky] = o.key || k.key, cx = kx * W, cy = ky * H;
    const g1 = id('glow'), g2 = id('shade'), g3 = id('vig');
    const tho = 1 + 0.03 * Math.sin(t * 0.8);   // nguồn sáng "thở" rất nhẹ, không nhấp nháy
    let s = `<defs>
      <radialGradient id="${g1}" gradientUnits="userSpaceOnUse" cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(1150 * tho)}">
        <stop offset="0" stop-color="${k.glow}" stop-opacity="${f3(k.glowA)}"/><stop offset="0.55" stop-color="${k.glow}" stop-opacity="${f3(k.glowA * 0.3)}"/><stop offset="1" stop-color="${k.glow}" stop-opacity="0"/></radialGradient>
      <linearGradient id="${g2}" gradientUnits="userSpaceOnUse" x1="${f1(cx)}" y1="${f1(cy)}" x2="${f1(W - cx)}" y2="${f1(H)}">
        <stop offset="0.25" stop-color="${k.shade}" stop-opacity="0"/><stop offset="1" stop-color="${k.shade}" stop-opacity="${f3(k.shadeA)}"/></linearGradient>
      <radialGradient id="${g3}" cx="0.5" cy="0.46" r="0.78"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0B0705" stop-opacity="${f3(k.vig)}"/></radialGradient>
    </defs>`;
    if (k.tintA > 0) s += `<rect width="${W}" height="${H}" fill="${k.tint}" opacity="${f3(k.tintA)}" style="mix-blend-mode:multiply"/>`;
    s += `<rect width="${W}" height="${H}" fill="url(#${g2})" style="mix-blend-mode:multiply"/>`;
    s += `<rect width="${W}" height="${H}" fill="url(#${g1})" style="mix-blend-mode:screen"/>`;
    s += `<rect width="${W}" height="${H}" fill="url(#${g3})"/>`;
    return s;
  }

  // Dải hơi xa: đặt NGAY SAU lớp nền xa, TRƯỚC nhân vật. Làm núi/thành xa nhạt đi → có chiều sâu.
  function hoiXa(kieu, y = 980, cao = 260) {
    const k = KK[kieu] || KK.ban_ngay; if (!k.hazeA) return '';
    const g = id('haze');
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k.haze}" stop-opacity="0"/><stop offset="0.6" stop-color="${k.haze}" stop-opacity="${f3(k.hazeA)}"/><stop offset="1" stop-color="${k.haze}" stop-opacity="0"/></linearGradient></defs>` +
      `<rect x="0" y="${f1(y - cao * 0.6)}" width="${W}" height="${cao}" fill="url(#${g})"/>`;
  }

  // ---------------------------------------------------------------------------
  // 2. Viền sáng (rim light) cho nhân vật / vật: tách khỏi nền, nhìn có khối mà vẫn phẳng.
  //    Bọc nhóm nhân vật: NCH.vienSang(svgNhanVat, 'sa_mac', -1)  (huong -1: sáng từ trái, 1: từ phải)
  // ---------------------------------------------------------------------------
  function vienSang(inner, kieu = 'ban_ngay', huong = 1, o = {}) {
    const k = KK[kieu] || KK.ban_ngay, fid = id('rim'), d = o.day || 5, a = o.a || 0.85;
    return `<defs><filter id="${fid}" x="-10%" y="-10%" width="120%" height="120%">
      <feOffset in="SourceAlpha" dx="${f1(-huong * d)}" dy="${f1(d * 0.6)}" result="o"/>
      <feComposite in="SourceAlpha" in2="o" operator="out" result="e"/>
      <feFlood flood-color="${o.mau || k.rim}" flood-opacity="${f3(a)}"/><feComposite in2="e" operator="in" result="r"/>
      <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="r"/></feMerge></filter></defs><g filter="url(#${fid})">${inner}</g>`;
  }

  // Bóng chạm đất dưới chân: người/ngựa "đứng" thật trên nền thay vì trôi.
  const bongChan = (x, y, rong, o = {}) => `<ellipse cx="${f1(x + (o.lech || 0))}" cy="${f1(y + 4)}" rx="${f1(rong / 2)}" ry="${f1(rong * 0.09)}" fill="${o.mau || '#2A1A0E'}" opacity="${f3(o.a || 0.28)}" filter="url(#nch-mo3)"/>`;

  // ---------------------------------------------------------------------------
  // 3. Bụi/hạt bay 3 tầng thị sai (drawBokehDust): xa nhỏ chậm, gần to mờ nhanh.
  // ---------------------------------------------------------------------------
  function bui(t, kieu = 'ban_ngay', o = {}) {
    const k = KK[kieu] || KK.ban_ngay, mau = o.mau || k.bui, n = o.n || 26, seed = o.seed || 3;
    const x0 = o.x0 ?? 0, x1 = o.x1 ?? W, y0 = o.y0 ?? 0, y1 = o.y1 ?? 1250, hy = y1 - y0;
    let s = '';
    for (let i = 0; i < n; i++) {
      const tang = i % 3;                         // 0 xa, 1 giữa, 2 gần
      const v = [6, 12, 22][tang], r = [1.8, 3.2, 7][tang], a0 = [0.35, 0.45, 0.22][tang];
      const x = x0 + rnd(i, seed) * (x1 - x0) + Math.sin(t * (0.3 + tang * 0.15) + i) * (10 + tang * 14);
      const y = y0 + (((rnd(i * 3, seed) * hy - t * v) % hy) + hy) % hy;
      const a = a0 * (0.55 + 0.45 * Math.sin(t * 0.9 + i * 1.7));
      s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${mau}" opacity="${f3(Math.max(0, a))}"${tang === 2 ? ' filter="url(#nch-mo3)"' : ''}/>`;
    }
    return s;
  }

  // Tia sáng chéo (god rays) từ nguồn sáng: dùng cho nhà thờ, cửa sổ, lều, khoảnh khắc trang trọng.
  function tiaSang(t, kieu = 'trong_nha', o = {}) {
    const k = KK[kieu] || KK.trong_nha, [kx, ky] = o.key || k.key, x = kx * W, y = ky * H - 200;
    const g = id('ray'), n = o.n || 4, goc = o.goc ?? (kx < 0.5 ? -22 : 22);
    let s = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k.glow}" stop-opacity="${f3(o.a || 0.38)}"/><stop offset="1" stop-color="${k.glow}" stop-opacity="0"/></linearGradient></defs>`;
    for (let i = 0; i < n; i++) {
      const w = 60 + rnd(i, 5) * 90, d = (i - (n - 1) / 2) * 120, a = 0.55 + 0.35 * Math.sin(t * 0.7 + i * 2.1);
      s += `<g transform="translate(${f1(x + d)} ${f1(y)}) rotate(${f1(goc + (i - n / 2) * 3)})" style="mix-blend-mode:screen"><polygon points="${-w / 2},0 ${w / 2},0 ${f1(w * 2.2)},${o.dai || 1500} ${f1(-w * 2.2)},${o.dai || 1500}" fill="url(#${g})" opacity="${f3(a)}"/></g>`;
    }
    return s;
  }

  // ---------------------------------------------------------------------------
  // 4. Tiền cảnh (foreground) — chữa lỗi "nửa dưới khung trống".
  //    Bóng tối mờ ở mép dưới/hai bên, trôi ngược hướng camera (thị sai) → khung có 3 lớp: xa – giữa – gần.
  //    kieu: 'co' (cỏ), 'da' (đá), 'man' (rèm), 'cot' (cột), 'dam_dong' (gáy đầu đám đông), 'la' (lá cây)
  // ---------------------------------------------------------------------------
  function tienCanh(kieu, t = 0, o = {}) {
    const mau = o.mau || '#22160E', a = o.a ?? 0.92, lech = (o.troi ?? 1) * Math.sin(t * 0.25) * 18 + (o.dx || 0), mo = o.mo ?? false;
    const yb = o.y ?? 1330, seed = o.seed || 1;
    let d = '';
    if (kieu === 'co') {
      for (let i = 0; i < 34; i++) { const x = -40 + i * 34 + rnd(i, seed) * 20, h = 120 + rnd(i * 2, seed) * 220 * (i < 9 || i > 25 ? 1.6 : 0.6), cong = (rnd(i * 5, seed) - 0.5) * 80 + Math.sin(t * 1.1 + i) * 6;
        d += `M${f1(x - 14)},${yb} Q${f1(x + cong * 0.4)},${f1(yb - h * 0.6)} ${f1(x + cong)},${f1(yb - h)} Q${f1(x + cong * 0.3 + 8)},${f1(yb - h * 0.5)} ${f1(x + 16)},${yb} Z `; }
    } else if (kieu === 'da') {
      d = `M-60,${yb} L-60,${yb - 380} Q40,${yb - 460} 150,${yb - 360} Q250,${yb - 300} 300,${yb - 170} Q360,${yb - 120} 420,${yb} Z ` +
          `M1140,${yb} L1140,${yb - 300} Q1030,${yb - 380} 930,${yb - 280} Q860,${yb - 200} 800,${yb - 90} L760,${yb} Z`;
    } else if (kieu === 'man') {
      const sw = Math.sin(t * 0.7) * 10;
      d = `M-20,0 L230,0 Q${f1(150 + sw)},700 ${f1(120 + sw)},1300 Q90,1700 160,1940 L-20,1940 Z M1100,0 L850,0 Q${f1(930 - sw)},700 ${f1(960 - sw)},1300 Q990,1700 920,1940 L1100,1940 Z`;
    } else if (kieu === 'cot') {
      d = `M-30,0 L150,0 L150,1940 L-30,1940 Z M960,0 L1110,0 L1110,1940 L960,1940 Z`;
    } else if (kieu === 'dam_dong') {
      for (let i = 0; i < 9; i++) { const x = 20 + i * 130 + rnd(i, seed) * 30, r = 95 + rnd(i * 3, seed) * 35, y = yb - 160 - rnd(i * 7, seed) * 60 + Math.sin(t * 1.4 + i) * 4;
        d += `M${f1(x - r)},${f1(y)} A${f1(r)},${f1(r * 1.05)} 0 1 1 ${f1(x + r)},${f1(y)} L${f1(x + r * 1.6)},${yb} L${f1(x - r * 1.6)},${yb} Z `; }
    } else if (kieu === 'la') {
      for (let i = 0; i < 14; i++) { const gx = i < 7 ? -30 + rnd(i, seed) * 200 : 900 + rnd(i, seed) * 200, gy = rnd(i * 4, seed) * 700 + (i % 2 ? 0 : 1200), r = 90 + rnd(i * 9, seed) * 80, g = (rnd(i * 2, seed) - 0.5) * 2 + Math.sin(t * 0.9 + i) * 0.08;
        d += `M${f1(gx)},${f1(gy)} Q${f1(gx + r * Math.cos(g + 0.6))},${f1(gy + r * Math.sin(g + 0.6))} ${f1(gx + 2 * r * Math.cos(g))},${f1(gy + 2 * r * Math.sin(g))} Q${f1(gx + r * Math.cos(g - 0.6))},${f1(gy + r * Math.sin(g - 0.6))} ${f1(gx)},${f1(gy)} Z `; }
    }
    if (!d) return '';
    return `<g transform="translate(${f1(lech)} 0)"${mo ? ' filter="url(#nch-mo8)"' : ''} opacity="${f3(a)}"><path d="${d}" fill="${mau}" stroke="#1E130D" stroke-width="${mo ? 0 : 5}" stroke-linejoin="round"/></g>`;
  }

  // ---------------------------------------------------------------------------
  // 5. Camera: đẩy chậm có chủ đích (Ken Burns) + nhịp đổi khung 3,5–5 s. KHÔNG rung (luật kênh).
  //    camera(t, a, b, {tu, den}) trả {z, x, y} để đưa vào zoomAt(...) có sẵn của tập.
  //    tu/den = [cx, cy, z] : khung lúc bắt đầu và kết thúc beat.
  // ---------------------------------------------------------------------------
  function camera(t, a, b, o = {}) {
    const tu = o.tu || [540, 960, 1.0], den = o.den || [540, 900, 1.06], k = eio(pr(t, a, b));
    return { x: tu[0] + (den[0] - tu[0]) * k, y: tu[1] + (den[1] - tu[1]) * k, z: tu[2] + (den[2] - tu[2]) * k };
  }
  // Thị sai cho các lớp khi camera trượt: lớp xa đi ít, lớp gần đi nhiều. sau = 0 (xa) .. 1 (gần)
  const thiSai = (inner, dx, sau) => `<g transform="translate(${f1(dx * (0.25 + sau * 1.1))} 0)">${inner}</g>`;

  // ---------------------------------------------------------------------------
  // 6. Bản đồ giấy cổ (bazbattles-war-parchment, ancient-civ-mapboard)
  //    Phủ lên bản đồ phẳng: thớ giấy + cháy mép + đường bờ biển gợn (kiểu bản đồ xưa).
  // ---------------------------------------------------------------------------
  function giayBanDo(o = {}) {
    const g = id('burn');
    return `<defs><radialGradient id="${g}" cx="0.5" cy="0.48" r="0.75"><stop offset="0.62" stop-color="#5A3A18" stop-opacity="0"/><stop offset="1" stop-color="#3A2410" stop-opacity="${f3(o.chay ?? 0.55)}"/></radialGradient></defs>` +
      `<rect width="${W}" height="${H}" filter="url(#nch-xo)" opacity="${f3(o.xo ?? 0.12)}" style="mix-blend-mode:multiply"/>` +
      `<rect width="${W}" height="${H}" filter="url(#nch-giay)" opacity="${f3(o.hat ?? 0.28)}" style="mix-blend-mode:multiply"/>` +
      `<rect width="${W}" height="${H}" fill="url(#${g})" style="mix-blend-mode:multiply"/>`;
  }
  // Gợn sóng ven bờ: vẽ lại đường bờ (d) 3 lần, nét mảnh, nhạt dần ra biển.
  const gonBo = (d, mau = '#3E6E86', o = {}) => [10, 22, 36].map((w, i) => `<path d="${d}" fill="none" stroke="${mau}" stroke-width="${w}" stroke-opacity="${f3((o.a || 0.16) * (1 - i * 0.28))}" stroke-linejoin="round"/>`).join('') ;
  // Đường hành quân mực: tự vẽ dần theo k (0..1), đầu mũi tên chạy theo. Cần pathLength để dasharray đúng.
  function duongMuc(d, k, o = {}) {
    if (k <= 0) return '';
    const mau = o.mau || '#7A1E1E', w = o.w || 14;
    return `<path d="${d}" pathLength="1" fill="none" stroke="#1E130D" stroke-opacity="0.35" stroke-width="${w + 8}" stroke-linecap="round" stroke-dasharray="${f3(k)} 2" filter="url(#nch-mo3)"/>` +
      `<path d="${d}" pathLength="1" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${f3(k)} 2"/>` +
      (o.netDut ? `<path d="${d}" pathLength="1" fill="none" stroke="#F6EBD2" stroke-width="${w * 0.28}" stroke-dasharray="0.012 0.018" stroke-dashoffset="0" opacity="${f3(cl(k * 3))}" style="clip-path:none"/>` : '');
  }

  // ---------------------------------------------------------------------------
  // 7. Chuyển cảnh (drawCutTransition) — chỉ fade, đúng luật kênh.
  //    kieu 'den' = chớp tối; 'kem' = chớp sáng ấm (dùng cho hồi ức, khoảnh khắc thắng); 'giay' = lật giấy mờ
  // ---------------------------------------------------------------------------
  function chuyenCanh(t, moc, kieu = 'den', d = 0.18) {
    let a = 0; for (const c of moc) { const x = Math.abs(t - c); if (x < d) a = Math.max(a, 1 - x / d); }
    if (a <= 0) return '';
    const mau = { den: '#0B0705', kem: '#FFF3DA', giay: '#E9D8B4' }[kieu] || '#0B0705';
    return `<rect width="${W}" height="${H}" fill="${mau}" opacity="${f3(eio(a) * (kieu === 'den' ? 0.85 : 0.7))}"/>`;
  }

  // ---------------------------------------------------------------------------
  // 8. Hạt phim + thớ giấy toàn khung (drawCinemaAtmosphere grain). Hạt TĨNH: không đổi theo khung,
  //    nên không làm hỏng cache khung của render.py và không "sôi" hình.
  // ---------------------------------------------------------------------------
  const hatGiay = (a = 0.16) => `<rect width="${W}" height="${H}" filter="url(#nch-giay)" opacity="${f3(a)}" style="mix-blend-mode:multiply"/>`;

  // ---------------------------------------------------------------------------
  // Bọc cảnh có sẵn — dùng khi nâng cấp tập cũ mà không sửa từng cảnh.
  //   cauHinh: { tenHam: 'kieu' } hoặc { tenHam: { kk, tienCanh, bui, tia, hoiXaY, hat, key } }
  //   Tiền cảnh và bụi đặt SAU cảnh (phía trước), ánh sáng phủ trên cùng. Phụ đề của frame() vẫn nằm trên nữa.
  // ---------------------------------------------------------------------------
  function lop(sv, t, c) {
    if (!c) return sv;
    c = typeof c === 'string' ? { kk: c } : c;
    const kk = c.kk || 'ban_ngay';
    let s = sv;
    if (c.tia) s += tiaSang(t, kk, typeof c.tia === 'object' ? c.tia : {});
    if (c.tienCanh) s += tienCanh(c.tienCanh, t, Object.assign({ mau: (KK[kk] && KK[kk].shade) || '#22160E', a: 0.75 }, c.tc || {}));
    if (c.bui !== false) s += bui(t, kk, c.bui || {});
    s += anhSang(kk, t, { key: c.key });
    if (c.ban_do) s += giayBanDo(c.ban_do === true ? {} : c.ban_do);
    return s;
  }
  function bocCanh(SCENES, cauHinh) {
    for (const e of SCENES) { const f = e[1], c = cauHinh[f.name]; if (c) e[1] = t => lop(f(t), t, c); }
    return SCENES;
  }
  // Gọi trong frame(), trước phụ đề: defs dùng chung + hạt giấy.
  const dauKhung = (t, o = {}) => defs(o) + (o.hat === false ? '' : hatGiay(o.hat || 0.14));

  root.NCH = { W, H, KK, defs, anhSang, hoiXa, vienSang, bongChan, bui, tiaSang, tienCanh, camera, thiSai, giayBanDo, gonBo, duongMuc, chuyenCanh, hatGiay, lop, bocCanh, dauKhung, rnd };
})(typeof window !== 'undefined' ? window : globalThis);
