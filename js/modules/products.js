/* Vỹ — API sản phẩm. Đọc dữ liệu tại lúc gọi; trả bản sao để tránh sửa dữ liệu gốc. */
(function () {
  'use strict';
  function read(key) {
    const value = window.SV_DATA && window.SV_DATA[key];
    if (!Array.isArray(value)) {
      console.error('[Products] Thiếu SV_DATA.' + key + '. Hãy nạp js/data/' + key + '.data.js trước module.');
      return [];
    }
    return JSON.parse(JSON.stringify(value));
  }

  function normalizeSearch(value) {
    return String(value ?? '')
      .trim()
      .toLocaleLowerCase('vi')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/\s+/g, ' ');
  }

  window.Products = {
    async load() { return read('products'); },
    async getById(id) { return read('products').find(p => p.id === id) || null; },
    async getBySlug(slug) { return read('products').find(p => p.slug === slug) || null; },
    async getByCategory(id) { return read('products').filter(p => p.category === id); },
    async search(query) {
      const key = normalizeSearch(query);
      const products = read('products');
      if (!key) return products;
      return products.filter(product => {
        const tags = Array.isArray(product.tags) ? product.tags : [];
        const searchableText = [product.name, product.brand, ...tags].join(' ');
        return normalizeSearch(searchableText).includes(key);
      });
    },
    async related(id, limit = 4) {
      const products = read('products');
      const current = products.find(p => p.id === id);
      const count = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : 4;
      if (!current?.category) return [];
      return products.filter(p => p.category === current.category && p.id !== id).slice(0, count);
    },
    async getCategories() { return read('categories'); }
  };
})();
