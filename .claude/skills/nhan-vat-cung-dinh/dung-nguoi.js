/*
 * dung-nguoi.js — đặt nhân vật (khung-song.js) vào cảnh (biến DN). Nạp sau ban-tay.js và khung-song.js.
 *   DN.nguyenNguoi(NV, x, Y, k, o, mid)  cả người đứng trên mặt đất Y, có bóng chân; o.balo có ba lô; o.nhunY = KS.di(t).y khi đi; mid = đồ ôm trước ngực (o.cam 'T'|'P': tay nào ôm)
 *   DN.camGiay(NV, x, y, k, o, noi, c)   cầm tờ giấy hay tấm bảng: tay nằm SAU giấy, chỉ bốn ngón ôm qua mép; noi = SVG nội dung, c = { rong, cao, rot }
 *   DN.ngoiBan(NV, x, y, k, o)           người ngồi sau bàn: trả { nguoi, tay }; (x, y) = tâm đầu. Vẽ nguoi → bàn, giấy → DN.trenBan(tay, mép trên mặt bàn)
 *   DN.vanToc(k, nhip)                  px/giây mặt đất trôi (hoặc người tiến) khi đi ngang ở cỡ k
 *   DN.trenBan(svg, Y)                   chỉ giữ phần nằm dưới Y (mép mờ 7px), để bàn tay nằm TRÊN mặt bàn mà cẳng tay vẫn liền
 *   DN.tay(ten, ben, them)              thế tay đã kiểm, ben = 'T' (trái hình) | 'P' (phải hình): { tayP: DN.tay('vay', 'P', { y: 40 }) }. Tên: Object.keys(DN.THE_TAY)
 *   DN.baLo(dx), DN.quai, DN.bongChan(x, y, k)
 */
