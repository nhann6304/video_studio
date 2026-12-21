"""Ghép giọng theo bố cục bản 5 (13/12/2026): mở bằng vụ Trần Dụ Châu, bỏ câu Lý–Trần–Lê.

  python ghep_giong3.py giong/moc-1.mp3 giong/loi-nhan.wav

Thứ tự: móc câu (moc-1) → "Ông Trần Dụ Châu … gửi Bác." → "tháng 2 năm 1953 … đau xót." (bỏ "Vậy mà")
→ "Đau xót, vì giặc ấy …" tới "…Giặc trong tinh thần." → "Muốn liêm … bao che." → "Và đừng nghĩ … phải đánh."
→ cháu Chiến (tới "…xây dựng đất nước.") → đoạn kết (ket-1).
"""
import json, subprocess, sys, unicodedata
sys.stdout.reconfigure(encoding="utf-8")
FF = r"D:\ban-lich-su\vieneuenv\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"
moc, out = sys.argv[1:3]
MAIN, CH, KET = "giong/giang-ban-1.mp3", "giong/chien-1.mp3", "giong/ket-1.mp3"


def chuan(w):
    w = unicodedata.normalize("NFD", w.lower().replace("đ", "d"))
    return "".join(c for c in w if unicodedata.category(c) != "Mn" and c.isalnum())


def tim(W, cum, sau=0):
    p = [chuan(x) for x in cum.split()]
    for i in range(sau, len(W) - len(p) + 1):
        if [chuan(W[i + k][2]) for k in range(len(p))] == p: return i
    raise SystemExit(f"không thấy cụm: {cum}")


def truoc(W, i): return round((W[i - 1][1] + W[i][0]) / 2, 3)


M = json.load(open("giong/giang-ban-1-tu.json", encoding="utf-8"))
Cw = json.load(open("giong/chien-1-tu.json", encoding="utf-8"))
i_ong = tim(M, "Ông Trần Dụ")
i_toa = tim(M, "án binh") - 1                              # "Toà án binh" (ASR có thể nghe "tuyên" thành chữ khác)
i_thang = tim(M, "tháng 2 năm")
i_hoi = tim(M, "mà còn dễ", i_thang + 20) - 2             # "Súng gươm mà còn dễ?" (ASR có thể nghe "gươm" thành chữ khác)
i_dau = tim(M, "vì giặc ấy là") - 2                       # "Đau xót, vì giặc ấy là người mình."
seg = [(moc, 0, None, True), ("lang", 0.45),
       (MAIN, truoc(M, i_ong), truoc(M, i_toa)), ("lang", 0.5),
       (MAIN, truoc(M, i_thang), truoc(M, i_hoi)), ("lang", 0.35),
       (MAIN, truoc(M, i_dau), truoc(M, tim(M, "Đọc tin giả"))), ("lang", 0.6),
       (MAIN, truoc(M, tim(M, "Muốn liêm thì")), truoc(M, tim(M, "Tin nào gây"))), ("lang", 0.3),
       (MAIN, truoc(M, tim(M, "Và đừng nghĩ")), truoc(M, tim(M, "Bạn đang thua"))), ("lang", 0.55),
       (CH, 0, truoc(Cw, tim(Cw, "Học hành xây dựng"))), ("lang", 0.7),
       (KET, 0, None, True)]
for x in seg:
    if x[0] != "lang": print(x[0].split("/")[-1], x[1], "→", x[2])
SR = "aformat=sample_fmts=fltp:sample_rates=44100:channel_layouts=mono"
ins, flt, lab = [], [], []
for k, x in enumerate(seg):
    if x[0] == "lang":
        flt.append(f"anullsrc=r=44100:cl=mono,atrim=0:{x[1]}[s{k}]")
    else:
        f, a, b = x[:3]
        if f not in ins: ins.append(f)
        tr = f"atrim=start={a}" + (f":end={b}" if b else "")
        lead = ",silenceremove=start_periods=1:start_threshold=-45dB" if len(x) > 3 else ""
        flt.append(f"[{ins.index(f)}:a]{SR},{tr},asetpts=N/SR/TB{lead}[s{k}]")
    lab.append(f"[s{k}]")
flt.append(f"{''.join(lab)}concat=n={len(lab)}:v=0:a=1[o]")
cmd = [FF, "-y", "-v", "error"]
for f in ins: cmd += ["-i", f]
subprocess.run(cmd + ["-filter_complex", ";".join(flt), "-map", "[o]", "-c:a", "pcm_s16le", out], check=True)
o = subprocess.run([FF, "-hide_banner", "-i", out], capture_output=True, text=True, encoding="utf-8", errors="ignore").stderr
print("ra", out, o.split("Duration: ")[1].split(",")[0])
