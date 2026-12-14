"""Chụp ảnh một trang HTML (bảng nhân vật, trang phác thảo) bằng Edge hoặc Chrome chạy ngầm (headless).
Chỉ dùng thư viện chuẩn của Python 3.

  python chup.py ../xem-truoc.html anh.png
  python chup.py ../vi-du/phac-thao-mau.html phac-thao.png --rong 1400 --cao 2600
  python chup.py trang.html anh.png --ti-le 0.5          # ảnh nhỏ (nửa cỡ) để gửi nhanh

Tìm trình duyệt theo thứ tự: biến môi trường TRINH_DUYET, Edge trên Windows
(C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe), Chrome, Chromium, Edge trên macOS/Linux.
"""
import argparse
import os
import pathlib
import shutil
import subprocess
import sys
import tempfile

UNG_VIEN = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
]
TEN_LENH = ["msedge", "microsoft-edge", "google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "chrome"]


def tim_trinh_duyet():
    p = os.environ.get("TRINH_DUYET")
    if p and os.path.exists(p):
        return p
    for p in UNG_VIEN:
        if os.path.exists(p):
            return p
    for t in TEN_LENH:
        p = shutil.which(t)
        if p:
            return p
    sys.exit("Không tìm thấy Edge/Chrome. Đặt biến môi trường TRINH_DUYET trỏ tới tệp chạy của trình duyệt.")


def main():
    ap = argparse.ArgumentParser(description="Chụp ảnh trang HTML bằng Edge/Chrome headless")
    ap.add_argument("trang", help="tệp .html cần chụp")
    ap.add_argument("anh", help="tệp ảnh .png xuất ra")
    ap.add_argument("--rong", type=int, default=1500, help="bề rộng cửa sổ (px), mặc định 1500")
    ap.add_argument("--cao", type=int, default=4600, help="bề cao cửa sổ (px), mặc định 4600")
    ap.add_argument("--ti-le", type=float, default=1.0, help="hệ số điểm ảnh, 0.5 cho ảnh nửa cỡ")
    ap.add_argument("--cho", type=int, default=5000, help="thời gian chờ trang chạy JS và tải font (ms)")
    a = ap.parse_args()

    trang = pathlib.Path(a.trang).resolve()
    anh = pathlib.Path(a.anh).resolve()
    if not trang.exists():
        sys.exit(f"Không có tệp {trang}")
    anh.parent.mkdir(parents=True, exist_ok=True)
    if anh.exists():
        anh.unlink()
    ho_so = tempfile.mkdtemp(prefix="bls_chup_")   # hồ sơ trình duyệt riêng, không đụng trình duyệt đang mở
    lenh = [tim_trinh_duyet(), "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
            f"--user-data-dir={ho_so}", f"--window-size={a.rong},{a.cao}", f"--force-device-scale-factor={a.ti_le}",
            f"--virtual-time-budget={a.cho}", f"--screenshot={anh}", trang.as_uri()]
    try:
        subprocess.run(lenh, timeout=120, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    finally:
        shutil.rmtree(ho_so, ignore_errors=True)
    if not anh.exists():
        sys.exit("Trình duyệt không xuất được ảnh.")
    print(anh, anh.stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main()
