/* ==========================================================================
   shipping.data.js | Dữ liệu phí vận chuyển (chỉ dữ liệu, không chứa logic).

   Tất cả giá trị fee và freeShippingFrom là số nguyên VND tính theo đồng.
   Ví dụ: 20000 = 20.000 VND, không phải 20.000 nghìn đồng.

   freeShippingFrom: miễn phí vận chuyển tự động khi tiền hàng đạt ngưỡng này.
   provinces[].id: mã tỉnh/thành ổn định để tích hợp checkout/backend/CRM.
   provinces[].name: tên hiển thị cho khách hàng.
   provinces[].fee: phí giao hàng theo tỉnh/thành, tính bằng VND.

   Lưu ý chính sách: miễn phí vận chuyển tự động từ 300.000 VND là một quy tắc
   riêng của shipping. Coupon FREESHIP là mã khuyến mãi riêng, áp dụng cho đơn
   từ 100.000 VND khi khách nhập mã và coupon còn active/chưa hết hạn.
   Hai ngưỡng khác nhau là có chủ ý; nếu PO/UX yêu cầu một ngưỡng duy nhất,
   cần xác nhận lại chính sách trước khi thay đổi các giá trị này.
   ========================================================================== */
window.SV_DATA = window.SV_DATA || {};

window.SV_DATA.shipping = {
  freeShippingFrom: 300000,
  provinces: [
    { id: "VN-HCM", name: "TP. Hồ Chí Minh", fee: 20000 },
    { id: "VN-BDU", name: "Bình Dương", fee: 25000 },
    { id: "VN-DNI", name: "Đồng Nai", fee: 25000 },
    { id: "VN-CTH", name: "Cần Thơ", fee: 30000 },
    { id: "VN-DNA", name: "Đà Nẵng", fee: 30000 },
    { id: "VN-HAN", name: "Hà Nội", fee: 30000 },
    { id: "VN-HPH", name: "Hải Phòng", fee: 35000 },
    { id: "VN-KHA", name: "Khánh Hòa", fee: 35000 },
    { id: "VN-HUE", name: "Thừa Thiên Huế", fee: 35000 },
    { id: "VN-LDO", name: "Lâm Đồng", fee: 35000 },
    { id: "VN-NAN", name: "Nghệ An", fee: 40000 },
    { id: "VN-QNI", name: "Quảng Ninh", fee: 40000 }
  ]
};
