/* Header dùng chung — Tín. Chỉ thay nội dung bên trong #site-header. */
(function () {
  "use strict";
  const root = document.documentElement;
  const navLinks = [
    ["index.html", "Trang chủ"],
    ["products.html", "Sản phẩm"],
    ["promotions.html", "Khuyến mãi"],
    ["about.html", "Về chúng tôi"],
    ["blog.html", "Blog"],
    ["contact.html", "Liên hệ"],
  ];

  function stored(key, fallback) {
    if (window.Store && typeof Store.get === "function")
      return Store.get(key, fallback);
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      try {
        return JSON.parse(raw);
      } catch (_) {
        return raw;
      }
    } catch (_) {
      return fallback;
    }
  }

  function readTheme() {
    const t = stored("sv_theme", null);
    if (t === "dark" || t === "light") return t;
    try {
      return localStorage.getItem("sv_theme") === "dark" ? "dark" : "light";
    } catch (_) {
      return "light";
    }
  }
  function applyTheme(theme) {
    const chosen = theme === "dark" ? "dark" : "light";
    // set both attributes for tokens.css and for Bootstrap's data-bs-theme
    document.documentElement.setAttribute("data-theme", chosen);
    document.documentElement.setAttribute("data-bs-theme", chosen);

    const button = document.getElementById("sv-theme-toggle");
    if (button) {
      button.textContent = chosen === "dark" ? "☀" : "☾";
      button.setAttribute("aria-pressed", String(chosen === "dark"));
      const label =
        chosen === "dark"
          ? "Chuyển sang giao diện sáng"
          : "Chuyển sang giao diện tối";
      button.setAttribute("aria-label", label);
      button.title = label;
    }
  }

  applyTheme(readTheme());
  function getCount() {
    const cart = stored("sv_cart", []);
    if (!Array.isArray(cart)) return 0;
    return cart.reduce((sum, item) => {
      const n = Number(item && item.qty);
      return sum + (Number.isFinite(n) && n > 0 ? Math.floor(n) : 0);
    }, 0);
  }
  function refreshCart() {
    document.querySelectorAll("[data-sv-cart-count]").forEach((el) => {
      el.textContent = String(getCount());
    });
  }
  function refreshUser() {
    let user = null;
    try {
      // Auth trong stubs.js luôn trả tài khoản mẫu; chỉ dùng current khi có phiên thật.
      const hasSession =
        stored("sv_session", null) || sessionStorage.getItem("sv_session");
      user =
        hasSession && typeof window.Auth?.current === "function"
          ? window.Auth.current()
          : stored("sv_user", null);
    } catch (error) {
      console.warn("[Header] Không đọc được tài khoản:", error);
    }
    const loggedIn = Boolean(user && typeof user === "object" && user.id);
    document.querySelectorAll("[data-sv-account-link]").forEach((el) => {
      el.setAttribute("href", loggedIn ? "account.html" : "login.html");
      el.setAttribute(
        "aria-label",
        loggedIn ? "Mở tài khoản" : "Đăng nhập hoặc đăng ký",
      );
    });
    const label = document.getElementById("sv-account-label");
    if (label)
      label.textContent = loggedIn ? user.name || "Tài khoản" : "Tài khoản";
  }

  function initSearch() {
    const input = document.getElementById("sv-search-input");
    const results = document.getElementById("sv-search-suggestions");
    if (!input || !results) return;
    let serial = 0;
    const search = async () => {
      const q = input.value.trim();
      const token = ++serial;
      results.replaceChildren();
      if (q.length < 2 || typeof window.Products?.search !== "function") return;
      try {
        const products = await window.Products.search(q);
        if (token !== serial || q !== input.value.trim()) return;
        if (!Array.isArray(products)) return;
        products
          .filter((p) => p && p.name && p.slug)
          .slice(0, 5)
          .forEach((p) => {
            const a = document.createElement("a");
            a.className = "list-group-item list-group-item-action";
            a.href = "product-detail.html?slug=" + encodeURIComponent(p.slug);
            a.textContent = String(p.name);
            results.appendChild(a);
          });
      } catch (error) {
        console.warn("[Header] Không thể tìm sản phẩm:", error);
      }
    };
    input.addEventListener(
      "input",
      typeof window.debounce === "function"
        ? window.debounce(search, 280)
        : search,
    );
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        results.replaceChildren();
        input.blur();
      }
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".sv-header__search")) results.replaceChildren();
    });
  }

  function init() {
    const host = document.getElementById("site-header");
    if (!host) return;
    const page = location.pathname.split("/").pop() || "index.html";
    const menu = navLinks
      .map(
        ([href, text]) =>
          `<li class="nav-item"><a class="nav-link${href === page ? " active" : ""}" href="${href}"${href === page ? ' aria-current="page"' : ""}>${text}</a></li>`,
      )
      .join("");
    host.classList.add("sv-header");
    host.innerHTML = `
      <div class="sv-header__main py-3">
        <div class="container d-flex flex-wrap align-items-center gap-3">
          <a class="sv-header__brand text-decoration-none" href="index.html" aria-label="Về trang chủ NÉT Stationery"><img class="sv-header__logo" src="assets/logo.png" alt="" width="48" height="48"><span><strong>NÉT</strong><small>STATIONERY</small></span></a>
          <form class="sv-header__search d-flex position-relative flex-grow-1 order-3 order-lg-0" action="products.html" method="get" role="search">
            <label class="visually-hidden" for="sv-search-input">Tìm sản phẩm</label>
            <input id="sv-search-input" type="search" class="form-control" name="q" autocomplete="off" placeholder="Tìm sổ, bút, dụng cụ học tập...">
            <button class="btn btn-primary px-3" type="submit">Tìm</button>
            <div class="sv-header__suggestions list-group position-absolute shadow-sm" id="sv-search-suggestions" aria-label="Gợi ý tìm kiếm"></div>
          </form>
          <div class="sv-header__actions d-flex align-items-center gap-2 ms-auto order-2 order-lg-0">
            <a class="btn btn-outline-secondary sv-header__action" data-sv-account-link href="login.html"><span aria-hidden="true">♙</span><span id="sv-account-label" class="d-none d-xl-inline">Tài khoản</span></a>
            <a class="btn btn-outline-secondary sv-header__action" href="cart.html" aria-label="Mở giỏ hàng"><span aria-hidden="true">▣</span><span class="d-none d-xl-inline">Giỏ hàng</span><span class="badge text-bg-primary ms-1" data-sv-cart-count>0</span></a>
            <button type="button" id="sv-theme-toggle" class="btn btn-outline-secondary sv-header__theme" aria-pressed="false" aria-label="Chuyển giao diện">☾</button>
            <button class="navbar-toggler d-lg-none btn btn-outline-secondary" type="button" data-bs-toggle="collapse" data-bs-target="#sv-nav-content" aria-controls="sv-nav-content" aria-expanded="false" aria-label="Mở menu"><span aria-hidden="true">☰</span></button>
          </div>
        </div>
      </div>
      <nav class="sv-header__nav navbar navbar-expand-lg" aria-label="Menu chính">
        <div class="container"><div class="collapse navbar-collapse" id="sv-nav-content"><ul class="navbar-nav w-100 sv-header__links">${menu}</ul></div></div>
      </nav>`;
    document
      .getElementById("sv-theme-toggle")
      ?.addEventListener("click", () => {
        const theme = root.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(theme);
        if (window.Store) window.Store.set("sv_theme", theme);
        else {
          try {
            localStorage.setItem("sv_theme", JSON.stringify(theme));
          } catch (_) {}
        }
      });
    applyTheme(readTheme());
    refreshCart();
    refreshUser();
    initSearch();
  }
  document.addEventListener("cart:changed", refreshCart);
  document.addEventListener("auth:changed", refreshUser);
  window.addEventListener("storage", (event) => {
    if (event.key === "sv_cart" || event.key === null) refreshCart();
    if (
      ["sv_user", "sv_session", "sv_users"].includes(event.key) ||
      event.key === null
    )
      refreshUser();
    if (event.key === "sv_theme") applyTheme(readTheme());
  });
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
