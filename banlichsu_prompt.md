# Bộ prompt dựng lại nhân vật và khung cảnh – kênh Bàn Lịch Sử (@banlichsu)

> **Phạm vi:** dựng lại từ 2 Short mới của kênh:
> - **Trần Thủ Độ – Giữa tàn nhẫn và lòng tận trung với Đại Việt** (Ngày 4/100, đăng 10/12/2026, dài 2:58) – https://www.youtube.com/shorts/VhDnwFL8-bw
> - **Vua Gia Long | Có công hay có tội?** (Ngày 2/100, đăng 08/12/2026, dài 2:53) – https://www.youtube.com/shorts/uqRHgyO4yBA
>
> **Nguồn dữ liệu:** thư mục dự án `D:\ban-lich-su\` (luật kênh, mục 0); 59 khung hình 1080×1920 chụp từ 2 video (6 giây/khung, lưu trong `frames_raw/`), storyboard YouTube (2 giây/khung) để đo nhịp cắt cảnh, tiêu đề và mô tả video.
>
> **Công cụ (bạn đã xác nhận):** hình và chuyển động do **AI viết code HTML/SVG**; giọng kể lấy từ **ElevenLabs**.
>
> **Cập nhật 11/12/2026:** đã tìm thấy thư mục dự án gốc của kênh trên máy này (`D:\ban-lich-su\`), nhưng trong đó không có kiểu nhân vật của Short Gia Long. Theo lời bạn dặn: **bỏ hết các kiểu vẽ nhân vật cũ, chỉ theo kiểu Short Gia Long.** Xem mục 0.
>
> **Ký hiệu trong tài liệu:**
> **[THẤY]** = nhìn thấy trực tiếp trong video. **[NGUỒN]** = lấy từ tệp của dự án trên máy này. **[SUY ĐOÁN]** = tự suy ra vì không có prompt gốc, cần bạn kiểm tra. **[ĐỀ XUẤT]** = thiết kế mới cho tập sau (không có trong video cũ).
>
> **Tập tiếp theo:** video **dọc 9:16**, dài hơn Short, nhân vật **Lý Thường Kiệt**, đi nhiều về **bản đồ**, dùng lại đúng các nhân vật trong Short, **nhất là người dẫn chuyện**. Phần 9 là bộ dựng sẵn cho tập này.

---

## Mục lục

- 0 · Nguồn tìm thấy trên máy này và luật kênh
- 1 · Phong cách hình ảnh chung
- 2 · Người dẫn chuyện "Nhân" (nhân vật quan trọng nhất)
- 3 · Trần Thủ Độ
- 4 · Gia Long / Nguyễn Ánh
- 5 · Nhân vật phụ dùng chung
- 6 · Bối cảnh, loại cảnh và giao diện chữ
- 7 · Bản đồ (trích từ video Gia Long)
- 8 · Giọng kể và nhịp video
- 9 · Bộ dựng sẵn cho video dọc Lý Thường Kiệt
- 10 · Các prompt (dán vào AI)
- 11 · Quy trình thao tác tạo một video mới
- 12 · Những chỗ suy đoán, cần bạn kiểm tra
- 13 · Phụ lục: bảng màu, ảnh tổng hợp khung hình

---

## 0. Nguồn tìm thấy trên máy này và luật kênh

Dự án gốc của kênh nằm ở `D:\ban-lich-su\` (đọc `README.md` và `_chung\GHI-NHO.md` trước).

**Kết luận:**

- **Không có** code hay prompt của kiểu nhân vật trong Short Gia Long đã đăng: đầu tròn to, mặt chia đôi trắng/xám, người dẫn "Nhân". Tập Trần Thủ Độ và "Hàn Tín – Ngày 3" cũng không có ở đây. Vì vậy character sheet trong tài liệu này **vẫn là bản dựng lại từ video**.
- **Các kiểu vẽ nhân vật cũ trên máy này không dùng nữa** (bạn dặn ngày 11/12/2026: bỏ hết, theo Gia Long). Gồm:
    - nét v4b bán tả thực: `_chung/nv_net4.py`, `nv_khung.py`, `skill-nhan-vat-v4b/`;
    - kiểu đầu tròn cũ: `luu-ba-on/dau_tron.py`, `lam-son/ls_nv.py`;
    - prompt tranh AI điện ảnh của tập 02: `prompt-nang-cap-hinh.md`.
    Mình không xoá tệp nào, chỉ không đưa vào quy trình.
- Tệp `ngay-02-gia-long-CINEMA-V5-NGOC-HUYEN-MO-RONG-173s-*.mp4` (được nhắc tới là bản xuất mới nhất) không có trong Downloads, Desktop hay Videos.

**Vẫn dùng được (không phải phần vẽ nhân vật):**

| Thứ | Ở đâu | Dùng cho tập mới |
|---|---|---|
| Luật kênh (lỗi đã bắt, điều đã duyệt) | `_chung/GHI-NHO.md` | **Bắt buộc theo**, tóm tắt ở 0.1 |
| Prompt kịch bản gốc (chủ kênh gửi 3/12/2026) | `_chung/PROMPT-KICH-BAN.md` | Dùng kèm Prompt 10.5 cho video dài |
| Danh sách đảo, địa danh, địa hình thật | `lam-son/ban_do_vn.py`, `_chung/ban_do_chi_tiet.py`, `_chung/dia-hinh/` | Tham khảo khi vẽ bản đồ |

### 0.1 Luật kênh phải theo [NGUỒN: `GHI-NHO.md`]

- **Bản đồ:** mọi khung có bờ biển Việt Nam phải ghi bằng tiếng Việt "Quần đảo Hoàng Sa", "Quần đảo Trường Sa", "Biển Đông" và các đảo Phú Quốc, Côn Đảo, Bạch Long Vĩ, Lý Sơn, Phú Quý, Cồn Cỏ. Không dùng tên tiếng Anh hay tiếng Trung, không vẽ đường yêu sách, không tô màu phe lên các đảo.
- **Sa bàn:**
    - Mỗi phe một màu cố định, có chú giải nhỏ ở góc.
    - Có cảnh định vị 5–8 giây trước khi đánh.
    - Mỗi lần chỉ di chuyển 1 đạo quân, số quân ghi to trên mũi tên.
    - Chỉ ghi tên địa danh được nhắc tới.
    - Zoom vào khi kể quyết định của một người, zoom ra khi kể hệ quả cho cả mặt trận.
- **Chuyển động:** không khung nào đứng yên quá 2–3 giây; khung sa bàn không quá 10 giây.
- **Chữ:** không có chữ Hán ở bất cứ đâu (cờ, sách, biển, ấn). Truyền thuyết thì gắn nhãn "Truyền thuyết". Không đưa email chủ kênh vào video. Cuối video ghi "BÀN LỊCH SỬ · @banlichsu".
- **Cờ:** gắn vào cán, bay phía sau và cao hơn đầu, không che mặt. Cờ cổ đại không có chữ. Cấm cờ đỏ sao vàng trong video cổ đại, cấm cờ vàng ba sọc đỏ.
- **Chiến trận:** hai phe giáp chiến thật; mặt nghiêm, giận, quyết tâm, không mặt cười trong trận. Không máu, không gore, không rung màn hình.
- **Chuyển cảnh:** fade hoặc crossfade; khoảng lặng thì tối dần khoảng 0,3 giây, giữ đen một chút, sáng lại khoảng 0,35 giây. Không cắt cụt.
- **Đồ cầm:** bàn tay phải chạm thật vào vật (gậy chỉ, kiếm, bút); không để vật lơ lửng hay tay dài ngoằng.
- **Short dọc:**
    - Nhãn "NGÀY N/100 · 100 NHÂN VẬT".
    - Phụ đề trong dải Y 1200–1550; chừa 450 px dưới đáy và 150 px mép phải cho nút ứng dụng.
    - Giây 0 là câu nói hoặc khoảnh khắc nổi tiếng nhất của nhân vật.
    - Kết bằng một câu kết luận ngắn, cụ thể.
- **Kịch bản:**
    - Tệp `kich-ban.md` với các dòng `### mã · tựa`, `Hình:`, `Lời:`.
    - Số viết bằng chữ số.
    - Chủ kênh duyệt kịch bản trước khi đọc giọng, duyệt phác thảo trước khi dựng.
- **Giữ chân người xem (video dài):**
    - 10 giây đầu là cảnh gay cấn nhất; câu đầu dưới 15 chữ, có hành động và con số.
    - Một câu hỏi lớn nêu trước giây 30, đến cuối mới trả lời.
    - Móc lại mỗi 60–90 giây.
    - Kết dưới 20 giây.
    - Cấm các cụm "hào hùng", "ý chí quật cường", "bản anh hùng ca", "khát vọng độc lập", "chúng ta hãy cùng tìm hiểu".

---

## 1. Phong cách hình ảnh chung

<p><img src="img/f_ttd_title.jpg" width="200"> <img src="img/f_ttd_palace.jpg" width="200"> <img src="img/f_gl_title.jpg" width="200"></p>

| Hạng mục | Mô tả | Mức độ |
|---|---|---|
| Kiểu hình | Hoạt hình **2D vector phẳng**, nhân vật **đầu tròn to** (khoảng 2,3–2,5 đầu), nét viền tối dày, hình khối tròn đơn giản. Không 3D, không tả thực, không kiểu anime. | [THẤY] |
| Cách dựng | Nhân vật và đồ vật là các **lớp cắt rời** (cut-out), đặt trên nền vẽ sẵn. Chữ tiếng Việt trong hình sắc nét, đúng dấu → do code (HTML/SVG) vẽ, không phải AI vẽ ảnh. | [THẤY] + bạn xác nhận |
| Khung hình | **Dọc 9:16, 1080×1920**. | [THẤY] (luồng video 1080×1920) |
| Mặt nhân vật | Đầu tròn to; **mặt chia đôi dọc: nửa trái trắng ngà, nửa phải xám nhạt** (bóng đổ phẳng). Mắt là chấm đen có đốm trắng, miệng là một nét. Đây là dấu hiệu nhận diện bắt buộc. | [THẤY] |
| Tay | Bàn tay trắng tròn kiểu găng; khi chỉ thì có một ngón trỏ. | [THẤY] |
| Bảng màu | Đỏ son, nâu gỗ, vàng đồng, kem; cảnh đêm xanh đen; hoàng hôn cam đỏ. Mã màu ở Phụ lục. | [THẤY], mã màu đo từ khung hình (gần đúng) |
| Ánh sáng | Phẳng. Không khí tạo bằng: **đĩa mặt trời/mặt trăng lớn có quầng sáng** sau nhân vật, bầu trời 2–3 dải màu, **hạt bụi sáng lơ lửng**, góc khung tối dần (vignette). | [THẤY] |
| Dải phụ đề | 25–30% dưới cùng khung luôn tối dần về nâu đen để đặt phụ đề. | [THẤY] |
| Chuyển động | Máy quay **đứng yên, zoom vào rất chậm**; nhân vật nhún nhẹ, bong bóng lời thoại bật ra, khói bụi phụt, mưa/lửa/hạt bụi chạy liên tục. Nhiều chỗ cắt cảnh thẳng (luật kênh lại muốn fade/crossfade, xem 0.1). | [THẤY] (so sánh các khung cách nhau 1,5 giây, ảnh dưới) |

