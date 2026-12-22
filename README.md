# video_studio

Bộ công cụ dựng hình cho kênh YouTube **Bàn Lịch Sử** (@banlichsu): video lịch sử Việt Nam dạng hoạt hình vector 2D, vẽ hoàn toàn bằng code. Mỗi tập là một trang `video.html` vẽ SVG theo thời gian, xuất video bằng Edge headless + ffmpeg.

> **AI mới vào repo:** đọc `AGENTS.md` trước. Nhân vật cho tập mới dùng skill `nhan-vat-cung-dinh` (có khuôn cảnh để chép, công thức tay và máy soát lỗi). Phần dưới đây mô tả nét cũ `ve-nhan-vat`.

Repo có **skill vẽ nhân vật nét cũ** (`ve-nhan-vat`): thư viện `characters.js` (biến toàn cục `BLS`) vẽ người dẫn chuyện Nhân, Chủ tịch Hồ Chí Minh, Trần Thủ Độ, Gia Long, Nguyễn Ánh, Lý Thường Kiệt, lính, dân..., kèm hướng dẫn để AI tự làm phác thảo nhân vật mới đúng nét kênh (kiểu Short Gia Long).

![Bảng nhân vật](.claude/skills/ve-nhan-vat/anh/xem-truoc.png)

## Trong repo có gì

```
video_studio/
├── README.md                     tệp này
├── AGENTS.md                     chỉ đường cho AI khác (Codex, Cursor...)
└── .claude/skills/
    ├── ve-nhan-vat/              skill chính
    │   ├── SKILL.md              khi nào dùng, quy trình làm phác thảo nhân vật mới, tự soát
    │   ├── tham-khao.md          danh mục hàm, toạ độ, mã màu đổi được, nhóm SVG
    │   ├── characters.js         thư viện nhân vật (bản nét 3)
    │   ├── xem-truoc.html        bảng mọi nhân vật, biểu cảm, tư thế
    │   ├── vi-du/
    │   │   ├── nhan-vat-moi.js   công cụ đổi màu, thay bộ phận + mẫu Ông Râu, bảo vệ
    │   │   └── phac-thao-mau.html  trang phác thảo mẫu để chép sang tập mới
    │   ├── cong-cu/
    │   │   ├── chup.py           chụp ảnh trang bằng Edge/Chrome headless
    │   │   └── dong-goi.py       gộp script vào trang thành một tệp
    │   └── anh/                  ảnh chụp sẵn của hai trang trên
    ├── luat-kenh/SKILL.md        luật hình bắt buộc của kênh
    └── nguoi-dan-nhan/SKILL.md   những gì không được đổi ở người dẫn Nhân
```

## Cần cài gì

- **git** để kéo repo về.
- **Microsoft Edge hoặc Google Chrome** để xem trang và chụp ảnh. Windows có sẵn Edge.
- **Python 3** (không cần thư viện thêm) để chạy `chup.py`, `dong-goi.py`. Không có Python vẫn xem trang được, và gọi thẳng trình duyệt để chụp (lệnh trong `SKILL.md`).
- Mạng để tải font Be Vietnam Pro từ Google Fonts. Không có mạng thì chữ nhãn đổi sang Segoe UI/Arial, hình nhân vật vẫn đúng.
- Không cần Node, không cần build.

## Kéo về và xem thử

```bash
git clone https://github.com/nhann6304/video_studio.git
cd video_studio/.claude/skills/ve-nhan-vat
python cong-cu/chup.py xem-truoc.html thu.png --rong 1500 --cao 5800 --ti-le 0.5
```

Hoặc mở thẳng `xem-truoc.html` bằng trình duyệt.

## AI ở máy khác dùng thế nào

**Claude Code:** mở thư mục repo rồi chạy `claude`. Claude Code tự nạp các skill trong `.claude/skills/`. Nói việc cần làm, ví dụ:

> Làm phác thảo nhân vật cho tập "…": kịch bản ở `<đường dẫn>/kich-ban.md`, thư mục tập là `<đường dẫn>`.

Claude sẽ dùng skill `ve-nhan-vat`: liệt kê nhân vật, dựng nhân vật mới từ `BLS.dan`/`BLS.host`/`BLS.bac_ho`, làm trang `phac-thao-nhan-vat.html` trong thư mục tập, chụp ảnh bằng Edge headless rồi báo lại. Làm việc ở thư mục khác thì có hai cách: chép ba thư mục trong `.claude/skills/` vào `~/.claude/skills/` để dùng ở mọi dự án, hoặc thêm repo vào phiên (`/add-dir <đường dẫn repo>`) rồi bảo Claude đọc `.claude/skills/ve-nhan-vat/SKILL.md`.

