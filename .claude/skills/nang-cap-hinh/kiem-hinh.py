"""Kiểm hình một video đã xuất (mp4) theo luật kênh Bàn Lịch Sử. Chỉ cần Python 3 + ffmpeg.

Mượn ý cổng readcheck.mjs của doorlessai/explainer-video (khung đen, khung đứng yên, nhịp đổi cảnh),
nhưng chạy trên video thành phẩm nên dùng được cho mọi tập, không phải sửa video.html.

  python kiem-hinh.py video.mp4
  python kiem-hinh.py video.mp4 --ffmpeg "D:\\...\\ffmpeg.exe" --dung 2.5 --canh 6

Báo cáo:
  1. Khung đứng yên quá --dung giây (luật: không khung nào đứng yên quá 2–3 s).
  2. Khung đen / gần đen kéo dài (chuyển cảnh hỏng, quên vẽ cảnh).
  3. Cảnh dài quá --canh giây không đổi khung (nhịp 3,5–5 s một lần đổi tiêu điểm).
  4. Độ sáng theo từng giây: đoạn tối liền nhau dài, và cả video có đổi sáng–tối hay không.
  5. Vùng hình (phía trên phụ đề) quá trơn: ít chi tiết, dễ thành "slide".
Ghi kiem-hinh.md + bang-loi.jpg (ảnh các giây bị nêu) cạnh video.
"""
import argparse, pathlib, re, shutil, subprocess, sys
sys.stdout.reconfigure(encoding="utf-8")

ap = argparse.ArgumentParser()
ap.add_argument("video")
ap.add_argument("--ffmpeg", default=shutil.which("ffmpeg") or "ffmpeg")
ap.add_argument("--dung", type=float, default=2.5, help="giây đứng yên tối đa")
ap.add_argument("--canh", type=float, default=6.0, help="giây tối đa một cảnh không đổi khung")
ap.add_argument("--vung", default="0.06,0.62", help="dải dọc vùng hình để đo chi tiết (tỉ lệ chiều cao), mặc định trên phụ đề")
ap.add_argument("--tron", type=float, default=0.30, help="ngưỡng entropy chuẩn hoá: dưới mức này là vùng hình quá trơn")
a = ap.parse_args()
V = pathlib.Path(a.video).resolve()
FF = a.ffmpeg


def ff(vf, extra=()):
    r = subprocess.run([FF, "-hide_banner", "-nostats", *extra, "-i", str(V), "-vf", vf, "-an", "-f", "null", "-"],
                       capture_output=True, text=True, encoding="utf-8", errors="ignore")
    return r.stderr


def mm(s):
    s = max(0.0, s); return f"{int(s // 60)}:{s % 60:04.1f}"


o = subprocess.run([FF, "-hide_banner", "-i", str(V)], capture_output=True, text=True, encoding="utf-8", errors="ignore").stderr
h, m, s = re.search(r"Duration: (\d+):(\d+):([\d.]+)", o).groups(); dur = int(h) * 3600 + int(m) * 60 + float(s)
print(f"Video: {V.name}  dài {mm(dur)}")

# 1. đứng yên
log = ff(f"scale=270:-2,freezedetect=n=0.002:d={a.dung}")
st = [float(x) for x in re.findall(r"freeze_start: ([\d.]+)", log)]
en = [float(x) for x in re.findall(r"freeze_end: ([\d.]+)", log)] + [dur]
dung = [(x, en[i]) for i, x in enumerate(st)]

