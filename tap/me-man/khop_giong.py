"""Khớp Phần 2 với tệp giọng Nhân (ElevenLabs): tìm chỗ ngắt giữa các câu rồi trả về các cặp
[giây thật, giây kịch bản] để video.html dãn/co toàn bộ Phần 2 theo nhịp đọc.

  python khop_giong.py "giong-nhan.mp3"      # in bảng câu ↔ thời gian để soát
"""
import json, pathlib, re, subprocess, sys
import numpy as np

FF = r"D:\ban-lich-su\vieneuenv\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"
START = 0.3                                     # tệp giọng (mở đầu + lời Bác + phần kể) bắt đầu ở giây 0,3 của video
# câu phụ đề: đọc thẳng mảng CAP trong video.html (giây kịch bản bắt đầu, kết thúc, chữ) để không phải chép hai nơi
_html = (pathlib.Path(__file__).resolve().parent / "video.html").read_text(encoding="utf-8")
_blk = _html[_html.index("const CAP = ["):]
_blk = _blk[:_blk.index("];")]
CAP = [(float(a), float(b), c) for a, b, c in re.findall(r"\[\s*([\d.]+),\s*([\d.]+),\s*'([^']*)'\s*\]", _blk)]
SCRIPT_END = CAP[-1][1] + 0.6


def am_tiet(s):
    for k, v in {"1946": "một nghìn chín trăm bốn mươi sáu", "1952": "một nghìn chín trăm năm mươi hai", "1958": "một nghìn chín trăm năm mươi tám", "1966": "một nghìn chín trăm sáu mươi sáu", "2021": "hai nghìn không trăm hai mươi mốt"}.items():
        s = s.replace(k, v)
    return len(re.findall(r"\w+", s))


