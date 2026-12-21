"""Xuất video từ video.html bằng Edge headless (CDP) + ffmpeg của kênh.

  python render.py --check 3,8,12,16,20,23,27,34,41,47,56,62,70,77,84,89   # chụp vài khung để soát
  python render.py                                               # ra cả phim (30 khung/giây)
  python render.py --nhan "D:/.../giong-nhan.mp3"                # thêm giọng Nhân từ giây 26

Âm thanh: giọng Bác lấy từ tệp audio của chủ kênh (0–25 s); không có nhạc nền (chủ kênh tự ráp).
"""
import argparse, base64, json, os, pathlib, shutil, subprocess, sys, time, urllib.request
import websocket
sys.stdout.reconfigure(encoding="utf-8")

HERE = pathlib.Path(__file__).resolve().parent
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
FF = r"D:\ban-lich-su\vieneuenv\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"
AUDIO_BAC = r"C:\Users\Admin\Downloads\audio [vocals].mp3"
PORT = 9335

ap = argparse.ArgumentParser()
ap.add_argument("--check", default=None)
ap.add_argument("--fps", type=int, default=30)
ap.add_argument("--nhan", default=None, help="tệp giọng Nhân (ElevenLabs), đặt bắt đầu ở giây 26 của Phần 1")
ap.add_argument("--tu", default=None, help="mốc thời gian từng chữ của giọng Nhân (*-tu.json); có thì khớp phụ đề theo chữ")
ap.add_argument("--gioi-thieu", default=None, help="câu giới thiệu đầu video (giọng Nhân)")
ap.add_argument("--loi-chao", default=None, help="câu chào cuối video (giọng Nhân), đặt trên thẻ kết")
ap.add_argument("--out", default=str(HERE / "video" / "ban-nhap.mp4"))
ap.add_argument("--bo-cau-cuoi", type=int, default=0, help="bỏ n câu cuối của giọng Nhân (cả tiếng và hình)")
ap.add_argument("--trich-lai", action="store_true", help="sau lời Nhân, giọng tham chiếu đọc lại câu cuối của Bác")
ap.add_argument("--chi-ghep", action="store_true", help="không chụp lại khung (dùng video/khung có sẵn), chỉ ghép lại âm thanh")
ap.add_argument("--nhac", default=None, help="nhạc nền: xuất thêm bản *-co-nhac.mp4, nhạc tự nhỏ lại khi có giọng đọc")
args = ap.parse_args()

prof = os.path.join(os.environ.get("TEMP", "."), "edge_cdp_render_bonduc")
proc = subprocess.Popen([EDGE, "--headless=new", f"--remote-debugging-port={PORT}", f"--user-data-dir={prof}",
                         "--allow-file-access-from-files", "--no-first-run", "--hide-scrollbars", "about:blank"])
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
    cdp("Page.navigate", url=(HERE / "video.html").as_uri())
    time.sleep(3)
    ev("Promise.all([...document.querySelectorAll('#preload span')].map(e => { const cs = getComputedStyle(e); return document.fonts.load(`${cs.fontStyle} ${cs.fontWeight} 40px ${cs.fontFamily}`, e.textContent); })).then(() => document.fonts.ready).then(() => true)")
    time.sleep(1.0)
    if errs:
        print("LỖI JS:", *errs, sep="\n"); sys.exit(1)

    def shot(t, path, q=92):
        ev(f"seek({t})")
        d = cdp("Page.captureScreenshot", format="jpeg", quality=q, clip={"x": 0, "y": 0, "width": 1080, "height": 1920, "scale": 1})
        open(path, "wb").write(base64.b64decode(d["data"]))

    if args.nhan:
        sys.path.insert(0, str(HERE)); import khop_giong as KG
        pairs, dur_real, seg = (KG.khop_tu(args.nhan, args.tu, args.bo_cau_cuoi) if args.tu else KG.khop(args.nhan))
        NHAN_END = seg[-1][1] + 0.25                       # cắt tiếng Nhân ngay sau câu cuối được giữ
        for (a, b), c in zip(seg, KG.CAP):
            print(f"{KG.START + a:6.2f} → {KG.START + b:6.2f}  {c[2]}")
        ev(f"setWarp({json.dumps(pairs)}, {dur_real})")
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

    PARTS = {"intro": 0, "coda": 0, "outro": 0}
    if args.gioi_thieu:
        d = dai(args.gioi_thieu); PARTS["intro"] = round(0.25 + d + 0.2, 2)
        PARTS["subsIntro"] = [[0.25 + a, 0.25 + b, c] for a, b, c in cau(args.gioi_thieu, ["Chủ tịch Hồ Chí Minh có viết trong tác phẩm Cần, kiệm, liêm, chính:"])]
    if args.loi_chao:
        PARTS["coda"] = 3.5 if args.trich_lai else 0          # giọng tham chiếu đọc lại câu cuối (21,4–24,9 s)
        d = dai(args.loi_chao); PARTS["outro"] = round(0.5 + d + 1.1, 2)
        PARTS["subsOutro"] = [[0.5 + a, 0.5 + b, c] for a, b, c in cau(args.loi_chao, ["Mình là Nhân, cảm ơn bạn đã xem hết video.", "Hẹn gặp lại bạn trên Bàn Lịch Sử nhé!"])]
    ev(f"setParts({json.dumps(PARTS, ensure_ascii=False)})")
    DUR_MAIN = ev("DUR")
    print("thời lượng: mở đầu", PARTS["intro"], "· chính", DUR_MAIN, "· trích lại", PARTS["coda"], "· thẻ kết", PARTS["outro"])
    dur = ev("getDur()")
    print("tổng", round(dur, 2), "giây")
    if args.check:
        outd = HERE / "kiem"; outd.mkdir(exist_ok=True)
        for t in [float(x) for x in args.check.split(",")]:
            shot(t, outd / f"k_{t:06.2f}.jpg")
        print("đã chụp", args.check); sys.exit(0)
    n = int(round(dur * args.fps))
    fr = HERE / "video" / "khung"
    if args.chi_ghep and fr.exists() and len(list(fr.glob("*.jpg"))) == n:
        print("dùng lại", n, "khung có sẵn")
    else:
        if fr.exists():
            shutil.rmtree(fr)
        fr.mkdir(parents=True)
        t0 = time.time()
        for i in range(n):
            shot(i / args.fps, fr / f"{i:05d}.jpg", 90)
            if i % 300 == 0:
                print(f"{i}/{n} khung, {time.time() - t0:.0f}s", flush=True)
