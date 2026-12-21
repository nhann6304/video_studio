---
name: luat-kenh
ten: Luật hình của kênh
description: Luật bắt buộc khi vẽ hoặc sửa hình bất kỳ cảnh nào (bản đồ, chữ, cờ, chuyển cảnh, vùng an toàn Short).
luon-dung: true
---

# Luật hình của kênh

Tóm từ mục 0.1 và mục 1 của `banlichsu_prompt.md` (nguồn: `D:\ban-lich-su\_chung\GHI-NHO.md`).

## Khung và phong cách
- Short dọc 9:16, 1080×1920. Hoạt hình 2D vector phẳng, nét viền tối dày. Không 3D, không tả thực, không anime.
- Các tập gần đây: màu tự nhiên, không tông đỏ, ít chữ trên hình.
- Phụ đề vàng, cả câu, căn giữa ngang. Lời trích của Bác: chữ nghiêng màu kem, có nhãn nguồn.
- Vùng an toàn Short: phụ đề trong dải Y 1200–1550; chừa 450 px dưới đáy và 150 px mép phải cho nút của ứng dụng.

## Bản đồ
- Khung nào có bờ biển Việt Nam phải ghi tiếng Việt "Quần đảo Hoàng Sa", "Quần đảo Trường Sa", "Biển Đông" và các đảo Phú Quốc, Côn Đảo, Bạch Long Vĩ, Lý Sơn, Phú Quý, Cồn Cỏ.
- Không dùng tên tiếng Anh, tiếng Trung; không vẽ đường yêu sách; không tô màu phe lên các đảo.
- Hoàng Sa, Trường Sa vẽ đủ đảo, to rõ, có nhãn "(VIỆT NAM)" ngay dưới tên quần đảo; không cần khung đỏ khoanh nữa (chủ kênh, 21/12/2026). Ảnh nền có khung đỏ in sẵn thì phủ màu biển che đi (xem `daoVN()` trong `tap/tran-phu/canh.js`).
- Sa bàn: mỗi phe một màu cố định có chú giải; mỗi lần chỉ di chuyển 1 đạo quân; chỉ ghi địa danh được nhắc tới.

## Chữ, cờ, chuyển động
- Không có chữ Hán ở bất cứ đâu. Truyền thuyết thì gắn nhãn "Truyền thuyết".
- Cờ gắn vào cán, bay phía sau và cao hơn đầu. Cấm cờ đỏ sao vàng trong video cổ đại, cấm cờ vàng ba sọc đỏ.
- Không khung nào đứng yên quá 2–3 giây. Chuyển cảnh bằng fade hoặc crossfade, không cắt cụt.
- Không máu, không rung màn hình. Bàn tay chạm thật vào vật đang cầm.
- Không vẽ súng chĩa vào người (nhất là đầu, mặt), không vẽ người đang cháy. Từ bạo lực trong lời đọc che bằng tiếng bíp nhẹ, xem mục 8.1 của `banlichsu_prompt.md`.
