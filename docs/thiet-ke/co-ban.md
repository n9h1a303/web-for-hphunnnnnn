# Thiết kế cơ bản

Tài liệu này cho biết web gồm những gì và các phần nối với nhau thế nào. Kích thước, trạng thái và câu chữ của từng màn nằm ở thiết kế chi tiết.

## Mục đích và người dùng

Web là phần ứng dụng của khóa luận về sự chuyển đổi từ văn bản văn học sang kịch sân khấu ở hai vở *Người trong cõi nhớ* và *Tôi và chúng ta*. Người xem đọc một đoạn kịch bản, thấy đoạn ấy được dựng lên sân khấu, rồi để lại phản hồi.

| Người dùng | Đến để làm gì | Màn chính |
|---|---|---|
| Độc giả, sinh viên | Xem, đối chiếu, thử sức, viết phản hồi | MH-01 đến MH-08 |
| Giảng viên, người chấm | Xem lập luận và nguồn tư liệu | MH-01, MH-04, MH-06 |
| Người quản lý web | Đọc phản hồi, thêm và sửa vở | MH-09 |

Độc giả không cần tài khoản. Người quản lý dùng một mật khẩu chung.

## Danh sách màn hình

| Mã | Tệp | Tên | Một câu mô tả | Chi tiết | Mockup |
|---|---|---|---|---|---|
| MH-01 | `index.html` | Trang chủ | Một buổi diễn chạy theo tay cuộn | [01](man-hinh/01-trang-chu.md) | [xem](../mockup/MH-01.md) |
| MH-02 | `tu-kich.html` | Tủ kịch bản | Mỗi vở một hàng, rê chuột là hé màn | [02](man-hinh/02-tu-kich.md) | [xem](../mockup/MH-02.md) |
| MH-03 | `vo.html` | Trang một vở | Trích diễn, rồi từng cảnh cạnh trang kịch | [03](man-hinh/03-vo.md) | [xem](../mockup/MH-03.md) |
| MH-04 | `doi-chieu.html` | Văn bản và sân khấu | Sáu đoạn, giấy bên trái, sân khấu bên phải | [04](man-hinh/04-doi-chieu.md) | [xem](../mockup/MH-04.md) |
| MH-05 | `trien-lam.html` | Triển lãm | Bàn đèn đổi ánh sáng trên một câu thoại | [05](man-hinh/05-trien-lam.md) | [xem](../mockup/MH-05.md) |
| MH-06 | `tu-lieu.html` | Tư liệu | Phòng đọc nền sáng | [06](man-hinh/06-tu-lieu.md) | [xem](../mockup/MH-06.md) |
| MH-07 | `thu-suc.html` | Tự đối chiếu và thử sức | Sổ nhắc vở, năm câu hỏi, hộ chiếu | [07](man-hinh/07-thu-suc.md) | [xem](../mockup/MH-07.md) |
| MH-08 | `phan-hoi.html` | Phản hồi độc giả | Chọn ghế trong khán phòng rồi viết phiếu | [08](man-hinh/08-phan-hoi.md) | [xem](../mockup/MH-08.md) |
| MH-09 | `quan-tri.html` | Quản lý | Phản hồi, tác phẩm, thống kê | [09](man-hinh/09-quan-tri.md) | [xem](../mockup/MH-09.md) |

## Đường đi giữa các màn

```
                       ┌──────────────── mục lục ở mọi trang ────────────────┐
MH-01 Trang chủ ──► MH-02 Tủ kịch bản ──► MH-03 Một vở ──► MH-08 Phản hồi ?vo=
  │  │                                      │
  │  └─ câu trích bàn viết ─► MH-06 Tư liệu └─► MH-04 Đối chiếu ?vo=
  │                              ▲                 │        │
  ├─ hai vở ─► MH-04 ────────────┘                 ▼        ▼
  │                              │             MH-07     MH-05 Triển lãm ─► MH-08
  └─ Chương trình ─► mọi trang   └──────────► Thử sức
                                               │  ▲
                                 hồ sơ #ho-so ◄┘  └ sổ dẫn về đúng đoạn ở MH-04
MH-09 Quản lý: không có đường dẫn công khai, gõ địa chỉ để vào
```

Tham số trên địa chỉ: `vo.html?id=<mã vở>`, `doi-chieu.html?vo=<mã vở>#<mã đoạn>`, `phan-hoi.html?vo=<mã vở>`, `thu-suc.html?doan=<mã đoạn>`. Mã đoạn là mã vở kèm số 1 đến 3, ví dụ `coi-nho-2`.

## Chức năng

