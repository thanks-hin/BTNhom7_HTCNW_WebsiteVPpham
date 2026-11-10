(function () {
  "use strict";

  var STORAGE_KEY = "sv_orders";
  var MONEY_TOLERANCE = 0;

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function getOrders() {
    if (!window.Store || typeof window.Store.get !== "function") {
      throw new Error("Chưa nạp storage.js.");
    }

    var value = window.Store.get(STORAGE_KEY, []);

    return Array.isArray(value) ? value : [];
  }

  function saveOrders(orders) {
    if (!window.Store || typeof window.Store.set !== "function") {
      throw new Error("Chưa nạp storage.js.");
    }

    if (!window.Store.set(STORAGE_KEY, orders)) {
      throw new Error("Không thể lưu đơn hàng vào localStorage.");
    }
  }

  function getCurrentUser() {
    if (!window.Auth || typeof window.Auth.current !== "function") {
      throw new Error(
        "Chức năng xác thực chưa sẵn sàng. Vui lòng đăng nhập lại."
      );
    }

    var user = window.Auth.current();

    if (
      !user ||
      user.id === undefined ||
      user.id === null ||
      String(user.id).trim() === ""
    ) {
      throw new Error("Bạn cần đăng nhập để đặt hàng.");
    }

    return user;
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

  function isNonEmptyString(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function isValidMoney(value) {
    return (
      typeof value === "number" &&
      Number.isFinite(value) &&
      value >= 0
    );
  }

  function isSameMoney(actual, expected) {
    return (
      Number.isFinite(Number(actual)) &&
      Math.abs(Number(actual) - Number(expected)) <= MONEY_TOLERANCE
    );
  }

  function getRawCart() {
    if (!window.Cart || typeof window.Cart.get !== "function") {
      throw new Error(
        "Module Cart chưa sẵn sàng; không thể xác minh giỏ hàng."
      );
    }

    var items = window.Cart.get();

    if (!Array.isArray(items) || items.length === 0) {
      throw new Error("Giỏ hàng trống hoặc không hợp lệ.");
    }

    return items;
  }

  async function getAuthoritativeItems(payloadItems) {
    if (!window.Products || typeof window.Products.getById !== "function") {
      throw new Error(
        "Module Products chưa sẵn sàng; không thể xác minh giá sản phẩm."
      );
    }

    if (!Array.isArray(payloadItems) || payloadItems.length === 0) {
      throw new Error("Đơn hàng phải có ít nhất một sản phẩm.");
    }

    var cartItems = getRawCart();

    if (payloadItems.length !== cartItems.length) {
      throw new Error(
        "Chi tiết đơn hàng không khớp với giỏ hàng hiện tại."
      );
    }

    var authoritativeItems = [];

    for (var i = 0; i < cartItems.length; i++) {
      var cartItem = cartItems[i];
      var payloadItem = payloadItems[i];

      if (
        !cartItem ||
        !payloadItem ||
        typeof cartItem.id !== "string" ||
        !Number.isInteger(Number(cartItem.qty)) ||
        Number(cartItem.qty) <= 0
      ) {
        throw new Error("Dữ liệu giỏ hàng không hợp lệ.");
      }

      var cartColor =
        cartItem.color == null ? "" : String(cartItem.color);

      var payloadColor =
        payloadItem.color == null ? "" : String(payloadItem.color);

      if (
        payloadItem.id !== cartItem.id ||
        Number(payloadItem.qty) !== Number(cartItem.qty) ||
        payloadColor !== cartColor
      ) {
        throw new Error(
          "Chi tiết đơn hàng không khớp với giỏ hàng hiện tại."
        );
      }

      var product = await window.Products.getById(cartItem.id);

      if (!product || product.id !== cartItem.id) {
        throw new Error(
          "Không tìm thấy sản phẩm " + cartItem.id + " trong danh mục."
        );
      }

      var unitPrice =
        product.salePrice !== null &&
        product.salePrice !== undefined
          ? Number(product.salePrice)
          : Number(product.price);

      var qty = Number(cartItem.qty);
      var stock = Number(product.stock);

      if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
        throw new Error(
          "Giá sản phẩm " + cartItem.id + " không hợp lệ."
        );
      }

      if (!Number.isFinite(stock) || stock < qty) {
        throw new Error(
          "Sản phẩm " +
          (product.name || cartItem.id) +
          " không đủ tồn kho."
        );
      }

      var colors = Array.isArray(product.colors)
        ? product.colors
        : [];

      if (
        colors.length > 0 &&
        !colors.some(function (color) {
          return String(color) === cartColor;
        })
      ) {
        throw new Error(
          "Màu sắc của sản phẩm " +
          (product.name || cartItem.id) +
          " không còn hợp lệ."
        );
      }

      if (colors.length === 0 && cartColor !== "") {
        throw new Error(
          "Sản phẩm " +
          (product.name || cartItem.id) +
          " không hỗ trợ lựa chọn màu."
        );
      }

      authoritativeItems.push({
        id: product.id,
        name: String(product.name || ""),
        price: unitPrice,
        qty: qty,
        color: cartColor
      });
    }

    return authoritativeItems;
  }

  function calculateSubtotal(items) {
    return items.reduce(function (sum, item) {
      return sum + item.price * item.qty;
    }, 0);
  }

  function getAuthoritativeShippingFee(subtotal, shippingInfo) {
    var shippingData =
      window.SV_DATA && window.SV_DATA.shipping;

    if (!shippingData || !Array.isArray(shippingData.provinces)) {
      throw new Error("Chưa tải được bảng phí vận chuyển.");
    }

    if (
      !shippingInfo ||
      !isNonEmptyString(shippingInfo.province)
    ) {
      throw new Error(
        "Vui lòng chọn tỉnh/thành phố để tính phí vận chuyển."
      );
    }

    var province = shippingData.provinces.find(function (item) {
      return item && item.name === shippingInfo.province.trim();
    });

    if (!province) {
      throw new Error(
        "Chưa có phí vận chuyển cho tỉnh/thành phố đã chọn."
      );
    }

    var freeShippingFrom = Number(shippingData.freeShippingFrom);

    if (
      Number.isFinite(freeShippingFrom) &&
      freeShippingFrom >= 0 &&
      subtotal >= freeShippingFrom
    ) {
      return 0;
    }

    var fee = Number(province.fee);

    if (!Number.isFinite(fee) || fee < 0) {
      throw new Error("Phí vận chuyển cấu hình không hợp lệ.");
    }

    return fee;
  }

  function calculateAuthoritativeCoupon(couponCode, subtotal) {
    if (couponCode == null || couponCode === "") {
      return {
        code: null,
        discount: 0,
        freeShip: false
      };
    }

    if (!isNonEmptyString(couponCode)) {
      throw new Error("Mã giảm giá không hợp lệ.");
    }

    var coupons =
      window.SV_DATA && window.SV_DATA.coupons;

    if (!Array.isArray(coupons)) {
      throw new Error(
        "Chưa tải được danh sách mã giảm giá để xác minh đơn hàng."
      );
    }

    var code = couponCode.trim().toUpperCase();

    var coupon = coupons.find(function (item) {
      return (
        item &&
        String(item.code || "").trim().toUpperCase() === code
      );
    });

    if (!coupon || coupon.active === false) {
      throw new Error(
        "Mã giảm giá không hợp lệ hoặc đã ngừng hoạt động."
      );
    }

    if (coupon.expires) {
      var expiry = new Date(coupon.expires + "T23:59:59");

      if (
        Number.isNaN(expiry.getTime()) ||
        expiry.getTime() < Date.now()
      ) {
        throw new Error("Mã giảm giá đã hết hạn.");
      }
    }

    var minimum = Number(coupon.minOrder) || 0;

    if (subtotal < minimum) {
      throw new Error(
        "Đơn hàng chưa đạt giá trị tối thiểu để sử dụng mã giảm giá."
      );
    }

    if (coupon.type === "percent") {
      var percent = Number(coupon.value);

      if (
        !Number.isFinite(percent) ||
        percent < 0 ||
        percent > 100
      ) {
        throw new Error(
          "Cấu hình phần trăm giảm giá không hợp lệ."
        );
      }

      return {
        code: code,
        discount: Math.round(subtotal * percent / 100),
        freeShip: false
      };
    }

    if (coupon.type === "fixed") {
      var fixed = Number(coupon.value);

      if (!Number.isFinite(fixed) || fixed < 0) {
        throw new Error("Cấu hình giảm giá không hợp lệ.");
      }

      return {
        code: code,
        discount: Math.min(fixed, subtotal),
        freeShip: false
      };
    }

    if (coupon.type === "freeship") {
      return {
        code: code,
        discount: 0,
        freeShip: true
      };
    }

    throw new Error("Loại mã giảm giá không được hỗ trợ.");
  }

  function validateShippingInfo(shipping) {
    if (
      !shipping ||
      typeof shipping !== "object" ||
      Array.isArray(shipping)
    ) {
      throw new Error("Thông tin giao hàng chưa đầy đủ.");
    }

    [
      "fullName",
      "phone",
      "email",
      "province",
      "district",
      "ward"
    ].forEach(function (key) {
      if (!isNonEmptyString(shipping[key])) {
        throw new Error(
          "Thông tin giao hàng chưa đầy đủ: " + key + "."
        );
      }
    });

    if (!isNonEmptyString(shipping.detail || shipping.address)) {
      throw new Error("Vui lòng nhập địa chỉ chi tiết.");
    }

    return {
      fullName: shipping.fullName.trim(),
      phone: shipping.phone.trim(),
      email: shipping.email.trim(),
      province: shipping.province.trim(),
      district: shipping.district.trim(),
      ward: shipping.ward.trim(),
      detail: String(
        shipping.detail || shipping.address
      ).trim()
    };
  }

  function validatePaymentMethod(method) {
    if (!["cod", "bank", "ewallet"].includes(method)) {
      throw new Error("Phương thức thanh toán không hợp lệ.");
    }

    return method;
  }

  function validatePayloadShape(order) {
    if (
      !order ||
      typeof order !== "object" ||
      Array.isArray(order)
    ) {
      throw new Error("Dữ liệu đơn hàng không hợp lệ.");
    }

    var shipping = validateShippingInfo(
      order.shippingInfo || order.address
    );

    var paymentMethod = validatePaymentMethod(
      order.payment
    );

    [
      "subtotal",
      "shippingFee",
      "discount",
      "total"
    ].forEach(function (key) {
      if (!isValidMoney(order[key])) {
        throw new Error(
          "Giá trị " + key + " không hợp lệ."
        );
      }
    });

    if (
      order.couponCode != null &&
      !isNonEmptyString(order.couponCode)
    ) {
      throw new Error("Mã giảm giá không hợp lệ.");
    }

    if (order.note != null && typeof order.note !== "string") {
      throw new Error("Ghi chú đơn hàng không hợp lệ.");
    }

    return {
      shipping: shipping,
      payment: paymentMethod
    };
  }

  function validateMoneyAgainstSources(order, items, shippingInfo) {
    var subtotal = calculateSubtotal(items);

    var shippingFee = getAuthoritativeShippingFee(
      subtotal,
      shippingInfo
    );

    var coupon = calculateAuthoritativeCoupon(
      order.couponCode,
      subtotal
    );

    if (coupon.freeShip) {
      shippingFee = 0;
    }

    var total =
      subtotal +
      shippingFee -
      coupon.discount;

    if (!isSameMoney(order.subtotal, subtotal)) {
      throw new Error(
        "Tạm tính không khớp với giá sản phẩm trong danh mục."
      );
    }

    if (!isSameMoney(order.shippingFee, shippingFee)) {
      throw new Error(
        "Phí vận chuyển không khớp với tỉnh/thành và chính sách hiện tại."
      );
    }

    if (!isSameMoney(order.discount, coupon.discount)) {
      throw new Error(
        "Giá trị giảm giá không khớp với mã khuyến mãi."
      );
    }

    if (!isSameMoney(order.total, total) || total <= 0) {
      throw new Error(
        "Tổng tiền đơn hàng không hợp lệ hoặc không khớp dữ liệu gốc."
      );
    }

    return {
      subtotal: subtotal,
      shippingFee: shippingFee,
      discount: coupon.discount,
      couponCode: coupon.code,
      total: total
    };
  }

  async function create(order) {
    var checked = validatePayloadShape(order);
    var currentUser = getCurrentUser();

    if (
      order.userId != null &&
      String(order.userId) !== String(currentUser.id)
    ) {
      throw new Error(
        "Tài khoản không khớp với người tạo đơn hàng."
      );
    }

    var items = await getAuthoritativeItems(order.items);

    var money = validateMoneyAgainstSources(
      order,
      items,
      checked.shipping
    );

    var orders = getOrders();
    var now = new Date().toISOString();

    var newOrder = {
      id: generateOrderId(orders),
      userId: currentUser.id,

      items: clone(items),

      subtotal: money.subtotal,
      shippingFee: money.shippingFee,
      discount: money.discount,
      couponCode: money.couponCode,
      total: money.total,

      address: {
        fullName: checked.shipping.fullName,
        phone: checked.shipping.phone,
        email: checked.shipping.email,
        province: checked.shipping.province,
        detail: [
          checked.shipping.district,
          checked.shipping.ward,
          checked.shipping.detail
        ].filter(Boolean).join(", ")
      },

      shippingInfo: clone(checked.shipping),

      payment: checked.payment,

      shippingMethod: isNonEmptyString(order.shippingMethod)
        ? order.shippingMethod.trim()
        : "standard",

      note: typeof order.note === "string"
        ? order.note.trim()
        : "",

      status: "pending",
      createdAt: now
    };

    var latestCart = getRawCart();

    if (
      latestCart.length !== items.length ||
      !latestCart.every(function (cartItem, index) {
        var savedItem = items[index];

        return (
          cartItem &&
          savedItem &&
          cartItem.id === savedItem.id &&
          Number(cartItem.qty) === Number(savedItem.qty) &&
          String(cartItem.color == null ? "" : cartItem.color) ===
            savedItem.color
        );
      })
    ) {
      throw new Error(
        "Giỏ hàng đã thay đổi trong lúc xử lý. Vui lòng kiểm tra lại đơn hàng."
      );
    }

    var latestUser = getCurrentUser();

    if (String(latestUser.id) !== String(currentUser.id)) {
      throw new Error(
        "Phiên đăng nhập đã thay đổi. Vui lòng thử đặt hàng lại."
      );
    }

    orders.push(newOrder);
    saveOrders(orders);

    document.dispatchEvent(
      new CustomEvent("orders:changed")
    );

    return clone(newOrder);
  }

  function listByUser(userId) {
    if (
      userId === undefined ||
      userId === null ||
      String(userId).trim() === ""
    ) {
      return [];
    }

    return clone(
      getOrders()
        .filter(function (order) {
          return (
            order &&
            String(order.userId) === String(userId)
          );
        })
        .sort(function (a, b) {
          return (
            new Date(b.createdAt) -
            new Date(a.createdAt)
          );
        })
    );
  }

  function getById(id) {
    if (!isNonEmptyString(id)) {
      return null;
    }

    var order = getOrders().find(function (item) {
      return item && item.id === id;
    });

    return order ? clone(order) : null;
  }

  function getByIdForUser(id, userId) {
    if (
      !isNonEmptyString(id) ||
      userId === undefined ||
      userId === null ||
      String(userId).trim() === ""
    ) {
      return null;
    }

    var order = getOrders().find(function (item) {
      return (
        item &&
        item.id === id &&
        item.userId != null &&
        String(item.userId) === String(userId)
      );
    });

    return order ? clone(order) : null;
  }

  function updateStatus(id, status) {
    var allowed = [
      "pending",
      "confirmed",
      "shipping",
      "done",
      "cancelled"
    ];

    if (!isNonEmptyString(id) || !allowed.includes(status)) {
      return null;
    }

    var orders = getOrders();

    var index = orders.findIndex(function (order) {
      return order && order.id === id;
    });

    if (index < 0) {
      return null;
    }

    if (
      status === "cancelled" &&
      orders[index].status !== "pending"
    ) {
      return null;
    }

    orders[index].status = status;

    saveOrders(orders);

    document.dispatchEvent(
      new CustomEvent("orders:changed")
    );

    return clone(orders[index]);
  }

  window.SV = window.SV || {};

  window.SV.Orders = {
    create: create,
    listByUser: listByUser,
    getById: getById,
    getByIdForUser: getByIdForUser,
    updateStatus: updateStatus
  };

  window.Orders = window.SV.Orders;

})();
