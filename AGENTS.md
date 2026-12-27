# Đọc trước khi sửa web này

Tệp này dành cho mọi AI và mọi người nhận việc tiếp theo. Web đã có thiết kế riêng cho từng trang. Lần trước một AI khác thêm ba phần mới mà không đọc thiết kế, kết quả phải dựng lại từ đầu. Mục “Đã từng lệch” bên dưới kể lại những chỗ đó.

Trả lời chủ dự án bằng tiếng Việt, lời lẽ thường ngày.

## Thứ tự đọc

1. [docs/spec/00-nguyen-tac.md](docs/spec/00-nguyen-tac.md): mười điều không được phá.
2. [docs/thiet-ke/co-ban.md](docs/thiet-ke/co-ban.md): web có những màn nào, nối với nhau ra sao.
3. [docs/thiet-ke/he-thong.md](docs/thiet-ke/he-thong.md): màu, phông, nút, chuyển động, và những thứ không dùng.
4. Tệp của đúng màn sắp sửa trong `docs/thiet-ke/man-hinh/`, rồi mở mockup của màn đó trong `docs/mockup/`. Phải nhìn hình, đừng chỉ đọc chữ.
5. Sửa 3D thì đọc thêm [docs/thiet-ke/3d.md](docs/thiet-ke/3d.md). Sửa cảnh diễn hoặc thêm vở thì đọc [docs/thiet-ke/canh-dien.md](docs/thiet-ke/canh-dien.md). Sửa máy chủ thì đọc [docs/thiet-ke/may-chu.md](docs/thiet-ke/may-chu.md).

## Cách làm

1. Tìm mã yêu cầu (`YC-..`) trong [docs/spec/01-yeu-cau.md](docs/spec/01-yeu-cau.md). Việc mới chưa có mã thì chép [mẫu tính năng](docs/spec/mau-tinh-nang.md), viết yêu cầu và chờ chủ dự án duyệt.
2. Viết bài thử trước, thấy nó trượt.
3. Sửa code. Dùng lại lớp CSS, hàm và biến đã có. Không thêm framework, thư viện hay bước build.
4. Mở trang ở 1280 × 800, 820 × 1180 và 390 × 844, so với mockup.
5. Chạy đủ bốn lệnh dưới đây.
6. Giao diện đổi có chủ ý thì cập nhật tệp thiết kế của màn đó rồi chạy `npm run mockup`. Giao diện đổi ngoài ý muốn thì sửa code, không chụp lại mockup cho qua.

```
npm test                bài thử máy chủ, và tài liệu có khớp code không
npm run test:trang      bài thử giao diện
npm run mockup:kiem     đo lại từng phần, so với mockup đã lưu
npm run mockup          chụp lại mockup, chỉ khi giao diện đổi có chủ ý
```

Ba lệnh sau cần cài một lần: `npm install --no-save playwright` rồi `npx playwright install chromium`.

Xong nghĩa là: bốn lệnh đạt, đã tự nhìn trang ở ba cỡ màn hình, tài liệu đã cập nhật, và nói rõ phần nào chưa thử được.

## Không được

- Đổi cỡ, màu, phông, nhịp cuộn của phần không liên quan tới việc được giao.
- Dùng chữ mạ vàng hoặc phông Viaoda Libre cho tiêu đề ngoài phần mở màn. Không đặt chữ lên tấm rèm như thể in vào vải.
- Bỏ bớt nội dung hay chuyển động trên điện thoại. Chỉ được xếp lại bố cục.
- Bịa năm, số liệu, lời thoại, tên người. Thiếu nguồn thì ghi vào [06](docs/spec/06-viec-con-lai.md) và hỏi.
- Gỡ câu ghi rằng cảnh 3D là minh họa.
- Sửa spec cho khớp code khi hai bên khác nhau. Hỏi xem bên nào đúng.
- Đưa mật khẩu, địa chỉ thư hay dữ liệu người gửi vào kho. Kho này công khai.
- Commit, push hoặc deploy khi chủ dự án chưa bảo. Push không tự cập nhật web, xem [HUONG_DAN](HUONG_DAN.md).

## Đã từng lệch

| Bản bị dựng lại | Đúng phải là |
|---|---|
| Tiêu đề nào cũng dùng Viaoda Libre | Viaoda chỉ cho tên web và phần mở màn. Trang trong dùng Literata, riêng Đối chiếu dùng Cousine |
| Mọi phần nằm trong một khung 1240 px ở giữa trang | Nền chạy hết bề ngang, lề là `var(--le)`, mỗi phần có bố cục riêng |
| Ba phần trông như ba biểu mẫu giống nhau: tiêu đề, đoạn chữ, ô nhập, nút | Mỗi phần mượn một đồ vật của nhà hát: sổ nhắc vở mở hai trang, đèn chân sân khấu, hộ chiếu đóng dấu |
| Phần của người đọc đứng đầu trang, mở ra là một ô trống | Mở ra đã có sẵn sáu đoạn để thử ngay, phần tự chép đứng sau |
| Nút vàng, bo góc 2 px | Nút phẳng, góc vuông. Vàng là màu nhấn cho đường kẻ và trạng thái |
| Thiếu đường dẫn ở mục lục và chân trang | Thêm trang thì sửa mục lục và chân trang ở mọi tệp `.html`, và mục Chương trình ở trang chủ |

## Vài điều dễ vấp

- Điện thoại có thể xóa trắng mọi canvas bất cứ lúc nào. Hình vẽ một lần rồi để yên thì chuyển thành ảnh. Trước khi tăng cỡ ảnh 3D, đọc phần bộ nhớ trong [docs/thiet-ke/3d.md](docs/thiet-ke/3d.md).
- Tên lớp, biến và hàm viết bằng tiếng Việt không dấu, ngắn (`rem` là rèm, `den` là đèn, `mo` là mở). Bảng từ nằm ở cuối [co-ban.md](docs/thiet-ke/co-ban.md). Chú thích trong code viết tiếng Anh.
- Sửa bất kỳ tệp nào trong `3d/` thì tăng số `?v=` ở mọi chỗ gọi, tất cả cùng một số.
- `trang-chu.js` và 3D đọc chung một giá trị tiến trình. Đổi chiều cao một màn là đổi cả chữ lẫn máy quay.
- Trang quản lý và tệp `kich/*.json` dùng chung một dạng dữ liệu cảnh.
