/* ==========================================================================
   pricing.js  |  Tính tiền dùng chung cho Giỏ hàng và Thanh toán
   Người phụ trách: Ngà.  Nạp SAU coupons.js, TRƯỚC cart-page.js / checkout.

   Pricing.compute({ subtotal, couponCode, province })   [async]
     - subtotal   : tổng tiền hàng (đồng), thường là await Cart.subtotal()
     - couponCode : mã giảm giá (có thể rỗng/null). LUÔN được kiểm tra lại ở đây:
                    hết hạn, ngừng hoạt động hoặc chưa đủ đơn tối thiểu thì tự bỏ mã.
     - province   : tên (hoặc id) tỉnh/thành; bỏ trống thì chưa biết phí ship.
   Trả về:
     { subtotal, coupon, couponRemoved, couponMessage,
       discount, freeShip, shippingKnown, shippingFee,
       goodsTotal, total, threshold }
       coupon        : { code, discount, freeShip } hoặc null
       couponRemoved : true nếu có mã nhưng bị bỏ (couponMessage là lý do)
       goodsTotal    : subtotal - discount
       total         : goodsTotal + shippingFee (shippingFee = 0 nếu miễn phí / chưa biết)

   DÙNG Ở TRANG THANH TOÁN (đọc mã từ địa chỉ, rồi kiểm tra lại):
     var s = await Pricing.compute({
       subtotal: await Cart.subtotal(),
       couponCode: new URLSearchParams(location.search).get("coupon"),
       province: tinhDaChon
     });
     // s.couponRemoved === true  -> báo s.couponMessage cho khách, dùng s.total mới
   ========================================================================== */
(function () {
  "use strict";

  function findProvince(list, key) {
    var k = String(key == null ? "" : key).trim().toLowerCase();
    if (!k || !Array.isArray(list)) return null;
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (String(p.id || "").toLowerCase() === k || String(p.name || "").toLowerCase() === k) return p;
    }
    return null;
  }

  async function compute(opts) {
    opts = opts || {};
    var subtotal = Math.max(0, Number(opts.subtotal) || 0);
    var shipping = (window.SV_DATA && window.SV_DATA.shipping) || {};
    var threshold = Number(shipping.freeShippingFrom) > 0 ? Number(shipping.freeShippingFrom) : 0;

    // 1) Kiểm tra lại mã
    var coupon = null;
    var couponRemoved = false;
    var couponMessage = "";
    var code = String(opts.couponCode == null ? "" : opts.couponCode).trim().toUpperCase();
    if (code) {
      if (!window.Coupons || typeof window.Coupons.apply !== "function") {
        couponRemoved = true;
        couponMessage = "Không kiểm tra được mã giảm giá";
      } else {
        var r = await window.Coupons.apply(code, subtotal);
        if (r.valid) {
          coupon = { code: code, discount: Number(r.discount) || 0, freeShip: !!r.freeShip };
          couponMessage = r.message || "";
        } else {
          couponRemoved = true;
          couponMessage = r.message || "Mã giảm giá không hợp lệ";
        }
      }
    }

    // 2) Giảm giá và tiền hàng
    var discount = coupon ? Math.min(coupon.discount, subtotal) : 0;
    var goodsTotal = Math.max(0, subtotal - discount);

    // 3) Phí ship (một chỗ duy nhất)
    var freeShip = !!(coupon && coupon.freeShip) || (threshold > 0 && subtotal >= threshold);
    var prov = findProvince(shipping.provinces, opts.province);
    var shippingKnown = freeShip || !!prov;
    var shippingFee = freeShip ? 0 : (prov ? Number(prov.fee) || 0 : 0);

    return {
      subtotal: subtotal,
      coupon: coupon,
      couponRemoved: couponRemoved,
      couponMessage: couponMessage,
      discount: discount,
      freeShip: freeShip,
      shippingKnown: shippingKnown,
      shippingFee: shippingFee,
      goodsTotal: goodsTotal,
      total: goodsTotal + shippingFee,
      threshold: threshold
    };
  }

  window.Pricing = { compute: compute };
})();
