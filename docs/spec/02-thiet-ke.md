# 02 Thiết kế

Cấu trúc chung, dữ liệu và API. Từng phần được viết kỹ hơn ở [3D](../thiet-ke/3d.md), [cảnh diễn](../thiet-ke/canh-dien.md) và [máy chủ](../thiet-ke/may-chu.md).

## Toàn cảnh

```
Trình duyệt                                  Cloudflare
┌─────────────────────────────┐      ┌───────────────────────────────┐
│ trang .html + .css + .js     │◄─────│ Tệp tĩnh (cả kho, trừ         │
│   ├ 3d/cau.js ─ tho.js (luồng│      │ .assetsignore)                │
│   │   riêng) ─ san-khau.js   │      │                               │
│   ├ man-dien.js ─ 3d/dien.js │      │ may-chu/worker.js  /api/*     │
│   └ localStorage             │─────►│   loi.js  phien.js  kho.js    │
└─────────────────────────────┘      │   D1: bảng kho                │
                                      └───────────────────────────────┘
```

Không có framework, không có bước build. Three.js và GSAP nằm trong `3d/vendor`.

## Phần giao diện

| Tệp | Việc |
|---|---|
| `kieu.css`, `chung.js` | Màu, phông, thanh trên, chân trang dùng chung |
| `trang-con.css` | Kiểu riêng của đối chiếu, triển lãm, tư liệu, phản hồi |
| `trang-chu.js` | Đổi vị trí cuộn thành trạng thái buổi diễn, chữ và máy quay cùng đọc một giá trị |
| `chu-vang.js` | Chữ mạ vàng ở phần mở màn |
| `man-dien.js` | Khung sân khấu nhỏ dùng ở `vo.html`, `doi-chieu.html`, `quan-tri.html`; đọc vở từ API rồi mới tới tệp có sẵn |
| `thu-suc.js`, `ho-chieu.js` | Sổ nhắc vở, trắc nghiệm, con dấu |
| `quan-tri.js`, `thu-vien/xlsx.js` | Trang quản lý và tệp Excel |

## Phần 3D

| Tệp | Việc |
|---|---|
| `3d/cau.js`, `3d/tho.js` | Vẽ ở luồng riêng khi trình duyệt cho phép, không thì vẽ ở luồng chính |
| `3d/san-khau.js` | Đạo diễn trang chủ và triển lãm: mỗi lúc một cảnh, tối đèn khi chuyển |
| `3d/rem.js`, `3d/ban-viet.js`, `3d/canh-cua.js`, `3d/phong-hop.js` | Bốn cảnh: rèm, bàn viết, cánh cửa, phòng họp |
| `3d/dien.js`, `3d/chan.js` | Diễn viên: mọi thứ là hàm của thời gian nên tua được; bước chân được tính trước để không trượt |
| `3d/ghep.js` | Đổi biểu mẫu ở trang quản lý thành dữ liệu cảnh |
| `3d/chung.js` | Tải tài nguyên, chất liệu, hậu kỳ, `DieuTiet` tự chỉnh độ nét |
| `3d/muc.js` | Đoán sức máy: `cao`, `vua`, `dt` (điện thoại), `nhe` |
| `3d/phim.js` | Buổi diễn bằng 128 khung ảnh mỗi chiều màn hình trong `images/cuon` |
| `3d/tieng.js` | Tiếng bước chân, đồng hồ, máy xưởng, nốt nhạc tạo ngay trên máy |

Đổi mã trong `3d/` thì tăng số `?v=` ở mọi chỗ gọi, để máy đang giữ bản cũ không ghép lẫn.

Tham số để thử: `?muc=cao|vua|dt|nhe|phim` ép mức máy, `?do=1` hiện bảng tốc độ ở trang chủ.

## Dữ liệu trên máy chủ

Một bảng `kho (k, v)` trong D1, `v` là JSON. Bảng tự tạo ở lần gọi đầu.

**`ph/<thời điểm>-<8 ký tự>`: một phiếu phản hồi.** Chữ dài hơn giới hạn bị cắt.

| Trường | Tối đa |
|---|---|
| `ghe` | 60 |
| `vo-kich` | 120 |
| `cach-gap` | 120 |
| `cam-xuc` | 300 |
| `cau-thoai` | 600 |
| `phan-hoi` | 6000 |
| `ten` | 120 |
| `vai` | 120 |
| `dong-y-trich-dan` | 20 |

