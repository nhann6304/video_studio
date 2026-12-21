"""Ghép tệp giọng liền một mạch: bản giọng chính + đoạn chuyện cháu Chiến chèn trước câu hỏi cuối.

  python ghep_giong.py giong/giang-ban-1.mp3 giong/giang-ban-1-tu.json giong/chien-1.mp3 giong/loi-nhan.wav

Câu hỏi cuối ("Bạn đang thua con giặc nào?…") tìm theo mốc từng chữ của bản giọng chính.
"""
import json, subprocess, sys, unicodedata
sys.stdout.reconfigure(encoding="utf-8")
FF = r"D:\ban-lich-su\vieneuenv\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"
main, tu, chen, out = sys.argv[1:5]


def chuan(w):
    w = unicodedata.normalize("NFD", w.lower().replace("đ", "d"))
    return "".join(c for c in w if unicodedata.category(c) != "Mn" and c.isalnum())


W = json.load(open(tu, encoding="utf-8"))
k = max(i for i in range(len(W) - 1) if chuan(W[i][2]) == "ban" and chuan(W[i + 1][2]) == "dang")
cut = round((W[k - 1][1] + W[k][0]) / 2, 3)          # giữa chữ trước và chữ "Bạn"
print("cắt bản chính ở", cut, "giây, trước:", W[k - 1][2], "| sau:", W[k][2])
SR = "aformat=sample_fmts=fltp:sample_rates=44100:channel_layouts=mono"
flt = (f"[0:a]{SR},atrim=0:{cut},asetpts=N/SR/TB[a];"
       f"[1:a]{SR},silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,asetpts=N/SR/TB[b];"
       f"[0:a]{SR},atrim=start={cut},asetpts=N/SR/TB[c];"
       f"anullsrc=r=44100:cl=mono,atrim=0:0.45[s1];anullsrc=r=44100:cl=mono,atrim=0:0.55[s2];"
       "[a][s1][b][s2][c]concat=n=5:v=0:a=1[o]")
subprocess.run([FF, "-y", "-v", "error", "-i", main, "-i", chen, "-filter_complex", flt, "-map", "[o]", "-c:a", "pcm_s16le", out], check=True)
o = subprocess.run([FF, "-hide_banner", "-i", out], capture_output=True, text=True, encoding="utf-8", errors="ignore").stderr
print("ra", out, o.split("Duration: ")[1].split(",")[0])
