/* Vỹ — Chi tiết, giỏ hàng, ảnh phóng to và lịch sử đã xem. */
(async function () {
  'use strict';
  const main = document.getElementById('main-content');
  if (!main) return;

  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fallbackPrice = new Intl.NumberFormat('vi-VN');
  const price = value => typeof window.formatPrice === 'function'
    ? window.formatPrice(value)
    : fallbackPrice.format(value) + 'đ';

  function ensureGlobal(name, ...methods) {
    const api = window[name];
    if (api && methods.every(method => typeof api[method] === 'function')) return api;
    console.warn(`[PDP] API không khả dụng: ${name}`);
    return null;
  }

  function safeToast(message, type) {
    if (typeof window.showToast !== 'function' || !window.bootstrap?.Toast) return;
    try {
      window.showToast(message, type);
    } catch (error) {
      console.warn('[PDP] Không thể hiện thông báo nổi.', error);
    }
  }

  async function readOptionalList(api, method, ...args) {
    if (typeof api[method] !== 'function') return [];
    try {
      const result = await api[method](...args);
      return Array.isArray(result) ? result : [];
    } catch (error) {
      console.warn(`[PDP] Không thể đọc ${method}.`, error);
      return [];
    }
  }

  function bindGallery(images, name) {
    const link = document.getElementById('zoom-link');
    if (!link) return;

    const mainImage = document.getElementById('main-image');
    const placeholder = document.getElementById('main-image-placeholder');
    const thumbs = main.querySelectorAll('[data-image]');
    mainImage.addEventListener('error', () => {
      mainImage.hidden = true;
      placeholder.hidden = false;
      link.removeAttribute('href');
    });
    thumbs.forEach(button => {
      const image = button.querySelector('img');
      const showPlaceholder = () => {
        const label = document.createElement('span');
        label.textContent = '▧ Ảnh lỗi';
        button.replaceChildren(label);
        button.setAttribute('aria-label', `Ảnh ${Number(button.dataset.image) + 1} không tải được`);
      };
      image.addEventListener('error', showPlaceholder, { once: true });
      if (image.complete && !image.naturalWidth) showPlaceholder();
      button.addEventListener('click', () => {
        const source = images[Number(button.dataset.image)];
        if (mainImage.getAttribute('src') !== source) {
          mainImage.hidden = false;
          placeholder.hidden = true;
          link.href = source;
          mainImage.src = source;
        }
        thumbs.forEach(thumb => thumb.setAttribute('aria-pressed', String(thumb === button)));
      });
    });
    if (mainImage.complete && !mainImage.naturalWidth) mainImage.dispatchEvent(new Event('error'));

    const modal = document.getElementById('image-modal');
    const zoom = document.getElementById('zoom-image');
    link.addEventListener('click', event => {
      if (!link.hasAttribute('href')) return;
      const Modal = window.bootstrap?.Modal;
      if (!modal || !zoom || typeof Modal?.getOrCreateInstance !== 'function') return;
      try {
        zoom.src = mainImage.src;
        zoom.alt = name;
        Modal.getOrCreateInstance(modal).show(link);
        modal.addEventListener('hidden.bs.modal', () => link.focus(), { once: true });
        event.preventDefault();
      } catch (error) {
        console.warn('[PDP] Không thể mở hộp thoại ảnh.', error);
      }
    });
  }

  async function loadRecent(productsApi, productId) {
    const store = ensureGlobal('Store', 'get', 'set');
    if (!store) return [];
    try {
      const saved = store.get('sv_recent', []);
      const ids = Array.isArray(saved)
        ? [...new Set(saved.filter(id => typeof id === 'string' && id !== productId))].slice(0, 7)
        : [];
      const products = await Promise.all(ids.map(id => productsApi.getById(id)));
      store.set('sv_recent', [productId, ...ids]);
      return products.filter(Boolean);
    } catch (error) {
      console.warn('[PDP] Không thể tải lịch sử xem.', error);
      return [];
    }
  }

  try {
    const productsApi = ensureGlobal('Products', 'getById', 'getBySlug');
    if (!productsApi) throw new Error('Thiếu module sản phẩm');
    const params = new URLSearchParams(location.search);
    const p = params.has('slug')
      ? await productsApi.getBySlug(params.get('slug'))
      : await productsApi.getById(params.get('id'));
    if (!p) {
      document.title = 'Không tìm thấy sản phẩm | Văn phòng phẩm SV';
      main.innerHTML = '<section class="text-center py-5"><h1>Không tìm thấy sản phẩm</h1><p>Sản phẩm không tồn tại hoặc đường dẫn chưa đúng.</p><a class="btn btn-primary" href="products.html">Xem danh mục sản phẩm</a></section>';
      return;
    }
    const images = Array.isArray(p.images) ? p.images.filter(src => typeof src === 'string' && src.trim()) : [];
    const colors = Array.isArray(p.colors) ? p.colors : [];
    const rating = Number(p.rating) || 0;
    const stock = Math.max(0, Number(p.stock) || 0);
    const cart = ensureGlobal('Cart', 'add');
    const wishlist = ensureGlobal('Wishlist', 'has', 'toggle');
    const canBuy = stock > 0 && cart !== null;
    const hasTabs = typeof window.bootstrap?.Tab?.getOrCreateInstance === 'function';
    const categories = await readOptionalList(productsApi, 'getCategories');
    const category = categories.find(c => c.id === p.category);
    const currentPrice = p.salePrice ?? p.price;
    document.title = p.name + ' | Văn phòng phẩm SV';
    const meta = (selector, value) => document.querySelector(selector).setAttribute('content', value);
    meta('meta[name="description"]', p.description);
    meta('meta[property="og:title"]', document.title);
    meta('meta[property="og:description"]', p.description);
    if (images.length) {
      meta('meta[property="og:image"]', new URL(images[0], location.href).href);
      meta('meta[property="og:image:alt"]', p.name);
    }
    const canonical = new URL('product-detail.html', location.href);
    canonical.searchParams.set('slug', p.slug);
    document.querySelector('link[rel="canonical"]').href = canonical.href;
    meta('meta[property="og:url"]', canonical.href);
    const related = await readOptionalList(productsApi, 'related', p.id);
    const recent = await loadRecent(productsApi, p.id);
    const cards = products => Array.isArray(products) ? products.map(item => {
      const href = 'product-detail.html?id=' + encodeURIComponent(item.id);
      const fallback = `<a class="d-block border rounded p-3 h-100" href="${href}">${esc(item.name)}</a>`;
      return `<div class="col">${typeof window.renderProductCard === 'function' ? window.renderProductCard(item) : fallback}</div>`;
    }).join('') : '';
    const relatedCards = cards(related);
    const recentCards = cards(recent);
    main.innerHTML = `
      <nav aria-label="Đường dẫn"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="index.html">Trang chủ</a></li><li class="breadcrumb-item"><a href="products.html">${esc(category?.name || 'Sản phẩm')}</a></li><li class="breadcrumb-item active" aria-current="page">${esc(p.name)}</li></ol></nav>
      <section class="row g-4 g-xl-5 mb-5" aria-labelledby="product-title">
        <div class="col-12 col-md-6">
          <div class="sv-detail__gallery">
            ${images.length ? `<a id="zoom-link" class="d-block" href="${esc(images[0])}" target="_blank" rel="noopener" aria-label="Phóng to ảnh sản phẩm"><img id="main-image" class="sv-detail__image" src="${esc(images[0])}" alt="${esc(p.name)}"></a>` : ''}
            <p id="main-image-placeholder" class="p-5 mb-0 text-center text-secondary" ${images.length ? 'hidden' : ''}>Ảnh sản phẩm không khả dụng.</p>
          </div>
          ${images.length ? `<div class="d-flex flex-wrap gap-2 mt-3" aria-label="Chọn ảnh">${images.map((src,i) => `<button type="button" class="btn btn-outline-secondary sv-detail__thumb" data-image="${i}" aria-label="Xem ảnh ${i+1}" aria-pressed="${i===0}"><img src="${esc(src)}" alt="${esc(p.name)} — ảnh ${i+1}"></button>`).join('')}</div><p class="small text-secondary mt-2">Bấm ảnh chính để phóng to. Ảnh minh họa cho sản phẩm mẫu.</p>` : ''}
        </div>
        <div class="col-12 col-md-6">
          <p class="text-secondary">${esc(p.brand)} · Mã: ${esc(p.id)}</p><h1 id="product-title" class="h2">${esc(p.name)}</h1>
          <p aria-label="Đánh giá ${rating} trên 5">★ ${rating.toFixed(1)} / 5 · ${esc(p.reviews ?? 0)} lượt đánh giá (dữ liệu mẫu)</p>
          <p class="sv-detail__price mb-1">${esc(price(currentPrice))}</p>
          ${currentPrice < p.price ? `<p><del class="text-secondary">${esc(price(p.price))}</del> <span class="badge text-bg-warning">Tiết kiệm ${Math.round((1-currentPrice/p.price)*100)}%</span></p>` : ''}
          <p>${esc(p.description)}</p><p class="fw-semibold">${stock > 0 ? `Còn hàng · ${stock} sản phẩm` : 'Hết hàng'}</p>
          <form id="purchase-form">
            ${colors.length ? `<label for="product-color" class="form-label">Màu sắc</label><select id="product-color" class="form-select mb-3" ${canBuy ? '' : 'disabled'}>${colors.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select>` : ''}
            <label for="product-quantity" class="form-label">Số lượng</label>
            <div class="input-group sv-detail__quantity mb-3"><button id="decrease" type="button" class="btn btn-outline-secondary" aria-label="Giảm số lượng" ${canBuy ? '' : 'disabled'}>−</button><input id="product-quantity" class="form-control text-center" type="number" min="1" max="${Math.max(1, stock)}" step="1" value="1" required ${canBuy ? '' : 'disabled'}><button id="increase" type="button" class="btn btn-outline-secondary" aria-label="Tăng số lượng" ${canBuy ? '' : 'disabled'}>+</button></div>
            <button id="detail-wishlist" type="button" class="btn btn-outline-secondary mb-3" ${wishlist ? '' : 'disabled'}>${wishlist ? '♡ Lưu yêu thích' : 'Yêu thích không khả dụng'}</button>
            <p id="wishlist-message" role="status" class="mb-0"></p>
            <div class="d-grid gap-2"><button type="submit" class="btn btn-primary" ${canBuy ? '' : 'disabled'}>Thêm vào giỏ hàng</button><button id="buy-now" type="submit" class="btn btn-warning" ${canBuy ? '' : 'disabled'}>Mua ngay</button></div>
            <p id="purchase-message" class="mt-2" role="status">${cart ? '' : 'Tính năng giỏ hàng đang không khả dụng.'}</p>
          </form>
          <aside class="sv-detail__commitment mt-4"><h2 class="h5">Cam kết mua sắm</h2><p class="mb-0">Thông tin và giá bán rõ ràng. Kiểm tra màu sắc và số lượng trước khi đặt hàng.</p></aside>
        </div>
      </section>
      <section class="mb-5 sv-detail__tabs" aria-labelledby="detail-title"><h2 id="detail-title" class="h3">Thông tin chi tiết</h2>
        ${hasTabs ? `<ul class="nav nav-tabs" role="tablist">${[['description','Mô tả'],['specs','Thông số'],['reviews','Đánh giá']].map(([id,label],i)=>`<li class="nav-item" role="presentation"><button id="tab-${id}" class="nav-link ${i===0?'active':''}" data-bs-toggle="tab" data-bs-target="#pane-${id}" type="button" role="tab" aria-controls="pane-${id}" aria-selected="${i===0}">${label}</button></li>`).join('')}</ul>` : ''}
        <div class="${hasTabs ? 'tab-content border-top-0' : ''} border p-3 p-md-4">
          <div id="pane-description" ${hasTabs ? 'class="tab-pane fade show active" role="tabpanel" aria-labelledby="tab-description" tabindex="0"' : ''}>
            <h3 class="h5">Mô tả</h3><p>${esc(p.description)}</p>
          </div>
          <div id="pane-specs" ${hasTabs ? 'class="tab-pane fade" role="tabpanel" aria-labelledby="tab-specs" tabindex="0"' : ''}>
            <h3 class="h5">Thông số</h3>
            <table class="table"><caption>Thông số sản phẩm</caption><tbody>${Object.entries(p.specs ?? {}).map(([k,v])=>`<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
          </div>
          <div id="pane-reviews" ${hasTabs ? 'class="tab-pane fade" role="tabpanel" aria-labelledby="tab-reviews" tabindex="0"' : ''}>
            <h3 class="h5">Đánh giá</h3>
            <p>Điểm tổng hợp: ${rating.toFixed(1)}/5 từ ${esc(p.reviews ?? 0)} lượt đánh giá mẫu.</p>
            <p class="mb-0">Chưa có nội dung đánh giá chi tiết. Các số liệu được dùng để minh họa trong bài tập.</p>
          </div>
        </div>
      </section>
      ${relatedCards ? `<section class="mb-5"><h2 class="h3 mb-4">Có thể bạn cũng thích</h2><div class="row row-cols-1 row-cols-md-2 row-cols-xl-4 g-3">${relatedCards}</div></section>` : ''}
      ${recentCards ? `<section class="mb-5"><h2 class="h3 mb-4">Sản phẩm đã xem</h2><div class="row row-cols-1 row-cols-md-2 row-cols-xl-4 g-3">${recentCards}</div></section>` : ''}`;
    bindGallery(images, p.name);

    if (wishlist) {
      const favorite = document.getElementById('detail-wishlist');
      const message = document.getElementById('wishlist-message');
      const updateFavorite = () => {
        try {
          const saved = wishlist.has(p.id);
          favorite.textContent = saved ? '♥ Đã lưu yêu thích' : '♡ Lưu yêu thích';
          favorite.setAttribute('aria-pressed', String(saved));
        } catch (error) {
          favorite.disabled = true;
          message.textContent = 'Tính năng yêu thích đang không khả dụng.';
          console.warn('[PDP] Không thể đọc danh sách yêu thích.', error);
        }
      };
      favorite.addEventListener('click', () => {
        try {
          wishlist.toggle(p.id);
          message.textContent = '';
          updateFavorite();
        } catch (error) {
          message.textContent = 'Không thể cập nhật yêu thích. Vui lòng thử lại.';
          console.warn('[PDP] Không thể cập nhật yêu thích.', error);
        }
      });
      document.addEventListener('wishlist:changed', updateFavorite);
      updateFavorite();
    }
    const qty = document.getElementById('product-quantity');
    for (const [id, step] of [['decrease', -1], ['increase', 1]]) {
      document.getElementById(id).addEventListener('click', () => {
        qty.value = Math.max(1, Math.min(stock, (Number(qty.value) || 1) + step));
      });
    }
    const form = document.getElementById('purchase-form');
    let busy = false;
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (busy || !canBuy || !form.reportValidity()) return;
      const count = Number(qty.value);
      if (!Number.isInteger(count) || count < 1 || count > stock) return;
      busy = true;
      const buttons = form.querySelectorAll('[type="submit"]'); buttons.forEach(b => b.disabled = true);
      const message = document.getElementById('purchase-message');
      try {
        const color = document.getElementById('product-color')?.value || '';
        const result = await cart.add(p.id, count, color);
        const ok = result?.ok === true;
        const feedback = result?.message || (ok ? 'Đã thêm vào giỏ hàng.' : 'Không thể thêm sản phẩm. Vui lòng thử lại.');
        message.textContent = feedback;
        safeToast(feedback, ok ? 'success' : 'error');
        if (ok && event.submitter?.id === 'buy-now') location.href = 'cart.html';
      } catch (error) { message.textContent = 'Không thể thêm sản phẩm. Vui lòng thử lại.'; console.error(error); }
      finally { busy = false; buttons.forEach(b => b.disabled = false); }
    });
  } catch (error) {
    main.innerHTML = '<h1>Không thể tải sản phẩm</h1><p>Vui lòng tải lại trang.</p><a href="products.html">Về danh mục</a>';
    console.error('[Chi tiết sản phẩm]', error);
  }
})();
