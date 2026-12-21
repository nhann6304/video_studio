"""Ghép giọng cuối (chạy trong thư mục tập): câu 0–1 lấy từ bản Giang thứ hai, rồi giọng phim BBC (câu 2),
rồi câu 3–24 lấy từ bản Giang thứ nhất. Hai bản cùng một lần tạo trên ElevenLabs (Eleven v4, 25/75, 18/12/2026).

Vì sao ghép hai bản: máy nghe bản 1 ra "máy bay nĩ ném bom", "cùng đông dân" ở câu mở đầu (bản 2 đọc rõ);
bản 2 lại đọc "đánh Mỹ" thành "đánh nghỉ" ở câu 14 (bản 1 đọc rõ). Chỗ nối nằm ngay đoạn chèn giọng phim nên không lộ.

Ra giong/loi-nhan-ghep.wav và giong/loi-nhan-ghep-tu.json (mốc từng chữ, gộp từ ba bản nhận dạng).
"""
import json, pathlib, subprocess
import numpy as np

HERE = pathlib.Path(__file__).resolve().parent
G = HERE / "giong"
FF = r"D:\ban-lich-su\vieneuenv\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"
SR = 44100
A_FILE, A_END = G / "giang-v3-b.mp3", 9.52      # câu 0–1: chữ "dân." tắt hẳn ở khoảng 9,36 s
CLIP = G / "bbc-cat.wav"                        # giọng phim, đã cắt 0–8,3 s và vuốt nhỏ 0,4 s cuối
B_FILE, B_START = G / "giang-v3-a.mp3", 9.66    # câu 3–24: chữ "Cánh" bắt đầu ở khoảng 9,71 s
GAP = 0.30                                      # lặng trước và sau giọng phim


def doc(p):
    raw = subprocess.run([FF, "-v", "error", "-i", str(p), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def muc(y):
    """Độ to của phần có tiếng (trung bình bình phương các khung to nhất), để chỉnh giọng phim cho bằng giọng Giang."""
    h = SR // 50
    e = np.array([np.mean(y[i:i + h] ** 2) for i in range(0, len(y) - h, h)])
    e = e[e > np.percentile(e, 60)]
    return np.sqrt(np.mean(e))


def vuot(y, vao=0.01, ra=0.03):
    y = y.copy(); a, b = int(vao * SR), int(ra * SR)
    y[:a] *= np.linspace(0, 1, a); y[-b:] *= np.linspace(1, 0, b)
    return y


ya, yb, yc = doc(A_FILE), doc(B_FILE), doc(CLIP)
pa = vuot(ya[: int(A_END * SR)])
pb = vuot(yb[int(B_START * SR):], vao=0.01, ra=0.2)
yc = yc * (muc(np.concatenate([pa, pb])) / muc(yc))
lang = np.zeros(int(GAP * SR), np.float32)
out = np.concatenate([pa, lang, yc, lang, pb])
t_clip = A_END + GAP
t_b = t_clip + len(yc) / SR + GAP

wav = G / "loi-nhan-ghep.wav"
subprocess.run([FF, "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s16le", str(wav)],
               input=np.clip(out, -1, 1).astype(np.float32).tobytes(), check=True)

wa = json.loads((G / "giang-v3-b-tu.json").read_text(encoding="utf-8"))
wb = json.loads((G / "giang-v3-a-tu.json").read_text(encoding="utf-8"))
wc = json.loads((G / "bbc-cat-tu.json").read_text(encoding="utf-8"))
words = [w for w in wa if w[1] <= A_END]
words += [[round(s + t_clip, 2), round(e + t_clip, 2), x] for s, e, x in wc]
words += [[round(s - B_START + t_b, 2), round(e - B_START + t_b, 2), x] for s, e, x in wb if s >= B_START]
(G / "loi-nhan-ghep-tu.json").write_text(json.dumps(words, ensure_ascii=False), encoding="utf-8")
print(f"{wav.name}: {len(out) / SR:.2f} s · giọng phim ở {t_clip:.2f}–{t_clip + len(yc) / SR:.2f} s · {len(words)} chữ")
