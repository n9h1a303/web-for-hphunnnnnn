# Hệ thống thiết kế

Giá trị ở đây lấy từ `kieu.css` và được `npm test` đối chiếu. Đổi một biến thì sửa cả hai nơi.

## Ý tưởng chung

Web là một nhà hát buổi tối. Nền gần đen, chữ màu kem, đồng thau làm màu nhấn, đỏ là màu rèm và màu của xung đột. Giấy màu ngà xuất hiện ở nơi nói về văn bản. Người xem phân biệt được “đang đọc” và “đang diễn” chỉ bằng nền: giấy là kịch bản, tối là sân khấu. Quy ước này giữ ở mọi trang.

## Màu

| Biến | Giá trị | Dùng cho |
|---|---|---|
| `--den` | `#080505` | Nền chung |
| `--kem` | `#f4e8cf` | Chữ chính trên nền tối, nút chính trên nền tối |
| `--kem-mo` | `#cdbfa6` | Chữ phụ trên nền tối |
| `--dong` | `#e0ad5c` | Gạch chân đường dẫn, trạng thái đang chọn, tên người nói ở phụ đề |
| `--do` | `#b3202a` | Nhãn, điểm nhấn đỏ |
| `--do-sau` | `#2a0709` | Đỏ tối để dành cho nền; hiện chưa trang nào dùng |
| `--cua` | `#1d7a70` | Xanh của cánh cửa; hiện chưa trang nào dùng |
| `--giay` | `#ece6d8` | Nền trang giấy |
| `--muc` | `#1f1a16` | Chữ trên giấy |
| `--muc-mo` | `#5d544a` | Chữ phụ trên giấy |

Màu riêng của từng phần:

| Nơi | Nền | Nhấn |
|---|---|---|
| Đối chiếu, Thử sức | `#14100e` và giấy | Đỏ bút chì `#a6342b` cho tên đoạn |
| Tủ kịch bản, trang vở | `#100b09` | Vàng `#f0c98a` cho câu tiêu biểu |
| Tư liệu | `#f3efe6`, kho hồ sơ `#e5decf` | Đỏ sẫm `#9b1c22` |
| Phản hồi, trắc nghiệm | `#120507` | Phiếu `#f1e8d5`, nút `#8b1a21` |
| Quản lý | `#f4f1ea` | `#8f1d25` |

Bốn loại thay đổi luôn mang một màu, kèm chữ, ở mọi nơi trong Thử sức: giữ `#2f6a47`, đổi `#8d5a0c`, cắt `#a11f22`, thêm `#1c6a72`.

Không truyền ý chỉ bằng màu. Ô đúng hoặc sai luôn có chữ “Đúng” hoặc “Chưa đúng”.

## Phông

Các phông nằm trong `font/`, có đủ dấu tiếng Việt. Mỗi phông có một việc.

| Biến | Phông | Độ đậm có sẵn | Chỉ dùng cho |
|---|---|---|---|
| `--hoa` | Viaoda Libre | 400 | Tên web ở thanh trên và chân trang, tên hai vở ở phần mở màn |
| `--than` | Hanken Grotesk | 400–700 | Chữ đọc, nút, nhãn; tiêu đề phần Hai thế hệ khán giả |
| `--doc` | Literata, có nghiêng | 400–600 | Tiêu đề các trang trong, chuyên luận, câu tiêu biểu, Chương trình |
| `--may` | Cousine | 400, 700 | Trích kịch bản, cảnh bàn viết, tên trang Đối chiếu, chữ trong con dấu |
| `--nho` | Imbue | 200–500 | Chỉ *Người trong cõi nhớ*: nhan đề và câu thoại |
| `--bang` | Anton | 400 | Chỉ *Tôi và chúng ta*, luôn in hoa |

Chữ “Lưu Quang Vũ” mạ vàng không phải phông. Đó là nét vẽ trong `3d/chu.json`, do `chu-vang.js` tô.

