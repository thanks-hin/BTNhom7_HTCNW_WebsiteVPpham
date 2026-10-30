
(function () {
  "use strict";

  // Chuyển ký tự đặc biệt thành HTML an toàn
  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[char];
    });
  }

  // Định dạng tiền Việt Nam
  function formatProductPrice(price) {
    if (typeof window.formatPrice === "function") {
      return window.formatPrice(price);
    }

    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND"
    }).format(Number(price) || 0);
  }

  // Tạo các ngôi sao đánh giá
  function renderStars(rating) {
    var score = Math.max(0, Math.min(5, Number(rating) || 0));
    var rounded = Math.round(score);

    return `
      <span class="sv-product-card__stars"
            aria-label="Đánh giá ${score} trên 5 sao">
        <span aria-hidden="true">${"★".repeat(rounded)}${"☆".repeat(5 - rounded)}</span>
        <span class="sv-product-card__rating">${score.toFixed(1)}</span>
      </span>
    `;
  }

  // Hàm chính: nhận dữ liệu sản phẩm và trả về chuỗi HTML
  function renderProductCard(product) {
    if (!product || !product.id) {
      return "";
    }

    var id = escapeHTML(product.id);
    var name = escapeHTML(product.name || "Sản phẩm");
    var image = escapeHTML(
      Array.isArray(product.images) && product.images[0]
        ? product.images[0]
        : ""
    );

    var originalPrice = Number(product.price) || 0;
    var salePrice = Number(product.salePrice) || 0;
    var hasSale = salePrice > 0 && salePrice < originalPrice;
    var currentPrice = hasSale ? salePrice : originalPrice;
    var stock = Number(product.stock) || 0;
    var outOfStock = stock <= 0;
    var rating = Number(product.rating) || 0;
    var reviews = Math.max(0, Number(product.reviews) || 0);

    var isFavorite =
      window.Wishlist &&
      typeof window.Wishlist.has === "function" &&
      window.Wishlist.has(product.id);

    var discountPercent = hasSale
      ? Math.round((1 - salePrice / originalPrice) * 100)
      : 0;

    return `
      <article class="sv-product-card" data-product-id="${id}">
        <div class="sv-product-card__media">
          <a class="sv-product-card__image-link"
             href="product-detail.html?id=${encodeURIComponent(product.id)}"
             aria-label="Xem ${name}">
            ${
              image
                ? `<img class="sv-product-card__image"
                        src="${image}"
                        alt="${name}"
                        loading="lazy">`
                : `<div class="sv-product-card__image-placeholder"
                        role="img"
                        aria-label="Chưa có hình ảnh sản phẩm">
                     Chưa có ảnh
                   </div>`
            }
          </a>

          ${
            hasSale
              ? `<span class="sv-product-card__badge">-${discountPercent}%</span>`
              : ""
          }

          <button
            class="sv-product-card__wishlist${isFavorite ? " is-active" : ""}"
            type="button"
            data-action="wishlist"
            data-product-id="${id}"
            aria-label="${isFavorite ? "Bỏ yêu thích" : "Thêm vào yêu thích"}"
            aria-pressed="${Boolean(isFavorite)}">
            <span aria-hidden="true">${isFavorite ? "♥" : "♡"}</span>
          </button>
        </div>

        <div class="sv-product-card__body">
          ${
            product.brand
              ? `<p class="sv-product-card__brand">${escapeHTML(product.brand)}</p>`
              : ""
          }

          <h3 class="sv-product-card__name">
            <a href="product-detail.html?id=${encodeURIComponent(product.id)}">
              ${name}
            </a>
          </h3>

          <div class="sv-product-card__rating-row">
            ${renderStars(rating)}
            <span class="sv-product-card__reviews">(${reviews})</span>
          </div>

          <div class="sv-product-card__prices">
            <span class="sv-product-card__price">
              ${formatProductPrice(currentPrice)}
            </span>
            ${
              hasSale
                ? `<del class="sv-product-card__old-price">
                     ${formatProductPrice(originalPrice)}
                   </del>`
                : ""
            }
          </div>

          <button
            class="sv-product-card__add-btn"
            type="button"
            data-action="add-to-cart"
            data-product-id="${id}"
            ${outOfStock ? "disabled" : ""}>
            ${outOfStock ? "Hết hàng" : "Thêm vào giỏ"}
          </button>
        </div>
      </article>
    `;
  }

  // Gắn hàm vào window để các trang khác có thể sử dụng
  window.renderProductCard = renderProductCard;

  // Xử lý nút bấm trên các thẻ sản phẩm
  document.addEventListener("click", async function (event) {
    var button = event.target.closest(
      ".sv-product-card [data-action]"
    );

    if (!button || button.disabled) {
      return;
    }

    var productId = button.dataset.productId;
    var action = button.dataset.action;

    if (action === "add-to-cart") {
      if (!window.Cart || typeof window.Cart.add !== "function") {
        console.error("Cart.add() chưa được nạp.");
        return;
      }

      try {
        var result = await window.Cart.add(productId, 1, "");

        if (typeof window.showToast === "function") {
          window.showToast(
            result && result.message
              ? result.message
              : "Đã thêm sản phẩm vào giỏ hàng",
            result && result.ok === false ? "error" : "success"
          );
        }
      } catch (error) {
        console.error("Không thể thêm sản phẩm vào giỏ hàng:", error);

        if (typeof window.showToast === "function") {
          window.showToast("Không thể thêm sản phẩm vào giỏ hàng.", "error");
        }
      }
    }

    if (action === "wishlist") {
      if (!window.Wishlist ||
          typeof window.Wishlist.toggle !== "function") {
        console.error("Wishlist.toggle() chưa được nạp.");
        return;
      }

      try {
        window.Wishlist.toggle(productId);

        var isFavorite = window.Wishlist.has(productId);

        button.classList.toggle("is-active", isFavorite);
        button.setAttribute("aria-pressed", String(isFavorite));
        button.setAttribute(
          "aria-label",
          isFavorite ? "Bỏ yêu thích" : "Thêm vào yêu thích"
        );

        var heart = button.querySelector("span");
        if (heart) {
          heart.textContent = isFavorite ? "♥" : "♡";
        }
      } catch (error) {
        console.error("Không thể cập nhật yêu thích:", error);
      }
    }
  });
})();

