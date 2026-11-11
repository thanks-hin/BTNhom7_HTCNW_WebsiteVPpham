/* Trang chủ — Tín. Nạp sau stubs.js và product-card.js. */
(function () {
  "use strict";

  // Chỉ chuyển đường dẫn cũ của dữ liệu mẫu khi hiển thị; không sửa dữ liệu chung.
  const movedImages = {
    "assets/images/products/SP001-1.jpg":
      "assets/images/products/but-viet/SP001-1.jpg",
    "assets/images/products/SP002-1.jpg":
      "assets/images/products/so-vo/SP002-1.jpg",
    "assets/images/products/SP003-1.jpg":
      "assets/images/products/but-viet/SP003-1.jpg",
    "assets/images/products/SP004-1.jpg":
      "assets/images/products/dung-cu/SP004-1.jpg",
  };
  const categoryImages = {
    "but-viet": "assets/images/products/but-viet/SP001-1.jpg",
    "so-vo": "assets/images/products/so-vo/SP002-1.jpg",
    "giay-in": "assets/images/products/giay-in/SP012-1.jpg",
    "dung-cu": "assets/images/products/dung-cu/SP004-1.jpg",
    "dung-cu-hoc-tap": "assets/images/products/dung-cu-hoc-tap/SP028-1.jpg",
    "bia-file": "assets/images/products/bia-file/SP023-1.jpg",
    "my-thuat": "assets/images/products/my-thuat/SP034-1.jpg",
    "thiet-bi": "assets/images/products/thiet-bi/SP037-1.jpg",
  };

  function showMessage(host, message) {
    const text = document.createElement("p");
    text.className = "col-12 sv-home__muted m-0";
    text.textContent = message;
    host.replaceChildren(text);
  }

  async function showCategories() {
    const host = document.getElementById("home-categories");
    if (!host) return;
    try {
      const categories = Array.isArray(window.SV_DATA?.categories)
        ? window.SV_DATA.categories
        : await window.Products.getCategories();
      const items = Array.isArray(categories)
        ? categories.filter((c) => c && c.id && c.name).slice(0, 5)
        : [];
      if (!items.length)
        return showMessage(host, "Danh mục đang được cập nhật.");
      const featuredLayout = items.length >= 5;
      host.classList.toggle("sv-category-grid--featured", featuredLayout);
      host.replaceChildren();
      items.forEach((category, index) => {
        const link = document.createElement("a");
        link.href = "products.html?category=" + encodeURIComponent(category.id);
        link.className =
          "sv-category-card" +
          (featuredLayout && index === 0 ? " sv-category-card--feature" : "");
        const body = document.createElement("div");
        body.className = "sv-category-card__body";
        const label = document.createElement("div");
        label.className = "sv-category-card__eyebrow";
        label.textContent = "Danh mục";
        const name = document.createElement("h3");
        name.className = "sv-category-card__title";
        name.textContent = category.name;
        const cta = document.createElement("span");
        cta.className = "sv-category-card__cta";
        cta.textContent = "Khám phá →";
        const art = document.createElement("div");
        art.className = "sv-category-card__art";
        art.setAttribute("aria-hidden", "true");
        const src = category.image || categoryImages[category.id];
        if (src) {
          const image = document.createElement("img");
          image.className = "sv-category-card__image";
          image.src = src;
          image.alt = "";
          image.loading = "lazy";
          image.addEventListener(
            "error",
            () => {
              art.textContent = "✎";
            },
            { once: true },
          );
          art.appendChild(image);
        } else art.textContent = "✎";
        body.append(label, name, cta);
        link.append(body, art);
        host.appendChild(link);
      });
    } catch (error) {
      console.warn("[Trang chủ] Không tải được danh mục:", error);
      showMessage(host, "Chưa thể tải danh mục. Vui lòng thử lại sau.");
    }
  }

  function renderCards(host, items) {
    if (!items.length) return showMessage(host, "Chưa có sản phẩm phù hợp.");
    host.replaceChildren();
    items.slice(0, 4).forEach((product) => {
      const col = document.createElement("div");
      col.className = "col";
      const displayProduct = {
        ...product,
        images: Array.isArray(product.images)
          ? product.images.map((src) => movedImages[src] || src)
          : [],
      };
      col.innerHTML = window.renderProductCard(displayProduct);
      col.querySelectorAll("img").forEach((image) => {
        image.addEventListener(
          "error",
          () => {
            const placeholder = document.createElement("span");
            placeholder.className = "sv-product-card__image-placeholder";
            placeholder.textContent = "Ảnh đang cập nhật";
            image.replaceWith(placeholder);
          },
          { once: true },
        );
      });
      host.appendChild(col);
    });
  }

  async function showProducts() {
    const productsHost = document.getElementById("home-products");
    const salesHost = document.getElementById("home-sale-products");
    if (!productsHost || !salesHost) return;
    try {
      const data = Array.isArray(window.SV_DATA?.products)
        ? window.SV_DATA.products
        : await window.Products.load();
      const products = Array.isArray(data)
        ? data.filter((p) => p && p.id && p.name)
        : [];
      document.getElementById("home-products-caption").textContent =
        "Gợi ý sản phẩm dành cho góc học tập của bạn.";
      renderCards(productsHost, products);
      renderCards(
        salesHost,
        products.filter(
          (p) =>
            typeof p.salePrice === "number" &&
            p.salePrice > 0 &&
            p.salePrice < Number(p.price),
        ),
      );
    } catch (error) {
      console.warn("[Trang chủ] Không tải được sản phẩm:", error);
      showMessage(productsHost, "Chưa thể tải sản phẩm. Vui lòng thử lại sau.");
      showMessage(salesHost, "Ưu đãi đang được cập nhật.");
    }
  }

  document
    .getElementById("home-newsletter-form")
    ?.addEventListener("submit", (event) => {
      event.preventDefault();
      const message =
        "Đăng ký nhận tin đang là giao diện thử, chưa có hệ thống gửi email.";
      document.getElementById("home-newsletter-status").textContent = message;
      window.showToast?.(message, "info");
    });
  // Một sản phẩm có thể xuất hiện đồng thời ở mục nổi bật và giảm giá.
  document.addEventListener("wishlist:changed", () => {
    document
      .querySelectorAll(".sv-home .sv-product-card__wishlist")
      .forEach((button) => {
        const active = window.Wishlist.has(button.dataset.productId);
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
        button.setAttribute(
          "aria-label",
          active ? "Bỏ yêu thích" : "Thêm vào yêu thích",
        );
        button.querySelector("span").textContent = active ? "♥" : "♡";
      });
  });
  showCategories();
  showProducts();
})();
