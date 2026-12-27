# MH-01 Trang chủ

Tệp: `index.html`, `trang-chu.css`, `trang-chu.js`, `chu-vang.js`, `3d/chu.json`. Yêu cầu: YC-01, YC-02. Mockup: [MH-01](../../mockup/MH-01.md).

## Ý tưởng

Người xem đang ngồi trong rạp. Cuộn là kéo màn. Buổi diễn đi từ bản thảo trên bàn viết, qua cánh cửa của *Người trong cõi nhớ*, tới phòng họp của *Tôi và chúng ta*, rồi rèm khép và tờ chương trình hiện ra. Mỗi chặng có phông, chỗ đặt chữ và kiểu chuyển động của riêng nó.

## Khung

`#san` là canvas 3D cố định phía sau. `main` nằm trên, không nhận chuột trừ đường dẫn và nút. Mỗi màn là một khối cao, bên trong có `.dinh` dính lấy màn hình (100svh), các nhịp chữ `.nhip` đặt tuyệt đối trong đó.

| Màn | Cao | Cảnh 3D | Ảnh dự phòng |
|---|---|---|---|
| `#mo-man` | 190vh | Rèm nhung đỏ trước bàn viết | `images/canh-rem.webp` |
| `#van-ban` | 440vh | Bàn viết, đèn, giấy rơi | `images/canh-ban.webp` |
| `#coi-nho` | 500vh | Cánh cửa mở vào căn phòng | `images/canh-cua.webp` |
| `#chung-ta` | 500vh | Phòng họp và bánh răng | `images/canh-hop.webp` |
| `#ket` | 210vh | Rèm khép lại | |

Tiến trình của một màn bằng 0 khi mép trên của nó tới giữa màn hình, bằng 1 khi mép dưới tới giữa màn hình. Vị trí cuộn được làm mượt theo `1 - exp(-7·dt)` trước khi dùng. Chữ và 3D nhận cùng một con số, nên cuộn ngược thì mọi thứ lùi lại đúng như cũ.

`kichBan()` đổi tiến trình thành lệnh cho 3D: `canh` (cảnh nào), `p` (máy quay ở đâu), `mo` (rèm mở bao nhiêu), `toi` (độ sáng), `loa` (lóe sáng lúc đi qua cửa), `moi` (ánh nắng trong phòng họp, đổi ở khoảng 0,43 đến 0,55).

## Mở màn

- Lớp `.toi-rem` làm rèm tối bớt để chữ nổi. Chữ nằm ở lớp `#chu` phía trước, nét căng, **không in vào vải**.
- Hình chữ lấy từ `3d/chu.json`: bản `a` cho màn ngang, bản `m` cho màn dọc (rộng/cao dưới 0,98). Dòng “Từ văn bản văn học đến kịch sân khấu” là một phần của hình.
- Tô vàng theo bảy mốc: 0 `#fff6dc`, 0,3 `#f7dda2`, 0,46 `#d9a552`, 0,56 `#ffeec4`, 0,78 `#e9bd70`, 0,9 `#cf9647`, 1 `#f3d190`.
- Khi mở trang, từng chữ được viết ra, cách nhau 85 ms, mỗi chữ 950 ms. Nét lượn mất 1,5 giây. Từ giây thứ ba, cứ 7 giây có một vệt sáng quét qua trong 2 giây. Các đốm `.sao` nhấp nháy ở vài đầu nét, phải thấy được trên cả Chrome lẫn Safari. Rê chuột thì vệt sáng đi theo.
- Viết xong thì chữ thành một ảnh thường (`img` trong `.vang`), chỉ vệt sáng còn là canvas. Trước đây chữ nằm trên canvas và mất hẳn khi iPhone khởi động lại phần đồ họa.
- Chữ chiếm phần còn trống giữa thanh trên và `.chan`: rộng tối đa 86% (dọc 94%), không quá 1280 × 640 px (dọc 720 × 900).
- `.chan` có ba cột: đề tài, nút `#mo`, hai vở. Dưới 760 px và màn dọc thì xếp dọc, nút xuống cuối.
- Bấm nút thì trang tự cuộn tới 16% của màn bàn viết.
- Khi cuộn, chữ trôi lên 14vh và mờ đi trong khoảng tiến trình 0,30 đến 0,52, cùng lúc rèm mở.

## Các nhịp chữ

