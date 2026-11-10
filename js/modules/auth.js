(function () {
  "use strict";

  var USERS_KEY = "sv_users";
  var USER_KEY = "sv_user";
  var REMEMBER_KEY = "sv_remember";
  var ALIVE_KEY = "sv_alive";

  function read(store, key, fallback) {
    try {
      var raw = store.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function write(store, key, value) {
    try {
      store.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn("Auth: không lưu được", e);
    }
  }

  function getUsers() {
    var users = read(localStorage, USERS_KEY, []);
    return Array.isArray(users) ? users : [];
  }

  function saveUsers(users) {
    write(localStorage, USERS_KEY, users);
  }

  function notify() {
    if (typeof window.emit === "function") {
      window.emit("auth:changed");
    } else {
      document.dispatchEvent(new CustomEvent("auth:changed"));
    }
  }

  function brief(u) {
    return { id: u.id, name: u.name, email: u.email };
  }

  // Bản đầy đủ nhưng không có mật khẩu
  function full(u) {
    if (!u) return null;
    var copy = JSON.parse(JSON.stringify(u));
    delete copy.passwordHash;
    if (!Array.isArray(copy.addresses)) copy.addresses = [];
    return copy;
  }

  async function hashPassword(pw) {
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      var buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(pw));
      return Array.from(new Uint8Array(buf))
        .map(function (b) { return b.toString(16).padStart(2, "0"); })
        .join("");
    }
    return "plain:" + pw;
  }

  function isEmail(value) {
    return window.SV.validate.isEmail(value);
  }

  function isPhone(value) {
    return window.SV.validate.isPhoneVN(value);
  }
  function fail(message) { return { ok: false, message: message, user: null }; }

  // Không chọn "Nhớ đăng nhập" thì hết phiên khi đóng trình duyệt
  if (localStorage.getItem(REMEMBER_KEY) === "0" && !sessionStorage.getItem(ALIVE_KEY)) {
    localStorage.removeItem(USER_KEY);
  }
  sessionStorage.setItem(ALIVE_KEY, "1");

  function setSession(user, remember) {
    write(localStorage, USER_KEY, brief(user));
    localStorage.setItem(REMEMBER_KEY, remember ? "1" : "0");
    notify();
  }

  function currentId() {
    var u = read(localStorage, USER_KEY, null);
    return u && u.id ? u.id : null;
  }

  // Sửa tài khoản đang đăng nhập; fn nhận user và có thể trả về chuỗi lỗi
  function mutateCurrent(fn) {
    var id = currentId();
    if (!id) return { ok: false, message: "Bạn chưa đăng nhập" };
    var users = getUsers();
    var user = users.find(function (u) { return u.id === id; });
    if (!user) return { ok: false, message: "Không tìm thấy tài khoản" };
    var err = fn(user);
    if (err) return { ok: false, message: err };
    saveUsers(users);
    write(localStorage, USER_KEY, brief(user));
    return { ok: true, user: full(user) };
  }

  window.Auth = {
    register: async function (info) {
      info = info || {};
      var name = String(info.name || "").trim();
      var email = String(info.email || "").trim().toLowerCase();
      var password = String(info.password || "");
      var phone = String(info.phone || "").trim();

      if (!name) return fail("Vui lòng nhập họ tên");
      if (!isEmail(email)) return fail("Email không hợp lệ");
      if (password.length < 6) return fail("Mật khẩu cần ít nhất 6 ký tự");
      if (phone && !isPhone(phone)) return fail("Số điện thoại không hợp lệ");

      var users = getUsers();
      if (users.some(function (u) { return u.email === email; })) {
        return fail("Email này đã được đăng ký");
      }
      var user = {
        id: "U" + Date.now(),
        name: name,
        email: email,
        passwordHash: await hashPassword(password),
        phone: phone,
        addresses: [],
        createdAt: new Date().toISOString()
      };
      users.push(user);
      saveUsers(users);
      setSession(user, true);
      return { ok: true, message: "Đăng ký thành công", user: brief(user) };
    },

    login: async function (email, password, remember) {
      email = String(email || "").trim().toLowerCase();
      password = String(password || "");
      if (!email || !password) return fail("Vui lòng nhập email và mật khẩu");

      var user = getUsers().find(function (u) { return u.email === email; });
      var hash = await hashPassword(password);
      if (!user || user.passwordHash !== hash) return fail("Email hoặc mật khẩu không đúng");

      setSession(user, !!remember);
      return { ok: true, message: "Đăng nhập thành công", user: brief(user) };
    },

    logout: function () {
      localStorage.removeItem(USER_KEY);
      localStorage.removeItem(REMEMBER_KEY);
      notify();
    },

    // { id, name, email } hoặc null
    current: function () {
      return read(localStorage, USER_KEY, null);
    },

    // ---- Thêm cho trang Tài khoản ----
    getProfile: function () {
      var id = currentId();
      var user = getUsers().find(function (u) { return u.id === id; });
      return full(user);
    },

    updateProfile: function (data) {
      data = data || {};
      var name = String(data.name || "").trim();
      var phone = String(data.phone || "").trim();
      var res = mutateCurrent(function (u) {
        if (!name) return "Vui lòng nhập họ tên";
        if (phone && !isPhone(phone)) return "Số điện thoại không hợp lệ";
        u.name = name;
        u.phone = phone;
      });
      if (res.ok) { res.message = "Đã cập nhật thông tin"; notify(); }
      return res;
    },

    changePassword: async function (oldPw, newPw) {
      newPw = String(newPw || "");
      if (newPw.length < 6) return { ok: false, message: "Mật khẩu mới cần ít nhất 6 ký tự" };
      var id = currentId();
      var user = getUsers().find(function (u) { return u.id === id; });
      if (!user) return { ok: false, message: "Bạn chưa đăng nhập" };
      if (user.passwordHash !== (await hashPassword(String(oldPw || "")))) {
        return { ok: false, message: "Mật khẩu hiện tại không đúng" };
      }
      var newHash = await hashPassword(newPw);
      var res = mutateCurrent(function (u) { u.passwordHash = newHash; });
      if (res.ok) res.message = "Đã đổi mật khẩu";
      return res;
    },

    addAddress: function (addr) {
      addr = addr || {};
      var item = {
        id: "A" + Date.now(),
        fullName: String(addr.fullName || "").trim(),
        phone: String(addr.phone || "").trim(),
        province: String(addr.province || "").trim(),
        detail: String(addr.detail || "").trim()
      };
      var res = mutateCurrent(function (u) {
        if (!item.fullName || !item.province || !item.detail) return "Vui lòng nhập đủ thông tin địa chỉ";
        if (!isPhone(item.phone)) return "Số điện thoại không hợp lệ";
        if (!Array.isArray(u.addresses)) u.addresses = [];
        u.addresses.push(item);
      });
      if (res.ok) res.message = "Đã thêm địa chỉ";
      return res;
    },

    removeAddress: function (addressId) {
      var res = mutateCurrent(function (u) {
        u.addresses = (u.addresses || []).filter(function (a) { return a.id !== addressId; });
      });
      if (res.ok) res.message = "Đã xóa địa chỉ";
      return res;
    }
  };
})();
