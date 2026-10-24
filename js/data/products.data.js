/* ==========================================================================
   products.data.js  |  Dữ liệu 40 sản phẩm văn phòng phẩm (SP001 – SP040)
   Người phụ trách: Nguyễn Hoàng Gia Vỹ
   Gán vào window.SV_DATA.products (chỉ chứa dữ liệu, không viết logic).
   - 8 danh mục, mỗi danh mục có 5 sản phẩm (tối thiểu 4 món/danh mục).
   - 12 sản phẩm có salePrice (tối thiểu 8 món giảm giá).
   - 2 sản phẩm hết hàng (stock: 0 tại SP003 và SP027).
   ========================================================================== */

window.SV_DATA = window.SV_DATA || {};

window.SV_DATA.products = [
  /* ------------------------------------------------------------------------
     1. BÚT VIẾT (but-viet) — 6 sản phẩm
     ------------------------------------------------------------------------ */
  {
    id: "SP001",
    slug: "but-bi-thien-long-tl027",
    name: "Bút bi Thiên Long TL-027",
    category: "but-viet",
    brand: "Thiên Long",
    price: 5000,
    salePrice: 4000,
    stock: 120,
    images: [
      "assets/images/products/SP001-1.jpg",
      "assets/images/products/SP001-2.jpg",
      "assets/images/products/SP001-3.jpg"
    ],
    colors: ["xanh", "đen", "đỏ"],
    rating: 4.8,
    reviews: 64,
    tags: ["bút bi", "bút", "học sinh", "văn phòng", "thiên long"],
    description: "Mực ra đều, nét viết 0.5mm thanh mảnh và êm tay trên mọi loại giấy. Thiết kế thân nhựa trong suốt nhẹ nhàng, dễ quan sát lượng mực bên trong.",
    specs: {
      "Cỡ ngòi": "0.5mm",
      "Chất liệu": "Nhựa PS cao cấp",
      "Kiểu bút": "Bút bấm lò xo",
      "Xuất xứ": "Việt Nam"
    }
  },
  {
    id: "SP002",
    slug: "vo-hong-ha-96-trang",
    name: "Vở Hồng Hà 96 trang",
    category: "so-vo",
    brand: "Hồng Hà",
    price: 25000,
    salePrice: null,
    stock: 80,
    images: [
      "assets/images/products/SP002-1.jpg",
      "assets/images/products/SP002-2.jpg"
    ],
    colors: [],
    rating: 4.7,
    reviews: 58,
    tags: ["vở", "sổ", "học sinh", "hồng hà", "kẻ ngang"],
    description: "Giấy trắng tự nhiên chống lóa mắt, định lượng dày dặn giúp viết êm và không lem mực sang trang sau. Bìa vở cán mờ bền đẹp, phù hợp cho học sinh và sinh viên.",
    specs: {
      "Số trang": "96 trang cả bìa",
      "Định lượng giấy": "80 gsm",
      "Kích thước": "175 × 250 mm",
      "Dòng kẻ": "Kẻ ngang có chấm"
    }
  },
  {
    id: "SP003",
    slug: "but-chi-go-2b",
    name: "Bút chì gỗ 2B Điểm 10",
    category: "but-viet",
    brand: "Điểm 10",
    price: 4000,
    salePrice: 3500,
    stock: 0,
    images: [
      "assets/images/products/SP003-1.jpg"
    ],
    colors: [],
    rating: 4.5,
    reviews: 19,
    tags: ["bút chì", "bút", "2b", "vẽ", "thi trắc nghiệm"],
    description: "Ruột chì 2B mềm mịn, nét đậm rõ ràng, dễ tẩy sạch và hạn chế gãy ngòi khi chuốt. Thân gỗ lục giác cầm chắc tay kèm đầu tẩy tiện lợi.",
    specs: {
      "Độ cứng ngòi": "2B",
      "Kiểu thân": "Lục giác có gôm",
      "Chất liệu": "Gỗ tự nhiên",
      "Đóng gói": "1 cây"
    }
  },
  {
    id: "SP004",
    slug: "kep-buom-32mm",
    name: "Kẹp bướm 32mm Deli (hộp 12 cái)",
    category: "dung-cu",
    brand: "Deli",
    price: 18000,
    salePrice: null,
    stock: 45,
    images: [
      "assets/images/products/SP004-1.jpg"
    ],
    colors: ["đen"],
    rating: 4.6,
    reviews: 21,
    tags: ["kẹp bướm", "kẹp", "văn phòng", "deli", "tài liệu"],
    description: "Thép đàn hồi cao cấp phủ sơn tĩnh điện chống gỉ, giữ chặt xấp tài liệu dày mà không làm rách giấy. Tay cầm inox dễ bóp mở và tháo lắp linh hoạt.",
    specs: {
      "Bản rộng": "32mm",
      "Sức kẹp tối đa": "120 tờ A4",
      "Số lượng": "12 cái / hộp",
      "Chất liệu": "Thép sơn tĩnh điện"
    }
  },
  {
    id: "SP005",
    slug: "but-gel-muji-05mm",
    name: "Bút gel NÉT Smooth 0.5mm",
    category: "but-viet",
    brand: "NÉT",
    price: 15000,
    salePrice: 12000,
    stock: 95,
    images: [
      "assets/images/products/SP005-1.jpg",
      "assets/images/products/SP005-2.jpg"
    ],
    colors: ["đen", "xanh", "đỏ"],
    rating: 4.9,
    reviews: 42,
    tags: ["bút gel", "bút", "nét", "ghi chép", "bullet journal"],
    description: "Mực gel khô nhanh trong 2 giây, không nhòe khi viết tốc ký hay dùng kèm bút dạ quang. Thân bút nhám mờ tối giản, cầm êm tay suốt nhiều giờ học tập.",
    specs: {
      "Cỡ ngòi": "0.5mm",
      "Loại mực": "Mực gel nhanh khô",
      "Chiều dài": "142 mm",
      "Thương hiệu": "NÉT Stationery"
    }
  },
  {
    id: "SP006",
    slug: "bo-6-but-highlight-pastel",
    name: "Bộ 6 bút highlight màu Pastel",
    category: "but-viet",
    brand: "NÉT",
    price: 90000,
    salePrice: 72000,
    stock: 50,
    images: [
      "assets/images/products/SP006-1.jpg",
      "assets/images/products/SP006-2.jpg"
    ],
    colors: ["pastel"],
    rating: 4.8,
    reviews: 37,
    tags: ["bút highlight", "dạ quang", "bút", "pastel", "ôn thi"],
    description: "Bộ 6 tông màu pastel dịu mắt giúp đánh dấu trọng tâm bài học nổi bật mà không gây chói. Đầu bút vát 2 cỡ nét 1mm và 4mm tiện lợi cho cả gạch chân lẫn tô dòng.",
    specs: {
      "Số lượng": "6 cây / bộ",
      "Đầu ngòi": "Đầu vát 1mm – 4mm",
      "Màu mực": "Vàng, Hồng, Xanh lá, Xanh dương, Tím, Cam Pastel",
      "Loại mực": "Gốc nước không mùi"
    }
  },
  {
    id: "SP007",
    slug: "but-long-bang-thien-long-wb03",
    name: "Bút lông bảng Thiên Long WB-03",
    category: "but-viet",
    brand: "Thiên Long",
    price: 12000,
    salePrice: null,
    stock: 75,
    images: [
      "assets/images/products/SP007-1.jpg"
    ],
    colors: ["xanh", "đen", "đỏ"],
    rating: 4.6,
    reviews: 28,
    tags: ["bút lông bảng", "bút", "thiên long", "giảng dạy", "họp"],
    description: "Mực tươi sáng, viết trơn trên bảng trắng và dễ dàng lau sạch bằng khăn khô mà không để lại vết bóng. Đầu bút sợi polyester bền bỉ, không bị tòe ngòi.",
    specs: {
      "Bề rộng nét": "2.0mm",
      "Chất liệu ngòi": "Polyester Nhật Bản",
      "Tính năng": "Xóa sạch trên bảng trắng",
      "Đóng gói": "1 cây"
    }
  },
  {
    id: "SP008",
    slug: "but-chi-bam-pentel-05mm",
    name: "Bút chì bấm kỹ thuật 0.5mm",
    category: "but-viet",
    brand: "Pentel",
    price: 38000,
    salePrice: null,
    stock: 40,
    images: [
      "assets/images/products/SP008-1.jpg"
    ],
    colors: ["đen", "xanh", "trắng"],
    rating: 4.7,
    reviews: 25,
    tags: ["bút chì bấm", "bút", "pentel", "vẽ kỹ thuật", "0.5mm"],
    description: "Ống dẫn ngòi kim loại 4mm giúp cố định ruột chì chắc chắn, lý tưởng để kẻ thước và vẽ kỹ thuật chính xác. Đệm cầm cao su chống trượt giúp viết lâu không mỏi.",
    specs: {
      "Cỡ ruột chì": "0.5mm",
      "Chất liệu thân": "Nhựa ABS và tay cầm cao su",
      "Đầu ống": "Kim loại chống gãy ngòi",
      "Kèm theo": "Gôm tẩy dưới nắp bấm"
    }
  },

  /* ------------------------------------------------------------------------
     2. SỔ VÀ VỞ (so-vo) — 4 sản phẩm thêm (tổng 5 món cùng SP002)
     ------------------------------------------------------------------------ */
  {
    id: "SP009",
    slug: "so-tay-a5-cham-bi",
    name: "Sổ tay A5 chấm bi NÉT Originals",
    category: "so-vo",
    brand: "NÉT",
    price: 60000,
    salePrice: 45000,
    stock: 120,
    images: [
      "assets/images/products/SP009-1.jpg",
      "assets/images/products/SP009-2.jpg",
      "assets/images/products/SP009-3.jpg",
      "assets/images/products/SP009-4.jpg"
    ],
    colors: ["đen", "trắng", "kraft"],
    rating: 4.8,
    reviews: 49,
    tags: ["sổ tay", "a5", "dot grid", "chấm bi", "bullet journal", "nét"],
    description: "Ruột giấy kem 100gsm chấm bi (Dot Grid) cách đều 5mm, mở phẳng 180 độ giúp ghi chép kế hoạch, phác thảo và làm bullet journal thoải mái. Bìa cứng cáp kèm dây đánh dấu trang tiện dụng.",
    specs: {
      "Kích thước": "A5 (148 × 210 mm)",
      "Số trang": "160 trang",
      "Định lượng giấy": "100 gsm chống thấm",
      "Ruột sổ": "Chấm bi (Dot Grid 5mm)"
    }
  },
  {
    id: "SP010",
    slug: "vo-campus-ke-ngang-120-trang",
    name: "Vở Campus kẻ ngang 120 trang",
    category: "so-vo",
    brand: "Campus",
    price: 22000,
    salePrice: null,
    stock: 110,
    images: [
      "assets/images/products/SP010-1.jpg"
    ],
    colors: ["xanh", "hồng"],
    rating: 4.8,
    reviews: 53,
    tags: ["vở", "campus", "kẻ ngang", "sinh viên", "120 trang"],
    description: "Gáy vở dán keo đa lớp công nghệ Nhật Bản giúp mở phẳng dễ dàng và không bung trang. Dòng kẻ in sắc nét có chấm chia cột hỗ trợ kẻ bảng và vẽ hình nhanh.",
    specs: {
      "Số trang": "120 trang",
      "Kích thước": "B5 (179 × 252 mm)",
      "Định lượng": "70 gsm",
      "Thương hiệu": "Campus Kokuyo"
    }
  },
  {
    id: "SP011",
    slug: "so-lo-xo-b5-ke-ngang-160-trang",
    name: "Sổ lò xo kép B5 160 trang",
    category: "so-vo",
    brand: "Klong",
    price: 42000,
    salePrice: 36000,
    stock: 65,
    images: [
      "assets/images/products/SP011-1.jpg"
    ],
    colors: ["xanh", "vàng"],
    rating: 4.7,
    reviews: 31,
    tags: ["sổ lò xo", "b5", "klong", "ghi chép", "sinh viên"],
    description: "Lò xo kép bằng thép sơn tĩnh điện giúp lật trang 360 độ mượt mà và tiết kiệm diện tích trên bàn học. Giấy kem 80gsm êm mắt, thích hợp ghi chép bài giảng đại học.",
    specs: {
      "Kích thước": "B5 (175 × 250 mm)",
      "Số trang": "160 trang",
      "Định lượng": "80 gsm",
      "Kiểu đóng gáy": "Lò xo kép kim loại"
    }
  },
  {
    id: "SP012",
    slug: "so-ke-hoach-tuan-weekly-planner",
    name: "Sổ kế hoạch tuần Weekly Planner A5",
    category: "so-vo",
    brand: "NÉT",
    price: 55000,
    salePrice: null,
    stock: 48,
    images: [
      "assets/images/products/SP012-1.jpg"
    ],
    colors: ["xanh", "kem"],
    rating: 4.6,
    reviews: 22,
    tags: ["planner", "sổ kế hoạch", "quản lý thời gian", "a5", "nét"],
    description: "Bố cục quản lý lịch trình 52 tuần không ghi sẵn ngày tháng, kèm bảng theo dõi thói quen (habit tracker) và danh sách việc cần làm mỗi ngày.",
    specs: {
      "Kích thước": "A5 (148 × 210 mm)",
      "Số trang": "128 trang",
      "Định lượng": "100 gsm",
      "Bố cục": "Kế hoạch tuần + To-do list"
    }
  },

  /* ------------------------------------------------------------------------
     3. GIẤY IN & GIẤY GHI CHÚ (giay-in) — 5 sản phẩm
     ------------------------------------------------------------------------ */
  {
    id: "SP013",
    slug: "giay-in-double-a-a4-80gsm",
    name: "Giấy in Double A A4 80gsm (500 tờ)",
    category: "giay-in",
    brand: "Double A",
    price: 98000,
    salePrice: 89000,
    stock: 60,
    images: [
      "assets/images/products/SP013-1.jpg"
    ],
    colors: [],
    rating: 4.9,
    reviews: 74,
    tags: ["giấy in", "a4", "double a", "80gsm", "văn phòng"],
    description: "Giấy in văn phòng cao cấp bề mặt láng mịn, độ trắng cao giúp bản in hai mặt sắc nét và không kẹt giấy trên mọi dòng máy in laser hay phun.",
    specs: {
      "Khổ giấy": "A4 (210 × 297 mm)",
      "Định lượng": "80 gsm",
      "Quy cách": "500 tờ / ram",
      "Xuất xứ": "Thái Lan"
    }
  },
  {
    id: "SP014",
    slug: "giay-in-ik-plus-a4-70gsm",
    name: "Giấy in IK Plus A4 70gsm (500 tờ)",
    category: "giay-in",
    brand: "IK Plus",
    price: 82000,
    salePrice: null,
    stock: 85,
    images: [
      "assets/images/products/SP014-1.jpg"
    ],
    colors: [],
    rating: 4.7,
    reviews: 41,
    tags: ["giấy in", "a4", "ik plus", "70gsm", "photo"],
    description: "Giải pháp in ấn tiết kiệm và ổn định cho nhu cầu in tài liệu học tập, đề cương và hợp đồng hằng ngày với công nghệ TruTone cho chữ in rõ nét.",
    specs: {
      "Khổ giấy": "A4 (210 × 297 mm)",
      "Định lượng": "70 gsm",
      "Quy cách": "500 tờ / ram",
      "Xuất xứ": "Indonesia"
    }
  },
  {
    id: "SP015",
    slug: "giay-ghi-chu-76x76",
    name: "Giấy ghi chú 76 × 76 mm (100 tờ)",
    category: "giay-in",
    brand: "NÉT",
    price: 24000,
    salePrice: 18000,
    stock: 150,
    images: [
      "assets/images/products/SP015-1.jpg"
    ],
    colors: ["vàng", "xanh", "hồng"],
    rating: 4.8,
    reviews: 39,
    tags: ["giấy ghi chú", "sticky notes", "note", "nhắc việc"],
    description: "Lớp keo bám dính tốt trên trang sách, màn hình và mặt bàn nhưng tháo gỡ nhẹ nhàng không để lại vết keo. Tông màu dịu giúp ghi chú công việc nổi bật.",
    specs: {
      "Kích thước": "76 × 76 mm (3 × 3 inch)",
      "Số tờ": "100 tờ / xấp",
      "Định lượng": "80 gsm",
      "Loại keo": "Keo tái dán nhiều lần"
    }
  },
  {
    id: "SP016",
    slug: "giay-note-phan-trang-5-mau",
    name: "Giấy note phân trang nhựa 5 màu",
    category: "giay-in",
    brand: "Pronoti",
    price: 16000,
    salePrice: null,
    stock: 90,
    images: [
      "assets/images/products/SP016-1.jpg"
    ],
    colors: [],
    rating: 4.6,
    reviews: 27,
    tags: ["giấy phân trang", "index tabs", "đánh dấu", "tài liệu"],
    description: "Miếng dán phân trang bằng chất liệu PET trong suốt không che chữ bên dưới, chống rách và dễ viết ghi chú lên bề mặt.",
    specs: {
      "Kích thước": "12 × 44 mm mỗi dải",
      "Số màu": "5 màu neon / vỉ",
      "Tổng số tờ": "125 miếng dán",
      "Chất liệu": "Nhựa PET chống thấm"
    }
  },
  {
    id: "SP017",
    slug: "giay-bia-mau-a4-180gsm",
    name: "Xấp giấy bìa màu A4 180gsm (100 tờ)",
    category: "giay-in",
    brand: "Thiên Long",
    price: 65000,
    salePrice: null,
    stock: 35,
    images: [
      "assets/images/products/SP017-1.jpg"
    ],
    colors: ["xanh", "vàng", "hồng", "trắng"],
    rating: 4.5,
    reviews: 14,
    tags: ["giấy bìa", "a4", "đóng cuốn", "báo cáo", "tiểu luận"],
    description: "Giấy bìa cứng cáp, bề mặt mịn đều màu, chuyên dùng đóng bìa tiểu luận, đồ án tốt nghiệp và làm thiệp thủ công.",
    specs: {
      "Khổ giấy": "A4 (210 × 297 mm)",
      "Định lượng": "180 gsm",
      "Quy cách": "100 tờ / xấp",
      "Ứng dụng": "In bìa báo cáo, thủ công"
    }
  },

  /* ------------------------------------------------------------------------
     4. DỤNG CỤ VĂN PHÒNG (dung-cu) — 4 sản phẩm thêm (tổng 5 món cùng SP004)
     ------------------------------------------------------------------------ */
  {
    id: "SP018",
    slug: "bam-kim-so-10-plus",
    name: "Bấm kim số 10 Plus Nhật Bản",
    category: "dung-cu",
    brand: "Plus",
    price: 39000,
    salePrice: null,
    stock: 55,
    images: [
      "assets/images/products/SP018-1.jpg"
    ],
    colors: ["xanh", "đen", "trắng"],
    rating: 4.8,
    reviews: 33,
    tags: ["bấm kim", "dập ghim", "plus", "văn phòng"],
    description: "Cơ chế trợ lực thông minh giảm 50% lực bấm, đóng gọn đến 20 tờ giấy chỉ với một thao tác nhẹ. Tích hợp sẵn đầu gỡ kim ở đuôi máy.",
    specs: {
      "Loại kim sử dụng": "Kim số 10",
      "Khả năng bấm": "Tối đa 20 tờ 70gsm",
      "Chất liệu": "Thép bọc nhựa ABS",
      "Thương hiệu": "Plus Stationery"
    }
  },
  {
    id: "SP019",
    slug: "keo-van-phong-deli-17cm",
    name: "Kéo văn phòng lưỡi thép không gỉ 17cm",
    category: "dung-cu",
    brand: "Deli",
    price: 26000,
    salePrice: 21000,
    stock: 70,
    images: [
      "assets/images/products/SP019-1.jpg"
    ],
    colors: ["đen", "xanh"],
    rating: 4.7,
    reviews: 24,
    tags: ["kéo", "cắt giấy", "deli", "văn phòng"],
    description: "Lưỡi kéo thép không gỉ mài sắc bén, mũi bo tròn an toàn và tay cầm bọc nhựa mềm đối xứng giúp cắt giấy, băng keo êm ái.",
    specs: {
      "Chiều dài": "170 mm",
      "Chất liệu lưỡi": "Thép không gỉ chống dính",
      "Tay cầm": "Nhựa PP + TPE êm tay",
      "Thiết kế": "Mũi tròn an toàn"
    }
  },
  {
    id: "SP020",
    slug: "bang-keo-trong-van-phong-cuon-nho",
    name: "Combo 3 cuộn băng keo trong văn phòng 18mm",
    category: "dung-cu",
    brand: "Thiên Long",
    price: 15000,
    salePrice: null,
    stock: 100,
    images: [
      "assets/images/products/SP020-1.jpg"
    ],
    colors: [],
    rating: 4.5,
    reviews: 18,
    tags: ["băng keo", "dán giấy", "văn phòng", "thủ công"],
    description: "Màng keo trong suốt, độ dính cao và không bị ố vàng theo thời gian, phù hợp dán tài liệu, bọc nhãn vở và gói quà.",
    specs: {
      "Bề rộng": "18 mm",
      "Chiều dài": "25 yard / cuộn",
      "Số lượng": "3 cuộn / lốc",
      "Màu sắc": "Trong suốt"
    }
  },
  {
    id: "SP021",
    slug: "khay-cam-but-luoi-thep-4-ngan",
    name: "Khay cắm bút lưới thép 4 ngăn để bàn",
    category: "dung-cu",
    brand: "Deli",
    price: 58000,
    salePrice: null,
    stock: 42,
    images: [
      "assets/images/products/SP021-1.jpg"
    ],
    colors: ["đen"],
    rating: 4.8,
    reviews: 30,
    tags: ["khay cắm bút", "hộp bút để bàn", "phụ kiện bàn", "deli"],
    description: "Thiết kế lưới kim loại sơn tĩnh điện thoáng khí, chia 4 ngăn khoa học để đựng bút viết, giấy note, kẹp bướm và thước kẻ gọn gàng.",
    specs: {
      "Kích thước": "205 × 105 × 100 mm",
      "Số ngăn": "4 ngăn đa năng",
      "Chất liệu": "Lưới thép sơn tĩnh điện",
      "Đế": "Có đệm chống trượt"
    }
  },

  /* ------------------------------------------------------------------------
     5. BÌA VÀ FILE HỒ SƠ (bia-file) — 5 sản phẩm
     ------------------------------------------------------------------------ */
  {
    id: "SP022",
    slug: "bia-la-a4-plus-xap-10-cai",
    name: "Bìa lá A4 trong suốt Plus (xấp 10 cái)",
    category: "bia-file",
    brand: "Plus",
    price: 28000,
    salePrice: null,
    stock: 90,
    images: [
      "assets/images/products/SP022-1.jpg"
    ],
    colors: ["trắng", "xanh"],
    rating: 4.6,
    reviews: 20,
    tags: ["bìa lá", "file hồ sơ", "a4", "plus", "đựng tài liệu"],
    description: "Nhựa PP nguyên sinh dẻo dai, bề mặt chống bám vân tay giúp kẹp nhanh đề cương, hợp đồng và tờ rời mà không cần bấm lỗ.",
    specs: {
      "Khổ tài liệu": "A4 (220 × 310 mm)",
      "Độ dày nhựa": "0.2 mm",
      "Quy cách": "10 bìa / xấp",
      "Chất liệu": "Nhựa PP cao cấp"
    }
  },
  {
    id: "SP023",
    slug: "bia-cong-a4-7cm-kokuyo",
    name: "Bìa còng A4 bản rộng 7cm Kokuyo",
    category: "bia-file",
    brand: "Kokuyo",
    price: 68000,
    salePrice: 59000,
    stock: 38,
    images: [
      "assets/images/products/SP023-1.jpg"
    ],
    colors: ["xanh", "đen"],
    rating: 4.8,
    reviews: 29,
    tags: ["bìa còng", "file còng", "a4", "kokuyo", "lưu trữ"],
    description: "Khóa còng thép mạ niken chịu lực cao, lưu trữ tới 500 tờ A4 cùng sống lưng có nhãn ghi tên hồ sơ dễ tra cứu trên kệ.",
    specs: {
      "Khổ giấy": "A4 / F4",
      "Độ rộng gáy": "70 mm (7cm)",
      "Sức chứa": "Khoảng 500 tờ",
      "Chất liệu": "Bìa cứng bọc màng PP"
    }
  },
  {
    id: "SP024",
    slug: "bia-nut-a4-thien-long-xap-5-cai",
    name: "Bìa nút A4 Thiên Long (xấp 5 cái)",
    category: "bia-file",
    brand: "Thiên Long",
    price: 20000,
    salePrice: null,
    stock: 130,
    images: [
      "assets/images/products/SP024-1.jpg"
    ],
    colors: ["xanh", "trắng", "đỏ"],
    rating: 4.7,
    reviews: 36,
    tags: ["bìa nút", "túi hồ sơ", "a4", "thiên long"],
    description: "Đường hàn siêu âm chắc chắn kèm nút bấm nhựa bền bỉ, bảo vệ tài liệu và bài kiểm tra khỏi bụi bẩn hay ẩm ướt khi bỏ trong balo.",
    specs: {
      "Kích thước": "325 × 235 mm",
      "Sức chứa": "Tối đa 100 tờ A4",
      "Quy cách": "5 cái / xấp",
      "Khóa đóng": "Nút bấm nhựa PP"
    }
  },
  {
    id: "SP025",
    slug: "bia-nhieu-la-40-trang-a4",
    name: "Bìa nhiều lá 40 trang A4 NÉT",
    category: "bia-file",
    brand: "NÉT",
    price: 45000,
    salePrice: null,
    stock: 52,
    images: [
      "assets/images/products/SP025-1.jpg"
    ],
    colors: ["xanh", "đen", "xám"],
    rating: 4.7,
    reviews: 19,
    tags: ["bìa nhiều lá", "clear book", "40 trang", "a4", "lưu trữ"],
    description: "Gồm 40 túi nhựa trong suốt chống lóa giúp phân loại tài liệu môn học, chứng chỉ và bản vẽ gọn gàng như một cuốn sách.",
    specs: {
      "Số lá": "40 lá (đựng 80 mặt giấy)",
      "Khổ giấy": "A4",
      "Chất liệu bìa": "Nhựa PP nhám chống trầy",
      "Thương hiệu": "NÉT Stationery"
    }
  },
  {
    id: "SP026",
    slug: "cap-tai-lieu-12-ngan-co-quai",
    name: "Cặp tài liệu 12 ngăn phân loại A4",
    category: "bia-file",
    brand: "Deli",
    price: 85000,
    salePrice: 72000,
    stock: 30,
    images: [
      "assets/images/products/SP026-1.jpg"
    ],
    colors: ["xanh", "đen"],
    rating: 4.9,
    reviews: 44,
    tags: ["cặp tài liệu", "12 ngăn", "phân loại", "a4", "deli"],
    description: "Chia 12 ngăn đàn hồi kèm thẻ đánh dấu màu sắc giúp sinh viên và nhân viên văn phòng tách biệt từng môn học hoặc dự án cực kỳ ngăn nắp.",
    specs: {
      "Số ngăn": "12 ngăn mở rộng",
      "Kích thước": "330 × 245 × 30 mm",
      "Phụ kiện kèm": "Bộ nhãn phân loại màu",
      "Khóa cài": "Khuy cài chống bung"
    }
  },

  /* ------------------------------------------------------------------------
     6. DỤNG CỤ HỌC TẬP (dung-cu-hoc-tap) — 5 sản phẩm
     ------------------------------------------------------------------------ */
  {
    id: "SP027",
    slug: "kep-tai-lieu-a4-clipboard",
    name: "Bìa trình ký đơn A4 NÉT Clipboard",
    category: "dung-cu-hoc-tap",
    brand: "NÉT",
    price: 40000,
    salePrice: 32000,
    stock: 0,
    images: [
      "assets/images/products/SP027-1.jpg"
    ],
    colors: ["đen", "xanh"],
    rating: 4.8,
    reviews: 24,
    tags: ["bìa trình ký", "kẹp tài liệu", "clipboard", "a4", "học tập"],
    description: "Mặt bảng cứng cáp giúp viết ghi chú vững vàng ngay cả khi đứng thuyết trình hoặc đi khảo sát thực tế. Thanh kẹp thép giữ chặt giấy và có móc treo tường tiện lợi.",
    specs: {
      "Kích thước": "225 × 315 mm (Khổ A4)",
      "Chất liệu": "Nhựa PP cứng phủ nhám",
      "Kẹp giữ": "Thép không gỉ có đệm cao su",
      "Tiện ích": "Móc treo ẩn phía trên"
    }
  },
  {
    id: "SP028",
    slug: "hop-but-canvas-da-nang",
    name: "Hộp bút vải Canvas 2 ngăn NÉT",
    category: "dung-cu-hoc-tap",
    brand: "NÉT",
    price: 110000,
    salePrice: 89000,
    stock: 46,
    images: [
      "assets/images/products/SP028-1.jpg",
      "assets/images/products/SP028-2.jpg"
    ],
    colors: ["kem", "xanh", "đen"],
    rating: 4.9,
    reviews: 51,
    tags: ["hộp bút", "túi đựng bút", "canvas", "học sinh", "sinh viên"],
    description: "Vải canvas dày dặn chống bám bẩn, khóa kéo kim loại mượt mà với khoang chứa rộng đựng vừa 35 cây bút cùng thước kẻ 20cm và máy tính bỏ túi.",
    specs: {
      "Kích thước": "215 × 95 × 65 mm",
      "Chất liệu": "Vải Canvas 2 lớp chống thấm nhẹ",
      "Số ngăn": "2 ngăn chính + 1 ngăn lưới",
      "Sức chứa": "30 – 35 cây bút"
    }
  },
  {
    id: "SP029",
    slug: "thuoc-ke-20cm-nhua-trong",
    name: "Thước kẻ thẳng 20cm nhựa trong suốt",
    category: "dung-cu-hoc-tap",
    brand: "Thiên Long",
    price: 12000,
    salePrice: 10000,
    stock: 140,
    images: [
      "assets/images/products/SP029-1.jpg"
    ],
    colors: [],
    rating: 4.7,
    reviews: 34,
    tags: ["thước kẻ", "20cm", "học tập", "thiên long"],
    description: "Nhựa PMMA trong suốt độ bền cao, vạch chia milimet in khắc laser sắc nét không phai mờ giúp căn dòng và vẽ hình học chính xác.",
    specs: {
      "Độ dài đo": "20 cm",
      "Độ dày": "2.0 mm",
      "Chất liệu": "Nhựa PMMA trong suốt",
      "Vạch chia": "Milimet chống mờ"
    }
  },
  {
    id: "SP030",
    slug: "gom-tay-but-chi-pentel-hi-polymer",
    name: "Gôm tẩy chì Pentel Hi-Polymer (set 2 cục)",
    category: "dung-cu-hoc-tap",
    brand: "Pentel",
    price: 18000,
    salePrice: null,
    stock: 115,
    images: [
      "assets/images/products/SP030-1.jpg"
    ],
    colors: ["trắng", "đen"],
    rating: 4.9,
    reviews: 47,
    tags: ["gôm", "tẩy", "pentel", "bút chì", "học tập"],
    description: "Tẩy sạch nét chì 2B–4B nhẹ nhàng mà không làm xước mặt giấy, vụn gôm tự gom thành sợi gọn gàng dễ phủi sạch.",
    specs: {
      "Kích thước": "43 × 17 × 12 mm / cục",
      "Số lượng": "2 cục / vỉ",
      "Chất liệu": "Hi-Polymer không chứa PVC độc hại",
      "Thương hiệu": "Pentel Nhật Bản"
    }
  },
  {
    id: "SP031",
    slug: "bo-compa-eke-thuoc-do-do-deli",
    name: "Bộ dụng cụ hình học 7 món hộp thiếc",
    category: "dung-cu-hoc-tap",
    brand: "Deli",
    price: 49000,
    salePrice: null,
    stock: 36,
    images: [
      "assets/images/products/SP031-1.jpg"
    ],
    colors: ["xanh"],
    rating: 4.7,
    reviews: 26,
    tags: ["compa", "eke", "thước đo độ", "hình học", "deli"],
    description: "Trọn bộ compa kim loại, 2 thước eke, thước đo độ, thước thẳng 15cm, gôm và hộp ngòi chì đặt trong hộp thiếc chống va đập gọn gàng.",
    specs: {
      "Số món": "7 món hình học",
      "Vỏ hộp": "Hộp thiếc chống gỉ",
      "Chất liệu compa": "Hợp kim kẽm chắc chắn",
      "Đối tượng": "Học sinh THCS, THPT, Sinh viên"
    }
  },

  /* ------------------------------------------------------------------------
     7. MỸ THUẬT (my-thuat) — 5 sản phẩm
     ------------------------------------------------------------------------ */
  {
    id: "SP032",
    slug: "bo-mau-nuoc-12-mau-thien-long-colokit",
    name: "Bộ màu nước 12 màu Colokit kèm cọ vẽ",
    category: "my-thuat",
    brand: "Thiên Long",
    price: 62000,
    salePrice: null,
    stock: 44,
    images: [
      "assets/images/products/SP032-1.jpg"
    ],
    colors: [],
    rating: 4.8,
    reviews: 35,
    tags: ["màu nước", "mỹ thuật", "vẽ", "colokit", "thiên long"],
    description: "Hạt màu mịn, độ phủ cao và dễ loang màu tự nhiên trên giấy vẽ. Nắp hộp thiết kế thông minh kiêm khay pha màu tiện lợi.",
    specs: {
      "Số màu": "12 màu tuýp 6ml",
      "Phụ kiện kèm": "1 cọ vẽ + khay pha màu",
      "Tiêu chuẩn": "An toàn châu Âu EN 71/3",
      "Thương hiệu": "Colokit – Thiên Long"
    }
  },
  {
    id: "SP033",
    slug: "but-chi-mau-24-mau-deli",
    name: "Hộp bút chì màu gỗ 24 màu Deli",
    category: "my-thuat",
    brand: "Deli",
    price: 75000,
    salePrice: 63000,
    stock: 50,
    images: [
      "assets/images/products/SP033-1.jpg"
    ],
    colors: [],
    rating: 4.8,
    reviews: 29,
    tags: ["chì màu", "bút chì màu", "24 màu", "mỹ thuật", "deli"],
    description: "Lõi chì màu 3.0mm giàu sắc tố giúp tô êm, chồng lớp và phối chuyển sắc mượt mà cho cả bài vẽ mỹ thuật lẫn trang trí sổ tay.",
    specs: {
      "Số lượng": "24 cây màu khác nhau",
      "Đường kính lõi": "3.0 mm chống gãy",
      "Thân bút": "Gỗ Basswood lục giác",
      "Đóng gói": "Hộp giấy cứng có khay"
    }
  },
  {
    id: "SP034",
    slug: "so-ve-phac-thao-sketchbook-a4-160gsm",
    name: "Sổ vẽ phác thảo Sketchbook A4 160gsm",
    category: "my-thuat",
    brand: "Klong",
    price: 52000,
    salePrice: null,
    stock: 40,
    images: [
      "assets/images/products/SP034-1.jpg"
    ],
    colors: ["đen", "kraft"],
    rating: 4.9,
    reviews: 38,
    tags: ["sổ vẽ", "sketchbook", "a4", "160gsm", "mỹ thuật"],
    description: "Giấy vẽ có độ nhám nhẹ (Cold Press) bám chì than, chì màu, phấn tiên và bút marker tốt. Có đường răng cưa dễ tách rời tranh để đóng khung.",
    specs: {
      "Khổ giấy": "A4 (210 × 297 mm)",
      "Định lượng": "160 gsm không axit",
      "Số tờ": "40 tờ (80 trang)",
      "Kiểu gáy": "Lò xo kép đỉnh sổ"
    }
  },
  {
    id: "SP035",
    slug: "bo-co-ve-6-cay-da-nang",
    name: "Bộ 6 cọ vẽ đầu tròn và đầu dẹt",
    category: "my-thuat",
    brand: "NÉT",
    price: 35000,
    salePrice: null,
    stock: 58,
    images: [
      "assets/images/products/SP035-1.jpg"
    ],
    colors: [],
    rating: 4.6,
    reviews: 17,
    tags: ["cọ vẽ", "bút lông vẽ", "màu nước", "acrylic", "mỹ thuật"],
    description: "Sợi lông nhân tạo đàn hồi giữ nước tốt, đầu kẹp nhôm chắc chắn không rụng lông, đáp ứng đầy đủ nhu cầu đi nét chi tiết và tô mảng lớn.",
    specs: {
      "Số lượng": "6 cọ (3 đầu tròn, 3 đầu dẹt)",
      "Chất liệu lông": "Sợi Nylon mềm",
      "Thân cọ": "Gỗ sơn phủ bóng chống ẩm",
      "Dùng cho": "Màu nước, Gouache, Acrylic"
    }
  },
  {
    id: "SP036",
    slug: "but-long-mau-2-dau-brush-marker-12-mau",
    name: "Bộ 12 bút Brush Marker 2 đầu luyện chữ",
    category: "my-thuat",
    brand: "NÉT",
    price: 96000,
    salePrice: null,
    stock: 32,
    images: [
      "assets/images/products/SP036-1.jpg"
    ],
    colors: [],
    rating: 4.8,
    reviews: 31,
    tags: ["brush marker", "calligraphy", "bút lông màu", "mỹ thuật", "trang trí"],
    description: "Một đầu cọ mềm linh hoạt viết chữ Calligraphy thanh đậm, một đầu kim 0.4mm đi viền chi tiết. Mực gốc nước dễ hòa trộn và không thấm qua giấy dày.",
    specs: {
      "Số màu": "12 màu",
      "Thiết kế": "2 đầu (Đầu Brush + Đầu Fine 0.4mm)",
      "Loại mực": "Mực gốc nước không độc hại",
      "Hộp đựng": "Hộp nhựa PP trong suốt"
    }
  },

  /* ------------------------------------------------------------------------
     8. THIẾT BỊ VĂN PHÒNG (thiet-bi) — 4 sản phẩm
     ------------------------------------------------------------------------ */
  {
    id: "SP037",
    slug: "may-tinh-khoa-hoc-casio-fx580vnx",
    name: "Máy tính khoa học bỏ túi 552 tính năng",
    category: "thiet-bi",
    brand: "Casio",
    price: 680000,
    salePrice: 645000,
    stock: 22,
    images: [
      "assets/images/products/SP037-1.jpg"
    ],
    colors: ["đen", "xanh"],
    rating: 5.0,
    reviews: 82,
    tags: ["máy tính", "casio", "khoa học", "thi cử", "sinh viên"],
    description: "Màn hình LCD độ phân giải cao hiển thị biểu thức tự nhiên như sách giáo khoa, tốc độ xử lý nhanh gấp 4 lần, được phép mang vào phòng thi.",
    specs: {
      "Số tính năng": "552 tính năng toán học",
      "Màn hình": "LCD độ phân giải 192 × 63 điểm",
      "Nguồn điện": "Pin AAA dễ thay thế",
      "Bảo hành": "Chính hãng 24 tháng"
    }
  },
  {
    id: "SP038",
    slug: "may-tinh-de-ban-12-so-deli",
    name: "Máy tính để bàn văn phòng 12 số màn hình nghiêng",
    category: "thiet-bi",
    brand: "Deli",
    price: 135000,
    salePrice: null,
    stock: 34,
    images: [
      "assets/images/products/SP038-1.jpg"
    ],
    colors: ["đen", "trắng"],
    rating: 4.7,
    reviews: 23,
    tags: ["máy tính để bàn", "kế toán", "văn phòng", "deli"],
    description: "Phím bấm lớn độ nảy êm ái, màn hình nghiêng 30 độ chống mỏi cổ và dùng nguồn kép (năng lượng mặt trời kết hợp pin) bền bỉ nhiều năm.",
    specs: {
      "Hiển thị": "12 chữ số lớn",
      "Nguồn điện": "Pin + Năng lượng mặt trời",
      "Kích thước": "150 × 120 × 32 mm",
      "Chất liệu": "Nhựa ABS mặt kim loại"
    }
  },
  {
    id: "SP039",
    slug: "bang-keo-cat-de-ban-chong-truot",
    name: "Đế cắt băng keo để bàn chống trượt",
    category: "thiet-bi",
    brand: "Plus",
    price: 48000,
    salePrice: null,
    stock: 40,
    images: [
      "assets/images/products/SP039-1.jpg"
    ],
    colors: ["xanh", "đen"],
    rating: 4.6,
    reviews: 16,
    tags: ["cắt băng keo", "đế băng keo", "thiết bị", "văn phòng"],
    description: "Thân đúc nặng tay kèm đế cao su bám bàn giúp kéo và cắt băng keo chỉ bằng một tay mà không bị xê dịch.",
    specs: {
      "Cỡ cuộn tương thích": "Băng keo rộng 12mm – 18mm",
      "Lưỡi cắt": "Thép không gỉ sắc bén",
      "Trọng lượng": "380 g",
      "Đế": "Cao su chống trượt toàn phần"
    }
  },
  {
    id: "SP040",
    slug: "may-bam-lo-giay-2-lo-deli",
    name: "Dụng cụ bấm lỗ giấy 2 lỗ có thước căn",
    category: "thiet-bi",
    brand: "Deli",
    price: 54000,
    salePrice: null,
    stock: 28,
    images: [
      "assets/images/products/SP040-1.jpg"
    ],
    colors: ["đen", "xám"],
    rating: 4.7,
    reviews: 21,
    tags: ["bấm lỗ", "đục lỗ giấy", "bìa còng", "thiết bị", "deli"],
    description: "Đục gọn 15 tờ A4 mỗi lần với khoảng cách chuẩn 80mm vừa khít mọi loại bìa còng, kèm thanh thước căn lề và khay hứng giấy vụn tiện dụng.",
    specs: {
      "Khoảng cách 2 lỗ": "80 mm tiêu chuẩn",
      "Đường kính lỗ": "6 mm",
      "Công suất đục": "15 tờ giấy 70gsm",
      "Tiện ích": "Thước căn khổ A4/B5 + Khay đựng giấy vụn"
    }
  }
];