finally:
    try: ws.close()
    except Exception: pass
    proc.terminate()

# ghép video + âm thanh (không nhạc nền)
out = pathlib.Path(args.out); out.parent.mkdir(parents=True, exist_ok=True)
cmd = [FF, "-y", "-framerate", str(args.fps), "-i", str(fr / "%05d.jpg"), "-i", AUDIO_BAC]
I0 = PARTS["intro"]
LN = "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100"   # giọng to rõ, đều nhau (chuẩn YouTube/TikTok)
def dl(sec): ms = int(round(sec * 1000)); return f"adelay={ms}|{ms}"
flt = "[0:v]scale=out_range=tv:out_color_matrix=bt709,format=yuv420p[v];[1:a]aformat=channel_layouts=stereo,asplit=2[b1][b2]"
flt += f";anullsrc=r=44100:cl=stereo,atrim=0:{dur}[nen]"
flt += f";[b1]atrim=0:25,afade=t=out:st=24.75:d=0.25,asetpts=N/SR/TB,{LN},{dl(I0)}[bac]"
lab, k = ["[nen]", "[bac]"], 2
if args.nhan:
    cmd += ["-i", args.nhan]; flt += f";[{k}:a]aformat=channel_layouts=stereo,atrim=0:{NHAN_END:.3f},afade=t=out:st={NHAN_END - 0.12:.3f}:d=0.12,{LN},{dl(I0 + 26.0)}[nhan]"; lab.append("[nhan]"); k += 1
if args.gioi_thieu:
    cmd += ["-i", args.gioi_thieu]; flt += f";[{k}:a]aformat=channel_layouts=stereo,{LN},{dl(0.25)}[gt]"; lab.append("[gt]"); k += 1
if PARTS["coda"]:
    flt += f";[b2]atrim=21.4:24.9,asetpts=N/SR/TB,afade=t=in:d=0.08,afade=t=out:st=3.3:d=0.2,{LN},{dl(I0 + DUR_MAIN)}[coda]"; lab.append("[coda]")
else:
    flt += ";[b2]anullsink"
if args.loi_chao:
    cmd += ["-i", args.loi_chao]; flt += f";[{k}:a]aformat=channel_layouts=stereo,{LN},{dl(I0 + DUR_MAIN + PARTS['coda'] + 0.5)}[chao]"; lab.append("[chao]"); k += 1
flt += f";{''.join(lab)}amix=inputs={len(lab)}:normalize=0:duration=longest,apad=whole_dur={dur},atrim=0:{dur},alimiter=limit=0.95[a]"
amap = "[a]"
cmd += ["-filter_complex", flt, "-map", "[v]", "-map", amap, "-color_range", "tv", "-colorspace", "bt709", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "medium",
        "-c:a", "aac", "-b:a", "192k", "-t", str(dur), "-movflags", "+faststart", str(out)]
subprocess.run(cmd, check=True)
print("XONG", out, round(out.stat().st_size / 1e6, 1), "MB")

# bản có nhạc nền: giữ nguyên hình, nhạc chuẩn hoá nhỏ (-24 LUFS) và tự nén xuống khi có giọng (sidechain)
if args.nhac:
    out2 = out.with_name(out.stem + "-co-nhac.mp4")
    fm = (f"[1:a]aformat=channel_layouts=stereo,atrim=start=1.0,asetpts=N/SR/TB,loudnorm=I=-21:TP=-3,aresample=44100,atrim=0:{dur},asetpts=N/SR/TB,"
          f"afade=t=in:d=0.15,afade=t=out:st={max(0, dur - 2.5):.2f}:d=2.5[m];"
          "[0:a]asplit=2[v1][v2];[m][v1]sidechaincompress=threshold=0.05:ratio=3:attack=20:release=400[md];"
          "[v2][md]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]")
    subprocess.run([FF, "-y", "-i", str(out), "-stream_loop", "-1", "-i", args.nhac, "-filter_complex", fm, "-map", "0:v", "-map", "[a]",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", str(dur), "-movflags", "+faststart", str(out2)], check=True)
    print("XONG", out2, round(out2.stat().st_size / 1e6, 1), "MB")
