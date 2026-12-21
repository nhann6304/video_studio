/*
 * canh.js — phác thảo các cảnh tập "Chí khí 27 tuổi" (Trần Phú), kịch bản nháp 2 (đã duyệt 21/12/2026).
 * Mỗi cảnh: CANH[i](t) trả chuỗi SVG 1080x1920, chỉ phụ thuộc t (không số ngẫu nhiên tự do).
 * Cần nạp trước: nhan-vat-cung-dinh/nguoi/tran-phu.js, ban-do/ban-do.js.
 * Luật: không máu, không vết thương, không vẽ nhục hình; không chữ Hán; không cờ đỏ sao vàng (1904–1931 chưa có);
 *       phụ đề vàng trong dải Y 1200–1550; khung có bờ biển Việt Nam dùng bản đồ nền đủ đảo của kênh.
 */
(function (root) {
  const W = 1080, H = 1920, INK = '#20151e';
  const f1 = v => (+v).toFixed(1), f3 = v => (+v).toFixed(3), cl = v => Math.max(0, Math.min(1, v));
  const pr = (t, a, b) => cl((t - a) / (b - a)), eo = k => 1 - Math.pow(1 - k, 3);
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  let U = 0; const id = p => `c-${p}-${++U}`;
  const G = (s, tr = '', ex = '') => `<g${tr ? ` transform="${tr}"` : ''} ${ex}>${s}</g>`;
  const LG = (c, x2 = 0, y2 = 1) => { const i = id('lg'); return [`<linearGradient id="${i}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((v, k) => `<stop offset="${(k / (c.length - 1)).toFixed(2)}" stop-color="${v}"/>`).join('')}</linearGradient>`, `url(#${i})`]; };
  const nen = (c, x2 = 0, y2 = 1) => { const [d, u] = LG(c, x2, y2); return `<defs>${d}</defs><rect width="${W}" height="${H}" fill="${u}"/>`; };
  const TP = (o, x, y, k, flip) => G(NV_TRAN_PHU.ve(o), `translate(${x} ${y}) scale(${flip ? -k : k} ${k})`);
  const SANS = 'Be Vietnam Pro', SERIF = 'Lora';

  // ---------- chữ
  let cv = null;
  const doRong = (s, size) => { if (typeof document === 'undefined') return s.length * size * 0.56; cv = cv || document.createElement('canvas').getContext('2d'); cv.font = `800 ${size}px "${SANS}"`; return cv.measureText(s).width; };
  function SUB(text, y0 = 1390) {   // phụ đề: vàng viền tối, tự ngắt dòng ≤ 920 px, căn giữa quanh y0 (dải 1200–1550)
    const size = 58, lines = [[]]; let w = 0;
    text.split(' ').forEach(x => { const ww = doRong(x + ' ', size); if (w + ww > 920 && lines[lines.length - 1].length) { lines.push([]); w = 0; } lines[lines.length - 1].push(x); w += ww; });
    const top = y0 - (lines.length - 1) * 39;
    return lines.map((li, j) => `<text x="540" y="${top + j * 78}" font-family="${SANS}" font-weight="800" font-size="${size}" fill="#FFD54A" stroke="#120B08" stroke-width="13" paint-order="stroke" stroke-linejoin="round" text-anchor="middle">${li.join(' ')}</text>`).join('');
  }
  const viet = (s, x, y, size = 64, mau = '#F6EAD0', o = {}) => `<text x="${x}" y="${y}" font-family="${SERIF}" font-style="italic" font-weight="700" font-size="${size}" fill="${mau}" text-anchor="${o.neo || 'middle'}" stroke="${o.vien || '#1a120c'}" stroke-width="${o.sw ?? 8}" paint-order="stroke" opacity="${o.a ?? 1}">${s}</text>`;
  const chip = (s, k = 1) => k <= 0 ? '' : G(BD.giayNam(540, 150, s, 0.86), '', `opacity="${f1(k)}"`);
  const ngay = () => G(`<rect x="330" y="122" width="420" height="58" rx="29" fill="#120B08" opacity="0.78"/><text x="540" y="162" font-family="${SANS}" font-weight="800" font-size="28" fill="#F2DFAF" text-anchor="middle" letter-spacing="1">NGÀY 10/100 · 100 NHÂN VẬT</text>`);
  // con dấu mực (không đỏ): khung kép, chữ đậm, bật vào theo k
  function dau(s, x, y, rot, k, o = {}) {
    if (k <= 0) return '';
    const size = o.co || 92, w = doRong(s, size) + 80, sc = k < 1 ? 1.6 - 0.6 * eo(k) : 1, mau = o.mau || '#1d2a48';
    return G(`<rect x="${-w / 2}" y="-70" width="${w}" height="130" rx="14" fill="${o.nen || '#F3E6C4'}" opacity="0.9" stroke="${mau}" stroke-width="9"/><rect x="${-w / 2 + 12}" y="-58" width="${w - 24}" height="106" rx="8" fill="none" stroke="${mau}" stroke-width="3"/>` +
      `<text x="0" y="${size * 0.36}" font-family="${SANS}" font-weight="800" font-size="${size}" fill="${mau}" text-anchor="middle" letter-spacing="3">${s}</text>`,
      `translate(${x} ${y}) rotate(${rot}) scale(${f1(sc)})`, `opacity="${f1(cl(k * 3))}"`);
  }
  // bóng người (quay lưng / ngược sáng): vai + đầu + mũ tuỳ chọn
  function bong(x, y, k, o = {}) {
    const m = o.mau || '#0b0d10';
    let s = `<path d="M-120 260Q-118 120-70 96Q-40 84 0 84Q40 84 70 96Q118 120 120 260Z" fill="${m}"/><ellipse cx="0" cy="20" rx="58" ry="66" fill="${m}"/>`;
    if (o.mu === 'phot') s += `<path d="M-92 -8Q0 -30 92 -8L80 6Q0 -12-80 6Z" fill="${m}"/><path d="M-50 -4Q-52 -66 0 -70Q52 -66 50 -4Z" fill="${m}"/>`;
    if (o.mu === 'kepi') s += `<path d="M-56 -10L-50 -62H50L56 -10Z" fill="${m}"/><path d="M-62 -10H62" stroke="${m}" stroke-width="12"/>`;
    if (o.ven) s += `<path d="M-118 250Q-116 122-70 98Q-40 86 0 86M-56 -20Q-40 -44 0 -46" fill="none" stroke="${o.ven}" stroke-width="5" opacity="0.7"/>`;
    return G(s, `translate(${x} ${y}) scale(${k})`, o.a != null ? `opacity="${o.a}"` : '');
  }
  const chim = (t, y0, seed = 5) => { const r = rng(seed); let s = ''; for (let i = 0; i < 4; i++) { const sp = 60 + r() * 50, x = ((t * sp + r() * 1400) % 1400) - 160, y = y0 + r() * 160 + 10 * Math.sin(t * 2 + i), v = 8 * Math.sin(t * 9 + i * 2); s += `<path d="M${f1(x - 18)} ${f1(y - v)}Q${f1(x - 8)} ${f1(y - 6)} ${f1(x)} ${f1(y)}Q${f1(x + 8)} ${f1(y - 6)} ${f1(x + 18)} ${f1(y - v)}" fill="none" stroke="#3a2a1a" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`; } return s; };
  const nhap = (t, i, a = 6) => f1(a * Math.sin(t * 1.8 + i * 1.7));   // nhấp nhô cho đám đông
  const giay = (o = {}) => BD.giay(W, H, Object.assign({ vet: 0.12, tho: 0.1, chay: 0.5, dom: 60 }, o));
  const tia = (pts, a = 0.5, mau = '#fff3c8') => { const g = id('tia'); return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mau}" stop-opacity="${a}"/><stop offset="1" stop-color="${mau}" stop-opacity="0"/></linearGradient></defs><path d="M${pts.map(p => p.join(',')).join(' L')}Z" fill="url(#${g})"/>`; };
  const bui = (t, n, seed, mau = '#fff4d0', vung = [0, 0, W, 1200]) => { const r = rng(seed); let s = ''; for (let i = 0; i < n; i++) { const x = vung[0] + r() * vung[2], y = vung[1] + ((r() * vung[3] - t * (10 + r() * 14)) % vung[3] + vung[3]) % vung[3]; s += `<circle cx="${f1(x + 8 * Math.sin(t + i))}" cy="${f1(y)}" r="${f1(1.5 + r() * 2.5)}" fill="${mau}" opacity="${f1(0.2 + r() * 0.35)}"/>`; } return s; };

  // ---------- phông dùng lại
  // phòng bệnh Chợ Quán: tường xanh xám, cửa sổ song sắt, giường sắt; ông nửa ngồi dựa gối, chăn đắp
  function phongBenh(t, toi = 0) {
    let s = nen(['#26302e', '#3a4642', '#2a3230']);
    s += `<rect x="70" y="330" width="300" height="420" fill="#c9d8d0" stroke="#0e1412" stroke-width="12"/>` + [0, 1, 2, 3].map(i => `<rect x="${110 + i * 66}" y="330" width="16" height="420" fill="#121816"/>`).join('') + `<rect x="70" y="530" width="300" height="14" fill="#121816"/>`;
    s += tia([[70, 750], [370, 750], [900, 1160], [380, 1160]], 0.34 + 0.05 * Math.sin(t * 1.3), '#e8f4ee') + bui(t, 22, 31, '#f0fff8', [300, 760, 500, 380]);
    s += `<path d="M0 1160H1080" stroke="#0e1412" stroke-width="8"/><rect x="0" y="1160" width="${W}" height="760" fill="#1a201e"/>`;
    // giường sắt: đầu giường bên phải
    s += `<rect x="880" y="620" width="18" height="560" fill="#2a3230" stroke="#0e1412" stroke-width="5"/><rect x="1020" y="600" width="18" height="580" fill="#2a3230" stroke="#0e1412" stroke-width="5"/>` +
      [0, 1, 2, 3].map(i => `<rect x="${898 + i * 30}" y="660" width="8" height="360" fill="#3a4442"/>`).join('') + `<path d="M880 660H1038" stroke="#2a3230" stroke-width="16"/>`;
    s += `<path d="M720 880Q800 820 930 860Q960 920 930 960Q820 980 720 950Z" fill="#e4e6dc" stroke="#0e1412" stroke-width="6"/>`;   // gối
    s += TP({ tu: true, tt: toi > 0.5 ? 'nghi' : 'binh', nhin: 0.6, t }, 760, 760, 1.3, true);
    // chăn
    s += `<path d="M220 1000Q260 940 420 950Q640 960 880 930Q960 940 980 1000L1000 1180H200Z" fill="#b8bfb4" stroke="#0e1412" stroke-width="7"/><path d="M260 1000Q520 1010 960 980" fill="none" stroke="#8a9288" stroke-width="5"/>`;
    s += `<rect x="200" y="1170" width="820" height="30" fill="#2a3230" stroke="#0e1412" stroke-width="5"/>`;
    if (toi > 0) s += `<rect width="${W}" height="${H}" fill="#05070a" opacity="${f1(0.7 * toi)}"/>`;
    return s;
  }
  // phòng hỏi cung (bốt Catinat)
  function hoiCung(t, manh = 0) {
    const fl = 0.85 + 0.1 * Math.sin(t * 9) + 0.05 * Math.sin(t * 23), lan = cl(t / 3);
    let s = nen(['#1c2024', '#2e3236', '#22262a']);
    for (const [x, y, w, h] of [[90, 420, 140, 80], [820, 300, 170, 110], [700, 860, 120, 70], [140, 980, 90, 60]]) s += `<path d="M${x},${y} q${w * 0.3},-14 ${w * 0.6},4 q${w * 0.4},${h * 0.2} ${w * 0.4},${h * 0.6} q-${w * 0.3},${h * 0.5} -${w * 0.7},${h * 0.3} q-${w * 0.4},-${h * 0.3} -${w * 0.3},-${h * 0.9}z" fill="#3e4246" stroke="#14171a" stroke-width="3" opacity="0.7"/>`;
    s += G(`<path d="M640,1040 L660,700 Q680,560 780,520 L820,500 Q820,430 870,410 L860,380 L1010,380 L1000,412 Q1050,430 1050,500 L1090,520 L1090,1040Z" fill="#0b0d10"/>`, `translate(${-60 + (40 + 60 * manh) * lan} 0) scale(${1 + 0.12 * manh * lan})`, 'opacity="0.62"');
    s += G(`<path d="M540,0 V250" stroke="#0e1012" stroke-width="5"/><path d="M490,250 h100 l34,50 h-168z" fill="#2a2e30" stroke="#0e1012" stroke-width="5"/><ellipse cx="540" cy="302" rx="20" ry="12" fill="#fff6d0"/>` + tia([[372, 300], [708, 300], [960, 1100], [120, 1100]], 0.5, '#ffe9a8') + bui(t, 16, 41, '#fff0c0', [300, 320, 480, 700]), `rotate(${f1(1.6 * Math.sin(t * 1.1))} 540 0)`);
    s += TP({ tu: true, tt: 'quyet', nhin: 0.6, quay: 1 - 0.85 * eo(pr(t, 1.6, 2.4)), t }, 470, 724, 1.55);
    const g = id('lua'); s += `<defs><radialGradient id="${g}" cx="0" cy="1" r="1"><stop offset="0" stop-color="#ff8a2a" stop-opacity="${f1((0.5 + 0.35 * manh) * fl)}"/><stop offset="0.6" stop-color="#ff6a1a" stop-opacity="${f1(0.1 + 0.1 * manh)}"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#${g})" style="mix-blend-mode:screen"/>`;
    s += `<path d="M0,1110 L1080,1090 L1080,1560 L0,1560 Z" fill="#3e2a18" stroke="#120b06" stroke-width="8"/><path d="M0,1110 L1080,1090" stroke="#8a6440" stroke-width="5" opacity="0.6"/>`;
    s += bienBan(430, 1235, -3, 1);
    s += `<path d="M650,1250 l150,-36" stroke="#1a1210" stroke-width="9" stroke-linecap="round"/><path d="M800,1214 l16,-4" stroke="#c9a24a" stroke-width="7" stroke-linecap="round"/>`;
    s += `<path d="M1080,1560 L760,1560 Q770,1300 880,1240 Q900,1150 960,1130 L950,1100 L1080,1094 Z" fill="#0a0c0e"/><path d="M930,1106 L1080,1100" stroke="#2a2e32" stroke-width="8"/>`;
    return s;
  }
  const bienBan = (x, y, rot, k) => G(`<rect x="-180" y="-115" width="360" height="230" fill="#e8e0c8" stroke="#1e130d" stroke-width="5"/><text x="0" y="-69" font-family="${SERIF}" font-weight="700" font-size="26" fill="#3a2e24" text-anchor="middle">BIÊN BẢN HỎI CUNG</text>` +
    [0, 1, 2, 3, 4].map(i => `<path d="M-150,${-35 + i * 30} H150" stroke="#a89880" stroke-width="2" stroke-dasharray="4 6"/>`).join(''), `translate(${x} ${y}) rotate(${rot}) scale(${k})`);
  // xà lim Khám Lớn
  function xaLim(t, o = {}) {
    let s = nen(['#23282e', '#3a4046']);
    for (let r = 0; r < 10; r++) for (let c = -1; c < 5; c++) { const x = c * 260 + (r % 2) * 130, y = r * 112; s += `<rect x="${x + 4}" y="${y + 4}" width="252" height="104" rx="10" fill="${['#30363c', '#2c3238', '#343a40'][(r + c + 9) % 3]}" stroke="#121518" stroke-width="5"/>`; }
    s += `<path d="M0,1120 H1080 V1920 H0Z" fill="#1c1f22"/><path d="M0,1120 H1080" stroke="#0c0e10" stroke-width="8"/>`;
    s += `<rect x="720" y="210" width="220" height="170" fill="#9fb8d8" stroke="#0c0e10" stroke-width="10"/>` + [0, 1, 2, 3].map(i => `<rect x="${748 + i * 50}" y="210" width="14" height="170" fill="#14181c"/>`).join('') + `<rect x="720" y="290" width="220" height="12" fill="#14181c"/>`;
    s += tia([[720, 380], [940, 380], [620, 1180], [180, 1180]], 0.44 + 0.08 * Math.sin(t * 0.9), '#cfe2ff') + bui(t, 20, 53, '#e8f2ff', [300, 420, 560, 700]);
    s += [0, 1, 2, 3].map(i => `<path d="M${755 + i * 50},380 L${769 + i * 50},380 L${470 + i * 40},1180 L${440 + i * 40},1180Z" fill="#0c0e10" opacity="0.22"/>`).join('');
    const nv = o.vach == null ? 5 : o.vach;
    for (let g = 0; g < nv; g++) { const x0 = 90 + (g % 3) * 120, y0 = 420 + Math.floor(g / 3) * 110; for (let k = 0; k < 4; k++) s += `<path d="M${x0 + k * 18},${y0} l2,70" stroke="#8a9098" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`; s += `<path d="M${x0 - 8},${y0 + 52} l84,-34" stroke="#8a9098" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`; }
    s += `<circle cx="230" cy="760" r="20" fill="none" stroke="#5a6068" stroke-width="9"/>` + Array.from({ length: 7 }, (_, i) => `<ellipse cx="${232 + i * 3}" cy="${790 + i * 28}" rx="${i % 2 ? 6 : 11}" ry="${i % 2 ? 14 : 12}" fill="none" stroke="#5a6068" stroke-width="7"/>`).join('');
    s += `<path d="M260,1000 H1000 V1060 H260Z" fill="#4a3a2a" stroke="#120b06" stroke-width="7"/><path d="M280,1060 V1160 M980,1060 V1160" stroke="#2a1e14" stroke-width="22"/>`;
    s += TP({ tu: true, ngoi: true, tt: o.tt || 'nghi', nhin: o.nhin ?? 0.8, nhinY: o.nhinY || 0, quay: o.quay ?? 1, cui: o.cui || 0, nghieng: o.nghieng ?? -8, t }, 600, 640, 1.5);
    s += `<path d="M140,1180 h110 q-8,44 -55,44 q-47,0 -55,-44z" fill="#6a7078" stroke="#0c0e10" stroke-width="5"/><ellipse cx="195" cy="1180" rx="55" ry="10" fill="#3a3e44" stroke="#0c0e10" stroke-width="4"/><rect x="280" y="1150" width="50" height="66" rx="6" fill="#6a7078" stroke="#0c0e10" stroke-width="5"/>`;
    if (o.canh !== false) s += G(bong(130, 1260, 1, {}).replace(/<g[^>]*>/, '<g>'), `translate(${-260 + ((t * 160) % 1600)} 0)`, 'opacity="0.5"');
    if (o.song !== false) s += [0, 1, 2].map(i => `<rect x="${-10 + i * 120}" y="0" width="34" height="1920" fill="#14181c" stroke="#000" stroke-width="4"/><rect x="${-2 + i * 120}" y="0" width="8" height="1920" fill="#4a525a" opacity="0.6"/>`).join('') + `<rect x="-10" y="560" width="290" height="30" fill="#14181c" stroke="#000" stroke-width="4"/>`;
    return s;
  }
  // thẻ chân dung khung vàng: o = tham số nhân vật, nen = màu nền trong khung
  function the(x, y, w, h, o, rot = 0, nenTrong = '#6a5a44', nhan = '') {
    const c = id('the'); let s = `<defs><clipPath id="${c}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="10"/></clipPath></defs>`;
    s += `<rect x="${-w / 2 - 22}" y="${-h / 2 - 22}" width="${w + 44}" height="${h + 44}" rx="18" fill="#3a2410" opacity="0.5" transform="translate(8 12)"/>`;
    s += `<rect x="${-w / 2 - 22}" y="${-h / 2 - 22}" width="${w + 44}" height="${h + 44}" rx="18" fill="#c9a24a" stroke="${INK}" stroke-width="6"/><rect x="${-w / 2 - 10}" y="${-h / 2 - 10}" width="${w + 20}" height="${h + 20}" rx="12" fill="none" stroke="#fff0b8" stroke-width="3" opacity="0.8"/>`;
    s += `<g clip-path="url(#${c})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${nenTrong}"/><circle cx="0" cy="${-h * 0.1}" r="${w * 0.55}" fill="#fff4d0" opacity="0.18"/>${G(NV_TRAN_PHU.ve(o), `translate(0 ${-h * 0.1}) scale(${w / 330})`)}</g>`;
    s += `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="10" fill="none" stroke="${INK}" stroke-width="5"/>`;
    if (nhan) s += `<rect x="${-w / 2 - 6}" y="${h / 2 - 20}" width="${w + 12}" height="58" rx="8" fill="#20140c" stroke="#c9a24a" stroke-width="4"/><text x="0" y="${h / 2 + 20}" font-family="${SANS}" font-weight="800" font-size="30" fill="#F2DFAF" text-anchor="middle">${nhan}</text>`;
    return G(s, `translate(${x} ${y}) rotate(${rot})`);
  }
  // thẻ ảnh thật (tai-nguyen/anh-that/tran-phu.js nạp root.ANH_TP): khung vàng như the(), ảnh tông nâu, ghi nguồn nhỏ
  function theAnh(x, y, w, h, rot = 0, nhan = '', t = 0) {
    const c = id('tha'); const k = 1 + 0.03 * pr(t, 0, 8);   // ảnh đẩy vào rất chậm cho đỡ đứng
    let s = `<defs><clipPath id="${c}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="10"/></clipPath></defs>`;
    s += `<rect x="${-w / 2 - 22}" y="${-h / 2 - 22}" width="${w + 44}" height="${h + 44}" rx="18" fill="#3a2410" opacity="0.5" transform="translate(8 12)"/>`;
    s += `<rect x="${-w / 2 - 22}" y="${-h / 2 - 22}" width="${w + 44}" height="${h + 44}" rx="18" fill="#c9a24a" stroke="${INK}" stroke-width="6"/><rect x="${-w / 2 - 10}" y="${-h / 2 - 10}" width="${w + 20}" height="${h + 20}" rx="12" fill="none" stroke="#fff0b8" stroke-width="3" opacity="0.8"/>`;
    s += `<g clip-path="url(#${c})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#5a4a38"/>` +
      `<image href="${root.ANH_TP || ''}" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMin slice" transform="scale(${f3(k)})"/>` +
      `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#7a4a1a" opacity="0.10"/></g>`;
    s += `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="10" fill="none" stroke="${INK}" stroke-width="5"/>`;
    if (nhan) s += `<rect x="${-w / 2 - 6}" y="${h / 2 - 20}" width="${w + 12}" height="58" rx="8" fill="#20140c" stroke="#c9a24a" stroke-width="4"/><text x="0" y="${h / 2 + 20}" font-family="${SANS}" font-weight="800" font-size="30" fill="#F2DFAF" text-anchor="middle" letter-spacing="3">${nhan}</text>`;
    const co = 17 * Math.min(1, w / 440);   // ghi nguồn: hai dòng, giữa thẻ, không tràn ra ngoài khung
    s += `<text x="0" y="${f1(h / 2 + (nhan ? 66 : 46))}" font-family="${SANS}" font-weight="600" font-size="${f1(co)}" fill="#d8c8a8" opacity="0.75" text-anchor="middle"><tspan x="0">Ảnh: Khánh Hữu phục chế</tspan><tspan x="0" dy="${f1(co * 1.2)}">Wikimedia Commons · CC BY-SA 4.0</tspan></text>`;
    return G(s, `translate(${x} ${y}) rotate(${rot})`);
  }
  // bản đồ nền kênh (đủ Hoàng Sa, Trường Sa, Biển Đông, các đảo): toạ độ theo phép chiếu Mercator đo từ ban_do_diem.json
  const xy = (la, lo) => [80.601 * lo - 8221.30, -4617.78 * Math.log(Math.tan(Math.PI / 4 + la * Math.PI / 360)) + 2453.09];
  const BAN_DO = 'tai-nguyen/ban_do_nen.png';
  // Lớp đảo Việt Nam phủ lên ban_do_nen.png (chủ kênh 21/12/2026): bỏ khung đỏ in sẵn, đảo vẽ to rõ đủ cả quần đảo,
  // nhãn ghi rõ là của Việt Nam. Toạ độ chấm đảo đo trên ảnh nền gốc (khung 1080x1920).
  const DAO_HS = [[826, 1064], [833, 1076], [865, 1090], [772, 1104], [776, 1100], [781, 1109], [786, 1107], [788, 1142], [741, 1164]];
  const DAO_TS = [[993, 1524], [996, 1524], [990, 1556], [1001, 1587], [996, 1612], [1005, 1612], [996, 1628], [993, 1652], [1012, 1650], [1019, 1736], [942, 1727], [910, 1791], [879, 1815], [823, 1736], [799, 1753], [779, 1751]];
  function daoVN() {
    let s = `<rect x="700" y="996" width="270" height="200" fill="#B2D0DE"/><rect x="655" y="998" width="60" height="52" fill="#B2D0DE"/><rect x="740" y="1450" width="340" height="400" fill="#B2D0DE"/>`;   // xoá khung + chữ đỏ cũ
    const dao = (x, y, i) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="14" fill="#E8F4E4" opacity="0.55"/><ellipse cx="${x}" cy="${y}" rx="${8 + (i % 3)}" ry="${6 + (i % 2)}" transform="rotate(${(i * 37) % 180} ${x} ${y})" fill="#F1E4C0" stroke="#5A4630" stroke-width="2.6"/>`;
    s += `<ellipse cx="779" cy="1105" rx="26" ry="18" fill="none" stroke="#7FA6B8" stroke-width="2.5" stroke-dasharray="6 5"/>`;   // vành san hô Lưỡi Liềm
    s += DAO_HS.map((p, i) => dao(p[0], p[1], i)).join('') + DAO_TS.map((p, i) => dao(p[0], p[1], i)).join('');
    const nhan = (x, y, a, b) => `<text x="${x}" y="${y}" font-family="${SERIF}" font-weight="700" font-size="34" fill="#2E5A78" text-anchor="middle" letter-spacing="1.5" stroke="#F4F1E6" stroke-width="8" paint-order="stroke">${a}</text>` +
      `<text x="${x}" y="${y + 38}" font-family="${SANS}" font-weight="800" font-size="26" fill="#2E5A78" text-anchor="middle" letter-spacing="2" stroke="#F4F1E6" stroke-width="7" paint-order="stroke">${b}</text>`;
    return s + nhan(830, 1010, 'Quần đảo Hoàng Sa', '(VIỆT NAM)') + nhan(900, 1468, 'Quần đảo Trường Sa', '(VIỆT NAM)');
  }
  // video.html đặt ảnh nền bản đồ thành lớp <img> tải trước (root.MAP_LAYER) để khung chụp không thiếu ảnh; xem thử thì vẽ thẳng <image>
  const banDo = () => (root.MAP_LAYER ? ((root.MAP_ON = true), '') : `<image href="${BAN_DO}" x="0" y="0" width="1080" height="1920"/>`) + daoVN();
  const ghimTen =(p, ten, k, dx = 30, dy = 10, neo = 'start') => k <= 0 ? '' : BD.ghim(p[0], p[1], k, { co: 1.3 }) + G(BD.chu(ten, p[0] + dx, p[1] + dy, 'thanh', { co: 40, neo, vien: '#FBF3E0' }), '', `opacity="${f1(cl(k * 2))}"`);

  // ================= CÁC CẢNH =================
  const CANH = [];
  // 0 · lời nhắn cuối
  CANH[0] = (t, sub) => phongBenh(t) + viet('"Hãy giữ vững', 540, 1330, 84, '#F6EAD0', { a: eo(pr(t, 0.3, 1.2)) }) + viet('chí khí chiến đấu."', 540, 1428, 84, '#F6EAD0', { a: eo(pr(t, 0.8, 1.7)) }) +
    G(`<text x="540" y="1500" font-family="${SANS}" font-weight="700" font-size="28" fill="#cfd8d0" text-anchor="middle" letter-spacing="2">LỜI NHẮN CUỐI · 1931</text>`, '', `opacity="${f1(pr(t, 1.6, 2.2))}"`) + ngay() + giay({ chay: 0.65 });
  // 1 · 27 tuổi
  CANH[1] = (t, sub) => G(phongBenh(t), `translate(540 960) scale(${(1.12 - 0.12 * eo(pr(t, 0, 2))).toFixed(3)}) translate(-540 -960)`) + dau('27 TUỔI', 540, 560, -6, pr(t, 0.6, 1.0)) + giay({ chay: 0.65 }) + SUB(sub ?? 'Đó là lời nhắn cuối cùng của một người mới hai mươi bảy tuổi.');
  // 2 · mộ ở Đức Thọ
  CANH[2] = (t, sub) => {
    let s = nen(['#f2c98a', '#f6dcae', '#cfd8b0']);
    s += `<circle cx="820" cy="430" r="${f1(90 + 4 * Math.sin(t))}" fill="#fff2c8" opacity="0.8"/>`;
    s += `<path d="M0 760Q260 640 520 720Q780 800 1080 680V1920H0Z" fill="#9aae78"/><path d="M0 880Q300 800 560 860Q820 920 1080 840V1920H0Z" fill="#7a9460"/><path d="M0 1000Q340 940 600 980Q860 1020 1080 960V1920H0Z" fill="#5e7a4a"/>`;
    for (const [x, y, k] of [[120, 900, 1.2], [230, 940, 0.9], [880, 880, 1.3], [990, 930, 1]]) s += G(`<path d="M0 0L-60 120H60Z" fill="#3e5a34" stroke="${INK}" stroke-width="4"/><path d="M0 60L-80 200H80Z" fill="#35502e" stroke="${INK}" stroke-width="4"/><rect x="-10" y="200" width="20" height="40" fill="#4a3220"/>`, `translate(${x} ${y - 200}) scale(${k})`);
    s += `<path d="M300 1110H780L840 1190H240Z" fill="#c8c0ac" stroke="${INK}" stroke-width="6"/><path d="M360 1060H720V1110H360Z" fill="#b8b09c" stroke="${INK}" stroke-width="6"/>`;
    s += `<path d="M420 760Q540 700 660 760V1060H420Z" fill="#d6cfbc" stroke="${INK}" stroke-width="7"/><path d="M440 780Q540 730 640 780V1040H440Z" fill="none" stroke="#8a8270" stroke-width="3"/>`;
    s += `<text x="540" y="880" font-family="${SERIF}" font-weight="700" font-size="30" fill="#4a3e2c" text-anchor="middle">HÃY GIỮ VỮNG</text><text x="540" y="924" font-family="${SERIF}" font-weight="700" font-size="30" fill="#4a3e2c" text-anchor="middle">CHÍ KHÍ</text><text x="540" y="968" font-family="${SERIF}" font-weight="700" font-size="30" fill="#4a3e2c" text-anchor="middle">CHIẾN ĐẤU</text>`;
    s += `<path d="M560 1110L620 1920H460Z" fill="#d8c8a0" opacity="0.6"/>`;
    s += bui(t, 18, 4, '#fff6d8', [0, 300, W, 900]) + chim(t, 230);
    return s + chip('1999 · HÀ TĨNH') + giay({ chay: 0.4 }) + SUB(sub ?? 'Hơn sáu mươi năm sau, câu ấy được khắc ngay trước mộ ông. Người thanh niên ấy là ai?');
  };
  // 3 · thẻ chân dung
  CANH[3] = (t, sub) => {
    let s = nen(['#3a2414', '#5a3a20', '#2a180c']);
    s += tia([[440, 0], [640, 0], [900, 1300], [180, 1300]], 0.25);
    const k = eo(pr(t, 0, 0.8));
    s += G(the(540, 760, 520, 620, { tt: 'binh', nhin: 0.3, t }, -2 + 2 * k, '#7a6a50'), `translate(0 ${f1(80 * (1 - k))})`, `opacity="${f1(k)}"`);
    s += `<text x="540" y="1180" font-family="${SERIF}" font-weight="700" font-size="88" fill="#F2D98A" stroke="#120804" stroke-width="10" paint-order="stroke" text-anchor="middle" letter-spacing="6">TRẦN PHÚ</text><text x="540" y="1240" font-family="${SANS}" font-weight="800" font-size="38" fill="#F2E3BF" stroke="#120804" stroke-width="8" paint-order="stroke" text-anchor="middle">1904–1931 · Tổng Bí thư đầu tiên</text>`;
    return s + giay({ chay: 0.6 }) + SUB(sub ?? 'Ông là Trần Phú, Tổng Bí thư đầu tiên của Đảng.', 1420);
  };
  // 4 · bản đồ: Tuy An (Phú Yên) – Đức Thọ (Hà Tĩnh)
  CANH[4] = (t, sub) => {
    const ta = xy(13.28, 109.25), dt = xy(18.52, 105.58);
    let m = banDo();
    m += BD.duongDut([ta, [520, 1150], [380, 1020], dt], eo(pr(t, 1.2, 3.0)), { mau: '#5A3A1C' });
    m += ghimTen(ta, 'Tuy An, Phú Yên', pr(t, 0.3, 0.8), -34, 12, 'end') + G(BD.chu('nơi sinh · 1904', ta[0] - 34, ta[1] + 52, 'nuoc', { co: 30, neo: 'end' }), '', `opacity="${f1(pr(t, 0.6, 1))}"`);
    m += ghimTen(dt, 'Đức Thọ, Hà Tĩnh', pr(t, 2.8, 3.3), 34, 12) + G(BD.chu('quê gốc', dt[0] + 34, dt[1] + 52, 'nuoc', { co: 30 }), '', `opacity="${f1(pr(t, 3.1, 3.5))}"`);
    const s = (root.MAP_LAYER ? '' : `<rect width="${W}" height="${H}" fill="#B2D0DE"/>`) + G(m, 'translate(97 -150) scale(0.82)') + `<rect y="1424" width="${W}" height="496" fill="#B2D0DE"/>`;
    return s + chip('1904') + giay({ vet: 0.18, chay: 0.35 }) + SUB(sub ?? 'Năm 1904, ông sinh ra ở Phú Yên. Quê gốc ở Đức Thọ, Hà Tĩnh.', 1500);
  };
  // 5 · công đường bỏ trống
  CANH[5] = (t, sub) => {
    let s = nen(['#3a2414', '#6a4426', '#3a2414']);
    for (let i = 0; i < 8; i++) s += `<rect x="${i * 140 - 20}" y="200" width="130" height="760" fill="#4a2e18" stroke="#24140a" stroke-width="5"/><rect x="${i * 140}" y="240" width="90" height="280" fill="none" stroke="#24140a" stroke-width="4"/>`;
    s += `<rect x="60" y="120" width="70" height="1000" fill="#5a3418" stroke="#24140a" stroke-width="6"/><rect x="950" y="120" width="70" height="1000" fill="#5a3418" stroke="#24140a" stroke-width="6"/>`;
    s += tia([[1080, 260], [1080, 520], [300, 1160], [120, 1100]], 0.45, '#ffd890');
    s += `<path d="M400 640Q540 600 680 640V900H400Z" fill="#6a3c1c" stroke="#24140a" stroke-width="7"/><path d="M380 900H700V960H380Z" fill="#5a3418" stroke="#24140a" stroke-width="7"/><path d="M400 640Q540 560 680 640" fill="none" stroke="#c9a24a" stroke-width="6"/>`;
    s += `<path d="M180 940H900L940 1000H140Z" fill="#7a4a24" stroke="#24140a" stroke-width="7"/><path d="M160 1000H920V1160H160Z" fill="#5a3418" stroke="#24140a" stroke-width="7"/><path d="M200 1030H880" stroke="#c9a24a" stroke-width="4" opacity="0.6"/>`;
    // mũ cánh chuồn đặt trên án
    s += G(`<ellipse cx="0" cy="40" rx="96" ry="18" fill="#000" opacity="0.3"/><path d="M-62 36Q-66 -40 0 -46Q66 -40 62 36Z" fill="#1a1410" stroke="${INK}" stroke-width="5"/><path d="M-62 30H62" stroke="#c9a24a" stroke-width="6"/><path d="M-60 -6Q-130 -30-150 -4Q-120 6-62 6Z" fill="#1a1410" stroke="${INK}" stroke-width="4"/><path d="M60 -6Q130 -30 150 -4Q120 6 62 6Z" fill="#1a1410" stroke="${INK}" stroke-width="4"/>`, 'translate(540 900)');
    s += bui(t, 26, 8, '#ffe8b0', [120, 300, 900, 800]);
    return s + chip('1908 · QUẢNG NGÃI') + giay({ chay: 0.6 }) + SUB(sub ?? 'Năm ông bốn tuổi, người cha làm tri huyện mất ngay tại công đường, vì không chịu nổi sự đè nén của viên công sứ Pháp.', 1330);
  };
  // 6 · cậu bé mồ côi theo người dì
  CANH[6] = (t, sub) => {
    let s = nen(['#e6a868', '#f2c48a', '#b88a5a']);
    s += `<circle cx="300" cy="${f1(740 + 8 * t)}" r="120" fill="#fff0c0" opacity="0.85"/>` + chim(t, 360, 9);
    s += `<path d="M0 820Q300 760 600 800Q840 830 1080 790V1920H0Z" fill="#8a6a44"/><path d="M380 820L700 820L1080 1300V1920H0V1300Z" fill="#b89a6a"/>`;
    s += `<path d="M520 1180L1080 1560L1080 1640L470 1200Z" fill="#3a2414" opacity="0.35"/><path d="M700 1180L1080 1420V1480L660 1200Z" fill="#3a2414" opacity="0.35"/>`;   // bóng dài
    // người dì: ngược sáng, khăn vấn, áo nâu (chỉ thấy dáng)
    s += G(`<path d="M-110 520Q-100 160-60 120Q0 100 60 120Q100 160 110 520Z" fill="#3a2418"/><ellipse cx="0" cy="40" rx="62" ry="72" fill="#3a2418"/><path d="M-66 10Q0 -50 66 10Q60 -30 0 -40Q-60 -30-66 10Z" fill="#24160e"/><path d="M-108 500Q-98 170-60 124M-62 30Q-56 -20 0 -32" fill="none" stroke="#ffcf8a" stroke-width="5" opacity="0.8"/>`, 'translate(790 700) scale(0.95)');
    s += `<path d="M712 900Q650 980 612 1040" fill="none" stroke="#3a2418" stroke-width="30" stroke-linecap="round"/>`;
    // cậu bé + hòm gỗ + tay nải
    s += `<rect x="230" y="1080" width="140" height="100" rx="8" fill="#7a5230" stroke="${INK}" stroke-width="5"/><path d="M230 1110H370" stroke="#4a3018" stroke-width="5"/><path d="M250 1080Q300 1020 350 1080Z" fill="#c8b48a" stroke="${INK}" stroke-width="4"/>`;
    s += TP({ ao: 'canh', nho: true, chan: true, tt: 'nghi', nhin: 0.9, cui: 0.7, nghieng: -6, t }, 500, 900, 1.25);
    s += `<circle cx="612" cy="1050" r="16" fill="#f6dcc8" stroke="${INK}" stroke-width="4"/>`;
    return s + chip('1910') + giay({ chay: 0.5 }) + SUB(sub ?? 'Hai năm sau, mẹ cũng mất. Cậu bé mồ côi được người thân nuôi cho ăn học.', 1400);
  };
  // 7 · bảng kết quả, đỗ đầu
  CANH[7] = (t, sub) => {
    let s = nen(['#c8b89a', '#a8987a']);
    for (let r = 0; r < 18; r++) for (let c = 0; c < 9; c++) s += `<rect x="${c * 130 - (r % 2) * 65}" y="${r * 60}" width="124" height="54" fill="none" stroke="#8a7a5c" stroke-width="3" opacity="0.4"/>`;
    s += `<rect x="190" y="290" width="700" height="760" fill="#f4ecd4" stroke="${INK}" stroke-width="7"/><text x="540" y="370" font-family="${SERIF}" font-weight="700" font-size="40" fill="#3a2e24" text-anchor="middle">KỲ THI THÀNH CHUNG</text><text x="540" y="420" font-family="${SERIF}" font-weight="600" font-size="30" fill="#5a4a3a" text-anchor="middle">NĂM 1922 · DANH SÁCH TRÚNG TUYỂN</text>`;
    const k = eo(pr(t, 0.8, 1.4));
    s += `<rect x="230" y="455" width="620" height="70" rx="8" fill="#ffd96a" opacity="${f1(0.85 * k)}"/><text x="260" y="505" font-family="${SERIF}" font-weight="700" font-size="40" fill="#2a1e14">1. TRẦN PHÚ</text>`;
    for (let i = 0; i < 9; i++) s += `<text x="260" y="${580 + i * 50}" font-family="${SERIF}" font-weight="600" font-size="30" fill="#6a5a4a">${i + 2}.</text><path d="M310 ${572 + i * 50}H${700 - (i * 53) % 160}" stroke="#a89880" stroke-width="10" stroke-linecap="round"/>`;
    s += `<circle cx="210" cy="310" r="12" fill="#8a6a3a" stroke="${INK}" stroke-width="3"/><circle cx="870" cy="310" r="12" fill="#8a6a3a" stroke="${INK}" stroke-width="3"/>`;
    for (let i = 0; i < 6; i++) s += bong(110 + i * 175, 1130 + (i % 2) * 40 + +nhap(t, i), 0.9, { mau: ['#2a2018', '#342818'][i % 2], mu: i % 3 === 1 ? 'phot' : '' });
    s += dau('ĐỖ ĐẦU!', 700, 760, 8, pr(t, 1.4, 1.8), { co: 80 });
    return s + chip('1922 · HUẾ') + giay({ chay: 0.45 }) + SUB(sub ?? 'Mười tám tuổi, cậu đỗ đầu kỳ thi Thành chung, rồi về Vinh dạy học.', 1420);
  };
  // 8 · thầy giáo trẻ, ngoài cửa sổ bạn bè chụm đầu
  CANH[8] = (t, sub) => {
    let s = nen(['#d8c8a0', '#bca878']);
    s += `<rect x="70" y="260" width="600" height="380" fill="#2a3a30" stroke="#4a3018" stroke-width="16"/><text x="110" y="350" font-family="${SERIF}" font-style="italic" font-size="44" fill="#e8f0e4" opacity="0.85">Bài 12: Địa dư nước nhà</text><path d="M110 420Q300 400 520 430M110 490Q280 470 460 500" stroke="#e8f0e4" stroke-width="4" fill="none" opacity="0.6"/>`;
    s += `<rect x="740" y="260" width="280" height="420" fill="#f2d9a0" stroke="#4a3018" stroke-width="14"/><path d="M880 260V680M740 470H1020" stroke="#4a3018" stroke-width="10"/>`;
    [[810, 560, 0.5], [890, 545, 0.55], [960, 565, 0.48]].forEach(([x, y, k], i) => { s += bong(x + +nhap(t, i, 4), y, k, { mau: '#3a2a1a' }); });
    s += TP({ ao: 'aodai', khan: true, tt: 'quyet', nhin: 0, quay: 0, t }, 470, 820, 1.3);
    s += `<path d="M240 1080H700L720 1180H220Z" fill="#6a4426" stroke="${INK}" stroke-width="7"/><path d="M230 1180H710V1220H230Z" fill="#4a2e18" stroke="${INK}" stroke-width="6"/>`;
    for (let i = 0; i < 7; i++) s += bong(80 + i * 160, 1500 + (i % 2) * 30 + +nhap(t, i + 3, 4), 0.8, { mau: '#2a1e14' });
    return s + chip('1925 · VINH') + giay({ chay: 0.45 }) + SUB(sub ?? 'Đứng lớp, nhưng ông không chịu ngồi yên. Năm 1925, ông cùng bạn bè lập một hội yêu nước.', 1330);
  };
  // 9 · sang Liên Xô (thẻ hành trình minh hoạ; bản đồ thật cần máy vẽ bản đồ của kênh)
  CANH[9] = (t, sub) => {
    let s = nen(['#e9dcb8', '#dccb9e']);
    s += BD.dayNui([[300, 520], [520, 470], [760, 560]], { n: 9, seed: 5, co: 1.2 }) + BD.rung([[250, 760, 160, 60], [760, 420, 140, 60]], { seed: 9 });
    const QC = [820, 960], MX = [230, 330];
    s += BD.duongDut([QC, [760, 760], [560, 600], [400, 420], MX], eo(pr(t, 0.6, 2.6)), { mau: '#2F4C86' });
    s += ghimTen(QC, 'Quảng Châu', pr(t, 0.2, 0.6), -30, 60, 'end') + ghimTen(MX, 'Mát-xcơ-va', pr(t, 2.5, 3), 34, 12);
    s += BD.laBan(900, 330, 60);
    s += `<text x="540" y="1060" font-family="${SANS}" font-weight="700" font-size="24" fill="#6a5a3a" text-anchor="middle">HÌNH MINH HOẠ ĐƯỜNG ĐI · KHÔNG THEO TỈ LỆ</text>`;
    // ô tròn: ông trong áo dạ trước toà nhà mái nhọn tuyết phủ
    const c = id('o'); s += `<defs><clipPath id="${c}"><circle cx="300" cy="800" r="190"/></clipPath></defs><g clip-path="url(#${c})"><rect x="100" y="600" width="400" height="400" fill="#b8c8d8"/>` +
      `<path d="M120 1000V760L180 700L240 760V1000Z" fill="#c8b8a0" stroke="${INK}" stroke-width="4"/><path d="M180 640L150 720H210Z" fill="#5a6a7a" stroke="${INK}" stroke-width="4"/><path d="M380 1000V740L440 680L500 740V1000Z" fill="#c8b8a0" stroke="${INK}" stroke-width="4"/><path d="M440 620L410 700H470Z" fill="#5a6a7a" stroke="${INK}" stroke-width="4"/>` +
      `<path d="M100 930Q300 900 500 930V1000H100Z" fill="#f4f8fc"/>${TP({ ao: 'dong', tt: 'cuoi_nhe', nhin: 0.4, t }, 300, 790, 0.85)}${bui(t, 30, 12, '#ffffff', [100, 600, 400, 400])}</g><circle cx="300" cy="800" r="190" fill="none" stroke="#c9a24a" stroke-width="10"/><circle cx="300" cy="800" r="190" fill="none" stroke="${INK}" stroke-width="4"/>`;
    return s + chip('1927') + giay({ vet: 0.2, chay: 0.4 }) + SUB(sub ?? 'Năm 1927, Nguyễn Ái Quốc cử ông sang Liên Xô, học ở Trường Đại học Phương Đông.', 1330);
  };
  // 10 · soạn Luận cương (cảnh mẫu đã duyệt)
  CANH[10] = (t, sub) => {
    let s = nen(['#3a3026', '#5a4a38']);
    for (let r = 0; r < 14; r++) for (let c = 0; c < 9; c++) s += `<rect x="${c * 130 - (r % 2) * 65}" y="${200 + r * 60}" width="124" height="54" fill="none" stroke="#2a2018" stroke-width="3" opacity="0.35"/>`;
    s += `<rect x="60" y="300" width="250" height="560" fill="#3a2a1c" stroke="#1e130d" stroke-width="7"/>` + [0, 1, 2].map(i => `<rect x="72" y="${330 + i * 170}" width="226" height="10" fill="#1e130d"/>`).join('');
    for (let i = 0; i < 3; i++) for (let k = 0; k < 6; k++) s += `<rect x="${82 + k * 35}" y="${340 + i * 170 + (k % 2) * 10}" width="28" height="${100 - (k % 2) * 10}" fill="${['#6a3a2a', '#3a4a5a', '#5a5a3a', '#4a3a5a', '#7a6a4a', '#3a5a4a'][k]}" stroke="#1e130d" stroke-width="3"/>`;
    s += `<path d="M720,280 h260 v520 h-260 z" fill="#4a3a2a" stroke="#1e130d" stroke-width="7"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M732,${300 + i * 62} h236" stroke="#2a1e14" stroke-width="10"/>`).join('');
    const g = id('den'); s += `<defs><radialGradient id="${g}"><stop offset="0" stop-color="#ffd98a" stop-opacity="0.7"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs><circle cx="830" cy="1000" r="${f1(330 + 10 * Math.sin(t * 6))}" fill="url(#${g})"/>`;
    const bx = 40 + 10 * Math.sin(t * 6) + ((t * 14) % 40), by = 330 + 2 * Math.sin(t * 13);   // ngòi bút chạy theo dòng
    s += TP({ tt: 'nghi', nhin: 0.5, cui: 0.9, tay: 'viet', dich: { x: bx, y: by }, tayRieng: true, t }, 470, 720, 1.6);
    s += `<path d="M40,1040 L1040,1040 L1070,1460 L10,1460 Z" fill="#5e3e22" stroke="#1e130d" stroke-width="8"/><path d="M330,1080 L760,1070 L790,1300 L300,1310 Z" fill="#f2e8d0" stroke="#1e130d" stroke-width="5"/>`;
    s += [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${350 + i * 2},${1120 + i * 26} Q450,${1112 + i * 26} ${(i == 6 ? 560 : 740) - i},${1116 + i * 26}" fill="none" stroke="#5a4a3a" stroke-width="3" stroke-dasharray="${8 + i % 3 * 4} 6" opacity="0.8"/>`).join('');
    s += `<path d="M800,1040 h70 l-10,-70 h-50 z" fill="#c9a24a" stroke="#1e130d" stroke-width="5"/><ellipse cx="835" cy="930" rx="26" ry="44" fill="#fff4d0" opacity="0.5" stroke="#1e130d" stroke-width="3"/><path d="M835,960 q-12,-26 0,-48 q12,22 0,48 z" fill="#ffd25a"/>`;
    s += G(NV_TRAN_PHU.tay({ tay: 'viet', dich: { x: bx, y: by } }), 'translate(470 720) scale(1.6)');
    return s + chip('4/1930 · HÀ NỘI') + giay({ chay: 0.5 }) + SUB(sub ?? 'Tháng 4 năm 1930, ông về nước. Ở Hà Nội, ông ngồi soạn một văn kiện quan trọng: Luận cương chính trị.', 1330);
  };
  // 11 · trang Luận cương: hai kẻ thù, ruộng đất cho dân cày
  CANH[11] = (t, sub) => {
    let s = nen(['#5a3e26', '#3a2614']);
    s += `<path d="M110 230L980 250L960 1170L90 1150Z" fill="#f2e8d0" stroke="${INK}" stroke-width="7"/><text x="535" y="320" font-family="${SERIF}" font-weight="700" font-size="40" fill="#3a2e24" text-anchor="middle">LUẬN CƯƠNG CHÍNH TRỊ</text><text x="535" y="366" font-family="${SERIF}" font-weight="600" font-size="28" fill="#6a5a4a" text-anchor="middle">tháng 10 năm 1930</text>`;
    for (let i = 0; i < 14; i++) s += `<path d="M170 ${420 + i * 50}H${f1(170 + (710 - (i * 37) % 140) * eo(pr(t, i * 0.12, i * 0.12 + 0.5)))}" stroke="#b8a888" stroke-width="7" stroke-linecap="round" opacity="0.7"/>`;
    s += dau('ĐẾ QUỐC', 540, 560, -4, pr(t, 0.5, 0.9), { co: 84, mau: '#3a2410' }) + dau('PHONG KIẾN', 540, 760, 3, pr(t, 1.2, 1.6), { co: 84, mau: '#3a2410' });
    const k = eo(pr(t, 2, 2.6));
    s += G(`<path d="M-20 120Q-40 0-10-120M0 120Q0 0 10-130M20 120Q40 0 40-110" fill="none" stroke="#a8862e" stroke-width="10" stroke-linecap="round"/><path d="M-50 60H50" stroke="#6a4a1a" stroke-width="12"/>` + [-30, 0, 30].map(x => `<ellipse cx="${x}" cy="-140" rx="12" ry="30" fill="#e0b84a" stroke="${INK}" stroke-width="3"/>`).join(''), 'translate(360 1020) scale(0.9)', `opacity="${f1(k)}"`);
    s += G(`<path d="M-120 -40L80 40L120 20" fill="none" stroke="#5a3a1c" stroke-width="14" stroke-linecap="round"/><path d="M60 30L130 70L60 90Z" fill="#7a8088" stroke="${INK}" stroke-width="4"/><path d="M-120 -40L-150 -80" stroke="#5a3a1c" stroke-width="10" stroke-linecap="round"/>`, 'translate(700 1030)', `opacity="${f1(k)}"`);
    return s + giay({ chay: 0.5 }) + SUB(sub ?? 'Luận cương chỉ ra hai kẻ thù phải đánh đổ: đế quốc và phong kiến, và đòi ruộng đất về tay người cày.', 1330);
  };
  // 12 · hội nghị kín ở Hương Cảng
  CANH[12] = (t, sub) => {
    let s = nen(['#2a1e1a', '#3e2a22']);
    for (let i = 0; i < 9; i++) s += `<path d="M${i * 124} 120Q${i * 124 + 62} 600 ${i * 124 + 10} 1100" fill="none" stroke="#1a100c" stroke-width="40" opacity="0.5"/>`;
    s += G(`<path d="M540,0 V230" stroke="#0e0a08" stroke-width="5"/><path d="M480,230 h120 l40,50 h-200z" fill="#3a3020" stroke="#0e0a08" stroke-width="5"/>` + tia([[360, 280], [720, 280], [1000, 1100], [80, 1100]], 0.42, '#ffe2a0'), `rotate(${f1(1.4 * Math.sin(t * 1.2))} 540 0)`);
    s += TP({ tt: 'quyet', nhin: 0, quay: 0, t }, 540, 660, 1.4);
    s += `<path d="M60 960H1020L1080 1120H0Z" fill="#5a3a20" stroke="${INK}" stroke-width="7"/><path d="M0 1120H1080V1180H0Z" fill="#3a2414" stroke="${INK}" stroke-width="6"/>` + [0, 1, 2].map(i => `<rect x="${260 + i * 200}" y="${990 + (i % 2) * 20}" width="140" height="90" fill="#efe4c8" stroke="${INK}" stroke-width="4" transform="rotate(${i * 5 - 5} ${330 + i * 200} 1030)"/>`).join('');
    [[120, 1060, 1.1, 'phot'], [330, 1110, 1.2, ''], [750, 1110, 1.2, 'phot'], [960, 1060, 1.1, '']].forEach(([x, y, k, m], i) => { s += bong(x, y + +nhap(t, i, 5), k, { mau: '#120c0a', mu: m, ven: '#ffd890' }); });
    s += dau('26 TUỔI!', 800, 470, 8, pr(t, 1.2, 1.6), { co: 80 });
    return s + chip('10/1930 · HƯƠNG CẢNG') + giay({ chay: 0.6 }) + SUB(sub ?? 'Tháng 10 năm 1930, hội nghị Trung ương ở Hương Cảng thông qua Luận cương và bầu ông làm Tổng Bí thư. Năm ấy, ông mới hai mươi sáu tuổi.', 1390);
  };
  // 13 · lịch lật nhanh
  CANH[13] = (t, sub) => {
    const TH = ['THÁNG 10 · 1930', 'THÁNG 11 · 1930', 'THÁNG 12 · 1930', 'THÁNG 1 · 1931', 'THÁNG 2 · 1931', 'THÁNG 3 · 1931', 'THÁNG 4 · 1931'];
    const p = pr(t, 0.2, 2.4) * (TH.length - 1), i = Math.floor(p), f = p - i;
    let s = nen(['#4a3424', '#2a1c12']);
    s += `<path d="M140 1180H940L1000 1300H80Z" fill="#5a3a20" stroke="${INK}" stroke-width="7"/>`;
    const to = (txt, sy) => `<rect x="240" y="380" width="600" height="760" rx="12" fill="#f4ecd8" stroke="${INK}" stroke-width="7"/><rect x="240" y="380" width="600" height="170" rx="12" fill="#3a4a5a" stroke="${INK}" stroke-width="7"/><text x="540" y="490" font-family="${SANS}" font-weight="800" font-size="54" fill="#f4ecd8" text-anchor="middle">${txt}</text>` + [0, 1, 2, 3, 4].map(r => [0, 1, 2, 3, 4, 5, 6].map(c => `<rect x="${280 + c * 76}" y="${600 + r * 96}" width="60" height="70" rx="6" fill="#e4d8bc"/>`).join('')).join('');
    s += to(TH[Math.min(i + 1, TH.length - 1)]);
    if (i < TH.length - 1) s += G(to(TH[i]), `translate(540 380) scale(1 ${f1(Math.cos(f * Math.PI / 2))}) translate(-540 -380)`);
    s += [300, 400, 500, 600, 700, 780].map(x => `<rect x="${x}" y="350" width="16" height="70" rx="8" fill="#8a8a8a" stroke="${INK}" stroke-width="3"/>`).join('');
    return s + giay({ chay: 0.5 }) + SUB(sub ?? 'Nhưng ông giữ chức chưa đầy sáu tháng.', 1420);
  };
  // 14 · bị bắt ở Sài Gòn
  CANH[14] = (t, sub) => {
    let s = nen(['#0e1626', '#1a2640', '#101828']);
    s += `<circle cx="880" cy="230" r="54" fill="#e8eef8" opacity="0.8"/>`;
    s += `<path d="M120 300H960V1180H120Z" fill="#c8b890" stroke="${INK}" stroke-width="7"/><path d="M100 280H980V330H100Z" fill="#8a7a5a" stroke="${INK}" stroke-width="6"/><path d="M100 700H980V740H100Z" fill="#8a7a5a" stroke="${INK}" stroke-width="5"/>`;
    for (const x of [190, 450, 710]) s += `<path d="M${x} 640V420Q${x + 90} 340 ${x + 180} 420V640Z" fill="#3a5a4a" stroke="${INK}" stroke-width="6"/><path d="M${x + 90} 380V640" stroke="${INK}" stroke-width="4"/><rect x="${x - 10}" y="640" width="200" height="22" fill="#a8987a" stroke="${INK}" stroke-width="4"/>`;
    s += `<path d="M420 1180V860Q540 780 660 860V1180Z" fill="#2a3a30" stroke="${INK}" stroke-width="7"/><rect x="500" y="790" width="80" height="54" rx="6" fill="#1a2a40" stroke="${INK}" stroke-width="4"/><text x="540" y="832" font-family="${SANS}" font-weight="800" font-size="36" fill="#f2e8d0" text-anchor="middle">66</text>`;
    s += `<path d="M0 1180H1080V1920H0Z" fill="#1a1e26"/><path d="M0 1180H1080" stroke="#0a0c10" stroke-width="8"/>`;
    s += `<path d="M960 1180V760" stroke="#1a1a1a" stroke-width="14"/><path d="M930 760H990L980 700H940Z" fill="#2a2a2a" stroke="#000" stroke-width="4"/><circle cx="960" cy="740" r="${f1(14 + Math.sin(t * 7))}" fill="#ffd98a"/>` + tia([[930, 760], [990, 760], [1080, 1180], [800, 1180]], 0.35, '#ffd98a');
    const k = eo(pr(t, 0.3, 1.5));
    s += bong(380 + 40 * k, 1150, 1.25, { mu: 'phot', mau: '#05070a' }) + bong(720 - 40 * k, 1150, 1.3, { mu: 'phot', mau: '#05070a' });
    return s + chip('18/4/1931 · SÀI GÒN') + giay({ chay: 0.7 }) + SUB(sub ?? 'Ngày 18 tháng 4 năm 1931, do có kẻ khai báo, ông bị mật thám Pháp bắt ở Sài Gòn.', 1420);
  };
  // 15 · hỏi cung, câu đáp
  CANH[15] = (t, sub) => {
    let s = hoiCung(t, 0);
    const k = eo(pr(t, 0.6, 1.1));
    s += G(`<path d="M-330 -110H330Q350 -110 350 -90V70Q350 90 330 90H-60L-150 170L-120 90H-330Q-350 90-350 70V-90Q-350 -110-330 -110Z" fill="#F6EEDB" stroke="${INK}" stroke-width="7"/>` +
      `<text x="0" y="-22" font-family="${SERIF}" font-weight="700" font-size="44" fill="#2a1e14" text-anchor="middle">"Với ta, các người đừng</text><text x="0" y="40" font-family="${SERIF}" font-weight="700" font-size="44" fill="#2a1e14" text-anchor="middle">giở cái trò hề ấy ra."</text>`, `translate(560 300) scale(${f1(0.6 + 0.4 * k)})`, `opacity="${f1(k)}"`);
    return s + chip('4/1931 · BỐT CATINAT') + giay({ chay: 0.6 }) + SUB(sub ?? 'Viên bồi thẩm mở cuộc hỏi cung.', 1420);
  };
  // 16 · nhục hình (chỉ ánh lửa, bóng; không hành động)
  CANH[16] = (t, sub) => hoiCung(t + 3, 1) + giay({ chay: 0.7 }) + SUB(sub ?? 'Ở bốt Catinat, mật thám dùng nhục hình nhiều ngày liền, hành hạ cả đôi chân ông.', 1420);
  // 17 · biên bản trống + dấu KHÔNG KHAI
  CANH[17] = (t, sub) => {
    let s = nen(['#3e2a18', '#24160c']);
    s += bienBan(540, 760, -2, 2.5);
    s += `<path d="M760 1120l260,-60" stroke="#1a1210" stroke-width="18" stroke-linecap="round"/><path d="M1020 1060l30,-8" stroke="#c9a24a" stroke-width="12" stroke-linecap="round"/>`;
    s += dau('KHÔNG KHAI', 540, 820, -10, pr(t, 0.8, 1.2), { co: 104, nen: '#00000000' });
    return s + giay({ chay: 0.7 }) + SUB(sub ?? 'Nhưng biên bản hỏi cung, đến cuối, vẫn không có một lời khai.', 1420);
  };
  // 18 · xà lim
  CANH[18] = (t, sub) => xaLim(t, { vach: 1 + Math.floor(pr(t, 0, 3) * 7), cui: -0.8, nhinY: -1, tt: 'nghi' }) + chip('1931 · KHÁM LỚN SÀI GÒN') + giay({ chay: 0.6 }) + SUB(sub ?? 'Bốn tháng rưỡi trong Khám Lớn, sức khoẻ ông suy kiệt dần, nhưng ông vẫn không cúi đầu.', 1400);
  // 19 · dặn bạn tù
  CANH[19] = (t, sub) => {
    let s = xaLim(t, { song: false, canh: false, vach: 8, tt: 'binh', nghieng: 2, quay: 0, nhin: 0 });
    for (const [x, y, k] of [[170, 1130, 1.5], [910, 1130, 1.5], [540, 1250, 1.7]]) s += bong(x, y, k, { mau: '#3a4048', ven: '#9fb8d8' });
    s += `<rect y="1180" width="${W}" height="420" fill="#0c0e10" opacity="0.55"/>`;
    return s + giay({ chay: 0.7 }) + SUB(sub ?? 'Trước lúc đi, ông dặn các bạn tù: trước sau chỉ mong anh chị em hãy giữ vững chí khí chiến đấu.', 1420);
  };
  // 20 · qua đời
  CANH[20] = (t, sub) => phongBenh(t, eo(pr(t, 0.5, 3))) + chip('6/9/1931') + giay({ chay: 0.75 }) + SUB(sub ?? 'Ông qua đời ngày 6 tháng 9 năm 1931 tại nhà thương Chợ Quán, khi mới hai mươi bảy tuổi.', 1420);
  // 21 · thơ bạn tù (tuỳ chọn)
  CANH[21] = (t, sub) => {
    let s = nen(['#2a2420', '#1a1612']);
    s += `<path d="M150 260L940 290L920 1180L130 1150Z" fill="#e6dab8" stroke="${INK}" stroke-width="7"/>`;
    s += viet('Khóc Trần Phú', 535, 390, 64, '#3a2a1a', { vien: '#e6dab8', sw: 0 });
    for (let i = 0; i < 6; i++) s += `<path d="M220 ${490 + i * 80}Q${400} ${480 + i * 80} ${840 - (i * 41) % 120} ${494 + i * 80}" fill="none" stroke="#8a7a5a" stroke-width="6" stroke-linecap="round" opacity="0.6"/>`;
    s += viet('Thân anh tuy thác gương còn rạng', 535, 1020, 48, '#2a1e12', { vien: '#e6dab8', sw: 0, a: eo(pr(t, 0.5, 1.5)) });
    s += `<text x="535" y="1110" font-family="${SANS}" font-weight="700" font-size="26" fill="#6a5a3a" text-anchor="middle" letter-spacing="2">THƠ BẠN TÙ KHÁM LỚN · 1931</text>`;
    return s + giay({ chay: 0.6 }) + SUB(sub ?? 'Trong Khám Lớn, bạn tù chép thơ khóc ông.', 1420);
  };
  // 22 · thơ Tố Hữu
  CANH[22] = (t, sub) => {
    const k = eo(pr(t, 1.5, 3));
    let s = nen(['#3a2a1a', '#24180e']);
    s += G(nen(['#bfe0ea', '#7fb8c8']) + `<path d="M0 700Q200 520 420 640Q600 480 820 600Q960 520 1080 580V1200H0Z" fill="#4e7a4a"/><path d="M0 900Q300 820 600 880Q860 930 1080 860V1200H0Z" fill="#6aa0b8"/>` + [0, 1, 2, 3].map(i => `<path d="M${80 + i * 260} ${960 + i * 10}q40 -20 80 0" fill="none" stroke="#e8f6fa" stroke-width="5"/>`).join(''), '', `opacity="${f1(k)}"`);
    s += `<path d="M90 400Q300 370 540 420V1160Q300 1110 90 1140Z" fill="#f4ecd4" stroke="${INK}" stroke-width="6"/><path d="M990 400Q780 370 540 420V1160Q780 1110 990 1140Z" fill="#efe4c6" stroke="${INK}" stroke-width="6"/>`;
    s += `<text x="315" y="600" font-family="${SERIF}" font-weight="700" font-size="34" fill="#3a2e24" text-anchor="middle">30 năm</text><text x="315" y="648" font-family="${SERIF}" font-weight="700" font-size="34" fill="#3a2e24" text-anchor="middle">đời ta có Đảng</text><text x="315" y="730" font-family="${SERIF}" font-style="italic" font-size="30" fill="#6a5a4a" text-anchor="middle">Tố Hữu · 1960</text>`;
    s += viet('Những hồn Trần Phú', 765, 640, 40, '#2a1e12', { vien: '#efe4c6', sw: 0, a: eo(pr(t, 0.4, 1)) }) + viet('vô danh', 765, 694, 40, '#2a1e12', { vien: '#efe4c6', sw: 0, a: eo(pr(t, 0.8, 1.3)) }) +
      viet('Sóng xanh biển cả,', 765, 790, 40, '#2a1e12', { vien: '#efe4c6', sw: 0, a: eo(pr(t, 1.3, 1.9)) }) + viet('cây xanh núi ngàn', 765, 844, 40, '#2a1e12', { vien: '#efe4c6', sw: 0, a: eo(pr(t, 1.7, 2.3)) });
    return s + giay({ chay: 0.5 }) + SUB(sub ?? 'Ba mươi năm sau, nhà thơ Tố Hữu viết lại những câu thơ này.', 1420);
  };
  // 23 · những người vô danh
  CANH[23] = (t, sub) => {
    let s = nen(['#f2d8a8', '#c8d8c0']);
    s += `<path d="M0 760Q240 600 460 700Q700 560 1080 680V1920H0Z" fill="#6a8a58"/><path d="M0 1040Q400 960 1080 1060V1920H0Z" fill="#6aa0b8"/>`;
    const r = rng(23); let pp = [];
    for (let i = 0; i < 140; i++) { const x = r() * W, onS = r() < 0.5, y = onS ? 1000 + 40 * Math.sin(x / 140) + r() * 30 : 700 + (x / W) * 40 + r() * 280; pp.push([x, y, 0.08 + (y - 600) / 6000]); }
    s += pp.sort((a, b) => a[1] - b[1]).map(([x, y, k], i) => G(bong(0, 0, k, { mau: '#2a2a24' }), '', `transform="translate(${f1(x)} ${f1(y - 30 * k * 10)})" opacity="${f1(cl(pr(t, i / 140 * 1.5, i / 140 * 1.5 + 0.4)) * 0.85)}"`)).join('');
    s += the(540, 560, 260, 310, { tt: 'binh', nhin: 0.3, t }, 0, '#7a6a50');
    return s + giay({ chay: 0.4 }) + SUB(sub ?? 'Tên ông đã thành một cách gọi, cho những người hy sinh mà không ai biết tên.', 1420);
  };
  // 24 · ba chặng
  CANH[24] = (t, sub) => {
    let s = nen(['#3a2616', '#24160c']);
    const L = [[200, { ao: 'canh', nho: true, tt: 'nghi', t }, -6, '#a88a5a', 'CẬU BÉ MỒ CÔI'], [540, { ao: 'aodai', khan: true, tt: 'quyet', t }, 0, '#8a9a7a', 'THẦY GIÁO TRẺ'], [880, { tu: true, tt: 'quyet', t }, 6, '#5a6470', 'NGƯỜI TÙ']];
    L.forEach(([x, o, r, c, n], i) => { const k = eo(pr(t, 0.3 + i * 0.5, 0.8 + i * 0.5)); s += G(the([185, 540, 895][i], 780, 296, 380, o, r, c, n), `translate(0 ${f1(60 * (1 - k))})`, `opacity="${f1(k)}"`); });
    return s + giay({ chay: 0.6 }) + SUB(sub ?? 'Ông không chọn được hoàn cảnh: mồ côi từ nhỏ, bị bắt năm hai mươi bảy tuổi.', 1400);
  };
  // 25 · bài học (Nhân: chờ chủ kênh chọn nét)
  CANH[25] = (t, sub) => {
    const k = eo(pr(t, 0, 1.2));
    let s = G(xaLim(t, { song: false, canh: false, vach: 8, tt: 'quyet', nghieng: -4, quay: 0, nhin: 0, cui: -0.35 }), `translate(540 700) scale(${f1(1 + 0.15 * k)}) translate(-540 -700)`);
    s += viet('Đứng thẳng', 70, 250, 64, '#F6EAD0', { neo: 'start', a: eo(pr(t, 0.8, 1.5)) }) + viet('hay cúi đầu?', 70, 330, 64, '#F6EAD0', { neo: 'start', a: eo(pr(t, 1.2, 1.9)) });
    return s + giay({ chay: 0.65 }) + SUB(sub ?? 'Nhưng đứng thẳng hay cúi đầu, là điều ông tự chọn. Và bạn cũng vậy.', 1420);
  };
  // 26 · lời mời: Nhân (nét mới, nhan.js) ngửa tay hỏi người xem rồi vẫy chào
  CANH[26] = (t, sub) => {
    let s = nen(['#2a1e14', '#4a3424']) + tia([[400, 0], [680, 0], [860, 1200], [220, 1200]], 0.18);
    s += `<ellipse cx="540" cy="1086" rx="230" ry="34" fill="#000" opacity="0.28"/>`;
    const hoi = t < 2.9;
    s += G(root.NV_NHAN ? root.NV_NHAN.ve({ tt: hoi ? 'binh' : 'vui', tay: hoi ? 'giai' : 'vay', chan: true, quay: hoi ? 0.6 : 0, nhin: 0, t }) : '', `translate(520 700) scale(1.08)`);
    const p = 1 + 0.06 * Math.sin(t * 5);
    s += G(`<path d="M-70 -50H70Q90 -50 90 -30V30Q90 50 70 50H-10L-50 85L-40 50H-70Q-90 50-90 30V-30Q-90 -50-70 -50Z" fill="#F6EEDB" stroke="${INK}" stroke-width="6"/><circle cx="-36" cy="0" r="9" fill="${INK}"/><circle cx="0" cy="0" r="9" fill="${INK}"/><circle cx="36" cy="0" r="9" fill="${INK}"/>`, `translate(250 1170) scale(${f1(p)})`);
    s += G(`<rect x="-200" y="-55" width="400" height="110" rx="55" fill="#FFD54A" stroke="${INK}" stroke-width="6"/><text x="0" y="16" font-family="${SANS}" font-weight="800" font-size="44" fill="#20140c" text-anchor="middle">THEO DÕI</text>`, 'translate(720 1170)');
    return s + giay({ chay: 0.5 }) + SUB(sub ?? 'Nếu hôm nay bạn đang gặp chuyện khó, để lại một bình luận nhé, và bấm theo dõi Bàn Lịch Sử!', 1400);
  };


  // ================= NHÁP 3: hook câu hỏi + thẻ tóm tắt =================
  const khungHoi = (x, y, w, h, k) => G(`<rect x="${-w / 2 - 22}" y="${-h / 2 - 22}" width="${w + 44}" height="${h + 44}" rx="18" fill="#c9a24a" stroke="${INK}" stroke-width="6"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="10" fill="#2a1c12" stroke="${INK}" stroke-width="5"/>` +
    `<circle cx="0" cy="0" r="${w * 0.42}" fill="#ffd98a" opacity="${f1(0.12 + 0.08 * Math.sin(k * 6))}"/><text x="0" y="${h * 0.17}" font-family="${SERIF}" font-weight="700" font-size="${h * 0.5}" fill="#F2D98A" text-anchor="middle" stroke="#120804" stroke-width="10" paint-order="stroke">?</text>`, `translate(${x} ${y})`);
  const H0 = (t, sub) => {
    let s = nen(['#2a1a10', '#4a2e18', '#22140a']) + tia([[440, 0], [640, 0], [900, 1300], [180, 1300]], 0.22);
    s += viet('Tổng Bí thư đầu tiên', 540, 330, 76, '#F2D98A', { a: eo(pr(t, 0.2, 0.9)) }) + viet('của Đảng là ai?', 540, 420, 76, '#F2D98A', { a: eo(pr(t, 0.6, 1.3)) });
    s += G(khungHoi(0, 0, 440, 540, t), `translate(540 820) scale(${f3(1 + 0.02 * Math.sin(t * 2.4))})`);
    return s + ngay() + giay({ chay: 0.6 }) + SUB(sub ?? 'Tổng Bí thư đầu tiên của Đảng là ai? Nhiều bạn sẽ nói ngay: Bác Hồ.', 1390);
  };
  const H1 = (t, sub) => {
    const f = pr(t, 2.0, 2.8), sx = Math.abs(Math.cos(f * Math.PI)).toFixed(3);
    let s = nen(['#2a1a10', '#4a2e18', '#22140a']) + tia([[440, 0], [640, 0], [900, 1300], [180, 1300]], 0.25);
    s += G(f < 0.5 ? khungHoi(0, 0, 440, 540, t) : theAnh(0, 0, 440, 540, 0, 'TRẦN PHÚ', t - 2.4), `translate(540 820) scale(${sx} 1)`);
    s += dau('26 TUỔI', 760, 560, 8, pr(t, 6.8, 7.2), { co: 84 });
    return s + giay({ chay: 0.6 }) + SUB(sub ?? 'Bác là người sáng lập Đảng. Nhưng Tổng Bí thư đầu tiên là một người khác, khi ấy mới hai mươi sáu tuổi.', 1390);
  };
  const TOMTAT = (t, sub) => {
    let s = nen(['#2a1c12', '#3a2616']);
    s += `<path d="M110 250L970 262L958 1150L98 1140Z" fill="#f2e8d0" stroke="${INK}" stroke-width="7"/>`;
    s += `<text x="535" y="340" font-family="${SERIF}" font-weight="700" font-size="60" fill="#2a1e14" text-anchor="middle" letter-spacing="4">TRẦN PHÚ</text><text x="535" y="390" font-family="${SANS}" font-weight="700" font-size="30" fill="#6a5a4a" text-anchor="middle">1904 – 1931</text>`;
    const R = [['26 tuổi', 'Tổng Bí thư đầu tiên của Đảng'], ['1930', 'Soạn Luận cương chính trị'], ['4 tháng rưỡi', 'Trong tù, không một lời khai'], ['Lời dặn', '"Hãy giữ vững chí khí chiến đấu"']];
    R.forEach(([a, b], i) => { const k = eo(pr(t, 0.3 + i * 0.45, 0.8 + i * 0.45)); s += G(`<rect x="150" y="${450 + i * 160}" width="780" height="130" rx="14" fill="#e6d8b4" stroke="${INK}" stroke-width="4"/><text x="180" y="${505 + i * 160}" font-family="${SANS}" font-weight="800" font-size="38" fill="#7a4a1a">${a}</text><text x="180" y="${555 + i * 160}" font-family="${SERIF}" font-weight="700" font-size="34" fill="#2a1e14">${b}</text>`, `translate(0 ${f1(30 * (1 - k))})`, `opacity="${f1(k)}"`); });
    return s + giay({ chay: 0.55 }) + SUB(sub ?? 'Nhưng đứng thẳng hay cúi đầu, là điều ông tự chọn. Và bạn cũng vậy.', 1400);
  };

  // Thứ tự tập theo kịch bản nháp 3: [hàm cảnh, lời phụ đề]
  const KB3 = [
    [H0, null],
    [H1, null],
    [CANH[18], 'Chưa đầy một năm sau, ông đã nằm trong nhà tù của thực dân Pháp.'],
    [CANH[3], 'Ông là Trần Phú.'],
    [CANH[4], null], [CANH[5], null], [CANH[6], null], [CANH[7], null], [CANH[8], null], [CANH[9], null],
    [CANH[10], null], [CANH[11], null], [CANH[12], 'Tháng 10 năm 1930, hội nghị Trung ương ở Hương Cảng bầu ông làm Tổng Bí thư.'],
    [CANH[13], null],
    [CANH[14], 'Vì sao ông bị bắt? Có kẻ phản bội chỉ điểm. Ngày 18 tháng 4 năm 1931, mật thám Pháp ập vào ngôi nhà số 66 ở Sài Gòn.'],
    [CANH[15], null], [CANH[16], null], [CANH[17], null],
    [CANH[18], 'Bốn tháng rưỡi trong Khám Lớn, sức khoẻ ông suy kiệt dần, nhưng ông vẫn không cúi đầu.'],
    [CANH[19], null], [CANH[20], null],
    [CANH[2], 'Gần bảy mươi năm sau, ông về lại quê Hà Tĩnh. Trước mộ khắc đúng câu ông dặn.'],
    [CANH[21], null], [CANH[22], null], [CANH[23], null],
    [CANH[24], 'Hai mươi sáu tuổi, nhiều người còn đang tìm hướng đi. Ông đã chọn độc lập cho dân tộc, và giữ lựa chọn ấy đến cùng.'],
    [CANH[25], 'Ông không chọn được hoàn cảnh. Nhưng đứng thẳng hay cúi đầu, là điều ông tự chọn. Và bạn cũng vậy.'],
    [TOMTAT, 'Lý tưởng không đo bằng lời nói lúc thuận lợi, mà bằng điều mình giữ được lúc khó khăn nhất.'],
    [CANH[26], 'Theo bạn, tuổi trẻ hôm nay cần giữ vững điều gì nhất? Để lại bình luận, và theo dõi Bàn Lịch Sử nhé!'],
  ];

  root.CANH_TRAN_PHU = { CANH, KB3, W, H, BAN_DO, the, theAnh, xaLim };
})(typeof window !== 'undefined' ? window : globalThis);
