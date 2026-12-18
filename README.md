# Vườn của Bánh Mì

## Phiên bản 6.0 · Những người bạn trong làng

Giải nén và mở index.html trên máy tính. Để cập nhật trang đang chơi, đóng các thẻ game, thay toàn bộ bộ tệp tại đúng địa chỉ cũ, kể cả art, fonts, game.js và sw.js. Mở lại khi có mạng để cập nhật bộ nhớ đệm. Giữ nguyên dữ liệu trang, trình duyệt và thiết bị. Tiến trình vẫn lưu cục bộ theo địa chỉ web. Mở tệp trực tiếp trên máy có thể tạo vườn riêng.

Trong Máy ảnh, chọn Bạn trong làng để cả năm người cùng chụp ảnh, kể cả ngoài giờ sinh hoạt. Quay lại vườn để họ tiếp tục lịch thường ngày. Chọn Nhà hoa để chụp mặt tiền. Thử góc Hồ sen lúc hoàng hôn và bật chất lượng cao trong Cài đặt để xem phản chiếu. Khi tốc độ khung hình giảm, game tự giảm chi tiết và bóng. Các cụm cỏ được tạo gần máy ảnh và thu hồi khi đi xa.

Năm cư dân có mô hình Blender, biểu cảm và chuyển động dựng trong Three.js. Cảnh quan kết hợp mô hình GLB và hình học sinh bằng mã. Không cần cài Blender để chơi. Các hiệu ứng ánh sáng trong sương và khúc xạ được mô phỏng trong trình duyệt.

### Dành cho người sửa mã

Dùng Node.js và npm install trong thư mục này. Chạy npm test để kiểm tra, npm run build để đóng gói game.js. Chỉ khi chỉnh mô hình năm cư dân mới cần Blender 4.3 và hai lệnh sau.

```sh
blender -b --python-exit-code 1 -P tools/villagers.py
node tools/offline.mjs
```

Khi phát hành bản khác, đổi số bộ nhớ đệm trong sw.js. Ghi chú bên dưới là lịch sử dự án.

## Phiên bản 5.2 · Bánh Mì và Pate

Giải nén toàn bộ. Trên máy tính mở index.html. Nếu đã chơi trên web, chép toàn bộ thư mục lên đúng địa chỉ cũ, gồm cả art và fonts. Đóng các thẻ game rồi mở lại khi có mạng. Không xóa dữ liệu trình duyệt. Bản này vẫn lưu riêng trên từng máy. Các ghi chú cập nhật ở phiên bản cũ phía dưới chỉ để tham khảo.

Vào Cài đặt → Chi tiết nhân vật. Mặc định Tự động, tăng chi tiết khi đến gần và giảm tải khi tốc độ khung hình thấp. Chế độ Đầy đủ giữ mô hình Blender cả lúc đi bộ, có thể làm máy nóng hoặc giật. Nếu máy yếu, chọn Tiết kiệm. Thử Máy ảnh → Cận cảnh → Vẫy chào, sau đó nhấn Mờ nền.

Game chạy Three.js. Không cần cài Blender hay Unreal. Tệp art/atelier.bin chứa hình học và đường trục lông từ Blender. art/atelier.js chứa cùng dữ liệu để mở trực tiếp trên máy tính. Cả hai đều cần giữ trong gói phát hành. Khi chơi qua web, trình duyệt chỉ cần tải bản nhị phân. Nếu thư mục art bị thiếu tệp mới, game vẫn dùng được mô hình cũ, nhưng tính năng lưu ngoại tuyến của bản cập nhật có thể không hoàn tất.

Để dựng lại dữ liệu nhân vật từ bản Blender riêng, dùng Blender 4.3 với lệnh bên dưới từ thư mục dự án. Nếu chỉ chỉnh giao diện hoặc gameplay thì không cần làm bước này.

```sh
blender -b BanhMi.blend --python-exit-code 1 -P tools/atelier.py
node tools/offline.mjs
```

Sau khi cài gói npm, dùng npm test để kiểm tra và npm run build để đóng gói mã nguồn vào game.js.

## Phiên bản 5.1 · Bánh Mì đi chơi xa

Khi nâng cấp từ 5.0 hoặc 5.0.1, đóng các thẻ đang chơi, giải nén và chép đầy đủ bản mới vào thư mục web cũ, gồm cả thư mục art. Giữ nguyên địa chỉ truy cập và dữ liệu trang. Mở lại khi có mạng để tải phiên bản mới. Không cần cài các phiên bản trước. Trên máy tính có thể mở trực tiếp index.html sau khi giải nén.

