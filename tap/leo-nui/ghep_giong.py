"""Ghép giọng cuối (chạy trong thư mục giong/): hai câu mở đầu của tệp gốc, đoạn bối cảnh thu lại (Điện Biên Phủ,
Hiệp định Giơ-ne-vơ, ngày 5/9/1954), clip Bác, rồi phần kể của tệp gốc từ "Chín năm kháng chiến" (bỏ hai câu cũ
"Đó là ngày 5 tháng 9…", "Bộ đội, công an…"), câu phở thu lại, đoạn "đạn bọc đường", phần còn lại của tệp gốc.
Ra giong/loi-nhan-ghep.wav và giong/loi-nhan-ghep-tu.json (mốc từng chữ, gộp từ các bản nhận dạng)."""
import json, subprocess
FF = r"D:\ban-lich-su\vieneuenv\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"
LN = "loudnorm=I=-14:TP=-1.5:LRA=11"
F = 0.008                                             # vuốt 8 ms ở mỗi chỗ nối, khỏi tiếng tách
# lời Nhân, theo thứ tự: (tệp, giây đầu, giây cuối) hoặc ("lang", số giây)
#  - tệp gốc: hết câu "chỉ cần một giây." ở 4,28 (lặng tới 4,79); "Chín năm kháng chiến" bắt đầu sau khoảng lặng 16,68–17,05;
#    câu phở cũ nằm giữa hai khoảng lặng 20,95–21,32 và 26,53–26,93
#  - đoạn bối cảnh có lời 0–15,19; câu phở mới có lời 0,14–7,57; đoạn đạn bọc đường có lời 0,16–17,01
#  - ("BAC",): chỗ chèn clip Bác
NHAN = [("loi-nhan-goc-v1.mp3", 0, 4.50), ("lang", 0.30), ("doan-boi-canh-v1.mp3", 0, 15.31), ("BAC",),
        ("loi-nhan-goc-v1.mp3", 16.90, 21.20), ("cau-pho-v1.mp3", 0.05, 7.70), ("lang", 0.20),
        ("doan-dan-boc-duong-v1.mp3", 0.05, 17.10), ("lang", 0.15), ("loi-nhan-goc-v1.mp3", 26.70, 200)]
TU = {"loi-nhan-goc-v1.mp3": "loi-nhan-goc-v1-tu.json", "cau-pho-v1.mp3": "cau-pho-v1-tu.json", "doan-boi-canh-v1.mp3": "doan-boi-canh-v1-tu.json",
      "doan-dan-boc-duong-v1.mp3": "doan-dan-boc-duong-v1-tu.json"}
B, B_LEN = "loi-bac.mp3", 15.36


def dai(p):
    o = subprocess.run([FF, "-hide_banner", "-i", p], capture_output=True, text=True, encoding="utf-8", errors="ignore").stderr
    h, m, x = o.split("Duration: ")[1].split(",")[0].split(":"); return int(h) * 3600 + int(m) * 60 + float(x)


files = sorted({p[0] for p in NHAN if p[0] not in ("lang", "BAC")})
idx = {f: i for i, f in enumerate(files)}
parts, words, pos = [], [], 0.0
S_CUT = None
for k, p in enumerate(NHAN):
    lab = f"s{k}"
    if p[0] == "BAC":
        S_CUT = pos; continue
    if p[0] == "lang":
        parts.append(f"aevalsrc=0:d={p[1]:.3f}:s=44100:c=mono[{lab}]"); pos += p[1]; continue
    f, a, b = p; b = min(b, dai(f)); d = b - a
    parts.append(f"[{idx[f]}:a]atrim={a}:{b},asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=mono,"
                 f"afade=t=in:d={F},afade=t=out:st={d - F:.3f}:d={F}[{lab}]")
    # chữ thuộc đoạn nếu điểm giữa chữ nằm trong đoạn (mốc đầu chữ của máy nhận dạng hay sớm vài chục ms)
    words += [[max(w[0], a) - a + pos, min(w[1], b) - a + pos, *w[2:]] for w in json.load(open(TU[f], encoding="utf-8")) if a <= (w[0] + w[1]) / 2 < b]
    pos += d
wb = json.load(open("loi-bac-tu.json", encoding="utf-8"))
b0, b1 = wb[0][0], wb[-1][1]
tail = S_CUT - max(w[1] for w in words if w[1] <= S_CUT + 0.01)    # đoạn lặng đã có ở cuối phần trước Bác
head = min(w[0] for w in words if w[0] >= S_CUT - 0.01) - S_CUT    # và ở đầu phần sau Bác
X = max(0.0, 0.75 - tail - b0)                       # lặng trước lời Bác ~0,75 s
Y = max(0.0, 0.95 - (B_LEN - b1) - head)             # lặng sau lời Bác ~0,95 s (ngừng sau lời trích)
S_CUT1 = S_CUT2 = S_CUT
n = len(files)
flt = ";".join(parts + [
    "".join(f"[s{k}]" for k in range(len(NHAN)) if NHAN[k][0] != "BAC") + f"concat=n={len(NHAN) - 1}:v=0:a=1,{LN},aresample=44100,asplit=2[nh1][nh2]",
    f"[nh1]atrim=0:{S_CUT1},asetpts=PTS-STARTPTS,afade=t=out:st={S_CUT1 - F:.3f}:d={F}[p1]",
    f"[nh2]atrim={S_CUT2},asetpts=PTS-STARTPTS,afade=t=in:d={F}[p2]",
    f"[{n}:a]aformat=sample_rates=44100:channel_layouts=mono,{LN},aresample=44100[bac]",
    f"aevalsrc=0:d={X:.3f}:s=44100:c=mono[sx]", f"aevalsrc=0:d={Y:.3f}:s=44100:c=mono[sy]",
    "[p1][sx][bac][sy][p2]concat=n=5:v=0:a=1[out]"])
cmd = [FF, "-v", "error", "-y"]
for f in files: cmd += ["-i", f]
cmd += ["-i", B, "-filter_complex", flt, "-map", "[out]", "-c:a", "pcm_s16le", "loi-nhan-ghep.wav"]
subprocess.run(cmd, check=True)
OB = S_CUT1 + X
O2 = OB + B_LEN + Y - S_CUT2
out = [w for w in words if w[0] < S_CUT1] + [[w[0] + OB, w[1] + OB, *w[2:]] for w in wb] + [[w[0] + O2, w[1] + O2, *w[2:]] for w in words if w[0] >= S_CUT1]
out = [[round(w[0], 3), round(w[1], 3), *w[2:]] for w in out]
json.dump(out, open("loi-nhan-ghep-tu.json", "w", encoding="utf-8"), ensure_ascii=False)
print(f"tail={tail:.2f} head={head:.2f} X={X:.2f} Y={Y:.2f} Bac={OB:.2f}-{OB + B_LEN:.2f} cuoi={out[-1][1]:.2f} so_tu={len(out)}")
