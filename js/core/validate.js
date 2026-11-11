window.SV = window.SV || {};
window.SV.validate = window.SV.validate || {};

(function () {
  "use strict";

  /**
   * Lấy phần tử feedback dựa trên ID của field.
   * Ví dụ:
   * phone -> #phone-feedback
   * province -> #province-feedback
   */
  function getFeedbackElement(input) {
    if (!input || !input.id) return null;

    return document.getElementById(input.id + "-feedback");
  }

  /**
   * Hiển thị lỗi cho một field.
   */
  function showFieldError(input, message) {
    if (!input) return;

    input.classList.add("is-invalid");
    input.classList.remove("is-valid");

    var feedback = getFeedbackElement(input);

    if (feedback) {
      feedback.textContent = message || "";
      feedback.style.display = "block";
    }
  }

  /**
   * Xóa lỗi của một field.
   */
  function clearFieldError(input) {
    if (!input) return;

    input.classList.remove("is-invalid");

    var feedback = getFeedbackElement(input);

    if (feedback) {
      feedback.textContent = "";
      feedback.style.display = "";
    }
  }

  /**
   * Hiển thị trạng thái hợp lệ.
   */
  function showFieldSuccess(input) {
    if (!input) return;

    input.classList.remove("is-invalid");
    input.classList.add("is-valid");

    var feedback = getFeedbackElement(input);

    if (feedback) {
      feedback.textContent = "";
      feedback.style.display = "";
    }
  }

  /**
   * Kiểm tra bắt buộc.
   */
  function isRequired(value) {
    return String(value || "").trim().length > 0;
  }

  /**
   * Kiểm tra họ tên có ít nhất hai từ.
   */
  function isFullName(value) {
    return /^\S+(\s+\S+)+$/.test(String(value || ""));
  }

  /**
   * Kiểm tra mật khẩu có ít nhất sáu ký tự.
   */
  function isPassword(value) {
    return /^.{6,}$/.test(String(value || ""));
  }

  /**
   * Chỉ cho phép chuyển hướng tới trang HTML nội bộ.
   */
  function isSafeRedirect(value) {
    return /^[a-z0-9-]+\.html(\?[^\s]*)?$/i.test(String(value || ""));
  }

  /**
   * Kiểm tra email.
   */
  function isEmail(value) {
    var email = String(value || "").trim();

    return /^[^\s@#!%$]+@[a-z]+(\.[a-z]+)+$/.test(email);
  }

  /**
   * Kiểm tra số điện thoại Việt Nam.
   */
  function isPhoneVN(value) {
    var phone = String(value || "")
      .trim()
      .replace(/[\s.-]/g, "");

    return /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(phone);
  }

  /**
   * Kiểm tra checkbox đã được chọn.
   */
  function isChecked(input) {
    return !!(input && input.checked);
  }

  /**
   * Validate một field theo rule truyền vào.
   */
  function validateField(input, options) {
    options = options || {};

    if (!input) {
      return false;
    }

    var value = input.type === "checkbox"
      ? input.checked
      : input.value;

    var valid = true;
    var message = "";

    if (options.required) {
      if (input.type === "checkbox") {
        valid = input.checked;
      } else {
        valid = isRequired(value);
      }

      if (!valid) {
        message =
          options.requiredMessage ||
          "Vui lòng nhập thông tin này.";
      }
    }

    if (
      valid &&
      options.type === "fullName" &&
      isRequired(value) &&
      !isFullName(value)
    ) {
      valid = false;
      message =
        options.invalidMessage ||
        "Vui lòng nhập họ tên gồm ít nhất hai từ.";
    }

    if (
      valid &&
      options.type === "password" &&
      isRequired(value) &&
      !isPassword(value)
    ) {
      valid = false;
      message =
        options.invalidMessage ||
        "Mật khẩu cần ít nhất 6 ký tự.";
    }

    if (
      valid &&
      options.type === "email" &&
      isRequired(value) &&
      !isEmail(value)
    ) {
      valid = false;
      message =
        options.invalidMessage ||
        "Email không hợp lệ.";
    }

    if (
      valid &&
      options.type === "phoneVN" &&
      isRequired(value) &&
      !isPhoneVN(value)
    ) {
      valid = false;
      message =
        options.invalidMessage ||
        "Số điện thoại Việt Nam không hợp lệ.";
    }

    if (valid) {
      clearFieldError(input);
      return true;
    }

    showFieldError(input, message);
    return false;
  }

  window.SV.validate.getFeedbackElement = getFeedbackElement;
  window.SV.validate.showFieldError = showFieldError;
  window.SV.validate.clearFieldError = clearFieldError;
  window.SV.validate.showFieldSuccess = showFieldSuccess;

  window.SV.validate.isRequired = isRequired;
  window.SV.validate.isFullName = isFullName;
  window.SV.validate.isPassword = isPassword;
  window.SV.validate.isSafeRedirect = isSafeRedirect;
  window.SV.validate.isEmail = isEmail;
  window.SV.validate.isPhoneVN = isPhoneVN;
  window.SV.validate.isChecked = isChecked;

  window.SV.validate.validateField = validateField;
})();
