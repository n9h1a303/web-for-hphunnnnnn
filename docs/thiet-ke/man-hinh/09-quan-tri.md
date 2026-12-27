# MH-09 Quản lý

Tệp: `quan-tri.html`, `quan-tri.css`, `quan-tri.js`, `3d/ghep.js`, `thu-vien/xlsx.js`. Yêu cầu: YC-16 đến YC-19. Mockup: [MH-09](../../mockup/MH-09.md).

## Ý tưởng

Bàn giấy ở phòng sau. Trang này không theo không khí nhà hát: nền sáng `#f4f1ea`, chữ dày, một màu nhấn `#8f1d25`, góc bo 4 px. Cần nhanh và rõ. Không có đường dẫn công khai và không cho máy tìm kiếm lưu.

## Đăng nhập

`#vao` chỉ có mật khẩu. Sai thì hiện lý do trên ô nhập. Phiên kéo dài 7 ngày. Hết phiên giữa chừng thì trở về màn này kèm lời báo.

Vào rồi thì `#trong` có thanh trên dính: ba mục `phan-hoi`, `tac-pham`, `thong-ke` và nút đăng xuất. Mục đang mở nằm trên địa chỉ sau dấu `#`. Nội dung vẽ vào `#khung`.

## Phản hồi

Hàng lọc: tìm chữ, vở, đã đọc hay chưa, cho phép trích dẫn. Dòng đếm bên dưới. Mỗi phiếu `.ph-muc`: người viết, vai, vở, giờ; nội dung bên trái; ghi chú riêng và thao tác bên phải. Chưa đọc thì viền đỏ và có chữ. Phiếu không đồng ý trích dẫn ghi rõ là không được trích.

Xóa phải xác nhận và không khôi phục được. Xuất Excel lấy đúng các phiếu đang lọc, 11 cột: Ngày gửi, Vở kịch, Ghế, Đã gặp vở kịch qua, Cảm xúc, Câu thoại nhớ, Phản hồi, Tên, Vai, Đồng ý trích dẫn, Ghi chú của tôi.

## Tác phẩm

Danh sách gồm vở có sẵn và vở thêm sau. Mỗi hàng `.vo-dong`: ảnh, tên, đang hiện hay ẩn, lần sửa cuối, các nút Sửa, Ẩn, Lên, Xuống. Vở thêm sau thì xóa được, vở có sẵn thì bỏ bản sửa để về bản gốc. Thay đổi hiện trên web ngay.

### Trình soạn

Trên cùng là thông tin vở: tên, năm, tóm tắt, câu tiêu biểu, bối cảnh. Dưới là thẻ các cảnh (tối đa 12), rồi hai cột: phần soạn bên trái, `.xem` bên phải là khung diễn thật, đứng yên khi cuộn, vẽ lại 0,35 giây sau mỗi thay đổi. Thanh lưu dính ở đáy.

Một cảnh soạn trên web có các nhóm:

1. **Đoạn kịch bản:** tên cảnh, người nói, lời thoại, chỉ dẫn, ý nghĩa.
2. **Nhân vật và đường đi:** thời lượng 6 đến 90 giây; sơ đồ `.ban-do` nhìn từ trên, khán giả ở dưới. Chọn một bước rồi bấm hoặc kéo trên sơ đồ để đặt chỗ, làm tròn 5 cm. Mỗi bước có giây, việc làm, hướng nhìn. Nhân vật tự đi vòng qua đồ đạc. Đi không kịp thì có cảnh báo.
3. **Ánh sáng, máy quay, âm thanh:** chọn từ danh sách có sẵn, đổi theo giây.
4. **Phụ đề** và **mốc chỉ dẫn.**

Các lựa chọn nằm trong `3d/ghep.js` và được liệt kê ở [canh-dien.md](../canh-dien.md). Hàm `ghep()` đổi biểu mẫu thành cảnh đầy đủ, biểu mẫu gốc giữ trong `soan`. Cảnh dàn dựng tay (sáu cảnh và hai trích diễn có sẵn) không có `soan`, nên ở đây chỉ sửa được chữ, trừ khi chọn tự ghép lại từ đầu.

Khi lưu: mã vở tự đặt từ tên nếu chưa có; mỗi cảnh soạn trên web được chụp một ảnh 640 × 360 ở 45% thời lượng; ảnh cảnh đầu thành ảnh bìa. Có hai nơi cùng sửa thì máy chủ trả 409 và không ghi đè.

## Thống kê

Bốn con số, rồi các biểu đồ thanh ngang bằng HTML: theo vở, cảm xúc, nơi biết vở, người viết, theo tuần.

## Quy tắc chung

- Chữ do người khác viết chỉ được đưa vào trang bằng `textContent`. Hàm `e()` đã làm vậy. Không dùng `innerHTML`.
- Có thay đổi chưa lưu mà chuyển mục, đăng xuất hay đóng thẻ thì hỏi lại.
- Lời báo `#bao` ở đáy: thường 4 giây, lỗi 9 giây.
- Từ 980 px trở xuống: phần xem thử lên trên, bộ lọc hai cột. Từ 620 px trở xuống: các hàng nhập xếp lại hai cột.

## Câu chữ

> Quản lý trang kịch
> Mật khẩu chưa đúng.
> Phiên đăng nhập đã hết. Bạn đăng nhập lại nhé.
> Không nối được máy chủ. Bạn kiểm tra mạng rồi thử lại.
> Có thay đổi chưa lưu. Rời khỏi mà không lưu?
> Xuất Excel
> Không có phản hồi nào khớp bộ lọc.
> chưa đồng ý, không trích trong khóa luận
> Thêm vở mới
> Thay đổi hiện trên web ngay khi lưu.
> Lưu và hiện trên web
> Lưu nháp, chưa hiện
> Bạn điền tên vở trước nhé.
> Vở này vừa được sửa ở nơi khác. Hãy tải lại trang để lấy bản mới.
> Cảnh này được dàn dựng riêng nên đường đi, ánh sáng và máy quay giữ nguyên. Bạn sửa được phần chữ.
