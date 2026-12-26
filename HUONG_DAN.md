# Hướng dẫn sử dụng web Kịch Lưu Quang Vũ

## Xem trên máy (không cần mạng)
Bấm đúp **`MO-WEB.bat`**. Trình duyệt tự mở trang. Đóng cửa sổ đen là tắt.

Đừng bấm đúp thẳng vào `index.html`: trình duyệt chặn việc tải mô hình 3D theo cách đó.
Khi mang sang máy khác, chép **cả thư mục**.

## Đưa lên mạng (Cloudflare)
Web chạy trên Cloudflare Workers, nối với kho Git: mỗi lần nhánh `main` có thay đổi là web tự cập nhật.

Làm một lần:
1. Vào https://dash.cloudflare.com, mở **Workers & Pages**, chọn tạo ứng dụng mới từ kho Git (**Import a repository**).
2. Chọn kho `web-for-hphunnnnnn`. Tên project để `kichluuquangvu`, nhánh `main`.
3. **Build command** để trống. **Deploy command** để `npx wrangler deploy`. Bấm deploy.
4. Trong project vừa tạo, mở **Settings > Variables and Secrets**, thêm một mục loại **Secret**, tên `QUAN_TRI_MAT_KHAU`, giá trị là mật khẩu bạn tự đặt, ít nhất 8 ký tự, khó đoán.

Cơ sở dữ liệu tự được tạo ở lần deploy đầu, không phải làm gì thêm.
Khi xem trên máy, biểu mẫu báo "Chưa gửi được" và giữ bài viết trong trình duyệt. Như vậy là đúng.

## Vào trang quản lý
Mở `/quan-tri` trên địa chỉ web rồi nhập mật khẩu ở bước 4. Trang này không có liên kết nào từ web và không cho máy tìm kiếm lập chỉ mục.
Quên mật khẩu, muốn đổi, hoặc muốn đăng xuất mọi máy: bấm đúp `DOI-MAT-KHAU.bat` rồi gõ mật khẩu mới.

## Dùng trang quản lý
- **Phản hồi:** lọc, đánh dấu đã đọc, ghi chú riêng, xóa, xuất Excel. Chỉ trích trong khóa luận những phiếu ghi "người viết đồng ý".
- **Tác phẩm:** thêm, sửa, ẩn, đổi thứ tự các vở. Mỗi cảnh ghép từ bối cảnh, nhân vật và động tác có sẵn: đặt chỗ đứng trên sơ đồ, chọn động tác, ánh sáng, góc máy, rồi xem thử ngay bên cạnh.
- **Thống kê:** đếm phản hồi theo vở, cảm xúc, người viết và tuần.

Phản hồi gửi ở địa chỉ Netlify cũ chỉ nằm trong mục **Forms** của Netlify.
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
