"""Xuất video "Cánh chim bằng cõng lính qua suối" (Nguyễn Chí Thanh) từ video.html bằng Edge headless (CDP) + ffmpeg.

  python render.py --check 2,9,14                       # chụp vài khung để soát (thời lượng ước tính)
  python render.py --giong giong/loi-nhan.wav --tu giong/loi-nhan-tu.json --loi-chao giong/loi-chao.mp3 --nhac giong/nhac-nen.mp3

Dựng theo phần (GHI-CHU-DUNG-NHANH.md ở tập Bốn đức):
  - Mỗi khung là một chuỗi SVG. Trang tính mã băm của chuỗi đó; khung đã chụp nằm trong video/cache/<mã>.jpg.
    Sửa một cảnh thì chỉ các khung của cảnh đó đổi mã và phải chụp lại; các khung khác lấy lại từ cache.
  - Chụp song song bằng nhiều Edge chạy nền (--workers, mặc định 3).
  - --chi-ghep: không đụng tới hình, chỉ ghép lại âm thanh.
"""
import argparse, base64, hashlib, json, os, pathlib, shutil, subprocess, sys, threading, time, urllib.request
import websocket
sys.stdout.reconfigure(encoding="utf-8")

HERE = pathlib.Path(__file__).resolve().parent
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
FF = r"D:\ban-lich-su\vieneuenv\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"
PORT0 = 9470
Q = 90

ap = argparse.ArgumentParser()
ap.add_argument("--check", default=None)
ap.add_argument("--fps", type=int, default=30)
ap.add_argument("--giong", default=None, help="tệp giọng Nhân liền một mạch: mở đầu + lời Bác + phần kể (đặt ở giây START)")
ap.add_argument("--tu", default=None, help="mốc thời gian từng chữ của tệp giọng (*-tu.json)")
ap.add_argument("--loi-chao", default=None, help="câu chào cuối video, đặt trên thẻ kết")
ap.add_argument("--outro", type=float, default=None, help="thẻ kết không lời, dài bao nhiêu giây (bản nháp)")
ap.add_argument("--nhac", default=None, help="nhạc nền: xuất thêm bản *-co-nhac.mp4, nhạc tự nhỏ lại khi có giọng đọc")
ap.add_argument("--am", default=None, help="tệp âm thanh đã ghép sẵn theo thời gian video (vd: chỉ có giọng Bác, chưa có giọng Nhân), đặt ở giây 0")
ap.add_argument("--out", default=str(HERE / "video" / "ban-nhap.mp4"))
ap.add_argument("--nhac-giam", type=float, default=0, help="nhạc nhỏ còn một nửa từ giây 0 tới giây này (đoạn đọc thơ mở đầu), rồi to dần trong 1,5 giây")
ap.add_argument("--workers", type=int, default=3)
ap.add_argument("--nhac-lufs", type=float, default=-21, help="độ to nhạc nền (LUFS); nhạc Trăng khuyết (giong/nhac-trang-khuyet.mp3) dùng -25 như tập Trăng kia khuyết. "
                "Bản canh-chim-bang-v1-nhac-2.mp4 (nhạc giong/nhac-nen-2.mp3, chủ kênh chê -21 quá nhỏ) trộn tay bằng ffmpeg: nhạc từ giây 153.3, "
                "loudnorm -14, sidechaincompress ratio 2 (ra khoảng -19 LUFS, dưới giọng 5 dB); cả bài -12.9 LUFS")
ap.add_argument("--chi-ghep", action="store_true", help="không chụp lại khung (dùng video/khung có sẵn), chỉ ghép lại âm thanh")
args = ap.parse_args()

sys.path.insert(0, str(HERE)); import khop_giong as KG


def dai(path):
    o = subprocess.run([FF, "-hide_banner", "-i", path], capture_output=True, text=True, encoding="utf-8", errors="ignore").stderr
    h, m, x = o.split("Duration: ")[1].split(",")[0].split(":"); return int(h) * 3600 + int(m) * 60 + float(x)


def cau(path, mau):
    """Phụ đề theo mốc chữ nhận dạng: mau = danh sách câu; mỗi câu bắt đầu ở chữ đầu tiên của nó."""
    tu = pathlib.Path(path).with_name(pathlib.Path(path).stem + "-tu.json")
    w = json.loads(tu.read_text(encoding="utf-8")) if tu.exists() else []
    if not w: return [[0.0, dai(path), " ".join(mau)]]
    out, j = [], 0
    for k, c in enumerate(mau):
        a = w[j][0]; n = len(c.split()); j2 = min(len(w) - 1, j + n - 1)
        out.append([a, w[j2][1] if k < len(mau) - 1 else w[-1][1] + 0.3, c]); j = min(len(w) - 1, j2 + 1)
    return out


# ---------- thời lượng, khớp giọng ----------
WARP = None
if args.giong:
    pairs, dur_main, seg = KG.khop_tu(args.giong, args.tu)
    for (a, b), c in zip(seg, KG.CAP):
        print(f"{KG.START + a:6.2f} → {KG.START + b:6.2f}  {c[2]}")
    WARP = (pairs, dur_main)