# 2. đen
log = ff("scale=270:-2,blackdetect=d=0.5:pix_th=0.08")
den = [(float(x), float(y)) for x, y in re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", log)]

# 3. đổi cảnh → cảnh dài
log = ff("scale=270:-2,select='gt(scene,0.15)',showinfo")
cat = [0.0] + [float(x) for x in re.findall(r"pts_time:([\d.]+)", log)] + [dur]
canh = [(cat[i], cat[i + 1]) for i in range(len(cat) - 1) if cat[i + 1] - cat[i] > a.canh]

# 4 + 5. mỗi giây: độ sáng cả khung, entropy vùng hình
y0, y1 = [float(x) for x in a.vung.split(",")]
log = ff("fps=1,scale=270:-2,signalstats,metadata=print:key=lavfi.signalstats.YAVG")
log += ff(f"fps=1,scale=270:-2,crop=iw:ih*{y1 - y0}:0:ih*{y0},entropy,metadata=print:key=lavfi.entropy.normalized_entropy.normal.Y")
yavg = [float(x) for x in re.findall(r"YAVG=([\d.]+)", log)]
ent = [float(x) for x in re.findall(r"normalized_entropy\.normal\.Y=([\d.]+)", log)]

def chuoi(flags, toi_thieu):
    out, i = [], 0
    while i < len(flags):
        if flags[i]:
            j = i
            while j < len(flags) and flags[j]: j += 1
            if j - i >= toi_thieu: out.append((i, j))
            i = j
        else: i += 1
    return out

toi = chuoi([y < 40 for y in yavg], 8)
tron = chuoi([e < a.tron for e in ent], 3)
sang = sum(y >= 90 for y in yavg) / max(1, len(yavg)); toi_ti = sum(y < 50 for y in yavg) / max(1, len(yavg))

L = [f"# Kiểm hình: {V.name}", "", f"Dài {mm(dur)} · {len(cat) - 1} lần đổi khung lớn · trung bình {dur / max(1, len(cat) - 1):.1f} s/khung", ""]
def muc(ten, ds, ghi):
    L.append(f"## {ten}: {'ổn' if not ds else f'{len(ds)} chỗ'}"); L.append(ghi)
    for x, y in ds: L.append(f"- {mm(x)} → {mm(y)} ({y - x:.1f} s)")
    L.append("")
muc(f"Đứng yên quá {a.dung:g} s", dung, "Luật kênh: không khung nào đứng yên quá 2–3 s. Thêm đẩy camera chậm (NCH.camera), bụi bay, chớp mắt.")
muc("Khung đen kéo dài", den, "Chuyển cảnh chỉ nên tối 0,2–0,4 s.")
muc(f"Cảnh dài quá {a.canh:g} s (không có cắt/chuyển lớn)", canh, "Đổi tiêu điểm hoặc góc máy mỗi 3,5–5 s (đẩy vào, cắt cận, đổi lớp).")
muc("Đoạn tối dài (≥ 8 s, độ sáng < 40)", [(x, y) for x, y in toi], "Xen một cảnh sáng (ban_ngay, sa_mac) để mắt nghỉ.")
muc(f"Vùng hình quá trơn (entropy < {a.tron:g}, ≥ 3 s)", [(x, y) for x, y in tron], "Thêm nền giữa, tiền cảnh, đám đông hoặc đẩy camera vào chủ thể.")
L.append(f"## Nhịp sáng tối\nSáng (≥ 90): {sang:.0%} số giây · tối (< 50): {toi_ti:.0%}. Cả hai đều dưới 15% nghĩa là video một tông, nên xen kẽ bầu không khí.")
L.append("")
L.append("Ảnh các giây bị nêu: bang-loi.jpg (mỗi ô ghi giây).")
out = V.with_name(V.stem + "-kiem-hinh.md"); out.write_text("\n".join(L), encoding="utf-8")

moc = sorted({round((x + y) / 2, 1) for x, y in dung + den + canh + tron})[:12]
if moc:
    sel = "+".join(f"between(t,{t:.1f},{t + 0.05:.1f})" for t in moc)
    n = len(moc); cot = min(4, n); hang = (n + cot - 1) // cot
    chu = "drawtext=text='%{pts\\:hms}':x=8:y=8:fontsize=22:fontcolor=yellow:box=1:boxcolor=black@0.6,"
    for c in (chu, ""):   # ffmpeg không có freetype thì bỏ chữ giây trên ô
        r = subprocess.run([FF, "-v", "error", "-y", "-i", str(V), "-vf", f"select='{sel}',scale=270:-2,{c}tile={cot}x{hang}",
                            "-frames:v", "1", str(V.with_name(V.stem + "-bang-loi.jpg"))], capture_output=True)
        if r.returncode == 0: break
    L[-1] = "Ảnh các giây bị nêu, theo thứ tự: " + ", ".join(mm(t) for t in moc) + f" → {V.stem}-bang-loi.jpg"
    out.write_text("\n".join(L), encoding="utf-8")
print("\n".join(L)); print(f"\nĐã ghi {out}")
