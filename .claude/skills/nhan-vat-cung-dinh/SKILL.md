---
name: nhan-vat-cung-dinh
description: Vẽ và cho cử động nhân vật nét mới (2D phẳng) của kênh Bàn Lịch Sử bằng khung-song.js + ban-tay.js. Đầu quay thật, 16 tâm trạng, bàn tay có khớp, chân biết bước, có khuôn cảnh để chép và máy soát lỗi tay. Dùng cho MỌI nhân vật mới, cảnh có người đi, chào, vẫy, chỉ, viết, cầm giấy, ngồi bàn, đoàn đông người. Đọc kèm luat-kenh và giu-dung-lich-su; bản đồ thì thêm ban-do.
---

# Nhân vật nét mới

Mục tiêu: cảnh bạn làm ra phải **bằng hoặc hơn** các ảnh mẫu trong `anh/`. Mở xem trước khi vẽ: `anh/khuon-canh.jpg` (cảnh khuôn chạy ra), `anh/the-tay.jpg`, `anh/nen.jpg`, `anh/di-bo.jpg`, `anh/chuyen-tay.jpg`, `anh/khung-song-cam.jpg`, `anh/dung-nguoi.jpg`.

Khung đã lo sẵn xương, khớp, thở, chớp mắt, hướng bàn tay. **Bạn chỉ đạo diễn: đặt người, chọn tâm trạng, chọn thế tay, chọn nền. Không tự vẽ tay, mặt, chân bằng path.** Mọi lần tự vẽ đều bị chủ kênh chê. Đồ vật, nhà cửa chưa có trong `nen.js` thì được vẽ thêm bằng path, cùng nét.

## Làm theo thứ tự này

1. **Chép khuôn.** Chép `khuon/canh-mau.html` thành `khuon/<cảnh>.html`. Chỉ sửa thẻ nạp nhân vật mới và phần nằm giữa hai vạch `CẢNH` và `KHUNG CHẠY`. Để ngoài thư mục `khuon/` thì sửa `../` ở các thẻ `src`. Khuôn có bốn cảnh chạy được: đi ngang, gặp nhau và vẫy, trò chuyện có chỉ tay, đêm ngồi viết. Phải thay hết lời phụ đề, hành động và nền của khuôn bằng nội dung của bạn.
2. **Viết một câu cho mỗi cảnh:** "Người xem thấy [ai] làm [gì] ở [đâu], hiểu ra [ý]". Không viết được thì cảnh chưa có hành động.
3. **Chọn người.** Người vô danh (lính, sinh viên): `SINH_VIEN[0..3]`; đầu trần cận cảnh thì chọn số 1 hoặc 3 vì tóc bồng hơn. Lính ở chiến trường: `LINH_TRAN[0..3]` (da sạm, áo bạc lấm bùn, mũ cài lá). Không dùng `NV_THAC` vì đó là liệt sĩ có thật. Người mới: nam chép `khuon/nhan-vat-mau.js`, nữ chép `khuon/nhan-vat-nu-mau.js`, thành `nguoi/<tên>.js`; đổi tên biến, tóc, hàm, mày, áo, rồi thêm thẻ `<script>` trong cảnh. Nữ phải có tóc buông (`tocTruoc`), nếu không tóc trông như mũ úp. Người thật thì tra ảnh tư liệu và ghi nguồn đầu tệp.
4. **Dựng cảnh.** Tay: gọi thế có tên bằng `DN.tay`. Nền: `NEN.langQue`, `NEN.rung`, `NEN.chienTruong`, `NEN.phongDem`, `NEN.thuVien`, hoặc ghép từ đồ rời. Mọi công thức ở `tham-so.md`. Lấy đúng ở đó rồi chỉnh nhẹ, đừng đoán toạ độ từ đầu.
5. **Máy soát:** `python3 cong-cu/xem.py khuon/<cảnh>.html --soat`. Phải ra `LỖI: 0`. Hiện `TRANG HỎNG` là lỗi code, sửa đúng dòng nó chỉ (hay gặp nhất: khai lại tên đã có trong khuôn). Cảnh báo thì sửa, hoặc giải thích được vì sao để vậy.
6. **Mắt soát:** chụp, MỞ ẢNH RA XEM, đối chiếu mục "Tự chấm". Sửa rồi soát lại từ bước 5.
   - cả đoạn: `python3 cong-cu/xem.py khuon/<cảnh>.html bang.png --bang 18`
   - từng đoạn tay chuyển động: `python3 cong-cu/xem.py khuon/<cảnh>.html tay.png --bang 12 --tu 2.6 --den 3.4`
   - đủ cỡ, mỗi cảnh ít nhất một khung: `python3 cong-cu/xem.py khuon/<cảnh>.html khung.png --khung 3.2`
7. **Báo cáo** kèm ảnh. Động tác chưa có trong `tham-so.md` thì quay đoạn ngắn cho chủ kênh duyệt trước, chưa đưa vào tập.

## Luật cứng