def doc(path, sr=16000):
    raw = subprocess.run([FF, "-v", "error", "-i", path, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32), sr


def khop(path):
    y, sr = doc(path)
    hop = int(sr * 0.02)
    n = len(y) // hop
    db = 20 * np.log10(np.sqrt(np.array([np.mean(y[i * hop:(i + 1) * hop] ** 2) for i in range(n)])) + 1e-9)
    voiced = db > np.percentile(db, 95) - 32
    idx = np.where(voiced)[0]
    t0, t1 = idx[0] * 0.02, (idx[-1] + 1) * 0.02
    gaps, run = [], None                                   # khoảng lặng >= 0,22 s giữa lời
    for i in range(idx[0], idx[-1] + 1):
        if not voiced[i] and run is None: run = i
        if voiced[i] and run is not None:
            if (i - run) * 0.02 >= 0.22: gaps.append(((run + i) / 2 * 0.02, (i - run) * 0.02))
            run = None
    w = np.array([am_tiet(c[2]) for c in CAP], dtype=float)
    cum = np.cumsum(w) / w.sum()
    # chọn ranh giới câu tối ưu cho cả dãy (quy hoạch động): gần vị trí dự kiến theo số âm tiết,
    # ưu tiên khoảng lặng dài, mốc luôn tăng dần và cách nhau ít nhất 0,4 s
    exps = [t0 + (t1 - t0) * k for k in cum[:-1]]
    opts = [[(e, 0.0)] + [g for g in gaps if abs(g[0] - e) < 3.0] for e in exps]
    INF = 1e9
    best = [{} for _ in exps]
    for j, (pos, ln) in enumerate(opts[0]):
        if pos > t0 + 0.3: best[0][j] = (abs(pos - exps[0]) - 1.5 * ln, None)
    for k in range(1, len(exps)):
        for j, (pos, ln) in enumerate(opts[k]):
            c = abs(pos - exps[k]) - 1.5 * ln
            cands = [(v[0] + c, i) for i, v in best[k - 1].items() if opts[k - 1][i][0] + 0.4 <= pos]
            if cands: best[k][j] = min(cands)
    k = len(exps) - 1
    j = min(best[k], key=lambda i: best[k][i][0])
    cuts = []
    while k >= 0:
        cuts.append(opts[k][j][0]); j = best[k][j][1]; k -= 1
    cuts = cuts[::-1]
    starts = [t0] + cuts
    ends = cuts + [t1]
    pairs = [[START, START]]
    for (a, b), c in zip(zip(starts, ends), CAP):
        pairs.append([round(START + a, 3), c[0]])
    pairs.append([round(START + t1, 3), CAP[-1][1]])
    pairs.append([round(START + t1 + 0.6, 3), SCRIPT_END])
    dur = round(START + t1 + 0.6 + 0.5, 2)                # 0,5 s cuối: hình mở đầu để Short tự lặp
    return pairs, dur, list(zip(starts, ends))


# ---------- khớp theo mốc từng chữ (nhận dạng giọng faster-whisper, tệp *-tu.json) ----------
import difflib, unicodedata


def _chuan(w):
    w = unicodedata.normalize("NFD", w.lower().replace("đ", "d"))
    return "".join(c for c in w if unicodedata.category(c) != "Mn" and (c.isalnum()))


def khop_tu(path, tu_json, bo_cuoi=0):
    """Ranh giới từng câu lấy từ mốc thời gian từng chữ: dò chuỗi chữ kịch bản với chuỗi chữ nhận dạng
    (bỏ dấu, so khớp dãy dài nhất) nên lệch vài chữ nhận sai vẫn đúng câu. Trả về như khop()."""
    words = json.loads(pathlib.Path(tu_json).read_text(encoding="utf-8"))
    # số nhận dạng ra chữ số (1, 13, 38...) được đổi thành chữ để khớp với lời kịch bản
    SO = {"1": "một", "2": "hai", "3": "ba", "4": "bốn", "13": "mười ba", "38": "ba mươi tám", "40": "bốn mươi"}
    asr, src = [], []
    for j, w in enumerate(words):
        raw = w[2].strip(".,:;!?")
        for tok in (SO[raw].split() if raw in SO else [w[2]]):
            k = _chuan(tok)
            asr.append(k); src.append(j)
    scr, owner = [], []
    for i, c in enumerate(CAP):
        for w in c[2].split():
            k = _chuan(w)
            if k: scr.append(k); owner.append(i)
    sm = difflib.SequenceMatcher(None, scr, asr, autojunk=False)
    hit = {}
    for a, b, n in sm.get_matching_blocks():
        for k in range(n): hit[a + k] = b + k
    starts, ends = [], []
    for i in range(len(CAP)):
        idx = [j for j in range(len(scr)) if owner[j] == i and j in hit]
        if idx:
            starts.append(words[src[hit[idx[0]]]][0]); ends.append(words[src[hit[idx[-1]]]][1])
        else:
            starts.append(None); ends.append(None)
    # câu không khớp chữ nào: chia đều khoảng trống giữa hai câu bên cạnh
    for i in range(len(CAP)):
        if starts[i] is None:
            a = ends[i - 1] if i and ends[i - 1] is not None else 0.0
            j = next((k for k in range(i + 1, len(CAP)) if starts[k] is not None), None)
            b = starts[j] if j is not None else words[-1][1]
            n = (j if j is not None else len(CAP)) - i
            step = (b - a) / max(1, n)
            starts[i], ends[i] = a + 0.05, a + step - 0.05
    for i in range(1, len(CAP)):                           # luôn tăng dần
        starts[i] = max(starts[i], ends[i - 1] + 0.02); ends[i] = max(ends[i], starts[i] + 0.3)
    pairs = [[START, START]]
    for i, c in enumerate(CAP):
        pairs.append([round(START + starts[i], 3), c[0]])
        pairs.append([round(START + ends[i], 3), c[1]])
    if bo_cuoi:                                            # bỏ bớt câu cuối (vd. "Như Bác đã viết:"): dừng sau câu giữ lại
        keep = len(CAP) - bo_cuoi
        pairs = pairs[:1 + 2 * keep]
        t1 = ends[keep - 1]
        dur = round(START + t1 + 0.9, 2)
        pairs.append([dur, CAP[keep - 1][1] + 0.3])        # giữ cảnh của câu cuối được giữ tới hết, không sang cảnh câu đã bỏ
        return pairs, dur, list(zip(starts, ends))[:keep]
    t1 = ends[-1]
    dur = round(START + t1 + 0.9, 2)                      # giữ cảnh cuối 0,9 s rồi sang thẻ kết
    pairs.append([dur, CAP[-1][1] + 0.9])
    return pairs, dur, list(zip(starts, ends))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    pairs, dur, seg = khop(sys.argv[1])
    for (a, b), c in zip(seg, CAP):
        print(f"{START + a:6.2f} → {START + b:6.2f}  {c[2]}")
    print("Tổng thời lượng video:", dur, "giây")
    print(json.dumps(pairs))