<p><img src="img/burst_sheet.jpg" width="600"></p>

*Ảnh trên: 6 khung liên tiếp (cách 1,5 giây) trong cùng một cảnh. Hàng trên: Trần Thủ Độ, nền đứng yên, nhân vật và khói bụi bật ra. Hàng dưới: Gia Long, máy quay zoom rất chậm, phụ đề tô sáng từng chữ.*

---

## 2. Người dẫn chuyện "Nhân" (nhân vật quan trọng nhất)

<p><img src="img/host_closeup.jpg" width="215"> <img src="img/f_ttd_hook_host.jpg" width="138"> <img src="img/f_ttd_study.jpg" width="138"> <img src="img/f_ttd_endcard.jpg" width="138"></p>
<p><img src="img/host_poses.jpg" width="650"></p>

**Vai trò [THẤY]:** người dẫn của kênh, xưng "mình" ("Mình là Huỳnh Nhân, cảm ơn bạn đã xem hết video."). Xuất hiện 3 kiểu:

1. **Nửa người ở góc dưới phải** trong cảnh mở đầu (hook), cầm gậy chỉ, mặt sốc, có giọt mồ hôi; chip lời thoại kiểu "KHÔNG CƯỚP NGÔI?!".
2. **Toàn cảnh trong phòng "Bàn Lịch Sử"** ở cuối video: đứng sau bàn gỗ, gậy chỉ lên cái cân hai đĩa ("TÀN BẠO" / "CỨU NƯỚC"), dưới là cuộn giấy ghi câu đúc kết.
3. **Huy hiệu tròn (cameo)** chen vào giữa cảnh để phản ứng ("25 NĂM?!", "Hơi ít ha?!") và ở thẻ kết ("Mình là Nhân · Cảm ơn bạn!", "Hẹn Ngày 3 nhé!").

**Đặc điểm [THẤY]:**

| Bộ phận | Mô tả |
|---|---|
| Tỉ lệ | Đầu to, khoảng 2,3 đầu; đầu cả tóc chiếm gần nửa chiều cao phần nhìn thấy. |
| Tóc | **Tóc xoăn bồng màu đen nâu**, viền ngoài gồm nhiều cụm tròn phồng. Mái phủ trán xuống sát lông mày. Vài nét cung mảnh màu xám nâu làm highlight trên đỉnh; một nét cung sáng chạy dọc mép phải tóc. |
| Mặt | Tròn, chia đôi trắng ngà / xám nhạt. Mắt chấm đen có đốm trắng. **Má hồng hình oval.** Không vẽ mũi, không lộ tai. |
| Áo | **Áo khoác dài đỏ đô**, ve áo bản to màu đỏ sáng hơn, viền vàng mảnh dọc mép. Áo mở, lộ **dải áo trong màu trắng** chạy dọc giữa thân. **Một huy hiệu tròn vàng viền đỏ** ở vạt áo, 2–3 cúc vàng nhỏ dọc mép vạt bên kia. |
| Đạo cụ | **Gậy chỉ mảnh màu nâu, đầu là quả cầu đỏ.** |
| Biểu cảm có trong video | Sốc (mắt thành vòng tròn trắng, miệng chữ O, giọt mồ hôi xanh); vui (cười mở miệng); nghiêm/bình thản (miệng phẳng); lo lắng (miệng lượn sóng); ranh mãnh (mắt nửa khép, nhếch mép); vẫy tay chào. |
| Huy hiệu tròn | Nền kem, viền vàng dày, viền ngoài tối; chip lời thoại phía trên nền kem, chữ đỏ nâu đậm. |

**Không được đổi:** màu áo đỏ đô + áo trong trắng, tóc xoăn đen, gậy chỉ đầu đỏ, má hồng, mặt chia đôi. Đây là "thương hiệu" của kênh.

---

## 3. Trần Thủ Độ

<p><img src="img/tranthudo_closeup.jpg" width="175"> <img src="img/f_ttd_bubble.jpg" width="140"> <img src="img/f_ttd_boat_dark.jpg" width="140"> <img src="img/tranthudo_old_closeup.jpg" width="175"></p>

**Đặc điểm [THẤY]:**

| Bộ phận | Mô tả |
|---|---|
| Mũ | Mũ quan **đen, ống cao, đỉnh phẳng**, đai vàng đồng quanh chân mũ, một tấm vàng chữ nhật nhỏ phía trước. |
| Mặt | Lông mày xếch hình chữ V (luôn cau có), **ria mép đen dày nằm ngang**, miệng mím trễ xuống. |
| Áo | **Áo đen cổ chéo** (giao lĩnh), viền đỏ ở cổ và vạt; **giáp vai vàng đồng**; đai lưng đỏ; **áo choàng đỏ nâu sẫm** sau lưng. |
| Vũ khí | Kiếm đeo hông, chuôi quấn trắng, vỏ nâu; có cảnh tuốt kiếm. |
| Chế độ "mặt tối" | Khi nói về sự tàn nhẫn: **dải bóng xám đậm chạy ngang mắt như mặt nạ, đồng tử đỏ phát sáng.** |
| Dạng bóng (hook) | Toàn thân đen, **viền đỏ**, mắt đỏ, đứng trước mặt trời đỏ có dấu "?" to. |
| Bản già (1258) | Không mũ, **tóc trắng dựng ngược**, ria trắng, giáp xám tối, giơ kiếm thẳng. |
| Biểu cảm | Cau có, quát (miệng mở), chỉ tay ra lệnh, lạnh lùng nhìn nghiêng. |

---

## 4. Gia Long / Nguyễn Ánh

<p><img src="img/gialong_king_closeup.jpg" width="180"> <img src="img/f_gl_sword.jpg" width="135"> <img src="img/nguyenanh_young_closeup.jpg" width="180"> <img src="img/f_gl_young_boat.jpg" width="135"></p>

**Bản vua (1802 trở đi) [THẤY]:**

| Bộ phận | Mô tả |
|---|---|
| Mũ | **Mũ tròn vàng mù tạt**, có núm tròn trên đỉnh, **đai đỏ** quanh chân, vành loe hai bên. |
| Mặt | **Ria nâu bản rộng + chòm râu dê nhọn**; khi quát mắt nhắm kiểu "> <", miệng mở. |
| Áo | Áo vàng đất/mù tạt, **hàng cúc tàu (nút thắt) vàng** dọc giữa ngực, hoa văn tròn mờ trên ngực, phần dưới màu xanh rêu. Áo choàng đỏ sẫm khi ra trận. |
| Vũ khí | Đại đao/kiếm cong bạc. |

**Bản trẻ – Nguyễn Ánh (1777–1790) [THẤY]:** tóc nâu đen búi tó trên đỉnh, có băng đô vàng nâu; không râu; mặt lo âu (lông mày chéo); áo vàng đất có **dây đỏ mảnh đeo chéo người**, đai đỏ. Hay đứng cạnh bản đồ chỉ tay, hoặc ngồi thuyền.

---

## 5. Nhân vật phụ dùng chung [THẤY]

Cùng kiểu đầu tròn chia đôi mặt, **nhỏ hơn nhân vật chính khoảng 0,5–0,6 lần**, nét viền mảnh hơn, đứng thành hàng ở hậu cảnh:

- **Lính Lý–Trần:** mũ tròn đỏ viền vàng có chóp, áo đỏ, cầm giáo.
- **Quan văn:** áo xanh navy hoặc xanh lá, mũ đen.
- **Vua/hoàng tộc:** áo đỏ hoặc vàng, huy chương vàng tròn trước ngực; trẻ em vẽ thấp hơn.
- **Quân Nguyễn:** nón chóp vàng đồng; **quân Tây Sơn:** áo đỏ, khăn đỏ; **quân Xiêm:** áo xanh lá, mũ nhọn vàng; **người Pháp (Bá Đa Lộc):** đầu hói, áo chùng đen, thánh giá.

---

## 6. Bối cảnh, loại cảnh và giao diện chữ

### 6.1 Các loại cảnh lặp lại [THẤY]

<p><img src="img/f_ttd_hook_host.jpg" width="118"> <img src="img/f_gl_hook.jpg" width="118"> <img src="img/f_ttd_title.jpg" width="118"> <img src="img/f_ttd_palace.jpg" width="118"> <img src="img/f_gl_reason.jpg" width="118"></p>
<p><img src="img/f_gl_infographic.jpg" width="118"> <img src="img/f_gl_map_cameo.jpg" width="118"> <img src="img/f_gl_unify_map.jpg" width="118"> <img src="img/f_ttd_study.jpg" width="118"> <img src="img/f_gl_endcard.jpg" width="118"></p>

