/* Kho localStorage dùng chung. Mọi khóa của dự án bắt đầu bằng sv_. */
window.Store = {
  /** Ví dụ: Store.get('sv_cart', []) => [] khi chưa có dữ liệu. */
  get(key, fallback = null) {
    if (typeof key !== "string" || !key.startsWith("sv_")) {
      console.warn("[Store.get] Khóa phải bắt đầu bằng sv_");
      return fallback;
    }
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      try {
        return JSON.parse(raw);
      } catch (_) {
        // raw không phải JSON — trả nguyên chuỗi
        return raw;
      }
    } catch (error) {
      console.warn(
        `[Store.get] Không đọc được ${key}; sử dụng giá trị mặc định.`,
        error,
      );
      return fallback;
    }
  },

  /** Ví dụ: Store.set('sv_demo', { a: 1 }); Store.get('sv_demo', {}).a === 1 */
  set(key, value) {
    if (typeof key !== "string" || !key.startsWith("sv_")) {
      console.warn("[Store.set] Khóa phải bắt đầu bằng sv_");
      return false;
    }
    try {
      if (typeof value === "string") {
        localStorage.setItem(key, value);
      } else {
        localStorage.setItem(key, JSON.stringify(value));
      }
      return true;
    } catch (error) {
      console.warn(`[Store.set] Không ghi được ${key}.`, error);
      return false;
    }
  },

  remove(key) {
    if (typeof key !== "string" || !key.startsWith("sv_")) {
      console.warn("[Store.remove] Khóa phải bắt đầu bằng sv_");
      return;
    }
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.warn(`[Store.remove] Không xóa được ${key}.`, error);
    }
  },
};
