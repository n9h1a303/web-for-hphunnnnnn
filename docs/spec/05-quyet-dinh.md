# 05 Quyết định

| Mã | Quyết định | Vì sao | Cái giá |
|---|---|---|---|
| QD-01 | Trang tĩnh, không framework, không build | Ít thứ phải bảo trì; chép thư mục sang máy khác là chạy; sửa chữ ngay trong tệp | Thanh trên và chân trang lặp lại ở từng trang, phải sửa đồng loạt |
| QD-02 | Vẽ 3D ngay trên máy người xem, không dùng video | Đổi được góc nhìn, ánh sáng, tua được; nhẹ hơn video nhiều góc | Phải lo máy yếu |
| QD-03 | Vẽ 3D ở luồng riêng | Chữ và cuộn không bị khựng theo hình | Cần đường dự phòng cho trình duyệt không hỗ trợ |
| QD-04 | Máy đuối thì giảm độ nét, không bỏ cảnh | Chủ dự án yêu cầu điện thoại và máy tính giống nhau | Hình 3D mềm hơn trên điện thoại |
| QD-05 | Cảnh diễn là dữ liệu JSON, mọi thứ là hàm của thời gian | Tua được; thêm vở không cần sửa code | Động tác giới hạn trong kho có sẵn |
| QD-06 | Chuyển từ Netlify sang Cloudflare Workers và D1 | Bỏ nhãn quảng cáo; tệp, API và dữ liệu cùng một nơi | Phiếu gửi ở địa chỉ cũ nằm lại Netlify |
| QD-07 | Một bảng D1 chứa JSON | Đủ cho số phiếu dự kiến, đổi cấu trúc dễ | Không lọc được bằng SQL theo từng trường; trang quản lý tải mọi phiếu |
| QD-08 | Một mật khẩu quản lý, tối thiểu 8 ký tự | Chỉ một nhóm nhỏ dùng; chủ dự án chọn mức 8 | Không biết ai đã làm gì; bù lại bằng giới hạn số lần thử |
| QD-09 | Phiếu nhắc vở và con dấu chỉ lưu trên máy | Không cần tài khoản, không giữ dữ liệu người đọc | Đổi máy hoặc xóa trình duyệt là mất |
| QD-10 | Mã 3D có số `?v=` và luôn hỏi bản mới | Điện thoại từng ghép mã cũ với mã mới, làm hỏng 3D | Phải nhớ tăng số khi sửa |
| QD-11 | Spec là tệp Markdown trong kho | Đi cùng code, đọc không cần công cụ | Phải tự giữ kỷ luật; `npm run dong-bo` giúp phát hiện lệch |
