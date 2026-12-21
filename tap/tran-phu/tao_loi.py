"""Sinh từ MỘT nguồn (LOI bên dưới, kịch bản nháp 3 đã duyệt 21/12/2026):
  - loi-nhan-elevenlabs.txt : lời dán vào ElevenLabs (giọng Giang), số đọc thành chữ, có thẻ cảm xúc
  - mảng CAP + CANH_O trong video.html (mốc ƯỚC TÍNH; có giọng thật thì render.py --giong dãn theo tệp)

  python3 tao_loi.py
"""
import pathlib, re

HERE = pathlib.Path(__file__).resolve().parent
NHIP = 4.4      # âm tiết/giây (như tập Bốn đức; Giang ở Baldwin ≈ 16,9 ký tự/giây)
NGHI = 0.45     # nghỉ giữa hai câu
BAT_DAU = 0.3

# (số cảnh KB3 bắt đầu ở câu này hoặc None, thẻ cảm xúc hoặc None, chữ phụ đề)
LOI = [
    (0, 'curious', 'Tổng Bí thư đầu tiên của Đảng Cộng sản Việt Nam là ai?'),
    (None, None, 'Nhiều bạn sẽ trả lời ngay: Bác Hồ.'),
    (1, 'storytelling', 'Bác là người sáng lập Đảng.'),
    (None, None, 'Còn Tổng Bí thư đầu tiên là một người khác.'),
    (None, 'serious', 'Khi nhận trọng trách ấy, ông mới hai mươi sáu tuổi.'),
    (2, 'serious', 'Và chưa đầy sáu tháng sau, ông đã nằm trong nhà tù của thực dân Pháp.'),
    (3, 'storytelling', 'Người thanh niên ấy tên là Trần Phú.'),
    (4, None, 'Ông sinh năm 1904 ở Phú Yên, quê gốc Đức Thọ, Hà Tĩnh.'),
    (5, 'sad', 'Tuổi thơ của ông bắt đầu bằng mất mát.'),
    (None, None, 'Năm ông lên bốn, cha ông, một vị tri huyện, mất ngay tại công đường,'),
    (None, None, 'vì không chịu nổi sự chèn ép của viên công sứ Pháp.'),
    (6, None, 'Hai năm sau, mẹ ông cũng qua đời.'),
    (None, None, 'Cậu bé mồ côi được người thân cưu mang, nuôi cho ăn học.'),
    (7, 'storytelling', 'Không cha, không mẹ, cậu vẫn học giỏi.'),
    (None, None, 'Mười tám tuổi, cậu đỗ đầu kỳ thi Thành chung, rồi về Vinh làm thầy giáo.'),
    (8, 'serious', 'Nhưng đứng trên bục giảng, ông không yên lòng khi nước nhà còn trong tay thực dân.'),
    (None, None, 'Năm 1925, ông cùng bạn bè lập một hội yêu nước.'),
    (9, 'storytelling', 'Năm 1927, Nguyễn Ái Quốc cử ông sang Liên Xô,'),
    (None, None, 'học ở Trường Đại học Phương Đông.'),
    (10, None, 'Tháng 4 năm 1930, ông trở về.'),
    (None, None, 'Trong một căn nhà nhỏ ở Hà Nội, ông ngồi viết Luận cương chính trị.'),
    (11, 'serious', 'Văn kiện ấy chỉ rõ: phải đánh đổ đế quốc và phong kiến,'),
    (None, None, 'giành độc lập cho dân tộc, trả ruộng đất về tay người cày.'),
    (12, None, 'Tháng 10 năm 1930, tại Hương Cảng, ông được bầu làm Tổng Bí thư.'),
    (13, 'serious', 'Nhưng những ngày ấy không kéo dài.'),
    (14, 'curious', 'Vì sao ông bị bắt?'),
    (None, 'serious', 'Vì có kẻ phản bội.'),
    (None, None, 'Ngày 18 tháng 4 năm 1931, mật thám Pháp ập vào ngôi nhà số 66 ở Sài Gòn.'),
    (15, None, 'Trước viên bồi thẩm, ông không hề nao núng.'),
    (None, None, 'Ông nói thẳng: “Với ta, các người đừng giở cái trò hề ấy ra.”'),
    (16, 'serious', 'Chúng dùng nhục hình, ngày này qua ngày khác,'),
    (None, None, 'hành hạ cả đôi chân ông.'),
    (17, 'serious', 'Nhưng đến cuối cùng, chúng không moi được một lời khai.'),
    (18, 'serious', 'Bốn tháng rưỡi trong Khám Lớn, thân thể ông kiệt dần,'),
    (None, 'serious', 'nhưng ông chưa một lần cúi đầu.'),
    (19, 'serious', 'Những ngày cuối, ông dặn các bạn tù:'),
    (None, 'serious', '“Trước sau tôi chỉ mong anh chị em hãy giữ vững chí khí chiến đấu.”'),
    (20, 'sad', 'Ngày 6 tháng 9 năm 1931, ông trút hơi thở cuối cùng tại nhà thương Chợ Quán.'),
    (None, None, 'Năm ấy, ông mới hai mươi bảy tuổi.'),
    (21, 'warmly', 'Gần bảy mươi năm sau, ông mới được về với quê hương Hà Tĩnh.'),
    (None, None, 'Trước mộ ông, người ta khắc đúng lời dặn ấy.'),
    (22, 'storytelling', 'Trong Khám Lớn, các bạn tù đã làm thơ khóc ông:'),
    (None, 'serious', '“Thân anh tuy thác, gương còn rạng.”'),
    (23, 'storytelling', 'Ba mươi năm sau, nhà thơ Tố Hữu viết:'),
    (None, 'warmly', '“Những hồn Trần Phú vô danh, sóng xanh biển cả, cây xanh núi ngàn.”'),
    (24, None, 'Từ đó, Trần Phú không chỉ là tên một người,'),
    (None, None, 'mà còn là cách gọi những người đã hy sinh, không ai biết tên.'),
    (25, 'serious', 'Hai mươi sáu tuổi, nhiều người còn đang loay hoay tìm hướng đi.'),
    (None, None, 'Ông đã chọn con đường giành độc lập cho dân tộc, và đi đến cùng.'),
    (26, None, 'Ông không được chọn hoàn cảnh: mồ côi từ nhỏ, tù đày khi còn rất trẻ.'),
    (None, None, 'Nhưng đứng thẳng hay cúi đầu, là điều ông tự chọn.'),
    (None, 'warmly', 'Và bạn cũng vậy.'),
    (27, 'serious', 'Lý tưởng không đo bằng lời nói lúc thuận lợi,'),
    (None, None, 'mà bằng điều ta giữ được lúc khó khăn nhất.'),
    (28, 'warmly', 'Còn bạn, tuổi trẻ hôm nay cần giữ vững điều gì nhất?'),
    (None, None, 'Để lại bình luận, và theo dõi Bàn Lịch Sử nhé!'),
]

SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín']
THANG = {'4': 'tư'}


def hai_so(n, le=False):
    c, d = divmod(n, 10)
    if c == 0: return ('linh ' if le else '') + SO[d]
    if c == 1: s = 'mười'
    else: s = SO[c] + ' mươi'
    if d == 0: return s
    if d == 1 and c > 1: return s + ' mốt'
    if d == 5: return s + ' lăm'
    return s + ' ' + SO[d]


def doc_so(n):
    if n < 100: return hai_so(n)
    if n < 1000:
        t, r = divmod(n, 100); return SO[t] + ' trăm' + ('' if r == 0 else ' ' + hai_so(r, le=True))
    k, r = divmod(n, 1000)
    return SO[k] + ' nghìn' + ('' if r == 0 else ' ' + (doc_so(r) if r >= 100 else 'không trăm ' + hai_so(r, le=True)))


def noi(s):
    s = re.sub(r'[Tt]háng (\d+)', lambda m: m.group(0)[0] + 'háng ' + THANG.get(m.group(1), doc_so(int(m.group(1)))), s)
    return re.sub(r'\d+', lambda m: doc_so(int(m.group(0))), s).replace('“', '"').replace('”', '"')


def am_tiet(s): return len(re.findall(r'\w+', noi(s)))


cap, canh, t = [], {}, BAT_DAU
for c, _, chu in LOI:
    if c is not None: canh[c] = len(cap)
    d = am_tiet(chu) / NHIP
    cap.append((round(t, 2), round(t + d, 2), chu)); t += d + NGHI
assert sorted(canh) == list(range(29)), sorted(canh)

# ---------- có giọng thật: lấy mốc từng câu từ tệp giọng (tìm khoảng lặng, quy hoạch động) ----------
GIONG = HERE / 'giong' / 'loi-nhan.mp3'


