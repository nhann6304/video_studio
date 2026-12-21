import sys, glob, os, json, subprocess
import numpy as np
import imageio_ffmpeg
FF = imageio_ffmpeg.get_ffmpeg_exe()
def load(f):
    raw = subprocess.run([FF, "-v", "error", "-i", f, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()
from faster_whisper import WhisperModel
d = sys.argv[1]
m = WhisperModel("small", device="cpu", compute_type="int8")
out = {}
for f in sorted(glob.glob(os.path.join(d, "*.mp4"))):
    segs, info = m.transcribe(load(f), language="vi", word_timestamps=True, vad_filter=False, beam_size=5)
    words = []
    for s in segs:
        for w in s.words: words.append((round(w.start, 2), round(w.end, 2), w.word.strip()))
    out[os.path.basename(f)] = words
    print("==", os.path.basename(f))
    line, t0 = [], None
    for a, b, w in words:
        if t0 is None: t0 = a
        line.append(w)
        if w.endswith(('.', ',', '?', '!', ':')) or len(line) >= 10:
            print(f"  {t0:5.1f}-{b:5.1f}  {' '.join(line)}"); line, t0 = [], None
    if line: print(f"  {t0:5.1f}-{words[-1][1]:5.1f}  {' '.join(line)}")
json.dump(out, open(os.path.join(d, "loi.json"), "w", encoding="utf-8"), ensure_ascii=False)
