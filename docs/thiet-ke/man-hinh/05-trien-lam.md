# MH-05 Triển lãm tiếp nhận

Tệp: `trien-lam.html`, `trang-con.css`, `trien-lam.js`, `3d/san-khau.js`. Yêu cầu: YC-07. Mockup: [MH-05](../../mockup/MH-05.md).

## Ý tưởng

Người xem đứng ở bàn điều khiển đèn. Câu thoại giữ nguyên, chỉ ánh sáng đổi, để thấy ánh sáng cũng kể chuyện.

## Phần một: bàn đèn

`.lab` cao một màn hình, ít nhất 640 px. `#lab` là cảnh 3D phía sau. `#cau` là câu thoại lớn ở đáy, dưới nó là `.ban-den` ba cột: chọn câu, ba tấm kính màu, lời giải thích `#nhan` và `#tieng`.

| Câu thoại | Cảnh 3D | Phông |
|---|---|---|
| Người trong cõi nhớ | Căn phòng sau cánh cửa | Imbue 320, `clamp(2.2rem, 5vw, 5.2rem)` |
| Tôi và chúng ta | Phòng họp | Anton in hoa, `clamp(1.5rem, 3.3vw, 3.5rem)` |

| Kính | Giá trị | Màu nhân lên hình | Pha đèn lạnh / nắng của phòng họp |
|---|---|---|---|
| Vàng ấm | `am` | 1,08 · 0,98 · 0,84 | 0,28 / 1 |
| Xanh trầm | `trang-nghiem` | 0,26 · 0,54 · 1,22 | 1 / 0,04 |
| Đỏ tương phản | `kich-tinh` | 1,35 · 0,30 · 0,22 | 0,55 / 0,8 |

- Đổi ánh sáng: màu trôi dần trong khoảng một giây, không nháy. Ở phòng họp, màu xanh làm bánh răng dừng, hai màu kia cho quay.
- Đổi câu: sân khấu tối đi, 650 ms sau đổi cảnh và câu, rồi sáng lại.
- Máy quay đứng yên. Vị trí nằm trong biến `duong` của `trien-lam.js`.
- Cuộn khỏi phần này thì 3D nghỉ.

Cả hai nhóm chọn là ô radio thật, dùng được bằng phím mũi tên. Lời giải thích được trình đọc màn hình đọc lên khi đổi.

Từ 860 px trở xuống: cảnh cao 62svh, bàn đèn xếp một cột bên dưới.

**Không có 3D:** hiện ảnh `images/canh-phong.webp` hoặc `images/canh-hop.webp`, phủ màu theo kính đang chọn. Bàn đèn vẫn dùng được.

## Phần hai: hai thế hệ khán giả

Nền `.hai-thoi` chia đôi dọc: trái nâu `#2a1710`, phải giấy `#e9e3d6`. Mỗi cặp câu nằm hai bên đường chia, trái canh phải, phải canh trái. Nhãn đỏ `--do` nằm trên đường chia. Khi cuộn tới, bên trái trượt vào từ trái 5vw, bên phải từ phải 5vw, theo tay cuộn. Trình duyệt không hỗ trợ thì đứng yên. Điện thoại vẫn giữ hai cột.

Kết bằng một câu hỏi và đường dẫn sang phản hồi.

## Câu chữ

> Luồng sáng vàng ấm dịu làm nổi bật chất thơ, sự bao dung và nỗi khắc khoải về tình người.
> Ánh sáng xanh trầm khắc sâu chiều sâu triết lý và tính phản tư, buộc khán giả đối diện trực tiếp với câu hỏi về thời gian.
> Sắc đỏ trầm tương phản mạnh đẩy cao nhịp kịch tính, hợp với trường đoạn tranh luận nảy lửa trong Tôi và chúng ta.
> Còn bạn, bạn mang gì vào rạp?
