(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  // Chưa đăng nhập thì chuyển về trang đăng nhập
  if (!window.Auth || !Auth.current()) {
    location.replace("login.html?redirect=account.html");
    return;
  }
  const user = Auth.current();

  const STATUS = {
    pending: "Chờ xác nhận",
    confirmed: "Đã xác nhận",
    shipping: "Đang giao",
    done: "Đã giao",
    cancelled: "Đã hủy"
  };
  // Màu huy hiệu theo trạng thái để phân biệt đang xử lý / đã hoàn thành / đã hủy
  const BADGE = {
    pending: "text-bg-warning",
    confirmed: "text-bg-info",
    shipping: "text-bg-primary",
    done: "text-bg-success",
    cancelled: "text-bg-danger"
  };
  const STEPS = ["pending", "confirmed", "shipping", "done"];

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
  function toast(message, type) {
    if (typeof window.showToast === "function") window.showToast(message, type);
  }
  function showAlert(box, message, ok) {
    box.className = "alert " + (ok ? "alert-success" : "alert-danger");
    box.textContent = message;
  }
  function validateField(input, options) {
    options = options || {};
    if (!window.SV.validate.validateField(input, options)) return false;

    let message = "";
    if (options.minLength && input.value.length < options.minLength) {
      message = options.minLengthMessage;
    } else if (
      options.matches &&
      input.value !== options.matches.value
    ) {
      message = options.matches.message;
    }

    if (!message) return true;
    window.SV.validate.showFieldError(input, message);
    return false;
  }
  function onSubmit(form, fields, handler) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      form.classList.add("was-validated");
      const rules = typeof fields === "function" ? fields() : fields;
      const valid = rules
        .map(([input, options]) =>
          validateField(input, options)
        )
        .every(Boolean);
      if (!valid) {
        form.querySelector(".is-invalid")?.focus();
        return;
      }
      await handler();
    });
  }
  function profile() {
    return (Auth.getProfile && Auth.getProfile()) || user;
  }

  /* ---------- Thông tin ---------- */
  function renderProfile() {
    const p = profile();
    $("p-name").value = p.name || "";
    $("p-email").value = p.email || "";
    $("p-phone").value = p.phone || "";
  }

  onSubmit($("profile-form"), [
    [$("p-name"), { required: true }],
    [$("p-phone"), { type: "phoneVN" }]
  ], async () => {
    const res = Auth.updateProfile({ name: $("p-name").value, phone: $("p-phone").value });
    showAlert($("profile-alert"), res.message, res.ok);
    if (res.ok) toast(res.message, "success");
  });

  const pwNew = $("pw-new");
  const pwConfirm = $("pw-confirm");
  function validateConfirm() {
    return validateField(pwConfirm, {
      required: true,
      matches: { value: pwNew.value, message: "Mật khẩu nhập lại chưa khớp." }
    });
  }
  pwNew.addEventListener("input", () => {
    if (pwConfirm.classList.contains("is-invalid")) validateConfirm();
  });
  pwConfirm.addEventListener("input", () => {
    if (pwConfirm.classList.contains("is-invalid")) validateConfirm();
  });

  onSubmit($("password-form"), () => [
    [$("pw-old"), { required: true }],
    [$("pw-new"), {
      required: true,
      minLength: 6,
      minLengthMessage: "Mật khẩu mới cần ít nhất 6 ký tự."
    }],
    [pwConfirm, {
      required: true,
      matches: { value: pwNew.value, message: "Mật khẩu nhập lại chưa khớp." }
    }]
  ], async () => {
    const res = await Auth.changePassword($("pw-old").value, pwNew.value);
    showAlert($("password-alert"), res.message, res.ok);
    if (res.ok) {
      $("password-form").reset();
      $("password-form").classList.remove("was-validated");
      toast(res.message, "success");
    }
  });

  $("btn-logout").addEventListener("click", () => {
    Auth.logout();
    location.href = "login.html";
  });

  /* ---------- Đơn hàng ---------- */
  function stepsHtml(status) {
    const i = STEPS.indexOf(status);
    if (i < 0) return "";
    return '<ol class="sv-account__steps">' + STEPS.map((s, k) =>
      '<li class="' + (k <= i ? "is-done" : "") + (k === i ? " is-current" : "") + '">' + STATUS[s] + "</li>"
    ).join("") + "</ol>";
  }

  // Lấy đơn theo mã, chỉ trả về nếu đúng của người đang đăng nhập
  function ownOrder(id) {
    if (!window.Orders) return null;
    if (typeof Orders.getByIdForUser === "function") return Orders.getByIdForUser(id, user.id);
    const o = Orders.getById(id);
    return o && String(o.userId) === String(user.id) ? o : null;
  }

  async function renderOrders() {
    const box = $("orders-list");
    let orders = [];
    try {
      if (window.Orders && typeof Orders.listByUser === "function") {
        orders = (await Promise.resolve(Orders.listByUser(user.id))) || [];
      }
    } catch (e) {
      console.warn("[Tài khoản] Không đọc được đơn hàng:", e);
    }
    if (!orders.length) {
      box.innerHTML = '<p class="sv-account__empty">Bạn chưa có đơn hàng nào. <a href="products.html">Xem sản phẩm</a></p>';
      return;
    }
    box.innerHTML = orders.map((o) => {
      const items = (o.items || []).map((it) =>
        "<li>" + esc(it.name || it.id) + (it.color ? " (" + esc(it.color) + ")" : "") +
        " &times; " + esc(it.qty) + "</li>"
      ).join("");
      const cancel = o.status === "pending"
        ? '<button type="button" class="btn btn-outline-danger btn-sm" data-cancel="' + esc(o.id) + '">Hủy đơn</button>' : "";
      return '<article class="sv-account__order">' +
        '<div class="sv-account__order-head"><strong>Đơn ' + esc(o.id) + "</strong>" +
        "<span>" + esc(dateText(o.createdAt)) + "</span>" +
        '<span class="badge ' + (BADGE[o.status] || "text-bg-secondary") + '">' +
        esc(STATUS[o.status] || o.status || "") + "</span></div>" +
        stepsHtml(o.status) +
        (items ? "<ul>" + items + "</ul>" : "") +
        '<p class="mt-2 mb-0">Tổng tiền: <strong>' + money(o.total) + "</strong></p>" +
        '<div class="sv-account__actions">' + cancel +
        '<button type="button" class="btn btn-outline-primary btn-sm" data-rebuy="' + esc(o.id) + '">Mua lại</button></div>' +
        "</article>";
    }).join("");
  }

  $("orders-list").addEventListener("click", async (e) => {
    const cancelBtn = e.target.closest("[data-cancel]");
    const rebuyBtn = e.target.closest("[data-rebuy]");
    if (cancelBtn) {
      const target = ownOrder(cancelBtn.dataset.cancel);
      if (!target || target.status !== "pending") {
        toast("Chỉ hủy được đơn đang ở trạng thái chờ xác nhận", "error");
        renderOrders();
        return;
      }
      if (!window.confirm("Bạn chắc chắn muốn hủy đơn này?")) return;
      const res = Orders.updateStatus(target.id, "cancelled");
      toast(res ? "Đã hủy đơn hàng" : "Không hủy được đơn hàng", res ? "success" : "error");
      renderOrders();
    } else if (rebuyBtn) {
      const order = ownOrder(rebuyBtn.dataset.rebuy);
      if (!order || !window.Cart) {
        toast("Không tìm thấy đơn hàng để mua lại", "error");
        return;
      }
      if (rebuyBtn.disabled) return;
      rebuyBtn.disabled = true;
      const lines = order.items || [];
      let added = 0;
      let lastError = "";
      for (const it of lines) {
        const res = await Cart.add(it.id, it.qty, it.color || "");
        if (res && res.ok) added++;
        else if (res && res.message) lastError = res.message;
      }
      rebuyBtn.disabled = false;
      if (added === lines.length && added > 0) {
        toast("Đã thêm " + added + " sản phẩm vào giỏ", "success");
      } else if (added > 0) {
        toast("Đã thêm " + added + "/" + lines.length + " sản phẩm. " + lastError, "error");
      } else {
        toast(lastError || "Không thêm được vào giỏ", "error");
      }
    }
  });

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
    return '<article class="card h-100"><div class="card-body"><a class="stretched-link text-decoration-none" href="product-detail.html?slug=' +
      encodeURIComponent(p.slug || "") + '"><h3 class="h6">' + esc(p.name) + "</h3></a><p class=\"mb-0\">" +
      money(typeof p.salePrice === "number" ? p.salePrice : p.price) + "</p></div></article>";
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

  /* ---------- Sổ địa chỉ ---------- */
  function renderAddresses() {
    const list = profile().addresses || [];
    const box = $("address-list");
    if (!list.length) {
      box.innerHTML = '<p class="sv-account__empty">Bạn chưa lưu địa chỉ nào.</p>';
      return;
    }
    box.innerHTML = list.map((a) =>
      '<div class="sv-account__addr"><div><strong>' + esc(a.fullName) + "</strong> · " + esc(a.phone) +
      "<br>" + esc(a.detail) + ", " + esc(a.province) + "</div>" +
      '<button type="button" class="btn btn-outline-danger btn-sm" data-del="' + esc(a.id) + '">Xóa</button></div>'
    ).join("");
  }

  $("address-list").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-del]");
    if (!btn) return;
    const res = Auth.removeAddress(btn.dataset.del);
    toast(res.message, res.ok ? "success" : "error");
    renderAddresses();
  });

  onSubmit($("address-form"), [
    [$("a-name"), { required: true }],
    [$("a-phone"), { required: true, type: "phoneVN" }],
    [$("a-province"), { required: true }],
    [$("a-detail"), { required: true }]
  ], async () => {
    const res = Auth.addAddress({
      fullName: $("a-name").value,
      phone: $("a-phone").value,
      province: $("a-province").value,
      detail: $("a-detail").value
    });
    showAlert($("address-alert"), res.message, res.ok);
    if (res.ok) {
      $("address-form").reset();
      $("address-form").classList.remove("was-validated");
      renderAddresses();
      toast(res.message, "success");
    }
  });

  /* ---------- Khởi tạo ---------- */
  renderProfile();
  renderOrders();
  renderWishlist();
  renderAddresses();

  // Cập nhật khi đổi yêu thích; đăng xuất ở tab khác thì về trang đăng nhập
  ["wishlist:changed"].forEach((name) => {
    document.addEventListener(name, renderWishlist);
    window.addEventListener(name, renderWishlist);
  });
  document.addEventListener("orders:changed", renderOrders);
  const onAuth = () => { if (!Auth.current()) location.replace("login.html"); };
  document.addEventListener("auth:changed", onAuth);
  window.addEventListener("auth:changed", onAuth);
})();