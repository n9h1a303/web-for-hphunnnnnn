# Hướng dẫn sử dụng web Kịch Lưu Quang Vũ

## Xem trên máy (không cần mạng)
Bấm đúp **`MO-WEB.bat`**. Trình duyệt tự mở trang. Đóng cửa sổ đen là tắt.

Đừng bấm đúp thẳng vào `index.html`: trình duyệt chặn việc tải mô hình 3D theo cách đó.
Khi mang sang máy khác, chép **cả thư mục**.

## Đưa lên mạng (Netlify)
1. Kéo cả thư mục vào Netlify, hoặc nối với kho Git.
2. Vào **Forms**, bật **form detection**, rồi deploy lại một lần. Biểu mẫu tên là `phan-hoi-doc-gia`.
3. Gửi thử một phản hồi trên trang đã deploy. Phản hồi nằm trong mục **Forms** của Netlify, tải về được dạng CSV.

Khi xem trên máy, biểu mẫu báo "Chưa gửi được" và giữ bài viết trong trình duyệt. Như vậy là đúng.

## Năm trang
| Tệp | Nội dung |
|---|---|
| `index.html` | Buổi diễn 3D: mở màn, bàn viết, cánh cửa, xưởng máy, khép màn, chương trình |
| `doi-chieu.html` | Kịch bản bên trái, sơ đồ sàn diễn chuyển động bên phải |
| `trien-lam.html` | Đổi ánh sáng trên câu thoại, so sánh hai thế hệ khán giả |
| `tu-lieu.html` | Chuyên luận, kho hồ sơ, tài liệu tham khảo |
| `phan-hoi.html` | Chọn ghế và gửi phản hồi |

## Sửa chữ
Mở tệp `.html` tương ứng, tìm câu cần sửa rồi thay. Riêng hai câu thoại ở trang triển lãm nằm trong `trien-lam.js`, dòng `CAU`.

## Nguồn
Đồ nội thất và phần lớn chất liệu bề mặt: Poly Haven (giấy phép CC0). Phông chữ: Google Fonts (giấy phép mở). Thư viện: Three.js, GSAP; tất cả đã nằm sẵn trong thư mục.
