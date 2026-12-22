/*
 * soat.js — máy soát cảnh dựng bằng khung-song.js (biến SOAT). Nạp sau cùng, chỉ dùng khi soát.
 *   SOAT.chay({ ve: t => chuỗi SVG của cả khung, dur: giây, cat: [mốc cắt cảnh], fps: 30 }) → { loi: [...], canhBao: [...], khung }
 * Bắt: tên thế tay / tâm trạng / áo / mũ gõ sai, tay không chạm được điểm đích, tay nhảy hay lật trong một khung hình, đi ngang sai hướng thân,
 *      chào nhầm tay, phụ đề quá dài, nhân vật không bước được, thiếu chân, đứng hình, NaN, hình không chỉ phụ thuộc t.
 * Máy KHÔNG thấy: tay đè lên mặt hay chữ, sai lớp trước sau, cảnh xấu. Những thứ đó phải nhìn bảng khung bằng mắt.
 */
(function (root) {
  const NHAY = 52, LAT = 66, HUT = 14;   // động tác chủ kênh đã duyệt: cổ tay tối đa khoảng 38 đơn vị mỗi khung. Trong KS.dua cẳng tay có lúc chĩa về phía người xem nên góc trên hình đổi nhanh là bình thường, không tính
  const sach = s => s.replace(/\b(ks[a-z]+|dnb|[a-z]+)\d+(g?)(?=["')])/g, '$1$2');
  function chay({ ve, dur, cat = [], fps = 30 }) {
    const KS = root.KS, BT = root.BT, loi = new Map(), cb = new Map(), g = t => t.toFixed(2) + 's';
    const ghi = (M, k, t) => { const e = M.get(k); if (e) { e.n++; e.b = t; } else M.set(k, { a: t, b: t, n: 1 }); };
    let nguoi = [], truoc = null, dungTu = 0, svgCu = '', cu = KS.theoDoi;
    KS.theoDoi = (NV, o, tay) => nguoi.push({ NV, o, tay });
    const N = Math.max(1, Math.round(dur * fps));
    for (let i = 0; i < N; i++) {
      const t = i / fps; nguoi = []; let svg = '';
      try { svg = ve(t); } catch (e) { ghi(loi, 'code dừng: ' + e.message, t); truoc = null; continue; }
      if (/NaN|undefined|Infinity/.test(svg)) ghi(loi, 'có NaN hoặc undefined trong hình', t);
      for (const m of svg.matchAll(/<text[^>]*fill="#FFD93D"[^>]*>([^<]*)<\/text>/g)) if ([...m[1]].length > 26) ghi(loi, `phụ đề quá dài (${[...m[1]].length} chữ cái, tối đa 26 mỗi dòng): "${m[1]}"`, t);
      const s1 = sach(svg); if (i % 45 === 7) { const n0 = nguoi; nguoi = []; if (sach(ve(t)) !== s1) ghi(loi, 'vẽ lại cùng một t ra hình khác (dùng Math.random, Date hay biến nhớ?)', t); nguoi = n0; }
      if (s1 !== svgCu) { dungTu = t; svgCu = s1; } else if (t - dungTu > 2) ghi(cb, 'khung đứng yên quá 2 giây', t);
      const daCat = cat.some(c => c > t - 1 / fps && c <= t + 1e-6), khop = !daCat && truoc && truoc.length === nguoi.length && truoc.every((q, j) => q.NV.ten === nguoi[j].NV.ten);
      nguoi.forEach((q, j) => { const { NV, o, tay } = q, ten = `${NV.ten || 'nhân vật'} (#${j + 1})`;
        if (typeof o.tt === 'string' && !KS.TT[o.tt]) ghi(loi, `${ten}: không có tâm trạng '${o.tt}' (có: ${Object.keys(KS.TT).join(', ')})`, t);
        if (o.ao && !NV.ao[o.ao]) ghi(loi, `${ten}: không có áo '${o.ao}'`, t);
        if (o.mu && !(NV.mu || {})[o.mu]) ghi(loi, `${ten}: không có mũ '${o.mu}'`, t);
        if (o.t == null) ghi(cb, `${ten}: thiếu t nên không thở, không chớp mắt`, t);
        if (!o.chan && !o.cuaBan) ghi(cb, `${ten}: không có chân (chan: true), chỉ được khi có bàn che thật`, t);
        const A = NV.ao[o.ao || NV.aoMacDinh] || {};
        if (o.buoc && !A.quan) ghi(loi, `${ten}: bộ áo chưa khai quan và giay nên chân không bước, người sẽ trượt`, t);
        const h = o.ngang || 0; if (Math.abs(h) > 0.35) { if (h * o.than < 0.25) ghi(cb, `${ten}: đi ngang mà thân chưa xoay theo hướng đi (than khoảng ${h > 0 ? '' : '-'}0.7)`, t); if (h * (o.quay || 0) < -0.1) ghi(cb, `${ten}: đi một hướng, mặt nhìn hướng ngược lại`, t); }
        for (const [p, c] of [['T', o.tayT], ['P', o.tayP]]) { const X = tay[p], nh = `${ten} tay${p}`; if (!X || !c) continue;
          for (const d of c.tu ? [c.tu, c.den] : [c]) { if (typeof d !== 'object') continue;
            if (typeof d.kieu === 'string' && !BT.THE[d.kieu]) ghi(loi, `${nh}: không có thế tay '${d.kieu}' (có: ${Object.keys(BT.THE).join(', ')})`, t);
            if (d.cham && d.cham !== true && !['tro', 'giua', 'but', 'long'].includes(d.cham)) ghi(loi, `${nh}: cham '${d.cham}' không có (tro, giua, but, long)`, t);
            if (d.kieu === 'chao' && p === 'P') ghi(loi, `${nh}: chào phải bằng tay phải của nhân vật, tức tayT (phía trái hình)`, t);
            if (d.cham === 'but' && d.kieu !== 'but') ghi(loi, `${nh}: cham 'but' phải đi với kieu 'but'`, t); }
          if (X.dan > 1.18) ghi(loi, `${nh}: đích quá xa, cánh tay bị kéo dài ${Math.round(X.dan * 100 - 100)}%. Đưa đích lại gần vai hoặc dời người`, t);
          else if (X.lech > HUT) ghi(loi, `${nh}: với không tới đích, hụt ${Math.round(X.lech)} đơn vị. Đưa đích lại gần vai hoặc dời người`, t); }
        const a = o.tayT, b = o.tayP; if (a && b && !a.tu && !b.tu && !o.buoc && !o.cuaBan && a.kieu === b.kieu && Math.abs(a.x + b.x) < 8 && Math.abs(a.y - b.y) < 8) ghi(cb, `${ten}: hai tay đối xứng như gương, trông đơ`, t);
        if (khop) for (const p of ['T', 'P']) { const X = tay[p], Y = truoc[j].tay[p]; if (!X || !Y) continue; const d = Math.hypot(X.co[0] - Y.co[0], X.co[1] - Y.co[1]), r = Math.abs(((X.goc - Y.goc + 540) % 360) - 180);
          if (d > NHAY) ghi(loi, `${ten} tay${p}: cổ tay nhảy ${Math.round(d)} đơn vị trong một khung. Chuyển tay bằng KS.dua`, t);
          else if (r > LAT && !((p === 'T' ? o.tayT : o.tayP) || {}).tu) ghi(loi, `${ten} tay${p}: bàn tay lật ${Math.round(r)} độ trong một khung. Chuyển tay bằng KS.dua`, t); }
      });
      truoc = nguoi;
    }
    KS.theoDoi = cu;
    const xuat = M => [...M].map(([k, e]) => `${k}  [${g(e.a)}${e.n > 1 ? ' → ' + g(e.b) + ', ' + e.n + ' khung' : ''}]`);
    return { loi: xuat(loi), canhBao: xuat(cb), khung: N };
  }
  root.SOAT = { chay };
})(typeof window !== 'undefined' ? window : globalThis);