PARTS = {"intro": 0, "coda": 0, "outro": args.outro or 0}
if args.loi_chao:
    d = dai(args.loi_chao); PARTS["outro"] = round(0.5 + d + 1.1, 2)
    CHAO = ["Mình là Nhân, cảm ơn bạn đã xem hết video.", "Hẹn gặp lại bạn trên Bàn Lịch Sử nhé!"]
    if "ngan" in pathlib.Path(args.loi_chao).stem: CHAO = CHAO[1:]      # thẻ kết rút gọn: chỉ câu hẹn gặp lại
    PARTS["subsOutro"] = [[0.5 + a, 0.5 + b, c] for a, b, c in cau(args.loi_chao, CHAO)]

# chữ ký tài nguyên ảnh ngoài (đổi ảnh nền thì mọi khung dùng ảnh đó tự chụp lại)
SIG = hashlib.md5("".join(f"{p.name}:{p.stat().st_mtime_ns};" for p in sorted((HERE / "tai-nguyen").glob("*"))).encode()).hexdigest()[:8]


class Edge:
    def __init__(self, k):
        self.prof = os.path.join(os.environ.get("TEMP", "."), f"edge_cdp_render_emily_{k}")
        self.port = PORT0 + k
        self.proc = subprocess.Popen([EDGE, "--headless=new", f"--remote-debugging-port={self.port}", f"--user-data-dir={self.prof}",
                                      "--allow-file-access-from-files", "--no-first-run", "--hide-scrollbars", "about:blank"])
        ws_url = None
        for _ in range(80):
            try:
                tabs = json.load(urllib.request.urlopen(f"http://127.0.0.1:{self.port}/json"))
                pg = [t for t in tabs if t.get("type") == "page"]
                if pg: ws_url = pg[0]["webSocketDebuggerUrl"]; break
            except Exception:
                pass
            time.sleep(0.3)
        self.ws = websocket.create_connection(ws_url, timeout=180, suppress_origin=True)
        self.mid = 0; self.errs = []
        self.cdp("Runtime.enable"); self.cdp("Page.enable")
        self.cdp("Emulation.setDeviceMetricsOverride", width=1080, height=1920, deviceScaleFactor=1, mobile=False)
        self.cdp("Page.navigate", url=(HERE / "video.html").as_uri())
        time.sleep(3)
        self.ev("Promise.all([...document.querySelectorAll('#preload span')].map(e => { const cs = getComputedStyle(e); return document.fonts.load(`${cs.fontStyle} ${cs.fontWeight} 40px ${cs.fontFamily}`, e.textContent); })).then(() => document.fonts.ready).then(() => window.preloadImages()).then(() => true)")
        time.sleep(0.5)
        if self.errs:
            print("LỖI JS:", *self.errs, sep="\n"); raise SystemExit(1)
        if WARP: self.ev(f"setWarp({json.dumps(WARP[0])}, {WARP[1]})")
        self.ev(f"setParts({json.dumps(PARTS, ensure_ascii=False)})")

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
        if "exceptionDetails" in r:
            raise RuntimeError(json.dumps(r["exceptionDetails"])[:600])
        return r["result"].get("value")

    def shot_to(self, path, q=Q):
        d = self.cdp("Page.captureScreenshot", format="jpeg", quality=q, clip={"x": 0, "y": 0, "width": 1080, "height": 1920, "scale": 1})
        open(path, "wb").write(base64.b64decode(d["data"]))

    def close(self):
        try: self.ws.close()
        except Exception: pass
        self.proc.terminate()


def link(src, dst):
    try: os.link(src, dst)
    except OSError: shutil.copyfile(src, dst)


e0 = Edge(0)
try:
    DUR_MAIN = e0.ev("DUR"); dur = e0.ev("getDur()")
    print("thời lượng: chính", DUR_MAIN, "· thẻ kết", PARTS["outro"], "· tổng", round(dur, 2), "giây")
    if args.check:
        outd = HERE / "kiem"; outd.mkdir(exist_ok=True)
        for t in [float(x) for x in args.check.split(",")]:
            e0.ev(f"seek({t})"); e0.shot_to(outd / f"k_{t:06.2f}.jpg", 92)
        print("đã chụp", args.check); raise SystemExit(0)
finally:
    if args.check or args.chi_ghep: e0.close()

n = int(round(dur * args.fps))
fr = HERE / "video" / "khung"; cache = HERE / "video" / "cache"
if args.chi_ghep and fr.exists() and len(list(fr.glob("*.jpg"))) == n:
    print("dùng lại", n, "khung có sẵn")
