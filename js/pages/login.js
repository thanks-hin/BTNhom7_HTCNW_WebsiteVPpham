(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  // Chỉ cho chuyển tới trang .html trong cùng website (chống chuyển hướng sang trang lạ)
  function nextPage() {
    const target = new URLSearchParams(location.search).get("redirect") || "";
    return /^[a-z0-9-]+\.html(\?[^\s]*)?$/i.test(target) ? target : "account.html";
  }

  function toast(message, type) {
    if (typeof window.showToast === "function") window.showToast(message, type);
  }

  function showAlert(box, message) {
    box.textContent = message;
    box.classList.remove("d-none");
  }

  function hideAlert(box) {
    box.classList.add("d-none");
    box.textContent = "";
  }

  // Đã đăng nhập thì không cần ở trang này
  if (window.Auth && Auth.current()) {
    location.replace(nextPage());
    return;
  }

  // Mở thẳng tab Đăng ký khi vào bằng login.html#register
  if (location.hash === "#register" && window.bootstrap) {
    bootstrap.Tab.getOrCreateInstance($("tab-register")).show();
  }

  async function submit(form, button, alertBox, work, doneMessage) {
    hideAlert(alertBox);
    form.classList.add("was-validated");
    if (!form.checkValidity()) return;

    const label = button.textContent;
    button.disabled = true;
    button.textContent = "Đang xử lý...";
    try {
      const res = await work();
      if (!res || !res.ok) {
        showAlert(alertBox, (res && res.message) || "Có lỗi xảy ra, vui lòng thử lại.");
        return;
      }
      toast(doneMessage, "success");
      setTimeout(() => location.assign(nextPage()), 600);
    } catch (e) {
      console.warn("[Đăng nhập] Lỗi:", e);
      showAlert(alertBox, "Có lỗi xảy ra, vui lòng thử lại.");
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  }

  /* ---------- Đăng nhập ---------- */
  const loginForm = $("login-form");
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    submit(
      loginForm,
      $("login-submit"),
      $("login-alert"),
      () => Auth.login($("login-email").value, $("login-password").value, $("login-remember").checked),
      "Đăng nhập thành công"
    );
  });

  /* ---------- Đăng ký ---------- */
  const regForm = $("register-form");
  const pass = $("reg-password");
  const confirm = $("reg-confirm");

  function checkConfirm() {
    confirm.setCustomValidity(confirm.value === pass.value ? "" : "Mật khẩu nhập lại chưa khớp.");
  }
  pass.addEventListener("input", checkConfirm);
  confirm.addEventListener("input", checkConfirm);

  regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    checkConfirm();
    submit(
      regForm,
      $("register-submit"),
      $("register-alert"),
      () => Auth.register({
        name: $("reg-name").value,
        email: $("reg-email").value,
        phone: $("reg-phone").value,
        password: pass.value
      }),
      "Đăng ký thành công"
    );
  });

  // Nút hiện/ẩn mật khẩu cho mọi ô mật khẩu
  document.querySelectorAll('input[type="password"]').forEach((input) => {
    const feedback = input.nextElementSibling;
    const group = document.createElement("div");
    group.className = "input-group has-validation";
    input.parentNode.insertBefore(group, input);
    group.appendChild(input);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-outline-secondary";
    btn.textContent = "Hiện";
    btn.setAttribute("aria-label", "Hiện mật khẩu");
    btn.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.textContent = show ? "Ẩn" : "Hiện";
      btn.setAttribute("aria-label", show ? "Ẩn mật khẩu" : "Hiện mật khẩu");
    });
    group.appendChild(btn);
    if (feedback && feedback.classList.contains("invalid-feedback")) group.appendChild(feedback);
  });
})();