| Loại cảnh | Bố cục | Ví dụ |
|---|---|---|
| **Hook** (0–12 giây) | Câu hỏi gây sốc. Kiểu A: người dẫn sốc ở góc dưới + nhân vật chính dạng bóng đen trước mặt trời có dấu "?". Kiểu B: nhân vật khác đọc/viết sách, chữ trích hiện trên giấy. | Trần Thủ Độ 0–12s; Gia Long 0–12s |
| **Thẻ tiêu đề** | Trên cùng: chip đỏ "NGÀY N/100 · 100 NHÂN VẬT". Dưới: tên lớn chữ trắng viền tối. Dưới nữa: chip vàng "năm sinh – năm mất · chủ đề". Nhân vật đứng giữa trên thảm đỏ, nền chia đôi đêm/ngày. | Trần Thủ Độ 12s |
| **Cảnh kể chuyện** | Phông cung điện, sân rồng, chùa, thuyền chiến; nhân vật chính ở 1/3 dưới, lính phụ xếp hàng hai bên; **chip năm + địa danh** ở trên ("1226 · CHÙA CHÂN GIÁO"); bong bóng lời thoại. | phần lớn video |
| **Bản đồ** | Xem phần 7. | Gia Long 42s, 60s, 108s, 150s |
| **Thẻ thông tin (infographic)** | Nền xanh bản vẽ kỹ thuật có lưới; khung số lớn ("< 100"); hàng biểu tượng; một dòng chữ bị gạch đỏ. | Gia Long 84s |
| **Thẻ lý do đánh số** | Tiêu đề câu hỏi ("VÌ SAO ĐÀO MỘ QUANG TRUNG?"), từng ô có số tròn đỏ + tiêu đề + 1 dòng giải thích, xuất hiện lần lượt. | Gia Long 120–140s |
| **Phòng "Bàn Lịch Sử"** (kết bài) | Phòng gỗ ấm: kệ sách nhiều màu, biển gỗ "BÀN LỊCH SỬ", đèn lồng đỏ, cửa sổ sáng có tre, **cái cân hai đĩa có nhãn**, cốc bốc khói, đèn dầu; người dẫn đứng giữa cầm gậy; cuộn giấy câu đúc kết ở dưới; chip "BÀI HỌC LỊCH SỬ". | Trần Thủ Độ 150–170s |
| **Thẻ kết (end card)** | Nền nâu đen có hạt bụi, khung viền vàng: "NGÀY N/100 · TÊN (năm–năm)", **"BÀN LỊCH SỬ"** chữ có chân lớn, "@banlichsu", câu đúc kết in nghiêng; bên dưới là huy hiệu tròn người dẫn vẫy tay + chip "Hẹn Ngày N+1 nhé!". | cả hai video |

### 6.2 Giao diện chữ [THẤY]

- **Chip series:** viên thuốc đỏ son, chữ kem in hoa "NGÀY 2/100 · 100 NHÂN VẬT". Video Gia Long để chip này **cố định suốt video**; video Trần Thủ Độ chỉ hiện ở thẻ tiêu đề và thẻ kết.
- **Tiêu đề cảnh:** chữ in hoa đậm, trắng, viền tối; bên dưới có chip vàng "ĐỊA DANH · NĂM".
- **Chip năm (kiểu Trần Thủ Độ):** viên thuốc nền tối, viền kem, chữ kem, ở trên cùng.
- **Nhãn:** viên thuốc nhỏ viền màu ("TÀN NHẪN" xanh navy, "CỨU NƯỚC" đỏ, "TÀN BẠO" đen viền đỏ).
- **Bong bóng lời thoại:** hình chữ nhật bo tròn nền kem, viền tối, chữ đậm màu tối hoặc đỏ nâu; có kiểu "sticker" chữ đỏ ("KHÔNG CƯỚP NGÔI?!").
- **Phụ đề:** chữ trắng đậm không chân, viền/bóng tối, 2 dòng, căn giữa, nằm ở khoảng 80–86% chiều cao khung. Video Gia Long **tô sáng từng chữ đang đọc** (ô vàng chanh, viền nâu đỏ, chữ tối); video Trần Thủ Độ dùng phụ đề trắng thường.
- **Chữ trang trọng:** "BÀN LỊCH SỬ" và câu trích dùng chữ có chân (serif), câu trích in nghiêng.

---

## 7. Bản đồ (trích từ video Gia Long)

<p><img src="img/f_gl_map_cameo.jpg" width="150"> <img src="img/f_gl_unify_map.jpg" width="150"> <img src="img/gl_sheet.jpg" width="320"></p>

**Kiểu bản đồ đã có trong video [THẤY]:**

| Kiểu | Mô tả |
|---|---|
| **Bản đồ hành trình** (42s) | Đất màu giấy da/cát, biển xanh nhạt có lưới mờ; núi vẽ bằng nét chữ V đơn; **la bàn** màu be ở góc trên trái; **tuyến đường đỏ nét đứt** nối các chấm địa danh, có **thuyền nhỏ** chạy trên tuyến; tuyến địch là **đường đỏ liền**; tên nước in hoa đậm (XIÊM LA màu xanh lục), tên biển in nghiêng có chân ("Vịnh Thái Lan", "Biển Đông"); nhân vật đứng ở mép dưới trái **chỉ tay vào bản đồ**; huy hiệu người dẫn phản ứng ở góc trên phải. |
| **Bản đồ trận đánh** (60s) | Nhìn từ trên xuống: sông xanh bản rộng uốn khúc, cây là các chấm tròn xanh, chấm vị trí, nhãn tên sông, chip "TRẬN …" ở trên. |
| **Bàn cờ lục giác** (54s) | Lưới lục giác xanh lá, vùng hai phe tô xanh/đỏ, quân lính nhỏ đứng trên ô. |
| **Bản đồ lãnh thổ** (108s, 150s) | Hình chữ S vàng đồng trên nền giấy sáng có tia nắng; chấm và chip năm theo tuyến tiến quân; **có Hoàng Sa, Trường Sa, Biển Đông**; nhân vật đứng góc dưới trái chỉ vào. |

**Quy tắc bản đồ nên giữ:**

- Bản đồ chiếm khoảng 70% trên của khung; đáy dành cho phụ đề; nhân vật (người dẫn hoặc nhân vật chính) đứng góc dưới trái chỉ vào.
- Tuyến đường **vẽ dần** theo lời kể; chấm địa danh **nhấp nháy** khi được nhắc tới.
- Bản đồ nào có bờ biển Việt Nam phải theo **luật biển đảo** ở mục 0.1: "Quần đảo Hoàng Sa", "Quần đảo Trường Sa", "Biển Đông" và 6 đảo, không tô màu phe lên đảo.
- Theo **luật sa bàn** ở mục 0.1: mỗi lần một đạo quân, số quân ghi trên mũi tên, chú giải ở góc, chỉ ghi địa danh được nhắc tới.

---

## 8. Giọng kể và nhịp video

| Hạng mục | Trần Thủ Độ | Gia Long | Mức độ |
|---|---|---|---|
| Thời lượng | 2:58 | 2:53 | [THẤY] |
| Số cảnh (đo từ storyboard) | khoảng 20–23 cảnh, trung bình ~8 giây/cảnh | khoảng 30–38 cảnh, trung bình ~5 giây/cảnh | [THẤY], ước lượng |
| Cấu trúc | Hook → thẻ tiêu đề → các chặng có chip năm (1226, 1232, 1258, 1400) → phòng Bàn Lịch Sử: "hiền hay ác" → thẻ kết | Hook (sách "Lịch sử nước ta") → thẻ tiêu đề → các chương có tiêu đề (1777 → 1802) → "Vì sao…?" lý do 1, 2 → thống nhất đất nước → "Hai mặt lịch sử" → thẻ kết | [THẤY] |
| Chủ đề xuyên suốt | "Hai mặt lịch sử": người vừa có công vừa có tội | giống | [THẤY] |
| Câu đúc kết | "Thắng không gieo oán mới là bản lĩnh." | "Lịch sử ghi nhận đủ hai mặt." | [THẤY] |

**Giọng kể:**

- [THẤY] Câu ngắn, nhiều câu hỏi tu từ, đối lập mạnh ("kẻ vừa tàn nhẫn bậc nhất…", "Hiền hay ác, anh hùng hay tàn bạo"); trích lời nhân vật trong bong bóng ("Thiên hạ nhà ta đã vào tay ngươi rồi!"); kết bằng bài học và "Mình là Nhân, cảm ơn bạn đã xem hết video."
- [THẤY] Giọng đọc lấy từ ElevenLabs (bạn xác nhận).
- [NGUỒN] Máy dựng cũ trên máy này đọc bằng VieNeu-TTS, giọng "Hải Đăng" (`doc-kich-ban.py`). Bạn đã chuyển sang ElevenLabs nên chỉ ghi lại để biết.
- [SUY ĐOÁN] Phụ đề tạo tự động từ giọng đọc (CapCut hoặc công cụ nhận giọng nói), vì phụ đề ghi sai "Huỳnh Nhăn" trong khi chữ vẽ trong hình ghi đúng "Nhân". Nhớ sửa tay các lỗi này.
- [SUY ĐOÁN] Tốc độ đọc khoảng 4 âm tiết/giây → kịch bản 3 phút khoảng 650–720 âm tiết.

### 8.1 Từ nhạy cảm: che bằng tiếng bíp nhẹ (từ 20/12/2026)

Chủ kênh yêu cầu sau khi tập "Vị khách trên lầu" (Tạ Đình Đề) bị TikTok cảnh báo vi phạm nguyên tắc cộng đồng.

- **Áp dụng cho các tập làm từ nay về sau.** Tập "Vị khách trên lầu" không chèn bíp: tập đó đã đổi lời sang từ nhẹ ("nhắm vào", "thiện xạ", "kịp gạt rơi", "sức mạnh") và thu lại giọng.
- **Từ cần che:** từ bạo lực hoặc nhạy cảm, ví dụ giết, ám sát, sát thủ, bắn, súng, chết, tự tử, tự thiêu, máu, xác. Gặp từ khác cùng loại thì cũng che.
- **Cách che trong lời đọc:**
  - Lấy mốc từng chữ bằng faster-whisper (`nhan_dang.py`, tệp `*-tu.json`).
  - Tại mỗi từ cần che, giảm giọng đọc xuống gần như tắt và chèn tiếng bíp nhẹ (sóng sin khoảng 1 kHz, nhỏ hơn giọng đọc khoảng 12–15 dB, vào và ra mềm 20 ms), dài đúng bằng chữ đó.
  - Nghe lại đoạn có bíp trước khi xuất.
- **Phụ đề:** vẫn che chữ bằng dấu sao (ví dụ gi*t, ám s*t, t*ự th*iêu).
- **Ưu tiên trước hết vẫn là chọn từ nhẹ ngay khi viết kịch bản.** Bíp chỉ dùng cho chỗ không thay được từ.
- **Hình:** không vẽ súng chĩa vào người, nhất là vào đầu hay mặt. Không vẽ người đang cháy. Bóng người nấp, đứng gác thì vẽ tay không.

---

## 9. Bộ dựng sẵn cho video dọc Lý Thường Kiệt

> Video **dọc 9:16, 1080×1920**, dài hơn 3 phút (YouTube sẽ xếp là video thường, không phải Short). Giữ **nguyên** người dẫn chuyện, phong cách, giao diện chữ. Trọng tâm: **bản đồ** + người dẫn đứng giảng như thầy giáo cầm gậy chỉ.