def khop_giong(path, w):
    import subprocess, numpy as np
    sr = 16000
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    y = np.frombuffer(raw, dtype=np.float32)
    hop = int(sr * 0.02); n = len(y) // hop
    db = 20 * np.log10(np.sqrt((y[:n * hop].reshape(n, hop) ** 2).mean(1)) + 1e-9)
    voiced = db > np.percentile(db, 95) - 32
    idx = np.where(voiced)[0]
    t0, t1 = idx[0] * 0.02, (idx[-1] + 1) * 0.02
    gaps, run = [], None                                    # khoảng lặng >= 0,18 s
    for i in range(idx[0], idx[-1] + 1):
        if not voiced[i] and run is None: run = i
        if voiced[i] and run is not None:
            if (i - run) * 0.02 >= 0.18: gaps.append((run * 0.02, i * 0.02))
            run = None
    w = np.array(w, dtype=float)
    # thời lượng nói thực (trừ khoảng lặng) chia theo số âm tiết; vị trí dự kiến = mốc nói tích luỹ
    speech = (t1 - t0) - sum(b - a for a, b in gaps)
    rate = speech / w.sum()
    def pos_of(k):                                          # thời điểm sau k giây nói thực
        t, left = t0, k
        for a, b in gaps:
            if a - t >= left: return t + left
            left -= a - t; t = b
        return t + left
    cumw = np.cumsum(w)
    exps = [pos_of(cumw[k] * rate) for k in range(len(w) - 1)]
    opts = [[g for g in gaps if abs((g[0] + g[1]) / 2 - e) < 5.0] + [(e, e)] for e in exps]
    best = [{} for _ in exps]
    cost = lambda g, e: abs((g[0] + g[1]) / 2 - e) - 2.0 * (g[1] - g[0]) + (3.0 if g[1] == g[0] else 0)
    for j, g in enumerate(opts[0]): best[0][j] = (cost(g, exps[0]), None)
    for k in range(1, len(exps)):
        for j, g in enumerate(opts[k]):
            c = [(v[0] + cost(g, exps[k]), i) for i, v in best[k - 1].items() if opts[k - 1][i][1] + 0.3 <= g[0]]
            if c: best[k][j] = min(c)
    k = len(exps) - 1; j = min(best[k], key=lambda i: best[k][i][0]); cuts = []
    while k >= 0:
        cuts.append(opts[k][j]); j = best[k][j][1]; k -= 1
    cuts = cuts[::-1]
    starts = [t0] + [b for a, b in cuts]
    ends = [a for a, b in cuts] + [t1]
    return list(zip(starts, ends)), gaps


def khop_tu(tu_json, caps):
    """Mốc từng câu từ mốc từng chữ (faster-whisper): bỏ dấu rồi so khớp dãy chữ kịch bản với dãy chữ nhận dạng."""
    import json, difflib, unicodedata
    def chuan(w):
        w = unicodedata.normalize('NFD', w.lower().replace('đ', 'd'))
        return ''.join(c for c in w if unicodedata.category(c) != 'Mn' and c.isalnum())
    words = json.loads(tu_json.read_text(encoding='utf-8'))
    asr, src = [], []
    for j, w in enumerate(words):
        for tok in noi(w[2]).split():
            k = chuan(tok)
            if k: asr.append(k); src.append(j)
    scr, owner = [], []
    for i, c in enumerate(caps):
        for tok in noi(c).split():
            k = chuan(tok)
            if k: scr.append(k); owner.append(i)
    hit = {}
    for a, b, n in difflib.SequenceMatcher(None, scr, asr, autojunk=False).get_matching_blocks():
        for k in range(n): hit[a + k] = b + k
    st, en, khop_duoc = [], [], []
    for i in range(len(caps)):
        idx = [j for j in range(len(scr)) if owner[j] == i and j in hit]
        tong = sum(1 for o in owner if o == i)
        khop_duoc.append((len(idx), tong))
        if idx: st.append(words[src[hit[idx[0]]]][0]); en.append(words[src[hit[idx[-1]]]][1])
        else: st.append(None); en.append(None)
    for i in range(len(caps)):                             # câu không khớp chữ nào: chia đều khoảng giữa hai câu bên cạnh
        if st[i] is None:
            a = en[i - 1] if i and en[i - 1] is not None else 0.0
            j = next((k for k in range(i + 1, len(caps)) if st[k] is not None), None)
            b = st[j] if j is not None else words[-1][1]
            step = (b - a) / max(1, (j if j is not None else len(caps)) - i)
            st[i], en[i] = a + 0.05, a + step - 0.05
    for i in range(1, len(caps)):
        st[i] = max(st[i], en[i - 1] + 0.02); en[i] = max(en[i], st[i] + 0.3)
    return list(zip(st, en)), khop_duoc


