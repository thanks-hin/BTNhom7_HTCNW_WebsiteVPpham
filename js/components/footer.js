
(function () {
  function renderFooter() {
    const footer = document.getElementById("site-footer");

    if (!footer) return;

    footer.className = "sv-home-footer";
    footer.innerHTML = `
      <div class="container">
        <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
          <div class="col">
            <h2 class="sv-home-footer__brand">NÉT · Stationery</h2>
            <p class="small sv-home__muted">
              Văn phòng phẩm cho những ý tưởng mới.
            </p>
          </div>
          <div class="col">
            <h3 class="h6">Khám phá</h3>
            <ul class="list-unstyled d-grid gap-2 small">
              <li><a href="products.html">Sản phẩm</a></li>
              <li><a href="blog.html">Blog</a></li>
            </ul>
          </div>
          <div class="col">
            <h3 class="h6">Hỗ trợ</h3>
            <ul class="list-unstyled d-grid gap-2 small">
              <li><a href="contact.html">Liên hệ</a></li>
              <li><a href="policy.html">Chính sách và hỏi đáp</a></li>
              <li><a href="account.html">Theo dõi đơn hàng</a></li>
              <li><a href="page-directory.html">Sơ đồ trang web</a></li>
            </ul>
          </div>
          <div class="col">
            <h3 class="h6">Kết nối cùng NÉT</h3>
            <p class="small sv-home__muted">
              Các kênh liên hệ chính thức sẽ được nhóm cập nhật.
            </p>
          </div>
        </div>
        <hr>
        <p class="small sv-home__muted mb-0">
          © NÉT Stationery · Dự án học tập.
        </p>
      </div>
    `;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderFooter);
  } else {
    renderFooter();
  }
})();
