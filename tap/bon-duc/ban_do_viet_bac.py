"""Bản đồ nền dọc 1080x1920 cho cảnh 2.1 (1949 · chiến khu Việt Bắc).
Dùng máy vẽ bản đồ của kênh (D:/ban-lich-su, nền địa hình thật, đã có Hoàng Sa, Trường Sa, Biển Đông và các đảo).
Chạy:  D:/ban-lich-su/vieneuenv/Scripts/python.exe ban_do_viet_bac.py
Ra: tai-nguyen/ban_do_nen.png + tai-nguyen/ban_do_diem.json (toạ độ px các điểm để cảnh HTML đặt ghim).
"""
import json, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, r"D:\ban-lich-su\100-nhan-vat\01-tran-binh-trong")
import ban_do_tbt as B  # noqa: E402

out = HERE / "tai-nguyen"
out.mkdir(exist_ok=True)
m = B.nen(B.EXT_TOAN, "toan")          # nền + biển đảo bắt buộc
img = m.img.convert("RGB")

# đường biên giới quốc gia (Natural Earth 1:10m, dữ liệu kênh dùng ở tập Cách mạng tháng 8):
# biên giới Việt Nam đỏ sẫm có viền kem, biên giới giữa các nước láng giềng nâu xám mảnh; tên nước láng giềng in nhạt
import math, shapefile                      # noqa: E402  (pyshp, có trong vieneuenv)
from PIL import Image, ImageDraw, ImageFont  # noqa: E402
SHP = r"D:\ban-lich-su\cach-mang-thang-8\du-lieu-bien-gioi\ne_10m_admin_0_boundary_lines_land.shp"
TEN = {"Vietnam", "China", "Laos", "Cambodia", "Thailand", "Myanmar"}
SS = 3
lop = Image.new("RGBA", (img.width * SS, img.height * SS), (0, 0, 0, 0))
d = ImageDraw.Draw(lop)


def net(P, col, w):
    r = w * SS / 2
    d.line(P, fill=col, width=max(1, round(w * SS)))
    for x, y in P:
        d.ellipse((x - r, y - r, x + r, y + r), fill=col)


vn, lang = [], []
for sr in shapefile.Reader(SHP).iterShapeRecords():
    a, b = sr.record["ADM0_LEFT"], sr.record["ADM0_RIGHT"]
    if a not in TEN or b not in TEN:
        continue
    pts, parts = sr.shape.points, list(sr.shape.parts) + [len(sr.shape.points)]
    for i in range(len(parts) - 1):
        P = [tuple(c * SS for c in m.xy(la, lo)) for lo, la in pts[parts[i]:parts[i + 1]]]
        (vn if "Vietnam" in (a, b) else lang).append(P)
KEM = (250, 244, 228, 255)
for P in lang: net(P, KEM, 5.5)
for P in lang: net(P, (120, 100, 88, 255), 2.6)
for P in vn: net(P, KEM, 10)
for P in vn: net(P, (150, 30, 45, 255), 5.2)
lop = lop.resize(img.size, Image.LANCZOS)
img = Image.alpha_composite(img.convert("RGBA"), lop)
dd = ImageDraw.Draw(img)
fnt = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 34)
for ten, la, lo in [("TRUNG QUỐC", 23.6, 108.2), ("LÀO", 19.3, 102.9), ("CAMPUCHIA", 12.9, 104.9), ("THÁI LAN", 15.2, 103.3)]:
    x, y = m.xy(la, lo)
    if 30 < x < img.width - 30 and 30 < y < img.height - 30:
        dd.text((x, y), ten, font=fnt, fill=(120, 100, 88), stroke_width=4, stroke_fill=(250, 244, 228), anchor="mm")
img = img.convert("RGB")
img.save(out / "ban_do_nen.png")
diem = {
    "viet_bac": m.xy(21.83, 105.55),    # vùng ATK Định Hoá – Tân Trào
    "ha_noi": m.xy(21.03, 105.85),
    # bốn điểm cực của đất liền Việt Nam
    "cuc_bac": m.xy(23.363, 105.316),   # Lũng Cú, Hà Giang
    "cuc_nam": m.xy(8.56, 104.83),      # Đất Mũi, Cà Mau
    "cuc_dong": m.xy(12.65, 109.46),    # Mũi Đôi, Khánh Hoà
    "cuc_tay": m.xy(22.40, 102.14),     # A Pa Chải, Điện Biên
}
(out / "ban_do_diem.json").write_text(json.dumps({k: [round(v[0], 1), round(v[1], 1)] for k, v in diem.items()}), encoding="utf-8")
print("ok", img.size, diem)
