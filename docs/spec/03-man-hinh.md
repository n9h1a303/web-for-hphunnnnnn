# 03 Màn hình

Bảng này là bản tóm tắt. Bố cục, trạng thái và câu chữ của từng trang nằm ở [thiết kế chi tiết](../thiet-ke/co-ban.md), hình và số đo ở `docs/mockup`.

Màu và phông nằm trong `kieu.css`. Vai trò của phông: Viaoda Libre cho tên web và phần mở màn, Literata cho tiêu đề, Hanken Grotesk cho chữ đọc, Cousine cho trích kịch bản, Imbue cho *Người trong cõi nhớ*, Anton cho *Tôi và chúng ta*.

Dưới 860 px, hai cột xếp thành một. Dưới 960 px, mục lục thu vào nút.

| Trang | Yêu cầu | Các phần theo thứ tự | Trạng thái khác thường |
|---|---|---|---|
| `index.html` | YC-01, YC-02 | Mở màn; bàn viết (3 nhịp chữ); cánh cửa (2); phòng họp (3); khép màn; Chương trình | Không có 3D: chiếu ảnh. Tắt chuyển động: chữ không trượt |
| `tu-kich.html` | YC-03 | Lời dẫn; mỗi vở một hàng, hình và chữ đổi bên | Trống; không tải được |
| `vo.html` | YC-04, YC-05 | Trích diễn; tên, tóm tắt; câu tiêu biểu; từng cảnh; đường dẫn tiếp | Không tìm thấy vở |
| `doi-chieu.html` | YC-05, YC-06 | Lời dẫn; chọn vở; ba đoạn: giấy bên trái, sân khấu bên phải; ghi chú nguồn | Đang dựng sân khấu; không có 3D; mất mạng |
| `trien-lam.html` | YC-07 | Cảnh toàn màn hình, câu thoại, bàn đèn; hai thế hệ khán giả; lời mời phản hồi | Không có 3D: ảnh tĩnh phủ màu của kính đang chọn |
| `tu-lieu.html` | YC-08, YC-12 | Mục lục bên; chuyên luận; dòng thời gian `#ho-so`; kho hồ sơ; tham khảo | |
| `thu-suc.html` | YC-09 đến YC-12 | Sổ nhắc vở `#so`; chép trang `#chep`; trắc nghiệm `#trac-nghiem`; hộ chiếu `#ho-chieu` | Dòng dán sai; trình duyệt không cho lưu |
| `phan-hoi.html` | YC-13 đến YC-15 | Khán phòng 61 ghế, 5 hàng; phiếu; bài đã viết trên máy này | Đang gửi; đã gửi; chưa gửi được |
| `quan-tri.html` | YC-16 đến YC-19 | Đăng nhập; Phản hồi; Tác phẩm và trình soạn cảnh; Thống kê | Sai mật khẩu; hết phiên; chưa lưu mà rời đi |

## Trang chủ: tiến trình từng màn

Tiến trình của một màn chạy từ 0 đến 1. Chữ hiện trong khoảng ghi dưới đây.

| Màn | Nhịp | Khoảng | Cách hiện |
|---|---|---|---|
| `#mo-man` | Tên và đề tài | 0 – 0,5 | Có sẵn, trôi lên và mờ đi khi rèm mở |
| `#van-ban` | Nhan đề | 0,15 – 0,38 | Gõ từng ký tự |
| | Giải thích | 0,41 – 0,63 | Gõ từng ký tự |
| | “Bản tổng phổ mở” | 0,66 – 0,885 | Gõ từng ký tự |
| `#coi-nho` | Ánh sáng ước lệ và Ba Cõi | 0,12 – 0,45 | Từ mờ thành rõ |
| | Câu thoại, sau khi cửa mở | 0,69 – 0,915 | Từ mờ thành rõ, từng từ |
| `#chung-ta` | Tên vở | 0,11 – 0,31 | Hai nửa lao vào và va nhau |
| | Sổ sách và bản vẽ | 0,34 – 0,60 | Hai bảng trượt vào từ hai bên |
| | Lời Hoàng Việt | 0,625 – 0,90 | Từng dòng dập vào theo nấc |
| `#ket` | Khép màn | 0,12 – 0,52 | Rèm đóng, không có chữ |