### Chân dung

Vào Máy ảnh, chọn Cận cảnh hoặc Toàn vườn rồi thử Nháy mắt và Cười tít mắt. Kéo ngang để xem góc nghiêng khi để dáng Tự nhiên. Gương mặt dùng mô hình má tròn và lớp vẽ mắt, má, miệng được cập nhật khi đổi biểu cảm. Một số biểu cảm cũng xuất hiện khi ngáp, chớp mắt hoặc thu hoạch.

### Tám điểm đến

Chạm Bản đồ gần thanh cấp độ. Vị trí hiện tại được đánh dấu hồng. Chạm tên điểm đến để Bánh Mì và Pate tới ngay, không tốn xu. Chọn Vườn nhà để trở về. Cả tám nơi đều nối liền bằng đường đi bộ.

- Đi về phía bắc của vườn để đến quảng trường.
- Theo lối đá về phía tây, qua Cầu hoa để vào Rừng nấm.
- Về phía đông, đi vòng qua luống bên phải để tới cối xay gió giữa hoa hướng dương.
- Đi xuống phía nam, qua cầu gỗ Hồ sen đến Vườn táo và Bãi dã ngoại. Táo và nấm là cảnh trang trí. Việc trồng và thu hoạch vẫn diễn ra ở vườn nhà.
- Trong Máy ảnh có thêm ba góc chụp tại Rừng nấm, Vườn táo và Bãi dã ngoại. Góc chụp chỉ thay đổi camera, còn Bản đồ đưa cả hai nhân vật tới nơi.

Mã mới gồm src/face.js cho biểu cảm, tools/characters.js cho mô hình, src/trails.js cho bản đồ và giới hạn di chuyển, src/countryside.js cho cảnh quan. Kiểm thử đường đi nằm trong trails.test.mjs. Chạy npm test để kiểm tra.

## Bản sửa 5.0.1

Đã sửa vệt hồng dài do cánh hoa mùa xuân bị kéo giãn lúc rơi xuống đất. Nếu đang dùng 5.0, chỉ cần thay game.js và sw.js trên hosting rồi đóng các thẻ game và mở lại khi có mạng. Không xóa dữ liệu trang.

## Phiên bản 5.0 · Bốn mùa yêu thương

Đây là bản tích hợp 4.0, 4.5 và 5.0. Không cần cài lần lượt. Giải nén và chép nội dung vào đúng thư mục web của bản 3.5. Giữ thư mục art và fonts, không xóa dữ liệu Safari. Đóng các thẻ đang chơi rồi mở lại khi còn mạng. Bản mới bổ sung home và pref.season vào dữ liệu cũ, dùng chung khóa vuon-banh-mi-v1. Bản mở từ tệp trên máy tính tùy thuộc cách trình duyệt quản lý bộ nhớ cho tệp cục bộ. Nếu đã chơi qua địa chỉ web, hãy tiếp tục mở đúng địa chỉ đó.

### 4.0 · Căn bếp của Bánh Mì

Chạm nồi đỏ bên phải. Bếp tặng hai phần mỗi loại nguyên liệu phụ khi bắt đầu. Bé có thể thử nướng bánh mì mật ong ngay. Trứng, bột mì, đường, sữa, lúa mì và mật ong được bán ở Tạp hóa trong bếp. Mỗi mặt hàng có tám phần mỗi ngày trong vườn. Cà rốt, dâu, cà chua, việt quất, ngô, bí ngô, dưa hấu và đào đến từ vườn.

- Nấu ăn có bảy món ghi sẵn nguyên liệu. Mỗi công thức dùng một phần mỗi loại. Số cạnh tên nguyên liệu là số đang có. Bếp chọn nông sản rẻ nhất và hiện biến thể, giá trị trước khi xác nhận.
- Bí mật có năm câu đố. Chọn hai hoặc ba nguyên liệu khác nhau rồi thử kết hợp. Chọn lại để bỏ bớt. Thử sai không mất nguyên liệu. Nấu thành công để ghi công thức vào sổ.
- Kệ bếp cho trưng bày, cất lại, bán, tặng bạn hoặc cho Pate ăn. Món trưng bày vẫn ở trong bếp, hãy cất vào giỏ trước khi góp hội. Giá món bằng tổng giá nguyên liệu cộng 25%, làm tròn lên rồi cộng 8 xu. Giá nông sản giữ nguyên giá trị của biến thể. Bán món riêng với bán nông sản.
- Bánh cà rốt cho Pate 7 tim, các món khác 5 tim. Đây là quy tắc trò chơi dành cho thỏ bông Pate.