| Mã | Chức năng | Màn | Yêu cầu |
|---|---|---|---|
| CN-01 | Buổi diễn theo tay cuộn, cuộn ngược thì diễn ngược | MH-01 | YC-01 |
| CN-02 | Chiếu bằng chuỗi ảnh khi máy không có 3D | MH-01 | YC-02 |
| CN-03 | Liệt kê vở, gồm cả vở thêm từ trang quản lý | MH-02 | YC-03 |
| CN-04 | Diễn, dừng, tua, đổi góc nhìn, kéo để nhìn quanh, bật tiếng, toàn màn hình | MH-03, MH-04, MH-09 | YC-04, YC-05 |
| CN-05 | Đổi vở trong trang đối chiếu, giữ trên địa chỉ | MH-04 | YC-06 |
| CN-06 | Đổi câu thoại và ánh sáng | MH-05 | YC-07 |
| CN-07 | Đọc chuyên luận, lọc hồ sơ, mở nguồn | MH-06 | YC-08 |
| CN-08 | Đánh dấu khác biệt rồi chấm, xem đáp án | MH-07 | YC-09 |
| CN-09 | Tự chép trang đối chiếu, từng dòng hoặc dán cả bảng | MH-07 | YC-10 |
| CN-10 | Trắc nghiệm năm câu có nguồn | MH-07 | YC-11 |
| CN-11 | Đóng bốn con dấu | MH-06, MH-07 | YC-12 |
| CN-12 | Chọn ghế, gửi phiếu, giữ bài khi chưa gửi được | MH-08 | YC-13 đến YC-15 |
| CN-13 | Đăng nhập, đăng xuất | MH-09 | YC-16 |
| CN-14 | Đọc, lọc, ghi chú, xóa, xuất phản hồi ra Excel | MH-09 | YC-17 |
| CN-15 | Thêm, sửa, ẩn, xếp thứ tự vở, soạn cảnh 3D | MH-09 | YC-18 |
| CN-16 | Thống kê phản hồi | MH-09 | YC-19 |
| CN-17 | Mục lục, chân trang, đi bằng bàn phím | Mọi màn | YC-20 |

## Kiến trúc

Hình tổng thể, danh sách tệp, dữ liệu và API nằm ở [02 Thiết kế](../spec/02-thiet-ke.md). Ba điều quyết định cách viết code:

1. Trang là HTML tĩnh có sẵn nội dung. JavaScript thêm chuyển động và 3D lên trên. Ngoại lệ là `tu-kich.html`, `vo.html`, phần thực hành của `thu-suc.html` và `quan-tri.html`, nội dung của chúng do JavaScript dựng.
2. Trang chủ và Triển lãm dùng chung một bộ vẽ (`3d/san-khau.js`), chạy ở luồng riêng. Khung diễn ở các trang khác dùng bộ khác (`3d/dien.js`), chạy ở luồng chính, và cả trang chỉ có một sân khấu 3D được chuyển từ khung này sang khung kia.
3. Cảnh diễn là dữ liệu. Thêm một vở không phải viết code.

## Thêm một trang mới

1. Viết yêu cầu vào 01 và chờ duyệt.
2. Chép phần đầu, `.bo-qua`, thanh `.dau` và chân trang `.cuoi` từ `tu-kich.html`. Đặt `aria-current="page"` cho mục của trang.
3. Chọn một đồ vật hoặc việc làm trong nhà hát làm hình ảnh chủ đạo, khác với các trang đã có. Xem bảng “Mỗi trang một dáng” ở [he-thong.md](he-thong.md).
4. Thêm đường dẫn vào mục lục và chân trang của mọi tệp `.html`, và một mục `.tiet` ở trang chủ.
5. Thêm dòng vào [03](../spec/03-man-hinh.md), vào bảng màn hình ở trên, một tệp chi tiết, và một mục trong `kiem-tra/man-hinh.mjs`.

## Bảng từ trong code

| Từ | Nghĩa | Từ | Nghĩa |
|---|---|---|---|
| `man` | màn, khung diễn | `canh` | cảnh |
| `nhip` | nhịp chữ | `dinh` | khung dính màn hình |
| `rem` | rèm | `voan` | màn voan |
| `den` | đèn | `sang` | ánh sáng, hoặc trang nền sáng |
| `toi` | tối, độ sáng cả sân khấu 0 đến 1 | `loa` | chói, lóe sáng khi chuyển cảnh |
| `bui`, `khoi` | bụi, luồng sáng trong không khí | `may` | máy quay, hoặc máy chủ |
| `ghe` | ghế | `phieu` | phiếu |
| `vao`, `ra` | vào, ra | `kep` | kẹp giá trị trong khoảng |
| `muot` | chuyển mượt giữa hai mốc | `tinh` | tĩnh, người dùng tắt chuyển động |
| `muc` | mức máy, hoặc mục | `net` | độ nét, hoặc nét mặt |
| `kho` | nơi chứa | `boi` | bối cảnh |
| `giu`, `doi`, `cat`, `them` | giữ, đổi, cắt, thêm | `tat`, `mo` | tắt, mở |