| Nhịp | Hiện | Chỗ đặt, màn ngang | Chữ | Vào | Ra |
|---|---|---|---|---|---|
| `#vb1` | 0,15 – 0,38 | phải 5vw, trên 25%, rộng 43vw | Cousine 700, `clamp(1.7rem, 3.1vw, 3.1rem)` | Gõ từng ký tự, có con trỏ | Tắt dần |
| `#vb2` | 0,41 – 0,63 | trái 5vw, trên 29%, rộng 38vw | Cousine 400, tới 1,28 rem | Gõ | Tắt dần |
| `#vb3` | 0,66 – 0,885 | giữa, cách đáy 8vh | Cousine 700, tới 1,7 rem | Gõ, rồi đường dẫn hiện | Tắt dần |
| `#cn1` | 0,12 – 0,45 | trái 6vw, trên 20%, ba dòng thụt 0 / 1,05 / 0,32 em | Imbue 260, `clamp(3.2rem, 7.6vw, 7.8rem)`; dòng ba màu `#f0c98a` | Từ mờ thành rõ, từng dòng, thu từ 1,06 về 1 | Phồng 1,05 và nhòe |
| `#cn2` | 0,69 – 0,915 | hết bề ngang, sát đáy, nền tối dần | Imbue 320, `clamp(2.1rem, 4.3vw, 4.6rem)` | Từ mờ thành rõ, từng từ | Tắt dần |
| `#ct1` | 0,11 – 0,31 | hết bề ngang, cách đáy 9vh | Anton, `clamp(4rem, 15.6vw, 17rem)`; trái `#f1e7d2`, phải `#e2382c` | Hai nửa lao vào từ -70vw và 80vw, dội lại 1,4vw | Lao ngược ra |
| `#ct2` | 0,34 – 0,60 | hai bảng ở hai mép, cách đáy 24vh; dải chữ ở đáy | Tiêu đề Anton, chữ Hanken Grotesk | Trái vào trước, dải đáy, rồi phải | Trượt ra |
| `#ct3` | 0,625 – 0,90 | trái 4vw, giữa chiều cao | Anton, `clamp(2rem, 4.5vw, 4.7rem)` | Từng dòng dập vào từ hai bên theo 9 nấc | Tắt dần |

Phần ra luôn nằm trong 0,035 cuối của nhịp. Nhịp nào hiện chỉ phụ thuộc vào vị trí cuộn, không phụ thuộc đã cuộn qua hay chưa.

Ý nghĩa của ba kiểu hiện: bản thảo thì gõ, ký ức thì từ mờ thành rõ, xung đột thì va đập. Đừng dùng lẫn.

## Chương trình

Sau khi rèm khép, nền đỏ tối `#160406` hiện dần lên trên rèm, không có đường ranh. Khối rộng tối đa 1120 px. Mỗi mục `.tiet` là một đường dẫn chiếm cả hàng: tên trang bên trái, dấu chấm dẫn, việc làm in nghiêng bên phải, một câu mô tả bên dưới. Rê chuột thì dải đỏ `#6a141a` trải ra từ giữa trong 0,5 giây. Lần đầu cuộn tới, các mục mở ngang từ giữa, lệch nhau 0,12 giây.

Sáu mục theo thứ tự: Tủ kịch bản, Văn bản và sân khấu, Tự đối chiếu và thử sức, Triển lãm tiếp nhận, Chuyên đề và tư liệu, Phản hồi độc giả.

## Theo cỡ màn hình

| Cỡ | Khác gì |
|---|---|
| Dọc (rộng/cao ≤ 98/100) | Mọi nhịp xuống đáy trên nền tối dần, cảnh 3D ở nửa trên. Máy quay có bảng riêng. `#ct1` xếp ba tầng. Hai bảng của `#ct2` nằm cạnh nhau, dải chữ dưới |
| Dọc, rộng ≥ 700 px | Chữ đọc 1,2 đến 1,3 rem |
| Dọc, cao ≤ 600 px | Giảm đệm và cỡ chữ |
| Nằm ngang, cao ≤ 520 px | Cỡ chữ tính theo `vh`, chữ giữ một bên |
| ≤ 860 px | Chương trình bỏ dấu chấm dẫn, chữ nghiêng lên trên tên |

Số nhịp, thứ tự và khoảng hiện giống nhau ở mọi máy.

Khi điện thoại thu thanh địa chỉ, màn hình cao thêm một đoạn: cảnh 3D giãn theo, còn `.dinh` thì không. Lớp `#day` ghim ở đáy lấp đoạn ấy bằng đúng màu nền của nhịp đang hiện, lấy từ biến `--day` khai trong `trang-chu.css`. Vị trí của nó do `trang-chu.js` đo, vì các máy tính `svh` và `lvh` không giống nhau. **Thêm nhịp có nền tối sát đáy thì phải khai `--day`**, nếu không sẽ lộ một dải sáng dưới chữ.

## Trạng thái khác

- **Tải lại trang:** luôn về mở màn, rèm đóng. Từ trang khác bấm quay lại thì giữ chỗ đang xem.
- **Vào giữa buổi diễn khi cảnh chưa dựng xong:** canvas `#che` chiếu cuộn ảnh của buổi diễn, chạy theo tay cuộn, không đứng hình và không để màn đen. Cảnh đang xem được dựng trước các cảnh khác; dựng xong thì `#che` mờ đi.
- **Đang tải 3D:** canvas hiện ảnh rèm chụp cùng góc (`images/man-ngang.webp`, `images/man-doc.webp`), nên không thấy nháy.
- **Không có chip đồ họa:** `3d/phim.js` chiếu 128 ảnh cho mỗi chiều màn hình, trong `images/cuon`, vẫn theo tay cuộn.
- **Ảnh cũng không tải được:** gắn lớp `khong-3d`, mỗi màn dùng ảnh dự phòng ở bảng trên.
- **Tắt chuyển động:** chữ không trôi, `#ct1` và `#ct3` chỉ mờ hiện. Gõ chữ và mờ thành rõ vẫn giữ.
- **Kiểm tra máy thật:** thêm `?do=1` để hiện bảng số; `?muc=cao`, `vua`, `dt`, `nhe` hoặc `phim` để ép mức; `?tho=0` để vẽ ở luồng chính.

## Câu chữ

> Cuộn để mở màn
> Từ trang bản thảo lặng im đến “mã nguồn” sân khấu
> Màn khép, đèn khán phòng bật sáng.
> Xem lại từ đầu
