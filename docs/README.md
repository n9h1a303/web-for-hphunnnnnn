# Tài liệu dự án Kịch Lưu Quang Vũ

| Tài liệu | Trả lời câu hỏi |
|---|---|
| [Giới thiệu web](../GIOI_THIEU_WEB.md) (bản Word cùng tên) | Web nói gì, từng phần có ý nghĩa gì |
| [Hướng dẫn sử dụng](../HUONG_DAN.md) | Mở, đưa lên mạng và quản lý web thế nào |
| [00 Nguyên tắc](spec/00-nguyen-tac.md) | Điều gì không được phá khi sửa |
| [01 Yêu cầu](spec/01-yeu-cau.md) | Web phải làm được gì, thế nào là đạt |
| [02 Thiết kế](spec/02-thiet-ke.md) | Các phần ghép với nhau ra sao, dữ liệu và API |
| [03 Màn hình](spec/03-man-hinh.md) | Từng trang có gì, ở từng trạng thái |
| [04 Kiểm thử](spec/04-kiem-thu.md) | Yêu cầu nào được kiểm bằng cách nào |
| [05 Quyết định](spec/05-quyet-dinh.md) | Vì sao chọn cách này |
| [06 Việc còn lại](spec/06-viec-con-lai.md) | Điều chưa rõ, chưa làm, chưa kiểm |
| [Mẫu tính năng](spec/mau-tinh-nang.md) | Khung để viết spec cho phần mới |

**Trạng thái: chờ chủ dự án duyệt.** Code có trước, spec được viết lại từ code đang chạy ngày 27/12/2026. Vì thế spec mô tả đúng web hiện tại, nhưng chưa có ai xác nhận mọi hành vi ấy đều là điều mong muốn.

## Quy trình khi thay đổi

1. **Yêu cầu.** Thêm hoặc sửa mục `YC-..` trong 01, có tiêu chí đạt. Phần lớn thì chép mẫu tính năng ra một tệp riêng. Chủ dự án duyệt.
2. **Thiết kế.** Cập nhật 02 và 03 nếu đụng tới dữ liệu, API hoặc màn hình. Chọn giữa nhiều cách thì ghi vào 05.
3. **Bài thử.** Viết bài thử có gắn mã, ví dụ `[YC-13]`, và thêm dòng vào 04. Bài thử phải trượt trước khi viết code.
4. **Code.** Sửa cho tới khi đạt.
5. **Đồng bộ.** Chạy `npm test`. Lệnh này báo lỗi nếu spec và code lệch nhau.
6. **Phát hành** theo HUONG_DAN.

Sửa lỗi nhỏ không đổi hành vi thì chỉ cần bước 3 đến 6.

Khi code và spec khác nhau, **không tự sửa spec cho khớp code**. Hỏi xem bên nào đúng trước.

## Lệnh

```
npm test             bài thử máy chủ + kiểm tra đồng bộ (không cần cài gì, Node 24 trở lên)
npm run test:trang   bài thử giao diện trong trình duyệt
npm run dong-bo      chỉ kiểm tra đồng bộ
npm run word         tạo lại GIOI_THIEU_WEB.docx từ bản .md
```

`test:trang` cần cài một lần: `npm install --no-save playwright` rồi `npx playwright install chromium`. `word` cần `npm install --no-save docx`. Các gói này chỉ dùng trên máy, web chạy không cần tới.
