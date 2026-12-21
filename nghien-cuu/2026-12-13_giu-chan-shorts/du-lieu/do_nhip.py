import json, os, subprocess, sys, numpy as np, imageio_ffmpeg
FF = imageio_ffmpeg.get_ffmpeg_exe()
d = sys.argv[1]
loi = json.load(open(os.path.join(d, "loi.json"), encoding="utf-8"))
DROP = {'pSuiC4pK3SE':(25,'4-7'),'BR2p6Cfl8Ac':(20,'3-6'),'eItOoUGmdI8':(13,'3-6'),'7jORKLlYjMY':(17,'5-8'),'aGWinPq2bzc':(15,'4-7'),
        'aZZlTaUwGas':(26,'5-8'),'VhDnwFL8-bw':(19,'4-7'),'nesT7AH7h6k':(20,'4-7'),'uqRHgyO4yBA':(11,'8-11'),'ovvWVc1JNs8':(7,'2-5'),'A2ZgeCBpjzU':(None,'-')}
W, H, FPS = 72, 128, 4
print(f"{'video':12s} {'tụt 3s':>7s} {'ở đâu':>6s} {'im lặng đầu':>11s} {'khoảng lặng dài nhất 2-8s':>26s} {'đổi cảnh 0-4s':>13s} {'đổi cảnh 4-8s':>13s} {'chuyển động 4-8s':>16s}")
for vid,(drop,where) in DROP.items():
    f = os.path.join(d, vid + "_dau.mp4")
    raw = subprocess.run([FF,"-v","error","-t","12","-i",f,"-vf",f"fps={FPS},scale={W}:{H}","-f","rawvideo","-pix_fmt","gray","-"],capture_output=True).stdout
    fr = np.frombuffer(raw,np.uint8).reshape(-1,H,W).astype(np.float32)
    diff = np.abs(np.diff(fr,axis=0)).mean(axis=(1,2))     # diff[i] giua khung i va i+1, thoi diem (i+1)/FPS
    t = (np.arange(len(diff))+1)/FPS
    cut = diff > 18
    c04 = int(cut[(t>0.3)&(t<=4)].sum()); c48 = int(cut[(t>4)&(t<=8)].sum())
    mot48 = float(np.median(diff[(t>4)&(t<=8)]))
    words = loi[vid + "_dau.mp4"]
    first = words[0][0] if words else None
    gaps = [(words[i+1][0]-words[i][1], words[i][1]) for i in range(len(words)-1) if 2 <= words[i][1] <= 8]
    g = max(gaps) if gaps else (0,0)
    print(f"{vid:12s} {str(drop)+'%' if drop else '-':>7s} {where:>6s} {first:9.1f}s  {g[0]:6.1f}s lúc {g[1]:4.1f}s            {c04:6d}        {c48:6d}        {mot48:8.2f}")
