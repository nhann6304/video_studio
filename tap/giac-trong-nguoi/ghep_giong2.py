"""Ghép giọng theo bố cục bản 4 (13/12/2026): bỏ câu hỏi cuối, dời ý tin giả xuống phần kết.

  python ghep_giong2.py giong/ket-1.mp3 giong/loi-nhan.wav

Từ bản chính (giang-ban-1) giữ: đầu → "…Giặc trong tinh thần." · "Muốn liêm…" → "…đừng bao che." · "Và đừng nghĩ…" → "…phải đánh."
Từ đoạn cháu Chiến (chien-1) giữ: đầu → "…xây dựng đất nước."  Sau đó nối đoạn kết mới (ket-1).
Chỗ cắt nằm giữa khoảng lặng của hai chữ, lấy theo mốc từng chữ (faster-whisper).
"""
import json, subprocess, sys, unicodedata
sys.stdout.reconfigure(encoding="utf-8")
FF = r"D:\ban-lich-su\vieneuenv\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"
ket, out = sys.argv[1:3]


def chuan(w):
    w = unicodedata.normalize("NFD", w.lower().replace("đ", "d"))
    return "".join(c for c in w if unicodedata.category(c) != "Mn" and c.isalnum())


def tim(W, cum, sau=0):
    """chỉ số chữ đầu của cụm (đã bỏ dấu) xuất hiện từ vị trí sau trở đi"""
    p = [chuan(x) for x in cum.split()]
    for i in range(sau, len(W) - len(p) + 1):
        if [chuan(W[i + k][2]) for k in range(len(p))] == p: return i
    raise SystemExit(f"không thấy cụm: {cum}")


def cat_truoc(W, i): return round((W[i - 1][1] + W[i][0]) / 2, 3)


M = json.load(open("giong/giang-ban-1-tu.json", encoding="utf-8"))
Cw = json.load(open("giong/chien-1-tu.json", encoding="utf-8"))
a_end = cat_truoc(M, tim(M, "Đọc tin giả"))
b_beg = cat_truoc(M, tim(M, "Muốn liêm thì"))
b_end = cat_truoc(M, tim(M, "Tin nào gây"))
c_beg = cat_truoc(M, tim(M, "Và đừng nghĩ"))
c_end = cat_truoc(M, tim(M, "Bạn đang thua"))
ch_end = cat_truoc(Cw, tim(Cw, "Học hành xây dựng"))
seg = [("giong/giang-ban-1.mp3", 0, a_end), ("lang", 0.6), ("giong/giang-ban-1.mp3", b_beg, b_end), ("lang", 0.3),
       ("giong/giang-ban-1.mp3", c_beg, c_end), ("lang", 0.55), ("giong/chien-1.mp3", 0, ch_end), ("lang", 0.7), (ket, 0, None)]
print("cắt:", a_end, b_beg, b_end, c_beg, c_end, "| cháu Chiến tới", ch_end)
SR = "aformat=sample_fmts=fltp:sample_rates=44100:channel_layouts=mono"
ins, flt, lab = [], [], []
for k, x in enumerate(seg):
    if x[0] == "lang":
        flt.append(f"anullsrc=r=44100:cl=mono,atrim=0:{x[1]}[s{k}]")
    else:
        f, a, b = x
        if f not in ins: ins.append(f)
        j = ins.index(f)
        tr = f"atrim=start={a}" + (f":end={b}" if b else "")
        trim_lead = ",silenceremove=start_periods=1:start_threshold=-45dB" if f == ket else ""
        flt.append(f"[{j}:a]{SR},{tr},asetpts=N/SR/TB{trim_lead}[s{k}]")
    lab.append(f"[s{k}]")
flt.append(f"{''.join(lab)}concat=n={len(lab)}:v=0:a=1[o]")
cmd = [FF, "-y", "-v", "error"]
for f in ins: cmd += ["-i", f]
subprocess.run(cmd + ["-filter_complex", ";".join(flt), "-map", "[o]", "-c:a", "pcm_s16le", out], check=True)
o = subprocess.run([FF, "-hide_banner", "-i", out], capture_output=True, text=True, encoding="utf-8", errors="ignore").stderr
print("ra", out, o.split("Duration: ")[1].split(",")[0])