### 9.1 Cách dùng người dẫn trong video dài [ĐỀ XUẤT]

Video dài cần người dẫn xuất hiện nhiều hơn Short:

- **Mở đầu:** người dẫn nửa người góc dưới phải, sốc, giống hook Trần Thủ Độ.
- **Mỗi chương bản đồ:** người dẫn **toàn thân hoặc nửa người ở góc dưới trái, gậy chỉ vào bản đồ**; đầu gậy đỏ trùng vị trí địa danh đang nói.
- **Giữa chương:** huy hiệu tròn phản ứng ở góc trên phải ("42 NGÀY?!", "Đánh sang đất Tống luôn á?!").
- **Chuyển chương:** quay về phòng "Bàn Lịch Sử" 3–5 giây; đặt **sa bàn hoặc bản đồ treo tường** thay cho cái cân.
- **Kết:** phòng Bàn Lịch Sử + câu đúc kết + thẻ kết.

### 9.2 Nhân vật mới cho tập này [ĐỀ XUẤT – chưa có trong video cũ]

Thiết kế theo đúng quy tắc phần 1, chọn màu riêng để không lẫn với Trần Thủ Độ (đen–đỏ) và Gia Long (vàng mù tạt):

| Nhân vật | Thiết kế đề xuất |
|---|---|
| **Lý Thường Kiệt** (1019–1105), bản chính ~56–58 tuổi (1075–1077) | **Mũ trụ đồng** chóp tròn, **chỏm tua đỏ trên đỉnh** (nét nhận diện), hai tai mũ che tai; **giáp vảy đỏ son viền vàng**; áo trong và **áo choàng xanh lam thẫm**; đai vàng; kiếm thẳng. Mặt: lông mày đậm thẳng, ánh mắt điềm tĩnh, mặc định **không râu** (sử cũ chép ông là hoạn quan; muốn thì thêm râu ngắn). Bản phụ: ~50 tuổi (đánh Chiêm Thành 1069); ~85 tuổi (1104) tóc bạc. |
| **Lý Nhân Tông** (vua nhỏ) | Trẻ em, áo vàng, mũ nhỏ hai cánh ngắn; thấp hơn người lớn. |
| **Tông Đản** | Tướng người Tày, khăn và áo chàm xanh đậm, cầm giáo. |
| **Quân Lý** | Dùng lại "lính Lý–Trần" của video Trần Thủ Độ. Cờ quân Lý phục dựng, không có chữ (luật kênh). |
| **Quan, tướng Tống** (Quách Quỳ, Triệu Tiết, Tô Giám, Vương An Thạch) | **Mũ phốc đầu có hai cánh dài nằm ngang** (dấu hiệu nhà Tống), áo tía hoặc đỏ sẫm; quân Tống áo **xanh lam xám**. |
| **Chế Củ** (vua Chiêm Thành) | Mũ miện nhọn kiểu Chăm, áo trắng đỏ, trang sức vàng. |

**Màu phe trên bản đồ [ĐỀ XUẤT]:** Đại Việt = đỏ son `#B3261E`; Tống = xanh lam `#2E4A7A`; Chiêm Thành = xanh lục `#3F7D5A`.

### 9.3 Danh sách bản đồ cho tập Lý Thường Kiệt [ĐỀ XUẤT]

> Nội dung lịch sử dưới đây là dàn ý tóm tắt. Đối chiếu lại tên, năm, số liệu với sách (Đại Việt sử ký toàn thư, SGK) trước khi thu giọng.

| # | Bản đồ | Chuyển động chính |
|---|---|---|
| M1 | **Toàn cảnh thế kỷ XI:** Đại Việt, nhà Tống, Chiêm Thành; sao vàng tại Thăng Long | 3 vùng tô màu lần lượt, nhãn bật ra |
| M2 | **1069 – đánh Chiêm Thành:** đường thuỷ từ Thăng Long xuống phía nam; Chế Củ bị bắt, dâng 3 châu **Địa Lý, Ma Linh, Bố Chính** | tuyến đỏ nét đứt có thuyền chạy; 3 châu nhấp nháy rồi đổi sang màu Đại Việt |
| M3 | **1075 – nhà Tống chuẩn bị đánh:** kho lương, quân dồn ở Ung Châu, Khâm Châu, Liêm Châu | biểu tượng kho/quân chồng lên; mũi tên xanh chĩa xuống phía nam |
| M4 | **"Tiên phát chế nhân" (1075–1076):** thuỷ quân Lý Thường Kiệt đánh Khâm Châu, Liêm Châu; bộ binh Tông Đản tiến lên Ung Châu | 2 mũi tên đỏ (thuỷ nét đứt + thuyền, bộ nét liền) cùng hội về Ung Châu |
| M5 | **Vây Ung Châu 42 ngày:** zoom vào thành | bộ đếm "NGÀY 1 → 42"; thành bốc lửa khi vỡ |
| M6 | **Phản công của Tống (1076–1077):** Quách Quỳ, Triệu Tiết đánh xuống; thuỷ quân Tống bị chặn ngoài biển | mũi tên xanh lớn xuống bờ bắc sông Như Nguyệt; mũi tên thuỷ bị chặn bằng dấu X |
| M7 | **Phòng tuyến sông Như Nguyệt** (sông Cầu): zoom kiểu bản đồ trận đánh của video Gia Long | chiến luỹ, cọc tre, trại quân hai bờ hiện lần lượt |
| M8 | **Trận Như Nguyệt:** quân Tống vượt sông thất bại | mũi tên xanh qua sông rồi bị đẩy ngược; chuyển sang cảnh đêm đền thờ: chữ "Nam quốc sơn hà" hiện từng dòng |
| M9 | **Kết cục:** Tống rút quân, giữ biên giới | vùng Đại Việt sáng lên; chip năm 1077 |

**Kỹ thuật vẽ bản đồ bằng code [ĐỀ XUẤT]:**

- **Bản đồ toàn cảnh (M1–M4, M6, M9):** đường bờ biển lấy từ dữ liệu thật (thư viện **d3-geo** + dữ liệu **Natural Earth / world-atlas**), rồi tô lại theo phong cách giấy da. Đường biên thời Lý là **vẽ tay gần đúng**, ghi "minh hoạ".
- **Bản đồ zoom (M5, M7, M8):** vẽ cách điệu bằng SVG như cảnh Rạch Gầm trong video Gia Long. Muốn đúng hình sông, đưa AI một ảnh bản đồ thật làm mẫu rồi bảo nó đồ lại.
- **Hiệu ứng:** tuyến đường vẽ dần bằng `stroke-dashoffset`; thuyền/quân chạy theo đường bằng `getPointAtLength`; zoom máy quay bằng cách đổi `viewBox`.
- **Theo luật sa bàn và biển đảo ở mục 0.1.** Danh sách đảo và địa danh có thể tra trong `D:\ban-lich-su\lam-son\ban_do_vn.py`.

### 9.4 Dàn ý tập [ĐỀ XUẤT]

| Chương | Nội dung | Cảnh |
|---|---|---|
| Hook | "Có một vị tướng dám đem quân đánh thẳng vào đất nhà Tống…" | người dẫn sốc + bóng Lý Thường Kiệt trước mặt trời đỏ có "?" |
| Thẻ tiêu đề | "THÁI ÚY LÝ THƯỜNG KIỆT" · "1019 – 1105 · TIÊN PHÁT CHẾ NHÂN" | thẻ tiêu đề chuẩn |
| 1. Xuất thân | Tên thật Ngô Tuấn, người Thăng Long, phục vụ ba đời vua Lý | cung điện Lý |
| 2. Nam chinh 1069 | đánh Chiêm Thành, 3 châu | M1, M2 |
| 3. Bão từ phương Bắc | Vương An Thạch, Tống chuẩn bị | M3 |
| 4. Đánh trước để chặn | Khâm, Liêm, Ung Châu | M4, M5 |
| 5. Phòng tuyến Như Nguyệt | Tống phản công | M6, M7 |
| 6. Nam quốc sơn hà | trận Như Nguyệt, bài thơ | M8 + cảnh đền đêm |
| 7. Giảng hoà | Lý Thường Kiệt chủ động giảng hoà, Tống rút quân | M9 |
| Kết | phòng Bàn Lịch Sử, câu đúc kết; thẻ kết | phòng + thẻ kết |

---

## 10. Các prompt (dán vào AI)

> Cách dùng: mỗi phiên làm video, dán **Prompt 10.1** trước, rồi dán **character sheet** của các nhân vật có mặt (10.2), rồi gửi **cấu hình cảnh** (10.4). Prompt 10.3 chỉ chạy **một lần** để tạo thư viện nhân vật dùng chung; các video sau chỉ việc dùng lại tệp đó, nhờ vậy nhân vật luôn giống hệt nhau.
>
> Toàn bộ prompt dưới đây là **dựng lại** từ video [SUY ĐOÁN về câu chữ, THẤY về hình]. Prompt cũ tìm thấy trên máy này là của các kiểu vẽ đã bỏ, nên không dùng. Làm thử một cảnh, so với ảnh trong `img/`, rồi chỉnh số liệu nếu lệch.

### 10.1 Prompt hệ thống – phong cách "Bàn Lịch Sử" (dán đầu mỗi phiên)

