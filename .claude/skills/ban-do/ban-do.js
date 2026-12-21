/*
 * ban-do.js — bộ vẽ bản đồ cổ cho video.html của Bàn Lịch Sử (biến toàn cục BD).
 *
 * Kỹ thuật lấy từ doorlessai/explainer-video, hai style:
 *   bazbattles-war-parchment : bờ biển vẽ tay (etch), núi đổ bóng, rừng thông, sông nhiều lớp nét,
 *                              mũi tên chiến dịch thon, khối quân, huy hiệu chân dung tướng, dải năm giấy rách
 *   ancient-civ-mapboard      : dải nước nông ven bờ, đất đổ bóng xuống biển, ký hiệu núi, đường đi nét đứt,
 *                              ghim thành có vòng dấu, la bàn, thước thời đại, thớ giấy
 * Viết lại sang chuỗi SVG (repo gốc vẽ canvas), theo luật kênh:
 *   tên tiếng Việt, không chữ Hán, không tông đỏ (mũi tên mặc định vàng/lam/lục), mỗi phe một màu cố định,
 *   mỗi lần chỉ một đạo quân di chuyển, không rung.
 *
 * Mọi hàm nhận toạ độ MÀN HÌNH/BẢN ĐỒ px (đã qua mxy của tập), trả chuỗi SVG, chỉ phụ thuộc t và seed.
 * Gọi BD.defs() một lần trong mỗi khung (trước hoặc sau đều được, SVG tra id toàn trang).
 */
