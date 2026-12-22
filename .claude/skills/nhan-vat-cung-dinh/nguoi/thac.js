/*
 * thac.js — liệt sĩ Nguyễn Văn Thạc (1952–1972), tác giả nhật ký "Mãi mãi tuổi hai mươi". Dùng khung-song.js (KS.ve(NV_THAC, {...})).
 * Theo ảnh chân dung in trong sách: mặt thon, tóc đen rất dày hất lên và lệch, một lọn nhọn rủ xuống trán (phía trái người xem),
 *   mắt sáng, mày đậm vừa, môi đầy, sơ mi cổ mở. Sơ mi xanh da trời theo lời kể của bà Phạm Thị Như Anh.
 * ao: 'sinh_vien' (sơ mi xanh da trời, tay xắn) | 'bo_doi' (quân phục xanh lá, tiết đỏ trên cổ áo như nhật ký 10/1971).  mu: 'coi' (mũ cối gắn sao)
 */
(function (root) {
  const than = (K, o, m) => {   // thân áo sơ mi / quân phục dùng chung phom
    const { P, E, LG, clip, INK, f1 } = K, F = K.ph(), c = o.than * 11, v = 138 - o.vai, L = o.L;
    const d = `M${-27 + c * 0.4} 115Q-52 ${v - 14} -71 ${v}Q-82 ${v + 14} -78 188L-66 272L-70 332Q0 344 70 332L66 272L78 188Q82 ${v + 14} 71 ${v}Q52 ${v - 14} ${27 + c * 0.4} 115L${c} 164Z`;
    const [dg, g] = LG(-L * 90, 300, L * 80, 110, m.toi, m.mau, m.sang);
    let s = '';
    let t = `<path d="M-200 60H200V400H-200ZM${L * 26 - 74} 60Q${L * 26 - 92} 190 ${L * 26 - 66} 400H${L * 26 + 90}V60Z" fill="${m.bong}" fill-rule="evenodd" opacity="${F ? 0 : 0.28}"/>`;
    t += P(`M${c} 164Q${c + 3} 250 ${c * 0.7} 342`, 'none', INK, 3.6) + (F ? '' : P(`M${c + 9} 172Q${c + 12} 250 ${c * 0.7 + 9} 340`, 'none', m.toi, 2.8, 'opacity="0.7"'));
    t += (F ? [196, 238, 312] : [190, 224, 258, 312]).map(y => E(c + 3 - (y - 160) * 0.01, y, 3.8, 3.8, m.cuc, INK, 1.8)).join('');
    if (!F) t += P('M-64 206Q-50 214 -40 236M60 200Q50 212 46 230M-62 262Q-44 268 -34 262M58 268Q44 274 36 268M-58 300Q-46 306 -40 322M54 302Q44 308 40 324', 'none', m.toi, 3.2, 'opacity="0.75"');
    s += dg + P(d, g, INK, 6.5) + clip(d, t);
    // cổ áo bẻ, hai cánh nhọn
    const co = e => P(`M${e * 27 + c * 0.4} 108Q${e * 20 + c * 0.6} 136 ${c + e * 5} 166L${c * 0.8 + e * 35} 170L${e * 52 + c * 0.4} 126Q${e * 42} 112 ${e * 27 + c * 0.4} 108Z`, m.co, INK, 5) + (F ? '' : P(`M${e * 33 + c * 0.4} 119Q${e * 28 + c * 0.6} 140 ${c + e * 15} 160`, 'none', m.toi, 2.6, 'opacity="0.55"'));
    return { sau: P('M-31 112Q0 86 31 112L28 128Q0 112 -28 128Z', m.toi, INK, 5), d, g, s, co: co(-1) + co(1), c, v };
  };
  const chan = (K, m, giay) => { const { P, INK, clip } = K, o = e => `M${e * 4} 316L${e * 68} 316Q${e * 70} 400 ${e * 58} 478H${e * 14}Q${e * 10} 400 ${e * 4} 340Z`;
    return [-1, 1].map(e => giay(e) + P(o(e), m.quan, INK, 6) + (K.ph() ? '' : clip(o(e), P(`M${e * 40} 330Q${e * 42} 410 ${e * 36} 474M${e * 20} 356Q${e * 32} 366 ${e * 46} 360M${e * 22} 452Q${e * 34} 458 ${e * 50} 452`, 'none', m.quanToi, 3.4) + P(e < 0 ? 'M-80 310H-48Q-46 400 -44 490H-80Z' : 'M0 310H24Q22 400 20 490H0Z', m.quanToi, null, 0, 'opacity="0.55"')))).join(''); };
  const dep = K => e => K.P(`M${e * 10} 484Q${e * 8} 504 ${e * 24} 505H${e * 66}Q${e * 72} 492 ${e * 58} 478H${e * 14}Z`, '#f4d3ba', K.INK, 5) + K.P(`M${e * 6} 499H${e * 72}V507Q${e * 40} 512 ${e * 6} 507Z`, '#2a2326', K.INK, 4) + K.P(`M${e * 18} 499Q${e * 34} 478 ${e * 56} 499M${e * 26} 485L${e * 50} 487`, 'none', '#2a2326', 6);
  const giayVai = K => e => K.P(`M${e * 8} 474H${e * 60}Q${e * 62} 486 ${e * 72} 494Q${e * 76} 508 ${e * 66} 510H${e * 10}Q${e * 4} 506 ${e * 8} 474Z`, '#5d6b45', K.INK, 5) + K.P(`M${e * 7} 502H${e * 73}`, 'none', '#2b2f22', 6) + K.P(`M${e * 26} 480L${e * 46} 484M${e * 26} 489L${e * 48} 492`, 'none', '#e8dfc4', 3);

  const SV = { mau: '#86bfe3', toi: '#4e86b4', sang: '#b9e0f4', bong: '#1f3a66', co: '#a4d2ee', cuc: '#fbf7ec', dai: 0.6 };
  const BD = { mau: '#6f8250', toi: '#46552f', sang: '#93a56c', bong: '#1c2a18', co: '#7f925d', cuc: '#c9b26a', dai: 0.93 };
  const quanXam = { quan: '#4a5468', quanToi: '#30384a' }, quanLinh = { quan: '#66784a', quanToi: '#435230' };

  // Hai bộ áo dùng lại được cho nhân vật khác (xem khuon/nhan-vat-mau.js). m = { mau, toi, sang, bong, co, cuc, dai }, q = { quan, quanToi }; dai: ống tay dài tới đâu (0.6 xắn, 0.93 dài)
  const soMi = (m, q, giay = dep) => Object.assign({ quan: q.quan, giay, chan: (K) => chan(K, q, giay(K)), than: (K, o) => { const b = than(K, o, m), { P, INK } = K, x = 34 + b.c * 0.6;
        const tui = P(`M${x - 17} 196H${x + 17}L${x + 15} 228Q${x} 236 ${x - 15} 228Z`, K.ph() ? m.mau : m.co, INK, 4) + P(`M${x - 17} 204H${x + 17}`, 'none', m.toi, 2.8) + P(`M${x + 6} 180V200`, 'none', INK, 9) + P(`M${x + 6} 181V199`, 'none', '#23324f', 5) + P(`M${x + 9} 184V196`, 'none', '#d9a94c', 2.4);
        return { sau: b.sau, g: b.g, nen: b.s + tui, co: b.co }; } }, m);
  const quanPhuc = (m, q, giay = giayVai) => Object.assign({ quan: q.quan, giay, chan: (K) => chan(K, q, giay(K)), than: (K, o) => { const b = than(K, o, m), { P, E, INK } = K, c = b.c;
        const tui = e => { const x = e * 38 + c * 0.6; return P(`M${x - 18} 194H${x + 18}V226Q${x} 234 ${x - 18} 226Z`, m.mau, INK, 4) + P(`M${x - 20} 190H${x + 20}V202L${x} 211L${x - 20} 202Z`, m.co, INK, 4) + E(x, 203, 3.4, 3.4, m.cuc, INK, 1.6); };
        const tiet = e => P(`M${c * 0.7 + e * 17} 158L${c * 0.7 + e * 33} 160L${c * 0.5 + e * 44} 133L${c * 0.6 + e * 31} 129Z`, '#c8322c', INK, 3.4) + E(c * 0.6 + e * 31, 146, 3.4, 3.4, '#f2c84b', null);
        const dai = P('M-68 268Q0 282 68 268L69 291Q0 305 -69 291Z', '#6b4526', INK, 5) + P('M-62 275Q0 288 62 275', 'none', '#97683c', 3) + P(`M${c - 15} 271H${c + 15}V303H${c - 15}Z`, '#d9b55a', INK, 4) + P(`M${c - 7} 279H${c + 7}V295H${c - 7}Z`, '#6b4526', INK, 2.6);
        return { sau: b.sau, g: b.g, nen: b.s + tui(-1) + tui(1) + dai, co: b.co + tiet(-1) + tiet(1) }; } }, m);
  root.AO_MAU = Object.assign(root.AO_MAU || {}, { soMi, quanPhuc, dep, giayVai });

  root.NV_THAC = {
    ten: 'Nguyễn Văn Thạc', lech: 0.4,
    da: ['#dea488', '#f8dac2', '#fff2e4'], bong: '#93485a', netDa: '#b8715e', maHong: 0.9,
    ham: 0.14, cam: 2, mat: { x: 31, y: 9, rx: 11, ry: 15.6 }, may: { y: -18, x0: 14, x1: 49, day: 10, vong: -1 }, mieng: [0, 57, 19],
    toc: { mau: '#2a2126', toi: '#120d12', sang: '#4b3d44', anh: '#8d7f8a',
      chom: [[-90, 14], [-103, -16], [-112, -56], [-104, -98], [-78, -128], [-40, -146], [6, -148], [48, -140], [84, -118], [103, -80], [103, -36], [92, 6], [66, 40], [0, 60], [-66, 40]],
      chan: 'M-87 20Q-84 4 -80 -6Q-80 -26 -66 -38Q-58 -46 -46 -47Q-42 -31 -22 -22Q-28 -37 -19 -49Q14 -62 46 -54Q66 -46 72 -28Q80 -16 81 -4Q85 8 87 20',
      soi: ['M-42 -52Q-44 -88 -8 -116', 'M-20 -54Q-6 -92 38 -108', 'M-60 -48Q-78 -80 -56 -112', 'M8 -62Q34 -86 66 -84', 'M-34 -40Q-38 -54 -34 -66', 'M40 -58Q62 -66 78 -52'],
      bong: 'M-52 -92Q6 -136 74 -78Q8 -112 -52 -92Z' },
    tocMu: { mau: '#2a2126', toi: '#120d12', sang: '#4b3d44', anh: '#8d7f8a',
      chom: [[-90, 14], [-97, -14], [-94, -50], [-70, -78], [0, -90], [70, -78], [94, -50], [97, -14], [90, 14], [66, 40], [0, 60], [-66, 40]],
      chan: 'M-87 20Q-84 4 -80 -8Q-78 -26 -64 -40Q-42 -52 -34 -46Q-32 -34 -18 -28Q-22 -40 -14 -48Q20 -58 52 -50Q72 -38 78 -8Q84 4 87 20', soi: [] },
    daTay: '#fbe6d4', dang: { vai: 60, co: 23, tay: [86, 74], ong: [46, 37, 30], ban: 1 },
    aoMacDinh: 'sinh_vien',
    ao: {
      sinh_vien: soMi(SV, quanXam),
      bo_doi: quanPhuc(BD, quanLinh),
    },
    mu: { coi: {
      bong: 'M-100 -70L100 -70L96 -26Q0 -12 -96 -26Z',
      ve(C, K, L) { const { P, E, G, LG, clip, INK, f1, muot } = K, n = 22, ngoai = [], trong = [];
        for (let i = 0; i <= n; i++) { const a = Math.PI * (1 - i / n) + Math.asin(C.sy), x = Math.cos(a), z = Math.sin(a); ngoai.push(C.p(x * 128, -34, z * 128)); trong.push(C.p(x * 101, -56, z * 101)); }
        const T = C.p(0, -154, -4), a = trong[0], b = trong[n], M = trong[n / 2];
        const vom = `M${f1(a[0])} ${f1(a[1])}C${f1(a[0] - 2)} ${f1(a[1] - 62)} ${f1(T[0] - 66)} ${f1(T[1])} ${f1(T[0])} ${f1(T[1])}C${f1(T[0] + 66)} ${f1(T[1])} ${f1(b[0] + 2)} ${f1(b[1] - 62)} ${f1(b[0])} ${f1(b[1])}` + trong.slice().reverse().map(q => 'L' + f1(q[0]) + ' ' + f1(q[1])).join('') + 'Z';
        const vanh = 'M' + ngoai.map(q => f1(q[0]) + ' ' + f1(q[1])).join('L') + 'L' + trong.slice().reverse().map(q => f1(q[0]) + ' ' + f1(q[1])).join('L') + 'Z';
        const [d1, g1] = LG(-L * 90, -50, L * 60, -150, '#4b5a34', '#7d8f5a', '#a8b87e'), [d2, g2] = LG(-L * 110, 0, L * 110, -40, '#46552f', '#74864f', '#9aab70');
        let s = d1 + d2 + P(vom, g1, INK, 6.5);
        const vong = dy => 'M' + trong.map(q => f1(q[0]) + ' ' + f1(q[1] - dy)).join('L');
        s += clip(vom, `<path d="M-220 -240H220V40H-220ZM${L * 26 - 100} 40Q${L * 26 - 112} -130 ${L * 20} -170Q${L * 26 + 120} -130 ${L * 26 + 110} 40Z" fill="#1c2a18" fill-rule="evenodd" opacity="${K.ph() ? 0 : 0.3}"/>` + P(vong(8), 'none', '#4b5a34', 16) + P(vong(17), 'none', INK, 3) + (K.ph() ? '' : P(`M${f1(T[0] + L * 20)} ${f1(T[1] + 16)}Q${f1(T[0] + L * 56)} ${f1(T[1] + 26)} ${f1(T[0] + L * 70)} ${f1(T[1] + 58)}`, 'none', '#d3dcae', 6, 'opacity="0.6"')));
        const ng = ngoai[n >> 1][1] < trong[n >> 1][1] + 9;   // ngẩng nhiều: thấy mặt dưới vành
        s += P(vanh, ng ? '#5a6b3e' : g2, INK, 6.5) + (K.ph() ? '' : clip(vanh, P('M' + ngoai.map(q => f1(q[0]) + ' ' + f1(q[1] - 7)).join('L'), 'none', '#4b5a34', 3.4) + `<rect x="${L > 0 ? -220 : 60}" y="-160" width="160" height="240" fill="#1c2a18" opacity="0.22"/>`));
        // quân hiệu: sao vàng trên nền đỏ
        const q = C.p(0, -96, 97), k = Math.max(0.2, q[2] / 100), sao = [...Array(10)].map((_, i) => { const r = i % 2 ? 4.4 : 10.4, a = -Math.PI / 2 + i * Math.PI / 5; return f1(Math.cos(a) * r) + ' ' + f1(Math.sin(a) * r); }).join('L');
        if (q[2] > 10) s += G(E(0, 0, 16, 16, '#d9b55a', INK, 3.6) + E(0, 0, 12.4, 12.4, '#c62a26') + P('M' + sao + 'Z', '#ffd84d', null), `translate(${f1(q[0])} ${f1(q[1])}) scale(${f1(k * 10) / 10} 1)`);
        return s; } } },
  };
})(typeof window !== 'undefined' ? window : globalThis);
