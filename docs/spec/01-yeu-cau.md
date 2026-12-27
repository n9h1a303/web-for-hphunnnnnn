# 01 Yêu cầu

Người dùng: **độc giả** (học sinh, sinh viên, giảng viên, người yêu kịch, không cần đăng nhập) và **người quản lý** (người làm khóa luận, một mật khẩu chung).

Ngoài phạm vi: tài khoản độc giả, bình luận công khai, bán vé, video vở diễn thật, tạo mô hình 3D mới ngay trên web.

Mã `YC` là chức năng, `PC` là phẩm chất. Mã không dùng lại khi bỏ yêu cầu.

## Xem và đọc

### YC-01 Trang chủ diễn theo vị trí cuộn
Trang chủ gồm năm màn: mở màn, bàn viết, cánh cửa, phòng họp, khép màn, rồi tới Chương trình.
- Khi cuộn tới một màn thì chữ của màn ấy hiện, chữ của màn khác ẩn.
- Khi cuộn ngược về cùng một vị trí thì hình và chữ giống lúc cuộn xuôi.
- Khi bấm “Cuộn để mở màn” thì trang tự cuộn tới bàn viết.
- Chương trình có đường dẫn tới mọi trang công khai.

### YC-02 Trang chủ khi máy không vẽ được 3D
- Khi không có chip đồ họa dùng được, buổi diễn chạy bằng ảnh chụp sẵn theo cùng vị trí cuộn, chữ giữ nguyên.
- Khi máy có chip đồ họa thật mà 3D bị ngắt, web dựng lại với mức nhẹ hơn; chỉ khi vẫn hỏng mới chuyển sang ảnh.

### YC-03 Tủ kịch bản
- Hiện mọi vở đang công khai theo thứ tự người quản lý đặt, gồm tên, năm, tóm tắt, câu tiêu biểu và hình.
- Vở bị ẩn không xuất hiện.
- Không tải được danh sách thì có thông báo.

### YC-04 Trang riêng của vở
- `vo.html?id=…` hiện trích diễn mở đầu, tên, năm, tóm tắt, rồi từng cảnh kèm trích đoạn và ý nghĩa.
- Mã vở sai hoặc vở bị ẩn thì báo không tìm thấy và dẫn về tủ kịch bản.
- Vở chưa có trích diễn mở đầu thì mượn cảnh đầu tiên.

### YC-05 Khung sân khấu 3D
- Cảnh tự diễn một lần khi ít nhất 60% khung nằm trong màn hình, trừ khi người dùng tắt chuyển động hoặc bật tiết kiệm dữ liệu.
- Diễn, dừng, kéo tới giây bất kỳ, bấm mốc để nhảy tới, đổi ba góc nhìn, bật tắt tiếng, xem toàn màn hình. Kéo ngang trong khung để nhìn quanh.
- Tiếng tắt sẵn.
- Mỗi lúc chỉ một khung diễn. Khung ra khỏi màn hình hoặc trang bị ẩn thì dừng.
- Không có 3D thì báo rõ, các mốc mô tả vẫn đọc được.

### YC-06 Văn bản và sân khấu
- Mỗi vở có ba đoạn, đặt trang kịch bản cạnh cảnh diễn và phần phân tích theo cùng một khung.
- Chọn vở bằng nút, bằng `?vo=` hoặc bằng `#coi-nho-2`; địa chỉ đổi theo vở đang chọn.

### YC-07 Triển lãm tiếp nhận
- Chọn một trong hai câu thoại và một trong ba kiểu đèn; cảnh và lời giải thích đổi theo, không tải lại trang.
- Có phần so sánh hai thế hệ khán giả.

### YC-08 Tư liệu
- Có chuyên luận, dòng thời gian tác giả và bản dựng, kho hồ sơ, tài liệu tham khảo.
- Mỗi mốc thời gian có ít nhất một đường dẫn nguồn.
- Kho hồ sơ lọc được theo vở hoặc theo lý luận.

## Tự làm

### YC-09 Tìm khác biệt
- Có sẵn sáu đoạn. Người đọc đánh dấu chi tiết sân khấu đã đổi hoặc thêm, và dòng kịch bản bị cắt.
- Bấm Kiểm tra thì từng dòng báo đúng hay chưa đúng, kèm số chi tiết đúng. Có làm lại và xem đáp án.

### YC-10 Chép trang đối chiếu riêng
- Ghi từng chi tiết bằng ô nhập, hoặc dán cả bảng dạng `loại | kịch bản | sân khấu | ghi chú`.
- Dòng sai thì báo số dòng, các dòng đúng vẫn được nhận.
- Lưu trong trình duyệt, còn nguyên khi mở lại. Xóa được sau khi xác nhận.

### YC-11 Trắc nghiệm
- Năm câu, hiện từng câu. Trả lời xong thấy ngay đúng sai, lời giải và nguồn.
- Mọi đáp án đều tìm được trong dòng thời gian ở trang Tư liệu.