### 4.5 · Ngôi làng nhỏ

Bấm ngôi nhà có phong thư bên phải hoặc chạm một nhân vật ngoài vườn. Mỗi người có giờ bắt đầu riêng từ 5 đến 8 giờ sáng, chiều đi dạo và tối về nhà. Có thể đọc chuyện, tặng món và truy cập các dịch vụ qua danh sách bạn bè cả khi họ về nhà.

Bà Mabel bán hạt, ông Oliver mở xưởng đồ trang trí, cô Lily bán hoa, chú Theo quản lý hộp thư và Momo rủ Bánh Mì vào bếp. Tặng món yêu thích được 3 tim, món khác được 1 tim. Chuyện kể mở thêm ở 2 và 5 tim.

Mỗi ngày ghé vườn có tối đa một thư mới, lần lượt từ năm người. Thư chưa giao sẽ ở lại, không bị phạt hay lặp lại hai bản cùng lúc. Xem trước từng nông sản rồi bấm Gửi. Bánh Mì nhận đủ giá nông sản, 35 xu và 2 tim.

### 5.0 · Bốn mùa và lễ hội

Một mùa kéo dài ba ngày trong game, một năm dài mười hai ngày. Lịch chạy kể cả khi đóng game. Vào Làng nhỏ, chọn Lễ hội để xem, đổi mùa hoặc trở về Tự động. Đổi mùa thủ công giữ nguyên thời gian, cây trồng và tiến độ nhiệm vụ. Tết và Trung thu dùng lịch của vườn, không theo ngày âm lịch thật.

| Mùa | Đến quảng trường để xem | Món góp hội |
| --- | --- | --- |
| Xuân | Hội hoa, mai vàng, bánh chưng, đèn lồng Tết | Bánh cà rốt, mứt dâu |
| Hạ | Hội trái cây, hướng dương và tán lá xanh | Nước ép mùa hè |
| Thu | Hội bí ngô, lá phong, đèn ông sao Trung thu | Súp bí ngô, bánh trăng mật |
| Đông | Giáng sinh, cây thông, hộp quà, tuyết đọng trên mái | Bánh mì mật ong |

Mỗi lễ hội trả giá món ăn cộng 50 xu và một hạt Đào, mỗi năm một lần. Mở lì xì trong hội xuân để nhận thêm 68 xu và hai hạt Dâu tây. Thử mở Máy ảnh, chọn Quảng trường và đổi Buổi sáng hoặc Ban đêm trong Cài đặt. Tuyết thay lớp mưa khi hiển thị vào mùa đông. Đồng hồ và điều kiện biến thể nông sản vẫn dùng quy tắc thời tiết của bản 3.5.

### Mã nguồn bổ sung

| Tệp | Vai trò |
| --- | --- |
| src/homestead.js | Dữ liệu món, cư dân, thư, lịch, giao dịch và phần thưởng |
| src/homeUI.js | Màn hình bếp, sổ công thức, làng, thư và lễ hội |
| src/illustrations.js | Hình món ăn và chân dung nhân vật |
| src/neighbors.js | Nhân vật 3D và chuyển động theo lịch |
| src/festivals.js | Trang trí theo mùa, lá phong, tuyết và nền cỏ |
| home.test.mjs | Kiểm thử công thức, giao dịch, mùa, thư và lưu trữ |

## Phiên bản 3.5 · Pate là một người bạn thật sự

Chạm Pate trong vườn hoặc bấm nút Pate ở mép trái. Chạm hoặc vuốt bên phải khi ở màn hình chăm sóc để xoa đầu, kéo phía trái để đổi góc nhìn. Có thể dùng các nút bên dưới. Vuốt ve được 1 tim, ôm được 2 tim. Pate mê cà rốt nhất (5 tim) và rất thích dâu tây (4 tim). Chọn Cho ăn, xem giá và biến thể rồi xác nhận. Pate ăn đúng một món trong giỏ, không dùng hạt giống. Tình cảm luôn được giữ lại dù nghỉ chơi bao lâu.

