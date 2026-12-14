/*
 * Ví dụ dựng nhân vật mới từ thư viện BLS mà KHÔNG sửa characters.js.
 * Nạp characters.js trước tệp này. Tạo biến toàn cục BLS_MOI.
 *
 * Công cụ:
 *   BLS_MOI.doiMau(svg, bang)        thay màu theo bảng [[màu cũ, màu mới], ...] (mã viết HOA, 6 số, như trong characters.js)
 *   BLS_MOI.layNhom(svg, lop)        lấy nguyên một nhóm <g class="lop"> (kể cả nhóm con lồng bên trong)
 *   BLS_MOI.thayNhom(svg, lop, moi)  thay nhóm đầu tiên có lớp đó bằng chuỗi SVG khác
 *   BLS_MOI.boNhom(svg, lop)         bỏ nhóm đầu tiên có lớp đó
 *
 * Hai mẫu đã dùng trong tập "Vị khách trên lầu" (gom từ video.html của tập, giữ nguyên màu và nét):
 *   BLS_MOI.ongRau(o)   "Ông Râu": áo sẫm, mũ vải, ria mép to. Dựng từ BLS.dan kind cong_nhan, đổi màu bằng RAU_COL.
 *   BLS_MOI.baoVe(o)    lính bảo vệ thời Việt Bắc: BLS.dan kind bo_doi đổi sang ka-ki nâu bằng LINH_COL,
 *                       giữ mũ nan lá ngụy trang của bo_doi.
 *   o nhận như BLS.dan: { expr, pose, light, prop }.
 *
 * Hai mẫu minh hoạ cách làm (CHƯA dùng trong tập nào, chưa được chủ kênh duyệt):
 *   BLS_MOI.minhHoa.canBo(o)    thân áo 4 túi của BLS.bac_ho + đầu của BLS.dan (bỏ nét nhận diện của Bác).
 *   BLS_MOI.minhHoa.ongGiao(o)  thân áo khoác của BLS.host đổi sang xanh than, tóc ngắn bạc (không còn giống người dẫn Nhân).
 *
 * Mọi hàm trả về chuỗi SVG theo đơn vị R như các hàm BLS. Đặt vào cảnh: BLS.place(svg, { x, y, h, flip }).
 * Trong video.html của tập, ongRauAt(x, y, h, o, rot) và baoVe(x, y, h, o) là hai hàm bọc sẵn BLS.place.
 */