Chữ nền 1,0625 rem, dòng 1,6. Chữ đọc không nhỏ hơn 1 rem, trừ điện thoại nằm ngang. Bề rộng đoạn văn từ 44 đến 68 ký tự (`max-width` tính bằng `ch`). Tiêu đề dùng `clamp()` và `text-wrap: balance`, khoảng cách chữ âm nhẹ từ -0,02 đến -0,035 em. Trên giấy của Đối chiếu, tên trang siết tới -0,055 em vì Cousine vốn thưa.

## Khoảng cách và bố cục

- Lề hai bên của mọi trang là `--le`, giá trị `clamp(20px, 3.4vw, 56px)`. Nền luôn chạy hết bề ngang.
- Không có khung chứa chung ở giữa trang. Chỉ ba phần tự giới hạn bề rộng: Chương trình 1120 px, khán phòng và phiếu 940 px, hộ chiếu 1500 px.
- Phần lớn các phần có đệm trên dưới từ 60 đến 120 px. Hai phần cạnh nhau tách bằng màu nền, không bằng đường viền hay bóng.
- Chia cột lệch: giấy 0,78 và sân khấu 1,22. Riêng sổ nhắc vở chia đều vì nó là hai trang sách.

| Mốc | Chuyện gì đổi |
|---|---|
| ≤ 1000 px | Tư liệu còn một cột, ẩn mục lục bên |
| ≤ 980 px | Quản lý: phần xem thử lên trên phần soạn |
| ≤ 960 px | Thanh trên thu vào nút Mục lục |
| ≤ 860 px | Hai cột xếp thành một, giấy trước, sân khấu sau |
| ≤ 620 px | Hai ô cạnh nhau trong phiếu xếp dọc |
| rộng/cao ≤ 98/100 | Trang chủ dùng bố cục dọc: chữ ở đáy, hình ở trên |
| cao ≤ 520 px, nằm ngang | Chữ một bên, cảnh một bên, cỡ chữ tính theo chiều cao |

## Thành phần dùng chung

**Thanh trên `.dau`.** Cố định, đệm 20 px dọc. Cuộn xuống quá 160 px thì trượt lên khuất, cuộn ngược thì hiện lại. Qua 60% chiều cao màn hình thì có nền `rgb(8 5 5 / .86)`. Trang có cảnh toàn màn hình đặt thuộc tính `data-trong` để thay nền bằng dải tối mờ dần. Gạch chân 1 px chạy từ trái sang khi rê chuột, mục của trang hiện tại luôn có gạch. Từ 960 px trở xuống là nút cao 44 px, chữ “Mục lục” đổi thành “Đóng”, phím Esc đóng lại.

**Đường dẫn `.di`.** Đậm 600, gạch chân vàng 2 px, cao ít nhất 44 px. Rê chuột thì chữ chuyển vàng. Đây là cách mời sang phần khác ở mọi trang.

**Nút.** Phẳng, góc vuông, không bóng, cao 44 đến 56 px. Mỗi khu chỉ có một nút chính. Trên nền tối nút chính là kem chữ mực, trên giấy là đỏ `#8b1a21` chữ trắng. Nút phụ là viền 1 px. Trang quản lý bo góc 4 px vì là công cụ làm việc, không thuộc nhà hát.

**Nhóm chọn một.** Mục đang chọn mang `aria-pressed="true"` hoặc là ô radio thật bị ẩn. Hai dáng: thẻ đặc nối với nền phía dưới (`.vo-chon`, `.so-che`), và chữ gạch chân vàng (`.so-muc`, `.ban-den label`).

**Ô nhập.** Nhãn ở trên, viền 1 px, góc vuông, nền sáng hơn giấy một chút, cao ít nhất 48 px.

**Khung diễn `.man`.** Mô tả ở [03-vo.md](man-hinh/03-vo.md).

**Chân trang `.cuoi`.** Ba cột 1,5 : 0,7 : 0,7, nền `#0c0606`. Hai cột khi hẹp. Trang chủ không có mục “Trang chủ”.

**Viền khi dùng bàn phím.** 2 px màu `--dong`, cách 4 px. Trên giấy đổi sang đỏ để đủ tương phản.

## Chuyển động