Trong Tủ đồ, nơ bạc hà mở ở 5 tim, mũ dâu ở 12 tim, ba lô ở 21 tim và áo hoa ở 32 tim. Chạm lại để tháo. Có thể phối cả bốn món.

Cùng đi bộ để Pate tìm quà. Khi nút Pate có chấm đỏ, chọn Mở quà để nhận một hạt trong tám loại đang bán, đôi khi có thêm xu. Pate tạm ngừng nhặt thêm khi có tám túi chưa mở. Lần mở game đầu tiên trong khoảng 5 giờ sáng đến trước 12 giờ trưa mỗi ngày theo đồng hồ thiết bị có thêm quà dưới gốc anh đào. Quà chưa mở được lưu cùng vườn.

Đi về phía nam theo lối đá để lên cầu và ngắm vịt bơi. Đồi hoa và suối hoa là cảnh ven bản đồ, có góc máy riêng. Bánh Mì mang ô khi trời mưa. Cài đặt có bốn mức đồ họa từ Tiết kiệm đến Điện ảnh. Khi máy nóng hoặc giật, hãy chọn Tiết kiệm.

### Trang trí và chụp ảnh

### Sắp xếp bãi cỏ

Chọn biểu tượng ngôi nhà ở mép trái. Hai mũi tên đưa đến bãi cỏ trái hoặc phải. Kéo trên bãi cỏ khi chưa chọn đồ để di chuyển góc nhìn. Dùng con lăn hoặc hai ngón tay để thay đổi độ phóng đại.

1. Chọn một trong 21 món ở thanh dưới. Vuốt ngang để xem hết. Hình trong khay được dựng từ mô hình thật.
2. Kéo món đồ hoặc chạm vào bãi cỏ. Viền xanh là vị trí đặt được. Nếu viền đỏ, hãy tránh lối đi chính, cây lớn, đèn, luống trồng hoặc món đồ khác.
3. Bấm Xoay để quay từng 45 độ. Chỉ khi bấm Mua game mới trừ xu. Hủy hoặc Xong sẽ bỏ thay đổi đang xem thử. Các món đã xác nhận được lưu ngay.
4. Chạm món đã đặt để di chuyển miễn phí hoặc Cất kho. Vào Kho để dùng lại. Khi còn hàng trong kho, game dùng trước khi mua thêm. Được bày tối đa 40 món cùng lúc để hạn chế tải đồ họa.
5. Trong Phối màu, chọn màu hàng rào, đường đi, mái, tường, cửa hoặc ban công và bồn hoa. Màu gốc miễn phí. Mỗi màu mới giá 25 xu cho từng hạng mục. Sau khi mở khóa có thể sử dụng lại miễn phí.

### Máy ảnh

Kéo ngang để xoay 360°, kéo dọc để nâng hạ góc nhìn. Dùng con lăn, chụm hoặc tách hai ngón để thu phóng. Phím cộng và trừ cũng thay đổi mức zoom. Bấm 0 hoặc nút mũi tên vòng để trở lại góc ban đầu. Khi đi bộ, hướng điều khiển theo góc máy.

Chạm biểu tượng máy ảnh ở mép trái. Có 11 góc gồm toàn vườn, hai bãi cỏ, cận cảnh, ghế gỗ, tử đằng, quảng trường, ôm Pate, hồ sen, đồi hoa và suối hoa. Chọn Toàn vườn hoặc Cận cảnh để đổi dáng. Bật Mờ nền để làm dịu phần cảnh xa hơn chủ thể. Nếu máy chậm có thể tắt hiệu ứng này.

Trong Ống kính, chọn tiêu cự mô phỏng 24, 35, 50 hoặc 85 mm, đặt độ sáng, màu, tỉ lệ ảnh, lưới bố cục và tự xoay. Khi bật Mờ nền, chạm vào chủ thể để lấy nét. Chạm Ống kính lần nữa để đóng bảng. Nút tròn chụp ảnh PNG theo khung đã chọn, bỏ giao diện và vòng chọn đất. Album lưu riêng trong IndexedDB của trình duyệt trên thiết bị, không tự đồng bộ. Mở từng ảnh để tải xuống, chia sẻ nếu máy hỗ trợ, hoặc xác nhận xóa. Trên iPhone dùng Chia sẻ rồi Lưu hình ảnh, hoặc nhấn giữ ảnh. Nếu không thể lưu vào album, hãy tải tệp ngay khi xem ảnh. Nên tải về những tấm muốn giữ trước khi xóa dữ liệu trang.

