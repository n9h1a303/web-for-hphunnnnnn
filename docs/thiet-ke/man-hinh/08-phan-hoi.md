# MH-08 Phản hồi độc giả

Tệp: `phan-hoi.html`, `trang-con.css`, `phan-hoi.js`. Yêu cầu: YC-13 đến YC-15. Mockup: [MH-08](../../mockup/MH-08.md).

## Ý tưởng

Người viết là một khán giả. Trước khi viết, họ chọn một chỗ ngồi. Phiếu có mép răng như cuống vé.

## Khán phòng

Nền `#120507`. Dải rèm `.man-nho` ở trên, dưới là 61 ghế trong `#ghe`: năm hàng A đến E, có 9, 11, 13, 13 và 15 ghế. Hàng cong về phía sân khấu, ghế ở mép nghiêng vào giữa. Mỗi ghế là một ô radio thật có tên “Hàng C, ghế 11”. Ghế đã chọn sáng vàng, `#cho` ghi lại chỗ ngồi. Không bắt buộc chọn.

## Phiếu

`.phieu` rộng tối đa 940 px, nền `#f1e8d5`, mép trên và dưới răng cưa bằng mặt nạ CSS.

| Ô | Tên trường | Dạng | Bắt buộc |
|---|---|---|---|
| Bạn muốn nói về vở nào? | `vo-kich` | Chọn một | Có |
| Bạn đã gặp vở kịch theo cách nào? | `cach-gap` | Chọn một | |
| Cảm xúc còn lại trong bạn | `cam-xuc` | Chọn nhiều, gửi đi nối bằng dấu phẩy | |
| Câu thoại bạn nhớ nhất | `cau-thoai` | Danh sách | |
| Phản hồi của bạn | `phan-hoi` | Tối đa 3000 ký tự | Có |
| Tên hoặc bút danh | `ten` | Tối đa 80 ký tự | |
| Bạn là | `vai` | Danh sách | |
| Đồng ý trích dẫn | `dong-y-trich-dan` | Ô đánh dấu, **mặc định không chọn** | |

Trường `dung-dien` bị giấu: máy tự động điền vào thì máy chủ báo thành công nhưng bỏ phiếu. Giới hạn phía máy chủ ở [02](../../spec/02-thiet-ke.md).

Vở thêm từ trang quản lý tự có trong câu hỏi đầu, trước mục “Cả hai vở”. `?vo=<mã>` chọn sẵn vở.

## Hành vi khi gửi

1. Khóa nút, hiện lời đang gửi.
2. Gửi `POST /api/phan-hoi`.
3. Được hay không cũng lưu một bản vào khóa `phan-hoi-cua-toi`, giữ 20 bài mới nhất, ghi rõ đã gửi hay chưa.
4. Gửi được: lời báo xanh, xóa phiếu và ghế.
5. Không được: lời báo đỏ kèm lý do của máy chủ nếu có, **phiếu giữ nguyên** để gửi lại.

`#cua-ban` liệt kê bài đã viết trên máy này, chỉ hiện khi có. Nút xóa hỏi lại trước.

Từ 620 px trở xuống: ghế rộng 5,6vw, hai ô tên và vai xếp dọc.

## Câu chữ

> Mời bạn chọn một chỗ ngồi
> Bạn chưa chọn ghế. Có thể bỏ qua bước này.
> Đang gửi…
> Đã gửi. Cảm ơn bạn đã ngồi lại với vở kịch.
> Chưa gửi được phản hồi
> , nhưng bản viết đã được giữ trên máy này.
> . Phần bạn viết vẫn còn trong phiếu.
> Hãy kiểm tra mạng rồi bấm gửi lại.
> Xóa các phản hồi đã lưu trên máy này? Phản hồi đã gửi đi không bị ảnh hưởng.
> Chỉ mình bạn thấy phần này. Nó được lưu trong trình duyệt của bạn.