**AI khác (Codex, Cursor, ChatGPT, Gemini...):** AI chạy trong thư mục repo thường tự đọc `AGENTS.md`. AI chỉ chat được thì gửi kèm `SKILL.md`, `tham-khao.md`, `characters.js`, `vi-du/nhan-vat-moi.js`, `vi-du/phac-thao-mau.html`, rồi dặn: "chỉ dùng thư viện này để vẽ nhân vật, không vẽ lại, không đổi ngoại hình nhân vật có sẵn".

## Cập nhật thư viện

Bản gốc của `characters.js` nằm trong thư mục làm việc của chủ kênh (`thu-vien-nhan-vat/`). Khi bản gốc đổi: chép đè vào `.claude/skills/ve-nhan-vat/characters.js`, chụp lại hai ảnh trong `anh/` (lệnh ở `SKILL.md`), xem ảnh, rồi commit.

## Không đưa lên repo

Video, tệp giọng, nhạc, ảnh chụp từ video YouTube, khoá API, mật khẩu, cookie. `.gitignore` đã chặn các đuôi video, âm thanh và tệp bí mật thường gặp; ảnh xem trước nhỏ tự chụp từ trang trong repo thì được.

## Cập nhật 21/12/2026

- `thu-vien-nhan-vat/`: thư viện nhân vật mới nhất (`characters.js` có thêm Hoàng, `nguoi.js`, `canh-tong.js`, bảng xem trước). Skill `ve-nhan-vat` cũng đã dùng bản `characters.js` này.
- `.claude/skills/`: thêm `giong-doc-elevenlabs`, `giu-dung-lich-su`; cập nhật `luat-kenh`.
- `tap/<tên-tập>/`: kịch bản các bản, `nghien-cuu.md` (nguồn tra cứu), lời đọc ElevenLabs, `video.html` + `render.py` dựng hình, nhân vật riêng của tập, ảnh bìa. Không có video, giọng, khung hình.
- `tap/DANH-SACH-CHUA-DANG.md`: tập nào đã chốt, tập nào đang chờ.
- `nghien-cuu/`: báo cáo giữ chân Shorts và video dài.
- `cong-cu-yt/`: công cụ phân tích YouTube (viral, retention).
- `anh-mung-1k/`: ảnh mừng 1.000 follow TikTok.
- `banlichsu_prompt.md`: prompt gốc của kênh.

## Cập nhật 21/12/2026 (chiều)

- `.claude/skills/nhan-vat-cung-dinh/`: nét nhân vật mới đã duyệt, lấy từ style nation-animated-chronicle của repo doorlessai/explainer-video. Mỗi nhân vật chính vẽ tay một tệp riêng trong `nguoi/`; mẫu là `nguoi/hitler.js`.
- `.claude/skills/ban-do/`: bộ bản đồ cổ `ban-do.js`: bờ biển vẽ tay, núi đổ bóng, rừng, mũi tên chiến dịch, khối quân, huy hiệu tướng, dải năm giấy rách, la bàn.

### Cập nhật 22/12/2026
- `.claude/skills/nang-cap-hinh/`: thư viện `nang-cap.js` (biến `NCH`) thêm ánh sáng theo bầu không khí, tia sáng, viền sáng nhân vật, bụi bay, tiền cảnh, camera đẩy chậm, giấy bản đồ; `kiem-hinh.py` soát mp4 trước khi đăng (khung đứng yên, khung đen, cảnh dài, đoạn tối).
- `.claude/skills/nhan-vat-cung-dinh/`: thêm người dẫn Nhân nét mới (`nguoi/nhan.js`), tay với `nguoi/tay-truoc.js`, quay đầu, cúi, ngẩng.
- `.claude/skills/nhan-vat-cung-dinh/`: thêm khung nhân vật sống (`khung-song.js`, `ban-tay.js`): 2D phẳng, đầu quay thật, 14 biểu cảm, bàn tay có khớp tự xoay đúng chiều. Nhân vật mẫu: Nguyễn Văn Thạc, Như Anh. Có chân biết bước (`KS.di`), đặt người vào cảnh và cầm giấy (`dung-nguoi.js`), đoàn sinh viên, người dẫn Nhân trên khung mới.
- `.claude/skills/nhan-vat-cung-dinh/` viết lại để AI mới đọc là làm được: khuôn cảnh `khuon/canh-mau.html`, khuôn nhân vật nam và nữ, thế tay gọi bằng tên (`DN.tay`), nền dựng sẵn (`nen.js`), máy soát lỗi (`cong-cu/xem.py --soat`), bảng tham số `tham-so.md`.
- `tap/tran-phu/`: tập Trần Phú, kèm bộ dựng video trên Mac (`render-mac.mjs`, `nhan_dang.py`, `tao_loi.py`, `lam_deu_giong.py`, `tron_tieng.py`).
