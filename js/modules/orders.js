/*
==========================================================================
 orders.js
 Chức năng: Quản lý đơn hàng
 Lưu trữ: sv_orders
 Phụ thuộc: storage.js, auth.js
==========================================================================
*/

(function () {
  "use strict";

  var STORAGE_KEY = "sv_orders";

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function getOrders() {
    if (!window.Store) {
      throw new Error("Chưa nạp storage.js.");
    }

    var value = window.Store.get(STORAGE_KEY, []);

    return Array.isArray(value) ? value : [];
  }

  function generateOrderId(orders) {
    var now = new Date();

    var prefix =
      "DH-" +
      now.getFullYear() +
      String(now.getMonth() + 1).padStart(2, "0") +
      String(now.getDate()).padStart(2, "0") +
      "-";

    var max = orders.reduce(function (result, order) {
      if (
        !order ||
        typeof order.id !== "string" ||
        !order.id.startsWith(prefix)
      ) {
        return result;
      }

      var number = Number(order.id.slice(prefix.length));

      return Number.isInteger(number)
        ? Math.max(result, number)
        : result;
    }, 0);

    return prefix + String(max + 1).padStart(3, "0");
  }

  function validMoney(value) {
    return (
      typeof value === "number" &&
      Number.isFinite(value) &&
      value >= 0
    );
  }

  function validateOrder(order) {
    if (
      !order ||
      typeof order !== "object" ||
      Array.isArray(order)
    ) {
      throw new Error("Dữ liệu đơn hàng không hợp lệ.");
    }

    // 1. Kiểm tra danh sách sản phẩm.
    if (
      !Array.isArray(order.items) ||
      order.items.length === 0
    ) {
      throw new Error(
        "Đơn hàng phải có ít nhất một sản phẩm."
      );
    }

    order.items.forEach(function (item) {
      if (
        !item ||
        typeof item.id !== "string" ||
        !item.id.trim() ||
        typeof item.name !== "string" ||
        !item.name.trim() ||
        !validMoney(item.price) ||
        item.price <= 0 ||
        !Number.isInteger(item.qty) ||
        item.qty <= 0
      ) {
        throw new Error(
          "Thông tin sản phẩm trong đơn hàng không hợp lệ."
        );
      }
    });

    // 2. Kiểm tra thông tin giao hàng.
    var shipping = order.shippingInfo || order.address;

    if (
      !shipping ||
      typeof shipping !== "object" ||
      !["fullName", "phone", "email", "province"].every(
        function (key) {
          return (
            typeof shipping[key] === "string" &&
            shipping[key].trim()
          );
        }
      ) ||
      !(shipping.detail || shipping.address)
    ) {
      throw new Error(
        "Thông tin giao hàng chưa đầy đủ."
      );
    }

    // 3. Kiểm tra phương thức thanh toán.
    var paymentMethod =
      order.paymentMethod || order.payment;

    if (
      !["cod", "bank", "wallet", "ewallet"].includes(
        paymentMethod
      )
    ) {
      throw new Error(
        "Phương thức thanh toán không hợp lệ."
      );
    }

    // 4. Kiểm tra các trường tiền.
    [
      "subtotal",
      "shippingFee",
      "discount",
      "total"
    ].forEach(function (key) {
      if (!validMoney(order[key])) {
        throw new Error(
          "Giá trị " + key + " không hợp lệ."
        );
      }
    });

    // 5. Đối chiếu tiền hàng với chi tiết sản phẩm.
    var itemSubtotal = order.items.reduce(
      function (sum, item) {
        return sum + item.price * item.qty;
      },
      0
    );

    if (itemSubtotal !== order.subtotal) {
      throw new Error(
        "Tạm tính không khớp với chi tiết sản phẩm."
      );
    }

    // 6. Kiểm tra giảm giá.
    if (order.discount > order.subtotal) {
      throw new Error(
        "Giảm giá không được vượt quá tiền hàng."
      );
    }

    // 7. Kiểm tra tổng thanh toán.
    var expectedTotal =
      order.subtotal +
      order.shippingFee -
      order.discount;

    if (
      order.total !== expectedTotal ||
      order.total <= 0
    ) {
      throw new Error(
        "Tổng tiền đơn hàng không hợp lệ."
      );
    }

    // 8. Kiểm tra mã giảm giá.
    if (
      order.couponCode != null &&
      (
        typeof order.couponCode !== "string" ||
        !order.couponCode.trim()
      )
    ) {
      throw new Error(
        "Mã giảm giá không hợp lệ."
      );
    }

    return {
      shipping: shipping,
      paymentMethod: paymentMethod
    };
  }

  // Tạo và lưu đơn hàng.
  function create(order) {
    var normalized = clone(order);

    var checked = validateOrder(normalized);

    var orders = getOrders();

    var user =
      window.Auth &&
      typeof window.Auth.current === "function"
        ? window.Auth.current()
        : null;

    var payment =
      checked.paymentMethod === "wallet"
        ? "ewallet"
        : checked.paymentMethod;

    var shippingInfo = clone(checked.shipping);

    // Cấu trúc đơn hàng thống nhất.
    var newOrder = {
      id: generateOrderId(orders),

      userId:
        normalized.userId !== undefined
          ? normalized.userId
          : (user && user.id || null),

      items: clone(normalized.items),

      subtotal: normalized.subtotal,
      shippingFee: normalized.shippingFee,
      discount: normalized.discount,
      couponCode: normalized.couponCode || null,
      total: normalized.total,

      // Giữ address theo tài liệu kỹ thuật của nhóm.
      address: {
        fullName: shippingInfo.fullName,
        phone: shippingInfo.phone,
        email: shippingInfo.email,
        province: shippingInfo.province,
        detail: [
          shippingInfo.district,
          shippingInfo.ward,
          shippingInfo.detail || shippingInfo.address
        ].filter(Boolean).join(", ")
      },

      // Bổ sung shippingInfo theo comment của lead.
      shippingInfo: shippingInfo,

      payment: payment,
      paymentMethod: checked.paymentMethod,

      shippingMethod:
        normalized.shippingMethod || "standard",

      note:
        typeof normalized.note === "string"
          ? normalized.note
          : "",

      status: "pending",
      createdAt: new Date().toISOString()
    };

    orders.push(newOrder);

    if (!window.Store.set(STORAGE_KEY, orders)) {
      throw new Error(
        "Không thể lưu đơn hàng vào localStorage."
      );
    }

    document.dispatchEvent(
      new CustomEvent("orders:changed")
    );

    return clone(newOrder);
  }

  // Lấy danh sách đơn hàng theo người dùng.
  function listByUser(userId) {
    if (userId == null) {
      return [];
    }

    return clone(
      getOrders()
        .filter(function (order) {
          return order.userId === userId;
        })
        .sort(function (a, b) {
          return (
            new Date(b.createdAt) -
            new Date(a.createdAt)
          );
        })
    );
  }

  // Tìm đơn hàng theo ID.
  function getById(id) {
    if (!id) return null;

    var order = getOrders().find(function (item) {
      return item && item.id === id;
    });

    return order ? clone(order) : null;
  }

  // Cập nhật trạng thái đơn hàng.
  function updateStatus(id, status) {
    var allowed = [
      "pending",
      "confirmed",
      "shipping",
      "done",
      "cancelled"
    ];

    if (!id || !allowed.includes(status)) {
      return null;
    }

    var orders = getOrders();

    var index = orders.findIndex(function (order) {
      return order.id === id;
    });

    if (index < 0) {
      return null;
    }

    orders[index].status = status;

    if (!window.Store.set(STORAGE_KEY, orders)) {
      return null;
    }

    document.dispatchEvent(
      new CustomEvent("orders:changed")
    );

    return clone(orders[index]);
  }

  // Công khai API.
  window.SV = window.SV || {};

  window.SV.Orders = {
    create: create,
    listByUser: listByUser,
    getById: getById,
    updateStatus: updateStatus
  };

  // Alias tương thích với code cũ.
  window.Orders = window.SV.Orders;

})();