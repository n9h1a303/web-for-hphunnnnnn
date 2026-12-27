# 04 Kiểm thử

Ba lớp:

- **Máy chủ** (`kiem-tra/may-chu.test.mjs`): gọi thẳng mã trong `may-chu/` với một kho dữ liệu giả lập bằng SQLite. Chạy trong `npm test`.
- **Trang** (`kiem-tra/trang.mjs`): mở trang thật trong Chromium, nối với mã máy chủ thật. Chạy bằng `npm run test:trang`.
- **Tay**: những điều máy không phán xét được, hoặc cần thiết bị thật.

`kiem-tra/dong-bo.mjs` đọc bảng dưới đây. Mã nào ghi “tự động” mà không có bài thử, hoặc có trong 01 mà thiếu ở đây, sẽ bị báo lỗi.

## Bảng truy vết

| Mã | Cách kiểm | Còn phải xem bằng tay |
|---|---|---|
| YC-01 | tự động | Hình ảnh và chuyển động có đẹp, có khớp chữ không |
| YC-02 | tự động | Tự dựng lại khi 3D bị ngắt giữa chừng |
| YC-03 | tự động | Đoạn chạy thử khi rê chuột |
| YC-04 | tự động | |
| YC-05 | tự động | Diễn, tua, đổi góc nhìn, tiếng, toàn màn hình |
| YC-06 | tự động | |
| YC-07 | tự động | Màu đèn có đúng cảm giác không |
| YC-08 | tự động | Đường dẫn nguồn còn mở được |
| YC-09 | tự động | |
| YC-10 | tự động | |
| YC-11 | tự động | |
| YC-12 | tự động | |
| YC-13 | tự động | |
| YC-14 | tự động | |
| YC-15 | tự động | |
| YC-16 | tự động | |
| YC-17 | tự động | Mở tệp Excel bằng Excel |
| YC-18 | tự động | Trình soạn cảnh và phần xem thử 3D |
| YC-19 | tự động | |
| YC-20 | tự động | |
| PC-01 | tự động | Bố cục trên máy thật |
| PC-02 | tay | Mở trang chủ với `?do=1` trên điện thoại, cuộn hết trang, đọc số khung hình |
| PC-03 | tự động | Đi hết trang bằng phím Tab; trình đọc màn hình |
| PC-04 | tự động | |
| PC-05 | tự động | |
| PC-06 | tự động | |
| PC-07 | tự động | Sau khi phát hành: mở `/docs/README.md` và `/package.json` trên web phải ra 404 |

## Trước mỗi lần phát hành

1. `npm test` đạt.
2. `npm run test:trang` và `npm run mockup:kiem` đạt.
3. Nếu có sửa 3D: mở trang chủ, một trang vở và Triển lãm trên một điện thoại thật.
4. Sau khi phát hành: gửi thử một phản hồi có chữ “thử”, thấy nó ở trang quản lý rồi xóa.
