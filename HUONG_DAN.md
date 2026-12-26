# Hướng dẫn sử dụng web Kịch Lưu Quang Vũ

## Xem trên máy (không cần mạng)
Bấm đúp **`MO-WEB.bat`**. Trình duyệt tự mở trang. Đóng cửa sổ đen là tắt.

Đừng bấm đúp thẳng vào `index.html`: trình duyệt chặn việc tải mô hình 3D theo cách đó.
Khi mang sang máy khác, chép **cả thư mục**.

## Đưa lên mạng (Netlify)
Project trên Netlify nối với kho Git, nên mỗi lần nhánh `main` có thay đổi là web tự cập nhật.
Đừng kéo thả thư mục lên Netlify: trang quản lý cần phần máy chủ, cách kéo thả không chạy phần đó.

Biểu mẫu tên là `phan-hoi-doc-gia`, nằm trong mục **Forms** (form detection phải bật).
Khi xem trên máy, biểu mẫu báo "Chưa gửi được" và giữ bài viết trong trình duyệt. Như vậy là đúng.

## Bật trang quản lý (làm một lần)
1. Trong project trên Netlify, mở **Identity** và bật lên.
2. Phần đăng ký (**Registration**), chọn **Invite only** để người lạ không tự tạo tài khoản được.
3. Mời email của bạn (**Invite users**).
4. Mở tài khoản vừa mời, thêm vai trò (**role**) tên đúng là `admin`.
5. Bấm đường dẫn trong thư mời, đặt mật khẩu. Nếu thư mở ra trang chủ, web tự chuyển sang trang quản lý.

Từ đó vào `/quan-tri.html` để đăng nhập. Trang này không có liên kết nào từ web và không cho máy tìm kiếm lập chỉ mục.

## Dùng trang quản lý
- **Phản hồi:** lọc, đánh dấu đã đọc, ghi chú riêng, xóa, xuất Excel. Chỉ trích trong khóa luận những phiếu ghi "người viết đồng ý".
- **Tác phẩm:** thêm, sửa, ẩn, đổi thứ tự các vở. Mỗi cảnh ghép từ bối cảnh, nhân vật và động tác có sẵn: đặt chỗ đứng trên sơ đồ, chọn động tác, ánh sáng, góc máy, rồi xem thử ngay bên cạnh.
- **Thống kê:** đếm phản hồi theo vở, cảm xúc, người viết và tuần.

Phản hồi gửi trước khi có trang quản lý chỉ nằm trong mục **Forms** của Netlify.
Bối cảnh, nhân vật hay động tác mới thì phải dựng thêm bằng Blender, không tạo được trong trang quản lý.

## Các trang
| Tệp | Nội dung |
|---|---|
| `index.html` | Buổi diễn 3D: mở màn, bàn viết, cánh cửa, xưởng máy, khép màn, chương trình |
| `tu-kich.html` | Tủ kịch bản: mọi vở đang hiện |
| `vo.html` | Trang riêng của từng vở: trích diễn 3D và các cảnh |
| `doi-chieu.html` | Kịch bản bên trái, cảnh diễn 3D bên phải |
| `trien-lam.html` | Đổi ánh sáng trên câu thoại, so sánh hai thế hệ khán giả |
| `tu-lieu.html` | Chuyên luận, kho hồ sơ, tài liệu tham khảo |
| `phan-hoi.html` | Chọn ghế và gửi phản hồi |
| `quan-tri.html` | Trang quản lý, cần đăng nhập |

Cảnh diễn của hai vở có sẵn nằm trong `kich/`. Các cảnh là dàn dựng minh họa, không phải bản diễn của nhà hát nào.

## Sửa chữ
Mở tệp `.html` tương ứng, tìm câu cần sửa rồi thay. Riêng hai câu thoại ở trang triển lãm nằm trong `trien-lam.js`, dòng `CAU`.

## Nguồn
Đồ nội thất và phần lớn chất liệu bề mặt: Poly Haven (giấy phép CC0). Nhân vật và trang phục: MakeHuman/MPFB (CC0). Động tác: dữ liệu ghi chuyển động của Carnegie Mellon (mocap.cs.cmu.edu; được tạo với tài trợ NSF EIA-0196217). Phông chữ: Google Fonts (giấy phép mở). Thư viện: Three.js, GSAP; tất cả đã nằm sẵn trong thư mục.
