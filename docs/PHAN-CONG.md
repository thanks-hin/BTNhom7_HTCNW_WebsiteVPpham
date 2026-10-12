<!-- Lưu ý: KHÔNG chèn dòng trống bên trong khối HTML này để GitHub không cắt khối -->
<h1>Phân công công việc</h1>
<p><a href="../README.md">← Về README</a> | <a href="HUONG-DAN-KY-THUAT.md">Hướng dẫn kỹ thuật →</a></p>
<p>Tài liệu này cho biết ai làm file nào, xong vào ngày nào, cần có gì trước khi làm, và thế nào là xong. Các tên hàm, cấu trúc dữ liệu, quy tắc đặt tên nằm ở <a href="HUONG-DAN-KY-THUAT.md">Hướng dẫn kỹ thuật</a>.</p>
<ol>
<li><a href="#tong-quan">Tổng quan 7 ngày và mốc nghiệm thu</a></li>
<li><a href="#ai-giu-file">Ai giữ chuỗi việc nào (cố định cả dự án)</a></li>
<li><a href="#quy-trinh">Quy trình 6 bước cho mỗi file và cách duyệt Pull Request</a></li>
<li><a href="#kanban">Bảng Kanban</a></li>
<li><a href="#chi-tiet">Chi tiết từng thành viên</a></li>
<li><a href="#uu-tien">Bảng mức độ ưu tiên</a></li>
<li><a href="#diem-cho">Các điểm chờ và cách không bị kẹt</a></li>
<li><a href="#kiem-thu">Kịch bản kiểm thử toàn luồng</a></li>
</ol>
<h2 id="tong-quan">1. Tổng quan 7 ngày và mốc nghiệm thu</h2>
<p>Dự kiến làm trong <b>7 ngày: Thứ Hai 12/10 đến Chủ nhật 18/10/2026</b>. Hạn cuối là <b>hết Chủ nhật 18/10</b>. Phần việc chính xong trước Ngày 6 (Thứ Bảy); Ngày 6 và Ngày 7 dành để rà soát, sửa lỗi, kiểm thử và làm bù việc bị trễ. Không có buổi họp: mọi trao đổi ghi trên Kanban hoặc Issue. Thiết kế chỉ dừng ở <b>wireframe</b> (bản phác bố cục), không làm mockup màu.</p>
<table>
<thead><tr><th>Ngày</th><th>Làm gì</th><th>Xong khi nào thì sang ngày tiếp</th></tr></thead>
<tbody>
<tr><td><b>1</b> (T2 12/10)</td><td>Nền móng: wireframe lô 1, trang mẫu, tiện ích, dữ liệu mẫu, các module cốt lõi (sản phẩm, giỏ hàng, đơn hàng, tài khoản, yêu thích), logo và icon, thẻ sản phẩm</td><td>Module chạy được trong Console; có trang mẫu đúng màu nhóm; 10 sản phẩm mẫu; wireframe 6 trang đường mua hàng</td></tr>
<tr><td><b>2</b> (T3 13/10)</td><td>Đủ 40 sản phẩm; header; khung Danh mục, form Thanh toán, Đăng nhập; wireframe lô 2; mã giảm giá</td><td>Header chạy ở mọi trang; Danh mục hiện được sản phẩm; Đăng nhập được</td></tr>
<tr><td><b>3</b> (T4 14/10)</td><td>Hoàn thiện các trang trên đường mua hàng: Danh mục (bộ lọc), Chi tiết, Giỏ hàng, Thanh toán</td><td>Xem danh mục, vào chi tiết, thêm giỏ, thanh toán và đặt hàng đều chạy được</td></tr>
<tr><td><b>4</b> (T5 15/10)</td><td>Trang chủ phần 1, Khuyến mãi, Giới thiệu, Liên hệ; viết bài blog và nội dung chính sách</td><td>Các trang trên mở được; dữ liệu blog và chính sách sẵn sàng</td></tr>
<tr><td><b>5</b> (T6 16/10)</td><td>Trang chủ phần 2, Tài khoản, Blog, Chính sách; hoàn thiện Danh mục và Chi tiết</td><td>Đủ 12 trang, đặt hàng được từ đầu đến cuối và xem đơn trong tài khoản</td></tr>
<tr><td><b>6</b> (T7 17/10)</td><td>Rà soát giao diện, sửa lỗi, kiểm tra chế độ tối, sitemap, soát chính tả</td><td>Không còn lỗi nặng; mọi trang đọc rõ ở chế độ tối</td></tr>
<tr><td><b>7</b> (CN 18/10)</td><td>Kiểm thử toàn luồng, sửa lỗi cuối, deploy, demo; làm bù việc bị trễ</td><td>Website chạy trên mạng và được nghiệm thu</td></tr>
</tbody>
</table>
<table>
<thead><tr><th>Mốc</th><th>Cuối</th><th>Tiêu chí đạt</th></tr></thead>
<tbody>
<tr><td><b>M1: Nền móng</b></td><td>Ngày 1</td><td>Mọi module chạy được trong Console; trang mẫu đúng màu nhóm; wireframe lô 1 xong</td></tr>
<tr><td><b>M2: Đường mua hàng</b></td><td>Ngày 3</td><td>Đủ 40 sản phẩm; Danh mục, Chi tiết, Giỏ hàng, Thanh toán chạy được; Đăng nhập xong</td></tr>
<tr><td><b>M3: Đủ 12 trang</b></td><td>Ngày 5</td><td>Cả 12 trang mở được, đặt hàng thành công, xem đơn trong tài khoản</td></tr>
<tr><td><b>M4: Bản hoàn thiện</b></td><td>Ngày 7</td><td>Kiểm thử xong, deploy trực tuyến, có tài liệu và bản demo</td></tr>
</tbody>
</table>
<h2 id="ai-giu-file">2. Ai giữ chuỗi việc nào (cố định cả dự án)</h2>
<p>Mỗi người giữ <b>trọn một chuỗi</b> từ dữ liệu, xử lý đến trang hiển thị. Cột <b>Số buổi dự kiến</b> là số nguyên (1 buổi = nửa ngày). Trong 7 ngày mỗi người có 14 buổi; kế hoạch dùng 9 đến 12 buổi, phần còn lại là thời gian dự phòng. Con số chỉ dùng để chia đều, không phải hạn cứng.</p>
<table>
<thead><tr><th>Thành viên</th><th>Chuỗi việc (đi từ trái sang phải)</th><th>Trang phụ trách</th><th>Số buổi dự kiến</th></tr></thead>
<tbody>
<tr><td><b>Hiền</b></td><td>Wireframe 12 trang → trang mẫu và nối Bootstrap → Giới thiệu; kiểm thử → triển khai</td><td>Trang 2 (và hỗ trợ cả nhóm)</td><td>12</td></tr>
<tr><td><b>Tín</b></td><td>Tiện ích, CSS nền, toast → header → Trang chủ</td><td>Trang 1</td><td>10</td></tr>
<tr><td><b>Duy</b></td><td>Thẻ sản phẩm → Danh mục (bộ lọc) → Khuyến mãi; chân trang</td><td>Trang 3, 9</td><td>9</td></tr>
<tr><td><b>Vỹ</b></td><td>Dữ liệu sản phẩm → <code>products.js</code> → Chi tiết sản phẩm</td><td>Trang 4</td><td>9</td></tr>
<tr><td><b>Ngà</b></td><td>Dữ liệu mã giảm giá và vận chuyển → <code>cart.js</code>, <code>coupons.js</code> → Giỏ hàng; chuỗi riêng: bài blog → Blog</td><td>Trang 5, 10</td><td>10</td></tr>
<tr><td><b>Thiên</b></td><td><code>validate.js</code>, <code>orders.js</code> → Thanh toán; chuỗi riêng: nội dung chính sách → Chính sách</td><td>Trang 6, 12</td><td>10</td></tr>
<tr><td><b>Kiều</b></td><td><code>wishlist.js</code>, <code>auth.js</code> → Đăng nhập → Tài khoản</td><td>Trang 7, 8</td><td>9</td></tr>
<tr><td><b>Thắng</b></td><td>Logo, icon, ảnh sản phẩm, banner → Liên hệ; sitemap</td><td>Trang 11</td><td>9</td></tr>
</tbody>
</table>
<p>Danh sách 12 trang: 1 Trang chủ (<code>index.html</code>), 2 Giới thiệu (<code>about.html</code>), 3 Danh mục sản phẩm (<code>products.html</code>), 4 Chi tiết sản phẩm (<code>product-detail.html</code>), 5 Giỏ hàng (<code>cart.html</code>), 6 Thanh toán (<code>checkout.html</code>), 7 Đăng nhập / Đăng ký (<code>login.html</code>), 8 Tài khoản và theo dõi đơn hàng (<code>account.html</code>), 9 Khuyến mãi và combo (<code>promotions.html</code>), 10 Blog (<code>blog.html</code>), 11 Liên hệ (<code>contact.html</code>), 12 Chính sách và Hỏi đáp (<code>policy.html</code>).</p>
<p><b>Cách chia để ít phải trao đổi file và chờ nhau:</b></p>
<ul>
<li><b>Người làm dữ liệu cũng làm trang dùng dữ liệu đó</b> (Vỹ: sản phẩm và Chi tiết; Ngà: mã giảm giá và Giỏ hàng; Kiều: tài khoản và Đăng nhập).</li>
<li><b>Người viết nội dung cũng dựng trang</b> (Ngà: Blog; Thiên: Chính sách; Hiền: Giới thiệu; Thắng: Liên hệ), nên không có file chữ nào phải chuyển tay.</li>
<li><b>Chuỗi dài thì giao phần cuối cho người khác</b>: Thanh toán tách khỏi Giỏ hàng (Ngà → Thiên); Chi tiết sản phẩm tách khỏi Danh mục (Vỹ và Duy); Trang chủ tách khỏi thẻ sản phẩm (Tín dùng thẻ của Duy).</li>
<li><b>Chỗ nào phải dùng của người khác thì đã có bản giả</b> trong <code>stubs.js</code> (sản phẩm, giỏ hàng, tài khoản, đơn hàng, yêu thích, hàm tiện ích, kiểm tra form, thẻ sản phẩm), nên không ai phải dừng chờ.</li>
<li><b>Mỗi người tự điền thẻ SEO</b> (<code>&lt;title&gt;</code>, mô tả, Open Graph, <code>alt</code> ảnh) cho trang của mình; có sẵn chỗ trong <code>_template.html</code>.</li>
</ul>
<h2 id="quy-trinh">3. Quy trình 6 bước cho mỗi file và cách duyệt Pull Request</h2>
<ol>
<li>Đọc dòng mô tả và yêu cầu đầu ra của file trong bảng ở mục 5, đọc lại <a href="HUONG-DAN-KY-THUAT.md">Hướng dẫn kỹ thuật</a>.</li>
<li>Chạy <code>git switch main</code> và <code>git pull origin main</code>, rồi tạo nhánh mới: <code>git switch -c feature/ten-file</code> (xem các loại nhánh trong <a href="../README.md">README</a>).</li>
<li>Sao chép <code>_template.html</code> (nếu là trang) hoặc tạo file JS/CSS đúng chỗ theo Hướng dẫn kỹ thuật.</li>
<li>Mở bằng <b>Live Server</b> trong VS Code, bấm F12 xem Console: không có chữ đỏ.</li>
<li>Tự đối chiếu cột <b>Yêu cầu đầu ra</b>; đạt hết thì mới đi tiếp.</li>
<li>Đẩy lên GitHub, tạo Pull Request, gắn Hiền vào mục Reviewers (riêng PR của Hiền thì gắn Ngà). Xong thì kéo thẻ trên Kanban sang "Review".</li>
</ol>
<p><b>Cách duyệt:</b> <b>Hiền là người duyệt duy nhất</b> cho mọi Pull Request của nhóm. Riêng PR do Hiền gửi thì <b>Ngà</b> duyệt (GitHub không cho tự duyệt PR của mình). Đây là quy ước của nhóm; GitHub chỉ bắt buộc có 1 người duyệt.</p>
<table>
<thead><tr><th>Người gửi Pull Request</th><th>Người duyệt</th></tr></thead>
<tbody>
<tr><td>Tín, Duy, Vỹ, Ngà, Thiên, Kiều, Thắng</td><td>Hiền</td></tr>
<tr><td>Hiền</td><td>Ngà</td></tr>
</tbody>
</table>
<ul>
<li>Người duyệt chạy thử bằng Live Server, đối chiếu cột <b>Yêu cầu đầu ra</b>, kiểm tra Console sạch, trả lời trong <b>4 giờ làm việc</b>. Đạt thì tự bấm <b>Merge</b>; chưa đạt thì góp ý bằng lời dễ hiểu.</li>
<li>Vì một người duyệt nhiều PR, <b>Hiền duyệt theo thứ tự ưu tiên</b>: trước hết là PR chặn việc của người khác (dữ liệu, module trong <code>js/modules/</code>, header, thẻ sản phẩm), sau đó mới đến PR trang. Mỗi PR nên nhỏ, một file hoặc một cụm file liên quan, để duyệt nhanh. Người gửi tự chạy thử và đối chiếu <b>Yêu cầu đầu ra</b> trước khi gửi.</li>
<li>Không ai tự duyệt Pull Request của mình. Hiền bận quá 4 giờ làm việc thì người gửi nhắn trên nhóm; Hiền có thể nhờ Ngà duyệt thay và ghi tên Ngà trên thẻ Kanban.</li>
<li>Bị xung đột Git (conflict) thì chạy lại <code>git pull origin main</code> trên nhánh của mình; vẫn kẹt thì nhờ Hiền.</li>
</ul>
<h2 id="kanban">4. Bảng Kanban</h2>
<p>Bảng Kanban là tấm bảng chia cột, mỗi thẻ là một công việc, đi từ cột trái sang cột phải khi tiến triển. Dùng <b>GitHub Projects</b> (tab Projects của repo, chọn mẫu Board) với 4 cột:</p>
<table>
<thead><tr><th>Cột</th><th>Ý nghĩa</th></tr></thead>
<tbody>
<tr><td><b>To do</b></td><td>Việc đã được giao nhưng chưa bắt đầu</td></tr>
<tr><td><b>Doing</b></td><td>Việc bạn đang làm. Mỗi người chỉ nên có 1 đến 2 thẻ ở đây</td></tr>
<tr><td><b>Review</b></td><td>Bạn làm xong, đã tạo Pull Request, đang chờ người duyệt</td></tr>
<tr><td><b>Done</b></td><td>Người duyệt đã duyệt và gộp vào <code>main</code></td></tr>
</tbody>
</table>
<p>Mỗi thẻ ghi: tên việc, người làm, hạn (ngày), yêu cầu đầu ra (chép từ mục 5), và đang chờ ai (nếu có).</p>
<ul>
<li>Bắt đầu việc nào thì kéo thẻ sang <b>Doing</b> trước khi làm.</li>
<li>Tạo Pull Request xong thì kéo sang <b>Review</b>.</li>
<li>Không tự kéo sang <b>Done</b>; chỉ người duyệt làm bước này sau khi gộp.</li>
<li>Cuối mỗi ngày, mỗi người cập nhật thẻ của mình. Thẻ nằm ở Doing quá lâu là dấu hiệu cần hỗ trợ, báo ngay trên nhóm.</li>
</ul>
<h2 id="chi-tiet">5. Chi tiết từng thành viên</h2>
<p><b>Cách đọc bảng:</b> <b>Hạn</b> là xong vào cuối ngày đó ("Ngày 1–7" là việc làm rải suốt 7 ngày). <b>Số buổi dự kiến</b> là số nguyên, 1 buổi bằng nửa ngày. Cột <b>Cần có trước</b> là thứ phải có trong tay mới làm được; dấu "—" nghĩa là không chờ ai. Chữ <i>(dùng bản giả)</i> nghĩa là làm ngay được bằng <code>stubs.js</code>, không phải chờ. <i>(Mức 4)</i> là phần làm thêm, bị cắt đầu tiên nếu trễ (xem mục 6).</p>
<p><b>Về Bootstrap:</b> dự án dùng Bootstrap 5.3 (nạp từ mạng, không dùng jQuery; giảng viên đã cho phép) cùng theme riêng của nhóm. Nút, thẻ, hộp thoại, accordion, phân trang, tab, thông báo nổi, banner trượt, ngăn trượt đều dùng sẵn của Bootstrap, không tự viết lại; chỉ tự viết phần Bootstrap không có (class tiền tố <code>sv-</code>). Quy tắc chi tiết ở <a href="HUONG-DAN-KY-THUAT.md#bootstrap">mục 8 của Hướng dẫn kỹ thuật</a>.</p>
<details open>
<summary><b>Hiền: Nhóm trưởng, người duyệt Pull Request, wireframe, trang mẫu, Trang 2 (Giới thiệu), kiểm thử và triển khai (12 buổi dự kiến)</b></summary>
<table>
<thead><tr><th>Hạn</th><th>File / việc</th><th>Mô tả công việc</th><th>Yêu cầu đầu ra</th><th>Cần có trước</th><th>Số buổi dự kiến</th></tr></thead>
<tbody>
<tr><td>Ngày 1</td><td>Repo, Kanban, bảo vệ nhánh <code>main</code>, trang mẫu <code>_template.html</code> và kiểm tra <code>bootstrap-override.css</code></td><td>Bảo vệ nhánh <code>main</code> (mỗi Pull Request cần 1 người duyệt; Hiền duyệt PR của cả nhóm, Ngà duyệt PR của Hiền), dựng bảng Kanban, mời 7 bạn. <code>README.md</code>, hai file trong <code>docs/</code>, <code>tokens.css</code> và <code>stubs.js</code> đã viết xong, chỉ cần đưa lên repo. Sau đó đưa <code>_template.html</code> vào repo, mở bằng Live Server, dán thử nút, ô nhập, thẻ, hộp thoại, accordion để xem đúng màu của nhóm ở cả chế độ sáng và tối; chỗ nào sai thì sửa thẳng trong <code>bootstrap-override.css</code></td><td>Mọi người clone về chạy được bằng Live Server; Kanban có đủ thẻ việc theo mục 5; sao chép <code>_template.html</code> là có ngay trang chạy được, đúng màu nhóm; Console sạch (trừ 404 của file chưa có)</td><td><code>tokens.css</code></td><td>1</td></tr>
<tr><td>Ngày 1</td><td>Wireframe lô 1 (6 trang: Danh mục, Chi tiết, Giỏ hàng, Thanh toán, Đăng nhập, Tài khoản)</td><td>Phác bố cục bằng ô khối và chữ mô tả (vẽ bằng Figma hoặc giấy rồi chụp). Chỉ cần bố cục máy tính, ghi chú ngắn cách xếp lại trên điện thoại (ví dụ "3 cột thành 1 cột") và ghi rõ thành phần Bootstrap dùng (lưới, accordion, tab...). Không làm mockup màu</td><td>6 ảnh trong <code>design/</code>, mỗi ảnh đánh dấu: header, danh sách, nút chính</td><td>—</td><td>1</td></tr>
<tr><td>Ngày 2</td><td>Wireframe lô 2 (6 trang: Trang chủ, Giới thiệu, Khuyến mãi, Blog, Liên hệ, Chính sách)</td><td>Như lô 1. Làm Trang chủ trước, giao sáng Ngày 2 vì Duy cần cho chân trang</td><td>6 ảnh trong <code>design/</code></td><td>—</td><td>1</td></tr>
<tr><td>Ngày 4</td><td><code>about.html</code>, <code>css/pages/about.css</code>, <code>js/pages/about.js</code></td><td>Tự viết nội dung (câu chuyện thương hiệu, sứ mệnh, mốc thời gian, đội ngũ) rồi dựng trang; con số tự chạy khi cuộn tới <i>(Mức 4)</i>; điền thẻ SEO</td><td>Khớp wireframe; đẹp ở 375px; Console sạch</td><td>Wireframe Giới thiệu và <code>_template.html</code> (của chính mình)</td><td>2</td></tr>
<tr><td>Ngày 1–7</td><td>Duyệt toàn bộ Pull Request và gỡ xung đột Git</td><td>Theo mục 3, Hiền duyệt PR của cả nhóm trong 4 giờ làm việc, ưu tiên PR dữ liệu và module; giúp cả nhóm gỡ xung đột Git khi bị kẹt. PR của Hiền (<code>tokens.css</code>, <code>_template.html</code>, <code>bootstrap-override.css</code>, <code>docs/</code>, <code>about.html</code>) do Ngà duyệt</td><td>Không PR nào nằm chờ quá 4 giờ làm việc; xung đột Git được gỡ trong ngày</td><td>PR của cả nhóm</td><td>4</td></tr>
<tr><td>Ngày 6</td><td>Rà soát giao diện</td><td>So từng trang đã merge với wireframe, mở GitHub Issue có ảnh chụp và gán người sửa</td><td>Mỗi lỗi là 1 Issue, nêu rõ trang, bước tái hiện, người phụ trách</td><td>Trang đã merge</td><td>1</td></tr>
<tr><td>Ngày 7</td><td>Kiểm thử toàn luồng</td><td>Chạy 10 bước kiểm thử (mục 8)</td><td>Bảng kết quả đạt/không đạt; mỗi lỗi gán cho 1 người</td><td>12 trang trên <code>main</code></td><td>1</td></tr>
<tr><td>Ngày 7</td><td>Deploy, tài liệu, demo</td><td>Đưa lên GitHub Pages hoặc Netlify; cập nhật <code>README</code>; soạn kịch bản demo 5 phút</td><td>Link web chạy; <code>README</code> cập nhật; kịch bản demo</td><td>Hết lỗi nặng</td><td>1</td></tr>
</tbody>
</table>
</details>
<details>
<summary><b>Tín: Khung trang và Trang 1 (Trang chủ) (10 buổi dự kiến)</b></summary>
<table>
<thead><tr><th>Hạn</th><th>File / việc</th><th>Mô tả công việc</th><th>Yêu cầu đầu ra</th><th>Cần có trước</th><th>Số buổi dự kiến</th></tr></thead>
<tbody>
<tr><td>Ngày 1</td><td><code>js/core/utils.js</code> và <code>js/core/storage.js</code></td><td>Viết hàm nhỏ dùng chung: <code>formatPrice(25000)</code> ra "25.000đ", <code>debounce</code>, <code>qs</code>/<code>qsa</code> (rút gọn <code>querySelector</code>), <code>slugify</code>; và đối tượng <code>Store</code> có <code>get(key, mặc định)</code>, <code>set</code>, <code>remove</code>, bọc lỗi nếu dữ liệu hỏng, mọi khóa bắt đầu <code>sv_</code>. Bản tạm đã có trong <code>stubs.js</code> để tham khảo</td><td>Mỗi hàm có ví dụ test trong comment, chạy đúng trong Console; <code>set</code> rồi <code>get</code> trả đúng; dữ liệu hỏng không làm sập trang</td><td>Hướng dẫn kỹ thuật</td><td>1</td></tr>
<tr><td>Ngày 1</td><td><code>css/base.css</code>, <code>css/components.css</code> và <code>components-demo.html</code></td><td><code>base.css</code>: chỉ viết phần Bootstrap không có (cuộn mượt, giảm chuyển động khi người dùng bật tùy chọn đó, khoảng trắng giữa các khối <code>--section-y</code>); lưới và responsive dùng của Bootstrap. <code>components.css</code>: chỉ viết thành phần Bootstrap không có, tiền tố <code>sv-</code> (giá gốc gạch ngang và giá sale, ngôi sao đánh giá, ô chọn số lượng +/−). Trang demo ghi cách gọi class cho cả Bootstrap lẫn <code>sv-</code></td><td>Trang trống hiển thị đúng font và màu, co giãn đúng ở 3 mức (điện thoại, <code>md</code> 768px, <code>xl</code> 1200px); trang demo hiển thị đủ mẫu Bootstrap (đã đổi màu) và mẫu <code>sv-</code></td><td><code>tokens.css</code></td><td>1</td></tr>
<tr><td>Ngày 2</td><td><code>js/core/toast.js</code> và <code>js/components/header.js</code> (bản cơ bản)</td><td><code>toast.js</code>: hàm <code>showToast(nội dung, loại)</code> hiện thông báo góc phải 3 giây, dựng trên Toast của Bootstrap. <code>header.js</code>: tự chèn thanh đầu trang (dựng trên Navbar của Bootstrap): logo, 6 mục menu, icon giỏ kèm số lượng (đọc thẳng <code>sv_cart</code>, lắng nghe sự kiện <code>cart:changed</code>), icon tài khoản (đọc <code>sv_user</code>, lắng nghe <code>auth:changed</code>)</td><td>Gọi <code>showToast</code> trong Console thấy thông báo, có 3 loại thành công/lỗi/thông tin; Chỉ cần 1 thẻ script là có header ở mọi trang; số giỏ đổi khi dữ liệu đổi</td><td>Logo và icon (Thắng, Ngày 1); chưa có thì dùng chữ thay logo</td><td>2</td></tr>
<tr><td>Ngày 3</td><td><code>header.js</code> (hoàn thiện)</td><td>Thêm menu điện thoại (nút hamburger, dùng Collapse hoặc Offcanvas của Bootstrap), nút đổi sáng/tối lưu vào <code>sv_theme</code> (gắn cả <code>data-theme</code> và <code>data-bs-theme</code> lên thẻ <code>&lt;html&gt;</code>), ô tìm kiếm có gợi ý dùng <code>Products.search</code> <i>(Mức 4: gợi ý tìm kiếm cắt trước)</i></td><td>Menu mở/đóng được; chế độ tối còn nguyên sau khi tải lại trang; gõ chữ ra gợi ý</td><td><code>Products</code> <i>(dùng bản giả)</i></td><td>2</td></tr>
<tr><td>Ngày 4</td><td><code>index.html</code> phần 1</td><td>Banner trượt (Carousel của Bootstrap) tự chạy 5 giây có nút trước/sau; lưới danh mục nổi bật; điền thẻ SEO của trang</td><td>Banner chạy mượt; bấm danh mục sang <code>products.html?category=...</code>; khớp wireframe</td><td>Wireframe Trang chủ (Hiền, sáng Ngày 2); <code>categories.data.js</code> (Vỹ) <i>(dùng bản giả)</i>; ảnh banner (Thắng, Ngày 2)</td><td>1</td></tr>
<tr><td>Ngày 5</td><td><code>index.html</code> phần 2</td><td>Sản phẩm bán chạy (dùng <code>renderProductCard</code>), flash sale đếm ngược <i>(Mức 4)</i>, lý do chọn chúng tôi, đánh giá khách hàng, ô nhận tin; điền thẻ SEO</td><td>Đủ các mục theo wireframe; đẹp ở 375px; Console sạch</td><td><code>renderProductCard</code> (Duy, Ngày 1) <i>(dùng bản giả)</i>; lời đánh giá trong <code>content.md</code> (Thắng, Ngày 2)</td><td>2</td></tr>
<tr><td>Ngày 6</td><td>Sửa lỗi, kiểm tra chế độ tối</td><td>Sửa lỗi liên quan trang 1 và file nền; chạy từng trang ở chế độ tối, sửa chỗ khó đọc</td><td>Issue được gán đóng hết; cả 12 trang đọc rõ ở chế độ tối</td><td>Danh sách lỗi (Hiền)</td><td>1</td></tr>
</tbody>
</table>
</details>
<details>
<summary><b>Duy: Hiển thị sản phẩm, footer, Trang 3 (Danh mục) và 9 (Khuyến mãi) (9 buổi dự kiến)</b></summary>
<table>
<thead><tr><th>Hạn</th><th>File / việc</th><th>Mô tả công việc</th><th>Yêu cầu đầu ra</th><th>Cần có trước</th><th>Số buổi dự kiến</th></tr></thead>
<tbody>
<tr><td>Ngày 1</td><td><code>js/components/product-card.js</code> và <code>css/product-card.css</code></td><td>Viết hàm <code>renderProductCard(product)</code> trả về chuỗi HTML dựng trên thẻ <code>.card</code> của Bootstrap: ảnh, tên, giá gốc gạch ngang / giá sale, số sao, nút Thêm giỏ (<code>Cart.add</code>), nút tim (<code>Wishlist.toggle</code>). Bản tạm đã có trong <code>stubs.js</code> để tham khảo</td><td>Gọi hàm với 3 sản phẩm mẫu cho 3 thẻ đúng; hết hàng thì nút bị mờ; có thể gọi từ trang khác</td><td><code>stubs.js</code> (có sẵn sản phẩm mẫu, <code>Cart</code>, <code>Wishlist</code>)</td><td>1</td></tr>
<tr><td>Ngày 2</td><td><code>js/components/footer.js</code></td><td>Chân trang: liên kết, ô đăng ký nhận tin, mạng xã hội (dựng bằng lưới và thành phần Bootstrap), tự chèn vào <code>&lt;footer id="site-footer"&gt;</code></td><td>Có mặt ở mọi trang; khớp wireframe Trang chủ</td><td>Wireframe Trang chủ (Hiền, sáng Ngày 2)</td><td>1</td></tr>
<tr><td>Ngày 2</td><td><code>products.html</code> khung</td><td>Lưới sản phẩm đọc từ <code>Products.load()</code>, dùng thẻ ở trên; khung thanh lọc bên trái (chưa hoạt động); điền thẻ SEO</td><td>Hiện đủ sản phẩm mẫu dạng lưới 4 cột (máy tính), 2 cột (điện thoại): <code>row-cols-2 row-cols-xl-4</code></td><td>Wireframe Danh mục và <code>_template.html</code> (Hiền, Ngày 1)</td><td>1</td></tr>
<tr><td>Ngày 3</td><td><code>products.html</code> bộ lọc</td><td>Lọc theo danh mục, thương hiệu, khoảng giá, màu, đánh giá; sắp xếp (giá, mới, bán chạy); phân trang 12 món/trang (Pagination của Bootstrap); lưu bộ lọc trên địa chỉ URL</td><td>Lọc đúng với 40 sản phẩm; tải lại trang vẫn giữ bộ lọc; gửi link cho bạn thì thấy đúng kết quả đó</td><td>40 sản phẩm (Vỹ, Ngày 2) <i>(làm trước bằng 10 mẫu)</i></td><td>2</td></tr>
<tr><td>Ngày 4</td><td><code>promotions.html</code>, <code>css/pages/promotions.css</code>, <code>js/pages/promotions.js</code></td><td>Banner, danh sách mã giảm giá (đọc <code>coupons.data.js</code>) có nút sao chép, 3 combo "Bộ dụng cụ cho học sinh / sinh viên / văn phòng" thêm được vào giỏ, đếm ngược flash sale <i>(Mức 4)</i>; điền thẻ SEO</td><td>Bấm "Sao chép" thì mã vào clipboard và hiện thông báo; combo thêm được vào giỏ; khớp wireframe</td><td><code>coupons.data.js</code> (Ngà, Ngày 1); wireframe Khuyến mãi (Hiền, Ngày 2)</td><td>2</td></tr>
<tr><td>Ngày 5</td><td><code>products.html</code> hoàn thiện</td><td>Nút chuyển lưới/danh sách <i>(Mức 4)</i>; trạng thái đang tải, trống ("không tìm thấy"); responsive</td><td>Khớp wireframe; không lỗi Console; đẹp ở 375px</td><td>Phần bộ lọc xong</td><td>1</td></tr>
<tr><td>Ngày 6</td><td>Sửa lỗi</td><td>Sửa lỗi liên quan trang 3 và 9, thẻ sản phẩm, chân trang</td><td>Issue được gán đóng hết</td><td>Danh sách lỗi (Hiền)</td><td>1</td></tr>
</tbody>
</table>
</details>
<details>
<summary><b>Vỹ: Dữ liệu sản phẩm, Trang 4 (Chi tiết sản phẩm) (9 buổi dự kiến)</b></summary>
<table>
<thead><tr><th>Hạn</th><th>File / việc</th><th>Mô tả công việc</th><th>Yêu cầu đầu ra</th><th>Cần có trước</th><th>Số buổi dự kiến</th></tr></thead>
<tbody>
<tr><td>Ngày 1</td><td><code>js/data/products.data.js</code> bản mẫu (10 món) và <code>js/data/categories.data.js</code></td><td>Nhập 10 sản phẩm theo cấu trúc ở mục 4 của Hướng dẫn kỹ thuật, gán vào <code>window.SV_DATA.products</code> (và <code>.categories</code>); chỉ chứa dữ liệu, không viết logic. 8 danh mục: bút viết, vở/sổ, giấy in, dụng cụ văn phòng, bìa/file, dụng cụ học tập, mỹ thuật, thiết bị văn phòng (mỗi mục có <code>id</code>, <code>name</code>, <code>slug</code>, <code>icon</code>). Đẩy lên <code>main</code> ngay trong buổi sáng để Thắng và mọi người dùng</td><td>Mở trang, gõ <code>SV_DATA.products.length</code> trong Console ra 10, không có chữ đỏ; <code>category</code> khớp <code>id</code> danh mục; ảnh đặt tên đúng quy ước <code>SP001-1.jpg</code></td><td>Hướng dẫn kỹ thuật</td><td>1</td></tr>
<tr><td>Ngày 1</td><td><code>js/modules/products.js</code></td><td>Viết <code>load()</code>, <code>getById</code>, <code>getBySlug</code>, <code>getByCategory</code>, <code>search(q)</code>, <code>related(id)</code>, <code>getCategories()</code>; đọc dữ liệu từ <code>window.SV_DATA</code> (không dùng <code>fetch</code>), vẫn giữ kiểu async như Hướng dẫn kỹ thuật; thiếu dữ liệu thì <code>console.error</code> rõ ràng</td><td>Test các hàm trong Console; <code>search("bút")</code> ra đúng kết quả; dùng được cả với <code>await</code> lẫn <code>.then</code></td><td><code>utils.js</code>, <code>storage.js</code> <i>(dùng bản giả)</i></td><td>1</td></tr>
<tr><td>Ngày 2</td><td><code>products.data.js</code> đủ 40 món</td><td>Thêm 30 món; tự viết mô tả 1 đến 2 câu mỗi món; ảnh dùng tên cố định (ảnh thật do Thắng thả vào, chưa có thì dùng ảnh tạm trùng tên). Báo danh sách 40 món cho Thắng ngay khi xong</td><td>Mỗi danh mục có ít nhất 4 món; 8 món có <code>salePrice</code>; 2 món hết hàng; không trùng <code>id</code> hay <code>slug</code>; Console không có lỗi cú pháp</td><td><code>categories.data.js</code></td><td>2</td></tr>
<tr><td>Ngày 3</td><td><code>product-detail.html</code> phần đầu</td><td>Đọc <code>?slug=</code> từ URL; hiện ảnh chính và ảnh nhỏ, tên, giá, chọn màu, chọn số lượng, nút Thêm giỏ và Mua ngay; điền thẻ SEO</td><td>Thêm giỏ thì số trên header tăng; sai <code>slug</code> hiện thông báo "Không tìm thấy"; khớp wireframe</td><td><code>Cart</code> <i>(dùng bản giả)</i>; wireframe Chi tiết và <code>_template.html</code> (Hiền, Ngày 1)</td><td>2</td></tr>
<tr><td>Ngày 5</td><td><code>product-detail.html</code> hoàn thiện</td><td>Tab Mô tả/Thông số/Đánh giá (Tab của Bootstrap); sản phẩm liên quan (<code>renderProductCard</code>); phóng to ảnh và sản phẩm đã xem (lưu <code>sv_recent</code>) <i>(Mức 4)</i></td><td>Đủ mọi mục theo wireframe; đẹp ở 375px; Console sạch</td><td><code>renderProductCard</code> <i>(dùng bản giả)</i></td><td>1</td></tr>
<tr><td>Ngày 6</td><td>Sửa lỗi, kiểm tra dữ liệu toàn site</td><td>Kiểm tra ảnh khớp mã sản phẩm, không trùng <code>id</code>/<code>slug</code>, giá hợp lý; sửa lỗi liên quan trang 4</td><td>Issue được gán đóng hết; dữ liệu 40 món sạch</td><td>Danh sách lỗi (Hiền)</td><td>2</td></tr>
</tbody>
</table>
</details>
<details>
<summary><b>Ngà: Giỏ hàng, mã giảm giá, Trang 5 (Giỏ hàng) và 10 (Blog) (10 buổi dự kiến)</b></summary>
<table>
<thead><tr><th>Hạn</th><th>File / việc</th><th>Mô tả công việc</th><th>Yêu cầu đầu ra</th><th>Cần có trước</th><th>Số buổi dự kiến</th></tr></thead>
<tbody>
<tr><td>Ngày 1</td><td><code>js/data/coupons.data.js</code> và <code>js/data/shipping.data.js</code></td><td>3 mã: <code>WELCOME10</code> (giảm 10%), <code>FREESHIP</code>, <code>VPP50</code> (giảm 50.000đ); mỗi mã có <code>code</code>, <code>type</code>, <code>value</code>, <code>minOrder</code>, <code>expires</code>, <code>description</code>; có 1 mã hết hạn để test. <code>shipping.data.js</code>: ít nhất 10 tỉnh/thành, phí ship theo vùng, mức miễn phí vận chuyển. Đẩy lên <code>main</code> ngay buổi sáng vì Duy và Thiên dùng</td><td>Console không có lỗi cú pháp; <code>SV_DATA.coupons</code> và <code>SV_DATA.shipping</code> đọc được; <code>shipping</code> có ghi mức freeship</td><td>Hướng dẫn kỹ thuật</td><td>1</td></tr>
<tr><td>Ngày 1</td><td><code>js/modules/cart.js</code></td><td>Viết <code>Cart.add(id, qty, color)</code>, <code>remove</code>, <code>update</code>, <code>get</code>, <code>count</code>, <code>subtotal</code>, <code>clear</code>; không cho vượt tồn kho; mỗi lần đổi thì phát sự kiện <code>cart:changed</code></td><td>Test 8 tình huống trong Console (thêm món mới, thêm món trùng, vượt tồn kho, xóa, xóa hết...); số trên header đổi theo</td><td><code>storage.js</code>, <code>utils.js</code> <i>(dùng bản giả)</i>; <code>Products</code> <i>(dùng bản giả)</i></td><td>1</td></tr>
<tr><td>Ngày 2</td><td><code>js/modules/coupons.js</code></td><td>Viết <code>Coupons.apply(code, subtotal)</code> trả về <code>{valid, discount, freeShip, message}</code>; kiểm tra tồn tại, hết hạn, đơn tối thiểu</td><td>Test 5 tình huống: mã đúng, sai, hết hạn, chưa đủ đơn tối thiểu, viết thường</td><td><code>coupons.data.js</code>; hàm <code>Cart.subtotal</code></td><td>1</td></tr>
<tr><td>Ngày 3</td><td><code>cart.html</code>, <code>css/pages/cart.css</code>, <code>js/pages/cart-page.js</code></td><td>Bảng sản phẩm; nút cộng/trừ/xóa; ô nhập mã; tổng tiền; giỏ trống thì hiện lời nhắn kèm nút "Tiếp tục mua"; thanh tiến độ "Mua thêm X đồng để được miễn phí giao hàng" (Progress của Bootstrap, đọc mức freeship từ <code>shipping.data.js</code>); nút Thanh toán; điền thẻ SEO</td><td>Đổi số lượng thì tổng đổi ngay; mã áp dụng hiển thị số tiền giảm; thanh freeship chạy đúng; giỏ trống khớp wireframe; đẹp ở 375px</td><td>Wireframe Giỏ hàng và <code>_template.html</code> (Hiền, Ngày 1)</td><td>2</td></tr>
<tr><td>Ngày 4</td><td><code>js/data/posts.data.js</code></td><td>Tự viết 8 bài vào <code>window.SV_DATA.posts</code> (tiêu đề, ảnh, tóm tắt, nội dung, chủ đề, ngày); ảnh bìa lấy từ Unsplash/Pexels, rộng 800px, đặt trong <code>assets/images/blog/</code></td><td>Console không có lỗi cú pháp; đủ 8 bài, mỗi bài có ảnh; soát chính tả</td><td>Hướng dẫn kỹ thuật</td><td>2</td></tr>
<tr><td>Ngày 5</td><td><code>blog.html</code>, <code>css/pages/blog.css</code>, <code>js/pages/blog.js</code></td><td>Trang blog đọc từ <code>posts.data.js</code>: danh sách bài, lọc theo chủ đề, tìm bài, phân trang (Pagination), bấm vào mở bài trong hộp thoại (Modal của Bootstrap); điền thẻ SEO</td><td>Lọc và tìm kiếm đúng; mở bài đọc được hết; khớp wireframe; đẹp ở 375px; Console sạch</td><td>Wireframe Blog (Hiền, Ngày 2)</td><td>2</td></tr>
<tr><td>Ngày 6</td><td>Sửa lỗi</td><td>Sửa lỗi liên quan trang 5 và 10</td><td>Issue được gán đóng hết</td><td>Danh sách lỗi (Hiền)</td><td>1</td></tr>
</tbody>
</table>
</details>
<details>
<summary><b>Thiên: Kiểm tra form, đơn hàng, Trang 6 (Thanh toán) và 12 (Chính sách và FAQ) (10 buổi dự kiến)</b></summary>
<table>
<thead><tr><th>Hạn</th><th>File / việc</th><th>Mô tả công việc</th><th>Yêu cầu đầu ra</th><th>Cần có trước</th><th>Số buổi dự kiến</th></tr></thead>
<tbody>
<tr><td>Ngày 1</td><td><code>js/core/validate.js</code></td><td>Viết <code>isEmail</code>, <code>isPhoneVN</code>, <code>isRequired</code>, <code>minLength</code>, <code>showFieldError(input, thông báo)</code> (dùng <code>.is-invalid</code> và <code>.invalid-feedback</code> của Bootstrap) và <code>clearFieldError(input)</code>. Bản tạm đã có trong <code>stubs.js</code> để tham khảo</td><td>Test 10 giá trị trong Console (SĐT 10 số đầu 0 đúng, thiếu số sai, email thiếu @ sai...); Kiều, Thắng dùng được</td><td>Hướng dẫn kỹ thuật</td><td>1</td></tr>
<tr><td>Ngày 1</td><td><code>js/modules/orders.js</code></td><td>Viết <code>Orders.create(order)</code>, <code>listByUser</code>, <code>getById</code>, <code>updateStatus</code>; mã đơn dạng <code>DH-20261007-001</code></td><td>Test: tạo đơn rồi lấy lại đúng; mỗi đơn có mã không trùng</td><td><code>storage.js</code> <i>(dùng bản giả)</i>; <code>Auth</code> <i>(dùng bản giả)</i></td><td>1</td></tr>
<tr><td>Ngày 2</td><td><code>checkout.html</code> phần form</td><td>Form thông tin giao hàng: họ tên, SĐT, email, tỉnh/thành, địa chỉ; kiểm tra từng ô khi rời ô; điền thẻ SEO</td><td>Nhập sai thì hiện lỗi đúng ô; nhập đúng thì cho đi tiếp</td><td><code>validate.js</code> (của chính mình); <code>shipping.data.js</code> (Ngà, Ngày 1); wireframe Thanh toán và <code>_template.html</code> (Hiền, Ngày 1)</td><td>2</td></tr>
<tr><td>Ngày 3</td><td><code>checkout.html</code> hoàn thiện</td><td>Chọn giao hàng và thanh toán (COD, chuyển khoản, ví điện tử giả lập); khung tóm tắt đơn (đọc <code>Cart</code>, <code>Coupons</code>); nút đặt hàng tạo đơn, xóa giỏ; màn hình "Đặt hàng thành công" kèm mã đơn; tự lưu nháp form (<code>sv_checkout_draft</code>) <i>(Mức 4)</i></td><td>Đặt hàng xong giỏ trống, <code>sv_orders</code> có đơn mới; tự chạy luồng Giỏ → Thanh toán 5 lần và ghi kết quả vào mô tả PR</td><td><code>Cart</code>, <code>Coupons</code>, <code>Auth</code> <i>(dùng bản giả)</i></td><td>2</td></tr>
<tr><td>Ngày 4</td><td><code>js/data/faqs.data.js</code> và nội dung 4 chính sách</td><td>Tự viết ít nhất 12 câu hỏi thường gặp (vào <code>window.SV_DATA.faqs</code>) và 4 chính sách: đổi trả, vận chuyển, bảo mật, thanh toán (mỗi chính sách 150 đến 300 chữ)</td><td>Console không có lỗi cú pháp; soát chính tả</td><td>—</td><td>1</td></tr>
<tr><td>Ngày 5</td><td><code>policy.html</code>, <code>css/pages/policy.css</code>, <code>js/pages/policy.js</code></td><td>Trang chính sách: mục lục dính bên trái, 4 mục chính sách, FAQ dạng bấm mở/đóng (Accordion của Bootstrap) đọc từ <code>faqs.data.js</code>; điền thẻ SEO</td><td>Mở được; FAQ mở/đóng mượt; khớp wireframe; đẹp ở 375px; Console sạch</td><td><code>faqs.data.js</code> (của chính mình); wireframe Chính sách (Hiền, Ngày 2)</td><td>2</td></tr>
<tr><td>Ngày 6</td><td>Sửa lỗi</td><td>Sửa lỗi liên quan trang 6 và 12</td><td>Issue được gán đóng hết</td><td>Danh sách lỗi (Hiền)</td><td>1</td></tr>
</tbody>
</table>
</details>
<details>
<summary><b>Kiều: Tài khoản, Trang 7 (Đăng nhập) và 8 (Tài khoản) (9 buổi dự kiến)</b></summary>
<table>
<thead><tr><th>Hạn</th><th>File / việc</th><th>Mô tả công việc</th><th>Yêu cầu đầu ra</th><th>Cần có trước</th><th>Số buổi dự kiến</th></tr></thead>
<tbody>
<tr><td>Ngày 1</td><td><code>js/modules/wishlist.js</code> và <code>js/modules/auth.js</code></td><td><code>wishlist.js</code>: viết <code>Wishlist.toggle(id)</code>, <code>has</code>, <code>list</code>, <code>count</code>; phát sự kiện <code>wishlist:changed</code>; khóa <code>sv_wishlist</code>. <code>auth.js</code>: viết <code>Auth.register({name,email,password})</code>, <code>login</code>, <code>logout</code>, <code>current()</code>; mật khẩu băm bằng SHA-256 (<code>crypto.subtle</code>), không lưu chữ thường; email trùng thì báo lỗi; phát sự kiện <code>auth:changed</code></td><td>Test: bấm hai lần thì thêm rồi bỏ; tải lại trang vẫn còn; Test 6 tình huống: đăng ký mới, trùng email, đăng nhập đúng, sai mật khẩu, đăng xuất, <code>current()</code> sau tải lại</td><td><code>storage.js</code>, <code>utils.js</code> <i>(dùng bản giả)</i></td><td>2</td></tr>
<tr><td>Ngày 2</td><td><code>login.html</code>, <code>css/pages/login.css</code>, <code>js/pages/login-page.js</code></td><td>Hai tab Đăng nhập/Đăng ký (Nav tabs của Bootstrap); kiểm tra dữ liệu; hiện/ẩn mật khẩu; ghi nhớ đăng nhập; giao diện "quên mật khẩu" (chỉ hình thức) và thanh độ mạnh mật khẩu <i>(Mức 4)</i>; điền thẻ SEO</td><td>Đăng ký rồi đăng nhập thành công, header đổi theo; sai thì báo đúng lỗi; khớp wireframe</td><td><code>auth.js</code> (của chính mình); <code>validate.js</code> <i>(dùng bản giả)</i>; wireframe Đăng nhập và <code>_template.html</code> (Hiền, Ngày 1)</td><td>2</td></tr>
<tr><td>Ngày 3</td><td><code>account.html</code> khung</td><td>Khung 4 tab (Thông tin, Đơn hàng, Yêu thích, Sổ địa chỉ); nếu chưa đăng nhập thì chuyển về <code>login.html</code>; điền thẻ SEO</td><td>Chưa đăng nhập thì không vào được; có 4 tab chuyển được; khớp wireframe</td><td><code>auth.js</code> (của chính mình); wireframe Tài khoản (Hiền, Ngày 1)</td><td>1</td></tr>
<tr><td>Ngày 5</td><td><code>account.html</code> các tab</td><td>Thông tin cá nhân (sửa tên, SĐT, đổi mật khẩu); Đơn hàng (danh sách, thanh tiến trình trạng thái, nút hủy đơn, nút mua lại); Yêu thích (hiện bằng <code>renderProductCard</code>); Sổ địa chỉ</td><td>Đơn vừa đặt xuất hiện ở tab Đơn hàng; hủy được đơn <code>pending</code>; bỏ tim thì mất khỏi tab Yêu thích</td><td><code>Orders</code> <i>(dùng bản giả)</i>; <code>wishlist.js</code> (của chính mình); <code>renderProductCard</code> <i>(dùng bản giả)</i></td><td>3</td></tr>
<tr><td>Ngày 6</td><td>Sửa lỗi</td><td>Sửa lỗi liên quan trang 7 và 8</td><td>Issue được gán đóng hết</td><td>Danh sách lỗi (Hiền)</td><td>1</td></tr>
</tbody>
</table>
</details>
<details>
<summary><b>Thắng: Hình ảnh, logo, Trang 11 (Liên hệ), sitemap (9 buổi dự kiến)</b></summary>
<table>
<thead><tr><th>Hạn</th><th>File / việc</th><th>Mô tả công việc</th><th>Yêu cầu đầu ra</th><th>Cần có trước</th><th>Số buổi dự kiến</th></tr></thead>
<tbody>
<tr><td>Ngày 1</td><td>Logo, favicon, icon</td><td>Làm logo đơn giản (chữ và biểu tượng) bằng màu trong <code>tokens.css</code>; tải icon Lucide cần dùng (giỏ, tim, tìm kiếm, người, menu, sao, xóa, cộng, trừ). Làm đầu tiên vì Tín cần cho header</td><td><code>assets/logo.svg</code>, <code>assets/favicon.ico</code>, <code>assets/icons/*.svg</code></td><td><code>tokens.css</code></td><td>1</td></tr>
<tr><td>Ngày 1</td><td>Ảnh sản phẩm SP001–SP010</td><td>Tìm ảnh miễn phí bản quyền (Unsplash, Pexels) hoặc tự chụp; đặt tên <code>SP001-1.jpg</code>, <code>SP001-2.jpg</code>...; rộng 800px, nặng không quá 150KB</td><td><code>assets/images/products/</code> có SP001–SP010, mỗi món ít nhất 1 ảnh</td><td><code>products.data.js</code> mẫu 10 món (Vỹ, buổi sáng Ngày 1)</td><td>1</td></tr>
<tr><td>Ngày 2</td><td>Ảnh banner và nội dung chung</td><td>Chọn 3 ảnh banner, viết slogan, nội dung banner, 6 lời đánh giá khách hàng</td><td><code>assets/images/banners/</code> và file <code>content.md</code></td><td>—</td><td>1</td></tr>
<tr><td>Ngày 3</td><td>Ảnh sản phẩm SP011–SP040</td><td>Như trên, theo danh sách 40 món của Vỹ</td><td><code>assets/images/products/</code> đủ 40 sản phẩm; thiếu thì dùng ảnh tạm</td><td>Danh sách 40 món (Vỹ, cuối Ngày 2)</td><td>2</td></tr>
<tr><td>Ngày 4</td><td><code>contact.html</code>, <code>css/pages/contact.css</code></td><td>Tự viết nội dung (thông tin cửa hàng, giờ làm việc); form liên hệ (họ tên, email, nội dung) kiểm tra từng ô; nhúng bản đồ (iframe Google Maps); vài câu FAQ ngắn; điền thẻ SEO</td><td>Gửi sai thì báo lỗi; gửi đúng thì hiện thông báo cảm ơn; bản đồ hiển thị; đẹp ở 375px</td><td><code>validate.js</code> <i>(dùng bản giả)</i>; wireframe Liên hệ (Hiền, Ngày 2)</td><td>2</td></tr>
<tr><td>Ngày 6</td><td><code>sitemap.xml</code>, <code>robots.txt</code>, soát chính tả</td><td>Làm sitemap liệt kê đủ 12 trang và <code>robots.txt</code>; đọc lại toàn bộ chữ trên 12 trang, ghi lỗi chính tả thành Issue. Thẻ SEO từng trang do chủ trang tự điền</td><td>Sitemap đủ 12 trang; lỗi chính tả đã báo hoặc sửa hết</td><td>Nội dung cuối của 12 trang</td><td>1</td></tr>
<tr><td>Ngày 6</td><td>Sửa lỗi</td><td>Sửa lỗi liên quan trang 2 và 11, ảnh bị thiếu hoặc sai</td><td>Issue được gán đóng hết</td><td>Danh sách lỗi (Hiền)</td><td>1</td></tr>
</tbody>
</table>
</details>
<h2 id="uu-tien">6. Bảng mức độ ưu tiên</h2>
<p>Bảng xếp mọi file và việc theo thứ tự <b>quan trọng giảm dần</b>. Dùng để quyết định làm gì trước khi nhiều việc dồn cùng lúc, và cắt gì khi bị trễ.</p>
<ul>
<li><b>Mức 1, Bắt buộc:</b> không có thì khách không mua hàng được. Không cắt.</li>
<li><b>Mức 2, Cao:</b> cần để website đủ chức năng. Chỉ được làm bản đơn giản.</li>
<li><b>Mức 3, Trung bình:</b> trang phụ và nội dung. Được rút gọn.</li>
<li><b>Mức 4, Thấp:</b> phần làm thêm. Nếu trễ thì <b>cắt từ dưới bảng lên</b>.</li>
</ul>
<table>
<thead><tr><th>Thứ tự</th><th>File / việc</th><th>Người</th><th>Hạn</th><th>Mức ưu tiên</th><th>Nếu trễ</th></tr></thead>
<tbody>
<tr><td>1</td><td><code>tokens.css</code>, <code>stubs.js</code>, <code>README</code>, tài liệu (đã xong)</td><td>Hiền</td><td>Xong</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>2</td><td>Repo, Kanban, bảo vệ <code>main</code></td><td>Hiền</td><td>Ngày 1</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>3</td><td><code>_template.html</code> và kiểm tra <code>bootstrap-override.css</code></td><td>Hiền</td><td>Ngày 1</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>4</td><td><code>utils.js</code>, <code>storage.js</code></td><td>Tín</td><td>Ngày 1</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>5</td><td><code>products.data.js</code> mẫu, <code>categories.data.js</code>, <code>products.js</code></td><td>Vỹ</td><td>Ngày 1</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>6</td><td><code>cart.js</code>, <code>coupons.data.js</code>, <code>shipping.data.js</code></td><td>Ngà</td><td>Ngày 1</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>7</td><td><code>validate.js</code>, <code>orders.js</code></td><td>Thiên</td><td>Ngày 1</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>8</td><td><code>base.css</code>, <code>components.css</code></td><td>Tín</td><td>Ngày 1</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>9</td><td>Wireframe lô 1 (6 trang đường mua hàng)</td><td>Hiền</td><td>Ngày 1</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>10</td><td><code>product-card.js</code></td><td>Duy</td><td>Ngày 1</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>11</td><td><code>header.js</code> bản cơ bản</td><td>Tín</td><td>Ngày 2</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>12</td><td><code>products.data.js</code> đủ 40 món</td><td>Vỹ</td><td>Ngày 2</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>13</td><td><code>products.html</code> (khung và bộ lọc)</td><td>Duy</td><td>Ngày 2–3</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>14</td><td><code>product-detail.html</code> phần đầu</td><td>Vỹ</td><td>Ngày 3</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>15</td><td><code>cart.html</code></td><td>Ngà</td><td>Ngày 3</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>16</td><td><code>checkout.html</code> (form và hoàn thiện)</td><td>Thiên</td><td>Ngày 2–3</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>17</td><td>Kiểm thử toàn luồng</td><td>Hiền</td><td>Ngày 7</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>18</td><td>Deploy, README, demo</td><td>Hiền</td><td>Ngày 7</td><td>1 – Bắt buộc</td><td>Không cắt, không rút gọn</td></tr>
<tr><td>19</td><td><code>coupons.js</code></td><td>Ngà</td><td>Ngày 2</td><td>2 – Cao</td><td>Làm bản đơn giản trước, hoàn thiện sau</td></tr>
<tr><td>20</td><td><code>auth.js</code>, <code>wishlist.js</code></td><td>Kiều</td><td>Ngày 1</td><td>2 – Cao</td><td>Làm bản đơn giản trước, hoàn thiện sau</td></tr>
<tr><td>21</td><td><code>login.html</code></td><td>Kiều</td><td>Ngày 2</td><td>2 – Cao</td><td>Làm bản đơn giản trước, hoàn thiện sau</td></tr>
<tr><td>22</td><td><code>account.html</code> (khung và các tab)</td><td>Kiều</td><td>Ngày 3–5</td><td>2 – Cao</td><td>Làm bản đơn giản trước, hoàn thiện sau</td></tr>
<tr><td>23</td><td><code>header.js</code> hoàn thiện (menu điện thoại, đổi sáng/tối)</td><td>Tín</td><td>Ngày 3</td><td>2 – Cao</td><td>Làm bản đơn giản trước, hoàn thiện sau</td></tr>
<tr><td>24</td><td><code>index.html</code> (phần 1 và 2)</td><td>Tín</td><td>Ngày 4–5</td><td>2 – Cao</td><td>Làm bản đơn giản trước, hoàn thiện sau</td></tr>
<tr><td>25</td><td><code>footer.js</code></td><td>Duy</td><td>Ngày 2</td><td>2 – Cao</td><td>Làm bản đơn giản trước, hoàn thiện sau</td></tr>
<tr><td>26</td><td><code>toast.js</code></td><td>Tín</td><td>Ngày 2</td><td>2 – Cao</td><td>Làm bản đơn giản trước, hoàn thiện sau</td></tr>
<tr><td>27</td><td>Wireframe lô 2 (6 trang còn lại)</td><td>Hiền</td><td>Ngày 2</td><td>2 – Cao</td><td>Làm bản đơn giản trước, hoàn thiện sau</td></tr>
<tr><td>28</td><td>Logo, favicon, icon</td><td>Thắng</td><td>Ngày 1</td><td>2 – Cao</td><td>Làm bản đơn giản trước, hoàn thiện sau</td></tr>
<tr><td>29</td><td>Ảnh sản phẩm (40 món), ảnh banner, <code>content.md</code></td><td>Thắng</td><td>Ngày 1–3</td><td>2 – Cao</td><td>Làm bản đơn giản trước, hoàn thiện sau</td></tr>
<tr><td>30</td><td><code>products.html</code> hoàn thiện (trạng thái trống, responsive)</td><td>Duy</td><td>Ngày 5</td><td>2 – Cao</td><td>Làm bản đơn giản trước, hoàn thiện sau</td></tr>
<tr><td>31</td><td><code>product-detail.html</code> hoàn thiện (tab, sản phẩm liên quan)</td><td>Vỹ</td><td>Ngày 5</td><td>2 – Cao</td><td>Làm bản đơn giản trước, hoàn thiện sau</td></tr>
<tr><td>32</td><td>Rà soát giao diện</td><td>Hiền</td><td>Ngày 6</td><td>2 – Cao</td><td>Làm bản đơn giản trước, hoàn thiện sau</td></tr>
<tr><td>33</td><td>Sửa lỗi và kiểm tra chế độ tối</td><td>Mọi người</td><td>Ngày 6</td><td>2 – Cao</td><td>Làm bản đơn giản trước, hoàn thiện sau</td></tr>
<tr><td>34</td><td><code>promotions.html</code></td><td>Duy</td><td>Ngày 4</td><td>3 – Trung bình</td><td>Làm bản rút gọn; bỏ nếu thật sự hết thời gian</td></tr>
<tr><td>35</td><td><code>about.html</code></td><td>Hiền</td><td>Ngày 4</td><td>3 – Trung bình</td><td>Làm bản rút gọn; bỏ nếu thật sự hết thời gian</td></tr>
<tr><td>36</td><td><code>contact.html</code></td><td>Thắng</td><td>Ngày 4</td><td>3 – Trung bình</td><td>Làm bản rút gọn; bỏ nếu thật sự hết thời gian</td></tr>
<tr><td>37</td><td>Chính sách (<code>faqs.data.js</code>, <code>policy.html</code>)</td><td>Thiên</td><td>Ngày 4–5</td><td>3 – Trung bình</td><td>Làm bản rút gọn; bỏ nếu thật sự hết thời gian</td></tr>
<tr><td>38</td><td>Blog (<code>posts.data.js</code>, <code>blog.html</code>)</td><td>Ngà</td><td>Ngày 4–5</td><td>3 – Trung bình</td><td>Làm bản rút gọn; bỏ nếu thật sự hết thời gian</td></tr>
<tr><td>39</td><td><code>sitemap.xml</code>, <code>robots.txt</code>, soát chính tả</td><td>Thắng</td><td>Ngày 6</td><td>3 – Trung bình</td><td>Làm bản rút gọn; bỏ nếu thật sự hết thời gian</td></tr>
<tr><td>40</td><td>Lưu nháp form thanh toán (<code>sv_checkout_draft</code>)</td><td>Thiên</td><td>Ngày 3</td><td>4 – Thấp (cắt trước)</td><td>Cắt đầu tiên</td></tr>
<tr><td>41</td><td>Gợi ý tìm kiếm trong header</td><td>Tín</td><td>Ngày 3</td><td>4 – Thấp (cắt trước)</td><td>Cắt đầu tiên</td></tr>
<tr><td>42</td><td>Nút chuyển lưới/danh sách ở Danh mục</td><td>Duy</td><td>Ngày 5</td><td>4 – Thấp (cắt trước)</td><td>Cắt đầu tiên</td></tr>
<tr><td>43</td><td>Phóng to ảnh, sản phẩm đã xem</td><td>Vỹ</td><td>Ngày 5</td><td>4 – Thấp (cắt trước)</td><td>Cắt đầu tiên</td></tr>
<tr><td>44</td><td>Đếm ngược flash sale (Trang chủ, Khuyến mãi)</td><td>Tín, Duy</td><td>Ngày 4–5</td><td>4 – Thấp (cắt trước)</td><td>Cắt đầu tiên</td></tr>
<tr><td>45</td><td>Thanh độ mạnh mật khẩu, giao diện quên mật khẩu</td><td>Kiều</td><td>Ngày 2</td><td>4 – Thấp (cắt trước)</td><td>Cắt đầu tiên</td></tr>
<tr><td>46</td><td>Con số tự chạy ở trang Giới thiệu</td><td>Hiền</td><td>Ngày 4</td><td>4 – Thấp (cắt trước)</td><td>Cắt đầu tiên</td></tr>
<tr><td>47</td><td>Mini-cart trượt từ phải (chỉ làm khi mọi thứ khác xong)</td><td>Ngà</td><td>Ngày 6</td><td>4 – Thấp (cắt trước)</td><td>Cắt đầu tiên</td></tr>
</tbody>
</table>
<p><b>Không cắt:</b> luồng xem sản phẩm → giỏ → thanh toán → đơn hàng, và đủ 12 trang mở được. Một việc ở Mức 3 hoặc 4 chưa xong thì vẫn phải có trang mở được (có thể chỉ là khung và nội dung ngắn).</p>
<h2 id="diem-cho">7. Các điểm chờ và cách không bị kẹt</h2>
<p>Chỉ còn một số chỗ phải dùng file thật của người khác. Mỗi chỗ đều có người giao sớm hơn ngày cần và cách làm tạm để không ai phải dừng.</p>
<table>
<thead><tr><th>Ai chờ</th><th>Chờ gì</th><th>Cần vào</th><th>Giao vào</th><th>Nếu chưa có thì</th></tr></thead>
<tbody>
<tr><td>Mọi người làm trang</td><td><code>_template.html</code>, <code>bootstrap-override.css</code> (Hiền)</td><td>Ngày 2</td><td>Cuối Ngày 1</td><td>Tự nạp Bootstrap và <code>tokens.css</code> theo mục 8 của Hướng dẫn kỹ thuật, sau đó chép sang trang mẫu</td></tr>
<tr><td>Duy, Vỹ, Ngà, Thiên, Kiều</td><td>Wireframe lô 1 (Hiền)</td><td>Ngày 2</td><td>Cuối Ngày 1</td><td>Xếp bố cục thông thường bằng lưới Bootstrap, sửa nhanh khi có wireframe</td></tr>
<tr><td>Tín, Duy, Thắng, Ngà, Thiên</td><td>Wireframe lô 2 (Hiền)</td><td>Ngày 2–4</td><td>Trang chủ sáng Ngày 2; còn lại cuối Ngày 2</td><td>Như trên</td></tr>
<tr><td>Mọi người</td><td><code>products.data.js</code> mẫu, <code>categories.data.js</code>, <code>products.js</code> (Vỹ)</td><td>Ngày 2</td><td>Buổi sáng Ngày 1 (dữ liệu), cuối Ngày 1 (module)</td><td>Dùng <code>stubs.js</code> (có sẵn 4 sản phẩm mẫu)</td></tr>
<tr><td>Thiên (Thanh toán), Duy (Khuyến mãi)</td><td><code>shipping.data.js</code>, <code>coupons.data.js</code> (Ngà)</td><td>Ngày 2–4</td><td>Buổi sáng Ngày 1</td><td>Tạm viết cứng vài dòng dữ liệu trong code, thay khi có file</td></tr>
<tr><td>Tín (header)</td><td>Logo, icon (Thắng)</td><td>Ngày 2</td><td>Cuối Ngày 1</td><td>Dùng chữ thay logo, ký hiệu thay icon</td></tr>
<tr><td>Tín (Trang chủ)</td><td>Ảnh banner, <code>content.md</code> (Thắng)</td><td>Ngày 4</td><td>Cuối Ngày 2</td><td>Dùng ảnh tạm, thay khi có ảnh thật</td></tr>
<tr><td>Thắng (ảnh SP011–SP040)</td><td>Danh sách 40 món (Vỹ)</td><td>Ngày 3</td><td>Cuối Ngày 2</td><td>Tìm ảnh theo danh mục trước, đặt tên theo bảng sau</td></tr>
<tr><td>Tín, Vỹ, Kiều</td><td><code>renderProductCard</code> (Duy)</td><td>Ngày 4–5</td><td>Cuối Ngày 1</td><td>Dùng bản tạm trong <code>stubs.js</code></td></tr>
<tr><td>Mọi người gọi <code>Cart</code>, <code>Auth</code>, <code>Orders</code>, <code>Wishlist</code>, <code>Products</code>, <code>validate.js</code>, <code>toast.js</code></td><td>Module thật của người khác</td><td>—</td><td>Ngày 1–2</td><td>Đã có bản giả trong <code>stubs.js</code>, không phải chờ</td></tr>
</tbody>
</table>
<p>Ai phải dừng chờ quá nửa ngày thì ghi lên thẻ Kanban và nhờ Hiền đổi thứ tự việc hoặc nhờ bạn khác hỗ trợ.</p>
<h2 id="kiem-thu">8. Kịch bản kiểm thử toàn luồng (Hiền chạy ở Ngày 7)</h2>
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