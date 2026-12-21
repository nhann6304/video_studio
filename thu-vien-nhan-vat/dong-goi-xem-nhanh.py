"""Tạo xem-nhanh.html: bản preview.html tự chứa (nhúng characters.js và ảnh) để mở được
trong khung trình duyệt của app (mở dạng data: nên không nạp được tệp ngoài).
Chạy lại sau mỗi lần sửa characters.js hoặc preview.html:  python dong-goi-xem-nhanh.py
"""
import base64, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
html = open(os.path.join(HERE, "preview.html"), encoding="utf-8").read()
js = open(os.path.join(HERE, "characters.js"), encoding="utf-8").read()
html = html.replace('<script src="characters.js"></script>', "<script>\n" + js + "\n</script>")


def embed(m):
    rel = m.group(1)
    p = os.path.normpath(os.path.join(HERE, rel))
    data = base64.b64encode(open(p, "rb").read()).decode()
    return "data:image/jpeg;base64," + data


html = re.sub(r"\.\./img/([\w\-]+\.jpg)", lambda m: embed(re.match(r"(.*)", "../img/" + m.group(1))), html)
out = os.path.join(HERE, "xem-nhanh.html")
open(out, "w", encoding="utf-8").write(html)
print(out, len(html) // 1024, "KB")
