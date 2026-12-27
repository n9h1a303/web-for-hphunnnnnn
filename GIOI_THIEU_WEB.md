# Giới thiệu website Kịch Lưu Quang Vũ

Tài liệu này giải thích vì sao trang web được dựng như hiện nay, nó vận hành ra sao, và mỗi trang, mỗi đoạn cuộn nói điều gì.

Địa chỉ: https://kichluuquangvu.tnnghia471.workers.dev

## 1. Ý tưởng

Khóa luận khảo sát sự chuyển đổi từ văn bản văn học đến kịch sân khấu trong kịch Lưu Quang Vũ, qua hai vở *Người trong cõi nhớ* và *Tôi và chúng ta*, rồi ứng dụng kết quả đó để xây dựng một không gian tiếp nhận số. Trang web chính là không gian ấy.

Vấn đề đặt ra khá cụ thể. Người đọc hôm nay thường chỉ gặp kịch Lưu Quang Vũ trên trang in. Một dòng chỉ dẫn như “phía sau cao hơn một bậc là vùng sáng dịu” đọc lên thì ngắn, nhưng trên sân khấu nó quyết định chỗ đứng, độ cao và ánh đèn. Bài viết thông thường chỉ có thể kể lại điều đó. Trang web cho người đọc **nhìn thấy** nó: cùng một đoạn kịch, một bên là chữ, một bên là cảnh diễn.

Vì vậy cả trang web được dựng như một buổi đi xem kịch. Người đọc đến khi màn còn đóng, cuộn chuột để mở màn, đi từ bàn viết của tác giả sang không gian của từng vở, rồi màn khép và tờ chương trình hiện ra. Sau đó họ chọn phần muốn xem kỹ, tự tay thử, và cuối cùng ngồi vào một chiếc ghế để viết cảm nhận.

Thứ tự ấy cũng là mạch của khóa luận:

| Bước của khóa luận | Phần tương ứng trên web |
|---|---|
| Văn bản văn học | Cảnh bàn viết ở trang chủ |
| Chuyển từ văn bản sang sân khấu | Cảnh cánh cửa, cảnh phòng họp, trang Văn bản và sân khấu, Tủ kịch bản |
| Cơ sở lý luận | Trang Tư liệu |
| Người tiếp nhận tham gia | Trang Triển lãm, Thử sức, Phản hồi độc giả |

## 2. Web vận hành như thế nào

**Ở trang chủ, cuộn chuột chính là thời gian của buổi diễn.** Vị trí cuộn quyết định máy quay đứng ở đâu, đèn sáng tới mức nào và dòng chữ nào đang hiện. Cuộn xuống thì cảnh diễn tiếp, cuộn lên thì cảnh lùi lại. Người đọc giữ nhịp, giống như tự lật trang kịch bản.

**Ở các trang còn lại, sân khấu nằm trong khung.** Mỗi cảnh diễn 3D tự chạy một lần khi người đọc cuộn tới. Sau đó có thể dừng, kéo tới giây bất kỳ, bấm vào một mốc để nhảy tới đúng lúc đó, bật tiếng, hoặc đổi chỗ nhìn: theo máy quay, từ ghế khán giả, hay từ trên xuống.

**Các cảnh 3D được vẽ trực tiếp trên máy người xem**, không phải video quay sẵn, nên mới đổi được góc nhìn và ánh sáng. Máy yếu thì web tự vẽ ít chi tiết hơn để giữ chuyển động mượt. Máy không vẽ được 3D vẫn xem được trang chủ bằng ảnh chụp sẵn từ chính các cảnh đó, và ở các trang khác vẫn đọc được phần mô tả diễn biến.

**Phản hồi của độc giả được gửi về một kho dữ liệu riêng.** Người làm khóa luận đăng nhập trang quản lý để đọc, ghi chú và xuất ra Excel.

## 3. Trang chủ: từng đoạn cuộn

### 3.1. Mở màn