```text
Bạn là họa sĩ hoạt hình kiêm lập trình viên. Bạn vẽ và làm chuyển động hoàn toàn bằng HTML + SVG + JavaScript thuần (không dùng ảnh bitmap, không dùng AI vẽ ảnh) cho kênh YouTube "Bàn Lịch Sử" (@banlichsu).

KHUNG HÌNH
- Dọc 9:16, sân khấu cố định 1080x1920 px (#stage), tự co cho vừa cửa sổ bằng CSS transform nhưng toạ độ bên trong luôn là 1080x1920.
- Vùng an toàn: 0–230 px trên cùng cho chip series và tiêu đề; chủ thể chính trong Y 300–1200; dải phụ đề Y 1200–1550; chừa trống 450 px dưới đáy và 150 px mép phải (nút của ứng dụng che chỗ đó).
- 30% dưới khung phủ gradient từ trong suốt sang #271A11 (opacity 0.95), như Short Gia Long.

PHONG CÁCH HÌNH
- Hoạt hình 2D vector phẳng, nhân vật đầu tròn to (khoảng 2,3–2,5 đầu); không anime, không 3D, không người que. Mọi nhân vật và đồ vật có nét viền #1E130D, stroke-linejoin round, stroke-linecap round; dày 6 px cho nhân vật chính, 4 px cho nhân vật phụ và đồ vật.
- Đầu tròn to (khoảng 1/3 đến 1/2 chiều cao nhân vật). Mặt nền #FAF7F2, nửa phải (phía người xem) phủ bóng #DCD6CC, đường chia dọc ngay giữa mặt. Mắt: chấm đen có một đốm trắng nhỏ. Lông mày: nét ngắn dày. Miệng: một nét. Không vẽ mũi.
- Bàn tay: hình tròn trắng kiểu găng, khi chỉ có một ngón trỏ.
- Bóng đổ phẳng (một mảng màu tối hơn), không bóng mềm, không 3D, không tả thực.
- Bảng màu: đỏ son #94301E, đỏ đô #8C3B2A, nâu gỗ #89522A, vàng đồng #B48942, vàng chip #E3BD63, kem #F2DFB8, giấy da #E0C193, nâu đen nền #271A11, cam hoàng hôn #B15B2E, xanh đêm #151B2E, xanh biển nhạt #7EA7BD.
- Không khí: đĩa mặt trời/mặt trăng lớn sau nhân vật có quầng sáng (radialGradient); bầu trời 2–3 dải màu; 30–60 hạt bụi sáng nhỏ (r 2–5 px, opacity 0.3–0.6) trôi chậm; vignette tối ở 4 góc.

CHUYỂN ĐỘNG
- Máy quay đứng yên, mỗi cảnh zoom vào chậm từ scale 1.00 lên 1.04–1.06 (easing tuyến tính).
- Nhân vật "thở": nhún lên xuống 4–6 px, chu kỳ 2–3 giây; nháy mắt ngẫu nhiên.
- Đồ vật, bong bóng lời thoại, chip bật vào kiểu pop (scale 0.6 → 1.08 → 1.0 trong 0,35 giây).
- Hiệu ứng nền chạy liên tục: hạt bụi, khói, lửa, mưa, cờ bay.
- Chuyển cảnh: crossfade khoảng 0,3 giây; khoảng lặng thì tối dần 0,3 giây, giữ đen một chút, sáng lại 0,35 giây. Không cắt cụt, không rung màn hình.

CHỮ TRONG HÌNH (tiếng Việt có dấu, đúng chính tả)
- Font sans đậm "Be Vietnam Pro" (700–800) cho tiêu đề, chip, bong bóng; serif "Playfair Display" cho "BÀN LỊCH SỬ" và câu trích (in nghiêng). Tải từ Google Fonts.
- Chip series: viên thuốc nền #AF2A14, chữ kem #FBEFD6 in hoa, cỡ 30 px: "NGÀY {N}/100 · 100 NHÂN VẬT"; hiện cố định ở mép trên MỌI khung (kiểu Gia Long).
- Tiêu đề cảnh: in hoa, trắng, cỡ 52–60 px, viền chữ #1E130D 6 px (paint-order: stroke).
- Chip phụ đề tiêu đề: nền #E3BD63, viền #2C2216, chữ #2C2216 cỡ 26 px: "{ĐỊA DANH} · {NĂM}".
- Bong bóng lời thoại: chữ nhật bo góc 18 px, nền #FCF8F3, viền #1E130D 4 px, đuôi tam giác nhỏ chỉ về người nói, chữ đậm #231813 hoặc #7A2418.
- KHÔNG vẽ phụ đề lời kể vào HTML (phụ đề thêm sau trong CapCut).

LUẬT KÊNH
- Không có chữ Hán ở bất cứ đâu; cờ cổ đại không có chữ.
- Không máu, không gore; trong cảnh trận không có mặt cười.
- Bàn tay phải chạm thật vào đồ cầm (gậy chỉ, kiếm, bút); không để đồ vật lơ lửng.
- Cờ gắn vào cán, bay phía sau và cao hơn đầu, không che mặt.
- Không khung nào đứng yên quá 2–3 giây.
- Cuối video có dòng "BÀN LỊCH SỬ · @banlichsu".

KỸ THUẬT
- Một tệp HTML duy nhất. Mảng SCENES khai báo thời lượng từng cảnh; một đồng hồ chung bằng requestAnimationFrame.
- Có hàm window.seek(t) và tham số URL ?t=giây để nhảy tới thời điểm bất kỳ (phục vụ quay/kết xuất từng khung); ?play=1 để tự chạy.
- Nhân vật lấy từ thư viện characters.js (nếu đã có) thay vì vẽ lại.
- Không dùng ảnh ngoài, không dùng thư viện nặng; được phép dùng d3-geo cho bản đồ.
```

### 10.2 Character sheet cố định (dán khi nhân vật có mặt trong cảnh)

#### A. Người dẫn chuyện "Nhân" – `host`

```text
[CHARACTER SHEET – NGƯỜI DẪN CHUYỆN "NHÂN" | id: host]
Vai trò: người dẫn của kênh Bàn Lịch Sử, xưng "mình". Luôn giữ đúng ngoại hình dưới đây trong mọi video.

TỈ LỆ: đầu to, khoảng 2,3 đầu. Đầu (gồm tóc) chiếm gần một nửa chiều cao phần nhìn thấy. Thân hình hộp bo tròn, vai hẹp.

TÓC: tóc xoăn bồng màu #271E19. Viền ngoài là 8–10 cụm tròn phồng nối nhau như đám mây. Mái phủ trán xuống sát lông mày, hai bên phủ xuống ngang tai. Trên đỉnh có 3 nét cung mảnh màu #4A3A30 làm highlight; dọc mép phải tóc có một nét cung sáng #8A8078.

MẶT: hình tròn hơi bầu ở dưới. Nửa trái #FAF7F2, nửa phải #DCD6CC (chia dọc giữa mặt). Hai mắt chấm đen có đốm trắng, đặt ngay dưới mép tóc. Má hồng: 2 hình oval #F2A7A0 dưới mắt. Miệng nhỏ. Không mũi, không lộ tai.

TRANG PHỤC: áo khoác dài đỏ đô #8C3B2A (bóng #5E2418), ve áo bản to đỏ sáng #A8483A, viền vàng mảnh #D4A24C dọc mép áo. Áo mở, lộ dải áo trong trắng #FCF6EC chạy dọc giữa thân từ cổ xuống. Một huy hiệu tròn vàng #E0A030 viền đỏ ở vạt áo phía dưới; 2–3 cúc vàng nhỏ dọc mép vạt áo bên kia. Tay áo đỏ đô, bàn tay trắng tròn kiểu găng.

ĐẠO CỤ: gậy chỉ mảnh màu nâu #6B402A, dài gần bằng thân, đầu gậy là quả cầu đỏ #C0392B.

BIỂU CẢM (vẽ thành các nhóm SVG có thể đổi):
- neutral: mắt chấm, miệng nét ngang.
- happy: miệng cười mở hình bán nguyệt, trong miệng đỏ, má hồng đậm hơn.
- shocked: mắt thành vòng tròn trắng viền đen có đồng tử chấm, miệng chữ O đỏ thẫm, giọt mồ hôi xanh nhạt #9CC9E6 ở thái dương.
- worried: lông mày chéo xuống phía ngoài, miệng lượn sóng.
- smug: mắt nửa khép (nửa trên phẳng), một khoé miệng nhếch lên.
- serious: lông mày ngang, miệng phẳng hơi trễ.

TƯ THẾ:
- point: tay phải giơ gậy chỉ lên trên chéo sang phải (đầu gậy đỏ là điểm chỉ, toạ độ phải truyền vào được).
- surprised: hai tay giơ ngang vai, lòng bàn tay mở.
- wave: một tay vẫy (bàn tay mở 5 ngón găng), tay kia buông.
- badge: nửa người trong huy hiệu tròn: nền kem #FFF3D6, viền vàng #E3BD63 dày 10 px, viền ngoài #1E130D 5 px; phía trên là chip lời thoại nền #FCF8F3, viền #1E130D, chữ #7A2418 đậm, ví dụ "25 NĂM?!".

CÁCH XUẤT HIỆN:
1) Hook: nửa người ở góc dưới phải (chiếm khoảng 45% chiều rộng khung), biểu cảm shocked, gậy chỉ vào nhân vật chính.
2) Phòng "Bàn Lịch Sử": đứng sau bàn gỗ, tư thế point.
3) Huy hiệu phản ứng ở góc trên phải hoặc giữa phải, đường kính 260–300 px.
4) Thẻ kết: huy hiệu wave + chip "Hẹn Ngày {N+1} nhé!" hoặc "Mình là Nhân · Cảm ơn bạn!".

KHÔNG ĐƯỢC: đổi màu áo, bỏ tóc xoăn, thêm mũi hoặc tai chi tiết, vẽ bóng mềm, 3D, tả thực, đổi màu gậy.
```

#### B. Trần Thủ Độ – `tran_thu_do`

```text
[CHARACTER SHEET – THÁI SƯ TRẦN THỦ ĐỘ | id: tran_thu_do]
Tỉ lệ khoảng 2,5 đầu, đứng thẳng, vai rộng hơn người dẫn.
MŨ: mũ quan đen #1F1512 ống cao đỉnh phẳng, đai vàng đồng #A77B47 quanh chân mũ, một tấm vàng chữ nhật nhỏ ở giữa phía trước.
MẶT: mặt chia đôi #FAF7F2/#DCD6CC; lông mày đen xếch hình chữ V; ria mép đen dày nằm ngang; miệng mím trễ xuống.
ÁO: áo đen cổ chéo (giao lĩnh) #1F1512, viền đỏ #9B2E1E ở cổ và vạt; giáp vai vàng đồng #BE9662 hai bên; đai lưng đỏ; áo choàng đỏ nâu sẫm #381B1A (mảng sáng #654C3F) rủ sau lưng. Quần, ủng đen.
VŨ KHÍ: kiếm đeo hông trái, chuôi quấn trắng, vỏ nâu.
BIẾN THỂ:
- normal: như trên.
- dark: dải bóng xám đậm #3A3335 ngang mắt như mặt nạ, đồng tử đỏ phát sáng #E0403A (có quầng sáng đỏ nhỏ). Dùng khi kể chuyện tàn nhẫn.
- silhouette: toàn thân đen #0F0A08, viền đỏ #C0392B 4 px, mắt đỏ; dùng ở hook trước mặt trời đỏ có dấu "?" lớn.
- old_1258: không mũ, tóc trắng #D9D6D0 dựng ngược ra sau, ria trắng, giáp xám tối #5A5550 có giáp vai, giơ kiếm thẳng.
BIỂU CẢM: stern (mặc định), shout (miệng mở), cold (nhìn nghiêng, mắt hẹp).
TƯ THẾ: stand_sword (tay đặt chuôi kiếm), point_order (chỉ tay ra lệnh), draw_sword (tuốt kiếm giơ cao).
```

