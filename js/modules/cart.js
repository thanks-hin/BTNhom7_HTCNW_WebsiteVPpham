/* ==========================================================================
   cart.js  |  Module Cart (giỏ hàng)
   Người phụ trách: Ngà.  Khóa localStorage: sv_cart.

   Giỏ chỉ lưu { id, qty, color }. Tên và giá luôn lấy lại từ Products theo id.
   Hai món cùng id và cùng color là MỘT món (cộng dồn số lượng).
   Mỗi hàm làm thay đổi giỏ đều phát sự kiện "cart:changed".

   KIỂU HÀM:  add, update, subtotal là async (dùng await);
              remove, get, count, clear là sync.

   QUY ƯỚC MÀU:
   - Sản phẩm không có lựa chọn màu (colors rỗng): color luôn lưu là "".
   - Sản phẩm có màu mà không truyền color: tự chọn màu đầu tiên (để nút
     "Thêm giỏ" ở thẻ sản phẩm vẫn chạy được).
   - Truyền color không có trong colors của sản phẩm: báo lỗi.

   PHỤ THUỘC (tìm lúc gọi hàm, nên thứ tự nạp không quan trọng):
   Products (getById), Store (nếu chưa có thì dùng thẳng localStorage).

   TEST TRONG CONSOLE (xem thêm cuối file):
     await Cart.add("SP001", 2, "xanh")   // { ok: true, ... }
     Cart.get()                           // [{ id:"SP001", qty:2, color:"xanh" }]
   ========================================================================== */
