"""Đóng gói một trang HTML thành bản tự chứa: chép nội dung các <script src="..."> cục bộ (characters.js,
nhan-vat-moi.js...) vào thẳng trang. Dùng khi phải mở trang ở nơi không nạp được tệp bên cạnh
(khung trình duyệt mở dạng data:, gửi một tệp duy nhất cho người khác).

  python dong-goi.py ../xem-truoc.html                     # ra ../xem-truoc-tu-chua.html
  python dong-goi.py ../vi-du/phac-thao-mau.html ra.html

Chạy lại sau mỗi lần sửa characters.js hoặc trang gốc. Script tải từ mạng (http/https) giữ nguyên.
"""
import pathlib
import re
import sys


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    trang = pathlib.Path(sys.argv[1]).resolve()
    ra = pathlib.Path(sys.argv[2]).resolve() if len(sys.argv) > 2 else trang.with_name(trang.stem + "-tu-chua.html")
    html = trang.read_text(encoding="utf-8")

    def nhung(m):
        src = m.group(1)
        if re.match(r"^[a-z]+:", src, re.I):
            return m.group(0)
        js = (trang.parent / src).read_text(encoding="utf-8")
        return "<script>\n/* " + src + " */\n" + js.replace("</script", "<\\/script") + "\n</script>"

    html = re.sub(r'<script src="([^"]+)"></script>', nhung, html)
    ra.write_text(html, encoding="utf-8")
    print(ra, len(html) // 1024, "KB")


if __name__ == "__main__":
    main()