#### C. Gia Long / Nguyễn Ánh – `gia_long`, `nguyen_anh_young`

```text
[CHARACTER SHEET – VUA GIA LONG | id: gia_long]
Tỉ lệ khoảng 2,5 đầu, thân to, dáng vững.
MŨ: mũ tròn vàng mù tạt #CB9743 (bóng #9A612C, sáng #E8C278), núm tròn trên đỉnh, đai đỏ #A8321E quanh chân mũ, vành loe hai bên hơi vểnh.
MẶT: mặt chia đôi #FAF7F2/#DCD6CC; ria nâu #6A4D2A bản rộng, hai đầu cong; chòm râu dê nhọn cùng màu. Lông mày nâu đậm.
ÁO: áo vàng đất #805D27 (mảng sáng #D5AA57), hàng 5 cúc tàu vàng dọc giữa ngực, một hoa văn tròn đồng tâm mờ trên ngực; vạt dưới xanh rêu. Khi ra trận thêm áo choàng đỏ sẫm.
VŨ KHÍ: đại đao lưỡi cong bạc.
BIỂU CẢM: angry (mắt hẹp, lông mày chữ V), shout (mắt nhắm kiểu "> <", miệng mở đỏ), proud (cằm hơi nâng).
TƯ THẾ: point (tay phải chỉ thẳng), raise_saber (giơ đao chém ngang), stand.

[CHARACTER SHEET – NGUYỄN ÁNH THỜI TRẺ | id: nguyen_anh_young]
Như gia_long nhưng: không mũ; tóc nâu đen #371F15 búi tó tròn trên đỉnh, băng đô vàng nâu quanh đầu; không râu; mặt trẻ, lông mày chéo lo âu; áo vàng đất #785229 (sáng #AB8245) có dây đỏ mảnh #B03A2E đeo chéo người, đai đỏ.
BIỂU CẢM: worried (mặc định), sad, determined. TƯ THẾ: point_map (đứng mép dưới trái chỉ vào bản đồ), sit_boat.
```

#### D. Lý Thường Kiệt – `ly_thuong_kiet` [ĐỀ XUẤT]

```text
[CHARACTER SHEET – THÁI ÚY LÝ THƯỜNG KIỆT | id: ly_thuong_kiet]
Cùng phong cách với các nhân vật trên (đầu tròn, mặt chia đôi #FAF7F2/#DCD6CC, viền #1E130D 6 px, tay găng trắng).
Tỉ lệ khoảng 2,5 đầu, dáng thẳng, điềm tĩnh.
MŨ: mũ trụ đồng #B48942 (bóng #7A5A2A) chóp tròn, chỏm tua đỏ #B3261E trên đỉnh (nét nhận diện chính, hơi lay khi chuyển động), hai tai mũ che hai bên tai, vành mũ viền đậm.
MẶT: lông mày đen đậm thẳng, mắt chấm bình thản, miệng nét ngang chắc. Không râu.
TRANG PHỤC: giáp vảy đỏ son #94301E (vảy vẽ bằng các cung nhỏ #6E2416), viền vàng #D4A24C ở cổ, vai, vạt; áo trong xanh lam thẫm #2B4A63 lộ ở cổ và cổ tay; đai lưng vàng; áo choàng xanh lam thẫm #22394D rủ sau lưng.
VŨ KHÍ: kiếm thẳng vỏ nâu đeo hông; có thể cầm kiếm chỉ vào sa bàn/bản đồ.
BIẾN THỂ: main (56–58 tuổi, mặc định); y1069 (~50 tuổi, giống main); old_1104 (~85 tuổi, tóc mai bạc lộ dưới mũ, nếp nhăn khoé mắt).
BIỂU CẢM: calm (mặc định), determined (lông mày hạ, miệng mím), command (miệng mở ra lệnh), smile_slight.
TƯ THẾ: point_map (chỉ kiếm vào bản đồ), stand_cape (đứng, áo choàng bay), command (tay giơ về phía trước), silhouette (đen viền đỏ, dùng ở hook).
Màu không trùng với tran_thu_do (đen–đỏ) và gia_long (vàng mù tạt).
```

### 10.3 Prompt tạo thư viện nhân vật (chạy một lần)

```text
Dựa trên phong cách ở prompt hệ thống và các CHARACTER SHEET tôi vừa dán, hãy viết tệp characters.js:
1) Mỗi nhân vật là một hàm trả về chuỗi SVG <g>:
   host({pose, expr, badgeText}), tran_thu_do({variant, pose, expr}), gia_long({pose, expr}),
   nguyen_anh_young({pose, expr}), ly_thuong_kiet({variant, pose, expr}), soldier({side, weapon}), official({color}).
2) Các bộ phận tách thành nhóm có id riêng: body, head, face-shadow, eyes, brows, mouth, arm-left, arm-right, prop, hat, cape, để tôi làm chuyển động (nhún, nháy mắt, vẫy tay, bay áo choàng) bằng CSS/JS.
3) Gốc toạ độ của mỗi nhân vật ở giữa chân (đáy), chiều cao chuẩn 900 px; truyền scale để thu nhỏ.
4) Viết kèm preview.html: hiện toàn bộ nhân vật × mọi biểu cảm × mọi tư thế thành lưới, nền #271A11, có ghi tên dưới từng ô.
Tôi sẽ so preview.html với ảnh chụp video cũ và báo chỗ lệch để bạn sửa. Sau khi duyệt, KHÔNG được thay đổi ngoại hình nữa.
```

> Mẹo: gửi kèm các ảnh `img/host_closeup.jpg`, `img/host_poses.jpg`, `img/tranthudo_closeup.jpg`, `img/gialong_king_closeup.jpg` cho AI (Claude, ChatGPT đều đọc được ảnh) để nó vẽ sát hơn.

### 10.3b Thư viện đã dựng sẵn (11/12/2026)

Đã có sẵn bản chạy được của Prompt 10.3, nằm trong thư mục `thu-vien-nhan-vat/`:

- `characters.js`: thư viện nhân vật vẽ bằng SVG, kiểu Short Gia Long.
- `preview.html`: bảng duyệt. Mục 1 đặt ảnh chụp video cạnh bản vẽ bằng code.
- `preview.jpg`: ảnh chụp của bảng duyệt.
- `xem-nhanh.html`: bản tự chứa của bảng duyệt (đã nhúng thư viện và ảnh), mở được trong khung trình duyệt của app. Tạo lại bằng `python dong-goi-xem-nhanh.py` sau mỗi lần sửa.
- `so-sanh.html`: so cỡ lớn người dẫn, Gia Long, Trần Thủ Độ với khung hình video.

**Bản nét 3 (11/12/2026, sau góp ý "còn lệch" và "làm đẹp hơn"):**

- Người dẫn được đo lại trên khung hình gốc theo tâm đầu và bán kính đầu R:
    - tóc cao 1,35R, rộng 1,17R, viền nhiều thuỳ tròn, mái 5 sóng;
    - thân áo thẳng, rộng 0,9R; ve áo có khấc;
    - tay ngắn, mọc ra từ ngang ngực; gậy mảnh.
- Mục 1 của `preview.html` chồng bản vẽ lên khung video (mờ 50%) để thấy độ khớp.
- Làm đẹp thêm:
    - bóng cổ dưới cằm, đổ bóng cel một bên áo, ánh viền bên sáng;
    - nếp vải, vệt sáng trên tóc;
    - điểm sáng ở mắt, huy hiệu và cúc áo;
    - cổ tay áo sẫm, bàn tay có ngón cái.
- Có tuỳ chọn `light: 'left' | 'right'` để đổi phía sáng của mặt và tóc theo nguồn sáng trong cảnh. Video dùng cả hai phía.
- **Bộ biểu cảm dùng chung cho mọi nhân vật:** bình thường, vui, cười mỉm, cười lớn, nháy mắt, ngại, ngạc nhiên, sốc, sợ, lo lắng, buồn, khóc, giận, nổi điên, ranh mãnh, khó chịu, suy nghĩ, bối rối, nghiêm, quyết tâm. Nhân vật lịch sử có thêm: nghiêm khắc, quát, lạnh lùng, kiêu hãnh, điềm tĩnh.
- Biểu cảm có hiệu ứng đi kèm: mồ hôi, nước mắt, dấu nổi giận, dấu hỏi, bong bóng suy nghĩ, vạch tái mặt, vạch ngượng.
- Tư thế người dẫn: `point`, `point_left`, `explain`, `think`, `wave`, `surprised`, `stand`.

<p><img src="img/thu_vien_so_sanh.jpg" width="650"></p>

*Mục 1 của bảng duyệt. Trái: khung hình video. Giữa: bản vẽ chồng lên video. Phải: bản vẽ.*

<p><img src="img/thu_vien_bieu_cam.jpg" width="650"></p>

*20 biểu cảm của người dẫn.*

**Thử với Chủ tịch Hồ Chí Minh (11/12/2026):**

- **Bản chân dung (mặc định, `variant: 'tran'`):** dựng theo đặc điểm dễ nhận ra của Bác, vì bản trong video nhìn chưa ra Bác:
    - trán cao, tóc bạc mỏng chải ngược;
    - lông mày mảnh, mắt sáng có nếp nhăn khoé mắt;
    - ria bạc mảnh rủ nhẹ, chòm râu bạc dài và thưa xuống tới ngực;
    - áo ka-ki vàng nhạt cổ đứng, 5 cúc, 4 túi có nắp; dép cao su.
- **Bản mũ cát (`variant: 'mu_cat'`):** cùng khuôn mặt chân dung, lộ tóc mai bạc dưới vành mũ.
- **Bản giống video (`variant: 'mu_vai'`):**
    - mũ ôm đầu, mắt cười, ria xám cong, chòm râu ngắn sẫm;
    - áo ô liu, sáng từ phải như cảnh mở đầu Short Gia Long.
