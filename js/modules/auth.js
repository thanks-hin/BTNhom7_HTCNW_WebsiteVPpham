(function () {
  "use strict";

  var USERS_KEY = "sv_users";
  var SESSION_KEY = "sv_session";

  // ---------- Tiện ích lưu trữ ----------
  function readJSON(store, key, fallback) {
    try {
      var raw = store.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(store, key, value) {
    try {
      store.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn("Auth: không lưu được", e);
    }
  }

  function getUsers() {
    var users = readJSON(localStorage, USERS_KEY, []);
    return Array.isArray(users) ? users : [];
  }

  function notify() {
    if (typeof window.emit === "function") {
      window.emit("auth:changed");
    } else {
      document.dispatchEvent(new CustomEvent("auth:changed"));
    }
  }

  // Bỏ mật khẩu trước khi trả user ra ngoài
  function publicUser(u) {
    if (!u) return null;
    var copy = {};
    Object.keys(u).forEach(function (k) {
      if (k !== "passwordHash") copy[k] = u[k];
    });
    return copy;
  }

  // Băm mật khẩu bằng SHA-256 (cần https hoặc localhost); không có thì dùng tạm
  async function hashPassword(pw) {
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      var buf = await window.crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(pw)
      );
      return Array.from(new Uint8Array(buf))
        .map(function (b) { return b.toString(16).padStart(2, "0"); })
        .join("");
    }
    return "plain:" + pw;
  }

  function isEmail(s) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
  }

  function fail(message) {
    return { ok: false, message: message, user: null };
  }

  // ---------- API ----------
  window.Auth = {
    // info: { name, email, phone, password }
    register: async function (info) {
      info = info || {};
      var name = String(info.name || info.fullName || "").trim();
      var email = String(info.email || "").trim().toLowerCase();
      var password = String(info.password || "");

      if (!name) return fail("Vui lòng nhập họ tên");
      if (!isEmail(email)) return fail("Email không hợp lệ");
      if (password.length < 6) return fail("Mật khẩu cần ít nhất 6 ký tự");

      var users = getUsers();
      var exists = users.some(function (u) { return u.email === email; });
      if (exists) return fail("Email này đã được đăng ký");

      var user = {
        id: "U" + Date.now(),
        name: name,
        email: email,
        phone: String(info.phone || "").trim(),
        passwordHash: await hashPassword(password),
        createdAt: new Date().toISOString()
      };
      users.push(user);
      writeJSON(localStorage, USERS_KEY, users);

      // Đăng ký xong tự đăng nhập
      sessionStorage.removeItem(SESSION_KEY);
      writeJSON(localStorage, SESSION_KEY, email);
      notify();
      return { ok: true, message: "Đăng ký thành công", user: publicUser(user) };
    },

    // remember = true: nhớ đăng nhập sau khi đóng trình duyệt
    login: async function (email, password, remember) {
      email = String(email || "").trim().toLowerCase();
      password = String(password || "");

      if (!email || !password) return fail("Vui lòng nhập email và mật khẩu");

      var user = getUsers().find(function (u) { return u.email === email; });
      var hash = await hashPassword(password);
      if (!user || user.passwordHash !== hash) {
        return fail("Email hoặc mật khẩu không đúng");
      }

      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
      if (remember) {
        writeJSON(localStorage, SESSION_KEY, email);
      } else {
        writeJSON(sessionStorage, SESSION_KEY, email);
      }
      notify();
      return { ok: true, message: "Đăng nhập thành công", user: publicUser(user) };
    },

    logout: function () {
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
      notify();
    return { ok: true, message: "Đăng xuất thành công"};

    },

    // Trả về user đang đăng nhập, chưa đăng nhập thì null
    current: function () {
      var email =
        readJSON(sessionStorage, SESSION_KEY, null) ||
        readJSON(localStorage, SESSION_KEY, null);
      if (!email) return null;
      var user = getUsers().find(function (u) { return u.email === email; });
      return publicUser(user);
    }
  };
})();