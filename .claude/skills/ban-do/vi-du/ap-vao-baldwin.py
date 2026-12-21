import sys
p, outp = sys.argv[1], sys.argv[2]
s = open(p, encoding='utf-8').read()
def rep(a, b):
    global s
    assert a in s, a[:60]
    s = s.replace(a, b, 1)
rep('<script src="../../thu-vien-nhan-vat/nguoi.js"></script>', '<script src="../../thu-vien-nhan-vat/nguoi.js"></script>\n<script src="ban-do.js"></script>')
rep('const mapBase = (t, o = {}) => {', 'const mapBaseCu = (t, o = {}) => {')
rep('const arrowPath = (P0, k, col, w = 16) => {', 'const arrowPathCu = (P0, k, col, w = 16) => {')
NEW = r'''
// ---------- bản đồ bản mới: dựng bằng ban-do.js (BD) ----------
const COAST_E = BD.etchPts(COAST.map(([a, b]) => mxy(a, b)), 11, 0.22);
const LAND_D = BD.toD([...COAST_E, ...[[29.0, 29.3], [29.0, 38.7], [37.4, 38.7], [37.4, 29.3]].map(([a, b]) => mxy(a, b))]);
const CYP_D = BD.etch(CYPRUS.map(([a, b]) => mxy(a, b)), 5, 0.3);
const RIDGES = [[[34.7, 36.25], [34.2, 36.05], [33.6, 35.75], [33.3, 35.65]], [[33.8, 36.35], [33.4, 36.1]], [[32.6, 35.25], [32.0, 35.25], [31.5, 35.15], [31.1, 35.15]],
  [[37.15, 32.6], [37.0, 34.0], [37.1, 35.6], [37.3, 36.6]], [[29.6, 33.7], [29.0, 34.2]], [[30.8, 35.75], [30.0, 35.55], [29.3, 35.3]]].map(c => c.map(([a, b]) => mxy(a, b)));
const MCOL = { jer: '#EEDDB0', tri: '#DCCFAC', ant: '#D3C7A6', egy: '#BFCB92', dam: '#BFCB92', ale: '#CCBC9E', land: '#D8C9A2' };
const mapBase = (t, o = {}) => {
  const sal = o.sal == null ? 1 : o.sal, z = o.z || 1;
  let s = BD.defs() + BD.bien();
  const L = BD.dat(LAND_D, MCOL.land);
  s += L.duoi;
  let g = '';
  ['ale', 'tri', 'ant'].forEach(k => { g += BD.vung(poly(REG[k]), MCOL[k], { bien: false }); });
  const salCol = sal > 0.5 ? MCOL.egy : '#D9CDB0';
  g += BD.vung(poly(REG.egy), salCol, { bien: false }) + BD.vung(poly(REG.dam), salCol, { bien: false });
  if (sal > 0 && sal < 1) g += BD.vung(poly(REG.egy), '#AFC283', { k: sal, tu: mxy(30.05, 31.25), bien: false, ke: '#4E6A2A' }) + BD.vung(poly(REG.dam), '#AFC283', { k: sal, tu: mxy(33.51, 36.29), bien: false, ke: '#4E6A2A' });
  g += BD.vung(poly(REG.jer), MCOL.jer, { bien: false, ke: '#B08A2E', goc: -35 });
  if (o.hi === 'jer') g += `<path d="${poly(REG.jer)}" fill="#FFF1B8" opacity="${f3(0.35 + 0.25 * Math.sin(t * 4))}"/>`;
  g += BD.nuiBong(RIDGES, { ro: 110, a: 0.8 });
  ['jer', 'tri', 'ant', 'egy', 'dam', 'ale'].forEach(k => { g += P(poly(REG[k]), 'none', 4, '#5A4630', 'stroke-dasharray="13 9" opacity="0.8"'); });
  g += P(poly(REG.jer), 'none', 6, '#B08A2E');
  g += BD.rung([[...mxy(33.9, 35.9), 60, 30], [...mxy(32.9, 35.35), 40, 22], [...mxy(36.4, 36.3), 50, 30]], { co: 13 });
  g += BD.dayNui(RIDGES[0], { n: 5, co: 0.7, seed: 4 }) + BD.dayNui(RIDGES[3], { n: 9, co: 0.75, seed: 8 }) + BD.dayNui(RIDGES[4], { n: 3, co: 0.6, seed: 2 });
  s += `<g clip-path="url(#${L.clip})">${g}</g>` + L.tren;
  const C2 = BD.dat(CYP_D, '#D3C7A6'); s += C2.duoi + C2.tren;
  s += BD.ho(DEAD.map(([a, b]) => mxy(a, b)), 3) + BD.song([[32.88, 35.57], [32.7, 35.57], [32.4, 35.55], [32.0, 35.53], [31.76, 35.53]].map(([a, b]) => mxy(a, b)), 5) + BD.ho([[32.9, 35.55], [32.86, 35.64], [32.75, 35.66], [32.72, 35.58], [32.8, 35.53]].map(([a, b]) => mxy(a, b)), 7);
  s += BD.song([[29.0, 31.22], [30.1, 31.22], [30.6, 31.05], [31.45, 30.42]].map(([a, b]) => mxy(a, b)), 7, { seed: 5 }) + BD.song([[30.1, 31.22], [30.7, 31.4], [31.5, 31.82]].map(([a, b]) => mxy(a, b)), 5, { seed: 6 });
  const lab = (lat, lon, text, kieu = 'vung', ex = {}) => { const [x, y] = mxy(lat, lon); return BD.chu(text, x, y, kieu, Object.assign({ z }, ex)); };
  if (!o.minimal) s += lab(34.15, 31.7, 'Biển Địa Trung Hải', 'nuoc', { co: 36 }) + lab(35.1, 33.25, 'ĐẢO SÍP', 'vung', { co: 24 }) + lab(36.95, 32.4, 'TIỂU Á', 'vung', { co: 28 }) + lab(36.85, 37.6, 'ALEPPO', 'vung', { co: 26 });
  s += lab(29.9, 32.5, 'AI CẬP', 'vung', { co: 42, mau: '#2E4A20' }) + lab(33.2, 37.4, 'DAMASCUS', 'vung', { co: 36, mau: '#2E4A20' });
  s += lab(32.9, 33.25, 'VƯƠNG QUỐC', 'vung', { co: 28, mau: '#6A4A0C' }) + lab(32.67, 33.25, 'JERUSALEM', 'vung', { co: 32, mau: '#6A4A0C' }) + P(`M${mxy(32.6, 34.0).map(f1)} L${mxy(32.3, 34.95).map(f1)}`, 'none', 3, '#6A4A0C');
  if (!o.minimal) s += lab(34.55, 34.2, 'HẠT TRIPOLI', 'vung', { co: 24 });
  s += lab(35.75, 37.15, 'THÂN VƯƠNG QUỐC', 'vung', { co: 22 }) + lab(35.57, 37.15, 'ANTIOCH', 'vung', { co: 24 });
  s += lab(31.2, 35.85, 'Biển Chết', 'nuoc', { co: 20, neo: 'start' }) + lab(32.25, 35.68, 'sông Jordan', 'nuoc', { co: 20, neo: 'start' }) + lab(29.75, 31.55, 'sông Nile', 'nuoc', { co: 22, neo: 'start' });
  (o.cities || []).forEach((k, i) => { const [la, lo, nm] = CITY[k], [x, y] = mxy(la, lo), left = ['asc', 'gaza', 'ramla', 'mont'].includes(k);
    s += BD.ghim(x, y, 1, { z, mau: k === 'jer' ? '#E2B43A' : '#8A9AA8', thanhLuy: k === 'jer' || k === 'kerak' }) + BD.chu(nm, x + (left ? -22 : 22) / z, y + 9 / z, 'thanh', { z, neo: left ? 'end' : 'start', co: 26 }); });
  if (o.flagJ != null) { const [x, y] = mxy(31.78, 35.23); s += op(flagJ(x, y - 10, 0.36, t), o.flagJ); }
  return s;
};
const arrowPath = (P0, k, col, w = 16) => BD.muiTen(P0, k, { mau: col === SAL_COL ? BD.MAU_TEN.luc : BD.MAU_TEN.lam, w: w * 2.0, vien: col === SAL_COL ? '#24360F' : '#14243F' });
'''
rep('// ---------- cảnh (kịch bản bản 5) ----------', NEW + '\n// ---------- cảnh (kịch bản bản 5) ----------')
# giấy phủ cho cảnh bản đồ (trên bản đồ, dưới nhãn / chip)
rep("let s = zoomAt(m, cx, cy, z, SX, SY);", "let s = zoomAt(m, cx, cy, z, SX, SY) + BD.giay();")
rep("let s = zoomAt(m, 560, 700, 1.0 + 0.05 * pr(t, a, cs(21)), 560, 700);", "let s = zoomAt(m, 560, 700, 1.0 + 0.05 * pr(t, a, cs(21)), 560, 700) + BD.giay();")
# Ascalon: chữ giữ cỡ khi zoom 1.6, khối quân + trại + huy hiệu + dải năm
rep("let m = mapBase(t, { cities: ['jer', 'cairo'], minimal: true });", "let m = mapBase(t, { cities: ['jer', 'cairo'], minimal: true, z: 1.6 });")
rep("let s = zoomAt(m, cx0, cy0, Z, 540, 720) + nameTag('ASCALON', 1, f1(540 + (ax - cx0) * Z), f1(720 + (ay - cy0) * Z - 150), 30);",
r"""const march = smooth(a + 0.3, b, t), route = mp([[30.15, 31.5], [30.75, 32.7], [31.2, 33.7], [31.6, 34.42]]), Cq = BD.sample(route), qp = Cq.at(Cq.tot * Math.min(0.72, march)), qq = Cq.at(Math.max(0, Cq.tot * Math.min(0.72, march) - 30));
  m += BD.khoiQuan(qp[0], qp[1], { mau: ['#24360F', '#4E6A2A', '#A9C47A'], hang: 3, cot: 7, co: 1 / 1.6 * 0.85, goc: Math.atan2(qp[1] - qq[1], qp[0] - qq[0]) * 57.3 + 90, co_phe: '#C9A24A', t, seed: 4 });
  m += BD.khoiQuan(ax + 18, ay - 8, { mau: ['#14243F', '#2F4C86', '#9FBDE6'], hang: 2, cot: 3, co: 1 / 1.6 * 0.8, co_phe: '#F4F1EA', t, seed: 9 });
  if (kr > 0) m += op(BD.traiQuan(ax - 95, ay + 40, t, { co: 0.45 }) + BD.traiQuan(ax - 40, ay + 95, t, { co: 0.45, seed: 5 }), kr);
  let s = zoomAt(m, cx0, cy0, Z, 540, 720) + BD.giay() + nameTag('ASCALON', 1, f1(540 + (ax - cx0) * Z), f1(720 + (ay - cy0) * Z - 150), 30);
  s += BD.huyHieu(190, 1010, popS(t, a + 0.4, 0.45) * 0.78, saladin(t, 0, 215, 330), 'SALADIN', { nen: '#3E6E56', phu: 'SULTAN AI CẬP' });
  s += BD.huyHieu(890, 1010, popS(t, a + 0.9, 0.45) * 0.78, baldwin(t, 16, 0, 215, 320, { expr: 'determined' }), 'BALDWIN IV', { nen: '#2F4C86', phu: '16 TUỔI' });""")
rep("s += chip('1177 · 16 TUỔI', inOut(t, a + 0.1, cs(24)), 540, 150, 42);", "s += BD.giayNam(540, 160, 'NĂM 1177', inOut(t, a + 0.1, cs(24)));")
open(outp, 'w', encoding='utf-8').write(s)
print('ok')
