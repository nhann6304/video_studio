/*
 * nhan-song.js — người dẫn Nhân dựng trên khung-song.js (biến NV_NHAN_S). KS.ve(NV_NHAN_S, {...}).
 * Giữ nhận diện Nhân cũ: tóc đen xoăn bồng như đám mây, mặt tròn trẻ má hồng, áo khoác đỏ nâu mở, sơ mi trắng,
 *   huy chương vàng ruột đỏ bên ngực trái (phía người xem), hai cúc vàng bên kia. Kiểu 2D phẳng như Thạc và Như Anh.
 */
(function (root) {
  // mái tóc mây: n múi tròn, giữa hai múi thắt lại
  const may = (n, rx, ry, cy, a0, a1, g) => Array.from({ length: n * 8 + 1 }, (_, i) => { const u = i / 8, a = (a0 + (a1 - a0) * u / n) * Math.PI / 180, r = 1 - g + g * Math.pow(Math.abs(Math.sin(u * Math.PI)), 0.6); return [Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]; });
  const A = { mau: '#8e3826', toi: '#5e2014', sang: '#b04a32', bong: '#3a0c06', co: '#faf6ee', cuc: '#e0b25a', dai: 0.93 };
  root.NV_NHAN_S = {
    ten: 'Nhân', lech: 1.1,
    da: ['#dea488', '#f9dcc5', '#fff2e4'], bong: '#93485a', netDa: '#b8715e', maHong: 1.25,
    ham: 0.06, cam: 0, mat: { x: 31, y: 10, rx: 11.5, ry: 16 }, may: { y: -17, x0: 14, x1: 47, day: 9, vong: 1 }, mieng: [0, 56, 20],
    toc: { mau: '#2a201c', toi: '#120d0b', sang: '#54433a', anh: '#8d7f78',
      chom: may(9, 124, 120, -42, 160, 380, 0.17).concat([[70, 44], [0, 60], [-70, 44]]),
      chan: 'M-87 22Q-86 4 -80 -8Q-76 -30 -58 -30Q-52 -44 -34 -36Q-24 -50 -6 -40Q8 -52 24 -40Q42 -48 54 -34Q74 -32 78 -10Q85 4 87 22',
      soi: ['M-66 -74Q-52 -94 -34 -78', '', '', 'M-14 -96Q2 -114 20 -96', '', '', 'M42 -78Q58 -94 72 -74'].map(d => d || 'M0 -60L0 -60') },
    daTay: '#fbe6d4', dang: { vai: 60, co: 22, tay: [86, 74], ong: [48, 39, 32], ban: 1 },
    aoMacDinh: 'khoac',
    ao: { khoac: Object.assign({
      chan: K => { const { P, INK } = K, o = e => `M${e * 4} 316L${e * 66} 316Q${e * 68} 400 ${e * 56} 480H${e * 14}Q${e * 10} 400 ${e * 4} 340Z`;
        return [-1, 1].map(e => P(`M${e * 8} 476H${e * 58}Q${e * 72} 492 ${e * 70} 510H${e * 8}Z`, '#2b1d18', INK, 5) + P(o(e), '#3a3036', INK, 6)).join(''); },
      than: (K, o) => { const { P, E, INK } = K, c = o.than * 11, v = 138 - o.vai;
        const d = `M${-26 + c * 0.4} 115Q-52 ${v - 14} -72 ${v}Q-83 ${v + 14} -80 188L-72 272L-76 332Q0 344 76 332L72 272L80 188Q83 ${v + 14} 72 ${v}Q52 ${v - 14} ${26 + c * 0.4} 115L${c} 160Z`;
        let s = P(d, A.mau, INK, 6.5) + P(`M${-24 + c * 0.5} 112L${-22 + c} 338H${24 + c}L${24 + c * 0.5} 112L${c} 160Z`, '#faf6ee', INK, 4.5) + P(`M${c} 162V338`, 'none', '#cfc4b4', 3) + [196, 238, 282].map(y => E(c + 1, y, 3.4, 3.4, '#e8dfd0', INK, 1.6)).join('');
        s += P(`M${-46 + c} 188H${-30 + c}L${-32 + c} 206H${-44 + c}Z`, '#c0392b', INK, 3).replace(/M[^"]*Z/, `M${-60 + c} 190H${-42 + c}L${-45 + c} 208H${-57 + c}Z`) + E(-51 + c, 220, 13.5, 13.5, '#e3a436', INK, 3.6) + E(-51 + c, 220, 6.6, 6.6, '#a3301f', INK, 2);
        s += [222, 268].map(y => E(46 + c, y, 6, 6, '#e0b25a', INK, 2.6)).join('');
        const ve = e => P(`M${e * 25 + c * 0.4} 110L${e * 56 + c * 0.4} 126L${e * 50 + c * 0.6} 150L${e * 62 + c * 0.6} 160L${e * 24 + c} 214L${c + e * 22} 168Z`, '#b24b34', INK, 4.6);
        const coSo = e => P(`M${e * 25 + c * 0.4} 107Q${e * 18 + c * 0.6} 130 ${c + e * 4} 152L${c + e * 26} 158L${e * 40 + c * 0.4} 124Z`, '#faf6ee', INK, 4.4);
        return { sau: P('M-30 112Q0 86 30 112L27 128Q0 112 -27 128Z', '#d9cfc0', INK, 5), g: A.mau, nen: s, co: ve(-1) + ve(1) + coSo(-1) + coSo(1) }; } }, A) },
    mu: {},
  };
})(typeof window !== 'undefined' ? window : globalThis);