Máy chủ thêm `luc`, `daDoc`, `ghiChu` (2000).

**`vo/<mã>`: một vở đã sửa trên trang quản lý.** Bản này thay cho `kich/<mã>.json` có sẵn. Mã gồm chữ thường, số, gạch nối, 2 đến 60 ký tự. Trường: `id`, `ten`, `nam`, `boi` (`hop` hoặc `coi`), `tomTat`, `cau`, `thuTu`, `an`, `anhBia`, `trailer`, `canh[]`, `ban` (số lần lưu, để phát hiện hai nơi cùng sửa), `sua`.

**Một cảnh** (`canh[]`, `trailer`): `id`, `ten`, `giay`, `nguoi[]` (ai, từng bước theo giây), `den[]`, `may[]` (máy quay), `loi[]` (phụ đề), `ghi[]` (mốc mô tả), `tieng[]`, `trich` (người nói, lời, chỉ dẫn), `yNghia`. Cảnh soạn trên web giữ thêm biểu mẫu gốc trong `soan`.

## Dữ liệu trên máy người đọc

| Khóa localStorage | Nội dung |
|---|---|
| `phan-hoi-cua-toi` | Tối đa 20 phản hồi đã viết |
| `kich-lqv-tu-doi-chieu` | Bảng tự chép, dạng chữ |
| `kich-lqv-ho-chieu` | Con dấu và ngày |

## API

Trả JSON. Lỗi có dạng `{"loi": "câu tiếng Việt"}`.

| Địa chỉ | Ai | Việc |
|---|---|---|
| `GET /api/kich` | Mọi người | Danh sách vở đã sửa, không kèm cảnh |
| `GET /api/kich/<mã>` | Mọi người | Một vở; vở ẩn chỉ trả `{id, an}`; 404 nghĩa là dùng bản có sẵn |
| `POST /api/phan-hoi` | Mọi người | Gửi phiếu, dạng biểu mẫu, tối đa 60 000 ký tự |
| `POST /api/vao` | Mọi người | Đăng nhập bằng `{mk}` |
| `POST /api/ra` | Mọi người | Đăng xuất |
| `GET /api/ai` | Mọi người | `{vao}`: đã đăng nhập chưa |
| `GET /api/quan-tri/phan-hoi` | Quản lý | Mọi phiếu, mới nhất trước |
| `PATCH`, `DELETE /api/quan-tri/phan-hoi/<khóa>` | Quản lý | Đã đọc, ghi chú; xóa |
| `GET /api/quan-tri/vo` | Quản lý | Danh sách, gồm cả vở ẩn |
| `GET`, `PUT`, `DELETE /api/quan-tri/vo/<mã>` | Quản lý | Đọc, lưu, bỏ bản sửa |
| `PUT /api/quan-tri/vo/thu-tu` | Quản lý | Mảng mã vở theo thứ tự mới |

Mã lỗi: 400 dữ liệu sai, 401 chưa đăng nhập, 403 sai nơi gửi, 404 không có, 405 sai cách gọi, 409 đã bị sửa ở nơi khác, 413 quá lớn (quản lý: 900 000 ký tự), 429 quá nhanh, 503 chưa đặt mật khẩu.

Giới hạn: 5 lần đăng nhập và 5 phiếu trong 60 giây, tính theo địa chỉ mạng, không lưu lại.

## Đăng nhập

Mật khẩu là secret `QUAN_TRI_MAT_KHAU` trên Cloudflare. Phiên là cookie `__Host-qt` ký bằng HMAC-SHA-256 với khóa lấy từ mật khẩu, `HttpOnly; Secure; SameSite=Strict`, 7 ngày.

## Phát hành

`wrangler deploy` đưa cả thư mục lên, trừ những gì `.assetsignore` liệt kê. `_headers` đặt thời gian giữ bản cũ: ảnh, mô hình trong `3d/tex`, `3d/model`, `3d/light` giữ một giờ; mã thì luôn hỏi lại. Đẩy code lên GitHub hiện **không** tự cập nhật web (xem [06](06-viec-con-lai.md)).
