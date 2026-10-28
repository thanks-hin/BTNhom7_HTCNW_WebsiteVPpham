/* ==========================================================================
   coupons.data.js | Dữ liệu mã giảm giá (chỉ dữ liệu, không chứa logic).

   Đơn vị tiền: VND, số nguyên tính theo đồng (ví dụ 100000 = 100.000 VND).
   type:
     "percent"  : giảm theo phần trăm; value là số phần trăm.
     "fixed"    : giảm số tiền cố định; value là số đồng VND.
     "freeship" : miễn phí vận chuyển; value = 0.
   minOrder: tổng tiền hàng tối thiểu, tính bằng VND nguyên; 0 = không yêu cầu.
   expires: ngày hết hạn theo định dạng YYYY-MM-DD.
   active: true = được phép sử dụng; false = đã tắt/ngừng áp dụng.
   ========================================================================== */
window.SV_DATA = window.SV_DATA || {};

window.SV_DATA.coupons = [
  {
    code: "WELCOME10",
    type: "percent",
    value: 10,
    minOrder: 0,
    expires: "2026-12-31",
    active: true,
    description: "Giảm 10% cho đơn đầu"
  },
  {
    code: "FREESHIP",
    type: "freeship",
    value: 0,
    minOrder: 100000,
    expires: "2026-12-31",
    active: true,
    description: "Miễn phí vận chuyển khi áp dụng mã cho đơn từ 100.000 VND"
  },
  {
    code: "VPP50",
    type: "fixed",
    value: 50000,
    minOrder: 300000,
    expires: "2026-12-31",
    active: true,
    description: "Giảm 50.000 VND cho đơn từ 300.000 VND"
  },
  {
    // Coupon hết hạn và tắt để kiểm thử trường hợp mã không còn hiệu lực.
    code: "TET2026",
    type: "percent",
    value: 15,
    minOrder: 0,
    expires: "2026-02-28",
    active: false,
    description: "Ưu đãi Tết 2026 (đã hết hạn và ngừng áp dụng)"
  }
];