- Đổi màu áo bằng `ao: 'kaki' | 'oliu'`.
- **5 tư thế:** chắp tay sau lưng, vẫy chào, cầm giấy đọc, cầm bút, chống gậy. Bàn tay luôn chạm vào giấy, bút, gậy.
- **Theo luật kênh:**
    - gọi đủ "Chủ tịch Hồ Chí Minh" rồi "Người";
    - chỉ dùng biểu cảm trang trọng; thư viện tự đổi biểu cảm khác về biểu cảm mặc định;
    - cảnh đọc diễn văn phải có lễ đài, bục, micro;
    - năm 1945–1946 dùng cờ đỏ sao vàng, sao hướng lên, cờ không che mặt.

<p><img src="img/thu_vien_bac_ho.jpg" width="650"></p>

<p><img src="img/thu_vien_1.jpg" width="650"></p>
<p><img src="img/thu_vien_2.jpg" width="650"></p>

**Có gì trong thư viện:**

| Hàm | Tuỳ chọn |
|---|---|
| `BLS.host({pose, expr, light, point, medal})` | pose: `point`, `point_left`, `explain`, `think`, `wave`, `surprised`, `stand`; expr: 20 biểu cảm (danh sách `BLS.HOST_EXPRESSIONS`); `light`: `left`/`right`; `point` = toạ độ đầu gậy; `medal`: −1/1 đổi bên huy hiệu |
| `BLS.badge({expr, pose, text})` | huy hiệu tròn người dẫn, có chip chữ phía trên |
| `BLS.tran_thu_do({variant, pose, expr, light})` | variant: `normal`, `dark`, `silhouette`, `old_1258`; expr: mọi biểu cảm, mặc định `stern` |
| `BLS.gia_long({pose, expr, cape, light})` | expr: mọi biểu cảm, mặc định `stern`; `shout` vẽ mắt nhắm "> <" như video; pose thêm `raise_sword` (đại đao) |
| `BLS.nguyen_anh_young({pose, expr, light})` | expr: mọi biểu cảm, mặc định `worried` |
| `BLS.ly_thuong_kiet({variant, pose, expr, light})` [ĐỀ XUẤT] | variant: `main`, `old_1104`, `silhouette`; expr: mọi biểu cảm, mặc định `calm` |
| `BLS.linh_ly_tran({expr})`, `BLS.linh_tong({expr})`, `BLS.quan_tong({expr})` | lính Lý–Trần, lính Tống, quan Tống mũ phốc đầu |
| `BLS.bac_ho({variant, pose, expr, light, ao})` | Chủ tịch Hồ Chí Minh. variant: `tran` (mặc định, chân dung), `mu_cat`, `mu_vai` (như video); ao: `kaki`, `oliu`; pose: `behind` (chắp tay sau lưng), `wave`, `read`, `write`, `cane`; expr chỉ nhận biểu cảm trang trọng: `smile`, `neutral`, `thinking`, `serious`, `determined`, `calm` |
| `BLS.place(svg, {x, y, h, flip})` | đặt nhân vật vào khung 1080×1920: (x, y) là điểm giữa hai bàn chân, h là chiều cao (px) |

Tư thế dùng chung: `stand`, `point`, `point_finger`, `surprised`, `wave`, `hand_on_hilt`, `raise_sword`, `command`.

Mỗi bộ phận nằm trong một nhóm riêng (`head`, `eyes`, `mouth`, `brows`, `hair`, `hat`, `body`, `arm-f`, `arm-b`, `cape`, `prop`), nên có thể làm chuyển động bằng CSS/JS (nhún, nháy mắt, vẫy tay).

**Ví dụ:** người dẫn đứng góc dưới trái, đầu gậy chạm đúng địa danh trên bản đồ. Mục 7 của `preview.html` làm đúng việc này.

```js
const hostH = 820, hx = 250, hy = 1480, k = hostH / 5.2;   // 5,2 = chiều cao nhân vật theo đơn vị R
const target = [700, 820];                                 // toạ độ địa danh trên khung (px)
const point = [(target[0] - hx) / k, (target[1] - hy) / k];
svgScene.innerHTML += BLS.place(BLS.host({ pose: 'point', expr: 'serious', point }), { x: hx, y: hy, h: hostH });
```

**Khi đưa cho AI dựng cảnh:** gửi kèm `characters.js` và dặn: "chỉ dùng thư viện này để vẽ nhân vật, không vẽ lại, không đổi ngoại hình".

**Cần bạn duyệt:**

- Mở `thu-vien-nhan-vat/preview.html` bằng trình duyệt (cần mạng để tải font), so mục 1 với video, rồi báo chỗ lệch.
- Lý Thường Kiệt, lính Tống, quan Tống là thiết kế mới, chưa có trong video cũ.

### 10.4 Mẫu prompt cảnh (thay nội dung từng tập)

**Bước 1 – cấu hình tập (JSON):**

```json
{
  "episode": {
    "day": 5, "total": 100,
    "name": "THÁI ÚY LÝ THƯỜNG KIỆT",
    "years": "1019 – 1105",
    "theme": "TIÊN PHÁT CHẾ NHÂN",
    "tagline": "Giữ nước không chỉ là chờ giặc đến.",
    "series_badge": "always",
    "caption_style": "karaoke"
  },
  "scenes": [
    {
      "id": "s01", "type": "hook", "dur": 6.0,
      "bg": "sunset_red_with_big_question_sun",
      "chars": [
        {"ref": "ly_thuong_kiet", "variant": "silhouette", "x": 0.32, "y": 0.80, "scale": 1.0},
        {"ref": "host", "pose": "point", "expr": "shocked", "x": 0.74, "y": 0.92, "scale": 0.9}
      ],
      "bubbles": [{"from": "host", "text": "ĐÁNH SANG ĐẤT TỐNG?!", "style": "sticker", "at": 2.0}],
      "fx": ["dust"], "camera": {"zoom": [1.0, 1.05]},
      "vo": "Có một vị tướng dám đem quân đánh thẳng vào đất nhà Tống..."
    },
    {
      "id": "s02", "type": "title", "dur": 5.0,
      "bg": "split_night_day_courtyard",
      "title": "THÁI ÚY LÝ THƯỜNG KIỆT", "subtitle": "1019 – 1105 · TIÊN PHÁT CHẾ NHÂN",
      "chars": [{"ref": "ly_thuong_kiet", "pose": "stand_cape", "expr": "calm", "x": 0.5, "y": 0.80, "scale": 1.1}],
      "labels": [{"text": "TIÊN PHÁT", "color": "red", "x": 0.2, "y": 0.35}],
      "vo": "..."
    },
    {
      "id": "s07", "type": "map", "dur": 9.0,
      "title": "TIÊN PHÁT CHẾ NHÂN", "chip": "KHÂM CHÂU · LIÊM CHÂU · UNG CHÂU · 1075",
      "map": {
        "view": {"center": [108.0, 22.0], "zoom": 5.5},
        "regions": [
          {"name": "ĐẠI VIỆT", "side": "daiviet", "fill_at": 0.0},
          {"name": "NHÀ TỐNG", "side": "tong", "fill_at": 0.3}
        ],
        "places": [
          {"name": "Thăng Long", "lonlat": [105.85, 21.03], "icon": "star", "at": 0.5},
          {"name": "Khâm Châu", "lonlat": [108.6, 21.95], "at": 2.0},
          {"name": "Liêm Châu", "lonlat": [109.2, 21.65], "at": 3.0},
          {"name": "Ung Châu", "lonlat": [108.3, 22.8], "at": 5.0}
        ],
        "routes": [
          {"from": "Thăng Long", "via": ["Khâm Châu", "Liêm Châu"], "to": "Ung Châu", "kind": "sea", "side": "daiviet", "start": 1.5, "draw": 3.5, "icon": "boat", "label": "Lý Thường Kiệt"},
          {"from": "Thăng Long", "to": "Ung Châu", "kind": "land", "side": "daiviet", "start": 4.0, "draw": 3.0, "label": "Tông Đản"}
        ],
        "compass": true,
        "legend": [["daiviet", "Quân Đại Việt"], ["tong", "Nhà Tống"]]
      },
      "chars": [{"ref": "host", "pose": "point", "expr": "serious", "x": 0.18, "y": 0.86, "scale": 0.7, "point_to": "Ung Châu", "point_at": 5.0}],
      "badge": {"ref": "host", "expr": "shocked", "text": "ĐÁNH THẲNG SANG LUÔN?!", "at": 6.0, "pos": "top_right"},
      "vo": "..."
    }
  ]
}
```

> Toạ độ kinh/vĩ độ trong ví dụ là gần đúng, chỉ để minh hoạ định dạng; kiểm tra lại trước khi dùng.

**Bước 2 – prompt dựng HTML từ cấu hình:**

```text
Dùng đúng PHONG CÁCH ở prompt hệ thống, thư viện characters.js đã duyệt, và cấu hình JSON dưới đây, viết một tệp HTML duy nhất cho chương {tên chương} (các cảnh {s07–s12}).
Yêu cầu:
- Mỗi cảnh chạy đúng "dur" giây; "at", "start", "draw" tính bằng giây từ đầu cảnh.
- type "hook" / "title" / "story" / "map" / "infographic" / "reasons" / "study" / "endcard" vẽ theo bố cục mô tả trong tài liệu (hook: nhân vật bóng đen trước mặt trời có dấu "?", người dẫn góc dưới phải; title: chip series, tên lớn, chip vàng, nền chia đôi đêm/ngày; study: phòng Bàn Lịch Sử; endcard: khung viền vàng "BÀN LỊCH SỬ", @banlichsu, câu đúc kết, huy hiệu người dẫn vẫy tay).
- Cảnh "map": dùng d3-geo (phép chiếu Mercator) và dữ liệu đường bờ biển world-atlas để vẽ đất màu giấy da #E0C193, biển #7EA7BD có lưới mờ, núi là nét chữ V, la bàn góc trên trái; vùng tô màu theo phe (daiviet #B3261E nhạt 35%, tong #2E4A7A nhạt 35%, champa #3F7D5A nhạt 35%); tuyến "sea" là nét đứt có thuyền chạy theo, tuyến "land" là nét liền có đầu mũi tên; tuyến vẽ dần bằng stroke-dashoffset; địa danh là chấm tròn viền tối, nhấp nháy khi xuất hiện; tên nước in hoa đậm, tên biển in nghiêng serif. Nếu bản đồ có hình nước Việt Nam hiện đại thì phải có Hoàng Sa, Trường Sa và nhãn Biển Đông.
- Người dẫn (host) chỉ gậy: đầu gậy đỏ phải trùng toạ độ địa danh "point_to" tại thời điểm "point_at".
- Chừa dải phụ đề 30% dưới; không vẽ phụ đề lời kể.
- Có window.seek(t), ?t=, ?play=1 như prompt hệ thống.
Cấu hình:
{dán JSON}
```