**Tay** (chỗ hay bị chê nhất)
- Đổi thế tay luôn dùng `KS.dua(từ, đến, u)`, `u` chạy đều 0..1 trong 0,6 tới 0,8 giây. Không trộn x, y; không bọc `u` bằng hàm êm.
- Không ghi `lan`. Khung tự chọn mặt bàn tay theo hướng. Ghi tay thì dễ bị vặn ngược.
- Tay chạm vật phải chạm thật: dùng `cham`. Bút chạm giấy, ngón trỏ chạm điểm chỉ, lòng tay đặt lên bàn.
- Với không tới thì dời người lại gần, không kéo dài tay.
- Hai tay không làm giống hệt nhau như gương. Tay rảnh thì để buông (bỏ trống `tayT` / `tayP`).
- Chào luôn bằng tay phải của nhân vật, tức `tayT` (phía trái hình).
- Khi giơ và hạ tay cao, cánh tay quét ngang sang bên. Chừa khoảng trống bên đó, hoặc cắt cảnh trước khi hạ tay.

**Đi**
- Chỉ dùng `KS.di`, không tự vẽ bước. Đi ngang phải có `than` khoảng 0,7 và `quay` cùng dấu với `huong`.
- Mặt đất trôi, hoặc người tiến, đúng `DN.vanToc(k)` px mỗi giây. Sai là bàn chân trượt.
- `KS.di` đã đúng các điều chủ kênh duyệt: chân và tay gần nằm trên, tay xa sau thân, tay duỗi gần thẳng đánh từ vai, lòng bàn tay úp vào đùi, ngón cái hướng về trước. Đừng ghi đè `tayT` / `tayP` khi đi, trừ tay đang ôm đồ.

**Người trong cảnh**
- Đứng hay đi thì có đủ chân, bàn chân trên mặt đất, có bóng chân (`DN.nguyenNguoi` lo cả ba). Chỉ cắt nửa người khi có bàn che thật.
- Ngồi bàn: người, rồi bàn và giấy, rồi `DN.trenBan(tay)`. Cầm tờ giấy hay bảng: `DN.camGiay`, không để cẳng tay đè lên mặt giấy.
- Đông người: hàng xa vẽ trước và nhỏ hơn, xếp so le, mỗi người lệch `t` và khác mặt, khác áo. Không ai bị che mất mặt.
- Luôn truyền `t`. Không có `t` thì người đứng đơ.

**Nét**
- Giữ `KS.phang = true`: màu trơn, viền mực, không bóng loáng. Người và nền cùng mức chi tiết.
- Mọi cảnh phải có nền thật: trời hoặc tường, một lớp xa, một lớp gần, mặt đất. Không để mảng màu trống sau lưng người. Dùng `nen.js` thì đã đủ các lớp.
- Người và cảnh phải cùng hoàn cảnh: lính mới nhập ngũ mặc áo mới; lính ở chiến trường dùng `LINH_TRAN` hoặc `LT.damSuong(NV)`. Chiến tranh kể bằng nắng, bùn, khói xa, cây cháy, hố bom. Không máu, không vết thương, không người đang cháy.
- Nền dùng màu thật, trầm và đủ màu. Không loè loẹt, không phủ một tông nâu hay xám lên cả cảnh.
- Phụ đề tối đa hai dòng, mỗi dòng không quá 26 chữ cái.
- Tâm trạng nhẹ là chính: `binh`, `am`, `thuong`, `vui`. `vung` và `kien` có nhíu mày: hợp lúc chào, lên đường; dùng khi trò chuyện trông như đang giận. `het` và `cuoi` chỉ dùng đúng lúc cao trào. Không vẽ ký hiệu kiểu emoji (giọt mồ hôi, gân giận, dấu hỏi).
- Hình chỉ phụ thuộc `t`: không `Math.random`, không `Date`, không biến nhớ giữa các khung.
- Theo `luat-kenh`: không chữ Hán, không máu, không rung màn hình, không súng chĩa vào người, phụ đề vàng trong dải Y 1200 tới 1550.

## Diễn cho sống

Một hành động đi theo thứ tự: mắt liếc trước 0,1 tới 0,2 giây, rồi đầu quay, rồi vai và tay, cuối cùng mới đổi tâm trạng.

- Mỗi 1,5 tới 2,5 giây có một thay đổi nhỏ: liếc, quay đầu, đổi nét mặt, chuyển tay. Không đổi mọi thứ cùng một lúc.
- `KS.dien([[0, 'binh'], [1.6, 'vung', .6]], t)` cho nét mặt; `key(t, [[giây, giá trị, thời gian]])` trong khuôn cho `quay`, `cui`, `nhin`, `nga`.
- Mỗi cảnh dài 3 tới 5 giây (`dai`); tổng các `dai` là độ dài đoạn.
- Hai người nói chuyện thì quay và nhìn vào nhau. Người nghe cũng phải có phản ứng.
- Cỡ người: cận cảnh `k` 1,6 tới 2; toàn thân 1 tới 1,25; phía sau 0,55 tới 0,75.

