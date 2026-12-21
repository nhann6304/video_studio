"""Trộn nhạc nền vào video đã có giọng, kiểu "hòa" (nhạc nghe rõ hơn nhưng không lấn giọng).

python tron_nhac.py video/bao-cong-v1.mp4 giong/nhac-nen.mp3 [--nhac-lufs -19] [--khoet 4]
Ra video/<tên>-co-nhac.mp4. Không chụp lại khung, chỉ chép hình và trộn tiếng.

Khác cách trộn mặc định trong render.py (nhạc -21 LUFS, nén mạnh khi có giọng):
- nhạc to hơn một chút (-19,5 LUFS);
- khoét nhẹ dải 1–4 kHz của nhạc (dải rõ chữ của giọng) để giọng vẫn nổi mà nhạc không phải hạ nhiều;
- khi có giọng, nhạc chỉ nhỏ đi nhẹ, nhả chậm (0,8 s) nên không nghe nhạc bị "thụt" theo từng câu;
- nhạc vào dần 1,5 s đầu, tắt dần 3 s cuối.
Nhạc không bản quyền của kênh ở D:/ban-lich-su/_chung/nhac-nen/ (Borderless lên xuống mạnh: dùng --deu --bo-dau 0).
"""
import argparse, pathlib, subprocess

FF = r"D:\ban-lich-su\vieneuenv\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"
ap = argparse.ArgumentParser()
ap.add_argument("video"); ap.add_argument("nhac")
ap.add_argument("--nhac-lufs", type=float, default=-19.5)
ap.add_argument("--khoet", type=float, default=5, help="số dB khoét ở 2,5 kHz của nhạc")
ap.add_argument("--bo-dau", type=float, default=1.0, help="bỏ bao nhiêu giây đầu bài nhạc")
ap.add_argument("--deu", action="store_true", help="san phẳng nhạc trước khi trộn (cho bài lên xuống mạnh, như Borderless)")
ap.add_argument("--out", default=None)
ap.add_argument("--chi-nhac", default=None, help="ghi thêm riêng phần nhạc đã nén (để đo)")
a = ap.parse_args()

v = pathlib.Path(a.video)
info = subprocess.run([FF, "-hide_banner", "-i", str(v)], capture_output=True, text=True, encoding="utf-8", errors="ignore").stderr
h, m, s = info.split("Duration: ")[1].split(",")[0].split(":")
dur = int(h) * 3600 + int(m) * 60 + float(s)
out = pathlib.Path(a.out) if a.out else v.with_name(v.stem + "-co-nhac.mp4")

# --deu: dynaudnorm khung 0,5 s, làm mượt khoảng 10 s, nâng tối đa 4 lần, nên đoạn nhạc lặng và đoạn cao trào gần cùng mức
DEU = "dynaudnorm=f=500:g=21:p=0.5:m=4," if a.deu else ""
fm = (f"[1:a]aformat=channel_layouts=stereo,atrim=start={a.bo_dau},asetpts=N/SR/TB,{DEU}loudnorm=I={a.nhac_lufs:g}:TP=-3,aresample=44100,"
      f"equalizer=f=2500:width_type=o:w=1.6:g=-{a.khoet:g},atrim=0:{dur},asetpts=N/SR/TB,"
      f"afade=t=in:d=1.5,afade=t=out:st={max(0, dur - 3):.2f}:d=3[m];"
      "[0:a]asplit=2[v1][v2];[m][v1]sidechaincompress=threshold=0.08:ratio=2:attack=50:release=800:knee=4[md];"
      + ("[md]asplit=2[md1][md2];[v2][md1]" if a.chi_nhac else "[v2][md]")
      + "amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]")
cmd = [FF, "-y", "-v", "error", "-i", str(v), "-stream_loop", "-1", "-i", a.nhac, "-filter_complex", fm, "-map", "0:v", "-map", "[a]",
       "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", f"{dur:.3f}", "-movflags", "+faststart", str(out)]
if a.chi_nhac:
    cmd += ["-map", "[md2]", "-t", f"{dur:.3f}", a.chi_nhac]
subprocess.run(cmd, check=True)
print("XONG", out, round(dur, 2), "giây", round(out.stat().st_size / 1e6, 1), "MB")