(function (root) {
  const { P, E, G, INK, f1 } = KS.KIT;
  const baLo = (dx = 0) => P(`M${-104 + dx} 152Q${-112 + dx} 124 ${-82 + dx} 122H${82 + dx}Q${112 + dx} 124 ${104 + dx} 152L${108 + dx} 290Q${dx} 304 ${-108 + dx} 290Z`, '#59663f', INK, 7) + P(`M${-92 + dx} 106H${92 + dx}Q${108 + dx} 106 ${108 + dx} 122Q${108 + dx} 138 ${92 + dx} 138H${-92 + dx}Q${-108 + dx} 138 ${-108 + dx} 122Q${-108 + dx} 106 ${-92 + dx} 106Z`, '#8a9a62', INK, 6);
  const quai = [-1, 1].map(e => P(`M${e * 45} 132Q${e * 60} 176 ${e * 62} 236`, 'none', INK, 17) + P(`M${e * 45} 132Q${e * 60} 176 ${e * 62} 236`, 'none', '#4b5a34', 9)).join('');
  const bongChan = (x, y, k) => E(x, y, 104 * k, 15 * k, '#2a1c10', null, 0, 'opacity="0.32"');
  // cả người đứng trên đất: Y mặt đất, k cỡ; o.di = KS.di(...) nếu đang đi; o.balo có ba lô
  const nguyenNguoi = (NV, x, Y, k, o, mid = '') => { const K = KS.lop(NV, Object.assign({ chan: true }, o)), y = Y - 511 * k + (o.nhunY || 0) * k, n = c => c && c.nguc, tr = c => c && c.tren;
    return bongChan(x, Y, k) + G((o.balo ? baLo(o.baloX || 0) : '') + K.nguoi + (o.balo ? quai : '') + (tr(o.tayT) ? '' : K.tayT) + (tr(o.tayP) ? '' : K.tayP) + K.co + mid + (n(o.tayT) || o.cam === 'T' ? K.banT : '') + (n(o.tayP) || o.cam === 'P' ? K.banP : '') + K.vat + K.dau + (tr(o.tayT) ? K.tayT : '') + (tr(o.tayP) ? K.tayP : ''), `translate(${f1(x)} ${f1(y)}) scale(${k})`); };
  function camGiay(NV, x, y, k, o, noi, c = {}) {
    const w = (c.rong || 480) / 2, h = (c.cao || 248) / 2, DT = NV.daTay || NV.da[1], cy = (c.cy ?? 287), q = w / k - 14, tay = e => ({ x: e * q, y: cy - 7, kieu: 'nam', cham: 'long', z: 24 });
    const nguoi = G(KS.ve(NV, Object.assign({ cuaBan: 1 }, o, { tayT: tay(-1), tayP: tay(1) })), `translate(${f1(x)} ${f1(y)}) scale(${k})`);
    const R = (a, b, r, s, t, f, sw) => `<rect x="${f1(a)}" y="${f1(b)}" width="${f1(r)}" height="${f1(s)}" rx="${t}" fill="${f}" stroke="${INK}" stroke-width="${sw}"/>`;
    return nguoi + G([-1, 1].map(e => E(e * (w - 2), 14, 26, 54, DT, INK, 6)).join('') + R(-w, -h, w * 2, h * 2, 10, '#fdf6e4', 8) + noi
      + [-1, 1].map(e => [0, 1, 2, 3].map(i => { const d = [40, 45, 43, 35][i]; return R(e > 0 ? w + 12 - d : -w - 12, -34 + i * 24, d, 25, 12.5, DT, 5); }).join('')).join(''), `translate(${f1(x)} ${f1(y + cy * k)}) rotate(${c.rot ?? -2})`);
  }
  const ngoiBan = (NV, x, y, k, o) => { const K = KS.lop(NV, Object.assign({ cuaBan: 1 }, o)), tr = `translate(${f1(x)} ${f1(y)}) scale(${k})`, n = c => c && c.nguc; return { nguoi: G(K.nguoi + K.tayT + K.tayP + K.co + (n(o.tayT) ? K.banT : '') + (n(o.tayP) ? K.banP : '') + K.vat + K.dau, tr), tay: G((n(o.tayP) ? '' : K.tayP) + (n(o.tayT) ? '' : K.tayT), tr) }; };
  const vanToc = (k, nhip = 0.92) => 248 * k * nhip;   // px mỗi giây mặt đất phải trôi để bàn chân không trượt khi KS.di đi ngang
  let soMat = 0; const trenBan = (s, Y) => { const i = 'dnb' + (++soMat); return `<defs><linearGradient id="${i}g" gradientUnits="userSpaceOnUse" x1="0" y1="${Y - 7}" x2="0" y2="${Y}"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="${i}" maskUnits="userSpaceOnUse" x="-300" y="0" width="2600" height="2300"><rect x="-300" y="0" width="2600" height="2300" fill="url(#${i}g)"/></mask></defs><g mask="url(#${i})">${s}</g>`; };
  // Thế tay chủ kênh đã duyệt, viết cho tay phía PHẢI hình; DN.tay tự lật cho tay kia
  const THE_TAY = {
    chao: { x: 92, y: -46, neo: [97, -42, 62], kieu: 'chao', cham: 'giua', xoay: -18, tren: true, z: 0 },
    cham_mu: { x: 90, y: -52, neo: [97, -42, 52], kieu: 'cam', cham: 'giua', xoay: -14, tren: true },
    vay: { x: 150, y: 34, kieu: 'xoe', cham: 'long' },
    chi_ngang: { x: 176, y: 120, kieu: 'chi', cham: 'tro' },
    chi_xa: { x: 212, y: 132, kieu: 'chi', cham: 'tro' },
    chi_len: { x: 120, y: -40, kieu: 'chi', cham: 'tro' },
    chi_xuong: { x: 60, y: 330, kieu: 'chi', cham: 'tro' },
    moi: { x: 165, y: 190, kieu: 'do', cham: 'giua' },
    nam_gio: { x: 120, y: 30, kieu: 'nam' },
    len_nguc: { x: -6, y: 204, kieu: 'dat', cham: 'long', nguc: true },
    nghi_bung: { x: 22, y: 244, kieu: 'cam', cham: 'long', nguc: true },
    dat_ban: { x: 92, y: 262, kieu: 'dat', cham: 'long', xoay: 16 },
  };
  const tay = (ten, ben = 'P', them = {}) => { const c = THE_TAY[ten]; if (!c) throw new Error(`DN.tay: không có thế '${ten}' (có: ${Object.keys(THE_TAY).join(', ')})`);
    const g = ben === 'T' ? -1 : 1, r = Object.assign({}, c, { x: c.x * g }); if (c.xoay != null) r.xoay = c.xoay * g; if (c.neo) r.neo = [c.neo[0] * g, c.neo[1], c.neo[2]]; return Object.assign(r, them); };
  root.DN = { THE_TAY, tay, baLo, quai, bongChan, nguyenNguoi, camGiay, ngoiBan, trenBan, vanToc };
})(typeof window !== 'undefined' ? window : globalThis);
