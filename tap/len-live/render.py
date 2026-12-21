"""Xuất đoạn kết LIVE (ghép sau thẻ kết video Nguyễn Chí Thanh) từ video.html bằng Edge headless (CDP) + ffmpeg.

  python render.py --check 1,3,5.5,9,11.5          # chụp vài khung vào kiem/ để soát
  python render.py                                  # bản nháp không lời -> video/doan-ket-live-nhap.mp4
  python render.py --giong giong/loi-nhan.mp3 --cap giong/cap.json --out video/doan-ket-live.mp4
      --cap: mốc phụ đề thật [[đầu, cuối], ...] cho 6 đoạn phụ đề, tính theo giây trong video (giọng đặt ở giây --dat, mặc định 0,5)

Ghép vào cuối video Nguyễn Chí Thanh (crossfade 0,4 giây, nền hai đoạn giống nhau): xem kich-ban.md.
"""
import argparse, base64, json, os, pathlib, shutil, subprocess, sys, threading, time, urllib.request
import websocket
sys.stdout.reconfigure(encoding="utf-8")

HERE = pathlib.Path(__file__).resolve().parent
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
FF = r"D:\ban-lich-su\vieneuenv\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"
PORT = 9471

ap = argparse.ArgumentParser()
ap.add_argument("--check", default=None)
ap.add_argument("--fps", type=int, default=30)
ap.add_argument("--giong", default=None)
ap.add_argument("--dat", type=float, default=0.5, help="giây đặt tệp giọng")
ap.add_argument("--cap", default=None)
ap.add_argument("--dur", type=float, default=None, help="độ dài cả đoạn (mặc định theo video.html)")
ap.add_argument("--workers", type=int, default=4)
ap.add_argument("--out", default=str(HERE / "video" / "doan-ket-live-nhap.mp4"))
args = ap.parse_args()

class Edge:
    def __init__(self, k):
        self.port = PORT + k
        prof = os.path.join(os.environ.get("TEMP", "."), f"edge_cdp_len_live_{k}")
        self.proc = subprocess.Popen([EDGE, "--headless=new", f"--remote-debugging-port={self.port}", f"--user-data-dir={prof}",
                                      "--allow-file-access-from-files", "--no-first-run", "--hide-scrollbars", "about:blank"])
        ws_url = None
        for _ in range(80):
            try:
                pg = [x for x in json.load(urllib.request.urlopen(f"http://127.0.0.1:{self.port}/json")) if x.get("type") == "page"]
                if pg: ws_url = pg[0]["webSocketDebuggerUrl"]; break
            except Exception:
                pass
            time.sleep(0.3)
        self.ws = websocket.create_connection(ws_url, timeout=120, suppress_origin=True)
        self.mid = 0; self.errs = []
        self.cdp("Runtime.enable"); self.cdp("Page.enable")
        self.cdp("Emulation.setDeviceMetricsOverride", width=1080, height=1920, deviceScaleFactor=1, mobile=False)
        self.cdp("Page.navigate", url=(HERE / "video.html").as_uri()); time.sleep(3)
        self.ev("Promise.all([...document.querySelectorAll('#preload span')].map(e => { const cs = getComputedStyle(e); return document.fonts.load(`${cs.fontStyle} ${cs.fontWeight} 40px ${cs.fontFamily}`, e.textContent); })).then(() => document.fonts.ready).then(() => true)")
        time.sleep(0.5)
        if self.errs: print("LỖI JS:", *self.errs, sep="\n"); raise SystemExit(1)
        if args.cap:
            cap = json.loads(pathlib.Path(args.cap).read_text(encoding="utf-8"))
            self.ev(f"setCap({json.dumps(cap)}, {args.dur or cap[-1][1] + 1.0})")
        elif args.dur:
            self.ev(f"setCap([], {args.dur})")

    def cdp(self, method, **params):
        self.mid += 1
        self.ws.send(json.dumps({"id": self.mid, "method": method, "params": params}))
        while True:
            m = json.loads(self.ws.recv())
            if m.get("method") == "Runtime.exceptionThrown":
                self.errs.append(json.dumps(m["params"]["exceptionDetails"].get("exception", {}).get("description", ""))[:400])
            if m.get("id") == self.mid:
                return m.get("result", {})

    def ev(self, expr):
        r = self.cdp("Runtime.evaluate", expression=expr, awaitPromise=True, returnByValue=True)
        if "exceptionDetails" in r: raise RuntimeError(json.dumps(r["exceptionDetails"])[:600])
        return r["result"].get("value")

    def shot(self, path, q=90):
        d = self.cdp("Page.captureScreenshot", format="jpeg", quality=q, clip={"x": 0, "y": 0, "width": 1080, "height": 1920, "scale": 1})
        open(path, "wb").write(base64.b64decode(d["data"]))

    def close(self):
        try: self.ws.close()
        except Exception: pass
        self.proc.terminate()


e0 = Edge(0)
dur = e0.ev("getDur()")
print("độ dài", round(dur, 2), "giây")
if args.check:
    outd = HERE / "kiem"; outd.mkdir(exist_ok=True)
    for t in [float(x) for x in args.check.split(",")]:
        e0.ev(f"seek({t})"); e0.shot(outd / f"k_{t:05.2f}.jpg", 92)
    e0.close(); print("đã chụp", args.check); raise SystemExit(0)
n = int(round(dur * args.fps))
fr = HERE / "video" / "khung"
if fr.exists(): shutil.rmtree(fr)
fr.mkdir(parents=True)
t0 = time.time()
eds = [e0] + [Edge(k) for k in range(1, args.workers)]


def run(k, ed):
    for i in range(k, n, args.workers):
        for lan in range(3):
            try:
                ed.ev(f"seek({i / args.fps})"); ed.shot(fr / f"{i:05d}.jpg"); break
            except Exception as e:
                print(f"lỗi khung {i} (lần {lan + 1}): {str(e)[:160]}", flush=True); time.sleep(1)
        if k == 0 and (i // args.workers) % 30 == 0: print(f"{i}/{n} khung · {time.time() - t0:.0f}s", flush=True)


try:
    th = [threading.Thread(target=run, args=(k, ed)) for k, ed in enumerate(eds)]
    for x in th: x.start()
    for x in th: x.join()
finally:
    for ed in eds: ed.close()
thieu = [i for i in range(n) if not (fr / f"{i:05d}.jpg").exists()]
if thieu: print("THIẾU", len(thieu), "khung", thieu[:10]); raise SystemExit(1)
print(f"xong {n} khung · {time.time() - t0:.0f}s")

out = pathlib.Path(args.out); out.parent.mkdir(parents=True, exist_ok=True)
cmd = [FF, "-y", "-framerate", str(args.fps), "-i", str(fr / "%05d.jpg")]
flt = f"[0:v]scale=out_range=tv:out_color_matrix=bt709,format=yuv420p[v];anullsrc=r=44100:cl=stereo,atrim=0:{dur}[nen]"
if args.giong:
    ms = int(round(args.dat * 1000))
    cmd += ["-i", args.giong]
    flt += f";[1:a]aformat=channel_layouts=stereo,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100,adelay={ms}|{ms}[g];[nen][g]amix=inputs=2:normalize=0:duration=first[a]"
else:
    flt += ";[nen]anull[a]"
cmd += ["-filter_complex", flt, "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
        "-c:a", "aac", "-b:a", "192k", "-t", f"{dur:.3f}", "-movflags", "+faststart", str(out)]
subprocess.run(cmd, check=True, capture_output=True)
print("xong", out)