else:
    if args.chi_ghep: e0 = Edge(0)
    if fr.exists(): shutil.rmtree(fr)
    fr.mkdir(parents=True); cache.mkdir(parents=True, exist_ok=True)
    stat = {"moi": 0, "cu": 0}; lock = threading.Lock(); t0 = time.time()

    def run(k, ed):
        for i in range(k, n, args.workers):
            for lan in range(3):                     # thử lại khi Edge trả lỗi, để không mất khung
                try:
                    h = ed.ev(f"hashAt({i / args.fps})")
                    c = cache / f"{h}_{SIG}_{Q}.jpg"
                    if not c.exists():
                        tmp = c.with_name(c.stem + f"_{k}.tmp")
                        ed.ev("drawLast()"); ed.shot_to(tmp); os.replace(tmp, c)
                        with lock: stat["moi"] += 1
                    else:
                        with lock: stat["cu"] += 1
                    link(c, fr / f"{i:05d}.jpg"); break
                except Exception as e:
                    print(f"lỗi khung {i} (lần {lan + 1}): {str(e)[:160]}", flush=True); time.sleep(1)
                    # Edge chạy ngầm bị ngắt (WinError 10054): mở lại cửa sổ Edge của luồng này rồi thử tiếp
                    try: ed.close()
                    except Exception: pass
                    time.sleep(2)
                    try: ed = Edge(k); eds[k] = ed
                    except Exception as e2: print(f"không mở lại được Edge {k}: {str(e2)[:120]}", flush=True)
            if k == 0 and (i // args.workers) % 150 == 0:
                print(f"{i}/{n} khung · chụp mới {stat['moi']} · lấy lại {stat['cu']} · {time.time() - t0:.0f}s", flush=True)

    eds = [e0] + [Edge(k) for k in range(1, args.workers)]
    try:
        th = [threading.Thread(target=run, args=(k, ed)) for k, ed in enumerate(eds)]
        for x in th: x.start()
        for x in th: x.join()
    finally:
        for ed in eds: ed.close()
    thieu = [i for i in range(n) if not (fr / f"{i:05d}.jpg").exists()]
    if thieu: print("THIẾU", len(thieu), "khung, ví dụ", thieu[:10]); raise SystemExit(1)
    print(f"xong {n} khung · chụp mới {stat['moi']} · lấy lại {stat['cu']} · {time.time() - t0:.0f}s")

# ---------- ghép hình + âm thanh ----------
out = pathlib.Path(args.out); out.parent.mkdir(parents=True, exist_ok=True)
LN = "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100"
def dl(sec): ms = int(round(sec * 1000)); return f"adelay={ms}|{ms}"
cmd = [FF, "-y", "-framerate", str(args.fps), "-i", str(fr / "%05d.jpg")]
flt = "[0:v]scale=out_range=tv:out_color_matrix=bt709,format=yuv420p[v]"
flt += f";anullsrc=r=44100:cl=stereo,atrim=0:{dur}[nen]"
lab, k = ["[nen]"], 1
if args.giong:
    cmd += ["-i", args.giong]; flt += f";[{k}:a]aformat=channel_layouts=stereo,{LN},{dl(KG.START)}[g]"; lab.append("[g]"); k += 1
if args.am:
    cmd += ["-i", args.am]; flt += f";[{k}:a]aformat=channel_layouts=stereo,aresample=44100[am]"; lab.append("[am]"); k += 1
if args.loi_chao:
    cmd += ["-i", args.loi_chao]; flt += f";[{k}:a]aformat=channel_layouts=stereo,{LN},{dl(DUR_MAIN + 0.5)}[chao]"; lab.append("[chao]"); k += 1
flt += f";{''.join(lab)}amix=inputs={len(lab)}:normalize=0:duration=longest,apad=whole_dur={dur},atrim=0:{dur},alimiter=limit=0.95[a]"
cmd += ["-filter_complex", flt, "-map", "[v]", "-map", "[a]", "-color_range", "tv", "-colorspace", "bt709", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "medium",
        "-c:a", "aac", "-b:a", "192k", "-t", str(dur), "-movflags", "+faststart", str(out)]
subprocess.run(cmd, check=True)
print("XONG", out, round(out.stat().st_size / 1e6, 1), "MB")

if args.nhac:
    out2 = out.with_name(out.stem + "-co-nhac.mp4")
    fm = (f"[1:a]aformat=channel_layouts=stereo,atrim=start=1.0,asetpts=N/SR/TB,loudnorm=I={args.nhac_lufs:g}:TP=-3,aresample=44100,atrim=0:{dur},asetpts=N/SR/TB,"
          + (f"volume='if(lt(t,{args.nhac_giam:g}),0.5,if(lt(t,{args.nhac_giam + 1.5:g}),0.5+0.5*(t-{args.nhac_giam:g})/1.5,1))':eval=frame," if args.nhac_giam else "") +
          f"afade=t=in:d=0.15,afade=t=out:st={max(0, dur - 2.5):.2f}:d=2.5[m];"
          "[0:a]asplit=2[v1][v2];[m][v1]sidechaincompress=threshold=0.05:ratio=3:attack=20:release=400[md];"
          "[v2][md]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]")
    subprocess.run([FF, "-y", "-i", str(out), "-stream_loop", "-1", "-i", args.nhac, "-filter_complex", fm, "-map", "0:v", "-map", "[a]",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", str(dur), "-movflags", "+faststart", str(out2)], check=True)
    print("XONG", out2, round(out2.stat().st_size / 1e6, 1), "MB")