### 10.5 Prompt viết kịch bản tập mới

```text
Viết kịch bản lời kể cho video kênh "Bàn Lịch Sử" về {NHÂN VẬT}, thời lượng khoảng {X} phút (khoảng {X*240} âm tiết, đọc 4 âm tiết/giây).
Giọng: người dẫn tên Nhân, xưng "mình", nói với "bạn"; câu ngắn; nhiều câu hỏi tu từ; đối lập mạnh; chủ đề "hai mặt lịch sử" – ghi nhận cả công và tội.
Cấu trúc:
1) Mở 0–10 giây: khoảnh khắc gay cấn hoặc câu nói nổi tiếng nhất của nhân vật; câu đầu dưới 15 chữ, có hành động và con số. Nêu MỘT câu hỏi lớn trước giây 30, đến cuối mới trả lời.
2) Thẻ tiêu đề: tên, năm sinh–mất, 2–4 chữ chủ đề.
3) {N} chương theo thời gian, mỗi chương mở bằng "NĂM · ĐỊA DANH" và 1 câu tiêu đề in hoa.
4) Chèn 2–4 câu nói trực tiếp của nhân vật (đánh dấu [BONG BÓNG]) và 3–5 câu phản ứng ngắn của người dẫn (đánh dấu [HUY HIỆU], ví dụ "42 NGÀY?!").
5) Phần đúc kết ở phòng Bàn Lịch Sử: "Hiền hay ác..." kiểu cân hai đĩa, 1 câu đúc kết ngắn để in lên thẻ kết.
6) Phần kết dưới 20 giây. Video dài thì thêm 1 câu hỏi tranh luận để kéo bình luận. Câu kết cố định: "Mình là Nhân, cảm ơn bạn đã xem hết video. Hẹn Ngày {N+1} nhé!"
Định dạng (giống kich-ban.md của kênh), mỗi cảnh một khối:
### {mã} · {tựa}
Hình: {loại cảnh – mô tả ngắn – bản đồ nếu có}
Lời: {1–3 câu}
Luật kênh: số viết bằng chữ số; video dài móc lại mỗi 60–90 giây; không chào hỏi, không nhờ đăng ký; cấm các cụm "hào hùng", "ý chí quật cường", "bản anh hùng ca", "khát vọng độc lập", "chúng ta hãy cùng tìm hiểu"; không chữ Hán.
Chỉ dùng sự kiện có trong chính sử; chỗ nào sử sách còn tranh cãi thì nói rõ là "tương truyền" hoặc "có ý kiến cho rằng".
```

> Video dài: dùng kèm prompt gốc của kênh `D:\ban-lich-su\_chung\PROMPT-KICH-BAN.md` (bước phân tích câu hỏi lớn, 3 phương án mở đầu, checklist trước khi đăng).

---

## 11. Quy trình thao tác tạo một video mới

1. **Chọn nhân vật, số ngày.** Ví dụ: Lý Thường Kiệt, Ngày 5/100. Theo kiểu Gia Long: chip series cố định suốt video, phụ đề tô sáng từng chữ, nhiều bản đồ.
2. **Viết kịch bản** bằng Prompt 10.5 (video dài: kèm `_chung/PROMPT-KICH-BAN.md`). Lưu thành `kich-ban.md`, kiểm tra sử liệu, duyệt xong mới thu giọng.
3. **Thu giọng trên ElevenLabs.** Dùng **đúng giọng cũ**: vào lịch sử (History) của tài khoản ElevenLabs, mở bản thu của video cũ, ghi lại tên giọng, Voice ID, model và các thông số (Stability, Similarity, Style, Speed) rồi dùng lại y nguyên. Xuất MP3. Nếu video dài, thu theo từng chương để dễ sửa.
4. **Đo thời lượng từng cảnh.** Cách nhanh: thu mỗi cảnh một đoạn ngắn và ghi số giây. Cách chính xác: dùng tính năng có mốc thời gian theo chữ (timestamps) của ElevenLabs. Điền số giây vào "dur" trong JSON.
5. **Thư viện nhân vật:** đã có sẵn ở `thu-vien-nhan-vat/` (mục 10.3b). Duyệt `preview.html`, báo chỗ lệch để sửa. Sau khi duyệt, giữ `characters.js` cố định cho mọi tập. Nhân vật mới thì thêm hàm theo đúng các quy tắc vẽ trong file, có thể dùng Prompt 10.3.
6. **Dựng cảnh:** mở phiên AI mới, dán 10.1, dán character sheet của các nhân vật có mặt, gửi `characters.js` và JSON từng chương kèm prompt 10.4 bước 2. Với video dài, **làm theo từng chương (mỗi tệp 60–120 giây)** để AI không viết sót.
7. **Xem thử** từng tệp HTML trên trình duyệt (`?play=1`), soát chính tả chữ trong hình, vị trí gậy chỉ, bản đồ.
8. **Xuất video 1080×1920, 30 fps.** [SUY ĐOÁN – không biết cách bạn làm trước đây] Hai cách:
    - Đơn giản: phát HTML ở cửa sổ dọc và quay màn hình (OBS Studio), đặt khung quay đúng 1080×1920.
    - Sạch hơn: nhờ AI viết script Playwright/Puppeteer gọi `window.seek(t)` từng khung rồi ghép bằng ffmpeg.
9. **Ghép trong CapCut:** đặt các đoạn video theo chương, đặt file giọng ElevenLabs, căn khớp. Thêm nhạc nền nhỏ (nếu dùng).
10. **Phụ đề:** dùng phụ đề tự động tiếng Việt của CapCut; kiểu chữ trắng đậm, viền tối, 2 dòng, đặt trong dải Y 1200–1550 theo luật kênh (Short Gia Long đặt thấp hơn, khoảng Y 1550–1680). Bật kiểu tô sáng từng chữ như Gia Long (nền vàng chanh, viền nâu đỏ). **Soát và sửa lỗi nhận giọng** (ví dụ "Nhăn" → "Nhân").
11. **Xuất và đăng:** tiêu đề theo mẫu "TÊN NHÂN VẬT | Câu hỏi gây tò mò" hoặc "Tên – Vế đối lập"; mô tả 1–2 câu đặt câu hỏi; hashtag `#lichsuvietnam #banlichsu #tên-nhân-vật`.

---

## 12. Những chỗ suy đoán, cần bạn kiểm tra

| Nội dung | Vì sao là suy đoán | Cách kiểm tra |
|---|---|---|
| Câu chữ của mọi prompt | Không có prompt gốc của kiểu Gia Long trên máy này; chỉ dựng lại từ hình | Làm thử 1 cảnh, so với `img/` |
| Công cụ dựng 2 Short đã đăng | Bạn nói AI viết HTML/SVG; trên máy này chỉ có máy dựng Python cũ, không có code kiểu Gia Long | Tìm thư mục dự án trên máy kia nếu còn |
| Tên giọng ElevenLabs | Tên tệp xuất được nhắc có chữ "NGOC-HUYEN", có thể là tên giọng | Xem History trên ElevenLabs |
| Vị trí phụ đề | Short Gia Long đặt khoảng Y 1550–1680; luật kênh ghi Y 1200–1550 | Tài liệu theo luật kênh; đổi nếu bạn muốn giống video cũ |
| Chuyển cảnh | Short đã đăng có nhiều cú cắt thẳng; luật kênh muốn fade | Tài liệu theo luật kênh |
| Mã màu | Đo từ khung hình nén của YouTube, lệch vài đơn vị | Chỉnh khi so preview |
| Font "Be Vietnam Pro" / "Playfair Display" | Đoán theo dáng chữ | Thử font khác nếu thấy khác |
| Phụ đề làm bằng CapCut tự động | Lỗi "Huỳnh Nhăn" cho thấy phụ đề sinh từ giọng đọc | Bạn nhớ lại cách cũ |
| Cách xuất HTML ra MP4 | Không thấy trong video | Bạn nhớ lại cách cũ |
| Tốc độ đọc 4 âm tiết/giây, độ dài kịch bản | Ước lượng | Đo bằng ElevenLabs |
| Thông số giọng ElevenLabs | Không truy cập được tài khoản | Xem History trên ElevenLabs |
| Thiết kế Lý Thường Kiệt và nhân vật nhà Tống, Chiêm Thành | Chưa có trong video cũ, là đề xuất mới | Duyệt bằng `preview.html` |
| Dàn ý, địa danh, toạ độ trong phần 9 | Tóm tắt nhanh để dựng cảnh | Đối chiếu sách sử trước khi thu giọng |

---

## 13. Phụ lục

### 13.1 Bảng màu đo từ khung hình (gần đúng)

| Dùng cho | Mã màu |
|---|---|
| Nét viền | `#1E130D` |
| Mặt sáng / bóng | `#FAF7F2` / `#DCD6CC` |
| Tóc người dẫn / highlight | `#271E19` / `#4A3A30` |
| Áo người dẫn / bóng / áo trong | `#8C3B2A` / `#5E2418` / `#FCF6EC` |
| Má hồng | `#F2A7A0` |
| Trần Thủ Độ: áo đen / viền đỏ / giáp vai / áo choàng | `#1F1512` / `#9B2E1E` / `#BE9662` / `#381B1A` |
| Gia Long: mũ / áo / râu | `#CB9743` / `#805D27` / `#6A4D2A` |
| Cung điện: tường đỏ / gỗ / kem / vàng / sàn | `#94301E` / `#89522A` / `#F2DFB8` / `#B48942` / `#DCC69E` |
| Chip series đỏ | `#AF2A14` |
| Chip vàng / chữ trên chip | `#E3BD63` / `#2C2216` |
| Tô sáng phụ đề | `#F2E24D` viền `#6A1C0B` |
| Nền dải phụ đề, thẻ kết | `#271A11`, `#1B0F0B` |
| Bản đồ: đất / biển | `#E0C193` / `#7EA7BD` |
| Trời đêm / hoàng hôn | `#151B2E` / `#B15B2E` |

### 13.2 Ảnh tổng hợp khung hình

**Trần Thủ Độ (mỗi 6 giây):**

<p><img src="img/ttd_sheet.jpg" width="650"></p>

**Gia Long (mỗi 6 giây):**

<p><img src="img/gl_sheet.jpg" width="650"></p>

Toàn bộ 59 khung hình gốc 1080×1920 nằm trong `frames_raw/tranthudo/` và `frames_raw/gialong/`.
