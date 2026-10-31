(function () {
  "use strict";

  var KEY = "sv_wishlist";

  // Đọc danh sách từ localStorage; lỗi hoặc dữ liệu hỏng thì trả về mảng rỗng
  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      var data = raw ? JSON.parse(raw) : [];
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  }

  // Ghi danh sách vào localStorage
  function write(arr) {
    try {
      localStorage.setItem(KEY, JSON.stringify(arr));
    } catch (e) {
      console.warn("Wishlist: không lưu được", e);
    }
  }

  // Phát sự kiện để header/trang khác cập nhật.
  // Dùng emit của nhóm nếu có, không thì tự phát CustomEvent.
  function notify() {
    if (typeof window.emit === "function") {
      window.emit("wishlist:changed");
    } else {
      document.dispatchEvent(new CustomEvent("wishlist:changed"));
    }
  }

  window.Wishlist = {
    // Có trong danh sách thì xóa (trả false), chưa có thì thêm (trả true)
    toggle: function (id) {
      var arr = read();
      var i = arr.indexOf(id);
      var added;
      if (i === -1) {
        arr.push(id);
        added = true;
      } else {
        arr.splice(i, 1);
        added = false;
      }
      write(arr);
      notify();
      return added;
    },

    has: function (id) {
      return read().indexOf(id) !== -1;
    },

    list: function () {
      return read();
    },

    count: function () {
      return read().length;
    }
  };
})();