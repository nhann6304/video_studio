// may-dung.js · dàn cảnh theo thời gian, thẻ kết, các hàm cho render.py (seek, hashAt, drawLast, setWarp, setParts)
const SCENES = [[0, sVinh], [1, sRuong], [2, sBBC], [3, sChim], [4, sBao], [5, sLoMat], [6, sTanTrao], [7, sGiap], [8, sDuKich],
  [9, sRung], [10, sSuoi1], [11, sSuoi2], [12, sPhong], [13, sMienNam], [14, sCom], [15, sNho], [16, sDem], [17, s3h], [18, sMat],
  [19, sDaiBang], [20, sToHuu], [21, sVieng], [22, sLinhCuu], [23, sVinhCon], [24, sKet]];
const sceneStart = j => j === 0 ? 0 : cs(SCENES[j][0]) + 0.08;   // đổi cảnh ngay sau khi câu trước dứt; mờ chồng 0,4 giây
const XF = 0.4;   // chuyển cảnh mờ chồng (crossfade) 0,4 giây, không cắt cụt
const seriesTag = (t) => { const k = pr(t, 0.2, 0.6) * (1 - pr(t, 3.0, 3.4)); if (k <= 0) return '';
  const s = 'NGÀY 8/100 · 100 NHÂN VẬT', w = mw(s, 34, F_SANS, false, 800) + 70;
  return G(R(540 - w / 2, 74, w, 84, 42, '#1B0F0B', 4, '#C9A45C', 'opacity="0.9"') + T(540, 129, s, 34, '#F2C84B'), '', op(k)); };
function frame(tReal) {
  const t = warp(tReal); NOW = t;
  let j = 0; for (let k = 0; k < SCENES.length; k++) if (t >= sceneStart(k)) j = k;
  let s = SCENES[j][1](t);
  if (j + 1 < SCENES.length) { const st = sceneStart(j + 1), k = pr(t, st - XF, st); if (k > 0) s += G(SCENES[j + 1][1](t), '', op(eio(k))); }
  s += `<rect width="${W}" height="${H}" fill="url(#vign)"/>`;
  s += bottomBand() + caption(t) + seriesTag(t);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${s}</svg>`;
}

// ---------- thẻ kết (mẫu tập Bốn đức) ----------
let INTRO = 0, CODA = 0, OUTRO = 5.2, SUBS_INTRO = [], SUBS_OUTRO = [];
const svgWrap = s => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${s}</svg>`;
const dip = (t, a, b, d = 0.3) => { let k = 0; if (t < a + d) k = 1 - pr(t, a, a + d); if (t > b - d) k = Math.max(k, pr(t, b - d, b)); return k > 0 ? R(0, 0, W, H, 0, '#000', 0, '', `opacity="${f3(k * 0.9)}"`) : ''; };
const outroScene = (t) => {
  let s = R(0, 0, W, H, 0, '#1B0F0B', 0) + dust(t, 40, 7);
  s += R(56, 56, W - 112, H - 112, 28, 'none', 6, '#C9A45C') + R(76, 76, W - 152, H - 152, 20, 'none', 2, '#8A6A3C');
  const k = eo(pr(t, 0.1, 0.7)), k2 = eo(pr(t, 0.35, 0.95));
  s += G(T(540, 350, 'BÀN LỊCH SỬ', 118, '#F2C84B', { font: F_SERIF }) + T(540, 418, '@banlichsu', 46, '#E9D9B5', { w: 600 }), `translate(0 ${f1(24 * (1 - k))})`, op(k));
  s += G(T(540, 505, '“Cánh chim bằng bay cao, vẫn cúi xuống cõng người.”', 38, '#E9D9B5', { font: F_SERIF, italic: true, w: 600 }) +
    T(540, 562, 'NGÀY 8/100 · NGUYỄN CHÍ THANH (1914 – 1967)', 30, '#C9A45C', { w: 800 }), '', op(k2));
  const wink = (t > 1.25 && t < 1.7) || (t > 3.9 && t < 4.35) || t > OUTRO - 0.7;
  const b = BLS.place(BLS.badge({ pose: 'wave', expr: wink ? 'wink' : 'happy', text: 'Mình là Nhân · Cảm ơn bạn!' }), { x: 0, y: 0, h: 790 });
  const pop = popS(t, 0.45, 0.45), sway = Math.sin(t * 3.2) * 3;
  if (pop > 0) s += G(b, `translate(540 1440) rotate(${sway.toFixed(2)} 0 -444) scale(${f3(pop)})`);
  s += subsAt(SUBS_OUTRO, t, 1600);
  return s + dip(t, 0, OUTRO + 1, 0.4);
};
function frameAll(T0) {
  NV.reset();
  const t = T0 - INTRO;
  if (t < DUR) return frame(t);
  return svgWrap(outroScene(t - DUR));
}
window.setParts = (o) => { INTRO = o.intro || 0; CODA = o.coda || 0; OUTRO = o.outro || OUTRO; SUBS_INTRO = o.subsIntro || []; SUBS_OUTRO = o.subsOutro || []; return true; };
const stage = document.getElementById('stage');
window.seek = t => { stage.innerHTML = frameAll(t); return true; };
window.getDur = () => INTRO + DUR + CODA + OUTRO;
window.setWarp = (pairs, dur) => { WARP = pairs; DUR = dur; return true; };
const cyrb53 = (str, seed = 0) => { let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed; for (let i = 0, ch; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36) + str.length.toString(36); };
let LAST = '';
window.hashAt = t => { LAST = frameAll(t); return cyrb53(LAST); };
window.drawLast = () => { stage.innerHTML = LAST; return true; };
window.preloadImages = () => Promise.all(['tai-nguyen/ban_do_sach.png'].map(src => new Promise(r => { const im = new Image(); im.onload = im.onerror = r; im.src = src; })));
const q = new URLSearchParams(location.search);
seek(parseFloat(q.get('t') || '3'));
if (q.get('play')) { const t0 = performance.now(); const loop = () => { const t = (performance.now() - t0) / 1000 % DUR; seek(t); requestAnimationFrame(loop); }; loop(); }