![Màn nhung còn đóng khi vừa vào trang](docs/anh/01-mo-man.jpg)

**Người xem thấy** tấm màn nhung đỏ đang đóng, tên Lưu Quang Vũ mạ vàng, dòng “Từ văn bản văn học đến kịch sân khấu”, tên đề tài và hai vở được khảo sát.

**Đoạn này cho biết** trang web nói về ai, về vấn đề gì, dựa trên tác phẩm nào.

**Vì sao dựng như vậy:** màn đóng là khoảnh khắc trước khi vở diễn bắt đầu. Màn chỉ mở khi người đọc cuộn, nên hành động đầu tiên trên trang là tự tay mở màn. Tấm màn được mô phỏng như vải thật, có nếp gấp và sức nặng, và lay nhẹ khi rê chuột qua. Đây là nơi duy nhất dùng chữ mạ vàng, để phần mở đầu khác hẳn các phần sau.

### 3.2. Bàn viết: lớp văn bản văn học

![Bàn viết ban đêm dưới một ngọn đèn](docs/anh/02-ban-viet.jpg)

**Người xem thấy** một bàn viết ban đêm, chỉ có một ngọn đèn, bản thảo và vài tờ giấy rơi xuống. Chữ hiện từng ký tự như đang được gõ máy.

**Đoạn này cho biết** kịch bắt đầu trên trang giấy, bằng lời thoại giàu nhạc tính và những chỉ dẫn sân khấu ngắn. Trong các chỉ dẫn ấy đã có sẵn không gian, độ cao và khoảng lặng. Câu then chốt ví văn bản kịch như “bản tổng phổ mở”, chờ ánh sáng và sự đồng sáng tạo trên sàn diễn.

**Vì sao dựng như vậy:** khung cảnh tĩnh, tối và vắng bóng người viết, đúng với giai đoạn tác phẩm mới tồn tại bằng chữ. Kiểu chữ máy đánh chữ được dùng lại ở mọi nơi có trích kịch bản, nên người đọc nhận ra ngay đâu là văn bản. Cuối đoạn có đường dẫn sang phần lý luận.

### 3.3. Cánh cửa: *Người trong cõi nhớ*

![Cánh cửa còn khép, ánh sáng lọt qua khe](docs/anh/03-canh-cua.jpg)

![Căn phòng phía sau cánh cửa](docs/anh/04-can-phong.jpg)

**Người xem thấy** một cánh cửa gỗ trong đêm, ánh sáng lọt qua khe. Máy quay tiến lại, cửa mở, và phía sau là một căn phòng cũ đầy nắng với tủ gỗ, ghế gỗ, đồng hồ, đèn dầu.

**Đoạn này cho biết** cách ba dòng chỉ dẫn về “không gian mơ hồ” trở thành không gian Ba Cõi trên sân khấu: cõi người đang sống, cõi người đã khuất, và cõi thứ ba là trí nhớ của người ở lại. Câu thoại về việc còn sống trong lòng người khác hiện ra khi máy quay đã vào trong phòng.

**Vì sao dựng như vậy:** cánh cửa là ranh giới giữa hai cõi. Bên ngoài lạnh và tối là hiện tại, bên trong ấm và sáng là ký ức. Người đọc phải đi qua cửa mới gặp câu thoại, tức là đi vào cõi nhớ trước khi được nghe giải thích về nó. Chữ hiện ra từ mờ đến rõ, như một điều đang được nhớ lại.

### 3.4. Phòng họp: *Tôi và chúng ta*

![Bàn họp chia hai phe: sổ sách và bản vẽ](docs/anh/05-phong-hop.jpg)

![Lời Hoàng Việt hiện cùng bộ bánh răng](docs/anh/06-loi-hoang-viet.jpg)

**Người xem thấy** phòng họp của Xí nghiệp Thắng Lợi. Một phía bàn là chồng sổ sách của Nguyễn Chính và Trương, phía kia là bản vẽ của Hoàng Việt và Lê Sơn. Nắng dần tràn vào phía bản vẽ, bộ bánh răng trên tường bắt đầu quay, và lời Hoàng Việt hiện lớn.

