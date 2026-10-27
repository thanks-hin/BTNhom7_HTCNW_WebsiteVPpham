
(function () {
  "use strict";

  const productList = document.getElementById("product-list");
  const productCount = document.getElementById("product-count");
  const sortSelect = document.getElementById("product-sort");
  const categoryButtons = document.querySelectorAll("[data-category]");

  if (!productList) return;

  let allProducts = [];
  let currentCategory = "all";

  function renderProducts() {
    let products = allProducts.filter(function (product) {
      return currentCategory === "all" ||
        product.category === currentCategory;
    });

    const sortValue = sortSelect ? sortSelect.value : "default";

    if (sortValue === "price-asc") {
      products.sort((a, b) =>
        (a.salePrice ?? a.price) - (b.salePrice ?? b.price)
      );
    } else if (sortValue === "price-desc") {
      products.sort((a, b) =>
        (b.salePrice ?? b.price) - (a.salePrice ?? a.price)
      );
    } else if (sortValue === "name") {
      products.sort((a, b) => a.name.localeCompare(b.name, "vi"));
    }

    productCount.textContent = products.length + " sản phẩm";

    if (products.length === 0) {
      productList.innerHTML = `
        <div class="col-12 text-center py-5">
          Chưa có sản phẩm trong danh mục này.
        </div>
      `;
      return;
    }

    productList.innerHTML = products.map(function (product) {
      return `
        <div class="col-12 col-sm-6 col-xl-4">
          ${window.renderProductCard(product)}
        </div>
      `;
    }).join("");
  }

  categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      currentCategory = button.dataset.category;

      categoryButtons.forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");
      renderProducts();
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener("change", renderProducts);
  }

  async function init() {
    try {
      allProducts = await window.Products.load();
      renderProducts();
    } catch (error) {
      productList.innerHTML = `
        <div class="col-12 text-center py-5 text-danger">
          Không thể tải danh sách sản phẩm. Vui lòng thử lại.
        </div>
      `;
      console.error("Lỗi tải sản phẩm:", error);
    }
  }

  init();
})();