(function (root) {
  'use strict';
  const BLS = root.BLS;
  if (!BLS) throw new Error('Cần nạp characters.js trước nhan-vat-moi.js');

  // ---------- công cụ ----------
  const doiMau = (svg, bang) => bang.reduce((s, [cu, moi]) => s.split(cu).join(moi), svg);
  // tìm [đầu, cuối] của nhóm <g class="lop">, đếm cả <g> lồng bên trong
  const timNhom = (svg, lop) => {
    const start = svg.indexOf(`<g class="${lop}"`);
    if (start < 0) return null;
    const re = /<g[\s>]|<\/g>/g;
    re.lastIndex = start;
    let sau = 0, m;
    while ((m = re.exec(svg))) {
      sau += m[0] === '</g>' ? -1 : 1;
      if (sau === 0) return [start, re.lastIndex];
    }
    return null;
  };
  const layNhom = (svg, lop) => { const r = timNhom(svg, lop); return r ? svg.slice(r[0], r[1]) : ''; };
  const thayNhom = (svg, lop, moi) => { const r = timNhom(svg, lop); return r ? svg.slice(0, r[0]) + moi + svg.slice(r[1]) : svg; };
  const boNhom = (svg, lop) => thayNhom(svg, lop, '');

  // ---------- Ông Râu (tập "Vị khách trên lầu") ----------
  // màu xanh công nhân -> nâu sẫm: áo, bóng áo, sáng áo, quần + mũ, vành mũ, đai mũ
  const RAU_COL = [['#3E5C7A', '#4A4038'], ['#2E4760', '#3A3029'], ['#557696', '#5E5248'], ['#34506B', '#3A332C'], ['#22344A', '#2A221C'], ['#2A3F55', '#352C25']];
  // ria mép to, đáy ria ở y = -2.88 (ngay trên miệng của BLS.dan, miệng ở y = -3.45 + 0.58 = -2.87)
  const RIA_RAU = '<path d="M-0.56,-2.96 Q-0.32,-3.14 0,-3.04 Q0.32,-3.14 0.56,-2.96 Q0.62,-2.8 0.46,-2.84 Q0.22,-2.94 0,-2.88 Q-0.22,-2.94 -0.46,-2.84 Q-0.62,-2.8 -0.56,-2.96 Z" fill="#2A1E16" stroke="#1E130D" stroke-width="0.045"/>';
  function ongRau(o = {}) {
    const s = BLS.dan(Object.assign({ kind: 'cong_nhan', pose: 'stand', expr: 'serious', prop: false }, o));
    return doiMau(s, RAU_COL) + RIA_RAU;
  }

  // ---------- bảo vệ thời Việt Bắc (tập "Vị khách trên lầu") ----------
  // màu xanh rêu bộ đội -> ka-ki nâu: áo, bóng áo, sáng áo, quần, xà cạp. Mũ nan lá ngụy trang giữ nguyên.
  const LINH_COL = [['#6F7A4C', '#7A6A48'], ['#56603A', '#5C4E34'], ['#8A9562', '#968660'], ['#5E6842', '#5C4E34'], ['#8E8A66', '#8A7A5A']];
  function baoVe(o = {}) {
    return doiMau(BLS.dan(Object.assign({ kind: 'bo_doi', pose: 'stand', expr: 'neutral', prop: false }, o)), LINH_COL);
  }

  // ---------- MINH HOẠ, chưa duyệt ----------
  // Cán bộ áo 4 túi: lấy thân BLS.bac_ho, thay CẢ nhóm head bằng đầu của BLS.dan (tóc, râu, ria của Bác đều nằm trong head).
  const CANBO_COL = [['#66654A', '#5E5A44'], ['#4F4E38', '#48452F'], ['#7D7B5C', '#77735A'], ['#3E3D2C', '#38352A']];
  function canBo(o = {}) {
    const than = BLS.bac_ho({ variant: 'tran', ao: 'oliu', pose: o.pose || 'behind' });
    const dau = layNhom(BLS.dan({ kind: o.dau || 'hoc_sinh', expr: o.expr || 'serious', light: o.light }), 'head');
    return doiMau(thayNhom(than, 'head', dau), CANBO_COL);
  }
  // Ông giáo: thân BLS.host đổi áo khoác sang xanh than, bỏ màu huy hiệu, thay tóc xoăn bằng tóc ngắn rồi đổi sang bạc.
  const GIAO_COL = [
    ['#8E3826', '#2F3B52'], ['#6E2618', '#232C3E'], ['#A6472F', '#3E4C66'], ['#B24B34', '#3A4862'], ['#C9654B', '#55647E'], ['#6A2516', '#1C2433'],
    ['#E3A436', '#3A4862'], ['#A3301F', '#2F3B52'], ['#E0B25A', '#8C93A0'],
    ['#231914', '#C9C6C0'], ['#33261F', '#DDDAD4'], ['#776A60', '#9C978F']
  ];
  function ongGiao(o = {}) {
    const pose = o.pose || 'explain';
    let s = BLS.host({ pose: pose === 'point' || pose === 'point_left' ? 'explain' : pose, expr: o.expr || 'smile', light: o.light });
    s = thayNhom(s, 'hair', layNhom(BLS.dan({ kind: 'hoc_sinh', light: o.light }), 'hair'));
    return doiMau(s, GIAO_COL);
  }

  root.BLS_MOI = { doiMau, layNhom, thayNhom, boNhom, ongRau, baoVe, RAU_COL, LINH_COL, RIA_RAU, minhHoa: { canBo, ongGiao } };
})(typeof window !== 'undefined' ? window : globalThis);
