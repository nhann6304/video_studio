"""Chụp ảnh bìa Short "Cánh chim bằng cõng lính qua suối" (Đại tướng Nguyễn Chí Thanh) bằng Edge headless (CDP).
Mở video.html (để dùng lại các cảnh có sẵn), nạp anh-bia.js vào trang, rồi gọi drawCover(v).
Cổng và hồ sơ Edge riêng nên không đụng bản xuất video.

  python -I chup_anh_bia.py                 # ra video/anh-bia-1.jpg, anh-bia-2.jpg, anh-bia-3.jpg
  python -I chup_anh_bia.py --v 2           # chỉ chụp phương án 2
  python -I chup_anh_bia.py --safe DIR      # chụp thêm bản có tô vùng giao diện (để soát) vào DIR
"""
import argparse, base64, json, os, pathlib, subprocess, sys, time, urllib.request
import websocket
sys.stdout.reconfigure(encoding="utf-8")

HERE = pathlib.Path(__file__).resolve().parent
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
PORT = 9357
OUT = {1: "anh-bia-1.jpg", 2: "anh-bia-2.jpg", 3: "anh-bia-3.jpg"}

ap = argparse.ArgumentParser()
ap.add_argument("--v", default="1,2,3")
ap.add_argument("--safe", default=None, help="thư mục lưu bản có tô vùng an toàn")
ap.add_argument("--q", type=int, default=95)
COVER_JS = (HERE / "anh-bia.js").read_text(encoding="utf-8")
args = ap.parse_args()

prof = os.path.join(os.environ.get("TEMP", "."), "edge_cdp_anh_bia_nct")
proc = subprocess.Popen([EDGE, "--headless=new", f"--remote-debugging-port={PORT}", f"--user-data-dir={prof}",
                         "--allow-file-access-from-files", "--no-first-run", "--hide-scrollbars", "about:blank"])
bad = False
try:
    ws_url = None
    for _ in range(60):
        try:
            tabs = json.load(urllib.request.urlopen(f"http://127.0.0.1:{PORT}/json"))
            pg = [t for t in tabs if t.get("type") == "page"]
            if pg:
                ws_url = pg[0]["webSocketDebuggerUrl"]; break
        except Exception:
            pass
        time.sleep(0.3)
    ws = websocket.create_connection(ws_url, timeout=120, suppress_origin=True)
    mid = [0]; errs = []

    def cdp(method, **params):
        mid[0] += 1
        ws.send(json.dumps({"id": mid[0], "method": method, "params": params}))
        while True:
            m = json.loads(ws.recv())
            if m.get("method") == "Runtime.exceptionThrown":
                errs.append(json.dumps(m["params"]["exceptionDetails"].get("exception", {}).get("description", ""))[:400])
            if m.get("id") == mid[0]:
                return m.get("result", {})

    def ev(expr):
        r = cdp("Runtime.evaluate", expression=expr, awaitPromise=True, returnByValue=True)
        if "exceptionDetails" in r:
            raise RuntimeError(json.dumps(r["exceptionDetails"])[:600])
        return r["result"].get("value")

    cdp("Runtime.enable"); cdp("Page.enable")
    cdp("Emulation.setDeviceMetricsOverride", width=1080, height=1920, deviceScaleFactor=1, mobile=False)

    def load(safe):
        cdp("Page.navigate", url=(HERE / "video.html").as_uri())
        time.sleep(3)
        ev("Promise.all([...document.querySelectorAll('#preload span')].map(e => { const cs = getComputedStyle(e); return document.fonts.load(`${cs.fontStyle} ${cs.fontWeight} 40px ${cs.fontFamily}`, e.textContent); })).then(() => document.fonts.ready).then(() => window.preloadImages()).then(() => true)")
        ev(COVER_JS)
        time.sleep(0.8)
        fonts = ev("[...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/\"/g, '') + ' ' + f.weight + ' ' + f.style)")
        need = ["Be Vietnam Pro 800 normal", "Lora 700 normal", "Lora 600 italic"]
        miss = [f for f in need if not any(x.startswith(f.rsplit(' ', 2)[0]) and f.split()[-2] in x and f.split()[-1] in x for x in fonts)]
        if miss:
            print("THIẾU FONT:", miss, "| đã nạp:", sorted(set(fonts))); sys.exit(1)
        if errs:
            print("LỖI JS:", *errs, sep="\n"); sys.exit(1)

    def shot(path):
        d = cdp("Page.captureScreenshot", format="jpeg", quality=args.q, clip={"x": 0, "y": 0, "width": 1080, "height": 1920, "scale": 1})
        pathlib.Path(path).write_bytes(base64.b64decode(d["data"]))

    vs = [int(x) for x in args.v.split(",")]
    load(False)
    for v in vs:
        ev(f"drawCover({v})"); time.sleep(1.5)
        rep = ev("checkSafe()")
        for r in rep:
            flag = "ổn " if r["ok"] else "LỆCH"
            if not r["ok"]: bad = True
            print(f"  PA{v} {flag} {r['text'][:22]:22s} x {r['l']:4d}–{r['r']:4d}  y {r['t']:4d}–{r['b']:4d}")
        out = HERE / "video" / OUT[v]
        shot(out); print("đã chụp", out)
    if args.safe:
        d = pathlib.Path(args.safe); d.mkdir(parents=True, exist_ok=True)
        load(True)
        for v in vs:
            ev(f"drawCover({v}, true)"); time.sleep(0.4)
            shot(d / f"safe-{v}.jpg")
        print("bản soát vùng an toàn ở", d)
finally:
    try: ws.close()
    except Exception: pass
    proc.terminate()
print("CÓ CHỮ NGOÀI VÙNG AN TOÀN" if bad else "mọi chữ quan trọng nằm trong vùng an toàn")
