/* account.js - trang Tài khoản (Kiều)
 * Dùng: Auth, Orders, Wishlist, Products, renderProductCard, formatPrice.
 * Module của người khác đều được kiểm tra trước khi gọi; thiếu thì hiện trạng thái trống. */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function money(n) {
    if (typeof window.formatPrice === "function") return window.formatPrice(n);
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(Number(n) || 0);
  }

  function dateText(d) {
    const t = new Date(d);
    return isNaN(t) ? "" : t.toLocaleDateString("vi-VN");
  }

  /* ---------- Thông tin ---------- */
  function renderInfo(user) {
    const rows = [
      ["Họ tên", user.name],
      ["Email", user.email],
      ["Số điện thoại", user.phone || "Chưa cập nhật"]
    ];
    $("info-list").innerHTML = rows
      .map((r) => "<dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd>")
      .join("");
  }

  /* ---------- Đơn hàng ---------- */
  async function loadOrders(user) {
    try {
      if (window.Orders) {
        const fn = Orders.list || Orders.listByUser || Orders.getAll;
        if (typeof fn === "function") {
          const res = await fn.call(Orders, user);
          return Array.isArray(res) ? res : [];
        }
      }
    } catch (e) {
      console.warn("[Tài khoản] Không đọc được đơn hàng:", e);
    }
    return [];
  }

  function renderOrders(orders) {
    const box = $("orders-list");
    if (!orders.length) {
      box.innerHTML = '<p class="sv-account__empty">Bạn chưa có đơn hàng nào. <a href="products.html">Xem sản phẩm</a></p>';
      return;
    }
    box.innerHTML = orders.map((o) => {
      const items = (o.items || []).map((it) => {
        const qty = it.qty || it.quantity || 1;
        return "<li>" + esc(it.name || it.id) + " &times; " + esc(qty) + "</li>";
      }).join("");
      return '<article class="sv-account__order">' +
        '<div class="sv-account__order-head"><strong>Đơn ' + esc(o.id) + "</strong>" +
        "<span>" + esc(dateText(o.createdAt || o.date)) + "</span>" +
        '<span class="badge text-bg-secondary">' + esc(o.status || "Đang xử lý") + "</span></div>" +
        (items ? "<ul>" + items + "</ul>" : "") +
        '<p class="mt-2 mb-0">Tổng tiền: <strong>' + money(o.total) + "</strong></p></article>";
    }).join("");
  }

  /* ---------- Yêu thích ---------- */
  async function loadProducts() {
    try {
      if (window.Products && typeof Products.load === "function") {
        const list = await Products.load();
        if (Array.isArray(list)) return list;
      }
    } catch (e) {
      console.warn("[Tài khoản] Không tải được sản phẩm:", e);
    }
    return (window.SV_DATA && window.SV_DATA.products) || [];
  }

  function fallbackCard(p) {
    const price = typeof p.salePrice === "number" ? p.salePrice : p.price;
    return '<article class="card h-100"><div class="card-body">' +
      '<a class="stretched-link text-decoration-none" href="product-detail.html?slug=' + encodeURIComponent(p.slug || "") + '">' +
      '<h3 class="h6">' + esc(p.name) + "</h3></a>" +
      "<p class=\"mb-0\">" + money(price) + "</p></div></article>";
  }

  function cardHtml(p) {
    if (typeof window.renderProductCard === "function") {
      try {
        const out = window.renderProductCard(p);
        if (out instanceof Element) return out.outerHTML;
        if (typeof out === "string") {
          const tpl = document.createElement("template");
          tpl.innerHTML = out;
          tpl.content.querySelectorAll("script").forEach((s) => s.remove());
          const holder = document.createElement("div");
          holder.appendChild(tpl.content);
          return holder.innerHTML;
        }
      } catch (e) {
        console.warn("[Tài khoản] renderProductCard lỗi:", e);
      }
    }
    return fallbackCard(p);
  }

  async function renderWishlist() {
    const ids = window.Wishlist ? Wishlist.list() : [];
    $("wishlist-count").textContent = ids.length;
    const box = $("wishlist-list");
    const all = ids.length ? await loadProducts() : [];
    const products = ids.map((id) => all.find((p) => p && p.id === id)).filter(Boolean);
    if (!products.length) {
      box.innerHTML = '<div class="col-12"><p class="sv-account__empty">Chưa có sản phẩm yêu thích. Bấm biểu tượng trái tim ở sản phẩm để lưu lại.</p></div>';
      return;
    }
    box.innerHTML = products.map((p) => '<div class="col">' + cardHtml(p) + "</div>").join("");
  }

  /* ---------- Khởi tạo ---------- */
  async function render() {
    const user = window.Auth ? Auth.current() : null;
    $("account-guest").classList.toggle("d-none", !!user);
    $("account-main").classList.toggle("d-none", !user);
    if (!user) return;
    renderInfo(user);
    renderOrders(await loadOrders(user));
    renderWishlist();
  }

  $("btn-logout").addEventListener("click", () => {
    Auth.logout();
    window.location.href = "login.html";
  });

  // Cập nhật khi đổi yêu thích hoặc đăng nhập/đăng xuất (lắng nghe cả document và window)
  ["wishlist:changed", "auth:changed"].forEach((name) => {
    document.addEventListener(name, render);
    window.addEventListener(name, render);
  });

  render();
})();