**Đoạn này cho biết** xung đột của vở: cơ chế cũ và cách làm mới đối mặt nhau qua một chiếc bàn. Lời Hoàng Việt chống lại một cái “chúng ta” trừu tượng bỏ quên con người cụ thể.

**Vì sao dựng như vậy:** ở đây không có nhân vật nào, chỉ có đồ vật đứng thay cho hai lập trường. Người đọc hiểu mâu thuẫn chỉ bằng cách nhìn căn phòng, và đó cũng là cách sân khấu dùng đạo cụ để nói. Bánh răng đứng yên rồi quay là hình ảnh của bộ máy trì trệ bắt đầu chuyển động. Chữ đậm, trượt vào từ hai phía và va nhau, trái hẳn với chữ mờ ảo ở đoạn trước, vì hai vở có hai giọng khác nhau.

### 3.5. Khép màn và Chương trình

![Tờ chương trình sau khi màn khép](docs/anh/07-chuong-trinh.jpg)

**Người xem thấy** màn khép lại, rồi danh sách các phần được trình bày như tờ chương trình phát ở rạp.

**Đoạn này dùng để** chuyển từ xem sang tự tìm hiểu. Mỗi dòng dẫn tới một trang và nói trước trang ấy có gì.

## 4. Các trang còn lại

### 4.1. Tủ kịch bản và trang riêng của từng vở

![Tủ kịch bản](docs/anh/08-tu-kich.jpg)

**Tủ kịch bản** là nơi chọn vở. Mỗi vở có hình, năm, đoạn tóm tắt và một câu thoại tiêu biểu. Trên máy tính, rê chuột vào thì đoạn trích diễn chạy thử.

![Trang riêng của vở Người trong cõi nhớ](docs/anh/09-trang-vo.jpg)

**Trang riêng của vở** mở đầu bằng một đoạn giới thiệu khoảng nửa phút, rồi tới ba cảnh. Bên cạnh mỗi cảnh là trích đoạn kịch bản và ý nghĩa khi đoạn ấy lên sân khấu.

**Trang này trả lời câu hỏi:** nếu trang kịch này được dựng, nó sẽ trông ra sao? Đây là phần gợi tò mò, để người chưa biết vở muốn đọc tiếp.

### 4.2. Văn bản và sân khấu

![Đối chiếu cảnh Tuyên ngôn Đổi Mới](docs/anh/10-doi-chieu.jpg)

Đây là **trang trung tâm của khóa luận**. Bên trái là trang kịch bản, bên phải là chính đoạn ấy khi được dựng. Mỗi vở có ba đoạn:

| Vở | Đoạn | Điều cần chú ý |
|---|---|---|
| *Người trong cõi nhớ* | Không gian ba cõi | Bục cao và màn voan chia hai cõi trên cùng một sàn diễn |
| | Lời thoại triết lý | Nhà văn bước ra gần khán giả, mọi người khác đứng yên |
| | Khoảng lặng ánh sáng | Đèn thu lại còn một vệt trên mặt Bích |
| *Tôi và chúng ta* | Chiếc bàn họp | Chiếc bàn trở thành ranh giới giữa hai phe |
| | Tuyên ngôn Đổi Mới | Hoàng Việt bước vòng qua mép bàn, lời nói thành hành động |
| | Kỹ sư Lê Sơn | Lê Sơn rời ghế, sang đứng cạnh Hoàng Việt |

Mỗi đoạn được phân tích theo cùng một khung: không gian và vị trí nhân vật, ánh sáng và âm thanh, ý nghĩa của sự chuyển mã. Hai ô “Khi đọc trên trang giấy” và “Khi xem trên sân khấu” đặt hai cách tiếp nhận cạnh nhau. Nhờ khung giống nhau, người đọc so sánh được đoạn này với đoạn khác.

### 4.3. Triển lãm tiếp nhận

