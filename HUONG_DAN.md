# Không gian Tiếp nhận số — Kịch Lưu Quang Vũ

Phiên bản giao diện **nền sáng, 100% thuần Việt, trang nhã và dễ đọc** (lấy cảm hứng từ **Literary Hub**, **Google Arts & Culture**, **Bảo tàng Mỹ thuật Việt Nam — VNFAM** và **Chuyên trang Đặc biệt Báo Nhân Dân**), tối ưu cho việc đọc văn bản kịch, trình chiếu bảo vệ khóa luận trước hội đồng thầy cô U40–U50 và mở xem trên cả máy tính lẫn điện thoại.

## Cấu trúc 4 trang chính
1. `index.html` — **Trang chủ (có Mở màn Rèm nhung 3D WebGL)**: Đầu trang là sân khấu rèm nhung đỏ 3D chân thực (Three.js PBR velvet sheen, đổ bóng mềm thời gian thực, ánh đèn spotlight và hạt bụi ánh sáng); cuộn chuột từ từ (hoặc bấm nút *"Mở màn sân khấu"*) rèm sẽ vén sang hai bên để mở vào trang chủ nền sáng chuẩn khóa luận.
2. `doi-chieu.html` — **Từ Văn bản đến Sân khấu**: Bố cục 2 cột nền sáng song song (Trái: nguyên tác văn bản văn học; Phải: giải mã dàn dựng sân khấu, không gian, ánh sáng, âm thanh và bảng so sánh đọc giấy ↔ xem sân khấu).
3. `trien-lam.html` — **Triển lãm Tiếp nhận số**: Trải nghiệm đổi sắc thái ánh sáng sân khấu, so sánh tiếp nhận giữa khán giả 1980s và công chúng số hôm nay, cùng Sổ lưu bút tiếp nhận (*Góc Cõi Nhớ*).
4. `tu-lieu.html` — **Chuyên đề & Thư viện Tư liệu**: Bài đọc chuyên đề dạng Longform, kho hồ sơ có bộ lọc theo chủ đề và danh mục tài liệu tham khảo.

## Cách mở xem & Publish cho mọi người xem
* **Xem ngay trên máy:** Mở trực tiếp file `index.html` bằng Chrome/Edge, hoặc chạy `python3 -m http.server 8080` trong thư mục này rồi vào `http://localhost:8080`.
* **Publish lên mạng miễn phí (30 giây):** Vào `https://app.netlify.com/drop`, kéo thả **nguyên thư mục `khong-gian-luu-quang-vu`** vào khung thả là có link web công khai ngay.
* **Import vào Figma (nếu cần):** Sau khi có link Netlify, mở Figma → chạy plugin **`html.to.design`** → dán từng link (`index.html`, `doi-chieu.html`, `trien-lam.html`, `tu-lieu.html`) ở chế độ Desktop 1440px để chuyển thành layer Figma chỉnh sửa được.
