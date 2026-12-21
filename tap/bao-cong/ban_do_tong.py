"""Tạo hình đất liền vùng Trung Quốc – Đại Việt cho cảnh bản đồ tập Bao Công.
Nguồn: D:/ban-lich-su/napoleon/bien-gioi/world_1815.geojson (chỉ dùng hình đất liền; biên giới năm 1815 không vẽ).
Khung: kinh độ 97–127, vĩ độ 18.6–43 (không chạm vùng quần đảo Hoàng Sa, Trường Sa).
Ra: tai-nguyen/ban_do_tong.json  {"w","h","ext","k","land": "<path d>"}; trong cảnh vẽ 2 lượt (viền rồi tô) để mất đường biên trong.
"""
import json, math, pathlib
HERE = pathlib.Path(__file__).resolve().parent
LON0, LON1, LAT0, LAT1 = 97.0, 127.0, 18.6, 43.0
W = 1000; K = math.cos(math.radians(31)); H = round(W * (LAT1 - LAT0) / ((LON1 - LON0) * K))
d = json.load(open(r"D:/ban-lich-su/napoleon/bien-gioi/world_1815.geojson", encoding="utf-8"))
xy = lambda lon, lat: ((lon - LON0) / (LON1 - LON0) * W, (LAT1 - lat) / (LAT1 - LAT0) * H)
def rings(g):
    if g["type"] == "Polygon": return g["coordinates"]
    if g["type"] == "MultiPolygon": return [r for p in g["coordinates"] for r in p]
    return []
out = []
for f in d["features"]:
    if not f["geometry"]: continue
    for r in rings(f["geometry"]):
        lo = [p[0] for p in r]; la = [p[1] for p in r]
        if max(lo) < LON0 - 3 or min(lo) > LON1 + 3 or max(la) < LAT0 - 3 or min(la) > LAT1 + 3: continue
        if (max(lo) - min(lo)) * (max(la) - min(la)) < 0.05: continue
        keep = [r[0]]
        for p in r[1:]:
            if math.hypot(p[0] - keep[-1][0], p[1] - keep[-1][1]) > 0.08: keep.append(p)
        if len(keep) < 4: continue
        out.append("M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in (xy(*p[:2]) for p in keep)) + " Z")
(HERE / "tai-nguyen").mkdir(exist_ok=True)
json.dump({"w": W, "h": H, "ext": [LON0, LON1, LAT0, LAT1], "k": K, "land": " ".join(out)}, open(HERE / "tai-nguyen" / "ban_do_tong.json", "w", encoding="utf-8"))
print(W, H, len(out), sum(map(len, out)))
