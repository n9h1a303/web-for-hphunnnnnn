# MH-02 Tủ kịch bản

Tệp: `tu-kich.html`, `tu-kich.css`, `tu-kich.js`. Yêu cầu: YC-03. Mockup: [MH-02](../../mockup/MH-02.md).

## Ý tưởng

Một cái tủ, mỗi vở chiếm trọn một hàng. Rê chuột vào là hé màn: ảnh bìa thành đoạn diễn đang chạy. Không dùng lưới thẻ, vì số vở ít và mỗi vở cần được nhìn to.

## Bố cục

- `.tk-dau`: hai cột 1,4 và 1, tên trang Literata 500 cỡ `clamp(2.8rem, 8vw, 8rem)`, lời dẫn bên phải, thẳng đáy.
- `#ds` chứa các hàng `.tap`. Hàng lẻ: hình bên trái 1,5 phần, chữ bên phải 1 phần. Hàng chẵn đổi bên.
- `.tap-hinh` tỉ lệ 16:9. `.tap-chu` canh giữa theo chiều dọc: tên và năm, tóm tắt, câu tiêu biểu in nghiêng, lời mời. Cả hàng là một đường dẫn tới `vo.html?id=<mã>`.
- Nền trang `#100b09`, nền hàng `#1a1210`, các hàng cách nhau 4 px.
- Từ 860 px trở xuống: một cột, hình luôn ở trên.

## Dữ liệu

`mucLuc()` trong `man-dien.js` gộp `kich/muc-luc.json` với `/api/kich`: vở trùng mã thì lấy bản trên máy chủ, vở đang ẩn thì bỏ, rồi xếp theo `thuTu`. Ảnh bìa là `anhBia` nếu có, không thì `images/dien/<mã>-trailer.webp`.

## Hành vi

- Vở có `doiChieu` trong mục lục thì có đoạn phim `images/dien/<mã>.mp4`, tắt tiếng, lặp lại, chỉ tải khi rê chuột hoặc khi được chọn bằng bàn phím. Phim hiện lên trong 0,5 giây.
- Vở thêm từ trang quản lý không có phim, chỉ có ảnh.
- Tắt chuyển động thì không tạo phim.

## Câu chữ

> Xem trích diễn
> Chưa có vở nào trong tủ.
> Chưa tải được danh sách. Bạn kiểm tra mạng rồi mở lại trang nhé.
