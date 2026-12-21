"""Làm đều giọng: câu đọc nhẹ quá (thẻ [quietly]/[sad]) được nâng lên gần mức chung, câu to giữ nguyên.

python3 lam_deu_giong.py   (đọc giong/loi-nhan.mp3 + giong/moc-cau.txt, ra giong/loi-nhan-deu.wav)
Đo độ to từng câu (RMS mức 80%), nâng câu thấp hơn mức trung vị tối đa NANG dB (giữ lại DE dB cho nhẹ hơn chút),
rồi nén nhẹ để từng chữ cuối câu không bị chìm.
"""
import pathlib, re, subprocess, statistics
HERE = pathlib.Path(__file__).resolve().parent
NANG, DE = 8.0, 1.5
src, moc = HERE / 'giong/loi-nhan.mp3', HERE / 'giong/moc-cau.txt'
log = subprocess.run(['ffmpeg', '-i', str(src), '-af', 'astats=metadata=1:reset=50,ametadata=print:key=lavfi.astats.Overall.RMS_level',
                      '-f', 'null', '-'], capture_output=True, text=True).stderr
vals, t = [], None
for l in log.splitlines():
    m = re.search(r'pts_time:([\d.]+)', l)
    if m: t = float(m.group(1))
    m = re.search(r'RMS_level=(\S+)', l)
    if m and t is not None and 'inf' not in m.group(1): vals.append((t, float(m.group(1))))
caps = [(float(a) - 0.3, float(b) - 0.3) for a, b, *_ in (l.split() for l in moc.read_text(encoding='utf-8').splitlines())]
lv = []
for a, b in caps:
    vs = sorted(v for tt, v in vals if a <= tt <= b)
    lv.append(vs[int(len(vs) * 0.8)] if vs else None)
med = statistics.median(v for v in lv if v is not None)
parts = []
for (a, b), v in zip(caps, lv):
    g = 0 if v is None else max(0.0, min(NANG, med - DE - v))
    if g > 0.3: parts.append((a - 0.15, b + 0.25, g)); print(f'{a:7.2f}  +{g:4.1f} dB')
expr = '+'.join(f"between(t,{a:.2f},{b:.2f})*{10 ** (g / 20) - 1:.3f}" for a, b, g in parts) or '0'
out = HERE / 'giong/loi-nhan-deu.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-af',
                f"volume='1+{expr}':eval=frame,acompressor=threshold=-24dB:ratio=2.5:attack=8:release=200:makeup=2",
                '-ar', '44100', str(out)], check=True)
print('mức trung vị', round(med, 1), 'dB ·', len(parts), 'câu được nâng ·', out.name)
