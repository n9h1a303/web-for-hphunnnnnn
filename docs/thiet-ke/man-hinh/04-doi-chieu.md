# MH-04 Văn bản và sân khấu

Tệp: `doi-chieu.html`, `trang-con.css`, `doi-chieu.js`, `man-dien.js`. Yêu cầu: YC-05, YC-06. Mockup: [MH-04](../../mockup/MH-04.md).

## Ý tưởng

Trang quan trọng nhất về lập luận. Bên trái là tờ kịch bản đứng yên, bên phải là chính đoạn ấy đang diễn. Người đọc nhìn qua nhìn lại và tự thấy chỗ khác nhau.

## Bố cục

- `.dc-dau`: đầu trang là giấy, vì trang này bắt đầu từ văn bản. Tên trang Cousine 700 cỡ `clamp(2.3rem, 6.6vw, 6.4rem)`, chữ “và” đỏ `#a6342b` nét thường. Thanh trên dùng chữ mực cho tới khi có nền.
- `.vo-chon`: hai thẻ, thẻ đang chọn màu `#14100e` nối liền với phần sân khấu bên dưới.
- `#vo-coi-nho` và `#vo-toi-chung-ta`: mỗi khối có `.vo-dau` (tên lớp kịch, một câu dẫn) và ba `.doan`.
- `.doan`: giấy 0,78 phần, sân khấu 1,22 phần.
  - Trái, `.kep`: dính ở đỉnh khi cuộn. Tên đoạn đỏ, người nói ở giữa, lời hoặc chỉ dẫn, rồi `.doc-xem` nói người đọc hình dung gì khi chỉ có giấy.
  - Phải, `.dien-san`: khung diễn, chú thích, tiêu đề Literata, ba mục: Không gian và vị trí nhân vật, Ánh sáng và âm thanh, Ý nghĩa của sự chuyển mã. Tên mục màu đồng.
- Cuối trang: `.ghi` nói cảnh là minh họa và nguồn; `.ghi-di` dẫn sang Thử sức và Triển lãm.

Sáu đoạn: `coi-nho-1` đến `coi-nho-3`, `toi-chung-ta-1` đến `toi-chung-ta-3`. Mã đoạn vừa là `id` của khối, vừa là mã cảnh trong `kich`, vừa là tên ảnh.

Từ 860 px trở xuống: một cột, giấy trước sân khấu sau, giấy không dính, khung diễn chạm hai mép màn hình.

## Hành vi

- Chọn vở thì đổi khối, ghi `?vo=` lên địa chỉ mà không thêm vào lịch sử, có chuyển cảnh View Transition nếu trình duyệt hỗ trợ.
- Mở bằng `#toi-chung-ta-2` thì chọn đúng vở rồi cuộn tới đoạn.
- Khung diễn theo mô tả ở [03-vo.md](03-vo.md).

Nội dung ở trang này nằm sẵn trong HTML. Sửa lời ở đây thì xem lại cả `kich/*.json` và mảng `MAU` trong `thu-suc.js`, vì ba nơi cùng nói về sáu đoạn.

## Câu chữ

> Khi đọc trên trang giấy
> Không gian và vị trí nhân vật
> Tự tìm khác biệt trong sáu đoạn này
> Thử đổi ánh sáng trong cảnh 3D
