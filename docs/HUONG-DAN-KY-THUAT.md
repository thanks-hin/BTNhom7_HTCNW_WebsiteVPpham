<!-- Lưu ý: KHÔNG chèn dòng trống bên trong khối HTML này để GitHub không cắt khối -->
<h1>Hướng dẫn kỹ thuật</h1>
<p><a href="../README.md">← Về README</a> | <a href="PHAN-CONG.md">Phân công công việc →</a></p>
<p>Đây là "luật chơi" của dự án. Mọi người đọc hết một lần trước khi bắt đầu, sau đó dùng làm bảng tra cứu. Ai muốn đổi hàm, tên khóa hay cấu trúc dữ liệu trong tài liệu này phải mở GitHub Issue hoặc báo Hiền trước, vì nhiều người đang dùng chung.</p>
<ol>
<li><a href="#cach-chay">Cách chạy dự án</a></li>
<li><a href="#cau-truc">Cấu trúc thư mục</a></li>
<li><a href="#dat-ten">Quy tắc đặt tên</a></li>
<li><a href="#du-lieu">Cấu trúc dữ liệu</a></li>
<li><a href="#khoa-su-kien">Khóa localStorage và sự kiện</a></li>
<li><a href="#ham">Danh sách hàm của từng module</a></li>
<li><a href="#thu-tu-script">Thứ tự nạp script trong mỗi trang</a></li>
<li><a href="#bootstrap">Dùng Bootstrap cùng theme của nhóm</a></li>
</ol>
<h2 id="cach-chay">1. Cách chạy dự án</h2>
<ol>
<li>Cài <b>VS Code</b>, <b>Git</b>, và tiện ích <b>Live Server</b> (trong VS Code: mục Extensions, tìm "Live Server").</li>
<li>Tải code về: <code>git clone https://github.com/thanks-hin/BTNhom7_HTCNW_WebsiteVPpham.git</code></li>
<li>Mở thư mục vừa tải bằng VS Code (File → Open Folder).</li>
<li>Bấm chuột phải vào <code>index.html</code>, chọn <b>Open with Live Server</b>. Trình duyệt mở địa chỉ dạng <code>http://127.0.0.1:5500</code>.</li>
<li>Bấm <b>F12</b>, chọn tab <b>Console</b> để xem lỗi. Console không có chữ đỏ là đạt.</li>
</ol>
<p><b>Lưu ý:</b> dữ liệu sản phẩm, danh mục, mã giảm giá... nằm trong các file <code>.js</code> ở <code>js/data/</code> (nạp bằng thẻ <code>&lt;script&gt;</code>, không dùng <code>fetch</code>), nên mở trang bằng cách bấm đúp (<code>file://</code>) vẫn đọc được dữ liệu. Dù vậy cả nhóm vẫn dùng <b>Live Server</b> làm cách chạy chuẩn để mọi người thấy kết quả giống nhau (kể cả giỏ hàng, tài khoản lưu trong localStorage). Máy cần có Internet, vì Bootstrap và font chữ được nạp từ mạng. Quy trình tạo nhánh và Pull Request xem trong <a href="../README.md#quy-trình-làm-việc-với-git">README</a>.</p>
<h2 id="cau-truc">2. Cấu trúc thư mục</h2>
<pre>
HTCNW_WebsiteVPpham/
├─ README.md
├─ index.html  products.html  product-detail.html  cart.html
├─ checkout.html  login.html  account.html  promotions.html
├─ about.html  blog.html  contact.html  policy.html
├─ _template.html            (trang mẫu, đã nạp sẵn Bootstrap: sao chép ra để làm trang mới)
├─ components-demo.html      (trang xem thử nút, ô nhập, thẻ...)
├─ sitemap.xml  robots.txt
├─ docs/                     (HUONG-DAN-KY-THUAT.md, PHAN-CONG.md)
├─ css/
│  ├─ tokens.css             (màu, font, khoảng cách)
│  ├─ bootstrap-override.css (nối Bootstrap với màu, font của nhóm)
│  ├─ base.css               (phần Bootstrap không có: cuộn mượt, giảm chuyển động...)
│  ├─ components.css         (thành phần riêng của nhóm, class sv-...)
│  ├─ product-card.css
│  └─ pages/                 (mỗi trang 1 file: cart.css, login.css...)
├─ js/
│  ├─ data/                  (products.data.js, categories.data.js, coupons.data.js, shipping.data.js, faqs.data.js, posts.data.js)
│  ├─ core/                  (utils.js, storage.js, validate.js, toast.js, stubs.js)
│  ├─ modules/               (products.js, cart.js, coupons.js, orders.js, auth.js, wishlist.js)
│  ├─ components/            (header.js, footer.js, product-card.js, mini-cart.js)
│  └─ pages/                 (mỗi trang 1 file: cart-page.js, login-page.js...)
├─ assets/
│  ├─ logo.svg  favicon.ico
│  ├─ icons/                 (icon SVG)
│  └─ images/                (products/, banners/, blog/, team/)
└─ design/                   (ảnh wireframe 12 trang)
</pre>
<p><b>Nguyên tắc:</b> mỗi file chỉ do một người phụ trách (xem <a href="PHAN-CONG.md#ai-giu-file">bảng phân công</a>). File dùng chung (<code>tokens.css</code>, <code>bootstrap-override.css</code>, <code>base.css</code>, <code>components.css</code>, <code>_template.html</code>, <code>header.js</code>, <code>footer.js</code>) chỉ chủ file được sửa; người khác muốn đổi thì mở GitHub Issue.</p>
<h2 id="dat-ten">3. Quy tắc đặt tên</h2>
<table>
<thead><tr><th>Đối tượng</th><th>Quy tắc</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td>Tên file và thư mục</td><td>Chữ thường, không dấu, nối bằng dấu gạch ngang</td><td><code>product-detail.html</code>, <code>cart-page.js</code></td></tr>
<tr><td>Class CSS</td><td>Thứ gì Bootstrap có rồi thì dùng nguyên của Bootstrap (<code>btn</code>, <code>card</code>...). Class tự viết thêm: tiền tố <code>sv-</code> và kiểu BEM <code>khối__phần</code>, <code>khối--biến-thể</code></td><td><code>btn btn-primary</code> (Bootstrap), <code>sv-product-card__title</code>, <code>sv-btn-accent</code></td></tr>
<tr><td>Biến, hàm JS</td><td>camelCase</td><td><code>formatPrice</code>, <code>cartItems</code></td></tr>
<tr><td>Module JS (biến toàn cục)</td><td>Viết hoa chữ đầu</td><td><code>Cart</code>, <code>Products</code>, <code>Auth</code>, <code>Store</code></td></tr>
<tr><td>Khóa trong đối tượng dữ liệu</td><td>camelCase</td><td><code>salePrice</code>, <code>createdAt</code></td></tr>
<tr><td>Khóa localStorage</td><td>Bắt đầu bằng <code>sv_</code></td><td><code>sv_cart</code>, <code>sv_user</code></td></tr>
<tr><td>Tên sự kiện</td><td><code>nhóm:hành-động</code>, chữ thường</td><td><code>cart:changed</code></td></tr>
<tr><td>Mã sản phẩm</td><td><code>SP</code> và 3 chữ số</td><td><code>SP001</code>, <code>SP040</code></td></tr>
<tr><td>Ảnh sản phẩm</td><td><code>mã-số thứ tự.jpg</code>, rộng 800px, tối đa 150KB</td><td><code>SP001-1.jpg</code></td></tr>
<tr><td>Mã đơn hàng</td><td><code>DH-năm tháng ngày-số thứ tự</code></td><td><code>DH-20261007-001</code></td></tr>
<tr><td>Tiền</td><td>Số nguyên, đơn vị đồng, không dấu phẩy; dùng <code>formatPrice()</code> khi hiển thị</td><td><code>25000</code> hiển thị "25.000đ"</td></tr>
<tr><td>Nhánh Git</td><td><code>loại/tên-file</code> (xem bảng loại nhánh trong <a href="../README.md">README</a>)</td><td><code>feature/cart</code>, <code>data/products-40</code></td></tr>
<tr><td>Commit</td><td><code>loại(phạm vi): nội dung</code>, viết rõ nghĩa</td><td><code>feat(cart): thêm kiểm tra tồn kho</code></td></tr>
</tbody>
</table>
<h2 id="du-lieu">4. Cấu trúc dữ liệu</h2>
<p><b>Cách chứa dữ liệu:</b> mỗi bộ dữ liệu là một file <code>.js</code> trong <code>js/data/</code>, gán vào đối tượng toàn cục <code>window.SV_DATA</code>. Cấu trúc từng phần tử giữ nguyên như các bảng dưới đây. Ví dụ file <code>js/data/products.data.js</code>:</p>
<pre>
window.SV_DATA = window.SV_DATA || {};
window.SV_DATA.products = [
  { id: "SP001", slug: "but-bi-thien-long-tl027", name: "Bút bi Thiên Long TL-027", category: "but-viet", /* ... đủ các trường */ },
  { id: "SP002", /* ... */ }
];
</pre>
<p>Tên khóa trong <code>SV_DATA</code> trùng tên file: <code>products</code>, <code>categories</code>, <code>coupons</code>, <code>shipping</code>, <code>faqs</code>, <code>posts</code>. Mỗi file chỉ do một người phụ trách (Vỹ: <code>products</code>, <code>categories</code>; Ngà: <code>coupons</code>, <code>shipping</code>, <code>posts</code>; Thiên: <code>faqs</code>). Chỉ ghi dữ liệu vào file, <b>không viết logic</b> trong file dữ liệu; logic nằm ở <code>js/modules/</code>. Trang nào dùng bộ dữ liệu nào thì nạp file đó trước các module (xem <a href="#thu-tu-script">mục 7</a>).</p>
<h3>Sản phẩm (<code>js/data/products.data.js</code>, là một mảng)</h3>
<table>
<thead><tr><th>Trường</th><th>Kiểu</th><th>Ý nghĩa</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td><code>id</code></td><td>chuỗi</td><td>Mã duy nhất</td><td><code>"SP001"</code></td></tr>
<tr><td><code>slug</code></td><td>chuỗi</td><td>Tên không dấu, duy nhất, dùng trên URL</td><td><code>"but-bi-thien-long-tl027"</code></td></tr>
<tr><td><code>name</code></td><td>chuỗi</td><td>Tên hiển thị</td><td><code>"Bút bi Thiên Long TL-027"</code></td></tr>
<tr><td><code>category</code></td><td>chuỗi</td><td><code>id</code> của danh mục trong <code>categories.data.js</code></td><td><code>"but-viet"</code></td></tr>
<tr><td><code>brand</code></td><td>chuỗi</td><td>Thương hiệu</td><td><code>"Thiên Long"</code></td></tr>
<tr><td><code>price</code></td><td>số</td><td>Giá gốc (đồng)</td><td><code>5000</code></td></tr>
<tr><td><code>salePrice</code></td><td>số hoặc <code>null</code></td><td>Giá khuyến mãi; <code>null</code> nếu không giảm</td><td><code>4000</code></td></tr>
<tr><td><code>stock</code></td><td>số</td><td>Tồn kho; <code>0</code> là hết hàng</td><td><code>120</code></td></tr>
<tr><td><code>images</code></td><td>mảng chuỗi</td><td>Đường dẫn ảnh, ảnh đầu là ảnh chính</td><td><code>["assets/images/products/SP001-1.jpg"]</code></td></tr>
<tr><td><code>colors</code></td><td>mảng chuỗi</td><td>Các màu có bán; mảng rỗng nếu không có lựa chọn màu</td><td><code>["xanh","đen","đỏ"]</code></td></tr>
<tr><td><code>rating</code></td><td>số</td><td>Điểm sao từ 0 đến 5</td><td><code>4.5</code></td></tr>
<tr><td><code>reviews</code></td><td>số</td><td>Số lượt đánh giá</td><td><code>32</code></td></tr>
<tr><td><code>tags</code></td><td>mảng chuỗi</td><td>Nhãn để tìm kiếm</td><td><code>["bút","học sinh"]</code></td></tr>
<tr><td><code>description</code></td><td>chuỗi</td><td>Mô tả 1 đến 2 câu</td><td><code>"Mực ra đều, viết êm."</code></td></tr>
<tr><td><code>specs</code></td><td>đối tượng</td><td>Thông số: tên thông số → giá trị</td><td><code>{"Ngòi":"0.7mm"}</code></td></tr>
</tbody>
</table>
<p>Quy ước: giá bán thực tế là <code>salePrice</code> nếu khác <code>null</code>, ngược lại là <code>price</code>. Khi <code>colors</code> là mảng rỗng, lưu <code>color</code> trong giỏ là chuỗi rỗng <code>""</code>.</p>
<h3>Danh mục (<code>js/data/categories.data.js</code>, là một mảng)</h3>
<p><code>{ "id": "but-viet", "name": "Bút viết", "slug": "but-viet", "icon": "assets/icons/pen.svg" }</code></p>
<h3>Món trong giỏ hàng (lưu ở khóa <code>sv_cart</code>, là một mảng)</h3>
<p><code>{ "id": "SP001", "qty": 2, "color": "xanh" }</code></p>
<p>Giỏ hàng chỉ lưu mã, số lượng, màu. Tên và giá luôn lấy lại từ <code>products.data.js</code> theo <code>id</code>, nên đổi giá ở đó thì giỏ tự cập nhật. Hai món cùng <code>id</code> và cùng <code>color</code> là một món (cộng dồn số lượng).</p>
<h3>Mã giảm giá (<code>js/data/coupons.data.js</code>, là một mảng)</h3>
<p><code>{ "code": "WELCOME10", "type": "percent", "value": 10, "minOrder": 0, "expires": "2026-12-31", "active":"true", "description": "Giảm 10% cho đơn đầu" }</code></p>
<p><code>type</code> nhận một trong ba giá trị: <code>"percent"</code> (giảm theo %), <code>"fixed"</code> (giảm số tiền cố định, ví dụ <code>VPP50</code> có <code>value</code> là 50000), <code>"freeship"</code> (miễn phí vận chuyển, <code>value</code> là 0).</p>
<p><code>active</code> nhận một trong 2 giá trị: <code>"true"</code> (coupon có thể được kích hoạt) và <code>"false"</code></p>
<h3>Phí vận chuyển (<code>js/data/shipping.data.js</code>)</h3>
<p><code>{ "freeShippingFrom": 300000, "provinces": [ { "id": "VN-HCM", "name": "TP. Hồ Chí Minh", "fee": 20000 } ] }</code></p>
<h3>Người dùng</h3>
<p>Danh sách tài khoản lưu ở <code>sv_users</code> (mảng): <code>{ "id": "U001", "name": "", "email": "", "passwordHash": "", "phone": "", "addresses": [], "createdAt": "" }</code></p>
<p>Người đang đăng nhập lưu ở <code>sv_user</code>, chỉ gồm <code>{ "id", "name", "email" }</code> (không bao giờ lưu mật khẩu). Chưa đăng nhập thì khóa này không tồn tại.</p>
<h3>Đơn hàng (lưu ở khóa <code>sv_orders</code>, là một mảng)</h3>
<table>
<thead><tr><th>Trường</th><th>Kiểu</th><th>Ý nghĩa</th></tr></thead>
<tbody>
<tr><td><code>id</code></td><td>chuỗi</td><td>Mã đơn, ví dụ <code>"DH-20261007-001"</code> (do <code>Orders.create</code> tự tạo)</td></tr>
<tr><td><code>userId</code></td><td>chuỗi hoặc <code>null</code></td><td>Người đặt; <code>null</code> nếu khách chưa đăng nhập</td></tr>
<tr><td><code>items</code></td><td>mảng</td><td>Mỗi món: <code>{ id, name, price, qty, color }</code> (chép giá tại thời điểm đặt)</td></tr>
<tr><td><code>subtotal</code></td><td>số</td><td>Tiền hàng</td></tr>
<tr><td><code>shippingFee</code></td><td>số</td><td>Phí vận chuyển</td></tr>
<tr><td><code>discount</code></td><td>số</td><td>Số tiền được giảm</td></tr>
<tr><td><code>couponCode</code></td><td>chuỗi hoặc <code>null</code></td><td>Mã đã dùng</td></tr>
<tr><td><code>total</code></td><td>số</td><td>Tổng thanh toán = <code>subtotal + shippingFee - discount</code></td></tr>
<tr><td><code>address</code></td><td>đối tượng</td><td><code>{ fullName, phone, email, province, detail }</code></td></tr>
<tr><td><code>payment</code></td><td>chuỗi</td><td><code>"cod"</code>, <code>"bank"</code> hoặc <code>"ewallet"</code></td></tr>
<tr><td><code>status</code></td><td>chuỗi</td><td><code>pending → confirmed → shipping → done</code>, hoặc <code>cancelled</code></td></tr>
<tr><td><code>createdAt</code></td><td>chuỗi</td><td>Thời điểm đặt, dạng ISO (ví dụ <code>"2026-10-07T09:30:00"</code>)</td></tr>
</tbody>
</table>
<h3>Bài viết blog (<code>js/data/posts.data.js</code>) và câu hỏi thường gặp (<code>js/data/faqs.data.js</code>)</h3>
<p>Bài viết: <code>{ "id", "slug", "title", "image", "summary", "content", "topic", "date" }</code>. Câu hỏi: <code>{ "id", "question", "answer", "group" }</code>.</p>
<h2 id="khoa-su-kien">5. Khóa localStorage và sự kiện</h2>
<table>
<thead><tr><th>Khóa</th><th>Nội dung</th><th>Module quản lý</th></tr></thead>
<tbody>
<tr><td><code>sv_cart</code></td><td>Giỏ hàng</td><td><code>Cart</code></td></tr>
<tr><td><code>sv_user</code></td><td>Người đang đăng nhập</td><td><code>Auth</code></td></tr>
<tr><td><code>sv_users</code></td><td>Tất cả tài khoản đã đăng ký</td><td><code>Auth</code></td></tr>
<tr><td><code>sv_orders</code></td><td>Tất cả đơn hàng</td><td><code>Orders</code></td></tr>
<tr><td><code>sv_wishlist</code></td><td>Danh sách mã sản phẩm yêu thích</td><td><code>Wishlist</code></td></tr>
<tr><td><code>sv_theme</code></td><td><code>"light"</code> hoặc <code>"dark"</code></td><td><code>header.js</code></td></tr>
<tr><td><code>sv_recent</code></td><td>Mã các sản phẩm đã xem gần đây</td><td>trang chi tiết sản phẩm</td></tr>
<tr><td><code>sv_checkout_draft</code></td><td>Bản nháp form thanh toán</td><td>trang thanh toán</td></tr>
</tbody>
</table>
<p>Sự kiện được phát bằng <code>document.dispatchEvent(new CustomEvent("cart:changed"))</code> và nghe bằng <code>document.addEventListener("cart:changed", ...)</code>.</p>
<table>
<thead><tr><th>Sự kiện</th><th>Phát khi</th><th>Ai nghe</th></tr></thead>
<tbody>
<tr><td><code>cart:changed</code></td><td>Giỏ hàng thay đổi (thêm, xóa, đổi số lượng, xóa sạch)</td><td>Header (đổi số trên icon giỏ), trang giỏ hàng</td></tr>
<tr><td><code>wishlist:changed</code></td><td>Danh sách yêu thích thay đổi</td><td>Thẻ sản phẩm (đổi màu tim), tab Yêu thích</td></tr>
<tr><td><code>auth:changed</code></td><td>Đăng nhập hoặc đăng xuất</td><td>Header (đổi icon tài khoản)</td></tr>
</tbody>
</table>
<h2 id="ham">6. Danh sách hàm của từng module</h2>
<p><b>Cột "Kiểu":</b> <b>sync</b> là gọi xong có kết quả ngay. <b>async</b> là hàm trả về <code>Promise</code> (tra dữ liệu sản phẩm, mã giảm giá hoặc mã hóa mật khẩu), phải gọi bằng <code>await</code> trong hàm có chữ <code>async</code>, ví dụ <code>const p = await Products.getById("SP001");</code>. Dữ liệu nay đọc thẳng từ <code>window.SV_DATA</code> nên rất nhanh, nhưng các hàm vẫn giữ kiểu async để mọi đoạn code đã viết theo tài liệu không phải sửa. Trước khi các file thật hoàn thành, mọi hàm và module dưới đây (kể cả hàm tiện ích, kiểm tra form và <code>renderProductCard</code>) đã có bản giả trong <code>stubs.js</code> với đúng tên và kết quả trả về, nên không ai phải chờ ai. Khi viết file thật, khai báo hàm toàn cục dạng <code>function tên() {...}</code> hoặc <code>window.Tên = {...}</code> để bản giả tự nhường chỗ.</p>
<h3>Tiện ích dùng chung (Tín)</h3>
<table>
<thead><tr><th>File</th><th>Hàm</th><th>Kiểu</th><th>Làm gì</th><th>Trả về</th></tr></thead>
<tbody>
<tr><td><code>utils.js</code></td><td><code>formatPrice(n)</code></td><td>sync</td><td>Định dạng tiền</td><td>Chuỗi, ví dụ <code>"25.000đ"</code></td></tr>
<tr><td><code>utils.js</code></td><td><code>debounce(fn, ms)</code></td><td>sync</td><td>Chờ người dùng ngừng gõ <code>ms</code> mili giây mới chạy <code>fn</code></td><td>Hàm mới</td></tr>
<tr><td><code>utils.js</code></td><td><code>qs(selector, root)</code>, <code>qsa(selector, root)</code></td><td>sync</td><td>Rút gọn <code>querySelector</code> và <code>querySelectorAll</code></td><td>Một phần tử / danh sách phần tử</td></tr>
<tr><td><code>utils.js</code></td><td><code>slugify(text)</code></td><td>sync</td><td>Bỏ dấu, chữ thường, nối bằng gạch ngang</td><td>Chuỗi, ví dụ <code>"but-bi-xanh"</code></td></tr>
<tr><td><code>storage.js</code></td><td><code>Store.get(key, mặcĐịnh)</code></td><td>sync</td><td>Đọc dữ liệu từ localStorage; hỏng hoặc chưa có thì trả giá trị mặc định</td><td>Dữ liệu đã giải mã</td></tr>
<tr><td><code>storage.js</code></td><td><code>Store.set(key, value)</code></td><td>sync</td><td>Ghi dữ liệu</td><td><code>true</code> nếu ghi được</td></tr>
<tr><td><code>storage.js</code></td><td><code>Store.remove(key)</code></td><td>sync</td><td>Xóa một khóa</td><td>Không có</td></tr>
<tr><td><code>toast.js</code></td><td><code>showToast(nộiDung, loại)</code></td><td>sync</td><td>Hiện thông báo góc phải 3 giây (dựng trên Toast của Bootstrap); <code>loại</code> là <code>"success"</code>, <code>"error"</code> hoặc <code>"info"</code></td><td>Không có</td></tr>
</tbody>
</table>
<h3>Kiểm tra dữ liệu nhập (Thiên)</h3>
<table>
<thead><tr><th>Hàm (trong <code>validate.js</code>)</th><th>Kiểu</th><th>Làm gì</th><th>Trả về</th></tr></thead>
<tbody>
<tr><td><code>isRequired(value)</code></td><td>sync</td><td>Không được để trống</td><td><code>true</code> / <code>false</code></td></tr>
<tr><td><code>minLength(value, n)</code></td><td>sync</td><td>Có ít nhất <code>n</code> ký tự</td><td><code>true</code> / <code>false</code></td></tr>
<tr><td><code>isEmail(value)</code></td><td>sync</td><td>Đúng dạng email</td><td><code>true</code> / <code>false</code></td></tr>
<tr><td><code>isPhoneVN(value)</code></td><td>sync</td><td>Số điện thoại Việt Nam: 10 chữ số, bắt đầu bằng 0</td><td><code>true</code> / <code>false</code></td></tr>
<tr><td><code>showFieldError(input, thôngBáo)</code></td><td>sync</td><td>Hiện chữ đỏ dưới ô nhập và tô viền đỏ</td><td>Không có</td></tr>
<tr><td><code>clearFieldError(input)</code></td><td>sync</td><td>Xóa thông báo lỗi của ô nhập</td><td>Không có</td></tr>
</tbody>
</table>
<h3>Sản phẩm: <code>Products</code> (Vỹ, <code>js/modules/products.js</code>)</h3>
<table>
<thead><tr><th>Hàm</th><th>Kiểu</th><th>Làm gì</th><th>Trả về</th></tr></thead>
<tbody>
<tr><td><code>Products.load()</code></td><td>async</td><td>Lấy mảng từ <code>window.SV_DATA.products</code> (không tải qua mạng). Nếu thiếu file dữ liệu thì báo lỗi rõ trong Console</td><td>Mảng sản phẩm</td></tr>
<tr><td><code>Products.getById(id)</code></td><td>async</td><td>Tìm theo mã</td><td>Sản phẩm hoặc <code>null</code></td></tr>
<tr><td><code>Products.getBySlug(slug)</code></td><td>async</td><td>Tìm theo slug</td><td>Sản phẩm hoặc <code>null</code></td></tr>
<tr><td><code>Products.getByCategory(categoryId)</code></td><td>async</td><td>Lọc theo danh mục</td><td>Mảng sản phẩm</td></tr>
<tr><td><code>Products.search(q)</code></td><td>async</td><td>Tìm theo tên, thương hiệu, nhãn (không phân biệt hoa thường)</td><td>Mảng sản phẩm</td></tr>
<tr><td><code>Products.related(id, limit)</code></td><td>async</td><td>Sản phẩm cùng danh mục, trừ chính nó; <code>limit</code> mặc định 4</td><td>Mảng sản phẩm</td></tr>
<tr><td><code>Products.getCategories()</code></td><td>async</td><td>Lấy mảng từ <code>window.SV_DATA.categories</code></td><td>Mảng danh mục</td></tr>
</tbody>
</table>
<h3>Giỏ hàng: <code>Cart</code> (Ngà, <code>js/modules/cart.js</code>)</h3>
<table>
<thead><tr><th>Hàm</th><th>Kiểu</th><th>Làm gì</th><th>Trả về</th></tr></thead>
<tbody>
<tr><td><code>Cart.add(id, qty, color)</code></td><td>async</td><td>Thêm món; đã có cùng <code>id</code> và <code>color</code> thì cộng dồn; không cho vượt tồn kho</td><td><code>{ ok, message }</code></td></tr>
<tr><td><code>Cart.remove(id, color)</code></td><td>sync</td><td>Xóa một món</td><td>Không có</td></tr>
<tr><td><code>Cart.update(id, color, qty)</code></td><td>async</td><td>Đổi số lượng (kiểm tra tồn kho); <code>qty</code> bằng 0 thì xóa món</td><td><code>{ ok, message }</code></td></tr>
<tr><td><code>Cart.get()</code></td><td>sync</td><td>Lấy cả giỏ</td><td>Mảng <code>{ id, qty, color }</code></td></tr>
<tr><td><code>Cart.count()</code></td><td>sync</td><td>Tổng số lượng của mọi món</td><td>Số</td></tr>
<tr><td><code>Cart.subtotal()</code></td><td>async</td><td>Tổng tiền hàng tạm tính (dùng giá bán thực tế)</td><td>Số (đồng)</td></tr>
<tr><td><code>Cart.clear()</code></td><td>sync</td><td>Xóa sạch giỏ</td><td>Không có</td></tr>
</tbody>
</table>
<p>Mỗi hàm làm thay đổi giỏ đều phát sự kiện <code>cart:changed</code>.</p>
<h3>Mã giảm giá: <code>Coupons</code> (Ngà, <code>js/modules/coupons.js</code>)</h3>
<table>
<thead><tr><th>Hàm</th><th>Kiểu</th><th>Làm gì</th><th>Trả về</th></tr></thead>
<tbody>
<tr><td><code>Coupons.apply(code, subtotal)</code></td><td>async</td><td>Kiểm tra mã (tồn tại, còn hạn, đủ đơn tối thiểu; không phân biệt hoa thường) và tính tiền giảm</td><td><code>{ valid, discount, freeShip, message }</code>. Mã <code>freeship</code> trả <code>discount: 0</code> và <code>freeShip: true</code></td></tr>
</tbody>
</table>
<h3>Đơn hàng: <code>Orders</code> (Thiên, <code>js/modules/orders.js</code>)</h3>
<table>
<thead><tr><th>Hàm</th><th>Kiểu</th><th>Làm gì</th><th>Trả về</th></tr></thead>
<tbody>
<tr><td><code>Orders.create(order)</code></td><td>sync</td><td>Lưu đơn mới; tự thêm <code>id</code>, <code>createdAt</code>, và <code>status: "pending"</code></td><td>Đơn đã lưu</td></tr>
<tr><td><code>Orders.listByUser(userId)</code></td><td>sync</td><td>Các đơn của một người, mới nhất ở trước</td><td>Mảng đơn</td></tr>
<tr><td><code>Orders.getById(id)</code></td><td>sync</td><td>Tìm đơn theo mã</td><td>Đơn hoặc <code>null</code></td></tr>
<tr><td><code>Orders.updateStatus(id, status)</code></td><td>sync</td><td>Đổi trạng thái (ví dụ hủy đơn)</td><td>Đơn đã cập nhật hoặc <code>null</code></td></tr>
</tbody>
</table>
<h3>Tài khoản: <code>Auth</code> (Kiều, <code>js/modules/auth.js</code>)</h3>
<table>
<thead><tr><th>Hàm</th><th>Kiểu</th><th>Làm gì</th><th>Trả về</th></tr></thead>
<tbody>
<tr><td><code>Auth.register({ name, email, password })</code></td><td>async</td><td>Đăng ký (mật khẩu được băm, không lưu chữ thường); email trùng thì báo lỗi</td><td><code>{ ok, message, user }</code></td></tr>
<tr><td><code>Auth.login(email, password, remember)</code></td><td>async</td><td>Đăng nhập; thành công thì ghi <code>sv_user</code></td><td><code>{ ok, message, user }</code></td></tr>
<tr><td><code>Auth.logout()</code></td><td>sync</td><td>Đăng xuất, xóa <code>sv_user</code></td><td>Không có</td></tr>
<tr><td><code>Auth.current()</code></td><td>sync</td><td>Lấy người đang đăng nhập</td><td><code>{ id, name, email }</code> hoặc <code>null</code></td></tr>
</tbody>
</table>
<p><code>register</code>, <code>login</code>, <code>logout</code> phát sự kiện <code>auth:changed</code>.</p>
<h3>Yêu thích: <code>Wishlist</code> (Kiều, <code>js/modules/wishlist.js</code>)</h3>
<table>
<thead><tr><th>Hàm</th><th>Kiểu</th><th>Làm gì</th><th>Trả về</th></tr></thead>
<tbody>
<tr><td><code>Wishlist.toggle(id)</code></td><td>sync</td><td>Chưa có thì thêm, có rồi thì bỏ</td><td><code>true</code> nếu vừa thêm, <code>false</code> nếu vừa bỏ</td></tr>
<tr><td><code>Wishlist.has(id)</code></td><td>sync</td><td>Kiểm tra có trong danh sách chưa</td><td><code>true</code> / <code>false</code></td></tr>
<tr><td><code>Wishlist.list()</code></td><td>sync</td><td>Lấy danh sách mã sản phẩm</td><td>Mảng mã, ví dụ <code>["SP001","SP007"]</code></td></tr>
<tr><td><code>Wishlist.count()</code></td><td>sync</td><td>Đếm số món</td><td>Số</td></tr>
</tbody>
</table>
<p>Mỗi lần đổi, phát sự kiện <code>wishlist:changed</code>.</p>
<h3>Thành phần giao diện</h3>
<table>
<thead><tr><th>File (người phụ trách)</th><th>Hàm</th><th>Làm gì</th><th>Trả về</th></tr></thead>
<tbody>
<tr><td><code>product-card.js</code> (Duy)</td><td><code>renderProductCard(product)</code></td><td>Tạo HTML của một thẻ sản phẩm (ảnh, tên, giá, sao, nút Thêm giỏ, nút tim); dùng ở Trang chủ, Danh mục, Chi tiết, Yêu thích</td><td>Chuỗi HTML</td></tr>
<tr><td><code>header.js</code> (Tín), <code>footer.js</code> (Duy)</td><td>Tự chạy khi nạp</td><td>Chèn đầu trang và chân trang vào thẻ <code>&lt;header id="site-header"&gt;</code> và <code>&lt;footer id="site-footer"&gt;</code> của trang</td><td>Không có</td></tr>
</tbody>
</table>
<h2 id="thu-tu-script">7. Thứ tự nạp script trong mỗi trang</h2>
<p>Dùng <code>_template.html</code> thì thứ tự này đã có sẵn. Nạp sai thứ tự thì Console báo lỗi "... is not defined". Ngoài 6 bước dưới đây, mỗi trang còn nạp <code>bootstrap.bundle.min.js</code> (từ mạng) ngay trước bước 1; thứ tự nạp file CSS xem <a href="#bootstrap">mục 8</a>.</p>
<ol>
<li><code>js/core/utils.js</code>, <code>storage.js</code>, <code>validate.js</code>, <code>toast.js</code></li>
<li><b>File dữ liệu</b> trong <code>js/data/</code> (phải nạp <b>trước</b> các module vì module đọc <code>SV_DATA</code> ngay khi chạy): <code>products.data.js</code>, <code>categories.data.js</code> (mọi trang đều nạp, vì ô tìm kiếm ở đầu trang dùng <code>Products</code>); <code>coupons.data.js</code> và <code>shipping.data.js</code> (Giỏ hàng, Thanh toán, Khuyến mãi); <code>posts.data.js</code> (Blog); <code>faqs.data.js</code> (Chính sách, Liên hệ)</li>
<li><code>js/modules/products.js</code>, <code>cart.js</code>, <code>coupons.js</code>, <code>orders.js</code>, <code>auth.js</code>, <code>wishlist.js</code></li>
<li><code>js/core/stubs.js</code> (chỉ bù những module chưa có, nên luôn nạp sau các module thật)</li>
<li><code>js/components/product-card.js</code>, <code>header.js</code>, <code>footer.js</code></li>
<li><code>js/pages/tên-trang.js</code> (nạp cuối cùng)</li>
</ol>
<h2 id="bootstrap">8. Dùng Bootstrap cùng theme của nhóm</h2>
<p>Dự án dùng <b>Bootstrap 5.3.3</b> (CSS và JS nạp từ mạng bằng CDN, không cài đặt, không dùng jQuery) cùng bộ màu và font riêng trong <code>tokens.css</code>. File <code>css/bootstrap-override.css</code> nối hai bên: Bootstrap lấy màu, font, bo góc từ <code>tokens.css</code>, nên đổi màu ở <code>tokens.css</code> thì cả trang đổi theo.</p>
<h3>Thứ tự nạp CSS (file nạp sau thì thắng)</h3>
<ol>
<li>Bootstrap (<code>bootstrap.min.css</code> từ CDN)</li>
<li><code>css/tokens.css</code></li>
<li><code>css/bootstrap-override.css</code></li>
<li><code>css/base.css</code></li>
<li><code>css/components.css</code></li>
<li><code>css/product-card.css</code> (chỉ trang có thẻ sản phẩm)</li>
<li><code>css/pages/tên-trang.css</code></li>
</ol>
<p>Dùng <code>_template.html</code> thì thứ tự này đã có sẵn.</p>
<h3>Quy tắc dùng chung</h3>
<ul>
<li><b>Thứ gì Bootstrap đã có thì dùng của Bootstrap, không viết lại</b> (<code>.btn</code>, <code>.card</code>, <code>.modal</code>, <code>.badge</code>, <code>.container</code>, lưới <code>.row</code> và <code>.col-*</code>...). Viết lại cùng tên sẽ đè lên Bootstrap và gây lỗi khó hiểu.</li>
<li><b>Class tự viết thêm</b> đặt tiền tố <code>sv-</code>, ví dụ <code>sv-product-card__title</code>, <code>sv-btn-accent</code> (nút vàng của thương hiệu).</li>
<li><b>Màu</b>: luôn dùng biến trong <code>tokens.css</code> (ví dụ <code>var(--color-primary)</code>), không gõ thẳng mã màu.</li>
<li><b>Mốc responsive:</b> điện thoại (dưới 768px) không cần tiền tố; máy tính bảng dùng <code>md</code> (768px); máy tính dùng <code>xl</code> (1200px). Ví dụ lưới sản phẩm 2 cột trên điện thoại, 4 cột trên máy tính: <code>row-cols-2 row-cols-xl-4</code>.</li>
<li><b>Chế độ tối:</b> <code>header.js</code> phải gắn <b>cả hai</b> thuộc tính lên thẻ <code>&lt;html&gt;</code>: <code>data-theme</code> (cho biến của nhóm) và <code>data-bs-theme</code> (cho biểu tượng của Bootstrap).</li>
<li><b>Đổi màu trong <code>tokens.css</code></b> thì phải đổi các số RGB ở mục 2 của <code>bootstrap-override.css</code> cho khớp (biến CSS không tự đổi mã hex sang RGB được). Hiền giữ cả hai file nên sửa cùng lúc.</li>
</ul>
<h3>Việc nào dùng thành phần Bootstrap nào</h3>
<table>
<thead><tr><th>Việc</th><th>Thành phần Bootstrap</th></tr></thead>
<tbody>
<tr><td>Đầu trang, menu điện thoại</td><td>Navbar, Collapse hoặc Offcanvas</td></tr>
<tr><td>Banner trượt ở Trang chủ</td><td>Carousel</td></tr>
<tr><td><code>showToast</code> (thông báo góc phải)</td><td>Toast</td></tr>
<tr><td>Hộp thoại (mở bài Blog, phóng to ảnh)</td><td>Modal</td></tr>
<tr><td>FAQ, mục chính sách bấm mở/đóng</td><td>Accordion</td></tr>
<tr><td>Phân trang (Danh mục, Blog)</td><td>Pagination</td></tr>
<tr><td>Tab (Chi tiết sản phẩm, Tài khoản, Đăng nhập/Đăng ký)</td><td>Nav tabs hoặc Nav pills</td></tr>
<tr><td>Mini-cart trượt từ phải</td><td>Offcanvas</td></tr>
<tr><td>Thanh miễn phí ship, độ mạnh mật khẩu</td><td>Progress</td></tr>
<tr><td>Báo lỗi dưới ô nhập (<code>validate.js</code>)</td><td><code>.is-invalid</code> và <code>.invalid-feedback</code></td></tr>
<tr><td>Nhãn giảm giá, hết hàng</td><td>Badge</td></tr>
</tbody>
</table>
