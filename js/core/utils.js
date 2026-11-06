/* Tiện ích dùng chung. Nạp trước các module và trước stubs.js. */

/** Ví dụ: formatPrice(25000) === '25.000đ' */
function formatPrice(amount) {
  const number = Number(amount);
  if (!Number.isFinite(number)) return "0đ";
  return (
    new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 }).format(
      number,
    ) + "đ"
  );
}

/** Ví dụ: input.addEventListener('input', debounce(handleSearch, 300)); */
function debounce(fn, ms = 300) {
  if (typeof fn !== "function") throw new TypeError("fn phải là một hàm");
  let timer;
  function debounced(...args) {
    clearTimeout(timer);
    timer = setTimeout(
      () => fn.apply(this, args),
      Math.max(0, Number(ms) || 0),
    );
  }
  debounced.cancel = () => clearTimeout(timer);
  return debounced;
}

/** Ví dụ: qs('#site-header') lấy một phần tử hoặc null. */
function qs(selector, root = document) {
  return root.querySelector(selector);
}

/** Ví dụ: qsa('.card').length đếm các thẻ; trả về NodeList. */
function qsa(selector, root = document) {
  return root.querySelectorAll(selector);
}

/** Ví dụ: slugify('Bút bi xanh Đỏ') === 'but-bi-xanh-do' */
function slugify(text) {
  return String(text ?? "")
    .trim()
    .toLowerCase()
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