- Chuyển động phải nói điều gì đó về nội dung: gõ chữ cho bản thảo, từ mờ thành rõ cho ký ức, va vào nhau cho xung đột, rèm mở cho tên trang.
- Màu nền và màu chữ đổi trong 0,2 đến 0,3 giây. Thanh trên trượt 0,45 giây.
- Không dùng hiệu ứng “trồi lên khi cuộn tới” lặp lại ở mọi khối. Hai cột Hai thế hệ là ngoại lệ có chủ ý: trái từ trái vào, phải từ phải vào.
- Trang chủ không giành quyền cuộn. Vị trí cuộn thật được làm mượt rồi mới đưa vào chữ và máy quay.
- Chỉ `transform` và `opacity` được chuyển động liên tục. Độ mờ thì chồng hai bản sẵn, một rõ một mờ, rồi đổi độ trong. Mờ lại từng khung hình làm điện thoại giật.
- Có `prefers-reduced-motion` thì bỏ trượt và lao, giữ gõ chữ, mờ hiện và ánh sáng. Khung diễn không tự chạy.

## Mỗi trang một dáng

| Màn | Hình ảnh chủ đạo | Cách đặt chữ | Chuyển động riêng |
|---|---|---|---|
| Mở màn | Rèm nhung và chữ mạ vàng | Giữa, chiếm gần hết khung | Nét bút viết ra, vệt sáng quét, đốm sáng nhỏ |
| Bàn viết | Bản thảo dưới đèn | Phải, rồi trái, rồi giữa đáy | Gõ từng ký tự, có con trỏ |
| Cánh cửa | Cửa chớp mở ra căn phòng cũ | Trái so le, rồi đáy | Mờ thành rõ |
| Phòng họp | Bàn họp và bánh răng | Hết bề ngang, hai bên, rồi trái | Lao vào, trượt, dập theo nấc |
| Chương trình | Tờ chương trình in | Hàng có dấu chấm dẫn | Mở ngang từ giữa, nền đỏ trải ra khi rê |
| Tủ kịch bản | Hàng ảnh lớn đổi bên | Cạnh hình | Rê chuột thì cảnh chạy |
| Trang vở, Đối chiếu | Trang kịch cạnh sân khấu | Giấy trái, sân khấu phải | Cuộn tới thì diễn |
| Triển lãm | Bàn đèn | Câu thoại lớn ở đáy cảnh | Đèn đổi màu dần |
| Hai thế hệ | Nền chia đôi | Đối xứng qua đường chia | Hai bên trượt vào |
| Tư liệu | Trang sách | Một cột 44 rem | Không có |
| Sổ nhắc vở | Sách mở hai trang | Hai trang đối nhau | Không có |
| Trắc nghiệm | Đèn chân sân khấu | Giữa | Đèn sáng dần |
| Hộ chiếu | Bìa da và trang giấy | Bìa trái, dấu phải | Dấu đóng xuống |
| Phản hồi | Hàng ghế nhìn từ sân khấu | Giữa, rồi phiếu có mép răng | Ghế sáng lên |
| Quản lý | Bàn giấy | Dày, dễ quét mắt | Không có |

## Lời văn trên giao diện

- Xưng “bạn” với người đọc. Câu ngắn, nói việc cụ thể: “Cuộn để mở màn”, “Để lại phản hồi về vở này”.
- Nút là động từ. Tiêu đề không có dấu chấm.
- Báo lỗi nói chuyện gì đã xảy ra, cái gì còn giữ được, và làm gì tiếp. Ví dụ: “Chưa gửi được phản hồi, nhưng bản viết đã được giữ trên máy này. Hãy kiểm tra mạng rồi bấm gửi lại.”
- Ngoặc kép kiểu “ ”. Tên tác phẩm in nghiêng bằng thẻ `cite` khi nằm trong câu.
- Không dòng chữ nhỏ in hoa phía trên tiêu đề, không số thứ tự trang trí, không biểu tượng cảm xúc.

## Không dùng

Thẻ bo góc có bóng xếp lưới, nền chuyển màu tím xanh, kính mờ, chữ chạy ngang, con trỏ tự chế, khung chứa chung ở giữa trang, thư viện biểu tượng, ảnh từ nơi khác.
