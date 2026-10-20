
document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const DRAFT_KEY = "sv_checkout_draft";

    const fields = {
        "full-name": document.getElementById("full-name"),
        phone: document.getElementById("phone"),
        email: document.getElementById("email"),
        province: document.getElementById("province"),
        district: document.getElementById("district"),
        ward: document.getElementById("ward"),
        address: document.getElementById("address")
    };

    const saveButton = document.getElementById("save-shipping");
    const form = document.getElementById("checkout-form");
    const agreeTerms = document.getElementById("agree-terms");
    const couponInput = document.getElementById("coupon-code");

    function showMessage(message, type) {
        if (typeof window.showToast === "function") {
            window.showToast(message, type || "info");
        } else {
            const feedback = document.getElementById("coupon-feedback");
            if (feedback) {
                feedback.textContent = message;
            }
        }
    }

    function validateField(input) {
        if (!input) return true;

        const validators = window.SV && window.SV.validate;
        const value = input.value.trim();
        let message = "";

        if (!validators || typeof validators.isRequired !== "function") {
            message = "Chức năng kiểm tra dữ liệu chưa sẵn sàng.";
        } else if (!validators.isRequired(value)) {
            message = "Vui lòng nhập hoặc chọn thông tin này.";
        } else if (
            input.id === "phone" &&
            typeof validators.isPhoneVN === "function" &&
            !validators.isPhoneVN(value)
        ) {
            message = "Số điện thoại không hợp lệ.";
        } else if (
            input.id === "email" &&
            typeof validators.isEmail === "function" &&
            !validators.isEmail(value)
        ) {
            message = "Email không hợp lệ.";
        } else if (
            input.id === "full-name" &&
            value.split(/\s+/).length < 2
        ) {
            message = "Họ và tên phải có ít nhất 2 từ.";
        }

        if (message) {
            if (validators && typeof validators.showFieldError === "function") {
                validators.showFieldError(input, message);
            } else {
                input.classList.add("is-invalid");
                const feedback = input.parentElement.querySelector(".invalid-feedback");
                if (feedback) feedback.textContent = message;
            }
            return false;
        }

        if (validators && typeof validators.clearFieldError === "function") {
            validators.clearFieldError(input);
        } else {
            input.classList.remove("is-invalid");
        }

        return true;
    }

    function getShippingInfo() {
        const shippingInfo = {};

        Object.entries(fields).forEach(function ([key, input]) {
            if (input) shippingInfo[key] = input.value.trim();
        });

        return shippingInfo;
    }

    function restoreDraft() {
        try {
            const savedDraft = localStorage.getItem(DRAFT_KEY);
            if (!savedDraft) return;

            const shippingInfo = JSON.parse(savedDraft);
            if (!shippingInfo || typeof shippingInfo !== "object" || Array.isArray(shippingInfo)) {
                return;
            }

            Object.entries(fields).forEach(function ([key, input]) {
                if (input && typeof shippingInfo[key] === "string") {
                    input.value = shippingInfo[key];
                }
            });
        } catch (error) {
            console.error("Không thể khôi phục bản nháp:", error);
        }
    }

    function getCartItems() {
        const cart = window.Cart;

        if (cart) {
            if (typeof cart.getItems === "function") return cart.getItems();
            if (typeof cart.getCart === "function") return cart.getCart();
            if (typeof cart.get === "function") return cart.get();
            if (Array.isArray(cart.items)) return cart.items;
        }

        const keys = ["sv_cart", "cart", "shopping_cart"];

        for (const key of keys) {
            try {
                const value = JSON.parse(localStorage.getItem(key) || "null");
                if (Array.isArray(value)) return value;
                if (value && Array.isArray(value.items)) return value.items;
            } catch (error) {
                console.error("Không thể đọc giỏ hàng:", error);
            }
        }

        return null;
    }

    function getCouponCode() {
        return couponInput ? couponInput.value.trim() : "";
    }

    function validateForm() {
        let valid = true;

        Object.values(fields).forEach(function (input) {
            if (!validateField(input)) valid = false;
        });

        if (agreeTerms && !agreeTerms.checked) {
            agreeTerms.classList.add("is-invalid");
            valid = false;
        } else if (agreeTerms) {
            agreeTerms.classList.remove("is-invalid");
        }

        if (!valid) {
            const firstInvalid = form.querySelector(".is-invalid");
            if (firstInvalid) firstInvalid.focus();
        }

        return valid;
    }

    restoreDraft();

    Object.values(fields).forEach(function (input) {
        if (!input) return;

        input.addEventListener("blur", function () {
            validateField(input);
        });

        input.addEventListener("input", function () {
            if (input.classList.contains("is-invalid")) validateField(input);
        });

        input.addEventListener("change", function () {
            if (input.classList.contains("is-invalid")) validateField(input);
        });
    });

    if (agreeTerms) {
        agreeTerms.addEventListener("change", function () {
            if (agreeTerms.checked) agreeTerms.classList.remove("is-invalid");
        });
    }

    if (saveButton) {
        saveButton.addEventListener("click", function () {
            if (!validateForm()) {
                showMessage("Vui lòng kiểm tra lại thông tin giao hàng.", "error");
                return;
            }

            try {
                localStorage.setItem(DRAFT_KEY, JSON.stringify(getShippingInfo()));
                showMessage("Đã lưu thông tin giao hàng!", "success");
            } catch (error) {
                console.error("Không thể lưu bản nháp:", error);
                showMessage("Không thể lưu thông tin. Vui lòng thử lại.", "error");
            }
        });
    }

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!validateForm()) {
                showMessage("Vui lòng kiểm tra lại thông tin giao hàng.", "error");
                return;
            }

            const ordersApi = window.SV && window.SV.Orders;
            if (!ordersApi || typeof ordersApi.create !== "function") {
                showMessage("Chức năng tạo đơn hàng chưa sẵn sàng.", "error");
                return;
            }

            const cartItems = getCartItems();
            if (!Array.isArray(cartItems) || cartItems.length === 0) {
                showMessage("Không tìm thấy sản phẩm trong giỏ hàng.", "error");
                return;
            }

            const submitButton = document.getElementById("place-order");
            if (submitButton) submitButton.disabled = true;

            try {
                const order = {
                    shippingInfo: getShippingInfo(),
                    items: cartItems,
                    couponCode: getCouponCode()
                };

                const createdOrder = ordersApi.create(order);

                if (!createdOrder || !createdOrder.id) {
                    showMessage("Không thể tạo đơn hàng. Vui lòng thử lại.", "error");
                    return;
                }

                localStorage.removeItem(DRAFT_KEY);
                showMessage("Đặt hàng thành công!", "success");

                const destination = new URL("order-success.html", window.location.href);
                destination.searchParams.set("orderId", createdOrder.id);
                window.location.href = destination.href;
            } catch (error) {
                console.error("Không thể tạo đơn hàng:", error);
                showMessage("Đã xảy ra lỗi khi đặt hàng. Vui lòng thử lại.", "error");
            } finally {
                if (submitButton) submitButton.disabled = false;
            }
        });
    }
});
