import sys, os, subprocess, imageio_ffmpeg
from PIL import Image, ImageDraw, ImageFont
FF = imageio_ffmpeg.get_ffmpeg_exe()
d, out = sys.argv[1], sys.argv[2]
ids = sys.argv[3].split(',')
T = [float(x) for x in sys.argv[4].split(',')]
W, H = 180, 320
try: font = ImageFont.truetype("arial.ttf", 18)
except Exception: font = ImageFont.load_default()
sheet = Image.new("RGB", (W * len(T) + 120, (H + 6) * len(ids)), "white")
dr = ImageDraw.Draw(sheet)
for r, vid in enumerate(ids):
    f = os.path.join(d, vid + "_dau.mp4")
    dr.text((4, r * (H + 6) + H // 2), vid[:11], fill="black", font=font)
    for c, t in enumerate(T):
        raw = subprocess.run([FF, "-v", "error", "-ss", str(t), "-i", f, "-frames:v", "1", "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
        if len(raw) == W * H * 3:
            im = Image.frombytes("RGB", (W, H), raw)
            sheet.paste(im, (120 + c * W, r * (H + 6)))
        dr.rectangle([120 + c * W, r * (H + 6), 120 + c * W + 46, r * (H + 6) + 22], fill="black")
        dr.text((122 + c * W, r * (H + 6) + 1), f"{t:g}s", fill="yellow", font=font)
sheet.save(out, quality=88)
print(out, sheet.size)
