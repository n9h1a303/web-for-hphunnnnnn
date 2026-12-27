# MH-06 Tư liệu

Tệp: `tu-lieu.html` (mã nằm ngay trong trang), `trang-con.css`, `ho-chieu.js`. Yêu cầu: YC-08, YC-12. Mockup: [MH-06](../../mockup/MH-06.md).

## Ý tưởng

Phòng đọc của nhà hát. Đây là trang sáng duy nhất dành cho độc giả, vì người ta đến để đọc lâu. Không có 3D, không có hiệu ứng.

## Bố cục

Nền `#f3efe6`, chữ `#221d18`, Literata 1,125 rem, dòng 1,75. Lưới ba cột: cột trái ít nhất 180 px, cột chữ tối đa 44 rem, cột phải trống.

1. `.doc`: mục lục `.muc` dính bên trái, mục đang đọc màu `#9b1c22`. Bài `.luan`: tiêu đề Literata 500 cỡ `clamp(2rem, 4.1vw, 3.6rem)`, đoạn dẫn `.dan` 1,28 rem, câu trích đỏ in nghiêng.
2. `#ho-so`: dòng thời gian. Mỗi mốc là năm đỏ bên trái, sự việc bên phải, tên nguồn là đường dẫn. **Mốc nào cũng phải có nguồn.**
3. `#kho`: nền `#e5decf`. Bộ lọc `.loc`, dưới là danh sách ba cột: tên, mô tả, nhóm. Rê chuột thì cả hàng sáng lên và thụt vào 16 px.
4. `#tham-khao`: danh mục đánh số.

Từ 1000 px trở xuống: một cột, ẩn mục lục bên, danh sách hồ sơ xếp dọc.

## Hành vi

- Bấm một nhóm thì ẩn các hồ sơ khác, dòng đếm được đọc lên. Có View Transition thì dùng.
- Mục lục bên sáng theo phần nằm trên mốc 40% chiều cao màn hình.
- Cuộn tới cuối dòng thời gian (`.nb-di`) thì đóng dấu `ho-so` vào hộ chiếu, không hiện thông báo.