## Hoạt động trong vườn

Chạm ghế bên trái đài phun nước hoặc vào **Cài đặt > Ngắm cảnh > Ngồi ghế cùng Pate**. Thử chọn Hoàng hôn trước khi ngồi. Pate sẽ nhảy lên ghế. Nút Quay lại vườn hoặc phím Esc đưa cả hai về chỗ cũ. Đồng hồ vẫn chạy khi ngắm cảnh. Chọn **Dưới tán cây** để xem Pate ngủ dưới hoa tử đằng.

- Đứng yên khoảng nửa phút vào ban ngày trời khô để xem Bánh Mì chỉnh mũ, ngáp, vươn vai và Pate đuổi bướm, lăn tròn rồi ngủ. Đi bộ để quay lại trạng thái bình thường.
- Bướm, ong và chim sẻ xuất hiện khi trời sáng và không mưa. Đi trong mưa để thấy dấu chân mờ dần. Khi trời vừa tạnh ban ngày, mở góc Quảng trường trong khoảng 54 giây để tìm cầu vồng.
- Âm thanh bắt đầu sau lần chạm, nhấn phím hoặc nhấp chuột đầu tiên. Có thể tắt riêng Nhạc nền và Âm thanh thiên nhiên trong Cài đặt. Âm thanh được tổng hợp trực tiếp bằng Web Audio, không cần tải thêm tệp. Nhạc chậm lại vào ban đêm. Tiếng nước rõ hơn ở quảng trường.
- Giữ dữ liệu cũ khi nâng cấp từ 2.5. Trang trí được lưu thêm vào mục decor, cùng dữ liệu khu vườn.

Chi tiết bóng đổ và Chi tiết cây có thể giảm thủ công. Khi hai lần đo liên tiếp dưới 25 khung hình/giây, game tự giảm độ phân giải, tắt bóng động và chuyển sang mô hình đơn giản hơn trong phiên hiện tại. Mở Cài đặt và chọn Chạy kiểm tra đồ họa để đo trên thiết bị đang chơi.

### Cập nhật từ phiên bản cũ

Giải nén vào đúng thư mục cũ, giữ nguyên tên miền, giao thức và địa chỉ dùng để mở vườn. Đóng các thẻ đang chơi trước khi cập nhật. Mở lại khi có mạng để tải tệp mới. Nếu còn giao diện cũ, đóng hẳn ứng dụng rồi mở lại. Không xóa dữ liệu trang. Khóa lưu vuon-banh-mi-v1 và các quy tắc chơi vẫn được giữ nguyên.

## Chơi ngay

Trên máy tính, giải nén và mở index.html trong trình duyệt hỗ trợ WebGL 2. Không cần cài Node.js để chơi. Các tệp hình ảnh, phông chữ và Three.js đã có sẵn. Để có nơi lưu ổn định khi cập nhật, nên chơi từ một địa chỉ web cố định.

Trên iPhone, đưa toàn bộ nội dung thư mục đã giải nén lên một thư mục web tĩnh có HTTPS, chẳng hạn GitHub Pages hoặc thư mục con trên hosting cPanel. Giữ nguyên đường dẫn tương đối. Không cần máy chủ ứng dụng hay cơ sở dữ liệu. Mở địa chỉ thư mục bằng Safari, chọn Chia sẻ, Thêm vào Màn hình chính, bật Mở dưới dạng ứng dụng web nếu có, rồi chọn Thêm. Mở từ biểu tượng khi còn mạng để tải đủ tài nguyên trước khi chơi ngoại tuyến.

Tiến trình lưu trong localStorage ở thiết bị và môi trường chơi hiện tại. Hãy dùng cùng biểu tượng và địa chỉ mỗi lần chơi. Không có đồng bộ thiết bị. Xóa dữ liệu trang, đổi tên miền, chơi riêng tư hoặc mở đồng thời nhiều bản có thể khiến tiến trình bị mất hoặc ghi đè.

## Buổi đầu trong vườn

