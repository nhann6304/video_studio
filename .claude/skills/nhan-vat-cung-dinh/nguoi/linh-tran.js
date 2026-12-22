/*
 * linh-tran.js — biến một nhân vật bất kỳ thành người lính đã qua chiến trận (biến LT). Nạp sau thac.js, sinh-vien.js.
 *   LT.damSuong(NV, { sam: 0.3, bun: 1, la: true }) → nhân vật mới: da sạm nắng, quân phục bạc màu lấm bùn, vệt khói bụi trên má, mũ cối bạc cài lá ngụy trang.
 *   LINH_TRAN[0..3]: bốn người lính vô danh dựng sẵn từ SINH_VIEN. Luôn mặc 'bo_doi'; mũ 'coi'.
 * Không máu, không vết thương: chiến tranh đọc ra từ nắng, bùn, khói và cảnh nền (NEN.chienTruong).
 */
(function (root) {
  const hx = c => [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)), tron = (a, b, u) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join(''); };
  const NANG = '#9a5826', BUN = '#6a5238', KHOI = '#5a4436';
  const BAC = { mau: '#788254', toi: '#525a38', sang: '#98a070', bong: '#24261a', co: '#8b9464', cuc: '#a99763', dai: 0.6 }, QUAN = { quan: '#6b744f', quanToi: '#495035' };
  function damSuong(NV, o = {}) {
    const sam = o.sam ?? 0.3, bun = o.bun ?? 1, g = root.AO_MAU, goc = g.quanPhuc(BAC, QUAN, K => e => g.giayVai(K)(e).replaceAll('#5d6b45', '#66603f') + K.P(`M${e * 9} 497Q${e * 24} 488 ${e * 40} 497T${e * 71} 498L${e * 70} 508H${e * 10}Z`, BUN, null)), lech = NV.lech || 0;
    const ao = Object.assign({}, goc, { than: (K, p) => { const b = goc.than(K, p), c = p.than * 8, { P, E } = K, m = (x, y, r, a) => E(x + c, y, r, r * .55, BUN, null, 0, `opacity="${a}"`);
      if (!bun) return b; const v = [[-44, 322, 17], [-22, 327, 12], [38, 324, 19], [58, 314, 9], [-52, 240, 10], [48, 252, 11], [-30, 178, 7]].map(([x, y, r], i) => m(x, y, r * (0.8 + 0.4 * ((i * 7 + lech * 10) % 3) / 3), .55)).join('');
      return Object.assign({}, b, { nen: b.nen + v + P(`M${26 + c} 236L${44 + c} 232L${46 + c} 250L${28 + c} 254Z`, '#8f9468', K.INK, 2.6) + P(`M${31 + c} 234l1 5M${38 + c} 232l1 5M${46 + c} 238l-5 1M${30 + c} 251l1 -5M${39 + c} 250l1 -5`, 'none', '#d8d2b0', 2) }); } });
    const vet = NV.kep, coi = NV.mu && NV.mu.coi;
    const kep = (C, K) => { const s = [[-52, 40, 13, 5], [-38, 50, 8, 3.4], [56, 30, 10, 4.4], [30, -34, 11, 3.4]].map(([x, y, rx, ry], i) => { const q = C(x, y, 1.005); return q[2] < 22 ? '' : `<ellipse cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" rx="${(rx * Math.min(1, q[2] / 60)).toFixed(1)}" ry="${ry}" fill="${KHOI}" opacity="0.34" transform="rotate(${i % 2 ? 14 : -16} ${q[0].toFixed(1)} ${q[1].toFixed(1)})"/>`; }).join(''); return (vet ? vet(C, K) : '') + (bun ? s : ''); };
    const la = (C, K, truoc) => [-2.75, -2.2, -1.75, -1.25, -.72, .78, 1.3, 1.75, 2.3, 2.9].map((a, i) => { const q = C.p(Math.sin(a) * 100, -64, Math.cos(a) * 100); if ((q[2] > 0) !== truoc) return ''; const n = q[0] / 100 * 58, h = 34 + (i * 13) % 16;
      return K.G([-1, 0, 1].map(j => K.P(`M0 0Q${-9} ${-h * .5} 0 ${-h}Q${9} ${-h * .5} 0 0Z`, ['#5f7a3c', '#7c9450', '#4d6633'][(i + j + 1) % 3], K.INK, 3.4).replace('/>', ` transform="rotate(${j * 34})"/>`)).join(''), `translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${n.toFixed(1)})`); }).join('');
    const mu = coi ? { coi: Object.assign({}, coi, { ve(C, K, L) { const s = coi.ve(C, K, L).replaceAll('#7d8f5a', '#8a8c64').replaceAll('#74864f', '#7e8059').replaceAll('#4b5a34', '#5d5f41'); return (o.la === false ? '' : la(C, K, false)) + s + (o.la === false ? '' : la(C, K, true)); } }) } : NV.mu;
    return Object.assign({}, NV, { ten: NV.ten, da: NV.da.map((c, i) => tron(c, NANG, sam * [1, 1, .8][i])), daTay: tron(NV.daTay || NV.da[1], NANG, sam * .95), netDa: tron(NV.netDa, '#6b3a24', .35), maHong: .35, kep, mu, aoMacDinh: 'bo_doi', ao: Object.assign({}, NV.ao, { bo_doi: ao }) });
  }
  root.LT = { damSuong };
  if (root.SINH_VIEN) root.LINH_TRAN = root.SINH_VIEN.map((n, i) => Object.assign(damSuong(n, { sam: [.22, .34, .28, .2][i] }), { ten: 'Lính', lech: [.2, 1.3, 2.6, 3.7][i] }));
})(typeof window !== 'undefined' ? window : globalThis);