### YC-12 Hộ chiếu
- Bốn con dấu: đọc hết dòng thời gian, kiểm tra một đoạn, chép một trang, trả lời đủ năm câu.
- Mỗi dấu chỉ đóng một lần, có ngày, còn lại khi mở trang sau.

## Phản hồi

### YC-13 Gửi phản hồi
- Phải chọn vở và viết cảm nhận (tối đa 3000 ký tự). Ghế, cách gặp vở, cảm xúc, câu thoại, tên và vai trò đều tùy chọn.
- Danh sách vở gồm cả vở thêm sau; `?vo=` chọn sẵn vở.
- Phiếu trống bị từ chối. Phiếu do máy điền (ô ẩn có chữ) bị bỏ mà không báo.
- Quá 5 phiếu trong một phút từ cùng một nơi thì được yêu cầu chờ.

### YC-14 Không mất bài khi gửi lỗi
- Gửi không được thì nói rõ là chưa gửi, giữ chữ trong phiếu và lưu bản sao trên máy.
- Máy giữ tối đa 20 bài gần nhất, ghi rõ bài nào đã gửi. Người đọc xóa được.

### YC-15 Đồng ý trích dẫn
- Ô đồng ý để trống sẵn. Chỉ ghi nhận khi người gửi tự chọn.
- Trang quản lý và tệp Excel cho biết phiếu nào được phép trích.

## Quản lý

### YC-16 Đăng nhập
- Một mật khẩu ít nhất 8 ký tự. Phiên kéo dài 7 ngày.
- Sai quá 5 lần trong một phút thì phải chờ.
- Đổi mật khẩu làm mọi phiên cũ hết hiệu lực.
- Chưa đặt mật khẩu và mật khẩu quá ngắn có thông báo khác nhau.

### YC-17 Quản lý phản hồi
- Tìm, lọc theo vở, trạng thái đọc và quyền trích dẫn. Đánh dấu đã đọc, ghi chú riêng, xóa có xác nhận.
- Xuất ra Excel đúng những phiếu đang lọc.

### YC-18 Quản lý tác phẩm
- Thêm, sửa, ẩn, đổi thứ tự, xóa. Soạn cảnh từ bối cảnh, nhân vật và động tác có sẵn, xem thử ngay bên cạnh.
- Tối đa 12 cảnh một vở, 8 nhân vật và 5 đèn một cảnh, cảnh dài 4 đến 180 giây.
- Dữ liệu thiếu bị từ chối kèm lý do. Hai nơi cùng sửa một vở thì nơi lưu sau được báo, không ghi đè.
- Lưu xong thì hiện trên web ngay, không cần đưa lên lại.

### YC-19 Thống kê
- Tổng số phiếu, số chưa đọc, số được trích dẫn; đếm theo vở, cảm xúc, cách biết vở, người viết và tuần.

### YC-20 Điều hướng chung
- Mọi trang công khai có cùng thanh trên và cùng chân trang; trang đang mở được đánh dấu. Riêng chân trang của trang chủ không có mục “Trang chủ”.
- Màn hình hẹp thì mục lục thu vào nút, đóng được bằng phím Esc.

## Phẩm chất

### PC-01 Mọi cỡ màn hình
Không trang nào phải cuộn ngang ở bề rộng từ 320 đến 1440 px, cả dọc lẫn ngang.

### PC-02 Mượt
Khi cuộn trang chủ, độ nét hình 3D tự giảm để giữ gần 60 khung hình mỗi giây. Chủ dự án đã đo 60–61 trên iPhone 13 Pro Max ngày 27/12/2026.

### PC-03 Tiếp cận
Dùng được bằng bàn phím, có đường dẫn “Đến nội dung chính”, vùng chọn nhìn thấy được. Người dùng tắt chuyển động thì cảnh không tự diễn và chữ không trượt.

### PC-04 Riêng tư
Máy chủ chỉ lưu các trường có trên phiếu, ngày gửi, trạng thái đọc và ghi chú. Không lưu địa chỉ mạng. Không có công cụ theo dõi. Bài tự chép, con dấu và bản sao phản hồi chỉ nằm trên máy người đọc.

### PC-05 An toàn
Mọi địa chỉ quản lý đòi phiên hợp lệ. Yêu cầu ghi còn phải đến từ chính trang web và có tiêu đề `X-Quan-Tri`. Chữ do người dùng nhập không bao giờ được chèn như mã. Lỗi máy chủ không lộ chi tiết.

### PC-06 Trung thực
Trang có cảnh 3D ghi rõ đây là bản dựng minh họa.

### PC-07 Phát hành sạch
Tài liệu, bài thử, mã máy chủ và cấu hình không tải được từ web. Mã JavaScript luôn được trình duyệt hỏi lại bản mới, không ghép bản cũ với bản mới.
