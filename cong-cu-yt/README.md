# Công cụ YouTube (lấy từ youtube-agent-skill)

Nguồn: https://github.com/Jakeschincariol/youtube-agent-skill, bản `a2feb2104981a375ffd4f87ee04f4f5344ac43c6` (giấy phép MIT, xem `LICENSE`).
Đã đọc hết mã ngày 13/12/2026: không kết nối mạng, không chạy lệnh hệ thống, không ghi tệp.
Chỉ chép 2 công cụ dùng được cho kênh. Không cài qua marketplace, để repo gốc có đổi cũng không tự kéo về máy.

## 1. Người xem bỏ đi ở giây nào: `yt-retention/retention.py`

Lấy tệp từ YouTube Studio: Nội dung, chọn video, Số liệu phân tích, thẻ Mức độ tương tác, ô "Tỷ lệ giữ chân người xem", bấm "Xem thêm".
Trang chế độ nâng cao mở ra. Bấm nút xuất ở góc phải trên, chọn CSV.

```powershell
python -I D:\nn\banlichsu_prompt\cong-cu-yt\yt-retention\retention.py retention.csv --duration 600
```

`--duration` là độ dài video tính bằng giây, cần khi cột vị trí tính theo phần trăm.
Thêm `--transcript phu-de.srt` để công cụ in câu đang nói ở mỗi chỗ tụt.

- **HOOK LEAK**: phần trăm người xem mất trong 30 giây đầu. Dưới 25% là ổn.
- **CLIFFS**: những chỗ tụt mạnh, kèm giây cụ thể.
- **SLIDE**: mức rơi đều ở đoạn giữa.

## 2. Video nào vượt hẳn mức thường của kênh: `yt-viral/swipe.py`

Đầu vào là danh sách video kèm lượt xem, gom bằng `yt-dlp`.
Khi gom, đừng dùng `--extractor-args youtube:lang=vi`, vì giao diện tiếng Việt làm "265 N" bị đọc thành 265.
Xem cách gom và phân loại trong `..\nghien-cuu\2026-12-13_video-dai\`.

```powershell
python -I D:\nn\banlichsu_prompt\cong-cu-yt\yt-viral\swipe.py collected.json --min 3.0
```

Cột "formula" chỉ nhận tiêu đề tiếng Anh, gặp tiếng Việt toàn ra "Unclassified". Bỏ qua cột này và dùng `phan_loai.py` trong thư mục nghiên cứu.