TU = HERE / 'giong' / 'loi-nhan-tu.json'
if GIONG.exists():
    if TU.exists():
        seg, kd = khop_tu(TU, [chu for _, _, chu in LOI])
    else:
        seg, gaps = khop_giong(GIONG, [am_tiet(chu) for _, _, chu in LOI]); kd = [(0, 0)] * len(LOI)
    cap = [(round(BAT_DAU + a, 2), round(BAT_DAU + b, 2), chu) for (a, b), (_, _, chu) in zip(seg, LOI)]
    (HERE / 'giong' / 'moc-cau.txt').write_text(
        '\n'.join(f'{a:7.2f} {b:7.2f} {am_tiet(c) / max(0.1, b - a):5.2f} ât/s  {k[0]:2d}/{k[1]:2d}  {c}' for (a, b, c), k in zip(cap, kd)), encoding='utf-8')

khoi = ' '.join((f'[{tag}] ' if tag else '') + noi(chu) for _, tag, chu in LOI)
# nhấn nhá chỉ cho giọng đọc (phụ đề giữ nguyên): ngắt "…" ở chỗ cần lắng, đọc tên Pháp theo âm Việt
NHAN = [
    ('là ai? Nhiều bạn', 'là ai? … Nhiều bạn'),
    ('là một người khác.', 'là một người khác…'),
    ('Và chưa đầy sáu tháng sau,', 'Và chưa đầy sáu tháng sau…'),
    ('bắt đầu bằng mất mát.', 'bắt đầu… bằng mất mát.'),
    ('Hai năm sau, mẹ ông', 'Hai năm sau… mẹ ông'),
    ('Không cha, không mẹ, cậu vẫn', 'Không cha… không mẹ… cậu vẫn'),
    ('Vì có kẻ phản bội.', 'Vì có kẻ… phản bội.'),
    ('ngày này qua ngày khác, hành hạ', 'ngày này qua ngày khác… hành hạ'),
    ('Bốn tháng rưỡi trong Khám Lớn, thân thể ông kiệt dần,', 'Bốn tháng rưỡi trong Khám Lớn… thân thể ông kiệt dần,'),
    ('Năm ấy, ông mới', 'Năm ấy… ông mới'),
    ('Trước mộ ông, người ta', 'Trước mộ ông… người ta'),
    ('vô danh, sóng xanh', 'vô danh… sóng xanh'),
    ('cho dân tộc, và đi đến cùng.', 'cho dân tộc… và đi đến cùng.'),
    ('Nhưng đứng thẳng hay cúi đầu, là điều', 'Nhưng đứng thẳng, hay cúi đầu… là điều'),
    ('điều ta giữ được lúc khó khăn nhất', 'điều ta giữ được… lúc khó khăn nhất'),
]
for a_, b_ in NHAN:
    assert khoi.count(a_) == 1, a_
    khoi = khoi.replace(a_, b_)
(HERE / 'loi-nhan-elevenlabs.txt').write_text(
    'Lời Nhân, kịch bản nháp 3 (lời viết lại 21/12/2026) (giọng Giang, Eleven v4, Stability 25%, Similarity 75%). Dán cả đoạn dưới thành MỘT khối liền '
    '(xuống dòng thì ElevenLabs chỉ đọc khối đầu). Số đã viết thành chữ. Lưu tệp về giong/loi-nhan.mp3.\n'
    f'Số ký tự: {len(khoi)} (gói Free 10.000 lượt mỗi tháng).\n\n=== LỜI GỬI ELEVENLABS ===\n' + khoi +
    '\n\n=== LỜI CHÀO (dùng lại bon-duc/giong/loi-chao.mp3) ===\nMình là Nhân, cảm ơn bạn đã xem hết video. Hẹn gặp lại bạn trên Bàn Lịch Sử nhé!\n',
    encoding='utf-8')

p = HERE / 'video.html'
html = p.read_text(encoding='utf-8')
cap_js = 'const CAP = [\n' + ',\n'.join(f"  [{a:.2f}, {b:.2f}, '{c}']" for a, b, c in cap) + '\n];'
canh_js = 'const CANH_O = [' + ', '.join(str(canh[i]) for i in range(29)) + '];   // câu CAP mở đầu mỗi cảnh KB3'
html = re.sub(r'const CAP = \[.*?\n\];', lambda m: cap_js, html, flags=re.S)
html = re.sub(r'const CANH_O = \[.*?\];[^\n]*', lambda m: canh_js, html)
p.write_text(html, encoding='utf-8')
print(f'{len(cap)} câu · {cap[-1][1]:.1f} giây ước tính · {len(khoi)} ký tự gửi ElevenLabs')
