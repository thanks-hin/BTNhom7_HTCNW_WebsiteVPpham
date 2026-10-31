/* ==========================================================================
   coupons.js  |  Module Coupons (mã giảm giá)
   Người phụ trách: Ngà.  Đọc dữ liệu từ window.SV_DATA.coupons
   (nạp js/data/coupons.data.js TRƯỚC file này).

   Coupons.apply(code, subtotal)   [async]
     Kiểm tra mã: có tồn tại, còn hạn, đủ đơn tối thiểu (không phân biệt
     hoa thường, bỏ khoảng trắng hai đầu) rồi tính tiền giảm.
     Trả về { valid, discount, freeShip, message }
       - percent : discount = subtotal x value / 100 (làm tròn)
       - fixed   : discount = value, nhưng không vượt quá subtotal
       - freeship: discount = 0, freeShip = true
       - không hợp lệ: valid = false, discount = 0, freeShip = false

   TEST TRONG CONSOLE (xem thêm cuối file):
     await Coupons.apply("welcome10", 200000)
       // { valid:true, discount:20000, freeShip:false, message:"..." }
   ========================================================================== */
(function () {
  "use strict";

  function money(n) {
    if (typeof window.formatPrice === "function") return window.formatPrice(n);
    return Math.round(n).toLocaleString("vi-VN") + "đ";
  }

  function invalid(message) {
    return { valid: false, discount: 0, freeShip: false, message: message };
  }

  // Mã dùng được đến hết ngày "expires" (23:59:59 giờ Việt Nam, UTC+7).
  function isExpired(expires) {
    if (!expires) return false;
    var end = new Date(expires + "T23:59:59+07:00");
    return !isNaN(end.getTime()) && end.getTime() < Date.now();
  }

  async function apply(code, subtotal) {
    var list = window.SV_DATA && window.SV_DATA.coupons;
    if (!Array.isArray(list)) {
      console.error("[Coupons] Thiếu window.SV_DATA.coupons (nạp js/data/coupons.data.js trước coupons.js).");
      return invalid("Không tải được danh sách mã giảm giá");
    }

    var key = String(code == null ? "" : code).trim().toUpperCase();
    if (!key) return invalid("Vui lòng nhập mã giảm giá");

    var coupon = null;
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].code).toUpperCase() === key) {
        coupon = list[i];
        break;
      }
    }
    if (!coupon) return invalid("Mã giảm giá không hợp lệ");

    if (coupon.active === false) {
      return invalid("Mã " + coupon.code + " hiện không còn hoạt động");
    }

    if (isExpired(coupon.expires)) {
      return invalid("Mã " + coupon.code + " đã hết hạn");
    }

    var sub = Number(subtotal) || 0;
    var minOrder = Number(coupon.minOrder) || 0;
    if (sub < minOrder) {
      return invalid("Đơn hàng cần từ " + money(minOrder) + " để dùng mã " + coupon.code);
    }

    if (coupon.type === "percent") {
      var pct = Math.round((sub * Number(coupon.value)) / 100);
      return { valid: true, discount: pct, freeShip: false, message: "Đã áp dụng " + coupon.code + ": giảm " + money(pct) };
    }
    if (coupon.type === "fixed") {
      var fixed = Math.min(Number(coupon.value) || 0, sub);
      return { valid: true, discount: fixed, freeShip: false, message: "Đã áp dụng " + coupon.code + ": giảm " + money(fixed) };
    }
    if (coupon.type === "freeship") {
      return { valid: true, discount: 0, freeShip: true, message: "Đã áp dụng " + coupon.code + ": miễn phí vận chuyển" };
    }

    console.error("[Coupons] Loại mã không hỗ trợ:", coupon.type);
    return invalid("Mã giảm giá không hợp lệ");
  }

  window.Coupons = { apply: apply };
})();

/* ==========================================================================
   5 TÌNH HUỐNG TEST (dán vào Console)
   1) Mã đúng:        await Coupons.apply("WELCOME10", 200000)  // valid, discount 20000
   2) Mã sai:         await Coupons.apply("ABC", 200000)        // valid:false
   3) Hết hạn:        await Coupons.apply("TET2026", 200000)    // valid:false, "hiện không còn hoạt động""
   4) Chưa đủ tối thiểu: await Coupons.apply("VPP50", 100000)   // valid:false, cần từ 300.000đ
   5) Viết thường:    await Coupons.apply("  freeship ", 150000) // valid, freeShip:true
   ========================================================================== */