![Bàn điều khiển ánh sáng](docs/anh/11-trien-lam.jpg)

**Phần đầu là một thí nghiệm nhỏ.** Người đọc giữ nguyên một câu thoại rồi đổi đèn: vàng ấm, xanh trầm hoặc đỏ tương phản. Lời không đổi mà cảm giác đổi, cho thấy ánh sáng cũng là một cách diễn giải văn bản. Trang có gợi ý âm thanh nền cho từng kiểu đèn, ở dạng mô tả bằng chữ.

**Phần sau so sánh hai thế hệ khán giả**, người xem thời Đổi Mới và công chúng hôm nay, theo khái niệm “tầm đón đợi” của H. R. Jauss: mỗi thời mang vào rạp những kinh nghiệm và câu hỏi khác nhau, nên nhận về những điều khác nhau.

### 4.4. Tư liệu

![Dòng thời gian tác giả và bản dựng](docs/anh/12-tu-lieu.jpg)

Trang này là chỗ dựa lý luận, trình bày như một trang sách để đọc lâu. Có bốn phần:

- **Bài chuyên luận** về tính lưỡng diện của văn bản kịch: vừa là tác phẩm để đọc, vừa là bản thiết kế để diễn.
- **Tác giả và bản dựng**: các mốc từ 1948 đến 2026, mỗi mốc có đường dẫn tới nguồn báo.
- **Kho hồ sơ**: sáu hướng nghiên cứu, lọc được theo từng vở hoặc theo lý luận. Hiện mỗi mục là phần tóm tắt, chưa có tài liệu đầy đủ để mở ra.
- **Tài liệu tham khảo.**

### 4.5. Thử sức

![Sổ nhắc vở: kịch bản bên trái, sân khấu bên phải](docs/anh/13-thu-suc.jpg)

Các trang trước đưa sẵn lời giải thích. Trang này để người đọc **tự làm việc của người nghiên cứu**.

- **Sổ nhắc vở.** Người đọc đánh dấu chi tiết sân khấu đã đổi hoặc thêm so với kịch bản, rồi xem đáp án. Mỗi chi tiết thuộc một trong bốn loại: giữ, đổi, cắt, thêm. Bốn loại này là cách nói đơn giản về các thao tác chuyển từ văn bản sang sân khấu.
- **Chép trang của bạn.** Ai có kịch bản hoặc vừa xem một bản diễn khác có thể tự lập bảng đối chiếu. Bảng chỉ lưu trên máy của họ.
- **Năm câu trước giờ mở màn.** Trả lời đúng thì một ngọn đèn chân sân khấu sáng lên. Đáp án có trong trang Tư liệu.
- **Hộ chiếu sân khấu.** Làm xong mỗi việc được đóng một con dấu, để người đọc biết mình còn phần nào chưa xem.

### 4.6. Phản hồi độc giả

![Chọn ghế trong khán phòng](docs/anh/14-phan-hoi.jpg)

Người đọc chọn một ghế rồi điền phiếu: nói về vở nào, đã gặp vở qua đường nào, cảm xúc còn lại, câu thoại nhớ nhất và cảm nhận. Chỉ cần chọn vở và viết cảm nhận, các mục khác có thể bỏ qua.

**Trang này khép lại mạch của khóa luận.** Vở kịch chỉ trọn vẹn khi có người tiếp nhận, nên trang web dành chỗ cuối cho tiếng nói của họ. Các phiếu cũng là dữ liệu cho phần nghiên cứu tiếp nhận: so sánh được người đã đọc với người đã xem, và biết cảm xúc nào được nhắc nhiều.

Người gửi tự chọn có cho khóa luận trích dẫn hay không. Trang web không lưu địa chỉ mạng của người gửi và không bắt buộc ghi tên.

### 4.7. Trang quản lý

Trang này dành cho người làm khóa luận, phải có mật khẩu và không có đường dẫn nào từ các trang công khai. Trang có ba phần:

