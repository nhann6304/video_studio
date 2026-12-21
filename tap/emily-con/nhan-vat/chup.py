"""Chụp một trang HTML cục bộ thành PNG bằng Edge headless.  python chup.py trang.html ra.png 1800 2640"""
import subprocess, sys, pathlib
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
src, out, w, h = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
url = pathlib.Path(src).resolve().as_uri()
prof = pathlib.Path(__file__).resolve().parent / ".edge-prof"
subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--disk-cache-size=1", "--aggressive-cache-discard", "--hide-scrollbars", f"--user-data-dir={prof}", "--allow-file-access-from-files",
                f"--window-size={w},{h}", "--virtual-time-budget=3000", f"--screenshot={pathlib.Path(out).resolve()}", url], check=True, timeout=90)
print("ok", out)
