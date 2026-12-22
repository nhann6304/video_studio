/*
 * sinh-vien.js — bốn sinh viên vô danh cho cảnh đông người (mặt, tóc, da khác nhau). Nạp sau thac.js.
 *   SINH_VIEN[0..3] dùng như NV: KS.ve(SINH_VIEN[1], {...}), mặc 'sinh_vien' hoặc 'bo_doi'
 *   SV_DOI_AO(svg, SV_AO[1..3]) đổi màu áo sinh viên (trắng ngà, xanh lá nhạt, vàng đất); SV_AO[0] giữ áo xanh da trời
 */
(function (root) {
  const NV_THAC = root.NV_THAC;
  const NGAN = { mau: '#241c1e', toi: '#120d12', sang: '#4b3d44', anh: '#8d7f8a',
    chom: [[-88, 14], [-99, -18], [-101, -56], [-88, -94], [-56, -122], [0, -130], [56, -122], [88, -94], [101, -56], [99, -18], [88, 14], [66, 40], [0, 60], [-66, 40]],
    chan: 'M-87 20Q-84 2 -80 -14Q-78 -36 -60 -50Q-20 -66 20 -58Q58 -56 74 -34Q80 -16 82 -4Q85 8 87 20', soi: ['M-50 -62Q-40 -92 -8 -106', 'M-14 -68Q8 -96 44 -98', 'M36 -62Q56 -72 72 -56'] };
  const LECH = Object.assign({}, NGAN, { mau: '#2c211d',
    chom: [[-88, 14], [-100, -16], [-106, -58], [-94, -102], [-58, -132], [-4, -142], [52, -134], [90, -104], [103, -60], [100, -18], [88, 14], [66, 40], [0, 60], [-66, 40]],
    chan: 'M-87 20Q-84 2 -80 -10Q-76 -38 -52 -58Q-46 -66 -40 -70Q0 -36 44 -34Q66 -32 76 -20Q82 -10 83 0Q85 10 87 20', soi: ['M-40 -72Q-10 -112 40 -104', 'M-34 -66Q10 -84 74 -58', 'M-48 -66Q-74 -84 -80 -50'] });
  const lopSV = [[NGAN, { ham: .3, cam: 4, may: [-17, 12, 0], mieng: 21, da: 1 }], [LECH, { ham: .05, cam: 0, may: [-20, 8, 1], mieng: 18 }], [NGAN, { ham: .18, cam: 3, may: [-19, 11, -1], mieng: 20 }], [LECH, { ham: .26, cam: 1, may: [-17, 9, 0], mieng: 22, da: 1 }]].map(([toc, o]) => Object.assign({}, NV_THAC, { ten: 'Sinh viên', lech: .2, toc, tocMu: Object.assign({}, NV_THAC.tocMu, { mau: toc.mau }), ham: o.ham, cam: o.cam, may: { y: o.may[0], x0: 14, x1: 48, day: o.may[1], vong: o.may[2] }, mieng: [0, 57, o.mieng] }, o.da ? { da: ['#c98d6c', '#eec7a6', '#fbe6d0'], daTay: '#f0cdae' } : {}));
  const AO = [null, ['#ece4cf', '#a89c80', '#faf5e6', '#f6f0df'], ['#a9b8a0', '#6d7d66', '#c8d4c0', '#bccab4'], ['#cbb48c', '#8f7a56', '#e0cda8', '#dac59e']];
  const doiAo = (s, a) => a ? s.replaceAll('#86bfe3', a[0]).replaceAll('#4e86b4', a[1]).replaceAll('#b9e0f4', a[2]).replaceAll('#a4d2ee', a[3]) : s;
  root.SINH_VIEN = lopSV; root.SV_AO = AO; root.SV_DOI_AO = doiAo;
})(typeof window !== 'undefined' ? window : globalThis);
