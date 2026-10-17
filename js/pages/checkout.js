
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

    // Kiểm tra một trường bằng các hàm dùng chung.
    function validateField(input) {
        if (!input) return true;

        const value = input.value.trim();
        let message = "";

        if (!isRequired(value)) {
            message = "Vui lòng nhập hoặc chọn thông tin này.";
        } else if (
            input.id === "phone" &&
            !isPhoneVN(value)
        ) {
            message = "Số điện thoại không hợp lệ.";
        } else if (
            input.id === "email" &&
            !isEmail(value)
        ) {
            message = "Email không hợp lệ.";
        } else if (
            input.id === "full-name" &&
            value.split(/\s+/).length < 2
        ) {
            message = "Họ và tên phải có ít nhất 2 từ.";
        }

        if (message) {
            showFieldError(input, message);
            return false;
        }

        clearFieldError(input);
        return true;
    }

    // Lấy thông tin giao hàng từ form.
    function getShippingInfo() {
        const shippingInfo = {};

        Object.entries(fields).forEach(function ([key, input]) {
            if (input) {
                shippingInfo[key] = input.value.trim();
            }
        });

        return shippingInfo;
    }

    // Khôi phục bản nháp đã lưu khi mở lại trang.
    function restoreDraft() {
        try {
            const savedDraft = localStorage.getItem(DRAFT_KEY);

            if (!savedDraft) return;

            const shippingInfo = JSON.parse(savedDraft);

            if (
                !shippingInfo ||
                typeof shippingInfo !== "object" ||
                Array.isArray(shippingInfo)
            ) {
                return;
            }

            Object.entries(fields).forEach(function ([key, input]) {
                if (
                    input &&
                    typeof shippingInfo[key] === "string"
                ) {
                    input.value = shippingInfo[key];
                }
            });
        } catch (error) {
            console.error("Không thể khôi phục bản nháp:", error);
        }
    }

    // Khôi phục dữ liệu trước khi người dùng thao tác.
    restoreDraft();

    // Kiểm tra khi rời ô nhập hoặc sửa trường đang có lỗi.
    Object.values(fields).forEach(function (input) {
        if (!input) return;

        input.addEventListener("blur", function () {
            validateField(input);
        });

        input.addEventListener("input", function () {
            if (input.classList.contains("is-invalid")) {
                validateField(input);
            }
        });

        input.addEventListener("change", function () {
            if (input.classList.contains("is-invalid")) {
                validateField(input);
            }
        });
    });

    // Kiểm tra và lưu thông tin giao hàng.
    if (saveButton) {
        saveButton.addEventListener("click", function () {
            let isValid = true;

            Object.values(fields).forEach(function (input) {
                if (!validateField(input)) {
                    isValid = false;
                }
            });

            if (!isValid) {
                const firstInvalid = Object.values(fields).find(
                    function (input) {
                        return input &&
                            input.classList.contains("is-invalid");
                    }
                );

                if (firstInvalid) {
                    firstInvalid.focus();
                }

                return;
            }

            try {
                localStorage.setItem(
                    DRAFT_KEY,
                    JSON.stringify(getShippingInfo())
                );

                alert("Đã lưu thông tin giao hàng!");
            } catch (error) {
                console.error("Không thể lưu bản nháp:", error);
                alert("Không thể lưu thông tin. Vui lòng thử lại.");
            }
        });
    }


});
