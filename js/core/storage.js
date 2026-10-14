/* Kho localStorage dùng chung. Mọi khóa của dự án bắt đầu bằng sv_. */
window.Store = {
  /** Ví dụ: Store.get('sv_cart', []) => [] khi chưa có dữ liệu. */
  get(key, fallback = null) {
    if (typeof key !== 'string' || !key.startsWith('sv_')) {
      console.warn('[Store.get] Khóa phải bắt đầu bằng sv_');
      return fallback;
    }
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (error) {
      console.warn(`[Store.get] Không đọc được ${key}; sử dụng giá trị mặc định.`, error);
      return fallback;
    }
  },

  /** Ví dụ: Store.set('sv_demo', { a: 1 }); Store.get('sv_demo', {}).a === 1 */
  set(key, value) {
    if (typeof key !== 'string' || !key.startsWith('sv_')) {
      console.warn('[Store.set] Khóa phải bắt đầu bằng sv_');
      return false;
    }
    try {
      const raw = JSON.stringify(value);
      if (raw === undefined) return false;
      localStorage.setItem(key, raw);
      return true;
    } catch (error) {
      console.warn(`[Store.set] Không ghi được ${key}.`, error);
      return false;
    }
  },

  /** Ví dụ: Store.remove('sv_demo'); Store.get('sv_demo', null) === null */
  remove(key) {
    if (typeof key !== 'string' || !key.startsWith('sv_')) {
      console.warn('[Store.remove] Khóa phải bắt đầu bằng sv_');
      return;
    }
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.warn(`[Store.remove] Không xóa được ${key}.`, error);
    }
  }
};