- **Phản hồi:** đọc, lọc, ghi chú, xóa và xuất Excel.
- **Tác phẩm:** thêm vở mới, sửa, ẩn, đổi thứ tự. Cảnh mới được ghép từ các bối cảnh, nhân vật và động tác có sẵn, nên không gian này có thể mở rộng ra ngoài hai vở ban đầu.
- **Thống kê:** số phiếu theo vở, cảm xúc, người viết và từng tuần.

## 5. Phần 3D: làm bằng gì và nên hiểu thế nào

Đồ đạc và chất liệu lấy từ kho Poly Haven. Nhân vật dựng bằng MakeHuman. Hai nguồn này đều cho dùng tự do. Động tác lấy từ dữ liệu ghi chuyển động người thật của Đại học Carnegie Mellon, sau đó được chỉnh để bước chân bám sàn và bàn tay cử động.

**Các cảnh 3D là bản dựng minh họa của khóa luận, không phải hình ảnh vở diễn của nhà hát nào.** Chúng được dàn dựng theo lời thoại, chỉ dẫn và phần phân tích trong khóa luận. Điều này có ghi trên trang. Khi trình bày cũng nên nói rõ, để người nghe không hiểu nhầm đây là tư liệu của Nhà hát Kịch Việt Nam hay Nhà hát Kịch Hà Nội.

## 6. Những câu có thể được hỏi

**Vì sao dùng 3D mà không dùng ảnh hay video vở diễn?** Video chỉ có một góc máy và một cách dựng. Cảnh 3D cho dừng lại, đổi góc nhìn và đổi ánh sáng, nên người đọc thấy được từng lựa chọn dàn dựng. Nhờ thế trang web cũng không phải dùng hình ảnh của nhà hát.

**Phần 3D có làm lấn át văn bản không?** Mỗi cảnh ở trang đối chiếu luôn đứng cạnh trích đoạn của nó. Phần diễn giải và các mốc thời gian cũng bám theo chỉ dẫn trong kịch bản.

**“Không gian tiếp nhận số” khác một trang giới thiệu tác phẩm ở điểm nào?** Trang giới thiệu chỉ đưa thông tin một chiều. Ở đây người đọc điều khiển buổi diễn, tự đối chiếu, thử đổi ánh sáng và để lại phản hồi. Phản hồi ấy lại trở thành dữ liệu nghiên cứu.

**Web mở rộng được không?** Được. Có thể thêm vở mới từ trang quản lý bằng bối cảnh và nhân vật sẵn có. Muốn có bối cảnh hoặc nhân vật hoàn toàn mới thì phải dựng thêm mô hình.

## 7. Cần đối chiếu lại trước khi trình bày

Những điểm dưới đây chưa kiểm tra được với bản in. Nên xem lại vì hội đồng có thể hỏi nguồn.

1. **Câu trích của *Người trong cõi nhớ*.** Web ghi “Con người chỉ thực sự tan biến khi không còn sống trong lòng người khác nữa”. [Báo Văn hóa](https://baovanhoa.vn/nghe-thuat/chuong-trinh-nghe-thuat-tuong-nho-tac-gia-luu-quang-vu-100111.html) dẫn lời nhân vật là “người ta chỉ chết hẳn khi không còn sống trong lòng người khác nữa”.
2. **Năm 1982 của vở này.** Chưa tìm được nguồn xác nhận.
3. **Sáu trích đoạn ở trang Văn bản và sân khấu, và câu “Những gì cần làm cho cuộc đời và tình yêu…” trong phiếu phản hồi** chưa ghi số trang của bản in.
4. **Nhận định khán giả thập niên 1980 thường vỗ tay giữa màn** ở đoạn Tuyên ngôn Đổi Mới chưa có nguồn.
5. **Tên đạo diễn bản dựng 2022.** Tài liệu tham khảo ghi Trịnh Mai Nguyên, còn báo Đại Đoàn Kết và Báo Văn hóa ghi Trịnh Mai Nguyễn.
