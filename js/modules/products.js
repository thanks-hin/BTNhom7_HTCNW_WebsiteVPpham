/* ==========================================================================
   products.js  |  Module quản lý dữ liệu Sản phẩm và Danh mục
   Người phụ trách: Nguyễn Hoàng Gia Vỹ
   - Đọc dữ liệu từ window.SV_DATA.products và window.SV_DATA.categories.
   - Giữ nguyên kiểu async (trả về Promise) theo mục 6 Hướng dẫn kỹ thuật.
   - Luôn trả về bản sao dữ liệu để tránh sửa nhầm dữ liệu gốc.
   ========================================================================== */

(function () {
  "use strict";

  function clone(data) {
    if (data === null || data === undefined) return data;
    return JSON.parse(JSON.stringify(data));
  }

  function normalizeText(value) {
    var raw = String(value == null ? "" : value).trim().toLowerCase();
    if (typeof window.slugify === "function") {
      return window.slugify(raw).replace(/-/g, " ");
    }
    return raw
      .replace(/đ/g, "d")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ");
  }

  function readRawProducts() {
    var list = window.SV_DATA && window.SV_DATA.products;
    if (!Array.isArray(list)) {
      console.error(
        "[Products] Thiếu dữ liệu window.SV_DATA.products. Hãy nạp js/data/products.data.js trước js/modules/products.js."
      );
      return [];
    }
    return list;
  }

  function readRawCategories() {
    var list = window.SV_DATA && window.SV_DATA.categories;
    if (!Array.isArray(list)) {
      console.error(
        "[Products] Thiếu dữ liệu window.SV_DATA.categories. Hãy nạp js/data/categories.data.js trước js/modules/products.js."
      );
      return [];
    }
    return list;
  }

  window.Products = {
    /**
     * Lấy toàn bộ danh sách sản phẩm từ window.SV_DATA.products.
     * Ví dụ: const all = await Products.load();
     */
    load: async function () {
      return clone(readRawProducts());
    },

    /**
     * Tìm một sản phẩm theo mã (ví dụ "SP001"). Không phân biệt hoa thường.
     * Ví dụ: const p = await Products.getById("SP001");
     */
    getById: async function (id) {
      var target = String(id == null ? "" : id).trim().toUpperCase();
      if (!target) return null;
      var list = readRawProducts();
      var found = list.find(function (item) {
        return item && String(item.id || "").toUpperCase() === target;
      });
      return found ? clone(found) : null;
    },

    /**
     * Tìm một sản phẩm theo slug trên URL.
     * Ví dụ: const p = await Products.getBySlug("so-tay-a5-cham-bi");
     */
    getBySlug: async function (slug) {
      var target = String(slug == null ? "" : slug).trim().toLowerCase();
      if (!target) return null;
      var list = readRawProducts();
      var found = list.find(function (item) {
        return item && String(item.slug || "").toLowerCase() === target;
      });
      return found ? clone(found) : null;
    },

    /**
     * Lọc danh sách sản phẩm theo mã danh mục (ví dụ "but-viet").
     * Nếu không truyền categoryId hoặc truyền "all", trả về toàn bộ sản phẩm.
     */
    getByCategory: async function (categoryId) {
      var target = String(categoryId == null ? "" : categoryId).trim().toLowerCase();
      var list = readRawProducts();
      if (!target || target === "all") {
        return clone(list);
      }
      var filtered = list.filter(function (item) {
        return item && String(item.category || "").toLowerCase() === target;
      });
      return clone(filtered);
    },

    /**
     * Tìm kiếm sản phẩm theo tên, thương hiệu, nhãn (tags) — không phân biệt hoa thường,
     * hỗ trợ cả từ khóa có dấu và không dấu.
     * Ví dụ: const items = await Products.search("bút");
     */
    search: async function (q) {
      var list = readRawProducts();
      var query = String(q == null ? "" : q).trim().toLowerCase();
      if (!query) return clone(list);

      var queryNoAccent = normalizeText(query);

      var results = list.filter(function (item) {
        if (!item) return false;
        var name = String(item.name || "").toLowerCase();
        var brand = String(item.brand || "").toLowerCase();
        var tags = Array.isArray(item.tags) ? item.tags.join(" ").toLowerCase() : "";
        var haystack = name + " " + brand + " " + tags;

        if (haystack.indexOf(query) !== -1) return true;
        if (queryNoAccent && normalizeText(haystack).indexOf(queryNoAccent) !== -1) {
          return true;
        }
        return false;
      });

      return clone(results);
    },

    /**
     * Lấy danh sách sản phẩm cùng danh mục (trừ chính sản phẩm đó).
     * limit mặc định là 4.
     * Ví dụ: const rel = await Products.related("SP001", 4);
     */
    related: async function (id, limit) {
      var max = Number(limit) > 0 ? Math.floor(Number(limit)) : 4;
      var target = String(id == null ? "" : id).trim().toUpperCase();
      if (!target) return [];

      var list = readRawProducts();
      var current = list.find(function (item) {
        return item && String(item.id || "").toUpperCase() === target;
      });
      if (!current) return [];

      var sameCategory = list.filter(function (item) {
        return (
          item &&
          item.category === current.category &&
          String(item.id || "").toUpperCase() !== target
        );
      });

      return clone(sameCategory.slice(0, max));
    },

    /**
     * Lấy danh sách 8 danh mục từ window.SV_DATA.categories.
     * Ví dụ: const cats = await Products.getCategories();
     */
    getCategories: async function () {
      return clone(readRawCategories());
    }
  };
})();
