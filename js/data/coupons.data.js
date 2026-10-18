/* ==========================================================================
   coupons.data.js  |  Dữ liệu mã giảm giá (chỉ chứa dữ liệu, KHÔNG viết logic)
   Người phụ trách: Ngà. Logic kiểm tra mã nằm ở js/modules/coupons.js.

   type nhận một trong ba giá trị:
     "percent"  : giảm theo %            (value = số %)
     "fixed"    : giảm số tiền cố định   (value = số tiền, đồng)
     "freeship" : miễn phí vận chuyển    (value = 0)
   minOrder: giá trị đơn tối thiểu (đồng) để được dùng mã; 0 là không yêu cầu.
   expires : ngày hết hạn dạng "YYYY-MM-DD" (mã dùng được đến hết ngày này).
   ========================================================================== */
window.SV_DATA = window.SV_DATA || {};
window.SV_DATA.coupons = [
  {
    code: "WELCOME10",
    type: "percent",
    value: 10,
    minOrder: 0,
    expires: "2026-12-31",
    description: "Giảm 10% cho đơn đầu"
  },
  {
    code: "FREESHIP",
    type: "freeship",
    value: 0,
    minOrder: 100000,
    expires: "2026-12-31",
    description: "Miễn phí vận chuyển cho đơn từ 100.000đ"
  },
  {
    code: "VPP50",
    type: "fixed",
    value: 50000,
    minOrder: 300000,
    expires: "2026-12-31",
    description: "Giảm 50.000đ cho đơn từ 300.000đ"
  },
  {
    // Mã ĐÃ HẾT HẠN, dùng để test trường hợp "hết hạn". Không đưa lên trang Khuyến mãi.
    code: "TET2026",
    type: "percent",
    value: 15,
    minOrder: 0,
    expires: "2026-02-28",
    description: "Ưu đãi Tết 2026 (đã hết hạn)"
  }
];
