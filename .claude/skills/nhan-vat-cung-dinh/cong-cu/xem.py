"""Xem và soát một trang cảnh chép từ khuon/canh-mau.html. Chỉ cần Python 3 và Edge hoặc Chrome.

  python3 xem.py canh.html --soat                       máy soát, in lỗi ra màn hình (còn LỖI thì trả mã 1)
  python3 xem.py canh.html anh.png --bang 12            bảng 12 khung cách đều cả cảnh
  python3 xem.py canh.html anh.png --bang 12 --tu 2.6 --den 3.4   soi kỹ một đoạn chuyển động
  python3 xem.py canh.html anh.png --khung 3.2          một khung đủ cỡ 1080x1920, để soi tay và mặt
"""
import argparse, html, math, pathlib, re, shutil, subprocess, sys, tempfile

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "ve-nhan-vat" / "cong-cu"))
from chup import tim_trinh_duyet  # noqa: E402  (tìm Edge/Chrome trên Windows, macOS, Linux)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("trang"); ap.add_argument("anh", nargs="?")
    ap.add_argument("--soat", action="store_true"); ap.add_argument("--bang", type=int); ap.add_argument("--khung", type=float)
    ap.add_argument("--tu", type=float); ap.add_argument("--den", type=float); ap.add_argument("--cot", type=int, default=6)
    a = ap.parse_args()
    trang = pathlib.Path(a.trang).resolve()
    if not trang.exists():
        sys.exit(f"Không có tệp {trang}")
    if not a.soat and not a.anh:
        sys.exit("Thiếu tên ảnh xuất ra")
    q, co = "soat=1", (1200, 900)
    if a.khung is not None:
        q, co = f"t={a.khung}", (1080, 1920)
    elif not a.soat:
        n = a.bang or 12
        q = f"bang={n}&cot={a.cot}" + (f"&tu={a.tu}" if a.tu is not None else "") + (f"&den={a.den}" if a.den is not None else "")
        w = 1900 // a.cot
        co = (w * a.cot, math.ceil(n / a.cot) * round(w * 1920 / 1080))
    ho_so = tempfile.mkdtemp(prefix="bls_xem_")
    lenh = [tim_trinh_duyet(), "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run", f"--user-data-dir={ho_so}",
            f"--window-size={co[0]},{co[1]}", "--virtual-time-budget=15000", "--allow-file-access-from-files"]
    try:
        if a.soat:
            r = subprocess.run(lenh + ["--dump-dom", f"{trang.as_uri()}?{q}"], capture_output=True, timeout=170)
            hong = re.search(r'<pre id="hong"[^>]*>(.*?)</pre>', r.stdout.decode("utf-8", "replace"), re.S)
            if hong:
                sys.exit(html.unescape(hong.group(1)))
            m = re.search(r'<pre id="soat">(.*?)</pre>', r.stdout.decode("utf-8", "replace"), re.S)
            if not m or not m.group(1).strip():
                sys.exit("Trang không trả kết quả soát. Mở trang bằng trình duyệt và xem lỗi ở Console.")
            chu = html.unescape(m.group(1)); print(chu)
            sys.exit(0 if "LỖI: 0" in chu else 1)
        anh = pathlib.Path(a.anh).resolve(); anh.unlink(missing_ok=True)
        r = subprocess.run(lenh + ["--enable-logging=stderr", f"--screenshot={anh}", f"{trang.as_uri()}?{q}"], capture_output=True, timeout=170)
        loi = re.findall(r'"(Uncaught[^"]*)", source: \S*?([^/\s]+\.(?:html|js))\S* \((\d+)\)', r.stderr.decode("utf-8", "replace"))
        if not anh.exists():
            sys.exit("Trình duyệt không xuất được ảnh.")
        for m, f, d in loi[:3]:
            print(f"TRANG HỎNG: {m} ({f} dòng {d})")
        print(anh)
        sys.exit(1 if loi else 0)
    finally:
        shutil.rmtree(ho_so, ignore_errors=True)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
