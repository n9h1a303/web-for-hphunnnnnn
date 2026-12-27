# MH-07 Tự đối chiếu và thử sức

Tệp: `thu-suc.html`, `thu-suc.css`, `thu-suc.js`, `ho-chieu.js`. Yêu cầu: YC-09 đến YC-12. Mockup: [MH-07](../../mockup/MH-07.md).

## Ý tưởng

Bàn làm việc của người dựng kịch. Bốn phần là bốn đồ vật khác nhau: sổ nhắc vở, tờ chép, hàng đèn chân sân khấu, cuốn hộ chiếu. Người đọc mở trang ra là có sáu đoạn để thử ngay, không phải tự nhập gì.

Đây là phần từng bị dựng lệch. Nếu thấy mình đang làm một trang toàn tiêu đề, đoạn chữ và ô nhập giống nhau thì dừng lại và mở mockup.

## Đầu trang

`.ts-dau` dùng ảnh bàn viết, cao tối đa 78svh, chữ nằm bên phải ngoài vùng đèn. Tên trang Literata 500 cỡ `clamp(2.5rem, 5.6vw, 5.4rem)`. Từ 860 px trở xuống ảnh ở trên, chữ ở dưới.

## Sổ nhắc vở `#so`

- `#so-muc`: các đoạn xếp theo vở, đoạn tự chép nằm ở nhóm “Trang của bạn”. Đoạn đang mở có gạch chân vàng.
- `.so-che`: hai thẻ, thẻ đang chọn màu giấy nối liền trang trái.
- `#so-mo`: hai trang bằng nhau, giữa có bóng gáy sách. Trái là giấy, Cousine. Phải là sân khấu, nền `#1c1512`, có ảnh cảnh dẫn sang đúng đoạn ở trang Đối chiếu.
- `#so-chan`: lời nhắc hoặc điểm bên trái, nút bên phải.

**Tự tìm khác biệt.** Mỗi chi tiết là một nút `.but` có ô vuông. Trang phải: đánh dấu chi tiết đã đổi hoặc thêm, chữ thành vàng gạch lượn sóng. Trang trái: gạch bỏ dòng bị cắt. Thứ tự ở trang phải được xáo, nhưng lần nào mở cũng như nhau. Bấm Kiểm tra thì khóa các nút, dưới mỗi chi tiết hiện “Đúng” hoặc “Chưa đúng” kèm lý do, chân trang hiện điểm. Mỗi chi tiết ở mỗi trang tính một điểm, để trống đúng chỗ cũng là đúng.

**Xem đáp án đối chiếu.** Mỗi cặp nằm một hàng, trái và phải thẳng nhau, nhãn `.dau-but` nằm trên gáy sách mang màu của loại. Bên không có nội dung ghi rõ là không có.

Sáu đoạn nằm trong mảng `MAU` của `thu-suc.js`, mỗi chi tiết là `[loại, kịch bản, sân khấu]`. Trang phải mô tả cảnh 3D của web này, không phải vở diễn của đoàn kịch, và chân trang nói rõ điều đó. `?doan=coi-nho-2` mở thẳng một đoạn.

Từ 860 px trở xuống: hai trang xếp dọc, bỏ bóng gáy, nhãn nằm ở mép trên của mỗi cặp.

## Chép trang của bạn `#chep`

Nền giấy `#e5decf`, hai cột 0,78 và 1,22, cột trái dính. Biểu mẫu `#chep-dong`: tên đoạn, bốn nút loại (nút đang chọn mang màu của loại), hai ô chữ, ghi chú, nút ghi. Chọn Thêm thì ẩn ô kịch bản, chọn Cắt thì ẩn ô sân khấu.

Ghi xong: mở luôn trang vừa ghi ở chế độ đáp án, xóa ô chữ, giữ tên đoạn, trả con trỏ về ô đầu để ghi tiếp.

`#chep-bang` nằm trong phần gấp, nhận cả bảng:

```
# Tên đoạn
loại | kịch bản | sân khấu | ghi chú
```

Loại là giữ, đổi, cắt, thêm. Dòng sai bị bỏ qua và được nêu số dòng. Dấu `|` trong chữ đổi thành `/`. Bảng lưu nguyên dạng chữ trong khóa `kich-lqv-tu-doi-chieu`.

## Trắc nghiệm `#trac-nghiem`

Nền `#120507` có ánh đèn hắt từ dưới lên. Mỗi lần một câu trong `#cau`, ba lựa chọn cạnh nhau màu đỏ tối. Trả lời xong thì đáp án đúng thành vàng, hiện giải thích và đường dẫn nguồn, rồi mới có nút sang câu sau. Không đổi được câu đã trả lời. Năm đèn `#den` ở mép dưới: đúng thì sáng, sai thì tối, mỗi đèn có câu cho trình đọc màn hình.

Năm câu nằm trong mảng `HOI`: câu hỏi, ba lựa chọn, vị trí đúng, giải thích, nguồn. **Câu mới phải có nguồn, và đáp án phải có trong dòng thời gian ở trang Tư liệu.**

## Hộ chiếu `#ho-chieu`

Bìa đỏ da `.hc-bia` 0,8 phần, trang giấy `#hc-trang` 1,2 phần, lưới 2 × 2.

| Dấu | Tên | Có khi |
|---|---|---|
| `ho-so` | Người đọc hồ sơ | Cuộn tới cuối dòng thời gian ở Tư liệu |
| `diem-khac` | Con mắt tinh tường | Bấm Kiểm tra một đoạn |
| `doi-chieu` | Nhà phê bình tập sự | Ghi một trang của mình |
| `quiz` | Người giữ ký ức | Trả lời đủ năm câu, không cần đúng hết |

Dấu đã có: viền kép, nghiêng nhẹ, có ngày, mỗi dấu một hình. Dấu chưa có: ô nét đứt, dưới là đường dẫn tới việc cần làm. Vừa được đóng dấu thì `#bao` hiện 6 giây ở dưới thanh trên.

## Khi trình duyệt không cho lưu

Mọi thứ vẫn chạy trong lần mở ấy, và lời báo nói rõ trang sẽ mất khi đóng thẻ.

## Câu chữ

> Tự tìm khác biệt
> Xem đáp án đối chiếu
> Kiểm tra
> Làm lại
> Xem cảnh này diễn
> Trang phải mô tả bản dựng 3D minh họa của trang web này, không phải vở diễn của đoàn kịch.
> Ghi vào sổ
> Dán cả bảng một lần
> Còn thiếu nội dung. Hãy điền đủ các ô rồi ghi lại.
> Chưa đọc được đoạn nào. Kiểm tra lại dấu | và chữ giữ, đổi, cắt, thêm ở đầu dòng.
> Trình duyệt không cho lưu, nên trang này sẽ mất khi bạn đóng tab.
> Xóa mọi trang bạn đã chép trên trình duyệt này?
> Năm câu trước giờ mở màn
> Đèn đã sáng đủ. Mời bạn vào rạp.
> Trả lời lại từ đầu
> Bạn đã có đủ bốn con dấu.
> Chưa có con dấu nào. Làm xong mỗi việc ở trang bên, bạn được đóng một dấu.
