/* Thông báo của website — dùng Bootstrap 5 Toast, tránh HTML không tin cậy. */
/** Ví dụ: showToast('Đã thêm vào giỏ', 'success'); */
function showToast(message, type = "info") {
  if (!window.bootstrap || !window.bootstrap.Toast) {
    console.warn("[showToast] Chưa nạp Bootstrap bundle.");
    return;
  }
  const variant = ["success", "error", "info"].includes(type) ? type : "info";
  let container = document.getElementById("sv-toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "sv-toast-container";
    container.className = "toast-container position-fixed top-0 end-0 p-3";
    container.style.zIndex = "1090";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast sv-toast sv-toast--${variant}`;
  toast.setAttribute("role", variant === "error" ? "alert" : "status");
  toast.setAttribute("aria-live", variant === "error" ? "assertive" : "polite");
  toast.setAttribute("aria-atomic", "true");

  const body = document.createElement("div");
  body.className =
    "toast-body d-flex align-items-center justify-content-between gap-3";
  const text = document.createElement("span");
  text.textContent = String(message);
  const close = document.createElement("button");
  close.type = "button";
  close.className = "btn-close";
  close.setAttribute("data-bs-dismiss", "toast");
  close.setAttribute("aria-label", "Đóng thông báo");
  body.append(text, close);
  toast.appendChild(body);
  container.appendChild(toast);

  const instance = new window.bootstrap.Toast(toast, {
    delay: 3000,
    autohide: true,
  });
  toast.addEventListener(
    "hidden.bs.toast",
    () => {
      instance.dispose();
      toast.remove();
    },
    { once: true },
  );
  instance.show();
}