(function () {
  "use strict";

  var KEY = "sv_cart";

  /* ---------- Đọc / ghi giỏ ---------- */

  function readRaw() {
    try {
      if (window.Store && typeof window.Store.get === "function") {
        return window.Store.get(KEY, []);
      }
      var text = window.localStorage.getItem(KEY);
      return text ? JSON.parse(text) : [];
    } catch (e) {
      return [];
    }
  }

  // Luôn trả về mảng sạch: bỏ món hỏng, ép kiểu, dữ liệu hỏng không làm sập trang.
  function load() {
    var raw = readRaw();
    if (!Array.isArray(raw)) return [];
    return raw
      .filter(function (it) {
        return it && typeof it.id === "string" && Number.isInteger(it.qty) && it.qty > 0;
      })
      .map(function (it) {
        return { id: it.id, qty: it.qty, color: typeof it.color === "string" ? it.color : "" };
      });
  }

  function save(items) {
    var ok = true;
    try {
      if (window.Store && typeof window.Store.set === "function") {
        ok = window.Store.set(KEY, items) !== false;
      } else {
        window.localStorage.setItem(KEY, JSON.stringify(items));
      }
    } catch (e) {
      ok = false;
    }
    if (!ok) {
      console.error("[Cart] Không ghi được giỏ hàng vào localStorage.");
      return false;
    }
    document.dispatchEvent(new CustomEvent("cart:changed"));
    return true;
  }

  /* ---------- Hàm hỗ trợ ---------- */

  function fail(message) {
    return { ok: false, message: message };
  }

  function indexOfItem(items, id, color) {
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id && items[i].color === color) return i;
    }
    return -1;
  }

  // Số lượng hợp lệ = số nguyên >= 1. Không hợp lệ thì trả 0.
  function toQty(value) {
    var n = Number(value);
    return Number.isInteger(n) && n >= 1 ? n : 0;
  }

  async function getProduct(id) {
    if (!window.Products || typeof window.Products.getById !== "function") {
      console.error("[Cart] Thiếu module Products (kiểm tra thứ tự nạp script).");
      return null;
    }
    return window.Products.getById(id);
  }

  // Trả về màu chuẩn để lưu, hoặc null nếu màu không hợp lệ.
  function resolveColor(product, color) {
    var colors = Array.isArray(product.colors) ? product.colors : [];
    if (colors.length === 0) return "";
    var wanted = String(color == null ? "" : color).trim().toLowerCase();
    if (wanted === "") return colors[0];
    for (var i = 0; i < colors.length; i++) {
      if (String(colors[i]).toLowerCase() === wanted) return colors[i];
    }
    return null;
  }

  function unitPrice(product) {
    return product.salePrice !== null && product.salePrice !== undefined
      ? product.salePrice
      : product.price;
  }

  /* ---------- Các hàm công khai ---------- */

  // Thêm món. Cùng id + color thì cộng dồn; không cho vượt tồn kho.
  async function add(id, qty, color) {
    var n = toQty(qty === undefined ? 1 : qty);
    if (!n) return fail("Số lượng không hợp lệ");

    var product = await getProduct(id);
    if (!product) return fail("Không tìm thấy sản phẩm");

    var stock = Number(product.stock) || 0;
    if (stock <= 0) return fail("Sản phẩm đã hết hàng");

    var resolved = resolveColor(product, color);
    if (resolved === null) return fail("Màu bạn chọn không có cho sản phẩm này");

    var items = load();
    var i = indexOfItem(items, product.id, resolved);
    var current = i >= 0 ? items[i].qty : 0;

    if (current + n > stock) {
      var left = stock - current;
      return fail(
        left > 0
          ? "Chỉ có thể thêm tối đa " + left + " sản phẩm nữa (tồn kho " + stock + ")"
          : "Bạn đã có đủ số lượng tồn kho (" + stock + ") trong giỏ"
      );
    }

    if (i >= 0) items[i].qty = current + n;
    else items.push({ id: product.id, qty: n, color: resolved });

    if (!save(items)) return fail("Không lưu được giỏ hàng");
    return { ok: true, message: "Đã thêm vào giỏ hàng" };
  }

  // Xóa một món (theo id + color).
  function remove(id, color) {
    var c = color == null ? "" : String(color);
    var items = load();
    var kept = items.filter(function (it) {
      return !(it.id === id && it.color === c);
    });
    if (kept.length !== items.length) save(kept);
  }

  // Đổi số lượng. qty bằng 0 thì xóa món; kiểm tra tồn kho.
  async function update(id, color, qty) {
    var c = color == null ? "" : String(color);
    var n = Number(qty);
    if (!Number.isInteger(n) || n < 0) return fail("Số lượng không hợp lệ");

    var items = load();
    var i = indexOfItem(items, id, c);
    if (i < 0) return fail("Món này không có trong giỏ");

    if (n === 0) {
      remove(id, c);
      return { ok: true, message: "Đã xóa khỏi giỏ hàng" };
    }

    var product = await getProduct(id);
    if (!product) return fail("Không tìm thấy sản phẩm");
    var stock = Number(product.stock) || 0;
    if (n > stock) return fail("Chỉ còn " + stock + " sản phẩm trong kho");

    items[i].qty = n;
    if (!save(items)) return fail("Không lưu được giỏ hàng");
    return { ok: true, message: "Đã cập nhật số lượng" };
  }

  // Lấy cả giỏ (bản sao, sửa kết quả không ảnh hưởng giỏ thật).
  function get() {
    return load();
  }

  // Tổng số lượng của mọi món.
  function count() {
    return load().reduce(function (sum, it) {
      return sum + it.qty;
    }, 0);
  }

  // Tiền hàng tạm tính, dùng giá bán thực tế (salePrice nếu có). Món không còn trong dữ liệu bị bỏ qua.
  async function subtotal() {
    var items = load();
    var products = await Promise.all(
      items.map(function (it) {
        return getProduct(it.id);
      })
    );
    var total = 0;
    items.forEach(function (it, idx) {
      var p = products[idx];
      if (p) total += unitPrice(p) * it.qty;
    });
    return total;
  }

  function clear() {
    save([]);
  }

  window.Cart = {
    add: add,
    remove: remove,
    update: update,
    get: get,
    count: count,
    subtotal: subtotal,
    clear: clear
  };
})();

/* ==========================================================================
   8 TÌNH HUỐNG TEST (dán lần lượt vào Console, trang đã nạp products + cart.js)
   0) Cart.clear()
   1) Thêm món mới:      await Cart.add("SP001", 2, "xanh");  Cart.count()  // 2
   2) Thêm món trùng:    await Cart.add("SP001", 1, "xanh");  Cart.get()    // 1 dòng, qty 3
   3) Khác màu:          await Cart.add("SP001", 1, "đen");   Cart.get()    // 2 dòng
   4) Vượt tồn kho:      await Cart.add("SP004", 9999, "đen") // { ok:false, ... }
   5) Hết hàng:          await Cart.add("SP003", 1)           // { ok:false, ... }
   6) Đổi số lượng:      await Cart.update("SP001", "xanh", 5); Cart.get()
   7) Xóa một món:       Cart.remove("SP001", "đen");  Cart.update("SP001","xanh",0)
   8) Tạm tính, xóa hết: await Cart.subtotal();  Cart.clear();  Cart.count() // 0
   Số trên icon giỏ ở header phải đổi theo mỗi bước (sự kiện cart:changed).
   ========================================================================== */
