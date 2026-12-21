# Video dài lịch sử Việt: kiểu nào đang vượt mức của kênh

Ngày lấy số liệu: 13/12/2026. Công cụ: `swipe.py` (repo youtube-agent-skill) cộng phân loại tiêu đề tiếng Việt (`phan_loai.py`).

## Cách làm

- Tìm kênh bằng 8 cụm từ khoá trên YouTube (top 10 lịch sử Việt Nam, cuộc đời Trần Hưng Đạo, tiểu sử nhân vật...). Chọn 22 kênh lịch sử Việt làm video dài, từ kênh 1.670 người đăng ký tới kênh 1,86 triệu.
- Mỗi kênh lấy 100 video mới nhất trong tab Video. Bỏ 5 video mới nhất vì chưa đủ thời gian lên view. Chỉ giữ video dài từ 3 phút.
- Đo mỗi video bằng **bội số so với trung vị của chính kênh đó**. Ví dụ 5x là gấp 5 lần một video bình thường của kênh. Cách này so được kênh nhỏ với kênh lớn.
- Bỏ 3 kênh có dưới 20 video hoặc số liệu bất thường. Còn **1.490 video của 19 kênh**.

## Kết quả chính

### 1. Kiểu video (phân loại theo tiêu đề)

| Kiểu | Số video | Bội số trung vị | Vượt 3x | Dưới 0,5x |
|---|---:|---:|---:|---:|
| "Ai là nhất" về 1 người ("Ông vua khoẻ nhất... ông là ai?") | 65 | 1,14 | 29% | 22% |
| Bí ẩn / nguồn gốc | 275 | 1,13 | 17% | 20% |
| Trận đánh / chiến tranh | 146 | 1,05 | 21% | 27% |
| Top / xếp hạng | 71 | 1,00 | 17% | 28% |
| Nhân vật | 369 | 0,98 | 13% | 24% |
| Tóm tắt giai đoạn | 124 | 0,98 | 16% | 28% |
| Khác | 440 | 0,92 | 13% | 20% |

Không kiểu nào tự nó thắng hẳn. Khác biệt lớn nằm ở **cách đặt góc kể**:

| Video về 1 nhân vật | Số video | Bội số trung vị | Vượt 3x |
|---|---:|---:|---:|
| Có góc khuất, câu hỏi, tranh cãi ("Nguyễn Trãi có thực sự bị oan?") | 176 | 1,23 | 24% |
| Kể thẳng "Cuộc đời / Tiểu sử X" | 60 | 1,03 | 8% |
| Còn lại | 198 | 0,86 | 11% |

| Video Top / xếp hạng | Số video | Vượt 3x | Dưới 0,5x |
|---|---:|---:|---:|
| Có yếu tố bất ngờ ("Điện Biên Phủ không lọt top 5?!") | 23 | 22% | 22% |
| Liệt kê thường ("Top 10 vị vua tài giỏi nhất") | 48 | 15% | 31% |

### 2. Độ dài

| Độ dài | Số video | Bội số trung vị | Vượt 3x |
|---|---:|---:|---:|
| 3–10 phút | 298 | 0,85 | 10% |
| 10–20 phút | 521 | 0,96 | 12% |
| 20–40 phút | 297 | 1,00 | 15% |
| 40–90 phút | 283 | 1,24 | 24% |
| Trên 90 phút | 91 | 1,43 | 27% |

### 3. Kênh nhỏ cũng có video nổ

| Kênh | Người đăng ký | View thường | Video nổ |
|---|---:|---:|---|
| Ở Đây Có Lịch Sử | 2.220 | 803 | "Tóm tắt lịch sử 13 vị vua triều Nguyễn (1802-1945)": 296.000 |
| Tám Kể Sử | 1.670 | 2.650 | "TOP 5 trận đánh khốc liệt nhất lịch sử Việt Nam: Điện Biên Phủ không lọt top 5?!": 198.000 |
| Lịch Sử Dễ Ngủ | 14.600 | 1.850 | "Ông vua khoẻ nhất trong lịch sử Việt Nam - Ông là ai?": 553.000 |
| Đêm Sử Việt | 22.100 | 790 | "1000 năm Bắc thuộc: Việt Nam ở đâu trong thời Tam Quốc": 367.000 |

### 4. Lý Thường Kiệt (tập dài đang dự định)

Trong 31 video có nhắc Lý Thường Kiệt hoặc nhà Tống, video kể như một cuộc chiến thắng xa hơn hẳn video kể tiểu sử:

| Video | Bội số | View |
|---|---:|---:|
| "Chiến tranh Tống Việt: 2 lần thảm bại trước Lê Đại Hành, Lý Thường Kiệt" (Dòng Chảy Sử Việt, 39 phút) | 15,9x | 1.800.000 |
| "Lý Thường Kiệt đại chiến Như Nguyệt giang - phần 3" (Đuốc Mồi, 19 phút) | 14,6x | 3.800.000 |
| "Thái úy Lý Thường Kiệt: Bắc phạt Tống - Nam bình Chiêm" (Sử Lược, 27 phút) | 6,7x | 377.000 |
| "Tóm tắt cuộc đời Lý Thường Kiệt" (SAY SỬ, 26 phút) | 1,9x | 400.000 |
| "Podcast: Lý Thường Kiệt - Từ hoạn quan đến anh hùng dân tộc" (Sử Lược, 36 phút) | 0,2x | 11.000 |

## Gợi ý cho Bàn Lịch Sử

1. **Ghép 2 hướng bạn định làm.** Kiểu "Ai là nhất" vừa có sức hút của bảng xếp hạng, vừa kể sâu 1 nhân vật, và đang có tỷ lệ vượt 3x cao nhất (29%). Ví dụ: "Vị tướng mang quân đánh sang tận đất Tống – ông là ai?" (câu "duy nhất" thì phải kiểm sử trước khi dùng).
2. **Nếu làm Top 10, cài một điểm bất ngờ ngay trong tiêu đề.** Ví dụ một cái tên ai cũng nghĩ phải có nhưng không lọt top, hoặc một hạng 1 gây tranh cãi. Top liệt kê thường có gần 1/3 số video không tới nửa mức của kênh.
3. **Video nhân vật: đặt một câu hỏi, đừng kể thẳng "Cuộc đời X".** Tỷ lệ vượt 3x là 24% so với 8%.
4. **Lý Thường Kiệt: kể như cuộc chiến (Ung Châu, Như Nguyệt, nhà Tống thua).** Đừng làm tiểu sử. Độ dài nên từ 20 phút trở lên.

## Giới hạn

- Phân loại dựa trên chữ trong tiêu đề, bằng biểu thức do mình viết, nên có video bị xếp nhầm kiểu.
- Đây là tương quan, không phải nguyên nhân. Ảnh bìa có ảnh hưởng lớn nhưng chưa được đo.
- Lượt xem YouTube trả về đã làm tròn (527 N, 1,8 Tr). Chưa trừ tuổi video ngoài 5 video mới nhất, nên video cũ có lợi hơn.
- Video dài hơn có bội số cao hơn, một phần vì các kênh làm podcast lịch sử dài đang lên.

## Tệp

- `du-lieu/collected.json`: 1.605 video thô (22 kênh).
- `du-lieu/scored.json`: 1.490 video kèm bội số và kiểu.
- `du-lieu/kenh.txt`: mã 22 kênh.
- `phan_loai.py`: phân loại và tính bảng. Chạy: `python -I phan_loai.py du-lieu\collected.json`
