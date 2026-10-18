/* ==========================================================================
   shipping.data.js  |  Dữ liệu phí vận chuyển (chỉ chứa dữ liệu, KHÔNG viết logic)
   Người phụ trách: Ngà.

   freeShippingFrom: từ mức tiền hàng này trở lên thì miễn phí vận chuyển (đồng).
   provinces: danh sách tỉnh/thành và phí ship (đồng), chia theo vùng:
     - Nội thành TP.HCM            : 20.000
     - Lân cận TP.HCM, Cần Thơ     : 25.000 đến 30.000
     - Các thành phố lớn miền Bắc/Trung : 30.000 đến 40.000
   ========================================================================== */
window.SV_DATA = window.SV_DATA || {};
window.SV_DATA.shipping = {
  freeShippingFrom: 300000,
  provinces: [
    { name: "TP. Hồ Chí Minh", fee: 20000 },
    { name: "Bình Dương", fee: 25000 },
    { name: "Đồng Nai", fee: 25000 },
    { name: "Cần Thơ", fee: 30000 },
    { name: "Đà Nẵng", fee: 30000 },
    { name: "Hà Nội", fee: 30000 },
    { name: "Hải Phòng", fee: 35000 },
    { name: "Khánh Hòa", fee: 35000 },
    { name: "Thừa Thiên Huế", fee: 35000 },
    { name: "Lâm Đồng", fee: 35000 },
    { name: "Nghệ An", fee: 40000 },
    { name: "Quảng Ninh", fee: 40000 }
  ]
};
