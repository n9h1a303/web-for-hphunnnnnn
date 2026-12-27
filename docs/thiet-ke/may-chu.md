# Thiết kế chi tiết: máy chủ

Bảng API, mã lỗi và cấu trúc dữ liệu nằm ở [02 Thiết kế](../spec/02-thiet-ke.md). Tệp này nói bên trong chạy thế nào.

| Tệp | Việc |
|---|---|
| `may-chu/worker.js` | Nhận yêu cầu, chia đường, giới hạn số lần, bắt lỗi |
| `may-chu/loi.js` | Quy tắc nghiệp vụ, không dính tới Cloudflare nên thử được riêng |
| `may-chu/kho.js` | Đọc ghi một bảng D1 `kho(k, v)`, tự tạo bảng lần đầu |
| `may-chu/phien.js` | Mật khẩu và cookie |
| `may-chu/doi-mat-khau.mjs` | Chạy trên máy chủ dự án để đổi mật khẩu |
| `wrangler.jsonc` | Tên worker, D1, hai bộ đếm |

Chỉ `/api/*` chạy qua worker, còn lại là tệp tĩnh.

## Gửi một phiếu

1. Chỉ nhận `POST` từ chính web này (so `Origin` với địa chỉ).
2. Bộ đếm `HAN_GUI`: 5 lần trong 60 giây cho mỗi địa chỉ mạng. Quá thì 429.
3. Dài hơn 60 000 ký tự thì 413.
4. Ô bẫy `dung-dien` có chữ thì trả thành công nhưng không lưu.
5. Chỉ giữ các trường trong `TRUONG`, cắt theo giới hạn, bỏ ký tự điều khiển. **Không lưu địa chỉ mạng.**
6. Nội dung trống thì 400. Còn lại lưu dưới khóa `ph/<giờ>-<8 ký tự>`.

## Vào trang quản lý

1. Chưa đặt mật khẩu hoặc ngắn hơn 8 ký tự thì 503, hai trường hợp có lời báo khác nhau.
2. Bộ đếm `HAN_VAO` như trên.
3. So mật khẩu bằng cách so chữ ký, thời gian so không phụ thuộc chỗ sai.
4. Đúng thì trả cookie `<hạn>.<chữ ký>`. Máy chủ không lưu phiên. Đổi mật khẩu là mọi phiên hết hiệu lực.

Mọi lệnh ghi còn phải có đầu `X-Quan-Tri: 1` và cùng nơi gửi.

## Lưu một vở

`kiemVo()` kiểm tra: mã hợp lệ, có tên, bối cảnh là `hop` hoặc `coi`, tối đa 12 cảnh; mỗi cảnh 4 đến 180 giây, tối đa 8 người, có ít nhất một cú máy, tối đa 5 đèn; ảnh bìa đúng dạng. Trường `ban` gửi lên phải bằng bản đang lưu, không thì 409. Lưu xong `ban` tăng một.

## Khi thêm một API

- Quy tắc viết trong `may-chu/loi.js`, trả lỗi bằng `loi(mã, câu tiếng Việt)`. Câu ấy hiện thẳng cho người dùng.
- Đường mới dưới `/api/quan-tri/` tự được kiểm tra đăng nhập. Đường công khai thì phải tự nghĩ về giới hạn.
- Gói miễn phí chỉ cho 50 truy vấn mỗi yêu cầu, nên lấy danh sách bằng một câu `tatCa`.
- Thêm bài thử vào `kiem-tra/may-chu.test.mjs`, thêm dòng vào bảng API ở 02.

## Chạy thử trên máy

`kiem-tra/may-thu.mjs` phục vụ cả web và chạy đúng mã worker với cơ sở dữ liệu tạm trong bộ nhớ. Bài thử giao diện và mockup đều dùng nó. Mật khẩu ở đó là giả.