- Chọn hạt rồi chạm đất trống. Vuốt dãy hạt hoặc dùng con lăn để thấy các loại còn lại.
- Chọn bình tưới rồi chạm cây để rút ngắn 25% thời gian còn lại một lần. Mưa tạo thuộc tính Ướt nhưng vẫn cho phép tưới.
- Chạm một cây khi đang chọn hạt để xem trực tiếp cây đó. Có thể dùng găng tay để hái ngay cây đã chín. Xẻng trả lại hạt và đặt lại quá trình trồng sau khi xác nhận.
- Mái hiên đỏ mở tiệm bà Mabel. Biểu tượng giỏ mở nơi bán. Giá trị hiển thị lúc thu hoạch là giá bán dự kiến, chỉ cộng xu khi bán.
- Di chuyển bằng cần tròn, WASD hoặc phím mũi tên. Có thể thao tác từ xa với các ô nhìn thấy.
- Mỗi ngày dài 24 phút, bắt đầu ván lúc 7 giờ. Nhiệm vụ và phần thưởng chưa nhận đổi lúc nửa đêm trong vườn. Chọn buổi cố định chỉ thay đổi ánh sáng và điều kiện trồng, lịch vẫn tiếp tục chạy.
- Tám loại cây có 24 dạng mỗi loại. Bạc và Vàng loại trừ nhau. Ướt, Ánh Trăng và Lấp Lánh có thể xuất hiện cùng nhau. Sương tăng cơ hội Bạc, trời quang tăng cơ hội Lấp Lánh. Cây ngừng nhận thuộc tính khi chín.

## Chỉnh sửa

Dùng Node.js 22 trở lên. Khi sửa mô hình hoặc bản đồ vật liệu, chạy npm run art sau khi cài thư viện để cập nhật cả thư mục art và bản dùng khi mở trực tiếp. Chạy npm install, npm test và npm run build từ thư mục này để kiểm tra và tạo lại game.js sau khi chỉnh mã nguồn. Tăng số phiên bản trong sw.js mỗi lần cập nhật tệp lưu ngoại tuyến. Khi thêm tài nguyên, thêm cả đường dẫn vào danh sách tệp trong sw.js.

| Tệp | Nội dung |
| --- | --- |
| src/pate.js và src/friend.js | Chăm sóc, biểu cảm, tình cảm, quà và phụ kiện |
| src/boot.js, src/materials.js, src/valley.js và tools/ | Nạp và tạo mô hình GLB, vật liệu và cảnh ven làng |
| src/studio.js | Tùy chọn ống kính, lưới và khung ảnh |
| src/decor.js và src/furniture.js | Dựng đồ trang trí, phối màu, kiểm tra vị trí, kho và giao dịch |
| src/camera.js và src/album.js | Điều khiển camera, độ sâu trường ảnh, lưu và chia sẻ ảnh |
| src/main.js và style.css | Giao diện, điều khiển và thông báo |
| src/game.js | Hành động, kinh nghiệm, cấp độ và trả thưởng |
| src/storage.js | Lưu và khôi phục vườn |
| src/shop.js | Giá, thời gian, kho hạt và bán nông sản |
| src/crops.js | Đồng hồ, thời tiết, tính biến thể và giá trị |
| src/quests.js | Nhiệm vụ theo ngày |
| src/life.js | Côn trùng, chim sẻ, dấu chân, khói và thời điểm hiện cầu vồng |
| src/sound.js | Nhạc nền và âm thanh môi trường |
| src/actors.js | Bánh Mì và Pate |
| src/sculpt.js và src/trees.js | Tạo bề mặt cong, thân cây và tầng lá, hoa |
| src/atmosphere.js và src/water.js | Trời, mây, bóng tiếp xúc, vệt sáng, đài phun và vũng nước |
| src/world.js và src/village.js | Camera, ánh sáng, hiệu ứng và cảnh làng |
| src/garden.js và src/plants.js | Luống đất, bốn giai đoạn lớn, biến thể và hiệu ứng |
| src/shapes.js và src/icons.js | Hình khối dùng chung và biểu tượng |
| test.mjs | Kiểm thử logic với đồng hồ mô phỏng |

Bản chạy tĩnh cần index.html, game.js, style.css, hai thư mục art và fonts, avatar.svg, icon.png, icon192.png, manifest.webmanifest, sw.js và thông báo bản quyền Three-LICENSE.txt. Mã nguồn đi kèm để phát triển thêm. Phông chữ Be Vietnam Pro và Lora có giấy phép kèm trong fonts.
