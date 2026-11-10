document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  var DRAFT_KEY = "sv_checkout_draft";

  var fields = {
    fullName: document.getElementById("full-name"),
    phone: document.getElementById("phone"),
    email: document.getElementById("email"),
    province: document.getElementById("province"),
    district: document.getElementById("district"),
    ward: document.getElementById("ward"),
    address: document.getElementById("address")
  };

  var form = document.getElementById("checkout-form");
  var agreeTerms = document.getElementById("agree-terms");
  
  var couponInput = document.getElementById("coupon-code");
  var applyCouponButton = document.getElementById("apply-coupon");
  var couponFeedback = document.getElementById("coupon-feedback");

  var couponCodeFromUrl =
    new URLSearchParams(window.location.search)
      .get("coupon");

  var appliedCoupon =
    couponCodeFromUrl
      ? {
          code: couponCodeFromUrl
            .trim()
            .toUpperCase()
        }
      : null;

  if (appliedCoupon && couponInput) {
    couponInput.value = appliedCoupon.code;
  }

  var submitButton = document.getElementById("place-order");

  var isPlacingOrder = false;

  function money(value) {
    var amount = Number(value);

    if (!Number.isFinite(amount)) {
      amount = 0;
    }

    return typeof window.formatPrice === "function"
      ? window.formatPrice(amount)
      : Math.round(amount).toLocaleString("vi-VN") + "đ";
  }

  function message(text, type) {
    if (typeof window.showToast === "function") {
      window.showToast(text, type || "info");
    } else if (couponFeedback) {
      couponFeedback.textContent = text;
    }
  }

  function setError(input, text) {
    if (
      window.SV &&
      window.SV.validate &&
      typeof window.SV.validate.showFieldError === "function"
    ) {
      window.SV.validate.showFieldError(input, text);
      return;
    }

    if (input) {
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
    }
  }

  function clearError(input) {
    if (
      window.SV &&
      window.SV.validate &&
      typeof window.SV.validate.clearFieldError === "function"
    ) {
      window.SV.validate.clearFieldError(input);
      return;
    }

    if (input) {
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
    }
  }

  function validateField(input) {
    if (!input) {
      return true;
    }

    var value = String(input.value || "").trim();

    var validators =
      window.SV && window.SV.validate
        ? window.SV.validate
        : null;

    var error = "";

    if (!value) {
      error = "Vui lòng nhập hoặc chọn thông tin này.";
    } else if (
      input.id === "phone" &&
      validators &&
      !validators.isPhoneVN(value)
    ) {
      error =
        "Số điện thoại cần có 10 chữ số và bắt đầu bằng 03, 05, 07, 08 hoặc 09.";
    } else if (
      input.id === "email" &&
      validators &&
      !validators.isEmail(value)
    ) {
      error = "Email không hợp lệ.";
    } else if (
      input.id === "full-name" &&
      !/^\S+(\s+\S+)+$/.test(value)
    ) {
      error = "Họ và tên phải có ít nhất 2 từ.";
    }

    if (error) {
      setError(input, error);
      return false;
    }

    clearError(input);
    return true;
  }

  function validateForm() {
    var valid = Object.keys(fields).every(function (key) {
      return validateField(fields[key]);
    });

    if (agreeTerms && !agreeTerms.checked) {
      setError(
        agreeTerms,
        "Bạn cần đồng ý với điều khoản trước khi đặt hàng."
      );

      valid = false;
    } else if (agreeTerms) {
      clearError(agreeTerms);
    }

    if (!valid && form) {
      var first = form.querySelector(".is-invalid");

      if (first) {
        first.focus();
      }
    }

    return valid;
  }

  function getShippingInfo() {
    return {
      fullName: fields.fullName.value.trim(),
      phone: fields.phone.value.trim(),
      email: fields.email.value.trim(),
      province: fields.province.value.trim(),
      district: fields.district.value.trim(),
      ward: fields.ward.value.trim(),
      detail: fields.address.value.trim()
    };
  }

  function getRawCart() {
    if (
      window.Cart &&
      typeof window.Cart.get === "function"
    ) {
      return window.Cart.get();
    }

    if (
      window.Store &&
      typeof window.Store.get === "function"
    ) {
      return window.Store.get("sv_cart", []);
    }

    try {
      return JSON.parse(
        localStorage.getItem("sv_cart") || "[]"
      );
    } catch (error) {
      return [];
    }
  }

  async function buildCartSnapshot() {
    var raw = getRawCart();

    if (!Array.isArray(raw) || raw.length === 0) {
      return {
        items: [],
        subtotal: 0,
        valid: false
      };
    }

    if (
      !window.Products ||
      typeof window.Products.getById !== "function"
    ) {
      throw new Error(
        "Module Products chưa sẵn sàng; không thể xác minh giá sản phẩm."
      );
    }

    var items = [];

    for (var i = 0; i < raw.length; i++) {
      var row = raw[i];

      if (
        !row ||
        typeof row.id !== "string" ||
        !Number.isInteger(Number(row.qty)) ||
        Number(row.qty) <= 0
      ) {
        throw new Error("Dữ liệu giỏ hàng không hợp lệ.");
      }

      var product =
        await window.Products.getById(row.id);

      if (!product) {
        throw new Error(
          "Không tìm thấy sản phẩm " +
          row.id +
          " trong danh mục."
        );
      }

      var unitPrice =
        product.salePrice !== null &&
        product.salePrice !== undefined
          ? Number(product.salePrice)
          : Number(product.price);

      if (
        !Number.isFinite(unitPrice) ||
        unitPrice <= 0
      ) {
        throw new Error(
          "Giá sản phẩm " +
          row.id +
          " không hợp lệ."
        );
      }

      if (
        Number(product.stock) <
        Number(row.qty)
      ) {
        throw new Error(
          "Sản phẩm " +
          product.name +
          " không đủ tồn kho."
        );
      }

      items.push({
        id: product.id,
        name: product.name,
        price: unitPrice,
        qty: Number(row.qty),
        color:
          row.color == null
            ? ""
            : String(row.color)
      });
    }

    var subtotal = items.reduce(
      function (sum, item) {
        return sum + item.price * item.qty;
      },
      0
    );

    return {
      items: items,
      subtotal: subtotal,
      valid:
        items.length > 0 &&
        subtotal > 0
    };
  }

  function getShippingFee(subtotal, province) {
    var data =
      window.SV_DATA &&
      window.SV_DATA.shipping;

    if (
      !data ||
      !Array.isArray(data.provinces)
    ) {
      throw new Error(
        "Chưa tải được bảng phí vận chuyển."
      );
    }

    if (!province) {
      throw new Error(
        "Vui lòng chọn tỉnh/thành phố để tính phí vận chuyển."
      );
    }

    if (
      Number(subtotal) >=
      Number(data.freeShippingFrom || Infinity)
    ) {
      return 0;
    }

    var provinceInfo = data.provinces.find(
      function (item) {
        return item.name === province;
      }
    );

    if (!provinceInfo) {
      throw new Error(
        "Chưa có phí vận chuyển cho tỉnh/thành phố đã chọn."
      );
    }

    var fee = Number(provinceInfo.fee);

    if (
      !Number.isFinite(fee) ||
      fee < 0
    ) {
      throw new Error(
        "Phí vận chuyển không hợp lệ."
      );
    }

    return fee;
  }

  async function calculateSummary() {
    var cart = await buildCartSnapshot();

    if (!cart.items.length) {
      return {
        items: [],
        subtotal: 0,
        shippingFee: 0,
        discount: 0,
        total: 0,
        couponCode: null
      };
    }

    var province = fields.province.value.trim();

    var shippingFee = null;

    if (province) {
      shippingFee = getShippingFee(
        cart.subtotal,
        province
      );
    }

    var discount = 0;

    if (appliedCoupon) {
      if (
        !window.Coupons ||
        typeof window.Coupons.apply !== "function"
      ) {
        throw new Error(
          "Chức năng kiểm tra mã giảm giá chưa sẵn sàng."
        );
      }

      var couponResult =
        await window.Coupons.apply(
          appliedCoupon.code,
          cart.subtotal
        );

      if (
        !couponResult ||
        !couponResult.valid
      ) {
        appliedCoupon = null;

        throw new Error(
          couponResult &&
          couponResult.message
            ? couponResult.message
            : "Mã giảm giá không còn hợp lệ."
        );
      }

      appliedCoupon.discount =
        Number(couponResult.discount) || 0;

      appliedCoupon.freeShip =
        Boolean(couponResult.freeShip);

      discount =
        appliedCoupon.discount;
    }

    if (
      appliedCoupon &&
      appliedCoupon.freeShip
    ) {
      shippingFee = 0;
    }

    if (discount > cart.subtotal) {
      discount = cart.subtotal;
    }

    var total = null;

    if (shippingFee !== null) {
      total =
        cart.subtotal +
        shippingFee -
        discount;
    }

    return {
      items: cart.items,
      subtotal: cart.subtotal,
      shippingFee: shippingFee,
      discount: discount,
      total: total,
      couponCode: appliedCoupon
        ? appliedCoupon.code
        : null
    };
  }

  function renderSummary(summary) {
    var itemsElement =
      document.getElementById("checkout-items");

    var subtotalElement =
      document.getElementById("checkout-subtotal");

    var shippingElement =
      document.getElementById("checkout-shipping");

    var shippingHintElement =
      document.getElementById("checkout-shipping-hint");

    var discountElement =
      document.getElementById("checkout-discount");

    var totalElement =
      document.getElementById("checkout-total");

    if (itemsElement) {
      itemsElement.replaceChildren();

      if (!summary.items.length) {
        var empty =
          document.createElement("p");

        empty.className =
          "text-secondary mb-0";

        empty.textContent =
          "Giỏ hàng đang trống.";

        itemsElement.appendChild(empty);
      } else {
        summary.items.forEach(
          function (item) {
            var row =
              document.createElement("div");

            row.className =
              "d-flex justify-content-between gap-3 small mb-2";

            var label =
              document.createElement("span");

            label.textContent =
              item.name +
              (
                item.color
                  ? " (" + item.color + ")"
                  : ""
              ) +
              " × " +
              item.qty;

            var price =
              document.createElement("strong");

            price.textContent =
              money(
                item.price *
                item.qty
              );

            row.append(label, price);
            itemsElement.appendChild(row);
          }
        );
      }
    }

    if (subtotalElement) {
      subtotalElement.textContent =
        money(summary.subtotal);
    }

    if (shippingElement) {
      shippingElement.textContent =
        summary.shippingFee === null
          ? "Chưa tính"
          : money(summary.shippingFee);
    }

    if (shippingHintElement) {
      var needsShippingLocation =
        summary.shippingFee === null;

      shippingHintElement.hidden =
        !needsShippingLocation;

      shippingHintElement.textContent = needsShippingLocation
        ? "Chọn tỉnh/thành để tính phí vận chuyển và tổng tiền."
        : "";
    }

    if (discountElement) {
      discountElement.textContent =
        "-" + money(summary.discount);
    }

    if (totalElement) {
      totalElement.textContent =
        summary.total === null
          ? "Chưa tính"
          : money(summary.total);
    }
  }

  async function refreshSummary() {
    try {
      var summary =
        await calculateSummary();

      renderSummary(summary);

      return summary;
    } catch (error) {
      renderSummary({
        items: [],
        subtotal: 0,
        shippingFee: 0,
        discount: 0,
        total: 0
      });

      if (couponFeedback) {
        couponFeedback.textContent =
          error.message;
      }

      return null;
    }
  }

  function restoreDraft() {
    try {
      var draft = JSON.parse(
        localStorage.getItem(DRAFT_KEY) ||
        "null"
      );

      if (
        !draft ||
        typeof draft !== "object"
      ) {
        return;
      }

      Object.keys(fields).forEach(
        function (key) {
          if (
            typeof draft[key] === "string"
          ) {
            fields[key].value =
              draft[key];
          }
        }
      );
    } catch (error) {
      console.warn(
        "Không thể khôi phục bản nháp:",
        error
      );
    }
  }

  Object.keys(fields).forEach(
    function (key) {
      var input = fields[key];

      if (!input) {
        return;
      }

      input.addEventListener(
        "blur",
        function () {
          validateField(input);
        }
      );

      input.addEventListener(
        "input",
        function () {
          if (
            input.classList.contains(
              "is-invalid"
            )
          ) {
            validateField(input);
          }
        }
      );

      input.addEventListener(
        "change",
        function () {
          if (
            input.classList.contains(
              "is-invalid"
            )
          ) {
            validateField(input);
          }

          refreshSummary();
        }
      );
    }
  );

  if (agreeTerms) {
    agreeTerms.addEventListener(
      "change",
      function () {
        if (agreeTerms.checked) {
          clearError(agreeTerms);
        }
      }
    );
  }

  if (applyCouponButton) {
    applyCouponButton.addEventListener(
      "click",
      async function () {
        var code =
          couponInput
            ? couponInput.value.trim()
            : "";

        var summary =
          await refreshSummary();

        if (!summary || !code) {
          if (couponFeedback) {
            couponFeedback.textContent =
              "Vui lòng nhập mã giảm giá và kiểm tra giỏ hàng.";
          }

          return;
        }

        if (
          !window.Coupons ||
          typeof window.Coupons.apply !== "function"
        ) {
          if (couponFeedback) {
            couponFeedback.textContent =
              "Chức năng mã giảm giá chưa sẵn sàng.";
          }

          return;
        }

        var result =
          await window.Coupons.apply(
            code,
            summary.subtotal
          );

        if (
          !result ||
          !result.valid
        ) {
          appliedCoupon = null;

          if (couponFeedback) {
            couponFeedback.textContent =
              result &&
              result.message
                ? result.message
                : "Mã giảm giá không hợp lệ.";
          }
        } else {
          appliedCoupon = {
            code: code.toUpperCase(),
            discount:
              Number(result.discount) || 0,
            freeShip:
              Boolean(result.freeShip)
          };

          if (couponFeedback) {
            couponFeedback.textContent =
              result.message ||
              "Đã áp dụng mã giảm giá.";
          }
        }

        await refreshSummary();
      }
    );
  }

  var saveButton =
    document.getElementById(
      "save-shipping"
    );

  if (saveButton) {
    saveButton.addEventListener(
      "click",
      function () {
        if (!validateForm()) {
          return message(
            "Vui lòng kiểm tra lại thông tin giao hàng.",
            "error"
          );
        }

        localStorage.setItem(
          DRAFT_KEY,
          JSON.stringify(
            getShippingInfo()
          )
        );

        message(
          "Đã lưu thông tin giao hàng.",
          "success"
        );
      }
    );
  }

  if (form) {
    form.addEventListener(
      "submit",
      async function (event) {
        event.preventDefault();

        if (isPlacingOrder) {
          return;
        }

        if (!validateForm()) {
          return message(
            "Vui lòng kiểm tra lại thông tin giao hàng.",
            "error"
          );
        }

        if (
          !agreeTerms ||
          !agreeTerms.checked
        ) {
          return message(
            "Bạn cần đồng ý với điều khoản mua hàng.",
            "error"
          );
        }

        if (
          !window.SV ||
          !window.SV.Orders ||
          typeof window.SV.Orders.create !==
            "function"
        ) {
          return message(
            "Chức năng tạo đơn hàng chưa sẵn sàng.",
            "error"
          );
        }

        isPlacingOrder = true;

        if (submitButton) {
          submitButton.disabled = true;
          submitButton.setAttribute(
            "aria-busy",
            "true"
          );
        }

        try {
          var summary =
            await calculateSummary();

          renderSummary(summary);

          if (
            !summary ||
            !Array.isArray(summary.items) ||
            summary.items.length === 0
          ) {
            throw new Error(
              "Giỏ hàng trống hoặc không hợp lệ."
            );
          }

          if (
            !Number.isFinite(
              Number(summary.subtotal)
            ) ||
            Number(summary.subtotal) <= 0 ||
            !Number.isFinite(
              Number(summary.shippingFee)
            ) ||
            Number(summary.shippingFee) < 0 ||
            !Number.isFinite(
              Number(summary.discount)
            ) ||
            Number(summary.discount) < 0 ||
            !Number.isFinite(
              Number(summary.total)
            ) ||
            Number(summary.total) <= 0
          ) {
            throw new Error(
              "Thông tin tổng tiền không hợp lệ."
            );
          }

          var currentUser =
            window.Auth &&
            typeof window.Auth.current === "function"
              ? window.Auth.current()
              : null;

          if (
            !currentUser ||
            !currentUser.id
          ) {
            throw new Error(
              "Bạn cần đăng nhập để đặt hàng."
            );
          }

          var shippingInfo =
            getShippingInfo();

          var paymentMethod =
            document.querySelector(
              'input[name="payment"]:checked'
            );

          var shippingMethod =
            document.querySelector(
              'input[name="shippingMethod"]:checked'
            );

          var order = {
            userId: currentUser.id,

            items: summary.items,
            subtotal: Number(summary.subtotal),
            shippingFee: Number(summary.shippingFee),
            discount: Number(summary.discount),
            total: Number(summary.total),
            couponCode: summary.couponCode,

            shippingInfo: shippingInfo,
            address: shippingInfo,

            payment:
              paymentMethod
                ? paymentMethod.value
                : "cod",


            shippingMethod:
              shippingMethod
                ? shippingMethod.value
                : "standard",

            note:
              (
                document.getElementById(
                  "order-note"
                ) || {}
              ).value || ""
          };

          var created = await window.SV.Orders.create(order);

          if (
            !created ||
            !created.id
          ) {
            throw new Error(
              "Không thể lưu đơn hàng."
            );
          }

          localStorage.removeItem(
            DRAFT_KEY
          );

          if (
            window.Cart &&
            typeof window.Cart.clear ===
              "function"
          ) {
            window.Cart.clear();
          }

          window.location.href =
            new URL(
              "order-success.html?orderId=" +
              encodeURIComponent(
                created.id
              ),
              window.location.href
            ).href;

        } catch (error) {
          console.error(
            "Checkout:",
            error
          );

          message(
            error.message ||
              "Đã xảy ra lỗi khi đặt hàng.",
            "error"
          );
        } finally {
          isPlacingOrder = false;

          if (submitButton) {
            submitButton.disabled = false;
            submitButton.removeAttribute(
              "aria-busy"
            );
          }
        }
      }
    );
  }

  document.addEventListener(
    "cart:changed",
    refreshSummary
  );

  restoreDraft();
  refreshSummary();
});
