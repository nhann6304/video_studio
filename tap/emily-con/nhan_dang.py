"""Nhận dạng giọng (faster-whisper) để nghe soát và lấy mốc từng chữ: python nhan_dang.py giong/x.mp3 [mo_hinh]
Ra giong/x-tu.json ([đầu, cuối, chữ]) và giong/x-chu.txt (cả bài)."""
import json, pathlib, subprocess, sys
import numpy as np
FF = r"D:\ban-lich-su\vieneuenv\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"
from faster_whisper import WhisperModel
p = pathlib.Path(sys.argv[1]); name = sys.argv[2] if len(sys.argv) > 2 else "medium"
m = WhisperModel(name, device="cpu", compute_type="int8")
pcm = subprocess.run([FF, "-v", "error", "-i", str(p), "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout
audio = np.frombuffer(pcm, np.float32)
segs, _ = m.transcribe(audio, language="vi", word_timestamps=True, vad_filter=False, beam_size=5)
words, text = [], []
for s in segs:
    text.append(s.text.strip())
    for w in s.words: words.append([round(w.start, 2), round(w.end, 2), w.word.strip()])
p.with_name(p.stem + "-tu.json").write_text(json.dumps(words, ensure_ascii=False), encoding="utf-8")
p.with_name(p.stem + "-chu.txt").write_text(" ".join(text), encoding="utf-8")
print(p.name, len(words), "chữ")
