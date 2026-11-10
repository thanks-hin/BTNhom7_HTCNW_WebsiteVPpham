
(function () {
  function renderFooter() {
    const footer = document.getElementById("site-footer");

    if (!footer) return;

    footer.innerHTML = `
      <div class="sv-footer">
        <div class="container py-4">
          <div class="row g-4">
            <div class="col-md-4">
              <h5>Văn phòng phẩm</h5>
              <p>Đồng hành cùng bạn trong học tập và công việc.</p>
            </div>

            <div class="col-md-4">
              <h5>Liên kết nhanh</h5>
              <ul class="list-unstyled">
                <li><a href="index.html">Trang chủ</a></li>
                <li><a href="products.html">Sản phẩm</a></li>
                <li><a href="promotions.html">Khuyến mãi</a></li>
              </ul>
            </div>

            <div class="col-md-4">
              <h5>Liên hệ</h5>
              <p>Hỗ trợ khách hàng và giải đáp thắc mắc.</p>
            </div>
          </div>

          <hr>
          <p class="text-center mb-0">
            © ${new Date().getFullYear()} Văn phòng phẩm. All rights reserved.
          </p>
        </div>
      </div>
    `;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderFooter);
  } else {
    renderFooter();
  }
})();
