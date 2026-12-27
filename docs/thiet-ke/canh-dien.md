# Thiết kế chi tiết: cảnh diễn

Một cảnh là dữ liệu JSON. `3d/dien.js` đọc dữ liệu ấy và vẽ sân khấu ở giây bất kỳ. Mọi thứ, kể cả bước chân và cái chớp mắt, đều là hàm của thời gian, nên tua tới tua lui luôn ra cùng một hình. **Đừng thêm thứ gì phụ thuộc vào khung hình trước.**

## Một vở

Có sẵn trong `kich/<mã>.json`, mục lục ở `kich/muc-luc.json`. Vở thêm hoặc sửa trên web nằm trong cơ sở dữ liệu, cùng dạng.

| Trường | Ý nghĩa |
|---|---|
| `id` | Mã trên đường dẫn: chữ thường, số, gạch nối, 2 đến 60 ký tự |
| `ten`, `nam`, `tomTat`, `cau` | Tên, năm, tóm tắt, câu tiêu biểu (không kèm ngoặc kép) |
| `boi` | Bối cảnh: `hop` hoặc `coi` |
| `canh` | Mảng cảnh, tối đa 12 |
| `trailer` | Một cảnh đặc biệt cho trích diễn; thiếu thì mượn cảnh đầu |
| `thuTu`, `an`, `anhBia` | Thứ tự, đang ẩn, ảnh bìa |
| `doiChieu` | Chỉ trong mục lục: vở có phần ở trang Đối chiếu và có đoạn phim |

## Một cảnh

| Trường | Dạng | Ý nghĩa |
|---|---|---|
| `id`, `ten`, `giay` | | Mã, tên, thời lượng 4 đến 180 giây |
| `nguoi` | `[{ai, ten, buoc, net}]` | Tối đa 8 người. `ai` là tên tệp nhân vật |
| `den` | `[{tu, toi hoặc theo, cao, goc, mau, luc, khoi}]` | Tối đa 5 đèn. `theo` bám nhân vật |
| `nen` | màu | Ánh sáng nền |
| `voan`, `voanMau` | 0 đến 1, màu | Độ đục của màn voan, chỉ ở `coi` |
| `toi` | 0 đến 1 | Độ sáng cả sân khấu, dùng để mở và tắt đèn |
| `denBan`, `suong` | số | Đèn đạo cụ, độ dày của luồng sáng |
| `may` | `[{t, tu, den, nhin hoặc theo, nhin2, cao, lech, f, f2, dai}]` | Các cú máy. Máy đi từ `tu` tới `den`, tiêu cự từ `f` tới `f2` |
| `loi` | `[[từ, đến, người nói, câu]]` | Phụ đề. Môi nhân vật cử động theo câu này |
| `ghi` | `[[giây, chữ]]` | Mốc dưới khung hình |
| `tieng` | `[[giây, loại, dài]]` | Âm thanh |
| `trich` | `{nguoi, thoai, chi}` | Đoạn kịch bản bên trang giấy |
| `yNghia` | chữ | Ý nghĩa khi lên sân khấu |
| `man`, `chu`, `kieu` | | Chỉ cho trích diễn: rèm 0 đến 1, chữ lớn `[[từ, đến, dòng một, dòng hai]]`, `"trailer"` |
| `soan` | | Biểu mẫu gốc của cảnh soạn trên web |

Giá trị đổi theo thời gian viết thành `[[giây, giá trị], …]`, ở giữa thì chuyển mượt. Viết một số hoặc một màu nếu không đổi.

## Bước của nhân vật

```json
{ "ai": "NhaVan", "ten": "Nhà văn", "buoc": [
  { "t": 0, "o": [0, -2.5, 0], "lam": "dung" },
  { "t": 2, "di": [[0, -1], [0.05, 0.4], [0, 1.9]], "lam": "dicham", "toc": 0.72, "roi": "noi2", "huong": 0 },
  { "t": 18.5, "o": [0, 1.9, 0], "lam": "dung" } ] }
```

- `o`: chỗ đứng `[x, z, hướng]`. Hướng tính bằng độ: 0 nhìn khán giả, 90 nhìn sang phải, 180 quay vào trong.
- `di`: đi qua các điểm. `toc` là mét mỗi giây. Tới nơi thì quay về `huong` và làm `roi`.
- `lam`: động tác. `nhip` nhanh chậm, `lech` lệch pha để hai người không giống hệt nhau, `dong` đứng hình.
- `nhin`: điểm cần nhìn. `cui`: cúi thêm. `net`: nét mặt.

Hai chỗ đứng liền nhau của một người phải trùng nhau, hoặc nối bằng `di`. Nhân vật không được nhảy chỗ.

## Động tác có sẵn

