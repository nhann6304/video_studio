"""Ghép tiếng cho video hình đã dựng trên Mac (render-mac.mjs): giọng Nhân + (tuỳ chọn) nhạc nền.

python3 tron_tieng.py video/ban-nhap-khong-tieng.mp4 --giong giong/loi-nhan.mp3 [--nhac ../../music/Borderless_Aakash_Gandhi.mp3]
Ra <tên>-co-giong.mp4 (chỉ giọng) và, nếu có --nhac, <tên>-co-nhac.mp4.
Giọng đặt ở giây BAT_DAU (0,3) như mốc phụ đề trong tao_loi.py, chuẩn -14 LUFS.
Nhạc kiểu "hòa" như baldwin-iv/tron_nhac.py: -19,5 LUFS, khoét 2,5 kHz, nhỏ đi nhẹ khi có giọng, vào 1,5 s, tắt dần 3 s.
"""
import argparse, pathlib, subprocess
BAT_DAU = 0.3
ap = argparse.ArgumentParser()
ap.add_argument('video'); ap.add_argument('--giong', required=True); ap.add_argument('--nhac')
ap.add_argument('--giong-lufs', type=float, default=-14); ap.add_argument('--nhac-lufs', type=float, default=-19.5)
ap.add_argument('--khoet', type=float, default=5); ap.add_argument('--deu', action='store_true')
a = ap.parse_args()
v = pathlib.Path(a.video)
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(v)],
                           capture_output=True, text=True).stdout)
ms = int(BAT_DAU * 1000)
G = (f"[1:a]aformat=channel_layouts=stereo,loudnorm=I={a.giong_lufs:g}:TP=-1.5:LRA=11,aresample=44100,"
     f"adelay={ms}|{ms},apad=whole_dur={dur:.3f},atrim=0:{dur:.3f}")


MASTER = -11.5   # mức tổng của kênh (như ep4_audio_v5._master_loud); chủ kênh chê bản -14 LUFS nghe "dẹt"


def chay(out, flt, extra):
    tmp = out.with_suffix('.tron.wav')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(v), '-i', a.giong, *extra, '-filter_complex', flt,
                    '-map', '[a]', '-t', f'{dur:.3f}', str(tmp)], check=True)
    log = subprocess.run(['ffmpeg', '-i', str(tmp), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    I = float(log.split('Integrated loudness:')[1].split('I:')[1].split('LUFS')[0])
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(v), '-i', str(tmp), '-filter_complex',
                    f'[1:a]volume={MASTER - I - 0.9:.2f}dB,alimiter=limit=0.89:attack=3:release=60[a]',
                    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', f'{dur:.3f}',
                    '-movflags', '+faststart', str(out)], check=True)
    tmp.unlink()
    print('XONG', out, round(dur, 2), 'giây', round(out.stat().st_size / 1e6, 1), 'MB · trước master', I, 'LUFS')


chay(v.with_name(v.stem.replace('-khong-tieng', '') + '-co-giong.mp4'), G + ',alimiter=limit=0.95[a]', [])
if a.nhac:
    DEU = 'dynaudnorm=f=500:g=21:p=0.5:m=4,' if a.deu else ''
    flt = (G + '[g];'
           f"[2:a]aformat=channel_layouts=stereo,{DEU}loudnorm=I={a.nhac_lufs:g}:TP=-3,aresample=44100,"
           f"equalizer=f=2500:width_type=o:w=1.6:g=-{a.khoet:g},atrim=0:{dur:.3f},asetpts=N/SR/TB,"
           f"afade=t=in:d=1.5,afade=t=out:st={max(0, dur - 3):.2f}:d=3[m];"
           "[g]asplit=2[g1][g2];[m][g1]sidechaincompress=threshold=0.08:ratio=2:attack=50:release=800:knee=4[md];"
           "[g2][md]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]")
    chay(v.with_name(v.stem.replace('-khong-tieng', '') + '-co-nhac.mp4'), flt, ['-stream_loop', '-1', '-i', a.nhac])
