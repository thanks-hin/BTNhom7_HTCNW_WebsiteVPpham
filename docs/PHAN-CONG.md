<!-- Lưu ý: KHÔNG chèn dòng trống bên trong khối HTML này để GitHub không cắt khối -->
<h1>Phân công công việc</h1>
<p><a href="../README.md">← Về README</a> | <a href="HUONG-DAN-KY-THUAT.md">Hướng dẫn kỹ thuật →</a></p>
<p>VẪN CÒN ĐANG DEMO, PHÂN CÔNG SẼ CÓ CHỈNH SỬA, chờ tui xong cái wireframe nha hihi</p>
<p>Tài liệu này cho biết ai làm file nào, làm vào giai đoạn nào, cần có gì trước khi làm, và thế nào là xong. Các tên hàm, cấu trúc dữ liệu, quy tắc đặt tên nằm ở <a href="HUONG-DAN-KY-THUAT.md">Hướng dẫn kỹ thuật</a>.</p>
<ol>
<li><a href="#tong-quan">Tổng quan 5 giai đoạn và mốc nghiệm thu</a></li>
<li><a href="#ai-giu-file">Ai giữ nhóm file nào (cố định cả dự án)</a></li>
<li><a href="#quy-trinh">Quy trình 6 bước cho mỗi file</a></li>
<li><a href="#kanban">Bảng Kanban</a></li>
<li><a href="#chi-tiet">Chi tiết từng thành viên</a></li>
<li><a href="#diem-cho">Các điểm chờ còn lại</a></li>
<li><a href="#cat-viec">Thứ tự cắt việc nếu trễ</a></li>
<li><a href="#kiem-thu">Kịch bản kiểm thử toàn luồng</a></li>
</ol>
<h2 id="tong-quan">1. Tổng quan 5 giai đoạn và mốc nghiệm thu</h2>
<p>Dự kiến làm trong <b>2 tuần (05/10 đến 16/10/2026)</b>, tính theo ngày làm việc. Thứ Bảy và Chủ nhật để trống làm thời gian dự phòng, chỉ dùng khi có việc bị trễ. <b>GĐ</b> = giai đoạn.</p>
<table>
<thead><tr><th>GĐ</th><th>Tên</th><th>Mất khoảng</th><th>Làm gì</th><th>Xong khi nào thì sang giai đoạn tiếp</th></tr></thead>
<tbody>
<tr><td><b>1</b></td><td>Chuẩn bị</td><td>~1 ngày</td><td>Tạo kho code, chốt quy tắc chung, chọn màu và font, viết các hàm tiện ích, có sẵn 10 sản phẩm mẫu</td><td>Ai cũng tải được code về chạy, và biết rõ việc của mình</td></tr>
<tr><td><b>2</b></td><td>Làm "đồ dùng chung"</td><td>~2 ngày</td><td>Viết phần xử lý sản phẩm, giỏ hàng, tài khoản, đơn hàng; làm khung giao diện chung (header, thẻ sản phẩm); vẽ mẫu thiết kế lô 1</td><td>Các phần xử lý chạy được trong Console; có một trang mẫu đã có đầu trang và chân trang</td></tr>
<tr><td><b>3</b></td><td>Làm các trang chính</td><td>~2 ngày</td><td>Dựng các trang nằm trên đường mua hàng; nhập đủ 40 sản phẩm</td><td>Xem danh mục, vào chi tiết, thêm giỏ, xem giỏ và đăng nhập đều chạy được</td></tr>
<tr><td><b>4</b></td><td>Làm nốt các trang còn lại và ghép nối</td><td>~3 ngày</td><td>Hoàn thiện mọi trang còn thiếu và ghép lại với nhau</td><td>Đủ 12 trang, đặt hàng được từ đầu đến cuối</td></tr>
<tr><td><b>5</b></td><td>Kiểm tra và đưa lên mạng</td><td>~2 ngày</td><td>Thử toàn bộ, sửa lỗi, SEO, deploy, viết tài liệu, chuẩn bị demo</td><td>Website chạy trên mạng và được nghiệm thu</td></tr>
</tbody>
</table>
<table>
<thead><tr><th>Mốc</th><th>Cuối giai đoạn</th><th>Tiêu chí đạt</th></tr></thead>
<tbody>
<tr><td><b>M1: Nền móng</b></td><td>GĐ2</td><td>Mọi module chạy được trong Console; trang mẫu có header/footer; mockup lô 1 xong</td></tr>
<tr><td><b>M2: Giữa kỳ</b></td><td>GĐ3</td><td>Đủ 40 sản phẩm; Trang 2 và 7 xong; Danh mục, Chi tiết, Giỏ hàng, Thanh toán mở được dù chưa trọn vẹn; mockup đủ 12 trang</td></tr>
<tr><td><b>M3: Đủ 12 trang</b></td><td>GĐ4</td><td>Cả 12 trang mở được, đặt hàng thành công, xem đơn trong tài khoản</td></tr>
<tr><td><b>M4: Bản hoàn thiện</b></td><td>GĐ5</td><td>Kiểm thử xong, deploy trực tuyến, có tài liệu và bản demo</td></tr>
</tbody>
</table>
<h2 id="ai-giu-file">2. Ai giữ nhóm file nào (cố định cả dự án)</h2>
<table>
<thead>
<tr><th>Thành viên</th><th>Cụm việc</th><th>Trang phụ trách</th></tr>
</thead>
<tbody>
<tr><td><b>Hiền</b></td><td>Quản lý, thiết kế, quy ước, bản giả <code>stubs.js</code></td><td>Trang 12 (Chính sách và FAQ)</td></tr>
<tr><td><b>Tín</b></td><td>Nền tảng giao diện: tiện ích, CSS nền, header, footer</td><td>Trang 1 (Trang chủ)</td></tr>
<tr><td><b>Duy</b></td><td>Hiển thị sản phẩm: thẻ sản phẩm, danh mục, khuyến mãi</td><td>Trang 3, 9</td></tr>
<tr><td><b>Vỹ</b></td><td>Dữ liệu sản phẩm và chi tiết sản phẩm</td><td>Trang 4</td></tr>
<tr><td><b>Ngà</b></td><td>Giỏ hàng và mã giảm giá</td><td>Trang 5</td></tr>
<tr><td><b>Thiên</b></td><td>Kiểm tra form, đơn hàng, thanh toán</td><td>Trang 6</td></tr>
<tr><td><b>Kiều</b></td><td>Tài khoản, đăng nhập, yêu thích</td><td>Trang 7, 8</td></tr>
<tr><td><b>Thắng</b></td><td>Ảnh, nội dung chữ, SEO</td><td>Trang 2, 10, 11</td></tr>
</tbody>
</table>
<p>Danh sách 12 trang: 1 Trang chủ (<code>index.html</code>), 2 Giới thiệu (<code>about.html</code>), 3 Danh mục sản phẩm (<code>products.html</code>), 4 Chi tiết sản phẩm (<code>product-detail.html</code>), 5 Giỏ hàng (<code>cart.html</code>), 6 Thanh toán (<code>checkout.html</code>), 7 Đăng nhập / Đăng ký (<code>login.html</code>), 8 Tài khoản và theo dõi đơn hàng (<code>account.html</code>), 9 Khuyến mãi và combo (<code>promotions.html</code>), 10 Blog (<code>blog.html</code>), 11 Liên hệ (<code>contact.html</code>), 12 Chính sách và Hỏi đáp (<code>policy.html</code>).</p>
<h2 id="quy-trinh">3. Quy trình 6 bước cho mỗi file (áp dụng cho mọi người)</h2>
<ol>
<li>Đọc dòng mô tả và yêu cầu đầu ra của file trong bảng ở mục 5, đọc lại <a href="HUONG-DAN-KY-THUAT.md">Hướng dẫn kỹ thuật</a>.</li>
<li>Chạy <code>git switch main</code> và <code>git pull origin main</code>, rồi tạo nhánh mới: <code>git switch -c feature/ten-file</code> (xem các loại nhánh trong <a href="../README.md">README</a>).</li>
<li>Sao chép <code>_template.html</code> (nếu là trang) hoặc tạo file JS/CSS đúng chỗ theo Hướng dẫn kỹ thuật.</li>
<li>Mở bằng <b>Live Server</b> trong VS Code, bấm F12 xem Console: không có chữ đỏ.</li>
<li>Tự đối chiếu cột <b>Yêu cầu đầu ra</b>; đạt hết thì mới đi tiếp.</li>
<li>Đẩy lên GitHub, tạo Pull Request, gắn Hiền review. Xong thì kéo thẻ trên Kanban sang "Review".</li>
</ol>
<h2 id="kanban">4. Bảng Kanban</h2>
<p>Bảng Kanban là tấm bảng chia cột, mỗi thẻ là một công việc, đi từ cột trái sang cột phải khi tiến triển. Dùng <b>GitHub Projects</b> (tab Projects của repo, chọn mẫu Board) với 4 cột:</p>
<table>
<thead><tr><th>Cột</th><th>Ý nghĩa</th></tr></thead>
<tbody>
<tr><td><b>To do</b></td><td>Việc đã được giao nhưng chưa bắt đầu</td></tr>
<tr><td><b>Doing</b></td><td>Việc bạn đang làm. Mỗi người chỉ nên có 1 đến 2 thẻ ở đây</td></tr>
<tr><td><b>Review</b></td><td>Bạn làm xong, đã tạo Pull Request, đang chờ Hiền duyệt</td></tr>
<tr><td><b>Done</b></td><td>Hiền đã duyệt và gộp vào <code>main</code></td></tr>
</tbody>
</table>
<p>Mỗi thẻ ghi: tên việc, người làm, hạn, yêu cầu đầu ra (chép từ mục 5), và đang chờ ai (nếu có).</p>
<ul>
<li>Bắt đầu việc nào thì kéo thẻ sang <b>Doing</b> trước khi làm.</li>
<li>Tạo Pull Request xong thì kéo sang <b>Review</b>.</li>
<li>Không tự kéo sang <b>Done</b>; chỉ Hiền làm bước này sau khi duyệt.</li>
<li>Mỗi tối, mỗi người cập nhật thẻ của mình. Thẻ nằm ở Doing quá lâu là dấu hiệu cần hỗ trợ, báo ngay trên nhóm.</li>
</ul>
<h2 id="chi-tiet">5. Chi tiết từng thành viên</h2>
<p><b>Cách đọc cột "Cần có trước":</b> là những thứ phải có trong tay mới làm được; dấu "—" nghĩa là không chờ ai. Chữ <i>(dùng bản giả)</i> nghĩa là có thể làm ngay bằng <code>stubs.js</code>. <b>GĐ</b> = giai đoạn.</p>
<details open>
<summary><b>Hiền: Nhóm trưởng, thiết kế, Trang 12 (Chính sách và FAQ)</b></summary>
<table>
<thead><tr><th>GĐ</th><th>File / việc</th><th>Mô tả công việc</th><th>Yêu cầu đầu ra</th><th>Cần có trước</th></tr></thead>
<tbody>
<tr><td>1</td><td>Repo, <code>README.md</code>, <code>docs/HUONG-DAN-KY-THUAT.md</code>, <code>docs/PHAN-CONG.md</code></td><td>Tạo repo GitHub, mời 7 bạn, bảo vệ nhánh <code>main</code>, dựng bảng Kanban. Viết <code>README</code> gọn (giới thiệu, thành viên, chạy nhanh, quy trình Git) và Hướng dẫn kỹ thuật: cách chạy, cấu trúc thư mục, quy tắc đặt tên, cấu trúc dữ liệu sản phẩm/giỏ/đơn, danh sách hàm của từng module</td><td>Mọi người clone và chạy được; <code>README</code> gọn trong 1 trang; Hướng dẫn kỹ thuật đủ 7 mục, mỗi module có bảng tên hàm và dữ liệu vào/ra</td><td>—</td></tr>
<tr><td>1</td><td><code>css/tokens.css</code></td><td>Khai báo biến CSS: màu chính/phụ, màu nền sáng và tối, font, cỡ chữ, khoảng cách, bo góc, đổ bóng</td><td>1 file, mỗi biến có chú thích; có sẵn bản <code>[data-theme="dark"]</code></td><td>—</td></tr>
<tr><td>1</td><td><code>js/core/stubs.js</code></td><td>Viết bản giả của <code>Products</code>, <code>Cart</code>, <code>Auth</code>, <code>Wishlist</code>, <code>Orders</code>: đúng tên hàm trong mục 6 của Hướng dẫn kỹ thuật, trả dữ liệu mẫu cố định. Chỉ gán khi module thật chưa có (<code>window.Cart = window.Cart || {...}</code>)</td><td>Mọi hàm trong Hướng dẫn kỹ thuật đều gọi được, không báo lỗi</td><td>Hướng dẫn kỹ thuật</td></tr>
<tr><td>1</td><td>Buổi hướng dẫn 30 phút</td><td>Chỉ cách cài VS Code, Git, Live Server; clone, tạo nhánh, commit, Pull Request; mở Console</td><td>Mỗi thành viên tạo thành công 1 Pull Request thử</td><td>Repo</td></tr>
<tr><td>2</td><td>Wireframe 12 trang</td><td>Phác bố cục từng trang (ô khối và chữ mô tả) cho máy tính và điện thoại, vẽ bằng Figma hoặc giấy rồi chụp</td><td>12 khung, mỗi khung đánh dấu: header, danh sách, nút chính</td><td><code>tokens.css</code></td></tr>
<tr><td>2</td><td>Logo, favicon, icon</td><td>Làm logo đơn giản (chữ và biểu tượng); tải icon Lucide cần dùng (giỏ, tim, tìm kiếm, người, menu, sao, xóa, cộng, trừ)</td><td><code>assets/logo.svg</code>, <code>assets/favicon.ico</code>, <code>assets/icons/*.svg</code></td><td><code>tokens.css</code></td></tr>
<tr><td>2</td><td><b>Mockup lô 1</b> (6 trang: Danh mục, Chi tiết, Giỏ hàng, Thanh toán, Đăng nhập, Tài khoản)</td><td>Thiết kế bản màu mức vừa đủ (khối, màu, chữ, không cần chỉnh từng pixel), dùng đúng màu và font từ tokens</td><td>6 khung desktop và 6 khung điện thoại, xuất PNG vào <code>design/</code></td><td>Wireframe, logo, icon</td></tr>
<tr><td>2</td><td>Review Pull Request</td><td>Xem PR trong 24 giờ, chạy thử, góp ý bằng lời dễ hiểu</td><td>Mỗi PR đều có nhận xét; chỉ merge khi đạt yêu cầu đầu ra</td><td>PR của bạn</td></tr>
<tr><td>3</td><td><b>Mockup lô 2</b> (Trang chủ, Giới thiệu, Liên hệ), rồi <b>lô 3</b> (Khuyến mãi, Blog, Chính sách)</td><td>Như lô 1, giữ phong cách thống nhất</td><td>6 khung desktop và 6 khung điện thoại trong <code>design/</code></td><td>Lô 1 đã duyệt</td></tr>
<tr><td>3</td><td>Họp giữa kỳ</td><td>Đối chiếu tiến độ với mốc M2, quyết định cắt việc nếu trễ (xem mục 7)</td><td>Ghi chú ngắn trên Kanban</td><td>Số liệu Kanban</td></tr>
<tr><td>4</td><td><code>policy.html</code>, <code>css/pages/policy.css</code>, <code>js/pages/policy.js</code></td><td>Trang chính sách: mục lục dính bên trái, 4 mục (đổi trả, vận chuyển, bảo mật, thanh toán), FAQ dạng bấm mở/đóng (accordion) đọc từ <code>faqs.json</code></td><td>Mở được; FAQ mở/đóng mượt; khớp mockup; đẹp ở 375px; Console sạch</td><td><code>faqs.json</code> và nội dung chính sách (Thắng, xong từ GĐ2); mockup lô 3; <code>_template.html</code>, <code>components.css</code> (Tín)</td></tr>
<tr><td>4</td><td>Rà soát giao diện</td><td>So từng trang đã merge với mockup, mở GitHub Issue có ảnh chụp và gán người sửa</td><td>Mỗi lỗi là 1 Issue, nêu rõ trang, bước tái hiện, người phụ trách</td><td>Trang đã merge</td></tr>
<tr><td>5</td><td>Kiểm thử toàn luồng</td><td>Chạy 10 bước kiểm thử (mục 8)</td><td>Bảng kết quả đạt/không đạt; mỗi lỗi gán cho 1 người</td><td>12 trang trên <code>main</code></td></tr>
<tr><td>5</td><td>Deploy, tài liệu, demo</td><td>Đưa lên GitHub Pages hoặc Netlify; cập nhật <code>README</code>; soạn kịch bản demo 5 phút</td><td>Link web chạy; <code>README</code> cập nhật; kịch bản demo</td><td>Hết lỗi nặng; SEO xong (Thắng)</td></tr>
</tbody>
</table>
</details>
<details>
<summary><b>Tín: Nền tảng giao diện, Trang 1 (Trang chủ)</b></summary>
<table>
<thead><tr><th>GĐ</th><th>File / việc</th><th>Mô tả công việc</th><th>Yêu cầu đầu ra</th><th>Cần có trước</th></tr></thead>
<tbody>
<tr><td>1</td><td><code>js/core/utils.js</code></td><td>Viết hàm nhỏ dùng chung: <code>formatPrice(25000)</code> ra "25.000đ", <code>debounce</code>, <code>qs</code>/<code>qsa</code> (rút gọn <code>querySelector</code>), <code>slugify</code></td><td>Mỗi hàm có ví dụ test trong comment; chạy đúng trong Console</td><td>Hướng dẫn kỹ thuật</td></tr>
<tr><td>1</td><td><code>js/core/storage.js</code></td><td>Đối tượng <code>Store</code> có <code>get(key, mặc định)</code>, <code>set</code>, <code>remove</code>; bọc lỗi nếu dữ liệu hỏng; mọi khóa bắt đầu <code>sv_</code></td><td><code>set</code> rồi <code>get</code> trả đúng; dữ liệu hỏng không làm sập trang</td><td>Hướng dẫn kỹ thuật</td></tr>
<tr><td>2</td><td><code>css/base.css</code></td><td>Reset, font, lớp <code>.container</code>, <code>.grid</code>, 3 mức responsive (375 / 768 / 1280px), nạp <code>tokens.css</code></td><td>Trang trống hiển thị đúng font và màu; co giãn đúng ở 3 mức</td><td><code>tokens.css</code></td></tr>
<tr><td>2</td><td><code>_template.html</code></td><td>Trang mẫu: phần <code>&lt;head&gt;</code>, chỗ đặt header/footer, các thẻ <code>&lt;script&gt;</code> theo đúng thứ tự (mục 7 của Hướng dẫn kỹ thuật)</td><td>Sao chép là có ngay trang chạy được; ghi cách dùng ở đầu file</td><td><code>base.css</code>, <code>stubs.js</code> (Hiền)</td></tr>
<tr><td>2</td><td><code>css/components.css</code> và <code>components-demo.html</code></td><td>Kiểu dùng chung: nút (<code>.btn</code>, <code>.btn--primary</code>), ô nhập, thẻ, nhãn (badge), hộp thoại (modal), breadcrumb, phân trang, tab, accordion</td><td>Trang demo hiển thị đủ mọi mẫu, kèm cách gọi class</td><td><code>tokens.css</code>, <code>base.css</code></td></tr>
<tr><td>2</td><td><code>js/core/toast.js</code></td><td>Hàm <code>showToast(nội dung, loại)</code> hiện thông báo góc phải 3 giây</td><td>Gọi trong Console thấy thông báo; có 3 loại thành công/lỗi/thông tin</td><td><code>components.css</code></td></tr>
<tr><td>2</td><td><code>js/components/header.js</code> (bản cơ bản)</td><td>Tự chèn thanh đầu trang: logo, 6 mục menu, icon giỏ kèm số lượng (đọc thẳng <code>sv_cart</code>, lắng nghe sự kiện <code>cart:changed</code>), icon tài khoản (đọc <code>sv_user</code>, lắng nghe <code>auth:changed</code>)</td><td>Chỉ cần 1 thẻ script là có header ở mọi trang; số giỏ đổi khi dữ liệu đổi</td><td><code>components.css</code>, logo và icon (Hiền)</td></tr>
<tr><td>3</td><td><code>js/components/footer.js</code></td><td>Chân trang: liên kết, ô đăng ký nhận tin, mạng xã hội</td><td>Có mặt ở mọi trang; đúng mockup</td><td><code>components.css</code></td></tr>
<tr><td>3</td><td><code>header.js</code> (hoàn thiện)</td><td>Thêm ô tìm kiếm có gợi ý (dùng <code>Products.search</code>), menu điện thoại (nút hamburger), nút đổi sáng/tối lưu vào <code>sv_theme</code></td><td>Gõ chữ ra gợi ý; menu mở/đóng được; chế độ tối còn nguyên sau khi tải lại trang</td><td><code>products.js</code> (Vỹ) <i>(dùng bản giả)</i></td></tr>
<tr><td>3</td><td><code>index.html</code> phần 1</td><td>Thanh banner trượt tự chạy 5 giây có nút trước/sau; lưới danh mục nổi bật</td><td>Banner chạy mượt; bấm danh mục sang <code>products.html?category=...</code></td><td>Mockup lô 2 (Hiền); <code>categories.json</code> (Vỹ)</td></tr>
<tr><td>4</td><td><code>index.html</code> phần 2</td><td>Sản phẩm bán chạy (dùng <code>renderProductCard</code>), flash sale đếm ngược, lý do chọn chúng tôi, đánh giá khách hàng, ô nhận tin</td><td>Đủ các mục theo mockup; đẹp ở 375px; Console sạch</td><td><code>product-card.js</code> (Duy); 40 sản phẩm (Vỹ)</td></tr>
<tr><td>4</td><td>Hỗ trợ CSS dùng chung</td><td>Nhận Issue về <code>base.css</code>, <code>components.css</code>; sửa trong 24 giờ</td><td>Issue đóng trong 24 giờ</td><td>Issue từ nhóm</td></tr>
<tr><td>5</td><td>Sửa lỗi, kiểm tra chế độ tối</td><td>Chạy từng trang ở chế độ tối, sửa chỗ khó đọc</td><td>Cả 12 trang đọc rõ ở chế độ tối</td><td>Danh sách lỗi (Hiền)</td></tr>
</tbody>
</table>
</details>
<details>
<summary><b>Duy: Hiển thị sản phẩm, Trang 3 (Danh mục) và 9 (Khuyến mãi)</b></summary>
<table>
<thead><tr><th>GĐ</th><th>File / việc</th><th>Mô tả công việc</th><th>Yêu cầu đầu ra</th><th>Cần có trước</th></tr></thead>
<tbody>
<tr><td>1</td><td>Bài tập làm quen</td><td>Dựng 1 thẻ sản phẩm bằng HTML và CSS tĩnh theo <code>products.json</code> mẫu</td><td>1 trang tĩnh hiển thị đẹp, chưa cần JS</td><td><code>products.json</code> mẫu (Vỹ)</td></tr>
<tr><td>2</td><td><code>js/components/product-card.js</code> và <code>css/product-card.css</code></td><td>Viết hàm <code>renderProductCard(product)</code> trả về chuỗi HTML: ảnh, tên, giá gốc gạch ngang / giá sale, số sao, nút Thêm giỏ (<code>Cart.add</code>), nút tim (<code>Wishlist.toggle</code>)</td><td>Gọi hàm với 3 sản phẩm mẫu cho 3 thẻ đúng; hết hàng thì nút bị mờ; có thể gọi từ trang khác</td><td><code>products.json</code> mẫu; <code>tokens.css</code>; <code>utils.js</code> (Tín); <code>Cart</code>, <code>Wishlist</code> <i>(dùng bản giả)</i></td></tr>
<tr><td>2</td><td><code>products.html</code> khung</td><td>Lưới sản phẩm đọc từ <code>products.json</code>, dùng thẻ ở trên; khung thanh lọc bên trái (chưa hoạt động)</td><td>Hiện đủ sản phẩm mẫu dạng lưới 4 cột (desktop), 2 cột (điện thoại)</td><td><code>product-card.js</code>; <code>_template.html</code> (Tín); mockup Danh mục (Hiền, lô 1)</td></tr>
<tr><td>3</td><td><code>products.html</code> bộ lọc</td><td>Lọc theo danh mục, thương hiệu, khoảng giá, màu, đánh giá; sắp xếp (giá, mới, bán chạy); phân trang 12 món/trang; lưu bộ lọc trên địa chỉ URL</td><td>Lọc đúng với 40 sản phẩm; tải lại trang vẫn giữ bộ lọc; gửi link cho bạn thì thấy đúng kết quả đó</td><td><code>products.js</code>, <code>categories.json</code> (Vỹ); 40 sản phẩm <i>(làm trước bằng 10 mẫu)</i></td></tr>
<tr><td>4</td><td><code>products.html</code> hoàn thiện</td><td>Nút chuyển lưới/danh sách; trạng thái đang tải, trống ("không tìm thấy"); responsive</td><td>Đúng mockup; không lỗi Console; đẹp ở 375px</td><td>Phần bộ lọc xong</td></tr>
<tr><td>4</td><td><code>promotions.html</code>, <code>css/pages/promotions.css</code>, <code>js/pages/promotions.js</code></td><td>Banner, danh sách mã giảm giá (đọc <code>coupons.json</code>) có nút sao chép, đếm ngược flash sale, 3 combo "Bộ dụng cụ cho học sinh / sinh viên / văn phòng"</td><td>Bấm "Sao chép" thì mã vào clipboard và hiện thông báo; đếm ngược chạy đúng; combo thêm được vào giỏ</td><td><code>coupons.json</code> (Ngà, xong từ GĐ2); mockup lô 3 (Hiền); <code>toast.js</code> (Tín)</td></tr>
<tr><td>5</td><td>Sửa lỗi</td><td>Sửa lỗi liên quan trang 3 và 9</td><td>Issue được gán đóng hết</td><td>Danh sách lỗi (Hiền)</td></tr>
</tbody>
</table>
</details>
<details>
<summary><b>Vỹ: Dữ liệu sản phẩm, Trang 4 (Chi tiết sản phẩm)</b></summary>
<table>
<thead><tr><th>GĐ</th><th>File / việc</th><th>Mô tả công việc</th><th>Yêu cầu đầu ra</th><th>Cần có trước</th></tr></thead>
<tbody>
<tr><td>1</td><td><code>data/products.json</code> bản mẫu</td><td>Nhập 10 sản phẩm theo cấu trúc ở mục 4 của Hướng dẫn kỹ thuật: <code>id</code>, <code>slug</code>, <code>name</code>, <code>category</code>, <code>brand</code>, <code>price</code>, <code>salePrice</code>, <code>stock</code>, <code>images</code>, <code>colors</code>, <code>rating</code>, <code>reviews</code>, <code>tags</code>, <code>description</code>, <code>specs</code></td><td>JSON hợp lệ (kiểm tra bằng jsonlint); ảnh đặt tên đúng quy ước <code>SP001-1.jpg</code></td><td>Hướng dẫn kỹ thuật</td></tr>
<tr><td>2</td><td><code>data/categories.json</code></td><td>8 danh mục: bút viết, vở/sổ, giấy in, dụng cụ văn phòng, bìa/file, dụng cụ học tập, mỹ thuật, thiết bị văn phòng; mỗi mục có <code>id</code>, <code>name</code>, <code>slug</code>, <code>icon</code></td><td>JSON hợp lệ; <code>category</code> trong <code>products.json</code> khớp <code>id</code> ở đây</td><td><code>products.json</code> mẫu</td></tr>
<tr><td>2</td><td><code>js/modules/products.js</code></td><td>Viết <code>load()</code>, <code>getById</code>, <code>getBySlug</code>, <code>getByCategory</code>, <code>search(q)</code>, <code>related(id)</code>, <code>getCategories()</code>; tải JSON một lần rồi nhớ lại</td><td>Test các hàm trong Console; <code>search("bút")</code> ra đúng kết quả; không tải JSON 2 lần</td><td><code>products.json</code> mẫu; <code>utils.js</code>, <code>storage.js</code> (Tín)</td></tr>
<tr><td>2</td><td>Nhập sản phẩm lên 25 món</td><td>Thêm 15 sản phẩm; tự viết mô tả 1 đến 2 câu mỗi món</td><td>JSON hợp lệ, không trùng <code>id</code> hay <code>slug</code></td><td><code>categories.json</code></td></tr>
<tr><td>3</td><td><code>products.json</code> đủ 40 món</td><td>Hoàn tất 15 món còn lại; ảnh dùng tên cố định (ảnh thật do Thắng thả vào, chưa có thì dùng ảnh tạm trùng tên)</td><td>Mỗi danh mục có ít nhất 4 món; 8 món có <code>salePrice</code>; 2 món hết hàng; JSON hợp lệ</td><td><code>categories.json</code></td></tr>
<tr><td>3</td><td><code>product-detail.html</code> phần đầu</td><td>Đọc <code>?slug=</code> từ URL; hiện ảnh chính và ảnh nhỏ, tên, giá, chọn màu, chọn số lượng, nút Thêm giỏ và Mua ngay</td><td>Thêm giỏ thì số trên header tăng; sai <code>slug</code> hiện thông báo "Không tìm thấy"</td><td><code>products.js</code>; <code>Cart</code> <i>(dùng bản giả)</i>; mockup Chi tiết (Hiền, lô 1); <code>_template.html</code>, <code>components.css</code> (Tín)</td></tr>
<tr><td>4</td><td><code>product-detail.html</code> hoàn thiện</td><td>Tab Mô tả/Thông số/Đánh giá; sản phẩm liên quan (<code>renderProductCard</code>); phóng to ảnh; sản phẩm đã xem (lưu <code>sv_recent</code>)</td><td>Đủ mọi mục theo mockup; đẹp ở 375px; Console sạch</td><td><code>product-card.js</code> (Duy)</td></tr>
<tr><td>5</td><td>Sửa lỗi</td><td>Kiểm tra dữ liệu toàn site và sửa lỗi trang 4</td><td>Issue được gán đóng hết</td><td>Danh sách lỗi (Hiền)</td></tr>
</tbody>
</table>
</details>
<details>
<summary><b>Ngà: Giỏ hàng và mã giảm giá, Trang 5</b></summary>
<table>
<thead><tr><th>GĐ</th><th>File / việc</th><th>Mô tả công việc</th><th>Yêu cầu đầu ra</th><th>Cần có trước</th></tr></thead>
<tbody>
<tr><td>1</td><td>Rà cấu trúc dữ liệu giỏ hàng</td><td>Đọc kỹ phần Giỏ hàng trong Hướng dẫn kỹ thuật (mỗi món <code>{id, qty, color}</code>, khóa <code>sv_cart</code>, danh sách hàm, sự kiện <code>cart:changed</code>). Thấy thiếu hoặc chưa hợp lý thì đề xuất sửa với Hiền</td><td>Hiền xác nhận; từ đó là hợp đồng không đổi</td><td>Hướng dẫn kỹ thuật</td></tr>
<tr><td>2</td><td><code>js/modules/cart.js</code></td><td>Viết <code>Cart.add(id, qty, color)</code>, <code>remove</code>, <code>update</code>, <code>get</code>, <code>count</code>, <code>subtotal</code>, <code>clear</code>; không cho vượt tồn kho; mỗi lần đổi thì phát sự kiện <code>cart:changed</code></td><td>Test 8 tình huống trong Console (thêm món mới, thêm món trùng, vượt tồn kho, xóa, xóa hết...); số trên header đổi theo</td><td><code>storage.js</code>, <code>utils.js</code> (Tín); <code>Products</code> <i>(dùng bản giả)</i></td></tr>
<tr><td>2</td><td><code>data/coupons.json</code></td><td>3 mã: <code>WELCOME10</code> (giảm 10%), <code>FREESHIP</code>, <code>VPP50</code> (giảm 50.000đ); mỗi mã có <code>code</code>, <code>type</code>, <code>value</code>, <code>minOrder</code>, <code>expires</code>, <code>description</code></td><td>JSON hợp lệ; có 1 mã đã hết hạn để test</td><td>Hướng dẫn kỹ thuật</td></tr>
<tr><td>2</td><td><code>js/modules/coupons.js</code></td><td>Viết <code>Coupons.apply(code, subtotal)</code> trả về <code>{valid, discount, freeShip, message}</code>; kiểm tra tồn tại, hết hạn, đơn tối thiểu</td><td>Test 5 tình huống: mã đúng, sai, hết hạn, chưa đủ đơn tối thiểu, viết thường</td><td><code>coupons.json</code>; hàm <code>Cart.subtotal</code></td></tr>
<tr><td>3</td><td><code>cart.html</code>, <code>css/pages/cart.css</code>, <code>js/pages/cart-page.js</code></td><td>Bảng sản phẩm; nút cộng/trừ/xóa; ô nhập mã; tổng tiền; giỏ trống thì hiện lời nhắn kèm nút "Tiếp tục mua"; nút Thanh toán</td><td>Đổi số lượng thì tổng đổi ngay; mã áp dụng hiển thị số tiền giảm; giỏ trống đúng mockup</td><td><code>cart.js</code>, <code>coupons.js</code>; mockup Giỏ hàng (Hiền, lô 1); <code>_template.html</code>, <code>components.css</code> (Tín)</td></tr>
<tr><td>4</td><td>Thanh tiến độ miễn phí ship</td><td>Dòng "Mua thêm X đồng để được miễn phí giao hàng" kèm thanh chạy; hoàn thiện responsive</td><td>Thanh chạy đúng theo tổng tiền; đẹp ở 375px</td><td><code>shipping.json</code> (Thiên, có mức freeship)</td></tr>
<tr><td>4</td><td>Mini-cart <i>(tùy chọn)</i></td><td>Khung giỏ trượt từ phải khi bấm icon giỏ</td><td>Mở/đóng được, xóa món được; có thể cắt nếu trễ</td><td><code>cart.js</code>, <code>header.js</code></td></tr>
<tr><td>4</td><td>Test chung luồng Giỏ → Thanh toán với Thiên</td><td>Cùng chạy 5 lần từ thêm giỏ đến đặt hàng</td><td>Ghi kết quả trên Kanban</td><td><code>checkout.html</code> (Thiên)</td></tr>
<tr><td>5</td><td>Sửa lỗi</td><td>Sửa lỗi liên quan trang 5</td><td>Issue được gán đóng hết</td><td>Danh sách lỗi (Hiền)</td></tr>
</tbody>
</table>
</details>
<details>
<summary><b>Thiên: Kiểm tra form, đơn hàng, thanh toán, Trang 6</b></summary>
<table>
<thead><tr><th>GĐ</th><th>File / việc</th><th>Mô tả công việc</th><th>Yêu cầu đầu ra</th><th>Cần có trước</th></tr></thead>
<tbody>
<tr><td>1</td><td>Rà cấu trúc đơn hàng</td><td>Đọc kỹ phần Đơn hàng trong Hướng dẫn kỹ thuật: <code>{id, userId, items, subtotal, shippingFee, discount, couponCode, total, address, payment, status, createdAt}</code>; trạng thái <code>pending → confirmed → shipping → done</code> hoặc <code>cancelled</code>. Thấy thiếu hoặc chưa hợp lý thì đề xuất sửa với Hiền</td><td>Hiền xác nhận; từ đó là hợp đồng không đổi</td><td>Hướng dẫn kỹ thuật</td></tr>
<tr><td>2</td><td><code>js/core/validate.js</code></td><td>Viết <code>isEmail</code>, <code>isPhoneVN</code>, <code>isRequired</code>, <code>minLength</code>, <code>showFieldError(input, thông báo)</code> (hiện chữ đỏ dưới ô nhập) và <code>clearFieldError(input)</code></td><td>Test 10 giá trị trong Console (SĐT 10 số đầu 0 đúng, thiếu số sai, email thiếu @ sai...); Kiều, Thắng dùng được</td><td><code>components.css</code> (lớp báo lỗi)</td></tr>
<tr><td>2</td><td><code>data/shipping.json</code></td><td>Ít nhất 10 tỉnh/thành, phí ship theo vùng, mức miễn phí vận chuyển</td><td>JSON hợp lệ; có ghi mức freeship</td><td>Hướng dẫn kỹ thuật</td></tr>
<tr><td>2</td><td><code>js/modules/orders.js</code></td><td>Viết <code>Orders.create(order)</code>, <code>listByUser</code>, <code>getById</code>, <code>updateStatus</code>; mã đơn dạng <code>DH-20261007-001</code></td><td>Test: tạo đơn rồi lấy lại đúng; mỗi đơn có mã không trùng</td><td><code>storage.js</code> (Tín); <code>Auth</code> <i>(dùng bản giả)</i></td></tr>
<tr><td>3</td><td><code>checkout.html</code> phần form</td><td>Form thông tin giao hàng: họ tên, SĐT, email, tỉnh/thành, địa chỉ; kiểm tra từng ô khi rời ô</td><td>Nhập sai thì hiện lỗi đúng ô; nhập đúng thì cho đi tiếp</td><td><code>validate.js</code>, <code>shipping.json</code>; mockup Thanh toán (Hiền, lô 1); <code>_template.html</code>, <code>components.css</code> (Tín)</td></tr>
<tr><td>4</td><td><code>checkout.html</code> hoàn thiện</td><td>Chọn giao hàng và thanh toán (COD, chuyển khoản, ví điện tử giả lập); khung tóm tắt đơn (đọc <code>Cart</code>, <code>Coupons</code>); nút đặt hàng tạo đơn, xóa giỏ; màn hình "Đặt hàng thành công" kèm mã đơn; tự lưu nháp form (<code>sv_checkout_draft</code>)</td><td>Đặt hàng xong giỏ trống, <code>sv_orders</code> có đơn mới; tải lại giữa chừng vẫn còn dữ liệu nháp</td><td><code>cart.js</code>, <code>coupons.js</code> (Ngà); <code>auth.js</code> (Kiều)</td></tr>
<tr><td>4</td><td>Test chung với Ngà và Kiều</td><td>Chạy luồng Giỏ → Thanh toán → Tài khoản 5 lần</td><td>Ghi kết quả trên Kanban</td><td>Trang của Ngà, Kiều</td></tr>
<tr><td>5</td><td>Sửa lỗi</td><td>Sửa lỗi liên quan trang 6</td><td>Issue được gán đóng hết</td><td>Danh sách lỗi (Hiền)</td></tr>
</tbody>
</table>
</details>
<details>
<summary><b>Kiều: Tài khoản, Trang 7 (Đăng nhập) và 8 (Tài khoản)</b></summary>
<table>
<thead><tr><th>GĐ</th><th>File / việc</th><th>Mô tả công việc</th><th>Yêu cầu đầu ra</th><th>Cần có trước</th></tr></thead>
<tbody>
<tr><td>1</td><td>Phác luồng đăng ký/đăng nhập</td><td>Vẽ các bước: đăng ký → đăng nhập → vào tài khoản → đăng xuất, kèm các tình huống lỗi</td><td>1 sơ đồ nhỏ, Hiền duyệt</td><td>Hướng dẫn kỹ thuật</td></tr>
<tr><td>2</td><td><code>js/modules/wishlist.js</code></td><td>Viết <code>Wishlist.toggle(id)</code>, <code>has</code>, <code>list</code>, <code>count</code>; phát sự kiện <code>wishlist:changed</code>; khóa <code>sv_wishlist</code></td><td>Test: bấm hai lần thì thêm rồi bỏ; tải lại trang vẫn còn</td><td><code>storage.js</code> (Tín)</td></tr>
<tr><td>2</td><td><code>js/modules/auth.js</code></td><td>Viết <code>Auth.register({name,email,password})</code>, <code>login</code>, <code>logout</code>, <code>current()</code>; mật khẩu băm bằng SHA-256 (<code>crypto.subtle</code>), không lưu chữ thường; email trùng thì báo lỗi; phát sự kiện <code>auth:changed</code></td><td>Test 6 tình huống: đăng ký mới, trùng email, đăng nhập đúng, sai mật khẩu, đăng xuất, <code>current()</code> sau tải lại</td><td><code>storage.js</code>, <code>utils.js</code> (Tín)</td></tr>
<tr><td>3</td><td><code>login.html</code>, <code>css/pages/login.css</code>, <code>js/pages/login-page.js</code></td><td>Hai tab Đăng nhập/Đăng ký; kiểm tra dữ liệu; hiện/ẩn mật khẩu; thanh độ mạnh mật khẩu; ghi nhớ đăng nhập; giao diện "quên mật khẩu" (chỉ hình thức)</td><td>Đăng ký rồi đăng nhập thành công, header đổi theo; sai thì báo đúng lỗi</td><td><code>auth.js</code>; <code>validate.js</code> (Thiên); mockup Đăng nhập (Hiền, lô 1); <code>_template.html</code>, <code>components.css</code> (Tín)</td></tr>
<tr><td>3</td><td><code>account.html</code> khung</td><td>Khung 4 tab (Thông tin, Đơn hàng, Yêu thích, Sổ địa chỉ); nếu chưa đăng nhập thì chuyển về <code>login.html</code></td><td>Chưa đăng nhập thì không vào được; có 4 tab chuyển được</td><td><code>auth.js</code>; mockup Tài khoản (Hiền, lô 1)</td></tr>
<tr><td>4</td><td><code>account.html</code> các tab</td><td>Thông tin cá nhân (sửa tên, SĐT, đổi mật khẩu); Đơn hàng (danh sách, thanh tiến trình trạng thái, nút hủy đơn, nút mua lại); Yêu thích (hiện bằng <code>renderProductCard</code>); Sổ địa chỉ</td><td>Đơn vừa đặt xuất hiện ở tab Đơn hàng; hủy được đơn <code>pending</code>; bỏ tim thì mất khỏi tab Yêu thích</td><td><code>orders.js</code> (Thiên, đã xong); <code>wishlist.js</code>; <code>product-card.js</code> (Duy)</td></tr>
<tr><td>5</td><td>Sửa lỗi</td><td>Sửa lỗi liên quan trang 7 và 8</td><td>Issue được gán đóng hết</td><td>Danh sách lỗi (Hiền)</td></tr>
</tbody>
</table>
</details>
<details>
<summary><b>Thắng: Ảnh, nội dung chữ, SEO, Trang 2 (Giới thiệu), 10 (Blog), 11 (Liên hệ)</b></summary>
<table>
<thead><tr><th>GĐ</th><th>File / việc</th><th>Mô tả công việc</th><th>Yêu cầu đầu ra</th><th>Cần có trước</th></tr></thead>
<tbody>
<tr><td>1</td><td>Bảng nội dung cần chuẩn bị</td><td>Lập Google Sheet: danh sách 40 sản phẩm cần ảnh, ảnh banner, ảnh đội ngũ, 8 bài blog cần viết, hạn từng việc</td><td>1 bảng đủ 4 cột: việc, người, hạn, trạng thái</td><td>Hướng dẫn kỹ thuật</td></tr>
<tr><td>2</td><td>Ảnh sản phẩm</td><td>Tìm ảnh miễn phí bản quyền (Unsplash, Pexels) hoặc tự chụp; đặt tên <code>SP001-1.jpg</code>, <code>SP001-2.jpg</code>...; thu nhỏ rộng 800px, nặng không quá 150KB</td><td><code>assets/images/products/</code> đủ 40 sản phẩm, mỗi món ít nhất 1 ảnh; thiếu thì dùng ảnh tạm</td><td>Danh sách tên sản phẩm (Vỹ, có từ GĐ1 đến GĐ3)</td></tr>
<tr><td>2</td><td>Ảnh banner và văn bản chung</td><td>Chọn 3 ảnh banner, viết slogan, nội dung banner, 6 lời đánh giá khách hàng</td><td><code>assets/images/banners/</code> và file <code>content.md</code></td><td>Bảng nội dung</td></tr>
<tr><td>2</td><td><code>data/faqs.json</code> và nội dung chính sách</td><td>Viết ít nhất 12 câu hỏi thường gặp; viết 4 chính sách: đổi trả, vận chuyển, bảo mật, thanh toán</td><td>JSON hợp lệ; mỗi chính sách 150 đến 300 chữ; soát chính tả; <b>giao Hiền ngay</b></td><td>Bảng nội dung</td></tr>
<tr><td>3</td><td>Nội dung chữ trang Giới thiệu, Liên hệ, Blog</td><td>Viết văn bản: câu chuyện thương hiệu, sứ mệnh, mốc thời gian, đội ngũ, thông tin cửa hàng, giờ làm việc</td><td>Một file văn bản, sẵn sàng dán vào HTML</td><td>Bảng nội dung</td></tr>
<tr><td>3</td><td><code>about.html</code>, <code>css/pages/about.css</code>, <code>js/pages/about.js</code></td><td>Trang giới thiệu: câu chuyện, sứ mệnh, mốc thời gian, đội ngũ, con số tự chạy khi cuộn tới</td><td>Đúng mockup; con số chạy khi cuộn tới; đẹp ở 375px; Console sạch</td><td>Mockup lô 2 (Hiền); nội dung chữ; <code>_template.html</code>, <code>components.css</code> (Tín)</td></tr>
<tr><td>3</td><td><code>contact.html</code> bản đầu</td><td>Form liên hệ (họ tên, email, nội dung) kiểm tra từng ô; khung thông tin cửa hàng</td><td>Gửi sai thì báo lỗi; gửi đúng thì hiện thông báo cảm ơn</td><td><code>validate.js</code> (Thiên); mockup lô 2</td></tr>
<tr><td>4</td><td><code>contact.html</code> hoàn tất</td><td>Nhúng bản đồ (iframe Google Maps), giờ làm việc, vài câu FAQ ngắn</td><td>Bản đồ hiển thị; đẹp ở 375px</td><td>Bản đầu xong</td></tr>
<tr><td>4</td><td><code>data/posts.json</code> và <code>blog.html</code></td><td>8 bài viết (tiêu đề, ảnh, tóm tắt, nội dung, chủ đề, ngày); trang blog có danh sách, lọc theo chủ đề, tìm bài, phân trang, bấm vào mở bài trong hộp thoại</td><td>Lọc và tìm kiếm đúng; mở bài đọc được hết; đúng mockup</td><td>Mockup lô 3 (Hiền); <code>components.css</code> (hộp thoại, Tín)</td></tr>
<tr><td>5</td><td>SEO, <code>sitemap.xml</code>, <code>robots.txt</code>, soát chính tả</td><td>Thêm <code>&lt;title&gt;</code>, mô tả, Open Graph cho 12 trang; mọi ảnh có <code>alt</code>; đọc lại toàn bộ chữ</td><td>12 trang đều có đủ thẻ meta; sitemap liệt kê đủ 12 trang; danh sách lỗi chính tả đã sửa hết</td><td>Nội dung cuối của 12 trang (sau khi sửa lỗi)</td></tr>
</tbody>
</table>
</details>
<h2 id="diem-cho">6. Các điểm chờ còn lại (đã giảm còn rất ít)</h2>
<table>
<thead><tr><th>Ai chờ</th><th>Chờ gì</th><th>Cách xử lý để không bị kẹt</th></tr></thead>
<tbody>
<tr><td>Cả nhóm</td><td>Hướng dẫn kỹ thuật, <code>tokens.css</code>, <code>stubs.js</code> của Hiền</td><td>Hiền làm đầu tiên trong GĐ1</td></tr>
<tr><td>Ngà, Thiên, Kiều</td><td><code>utils.js</code>, <code>storage.js</code> của Tín</td><td>Tín làm đầu tiên trong GĐ1; chờ tối đa nửa ngày</td></tr>
<tr><td>Duy, Ngà, Thiên</td><td><code>products.json</code> mẫu của Vỹ</td><td>Vỹ làm ngay sau Hướng dẫn kỹ thuật ở GĐ1</td></tr>
<tr><td>Người bắt đầu trang ở GĐ3</td><td>Mockup lô 1 của Hiền</td><td>Các bạn làm module ở GĐ2 trước; mockup lô 1 xong cuối GĐ2</td></tr>
<tr><td>Tín, Thắng</td><td>Mockup lô 2 (đầu GĐ3)</td><td>Tín làm <code>footer.js</code> và hoàn thiện <code>header.js</code>, Thắng viết nội dung chữ trước nên không chờ</td></tr>
<tr><td>Hiền (làm <code>policy.html</code>)</td><td><code>faqs.json</code> của Thắng</td><td>Thắng giao từ GĐ2, hơn một giai đoạn trước khi cần</td></tr>
</tbody>
</table>
<p>Còn lại <b>không có việc nào phải chờ module của người khác</b>, vì đã có <code>stubs.js</code>. Ai phải chờ quá nửa ngày thì báo Hiền để đổi thứ tự việc hoặc nhờ người khác hỗ trợ.</p>
<h2 id="cat-viec">7. Thứ tự cắt việc nếu trễ</h2>
<p>Cắt từ trên xuống:</p>
<ol>
<li>Mini-cart (Ngà)</li>
<li>Phóng to ảnh và sản phẩm đã xem (Vỹ)</li>
<li>Đếm ngược flash sale và combo (Duy)</li>
<li>Thanh độ mạnh mật khẩu (Kiều)</li>
<li>Chế độ tối ở trang phụ</li>
</ol>
<p><b>Không cắt:</b> luồng xem sản phẩm → giỏ → thanh toán → đơn hàng, và đủ 12 trang mở được.</p>
<h2 id="kiem-thu">8. Kịch bản kiểm thử toàn luồng (Hiền chạy ở GĐ5)</h2>
<ol>
<li>Vào Trang chủ, bấm một danh mục.</li>
<li>Ở Danh mục, lọc theo giá, sắp xếp, mở 1 sản phẩm.</li>
<li>Chọn màu, số lượng, thêm giỏ (số trên header phải tăng).</li>
<li>Vào Giỏ hàng, đổi số lượng, nhập <code>WELCOME10</code>.</li>
<li>Sang Thanh toán, nhập sai số điện thoại (phải báo lỗi), sửa lại rồi đặt hàng.</li>
<li>Thấy "Đặt hàng thành công", giỏ đã trống.</li>
<li>Đăng ký tài khoản, đăng nhập, mở Tài khoản xem đơn vừa đặt.</li>
<li>Bấm tim một sản phẩm, kiểm tra tab Yêu thích.</li>
<li>Lặp lại trên điện thoại (375px) và chế độ tối.</li>
<li>Mở lần lượt Giới thiệu, Blog, Liên hệ, Khuyến mãi, Chính sách: không lỗi Console, không liên kết hỏng.</li>
</ol>
