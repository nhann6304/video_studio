/*
 * tay-truoc.js — tay phía trước theo đúng cấu trúc bản gốc nation-animated-chronicle (biến TAY_TRUOC).
 * Dùng chung cho mọi nhân vật nét mới (nguoi/*.js) khi tay với xuống bàn: viết, chỉ, đặt lên giấy.
 *
 * Cấu trúc bản gốc:
 *   1. Ống tay mọc từ PHÍA TRƯỚC vai (không từ đỉnh vai), đi xuống về phía người xem theo một đường cong nhẹ.
 *      Khuỷu bị che (thu ngắn phối cảnh). Ống tay to dần về phía cổ tay (gần ống kính hơn).
 *   2. Cổ tay áo là một bản vải riêng, màu sẫm hơn, có một sọc vàng và một cúc.
 *   3. Viền sơ mi trắng.
 *   4. Bàn tay to, nét mực dày, mặt dưới có mảng bóng.
 * TAY_TRUOC.ve({vai:[x,y], dich:[x,y], vai_rong, co_tay_rong, mau, mauToi, kieu:'viet'|'chi'|'dat', da})
 *   dich: điểm chạm (đầu ngón chỉ hoặc ngòi bút), toạ độ cùng hệ với nhân vật.
 */
(function (root) {
  const INK = '#20151e', GOLD = '#e6b15b';
  const f1 = v => (+v).toFixed(1);
  const P = (d, fill = 'none', st = INK, w = 4, ex = '') => `<path d="${d}" fill="${fill}"${st ? ` stroke="${st}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ''} ${ex}/>`;
  const E = (x, y, rx, ry, fill, st = null, w = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"${st ? ` stroke="${st}" stroke-width="${w}"` : ''}/>`;

  // bàn tay vẽ quanh gốc (0,0) = giữa cổ tay; trục +x hướng ra đầu ngón
  const BAN_TAY = {
    chi: da => P('M0 -26Q22 -32 40 -24L86 -16Q98 -12 96 -2Q94 6 84 6L54 6Q50 30 22 32Q2 32 0 14Z', da, INK, 5) +
      P('M8 22Q26 26 46 14L54 6Q50 30 22 32Q4 32 2 18Z', '#00000022', null) +
      P('M44 6Q52 16 46 26M30 10Q36 22 30 30', 'none', '#b07868', 3) + P('M4 -24Q8 -42 26 -40Q34 -34 28 -24', da, INK, 4.5),
    // nắm bút: nắm tay 0..50 theo trục cẳng tay; bút xuyên qua nắm, ngòi ló ra trước-dưới ở (60, 20), đuôi bút ngả về sau-trên
    viet: da => P('M-14 -46L60 20', 'none', INK, 12) + P('M-14 -46L60 20', 'none', '#2a2420', 7) + P('M50 11L60 20', 'none', '#e6b15b', 5) +
      P('M0 -24Q24 -32 42 -18Q54 -2 48 14Q36 28 14 28Q-2 26 0 10Z', da, INK, 5) +
      P('M6 22Q26 26 44 12Q38 28 16 30Q2 28 4 20Z', '#00000022', null) +
      P('M30 -22Q40 -14 42 -4M38 2Q44 8 42 16', 'none', '#b07868', 3) +
      P('M18 -24Q14 -40 28 -42Q38 -38 34 -22Z', da, INK, 4.5),
    dat: da => P('M0 -26Q30 -34 60 -26Q80 -20 82 -4Q80 12 60 14L20 18Q0 18 0 6Z', da, INK, 5) + P('M30 14L32 -20M46 12L48 -22M62 10L64 -18', 'none', '#b07868', 2.5),
  };

  function ve(o) {
    const [ax, ay] = o.vai, [tx, ty] = o.dich, kieu = o.kieu || 'chi', da = o.da || '#ffe6d6';
    const w0 = o.vai_rong || 44, w1 = o.co_tay_rong || 58;
    // hướng cẳng tay: từ vai tới điểm chạm, bàn tay dài khoảng 80
    let ux = tx - ax, uy = ty - ay; const L = Math.hypot(ux, uy); ux /= L; uy /= L;
    const cuff = 26, frill = 10, goc = cuff + frill + 2;
    const tip = { viet: [goc + 60, 20], chi: [goc + 94, -6], dat: [goc + 80, -4] }[kieu];   // điểm chạm trong hệ quay
    const cx = tx - (ux * tip[0] - uy * tip[1]), cy = ty - (uy * tip[0] + ux * tip[1]);       // đầu bản cổ tay áo
    // ống tay: cong nhẹ ra ngoài thân, to dần
    const nx = -uy, ny = ux, cong = o.cong ?? 26;
    const mx = (ax + cx) / 2 + nx * cong, my = (ay + cy) / 2 + ny * cong;
    const pts = [];
    for (let i = 0; i <= 20; i++) { const t = i / 20, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t;
      const x = a * ax + b * mx + c * cx, y = a * ay + b * my + c * cy;
      const dx = 2 * (1 - t) * (mx - ax) + 2 * t * (cx - mx), dy = 2 * (1 - t) * (my - ay) + 2 * t * (cy - my), l = Math.hypot(dx, dy) || 1;
      pts.push([x, y, -dy / l, dx / l, (w0 + (w1 - w0) * t) / 2]); }
    const trai = pts.map(([x, y, px, py, w]) => [x + px * w, y + py * w]), phai = pts.map(([x, y, px, py, w]) => [x - px * w, y - py * w]).reverse();
    const ong = 'M' + [...trai, ...phai].map(p => f1(p[0]) + ' ' + f1(p[1])).join(' L') + ' Z';
    // gốc tay: nắp tròn không viền nằm TRONG vai, để ống tay như mọc ra từ áo (không thành cục u)
    let s = P(ong, o.mau, INK, 5.5) + E(ax, ay, w0 * 0.5, w0 * 0.42, o.mau) + P(`M${f1(trai[0][0])} ${f1(trai[0][1])} Q${f1(ax - ux * 6)} ${f1(ay - uy * 6)} ${f1(phai[phai.length - 1][0])} ${f1(phai[phai.length - 1][1])}`, 'none', o.mauToi || '#00000040', 3, 'opacity="0.6"');
    // bóng mặt dưới ống tay (một nửa)
    const bong = 'M' + [...pts.map(([x, y]) => [x, y]), ...phai].map(p => f1(p[0]) + ' ' + f1(p[1])).join(' L') + ' Z';
    s += P(bong, o.mauToi || '#00000030', null, 0, 'opacity="0.32"');
    s += P('M' + trai.slice(3, 16).map(p => f1(p[0] + (-pts[0][2]) * 0) + ' ' + f1(p[1])).join(' L'), 'none', '#ffffff', 4, 'opacity="0.18"');
    // cổ tay áo, viền trắng, bàn tay: vẽ trong hệ quay theo hướng cẳng tay
    const ang = Math.atan2(uy, ux) * 57.2958;
    let k = '';
    k += P(`M0 ${-w1 / 2 - 2}h${cuff}v${w1 + 4}h${-cuff}Z`, o.mauToi || o.mau, INK, 5);            // bản cổ tay áo
    k += P(`M${cuff * 0.62} ${-w1 / 2 + 2}v${w1 - 4}`, 'none', o.soc || GOLD, 5);                    // sọc vàng
    k += E(cuff * 0.3, -w1 / 4, 5, 5, o.cuc || GOLD, INK, 2);                                          // cúc
    k += P(`M${cuff} ${-w1 / 2 + 4}h${frill}v${w1 - 8}h${-frill}Z`, '#f6f2ea', INK, 4);               // viền sơ mi
    k += `<g transform="translate(${goc} 0)">${BAN_TAY[kieu](da)}</g>`;
    s += `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(ang)})">${k}</g>`;
    return s;
  }
  root.TAY_TRUOC = { ve };
})(typeof window !== 'undefined' ? window : globalThis);
