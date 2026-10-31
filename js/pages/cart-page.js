/* ==========================================================================
   cart-page.js  |  Logic trang Giỏ hàng (cart.html)
   Người phụ trách: Ngà.

   Dùng: Cart, Coupons, Products (bắt buộc); Wishlist, renderProductCard,
   formatPrice, showToast (nếu có thì dùng, chưa có thì trang vẫn chạy).
   Dữ liệu: window.SV_DATA.shipping (mức miễn phí vận chuyển).

   Trang tự vẽ lại mỗi khi nhận sự kiện "cart:changed" (hoặc giỏ đổi ở tab khác).

   MÃ GIẢM GIÁ: mã đang áp dụng chỉ nhớ trên trang này. Khi bấm "Tiếp tục thanh toán"
   mã được gửi sang trang thanh toán qua địa chỉ  checkout.html?coupon=MÃ
   (trang Thanh toán có thể đọc tham số này, không cần thêm khóa localStorage mới).
   ========================================================================== */
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var coupon = null;      // { code, discount, freeShip } khi đang áp dụng mã
  var renderToken = 0;    // chặn lần vẽ cũ ghi đè lần vẽ mới

  /* ---------- Hàm hỗ trợ ---------- */

  function money(n) {
    if (typeof window.formatPrice === "function") return window.formatPrice(n);
    return Math.round(n).toLocaleString("vi-VN") + "đ";
  }

  function notify(message, type) {
    if (typeof window.showToast === "function") window.showToast(message, type || "info");
  }

  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function unitPrice(p) {
    return p.salePrice !== null && p.salePrice !== undefined ? p.salePrice : p.price;
  }

  function show(el, visible) { el.hidden = !visible; }

  /* ---------- Vẽ danh sách món ---------- */

  function itemHtml(item, p) {
    var stock = Number(p.stock) || 0;
    var onSale = p.salePrice !== null && p.salePrice !== undefined && p.salePrice < p.price;
    var img = p.images && p.images[0] ? p.images[0] : "";
    var wished = !!(window.Wishlist && window.Wishlist.has(p.id));
    var atMax = item.qty >= stock;
    var label = esc(p.name);

    return '' +
      '<article class="card sv-cart__item" data-id="' + esc(item.id) + '" data-color="' + esc(item.color) + '">' +
        '<div class="card-body">' +
          '<div class="sv-cart__thumb">' +
            (img ? '<img src="' + esc(img) + '" alt="' + label + '" loading="lazy" onerror="this.style.visibility=\'hidden\'">' : '') +
          '</div>' +
          '<div>' +
            '<h3 class="sv-cart__name"><a href="product-detail.html?slug=' + encodeURIComponent(p.slug) + '">' + label + '</a></h3>' +
            (item.color ? '<div class="sv-cart__meta">Màu: ' + esc(item.color) + '</div>' : '') +
            '<div class="mt-1">' +
              '<span class="sv-cart__price-now' + (onSale ? ' is-sale' : '') + '">' + money(unitPrice(p)) + '</span>' +
              (onSale ? ' <span class="sv-cart__price-old">' + money(p.price) + '</span>' : '') +
            '</div>' +
            '<div class="d-flex flex-wrap align-items-center gap-3 mt-3">' +
              '<div class="input-group input-group-sm sv-cart__qty">' +
                '<button type="button" class="btn btn-outline-secondary" data-action="dec" aria-label="Giảm số lượng ' + label + '"' + (item.qty <= 1 ? ' disabled' : '') + '>−</button>' +
                '<input type="number" class="form-control" min="1" max="' + stock + '" value="' + item.qty + '" data-action="qty" aria-label="Số lượng ' + label + '">' +
                '<button type="button" class="btn btn-outline-secondary" data-action="inc" aria-label="Tăng số lượng ' + label + '"' + (atMax ? ' disabled' : '') + '>+</button>' +
              '</div>' +
              '<span class="sv-cart__line-total ms-auto">' + money(unitPrice(p) * item.qty) + '</span>' +
            '</div>' +
            (atMax ? '<div class="small text-secondary mt-2">Đã đạt tối đa trong kho (' + stock + ').</div>' : '') +
            '<div class="d-flex gap-3 mt-2">' +
              '<button type="button" class="btn btn-link btn-sm p-0" data-action="remove">Xóa sản phẩm</button>' +
              (window.Wishlist ? '<button type="button" class="btn btn-link btn-sm p-0" data-action="wish" aria-pressed="' + wished + '">' + (wished ? '♥ Đã lưu' : '♡ Lưu') + '</button>' : '') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function missingHtml(item) {
    return '' +
      '<article class="card sv-cart__item" data-id="' + esc(item.id) + '" data-color="' + esc(item.color) + '">' +
        '<div class="card-body d-flex flex-wrap align-items-center justify-content-between gap-3">' +
          '<span class="text-secondary">Sản phẩm ' + esc(item.id) + ' hiện không còn được bán.</span>' +
          '<button type="button" class="btn btn-outline-secondary btn-sm" data-action="remove">Xóa khỏi giỏ</button>' +
        '</div>' +
      '</article>';
  }

  /* ---------- Vẽ tóm tắt đơn ---------- */

  function renderSummary(subtotal) {
    var shipping = window.SV_DATA && window.SV_DATA.shipping;
    var threshold = shipping && Number(shipping.freeShippingFrom) > 0 ? Number(shipping.freeShippingFrom) : 0;
    var freeByCoupon = !!(coupon && coupon.freeShip);
    var freeByAmount = threshold > 0 && subtotal >= threshold;
    var free = freeByCoupon || freeByAmount;
    var discount = coupon ? coupon.discount : 0;

    $("sum-subtotal").textContent = money(subtotal);

    show($("sum-discount-row"), discount > 0);
    $("sum-discount-label").textContent = "Giảm giá" + (coupon ? " (" + coupon.code + ")" : "");
    $("sum-discount").textContent = "−" + money(discount);

    $("sum-shipping").textContent = free ? "Miễn phí" : "Tính ở bước thanh toán";
    $("sum-total-label").textContent = free ? "Tổng cộng" : "Tổng cộng (chưa gồm phí ship)";
    $("sum-total").textContent = money(Math.max(0, subtotal - discount));

    // Thanh tiến độ miễn phí vận chuyển
    var bar = $("freeship-bar");
    var holder = $("freeship-progress");
    var text = $("freeship-text");
    if (threshold > 0) {
      var pct = Math.min(100, Math.round((subtotal / threshold) * 100));
      bar.style.width = pct + "%";
      holder.setAttribute("aria-valuenow", String(pct));
      text.textContent = free
        ? "Đơn hàng của bạn được miễn phí vận chuyển."
        : "Mua thêm " + money(threshold - subtotal) + " để được miễn phí giao hàng.";
      show(holder.parentNode, true);
    } else {
      show(holder.parentNode, false);   // chưa có dữ liệu vận chuyển thì ẩn thanh
    }

    // Mã đang dùng và đường dẫn sang trang thanh toán
    show($("coupon-applied"), !!coupon);
    if (coupon) $("coupon-applied-code").textContent = coupon.code;
    $("checkout-link").href = "checkout.html" + (coupon ? "?coupon=" + encodeURIComponent(coupon.code) : "");
  }

  /* ---------- Giỏ trống: gợi ý sản phẩm ---------- */

  var suggestLoaded = false;
  async function loadSuggestions() {
    if (suggestLoaded || typeof window.renderProductCard !== "function") return;
    suggestLoaded = true;
    try {
      var all = await window.Products.load();
      var picks = all.filter(function (p) { return Number(p.stock) > 0; }).slice(0, 4);
      if (picks.length === 0) return;
      $("cart-suggest-list").innerHTML = picks.map(function (p) {
        return '<div class="col">' + window.renderProductCard(p) + "</div>";
      }).join("");
      show($("cart-suggest"), true);
    } catch (e) {
      console.error("[cart-page] Không tải được sản phẩm gợi ý:", e);
    }
  }

  /* ---------- Vẽ cả trang ---------- */

  async function render() {
    var token = ++renderToken;
    var items = window.Cart.get();

    if (items.length === 0) {
      coupon = null;
      show($("cart-loading"), false);
      show($("cart-content"), false);
      show($("cart-empty"), true);
      loadSuggestions();
      return;
    }

    var products = await Promise.all(items.map(function (it) { return window.Products.getById(it.id); }));
    var subtotal = await window.Cart.subtotal();

    // Giỏ đổi giữa chừng thì lần vẽ mới hơn sẽ lo
    if (token !== renderToken) return;

    // Kiểm tra lại mã đang dùng với số tiền mới (có thể không còn đủ đơn tối thiểu)
    if (coupon) {
      var again = await window.Coupons.apply(coupon.code, subtotal);
      if (token !== renderToken) return;
      if (again.valid) {
        coupon = { code: coupon.code, discount: again.discount, freeShip: again.freeShip };
      } else {
        notify(again.message, "error");
        setCouponMessage(again.message, false);
        coupon = null;
      }
    }

    $("cart-items").innerHTML = items.map(function (it, i) {
      return products[i] ? itemHtml(it, products[i]) : missingHtml(it);
    }).join("");
    $("cart-count").textContent = String(window.Cart.count());
    renderSummary(subtotal);

    show($("cart-loading"), false);
    show($("cart-empty"), false);
    show($("cart-content"), true);
  }

  /* ---------- Mã giảm giá ---------- */

  function setCouponMessage(message, ok) {
    var box = $("coupon-message");
    var input = $("coupon-input");
    box.textContent = message || "";
    box.classList.toggle("text-success", !!message && ok);
    box.classList.toggle("text-danger", !!message && !ok);
    input.classList.toggle("is-invalid", !!message && !ok);
  }

  async function onApplyCoupon(event) {
    event.preventDefault();
    var input = $("coupon-input");
    var code = input.value.trim().toUpperCase();
    if (!code) {
      setCouponMessage("Vui lòng nhập mã giảm giá.", false);
      return;
    }
    var subtotal = await window.Cart.subtotal();
    var result = await window.Coupons.apply(code, subtotal);
    if (result.valid) {
      coupon = { code: code, discount: result.discount, freeShip: result.freeShip };
      input.value = "";
      setCouponMessage(result.message, true);
      notify(result.message, "success");
      render();
    } else {
      setCouponMessage(result.message, false);
    }
  }

  /* ---------- Bấm trong danh sách món ---------- */

  async function onListClick(event) {
    var btn = event.target.closest("[data-action]");
    if (!btn || btn.tagName === "INPUT") return;
    var row = btn.closest("[data-id]");
    if (!row) return;
    var id = row.dataset.id;
    var color = row.dataset.color;
    var action = btn.dataset.action;
    var current = window.Cart.get().filter(function (it) { return it.id === id && it.color === color; })[0];

    if (action === "remove") {
      window.Cart.remove(id, color);
      notify("Đã xóa khỏi giỏ hàng.", "info");
    } else if ((action === "inc" || action === "dec") && current) {
      var res = await window.Cart.update(id, color, current.qty + (action === "inc" ? 1 : -1));
      if (!res.ok) notify(res.message, "error");
    } else if (action === "wish" && window.Wishlist) {
      var added = window.Wishlist.toggle(id);
      btn.textContent = added ? "♥ Đã lưu" : "♡ Lưu";
      btn.setAttribute("aria-pressed", String(added));
    }
  }

  async function onQtyChange(event) {
    var input = event.target;
    if (input.dataset.action !== "qty") return;
    var row = input.closest("[data-id]");
    var n = parseInt(input.value, 10);
    if (!Number.isInteger(n) || n < 1) {
      render();   // giá trị sai: trả về số cũ
      return;
    }
    var res = await window.Cart.update(row.dataset.id, row.dataset.color, n);
    if (!res.ok) {
      notify(res.message, "error");
      render();   // vượt tồn kho: trả về số cũ
    }
  }

  /* ---------- Khởi động ---------- */

  function init() {
    if (!window.Cart || !window.Products || !window.Coupons) {
      console.error("[cart-page] Thiếu module Cart, Products hoặc Coupons (kiểm tra thứ tự nạp script).");
      $("cart-loading").textContent = "Không tải được giỏ hàng. Vui lòng tải lại trang.";
      return;
    }
    $("cart-items").addEventListener("click", onListClick);
    $("cart-items").addEventListener("change", onQtyChange);
    $("coupon-form").addEventListener("submit", onApplyCoupon);
    $("coupon-input").addEventListener("input", function () { setCouponMessage("", true); });
    $("coupon-remove").addEventListener("click", function () {
      coupon = null;
      setCouponMessage("", true);
      render();
    });
    document.addEventListener("cart:changed", render);
    window.addEventListener("storage", function (e) { if (e.key === "sv_cart") render(); });
    render();
  }

  init();
})();
