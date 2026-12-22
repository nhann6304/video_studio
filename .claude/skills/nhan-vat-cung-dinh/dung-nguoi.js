/*
 * dung-nguoi.js — đặt nhân vật (khung-song.js) vào cảnh (biến DN). Nạp sau ban-tay.js và khung-song.js.
 *   DN.nguyenNguoi(NV, x, Y, k, o, mid)  cả người đứng trên mặt đất Y, có bóng chân; o.balo có ba lô; o.nhunY = KS.di(t).y khi đi; mid = đồ ôm trước ngực (o.cam 'T'|'P': tay nào ôm)
 *   DN.camGiay(NV, x, y, k, o, noi, c)   cầm tờ giấy hay tấm bảng: tay nằm SAU giấy, chỉ bốn ngón ôm qua mép; noi = SVG nội dung, c = { rong, cao, rot }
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
    const nguoi = G(KS.ve(NV, Object.assign({}, o, { tayT: tay(-1), tayP: tay(1) })), `translate(${f1(x)} ${f1(y)}) scale(${k})`);
    const R = (a, b, r, s, t, f, sw) => `<rect x="${f1(a)}" y="${f1(b)}" width="${f1(r)}" height="${f1(s)}" rx="${t}" fill="${f}" stroke="${INK}" stroke-width="${sw}"/>`;
    return nguoi + G([-1, 1].map(e => E(e * (w - 2), 14, 26, 54, DT, INK, 6)).join('') + R(-w, -h, w * 2, h * 2, 10, '#fdf6e4', 8) + noi
      + [-1, 1].map(e => [0, 1, 2, 3].map(i => { const d = [40, 45, 43, 35][i]; return R(e > 0 ? w + 12 - d : -w - 12, -34 + i * 24, d, 25, 12.5, DT, 5); }).join('')).join(''), `translate(${f1(x)} ${f1(y + cy * k)}) rotate(${c.rot ?? -2})`);
  }
  root.DN = { baLo, quai, bongChan, nguyenNguoi, camGiay };
})(typeof window !== 'undefined' ? window : globalThis);