| Muốn diễn | Dùng |
|---|---|
| mỉm cười | `am` (không phải `vui`, `vui` là cười há miệng) |
| nhớ nhà, thương | `thuong`, đầu hơi ngẩng, liếc xa |
| nghiêm, lên đường, chào | `vung` |
| chỉ đường, kể chuyện | `binh` rồi `am` |
| nghe tin buồn | `lo` rồi `dauxot`, đầu cúi |
| bất ngờ | `to` (nhẹ), `ngac` (mạnh) trong 0,3 giây rồi đổi |
| tính toán, nghi ngờ | `ngam`. Đừng dùng cho nhớ nhung vì có nhíu mày |

## Tự chấm trước khi báo xong

Nhìn ảnh và trả lời từng câu. Một câu "không" là chưa xong.

1. Che phụ đề đi, có hiểu cảnh đang kể gì không?
2. Mỗi bàn tay: đủ ngón, đúng chiều, ngón cái đúng phía, không lòi khỏi tay áo?
3. Tay có chạm thật vào đồ đang cầm, đang chỉ, đang viết không?
4. Nền có đủ lớp xa, lớp gần, mặt đất, đúng nơi chốn và thời của câu chuyện? Có mảng nào trống trơn không?
5. Khi đi: chân nào gần thì nằm trên, hai mũi giày cùng hướng, bàn chân không trượt?
6. Có tay, đồ vật hay chữ nào che mặt ai không? Phụ đề có đè lên giấy, tay, chân không?
7. Bảng khung: khung nào cũng khác khung trước, không khung nào tay co rúm hay bật?
8. Đặt cạnh ảnh mẫu trong `anh/`: có thua về độ sạch, độ sống, màu sắc không?

## Chưa làm được, đừng cố

- Chạy: dùng `NB.chay` (bản mới 23/12/2026, chủ kênh chưa duyệt riêng, gửi đoạn ngắn trước). Bế trẻ: chỉ dùng `NB.be`.
- Đi rồi dừng lại trong một cảnh, ngồi xổm, quỳ, cưỡi ngựa, quay lưng, nhìn nghiêng hẳn 90 độ, chống cằm. Cách xử lý: cắt sang cảnh khác, che bằng tiền cảnh, hoặc hỏi chủ kênh trước khi thêm vào khung.
- `NV_NHAN_S` (người dẫn Nhân) chưa khai `quan`, `giay`, nên chỉ đứng hoặc ngồi.
- Hitler, Trần Phú và `nguoi/nhan.js` là nét vẽ tay cũ, đọc `net-cu.md`.

Đừng sửa `khung-song.js` và `ban-tay.js` khi đang làm một tập. Thấy khung sai thì ghi lại tham số và khung giây, báo chủ kênh.

## Tệp

| Tệp | Dùng để |
|---|---|
| `khuon/canh-mau.html` | Khuôn cảnh, chép để bắt đầu |
| `khuon/nhan-vat-mau.js`, `khuon/nhan-vat-nu-mau.js` | Khuôn nhân vật nam, nữ, có chú thích từng mục |
| `nen.js` (`NEN`) | Nền trọn cảnh và đồ vật dựng sẵn |
| `tham-so.md` | Mọi tham số, bản đồ toạ độ, công thức tay đã kiểm |
| `cong-cu/xem.py`, `soat.js` | Chụp bảng khung, máy soát lỗi. Cần Python 3, Edge hoặc Chrome, và thư mục `../ve-nhan-vat/cong-cu` bên cạnh. Chạy lệnh từ thư mục skill này |
| `khung-song.js` (`KS`), `ban-tay.js` (`BT`), `dung-nguoi.js` (`DN`) | Khung xương, bàn tay, đặt người vào cảnh |
| `nguoi/thac.js`, `nhu-anh.js`, `nhan-song.js`, `sinh-vien.js` | Nhân vật có sẵn: thanh niên và bộ đội, nữ sinh, người dẫn Nhân, bốn mặt cho cảnh đông |
| `vi-du/` | Bảng soi: `the-tay`, `nen-bang`, `di-bo-bang`, `chuyen-tay-bang`, `dung-nguoi`, `khung-song-bang.html?b=cam\|quay\|dang\|tay&ai=thac\|nhu_anh`, cảnh hoàn chỉnh `canh-thac.html` |
| `nguoi/linh-tran.js` (`LT`, `LINH_TRAN`) | Biến một nhân vật thành lính qua chiến trận, chủ kênh duyệt 22/12/2026. Ảnh `anh/linh-tran.jpg`, cảnh mẫu `vi-du/linh-tran-canh.html` |
| `nguoi/nam-bo.js` (`NB`) | Áo bà ba, khăn rằn, thân trẻ em, bế con, trao vật, chạy, chèo xuồng, nửa người. Ảnh `anh/nam-bo.jpg`. Cách dùng: mục "Nam Bộ" trong `tham-so.md` |
| `nen-nam-bo.js` (`NNB`) | Bến sông, nhà vách ván, bếp củi, đồng sen, rừng đêm mưa, võng, xuồng, khung ảnh. Ảnh `anh/nen-nam-bo.jpg` |
| `nguoi/luoc-nga.js` | Mẫu nhân vật Nam Bộ: đàn ông có thẹo, bé gái tám tuổi, cô gái, bà cụ, bà con đứng xem |
| `net-cu.md` | Cách vẽ tay cũ |