(function (root) {
  const f1 = v => (+v).toFixed(1), f3 = v => (+v).toFixed(3);
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const eo = x => 1 - Math.pow(1 - x, 3);
  const INK = '#1E130D', GIAY = '#F6EEDA', SERIF = "'Lora',Georgia,'Times New Roman',serif", SANS = "'Be Vietnam Pro','Segoe UI',Arial,sans-serif";
  // Mulberry32: số giả ngẫu nhiên cố định theo seed
  const rng = seed => { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  let UID = 0; const id = p => `bd-${p}-${++UID}`;
  const toD = (pts, close = true) => 'M' + pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' L') + (close ? ' Z' : '');

  // ---------------------------------------------------------------------------
  // Bờ biển vẽ tay: chia đôi đoạn thẳng, đẩy điểm giữa lệch theo pháp tuyến (midpoint displacement).
  // Cùng seed thì cùng hình: viền mực, màu đất, bóng luôn khớp nhau ở mọi khung.
  // ---------------------------------------------------------------------------
  function etchPts(pts, seed = 1, rough = 0.18, min = 7) {
    const r = rng(seed), out = [pts[0]];
    const split = (a, b) => {
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (d < min) { out.push(b); return; }
      const s = (r() - 0.5) * rough * Math.min(d, 70);
      const m = [(a[0] + b[0]) / 2 + (a[1] - b[1]) * s / d, (a[1] + b[1]) / 2 + (b[0] - a[0]) * s / d];
      split(a, m); split(m, b);
    };
    for (let i = 1; i < pts.length; i++) split(pts[i - 1], pts[i]);
    return out;
  }
  const etch = (pts, seed, rough, close = true) => toD(etchPts(pts, seed, rough), close);

  // ---------------------------------------------------------------------------
  // defs dùng chung
  // ---------------------------------------------------------------------------
  const defs = () => `<defs>
    <filter id="bd-bong" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="bd-mo2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>
    <filter id="bd-mo30" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="32"/></filter>
    <filter id="bd-noi" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.011 0.014" numOctaves="5" seed="23" result="n"/>
      <feDiffuseLighting in="n" surfaceScale="9" lighting-color="#ffffff" result="l"><feDistantLight azimuth="225" elevation="38"/></feDiffuseLighting>
      <feComponentTransfer in="l"><feFuncR type="linear" slope="1.25" intercept="-0.12"/><feFuncG type="linear" slope="1.2" intercept="-0.12"/><feFuncB type="linear" slope="1.1" intercept="-0.12"/></feComponentTransfer>
    </filter>
    <filter id="bd-thogiay" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.20  0 0 0 0 0.13  0 0 0 0 0.06  0 0 0 -1.5 1.08"/>
    </filter>
    <filter id="bd-vet" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.004 0.006" numOctaves="3" seed="41" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.30  0 0 0 0 0.12  0 0 0 -2.4 1.35"/>
    </filter>
    <pattern id="bd-song-bien" width="120" height="46" patternUnits="userSpaceOnUse">
      <path d="M6,14 q10,-7 20,0 t20,0 M66,36 q10,-7 20,0 t20,0" fill="none" stroke="#2E5A6E" stroke-width="2" stroke-linecap="round" opacity="0.28"/>
    </pattern>
    <symbol id="bd-thong" viewBox="-12 -30 24 34" overflow="visible">
      <ellipse cx="2" cy="1" rx="10" ry="3.5" fill="#1E130D" opacity="0.28"/>
      <path d="M0,-28 L9,-9 L5,-10 L11,1 L-11,1 L-5,-10 L-9,-9 Z" fill="#4F5E2E" stroke="#1E130D" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M0,-27 L-1,-12 L-6,-6 L-9,0 L-5,-10 L-8,-9 Z" fill="#8C9A4E"/>
    </symbol>
  </defs>`;

  // ---------------------------------------------------------------------------
  // Biển: nền + sóng khắc (pattern) + vệt màu loang
  // ---------------------------------------------------------------------------
  function bien(o = {}) {
    const [x, y, w, h] = o.khung || [-400, -400, 2000, 2800], g = id('sea');
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="${o.mau1 || '#8DB7C4'}"/><stop offset="1" stop-color="${o.mau2 || '#6E9DB0'}"/></linearGradient></defs>` +
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/>` +
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#bd-song-bien)"/>`;
  }

  // ---------------------------------------------------------------------------
  // Đất liền: dải nước nông ven bờ (vẽ TRƯỚC đất nên chỉ lộ phía biển) + đất đổ bóng xuống nước
  //           + màu đất + viền sáng phía trong bờ + nét mực bờ biển.
  //   d: path đất (nên qua etch). fill: màu hoặc url(#...). Trả {duoi, tren}:
  //   duoi = thềm nước + bóng + đất (vẽ trước các vùng phe), tren = viền sáng + mực (vẽ sau các vùng phe).
  // ---------------------------------------------------------------------------
  function dat(d, fill = '#D8CBA8', o = {}) {
    const c = id('land');
    let duoi = '';
    for (const [w, a] of [[150, 0.10], [110, 0.12], [76, 0.14], [48, 0.18], [26, 0.22]])
      duoi += `<path d="${d}" fill="none" stroke="${o.them || '#E8F4E4'}" stroke-width="${w}" stroke-linejoin="round" opacity="${a}"/>`;
    duoi += `<path d="${d}" fill="#0E2A34" opacity="0.45" transform="translate(4 8)" filter="url(#bd-bong)"/>`;
    duoi += `<path d="${d}" fill="${fill}"/>`;
    const tren = `<clipPath id="${c}"><path d="${d}"/></clipPath><g clip-path="url(#${c})"><path d="${d}" fill="none" stroke="#FFF4CC" stroke-width="12" opacity="0.55"/></g>` +
      `<path d="${d}" fill="none" stroke="${o.muc || '#2E3A36'}" stroke-width="${o.net || 3.4}" stroke-linejoin="round"/>`;
    return { duoi, tren, clip: c };
  }

  // Vùng một phe: tô màu cố định + hatch mảnh + biên giới nét đứt. k (0..1) = tô lan dần từ tâm (x0,y0).
  function vung(d, mau, o = {}) {
    const k = o.k == null ? 1 : o.k; if (k <= 0) return '';
    let s = `<path d="${d}" fill="${mau}" opacity="${f3(o.a ?? 0.9)}"/>`;
    if (o.ke) { const p = id('hat'); s += `<defs><pattern id="${p}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(${o.goc ?? 35})"><path d="M0,0 L0,14" stroke="${o.ke}" stroke-width="2.2" opacity="0.35"/></pattern></defs><path d="${d}" fill="url(#${p})"/>`; }
    if (o.bien !== false) s += `<path d="${d}" fill="none" stroke="${o.mauBien || '#5A4630'}" stroke-width="${o.netBien || 4}" stroke-dasharray="13 9" stroke-linejoin="round" opacity="0.85"/>`;
    if (k < 1 && o.tu) { const c = id('lan'), [x, y] = o.tu; s = `<clipPath id="${c}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(eo(k) * (o.banKinh || 1400))}"/></clipPath><g clip-path="url(#${c})">${s}</g>`; }
    else if (k < 1) s = `<g opacity="${f3(k)}">${s}</g>`;
    return s;
  }

  // ---------------------------------------------------------------------------
  // Núi đổ bóng: ánh sáng từ tây bắc chiếu lên nền nhiễu, chỉ hiện dọc các dãy núi (mask nét dày, nhoè).
  //   day: [[x,y],...] mỗi dãy; ro: độ rộng dãy px; a: độ đậm. clipId: chỉ vẽ trong đất (dat().clip).
  // ---------------------------------------------------------------------------
  function nuiBong(day, o = {}) {
    const m = id('nuimask'), ro = o.ro || 120, a = o.a ?? 0.75;
    const lines = day.map(c => `<path d="${toD(c, false)}" fill="none" stroke="#fff" stroke-width="${ro}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
    const [x, y, w, h] = o.khung || [-400, -400, 2000, 2800];
    const body = `<mask id="${m}" maskUnits="userSpaceOnUse" x="${x}" y="${y}" width="${w}" height="${h}"><g filter="url(#bd-mo30)">${lines}</g></mask>` +
      `<g mask="url(#${m})" opacity="${f3(a)}" style="mix-blend-mode:multiply"><rect x="${x}" y="${y}" width="${w}" height="${h}" filter="url(#bd-noi)"/></g>`;
    return o.clipId ? `<g clip-path="url(#${o.clipId})">${body}</g>` : body;
  }
  // Ký hiệu núi kiểu bản đồ sách (ancient-civ-mapboard): sườn sáng trái, sườn tối phải, gạch bóng.
  function kyHieuNui(x, y, s = 1, h = 30) {
    let g = `<ellipse cx="14" cy="2" rx="34" ry="9" fill="#5A3A1C" opacity="0.22"/>`;
    g += `<path d="M-35,5 Q-16,-6 -5,${f1(-h + 6)} L0,${f1(-h)} L13,${f1(-h * 0.48)} Q19,-7 34,6 Z" fill="#E9CF97" stroke="#5E4428" stroke-width="1.8" stroke-linejoin="round"/>`;
    g += `<path d="M0,${f1(-h)} L13,${f1(-h * 0.48)} L29,3 L9,-2 L6,2 L0,-9 L-5,-6 Z" fill="#8A5A30" opacity="0.55"/>`;
    g += `<path d="M-21,-5 L-11,${f1(-h * 0.56)} L-7,${f1(-h * 0.57)} L-1,${f1(-h + 3)}" fill="none" stroke="#FFF6D0" stroke-width="2" opacity="0.8"/>`;
    for (let j = 0; j < 5; j++) g += `<path d="M${j * 2 + 3},${f1(-h + 8 + j * 3)} l${8 + j},${f1(h * 0.45)}" stroke="#5E4428" stroke-width="1" opacity="0.6"/>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f3(s)})">${g}</g>`;
  }
  // Rải ký hiệu núi dọc một dãy (xếp từ trên xuống để cái gần che cái xa)
  function dayNui(day, o = {}) {
    const r = rng(o.seed || 9), n = o.n || 8, out = [];
    for (let i = 0; i < n; i++) {
      const u = (i + r() * 0.6) / n, seg = u * (day.length - 1), j = Math.min(day.length - 2, Math.floor(seg)), f = seg - j;
      out.push([lerp(day[j][0], day[j + 1][0], f) + (r() - 0.5) * (o.lech || 40), lerp(day[j][1], day[j + 1][1], f) + (r() - 0.5) * (o.lech || 40), (o.co || 1) * (0.6 + r() * 0.6), 22 + r() * 18]);
    }
    return out.sort((a, b) => a[1] - b[1]).map(([x, y, s, h]) => kyHieuNui(x, y, s, h)).join('');
  }

  // Rừng: hàng trăm cây thông nhỏ rải trong các elip [cx, cy, rx, ry]
  function rung(dsElip, o = {}) {
    const r = rng(o.seed || 17), pts = [];
    for (const [cx, cy, rx, ry] of dsElip) {
      const n = Math.round(rx * ry * (o.mat || 0.012));
      for (let i = 0; i < n; i++) { const an = r() * 6.2832, k = Math.sqrt(r()); pts.push([cx + rx * k * Math.cos(an), cy + ry * k * Math.sin(an), (o.co || 14) * (0.7 + r() * 0.6)]); }
    }
    return pts.sort((a, b) => a[1] - b[1]).map(([x, y, s]) => `<use href="#bd-thong" x="${f1(x - s / 2)}" y="${f1(y - s * 1.2)}" width="${f1(s)}" height="${f1(s * 1.4)}"/>`).join('');
  }

  // Sông 4 lớp: quầng giấy, mép mực, nước, ánh sáng giữa dòng
  function song(pts, w = 5, o = {}) {
    const d = o.etch === false ? toD(pts, false) : etch(pts, o.seed || 31, 0.22, false);
    return `<path d="${d}" fill="none" stroke="#FDE9B8" stroke-width="${w + 6}" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>` +
      `<path d="${d}" fill="none" stroke="#35525C" stroke-width="${w + 2.4}" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="${d}" fill="none" stroke="${o.mau || '#7FAFC0'}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="${d}" fill="none" stroke="#E2F4EC" stroke-width="${f1(w * 0.4)}" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>`;
  }
  // Hồ / biển kín (Biển Chết, hồ Galilee): nước + viền mực + gợn trong
  const ho = (pts, seed = 3) => { const d = etch(pts, seed, 0.25); return `<path d="${d}" fill="#7FAFC0" stroke="#35525C" stroke-width="3"/><path d="${d}" fill="none" stroke="#E2F4EC" stroke-width="5" opacity="0.35" transform="translate(-2 -2)"/>`; };

  // ---------------------------------------------------------------------------
  // Đường cong Catmull-Rom qua các điểm, lấy mẫu đều theo độ dài
  // ---------------------------------------------------------------------------
  function sample(pts, n = 80) {
    const P = [pts[0], ...pts, pts[pts.length - 1]], raw = [];
    for (let i = 1; i < P.length - 2; i++) for (let j = 0; j < 16; j++) {
      const t = j / 16, [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]], t2 = t * t, t3 = t2 * t;
      raw.push([0, 1].map(c => 0.5 * (2 * p1[c] + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3)));
    }
    raw.push(pts[pts.length - 1]);
    const L = [0]; for (let i = 1; i < raw.length; i++) L.push(L[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
    const tot = L[L.length - 1], at = s => { let i = 1; while (i < L.length - 1 && L[i] < s) i++; const f = (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return [lerp(raw[i - 1][0], raw[i][0], f), lerp(raw[i - 1][1], raw[i][1], f)]; };
    return { tot, at };
  }

  // Mũi tên chiến dịch (bazbattles): dải thon dần, to về phía đầu, tự mọc theo k (0..1), đổ bóng.
  //   mau: màu phe. Mặc định vàng kim (không đỏ).
  function muiTen(pts, k, o = {}) {
    if (k <= 0.015 || pts.length < 2) return '';
    const w = o.w || 34, C = sample(pts), L = C.tot * k, head = Math.min(L * 0.6, w * 1.9), end = L - head, n = 30;
    const tan = s => { const a = C.at(Math.max(0, s - 2)), b = C.at(Math.min(C.tot, s + 2)), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
    const side = (s, off) => { const p = C.at(s), [tx, ty] = tan(s); return [p[0] - ty * off, p[1] + tx * off]; };
    const left = [], right = [];
    for (let i = 0; i <= n; i++) { const s = end * i / n, wd = w * (0.12 + 0.38 * i / n); left.push(side(s, wd)); right.push(side(s, -wd)); }
    const tip = C.at(L), poly = [...left, side(end, head * 0.6), tip, side(end, -head * 0.6), ...right.reverse()];
    const d = toD(poly), g = id('arrow'), a0 = C.at(0), [m1, m2, m3] = o.mau || ['#C98A2E', '#F0C058', '#FFF1C0'];
    return `<defs><linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="${f1(a0[0])}" y1="${f1(a0[1])}" x2="${f1(tip[0])}" y2="${f1(tip[1])}"><stop offset="0" stop-color="${m1}" stop-opacity="0.25"/><stop offset="0.45" stop-color="${m2}" stop-opacity="0.85"/><stop offset="1" stop-color="${m3}"/></linearGradient></defs>` +
      `<path d="${d}" fill="#1E130D" opacity="0.35" transform="translate(5 7)" filter="url(#bd-mo2)"/>` +
      `<path d="${d}" fill="url(#${g})" stroke="${o.vien || '#5A3A12'}" stroke-width="2.2" stroke-linejoin="round" opacity="${f3(cl(k * 6))}"/>`;
  }
  // Bộ màu mũi tên theo phe (đặt sẵn, không đỏ)
  const MAU_TEN = { vang: ['#C98A2E', '#F0C058', '#FFF1C0'], lam: ['#2A4A7A', '#4E7FC0', '#D6E6FF'], luc: ['#3A5A22', '#6E9A3A', '#E4F2C8'], nau: ['#5A3A1C', '#9A6A3A', '#F2DDB8'] };

  // Đường đi phỏng đoán (ancient-civ): nét đứt có viền giấy, đầu mũi tên, bóng mờ
  function duongDut(pts, k, o = {}) {
    if (k <= 0.01) return '';
    const C = sample(pts), L = C.tot * k, step = 6, P = [];
    for (let s = 0; s <= L; s += step) P.push(C.at(s)); P.push(C.at(L));
    const d = toD(P, false), a = P[Math.max(0, P.length - 3)], b = P[P.length - 1], ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.2958, mau = o.mau || '#2F4C86';
    const head = (fill, st) => `<path d="M14,0 L-30,-17 L-22,0 L-30,17 Z" fill="${fill}" ${st ? `stroke="${st}" stroke-width="3"` : ''} transform="translate(${f1(b[0])} ${f1(b[1])}) rotate(${f1(ang)})"/>`;
    return `<g transform="translate(3 5)" opacity="0.3"><path d="${d}" fill="none" stroke="#27190F" stroke-width="10" stroke-dasharray="23 11"/>${head('#27190F')}</g>` +
      `<path d="${d}" fill="none" stroke="${GIAY}" stroke-width="14" stroke-dasharray="23 11" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="${mau}" stroke-width="8" stroke-dasharray="23 11" stroke-linecap="round"/>` + head(mau, GIAY);
  }

  // ---------------------------------------------------------------------------
  // Khối quân (bazbattles rank/cohort): hàng lính tí hon, khiên màu phe, giáo; góc quay theo hướng tiến.
  //   hang × cot lính. mau: [toi, nen, sang]. t để lá cờ bay. co: tỉ lệ.
  // ---------------------------------------------------------------------------
  function khoiQuan(x, y, o = {}) {
    const [toi, nen, sang] = o.mau || ['#1E3354', '#2F4C86', '#7FA6DC'], hang = o.hang || 3, cot = o.cot || 9, r = rng(o.seed || 7), co = o.co || 1;
    let g = `<ellipse cx="2" cy="${f1(hang * 5)}" rx="${f1(cot * 5.4)}" ry="${f1(hang * 7)}" fill="#1E130D" opacity="0.28" filter="url(#bd-mo2)"/>`;
    for (let j = 0; j < hang; j++) for (let i = 0; i < cot; i++) {
      const px = (i - (cot - 1) / 2) * 9 + (j % 2) * 3 + r() * 1.6, py = (j - (hang - 1) / 2) * 11 + r() * 2.5;
      g += `<g transform="translate(${f1(px)} ${f1(py)})">` +
        `<ellipse cx="1" cy="5" rx="5" ry="2.6" fill="#160704" opacity="0.5"/>` +
        (r() > 0.4 ? `<path d="M3,-3 L4,-17" stroke="#D9C089" stroke-width="0.9"/>` : '') +
        `<path d="M-4,-4 Q0,-9 4,-4 L4,3 L-4,3 Z" fill="${nen}" stroke="${INK}" stroke-width="1"/>` +
        `<circle cx="0" cy="-6" r="2.9" fill="#6E6A60" stroke="${INK}" stroke-width="0.8"/>` +
        `<path d="M-4.5,-2.5 Q0,-4.5 3,-2.5 L3,4 Q0,6 -4.5,4 Z" fill="${sang}" stroke="${toi}" stroke-width="0.9"/>` +
        `<circle cx="-0.8" cy="0.6" r="1" fill="#E8C35A"/></g>`;
    }
    if (o.co_phe) { // cờ trên cán, bay phía sau, cao hơn đầu (luật kênh)
      const t = o.t || 0, w = Math.sin(t * 4) * 2.5, fx = -(cot - 1) / 2 * 9 - 4, fy = -(hang - 1) / 2 * 11 - 6;
      g += `<path d="M${fx},${fy} L${fx},${fy - 34}" stroke="#4A3220" stroke-width="2"/>` +
        `<path d="M${fx},${fy - 34} Q${fx - 9},${f1(fy - 31 + w)} ${fx - 18},${f1(fy - 33 - w)} L${fx - 18},${f1(fy - 21 - w)} Q${fx - 9},${f1(fy - 19 + w)} ${fx},${fy - 22} Z" fill="${o.co_phe}" stroke="${INK}" stroke-width="1.2"/>`;
    }
    return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(o.goc || 0)}) scale(${f3(co * 2.2)})">${g}</g>`;
  }
  // Doanh trại: lều + khói bếp + lửa nhỏ (bivouac)
  function traiQuan(x, y, t, o = {}) {
    const r = rng(o.seed || 3); let g = '';
    for (let j = -2; j <= 2; j++) { const u = j * 13 + r() * 9, v = r() * 18 - 10, rot = r() * 25;
      g += `<g transform="translate(${f1(u)} ${f1(v)}) rotate(${f1(rot)})"><path d="M-9,3 L-2,-8 L8,-5 L13,5 L-1,8 Z" fill="#B39F6A" stroke="#332412" stroke-width="1.3"/><path d="M-9,3 L-2,-8 L-1,8 Z" fill="#4D381A"/><path d="M-2,-8 L8,-5 L13,5 Z" fill="#DFCD98"/></g>`; }
    for (let j = 0; j < 7; j++) { const dr = (t * 0.32 + j / 7 + r() * 0.06) % 1; g += `<ellipse cx="${f1(dr * (Math.sin(t * 0.6) * 10 - 8))}" cy="${f1(-dr * 70)}" rx="${f1(6 + dr * 14)}" ry="${f1(9 + dr * 11)}" fill="#CCCEBD" opacity="${f3(0.45 * (1 - dr))}"/>`; }
    const fl = 9 + Math.sin(t * 10) * 1.6;
    g += `<circle cx="0" cy="0" r="${f1(fl * 1.6)}" fill="#FFE27A" opacity="0.45" filter="url(#bd-mo2)"/><ellipse cx="0" cy="-3" rx="3" ry="6" fill="#FFF6B0"/>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f3((o.co || 1) * 1.6)})">${g}</g>`;
  }

  // ---------------------------------------------------------------------------
  // Huy hiệu chân dung tướng (bazbattles die): khung ngũ giác mạ vàng + chân dung + bảng tên.
  //   chanDung: chuỗi SVG nhân vật, toạ độ cục bộ khung ~(-110..110, -150..80), đầu quanh (0,-40).
  //   Dùng nhân vật BLS của tập (đã đặt sẵn vị trí) để tướng trên bản đồ là CÙNG người trong cảnh.
  // ---------------------------------------------------------------------------
  function huyHieu(x, y, s, chanDung, ten, o = {}) {
    if (s <= 0) return '';
    const c = id('hh'), g1 = id('vang'), nen = o.nen || '#2F4C86';
    const pent = 'M0,-160 L128,-66 L96,80 L-96,80 L-128,-66 Z';
    let g = `<defs><linearGradient id="${g1}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9D987"/><stop offset="0.5" stop-color="#FFF6C8"/><stop offset="1" stop-color="#B8852E"/></linearGradient>
      <clipPath id="${c}"><path d="M0,-140 L110,-58 L82,66 L-82,66 L-110,-58 Z"/></clipPath></defs>`;
    g += `<path d="${pent}" fill="#1E130D" opacity="0.45" transform="translate(6 10)" filter="url(#bd-bong)"/>`;
    g += `<path d="${pent}" fill="url(#${g1})" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
    g += `<g clip-path="url(#${c})"><rect x="-130" y="-160" width="260" height="240" fill="${nen}"/><circle cx="0" cy="-60" r="120" fill="#FFF2C8" opacity="0.25"/>${chanDung}</g>`;
    g += `<path d="M0,-140 L110,-58 L82,66 L-82,66 L-110,-58 Z" fill="none" stroke="${INK}" stroke-width="3"/>`;
    const w = Math.max(200, ten.length * 21 + 60);
    g += `<path d="M${-w / 2},52 L${w / 2},52 L${w / 2 + 16},82 L${w / 2},112 L${-w / 2},112 L${-w / 2 - 16},82 Z" fill="${o.bang || '#3A2A1C'}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
    g += `<path d="M${-w / 2 + 8},60 L${w / 2 - 8},60" stroke="#C9A45C" stroke-width="2" opacity="0.8"/>`;
    g += `<text x="0" y="${o.phu ? 86 : 94}" font-family="${SERIF}" font-weight="700" font-size="${o.phu ? 32 : 36}" fill="url(#${g1})" text-anchor="middle" letter-spacing="2" stroke="#120804" stroke-width="3" paint-order="stroke">${ten}</text>`;
    if (o.phu) g += `<text x="0" y="106" font-family="${SANS}" font-weight="700" font-size="16" fill="#F2E3BF" text-anchor="middle" letter-spacing="1.5">${o.phu}</text>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f3(s)})">${g}</g>`;
  }

  // ---------------------------------------------------------------------------
  // Chữ trên bản đồ (giữ cỡ chữ không đổi khi camera zoom: truyền z để chia lại)
  //   kieu 'vung' (chữ hoa có giãn, viền giấy), 'nuoc' (nghiêng, xanh), 'thanh' (đứng, cạnh ghim)
  // ---------------------------------------------------------------------------
  function chu(text, x, y, kieu = 'vung', o = {}) {
    const z = o.z || 1, size = (o.co || ({ vung: 38, nuoc: 32, thanh: 28 }[kieu])) / z;
    const st = { vung: { f: SERIF, w: 700, c: o.mau || '#4A3418', ls: size * 0.16, it: false }, nuoc: { f: SERIF, w: 600, c: o.mau || '#1F4A5E', ls: size * 0.06, it: true }, thanh: { f: SANS, w: 800, c: o.mau || INK, ls: 0, it: false } }[kieu];
    return `<text x="${f1(x)}" y="${f1(y)}" font-family="${st.f}" font-weight="${st.w}" font-size="${f1(size)}" ${st.it ? 'font-style="italic"' : ''} letter-spacing="${f1(st.ls)}" fill="${st.c}" text-anchor="${o.neo || 'middle'}" stroke="${o.vien || GIAY}" stroke-width="${f1(size * 0.2)}" paint-order="stroke" stroke-linejoin="round" opacity="${f3(o.a ?? 1)}">${text}</text>`;
  }

  // Ghim thành (ancient-civ pin): đĩa vàng nhạt + tâm màu phe + vòng dấu lan ra khi vừa hiện (vong 0..1)
  function ghim(x, y, k = 1, o = {}) {
    if (k <= 0) return '';
    const s = (o.co || 1) * (k < 1 ? lerp(0.6, 1, eo(k)) : 1) / (o.z || 1), vong = o.vong ?? -1, mau = o.mau || '#C0902E';
    let g = '';
    if (vong > 0 && vong < 1) g += `<circle r="${f1(18 + 26 * vong)}" fill="none" stroke="${mau}" stroke-width="3" opacity="${f3(1 - vong)}"/>`;
    g += `<circle cx="3" cy="5" r="17" fill="#4D241F" opacity="0.35"/><circle r="16" fill="#FFF3D2" stroke="${INK}" stroke-width="2.6"/><circle r="9.5" fill="${mau}" stroke="${INK}" stroke-width="1.6"/><circle cx="-3" cy="-4" r="3" fill="#FFF0C0"/>`;
    if (o.thanhLuy) g = `<path d="M-16,8 L-16,-8 L-10,-8 L-10,-14 L-4,-14 L-4,-8 L4,-8 L4,-14 L10,-14 L10,-8 L16,-8 L16,8 Z" fill="#E9D5A4" stroke="${INK}" stroke-width="2.2" transform="translate(0 -18) scale(0.9)"/>` + g;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f3(s)})" opacity="${f3(cl(k * 3))}">${g}</g>`;
  }

  // Dải năm trên mảnh giấy rách (bazbattles calendar), góc trên khung
  function giayNam(x, y, text, k = 1, o = {}) {
    if (k <= 0) return '';
    const w = o.rong || Math.max(260, text.length * 26 + 80), h = 92, g = id('giay');
    const d = etch([[-w / 2, -h / 2], [-w / 6, -h / 2 + 4], [w / 6, -h / 2 - 3], [w / 2, -h / 2 + 2], [w / 2 - 4, 0], [w / 2 + 3, h / 2], [w / 6, h / 2 - 2], [-w / 6, h / 2 + 3], [-w / 2, h / 2], [-w / 2 + 4, 0], [-w / 2, -h / 2]], 773, 0.3);
    const body = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A7A5E"/><stop offset="0.2" stop-color="#E4D3BC"/><stop offset="0.8" stop-color="#D9C3A6"/><stop offset="1" stop-color="#8A6853"/></linearGradient></defs>` +
      `<path d="${d}" fill="#1E130D" opacity="0.4" transform="translate(4 6)" filter="url(#bd-mo2)"/><path d="${d}" fill="url(#${g})" stroke="${INK}" stroke-width="4"/>` +
      `<path d="${d}" fill="#000" filter="url(#bd-thogiay)" opacity="0.35"/>` +
      `<text x="0" y="16" font-family="${SERIF}" font-weight="700" font-size="${o.co || 46}" fill="#32170C" text-anchor="middle" letter-spacing="2">${text}</text>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f3(lerp(0.85, 1, eo(k)))})" opacity="${f3(cl(k * 2))}">${body}</g>`;
  }

  // Thước thời đại (ancient-civ timeline): vạch, hai mốc, chấm chạy từ trái sang theo k
  function thuocThoiGian(x, y, w, nhan, k, o = {}) {
    const mau = o.mau || '#2F4C86'; let g = `<ellipse cx="0" cy="0" rx="${w + 90}" ry="74" fill="#FFF0CC" opacity="0.85" filter="url(#bd-mo2)"/>`;
    g += `<path d="M${-w},0 H${w}" stroke="${INK}" stroke-width="3"/>`;
    for (let i = -16; i <= 16; i++) { const h = i % 4 ? 5 : 10; g += `<path d="M${f1(w * i / 16)},${-h} v${h * 2}" stroke="${INK}" stroke-width="2"/>`; }
    const pin = lerp(-w * 0.53, w * 0.5, eo(cl(k)));
    g += `<path d="M${-w},0 H${f1(pin)}" stroke="${mau}" stroke-width="5"/><circle cx="${f1(pin)}" cy="0" r="11" fill="${mau}" stroke="${GIAY}" stroke-width="3"/>`;
    const [a, b, giua] = nhan;
    g += `<text x="${f1(-w * 0.52)}" y="-24" font-family="${SERIF}" font-weight="700" font-size="30" fill="${k > 0.5 ? INK : mau}" text-anchor="middle">${a}</text>`;
    g += `<text x="${f1(w * 0.52)}" y="-24" font-family="${SERIF}" font-weight="700" font-size="30" fill="${k > 0.5 ? mau : INK}" text-anchor="middle">${b}</text>`;
    if (giua) g += `<text x="0" y="44" font-family="${SANS}" font-weight="700" font-size="26" fill="${INK}" text-anchor="middle">${giua}</text>`;
    return `<g transform="translate(${f1(x)} ${f1(y)})">${g}</g>`;
  }

  // La bàn (ancient-civ compass). Chỉ hướng Bắc có chữ "B".
  function laBan(x, y, r = 70, o = {}) {
    let g = `<circle cx="5" cy="8" r="94" fill="#42210D" opacity="0.35" filter="url(#bd-mo2)"/><circle r="70" fill="#E9C27A" stroke="${INK}" stroke-width="2"/><circle r="60" fill="#F9E8C0" stroke="${INK}" stroke-width="1.5"/>`;
    for (let i = 0; i < 48; i++) g += `<path d="M0,62 V69" stroke="${INK}" stroke-width="${i % 3 ? 1 : 2}" transform="rotate(${i * 7.5})"/>`;
    for (let i = 0; i < 8; i++) { const L = i % 2 ? 68 : 105; g += `<g transform="rotate(${i * 45})"><path d="M0,0 L-13,-12 L0,${-L} L13,-12 Z" fill="${GIAY}" stroke="${INK}" stroke-width="2"/><path d="M0,0 L0,${-L} L13,-12 Z" fill="${i === 0 ? (o.mau || '#2F4C86') : INK}"/></g>`; }
    g += `<circle r="12" fill="#D8872A" stroke="${INK}" stroke-width="2.5"/><circle r="5" fill="${INK}"/>`;
    g += `<text x="0" y="-116" font-family="${SERIF}" font-weight="700" font-size="34" fill="${INK}" text-anchor="middle" stroke="${GIAY}" stroke-width="6" paint-order="stroke">B</text>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f3(r / 100)})">${g}</g>`;
  }

  // Lớp giấy phủ toàn khung (vẽ SAU bản đồ, TRƯỚC chữ chip/phụ đề): vệt màu loang + thớ + đốm + cháy mép
  function giay(W = 1080, H = 1920, o = {}) {
    const r = rng(o.seed || 110), g = id('chay'); let s = '';
    s += `<rect width="${W}" height="${H}" filter="url(#bd-vet)" opacity="${f3(o.vet ?? 0.35)}" style="mix-blend-mode:multiply"/>`;
    s += `<rect width="${W}" height="${H}" filter="url(#bd-thogiay)" opacity="${f3(o.tho ?? 0.22)}" style="mix-blend-mode:multiply"/>`;
    let dots = ''; for (let i = 0; i < (o.dom ?? 260); i++) dots += `<rect x="${f1(r() * W)}" y="${f1(r() * H)}" width="${f1(0.6 + r() * 2.8)}" height="${f1(0.4 + r() * 1.5)}" fill="${r() < 0.6 ? '#150806' : '#F4D6AD'}" opacity="${f3(r() < 0.6 ? 0.22 : 0.14)}"/>`;
    s += dots;
    s += `<defs><radialGradient id="${g}" cx="0.5" cy="0.45" r="0.78"><stop offset="0.6" stop-color="#5A3A18" stop-opacity="0"/><stop offset="1" stop-color="#2A1608" stop-opacity="${f3(o.chay ?? 0.55)}"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#${g})"/>`;
    return s;
  }

  root.BD = { rng, etch, etchPts, toD, defs, bien, dat, vung, nuiBong, kyHieuNui, dayNui, rung, song, ho, sample, muiTen, MAU_TEN, duongDut, khoiQuan, traiQuan, huyHieu, chu, ghim, giayNam, thuocThoiGian, laBan, giay };
})(typeof window !== 'undefined' ? window : globalThis);
