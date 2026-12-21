"""Phan tich ty le giu chan Shorts kenh Ban Lich Su tu du-lieu/raw.txt.
raw.txt: id|o_lai_xem%|giay:phantram;... (doc tu duong ve bieu do YouTube Studio, sai so ~2 diem %)."""
import os, sys, subprocess, csv
HERE = os.path.dirname(os.path.abspath(__file__))
INFO = {  # id: (ten ngan, luot xem 13/12/2026)
 'uqRHgyO4yBA': ('Gia Long - Có công hay có tội?', 2087),
 'VhDnwFL8-bw': ('Trần Thủ Độ - Giữa tàn nhẫn và tận trung', 604),
 'aZZlTaUwGas': ('Ngày 3: Hàn Tín có tất cả rồi mất tất cả', 776),
 'ovvWVc1JNs8': ('Thành cổ Quảng Trị', 117),
 'nesT7AH7h6k': ('Hoàng hôn rực rỡ cuối cùng của Pháp (Napoleon)', 357),
 'BR2p6Cfl8Ac': ('Chu Nguyên Chương: từ chú tiểu ăn mày', 2081),
 'pSuiC4pK3SE': ('Chiến dịch Điện Biên Phủ', 2864),
 'aGWinPq2bzc': ('Trận Midway 1942', 883),
 'eItOoUGmdI8': ('Hàn Tín - vị tướng bách chiến bách thắng', 1876),
 '7jORKLlYjMY': ('Cách mạng tháng 8', 1335),
 'A2ZgeCBpjzU': ('Cần, kiệm, liêm, chính (Bốn đức)', 1483),
 'Z1eqkxAWWeg': ('ngày 30 tháng 11, 2026', 33),
}
def at(pts, s):
    best = min(pts, key=lambda p: abs(p[0]-s)); return best[1]
rows = []
for line in open(os.path.join(HERE, 'du-lieu', 'raw.txt'), encoding='utf-8'):
    vid, stay, data = line.strip().split('|', 2)
    name, views = INFO[vid]
    if ':' not in data:
        rows.append(dict(id=vid, name=name, views=views, stay=stay, note=data)); continue
    pts = []
    for tok in data.split(';'):
        x, y = tok.split(':'); x, y = int(x), int(y)
        if pts and pts[-1][0] == x: pts[-1] = (x, min(pts[-1][1], y))
        else: pts.append((x, y))
    dur = pts[-1][0]; start = pts[0][1]
    # ghi CSV theo % do dai de chay retention.py (--duration) dung voi video < 100 giay
    out = os.path.join(HERE, 'du-lieu', vid + '.csv')
    with open(out, 'w', newline='') as fh:
        w = csv.writer(fh); w.writerow(['position_pct', 'retention_pct'])
        for x, y in pts: w.writerow([round(x / dur * 100, 2), y])
    # cho tut manh nhat trong cua so 3 giay
    drops = []
    for i, (x, y) in enumerate(pts):
        later = [q for q in pts if x < q[0] <= x + 3]
        if later: drops.append((y - later[-1][1], x, later[-1][0]))
    drops.sort(reverse=True)
    picked = []
    for d, a, b in drops:
        if d <= 0: break
        if all(abs(a - p[1]) > 4 for p in picked): picked.append((d, a, b))
        if len(picked) == 3: break
    rel = lambda s: round(at(pts, s) / start * 100)
    rows.append(dict(id=vid, name=name, views=views, stay=stay, dur=dur, start=start,
                     r3=rel(3), r6=rel(6), r10=rel(10), r30=rel(min(30, dur)), rend=rel(dur),
                     drops=picked, csv=out))
print(f"{'video':44s} {'xem':>5s} {'dài':>4s} {'ở lại':>6s} {'giây3':>6s} {'giây6':>6s} {'giây10':>7s} {'giây30':>7s} {'cuối':>5s}  chỗ tụt mạnh nhất (3 giây)")
for r in sorted(rows, key=lambda r: -r['views']):
    if 'note' in r:
        print(f"{r['name'][:44]:44s} {r['views']:5d}  {'':4s} {r['stay']:>6s}%  ({r['note']})"); continue
    dd = ', '.join(f"{a}-{b}s -{d}" for d, a, b in r['drops'])
    print(f"{r['name'][:44]:44s} {r['views']:5d} {r['dur']:3d}s {r['stay']:>6s}% {r['r3']:5d}% {r['r6']:5d}% {r['r10']:6d}% {r['r30']:6d}% {r['rend']:4d}%  {dd}")
print("\n(các cột giây3...cuối = phần còn lại so với lúc bắt đầu video, 100% = không ai rời)")
if '--tool' in sys.argv:
    tool = os.path.join(HERE, '..', '..', 'cong-cu-yt', 'yt-retention', 'retention.py')
    for r in rows:
        if 'csv' in r:
            print('\n=====', r['name'])
            subprocess.run([sys.executable, '-I', tool, r['csv'], '--duration', str(r['dur'])])