| Mã | Động tác | Mã | Động tác |
|---|---|---|---|
| `dung` | Đứng yên | `dung2` | Đứng, hơi chuyển mình |
| `cho` | Đứng chờ | `di` | Đi thường |
| `dicham` | Đi chậm | `divoi` | Đi vội |
| `noi` | Nói, có cử chỉ tay | `noi2` | Nói chậm, trầm |
| `tuyen` | Nói hùng hồn | `tranh` | Tranh cãi |
| `chi` | Chỉ tay | `cui` | Cúi người |
| `ngoi` | Ngồi thấp | `ngoi2` | Ngồi ghế |
| `ngoinoi` | Ngồi nói | `ngoicui` | Ngồi cúi |
| `dungday` | Đứng dậy, chạy một lần | | |

Dữ liệu ở `3d/model/nguoi/dong-tac.json` và tệp `.bin` cùng tên. Thêm động tác mới cần script Blender ngoài kho.

## Nhân vật có sẵn

| Mã | Dáng người |
|---|---|
| `HoangViet` | Nam trung niên, sơ mi sáng |
| `NhaVan` | Nam đeo kính, sơ mi be |
| `Chinh` | Nam lớn tuổi, tóc bạc, áo cán bộ |
| `Truong` | Nam trung niên, áo khoác xanh rêu |
| `LeSon` | Nam thanh niên, quần yếm công nhân |
| `NguoiMat` | Nam, quân phục xanh |
| `Bich` | Nữ trẻ, sơ mi trắng, tóc đuôi ngựa |
| `Ba` | Bà cụ, áo nâu, tóc búi |

## Bối cảnh

| Mã | Tên | Đồ đạc cần tránh khi đặt đường đi, `[x0, z0, x1, z1]` |
|---|---|---|
| `hop` | Phòng họp xí nghiệp | `[-2.6, -1.05, 1.7, 0]`, `[2.1, -2, 3.7, -1.15]`, `[-3.75, 0.2, -3.1, 0.9]` |
| `coi` | Không gian Ba Cõi (bục cao và màn voan) | `[-3.75, 0.2, -1.8, 1.55]`, `[2.7, 0.1, 3.45, 0.95]` |

Sàn dùng được: x từ -4,8 đến 4,8, z từ -3,9 đến 3. Ở `coi`, phía sau z = -0,72 cao hơn hai bậc, tổng 36 cm; màn voan ở z = -1,12; người đã khuất đứng phía sau, người sống phía trước. Ghế ở `hop`: (-1,55; -1,36), (-0,45; -1,36) sau bàn và (-3,42; 0,57) góc phòng.

## Để nhân vật trông như người

Đây là phần chủ dự án chê nhiều nhất ở bản đầu. Đừng bỏ thứ nào dưới đây.

- **Chân không trượt.** `3d/chan.js` tính trước mọi bước của cả cảnh: mỗi bàn chân hoặc nằm yên một chỗ trên sàn, hoặc đang nhấc sang chỗ kế tiếp. Quay người cũng bằng cách bước.
- **Nhìn trước, xoay sau.** Đầu quay về hướng sắp đi khoảng 0,28 giây trước thân.
- **Tay sống.** Từng ngón khép mở theo nhịp nói và theo cánh tay, cổ tay trễ hơn cánh tay.
- **Mặt sống.** Chớp mắt không đều, mắt đảo nhẹ, môi theo từng tiếng của phụ đề, lông mày nhấn ở vài chữ.
- **Không ai giống ai.** Mỗi người một pha thở, một nhịp chớp mắt.

Nét mặt dùng trong `net`: `nham` nhắm mắt, `ha` há miệng, `cuoi` cười, `chum` chúm môi, `be` bè môi, `meu` mếu, `cau` cau mày, `lo` lo lắng, `nhuong` nhướng mày. Giá trị 0 đến 1, ví dụ `"net": {"lo": 0.3}`. Hai vở hiện có chưa dùng trường này; dùng thì nên khẽ.

## Lựa chọn trong trình soạn

| Nhóm | Giá trị |
|---|---|
| Ánh sáng | `am` vàng ấm, `lanh` trắng lạnh, `xanh` xanh cõi nhớ, `mot` tối với một vệt sáng theo nhân vật |
| Máy quay | `toan` toàn cảnh, `tien` tiến chậm, `gan` gần một nhân vật, `trai`, `phai` |
| Âm thanh | `nhac` tiếng đàn thưa, `dongho` đồng hồ, `may` máy xưởng, `buocchan` bước chân |

Âm thanh do `3d/tieng.js` tạo tại chỗ, không có tệp tiếng.

## Thêm một vở vào kho

1. Dễ nhất là soạn ở trang quản lý. Không cần sửa code.
2. Muốn dàn dựng tay: chép một tệp trong `kich`, sửa, thêm dòng vào `kich/muc-luc.json`, chụp ảnh từng cảnh vào `images/dien/<mã cảnh>.webp` (960 × 540).
3. Lời thoại phải là nguyên văn có nguồn. Không tự viết lời cho nhân vật.
4. Xem đủ ba góc nhìn, tua ngược, và xem trên điện thoại.
