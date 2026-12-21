// Dựng bản nháp KHÔNG TIẾNG trên Mac từ video.html: Chrome headless (CDP qua WebSocket có sẵn của Node 22+) + ffmpeg.
//   node render-mac.mjs                      # 30 khung/giây, 3 Chrome chạy song song
//   node render-mac.mjs --fps 24 --workers 4 --outro 4
// Giống render.py (Windows): khung nào có mã băm SVG đã chụp thì lấy lại từ video/cache, chỉ chụp khung mới.
// Có giọng thật thì dùng render.py --giong trên máy Windows của kênh (dãn mốc theo tệp giọng).
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, existsSync, copyFileSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const FPS = +arg('fps', 30), WORKERS = +arg('workers', 3), OUTRO = +arg('outro', 4);
const OUT = arg('out', join(HERE, 'video', 'ban-nhap-khong-tieng.mp4'));
const CHROME = arg('chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
const CACHE = join(HERE, 'video', 'cache'), KHUNG = join(HERE, 'video', 'khung');
mkdirSync(CACHE, { recursive: true }); rmSync(KHUNG, { recursive: true, force: true }); mkdirSync(KHUNG, { recursive: true });
const URL_ = pathToFileURL(join(HERE, 'video.html')).href + '?t=0';
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function moChrome(k) {
  const port = 9640 + k, dir = join(HERE, 'video', `.chrome-${k}`);
  const p = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, '--hide-scrollbars',
    '--window-size=1080,1920', '--allow-file-access-from-files', '--remote-allow-origins=*', '--force-device-scale-factor=1', 'about:blank'], { stdio: 'ignore' });
  let ws;
  for (let i = 0; i < 60 && !ws; i++) { await sleep(250); try { const l = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); const pg = l.find(x => x.type === 'page'); if (pg) ws = pg.webSocketDebuggerUrl; } catch {} }
  if (!ws) throw new Error('không mở được Chrome ' + k);
  const sock = new WebSocket(ws); await new Promise((r, j) => { sock.onopen = r; sock.onerror = e => j(new Error('WebSocket lỗi: ' + (e.message || e.type))); });
  console.log(`Chrome ${k}: đã nối`);
  let id = 0; const cho = new Map();
  sock.onmessage = e => { const m = JSON.parse(e.data); if (m.id && cho.has(m.id)) { cho.get(m.id)(m); cho.delete(m.id); } };
  const cdp = (method, params = {}) => new Promise(r => { const i = ++id; cho.set(i, r); sock.send(JSON.stringify({ id: i, method, params })); });
  const ev = async expr => { const m = await cdp('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (m.result?.exceptionDetails) throw new Error(m.result.exceptionDetails.text + ' ' + (m.result.exceptionDetails.exception?.description || '')); return m.result?.result?.value; };
  await cdp('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false });
  await cdp('Page.enable'); await cdp('Page.navigate', { url: URL_ }); await sleep(2500);
  await ev(`Promise.all([...document.querySelectorAll('#preload span')].map(e => { const cs = getComputedStyle(e); return document.fonts.load(cs.fontStyle + ' ' + cs.fontWeight + ' 40px ' + cs.fontFamily, e.textContent); })).then(() => document.fonts.ready).then(() => window.preloadImages()).then(() => true)`);
  await ev(`setParts({ outro: ${OUTRO} })`);
  console.log(`Chrome ${k}: trang sẵn sàng`);
  const chup = async file => { const m = await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 90, clip: { x: 0, y: 0, width: 1080, height: 1920, scale: 1 } }); writeFileSync(file, Buffer.from(m.result.data, 'base64')); };
  return { p, ev, chup, dong: () => { try { sock.close(); } catch {} p.kill(); } };
}

const ds = await Promise.all(Array.from({ length: WORKERS }, (_, k) => moChrome(k)));
const dur = await ds[0].ev('getDur()'), N = Math.ceil(dur * FPS);
console.log(`thời lượng ${dur.toFixed(2)} giây · ${N} khung · ${FPS} khung/giây`);
let moi = 0, cu = 0, xong = 0; const t0 = Date.now();
await Promise.all(ds.map(async (d, k) => {
  for (let i = k; i < N; i += WORKERS) {
    const h = await d.ev(`hashAt(${(i / FPS).toFixed(4)})`), f = join(CACHE, h + '.jpg');
    if (!existsSync(f)) { await d.ev('drawLast()'); await sleep(15); await d.chup(f); moi++; } else cu++;
    copyFileSync(f, join(KHUNG, String(i).padStart(6, '0') + '.jpg'));
    if (++xong % 300 === 0) console.log(`${xong}/${N} · mới ${moi} · từ cache ${cu} · ${((Date.now() - t0) / 1000).toFixed(0)} giây`);
  }
}));
ds.forEach(d => d.dong());
execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', join(KHUNG, '%06d.jpg'), '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', '-movflags', '+faststart', OUT], { stdio: 'inherit' });
console.log(`xong: ${OUT} · khung mới ${moi}, từ cache ${cu} · ${((Date.now() - t0) / 1000).toFixed(0)} giây`);
