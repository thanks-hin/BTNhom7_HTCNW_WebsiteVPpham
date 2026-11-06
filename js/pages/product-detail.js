/* Vỹ — Chi tiết, giỏ hàng, ảnh phóng to và lịch sử đã xem. */
(async function () {
  'use strict';
  const main = document.getElementById('main-content');
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const price = value => window.formatPrice(value);
  try {
    const params = new URLSearchParams(location.search);
    const p = params.has('slug') ? await Products.getBySlug(params.get('slug')) : await Products.getById(params.get('id'));
    if (!p) {
      document.title = 'Không tìm thấy sản phẩm | Văn phòng phẩm SV';
      main.innerHTML = '<section class="text-center py-5"><h1>Không tìm thấy sản phẩm</h1><p>Sản phẩm không tồn tại hoặc đường dẫn chưa đúng.</p><a class="btn btn-primary" href="products.html">Xem danh mục sản phẩm</a></section>';
      return;
    }
    const category = (await Products.getCategories()).find(c => c.id === p.category);
    const currentPrice = p.salePrice ?? p.price;
    document.title = p.name + ' | Văn phòng phẩm SV';
    const meta = (selector, value) => document.querySelector(selector).setAttribute('content', value);
    meta('meta[name="description"]', p.description);
    meta('meta[property="og:title"]', document.title);
    meta('meta[property="og:description"]', p.description);
    meta('meta[property="og:image"]', new URL(p.images[0], location.href).href);
    meta('meta[property="og:image:alt"]', p.name);
    const canonical = new URL('product-detail.html', location.href);
    canonical.searchParams.set('slug', p.slug);
    document.querySelector('link[rel="canonical"]').href = canonical.href;
    meta('meta[property="og:url"]', canonical.href);
    const related = await Products.related(p.id);
    const saved = Store.get('sv_recent', []);
    const recentIds = Array.isArray(saved) ? [...new Set(saved.filter(id => typeof id === 'string' && id !== p.id))].slice(0, 7) : [];
    const recent = (await Promise.all(recentIds.map(id => Products.getById(id)))).filter(Boolean);
    Store.set('sv_recent', [p.id, ...recentIds]);
    const cards = products => products.map(item => `<div class="col">${renderProductCard(item)}</div>`).join('');
    main.innerHTML = `
      <nav aria-label="Đường dẫn"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="index.html">Trang chủ</a></li><li class="breadcrumb-item"><a href="products.html">${esc(category?.name || 'Sản phẩm')}</a></li><li class="breadcrumb-item active" aria-current="page">${esc(p.name)}</li></ol></nav>
      <section class="row g-4 g-xl-5 mb-5" aria-labelledby="product-title">
        <div class="col-12 col-md-6">
          <div class="sv-detail__gallery"><button type="button" class="btn w-100 p-0" data-bs-toggle="modal" data-bs-target="#image-modal" aria-label="Phóng to ảnh sản phẩm"><img id="main-image" class="sv-detail__image" src="${esc(p.images[0])}" alt="${esc(p.name)}"></button></div>
          <div class="d-flex flex-wrap gap-2 mt-3" aria-label="Chọn ảnh">${p.images.map((src,i) => `<button type="button" class="btn btn-outline-secondary sv-detail__thumb" data-image="${i}" aria-label="Xem ảnh ${i+1}" aria-pressed="${i===0}"><img src="${esc(src)}" alt="${esc(p.name)} — ảnh ${i+1}"></button>`).join('')}</div>
          <p class="small text-secondary mt-2">Bấm ảnh chính để phóng to. Ảnh minh họa cho sản phẩm mẫu.</p>
        </div>
        <div class="col-12 col-md-6">
          <p class="text-secondary">${esc(p.brand)} · Mã: ${esc(p.id)}</p><h1 id="product-title" class="h2">${esc(p.name)}</h1>
          <p aria-label="Đánh giá ${p.rating} trên 5">★ ${p.rating.toFixed(1)} / 5 · ${p.reviews} lượt đánh giá (dữ liệu mẫu)</p>
          <p class="sv-detail__price mb-1">${price(currentPrice)}</p>
          ${p.salePrice !== null ? `<p><del class="text-secondary">${price(p.price)}</del> <span class="badge text-bg-warning">Tiết kiệm ${Math.round((1-currentPrice/p.price)*100)}%</span></p>` : ''}
          <p>${esc(p.description)}</p><p class="fw-semibold">${p.stock > 0 ? `Còn hàng · ${p.stock} sản phẩm` : 'Hết hàng'}</p>
          <form id="purchase-form">
            ${p.colors.length ? `<label for="product-color" class="form-label">Màu sắc</label><select id="product-color" class="form-select mb-3" ${!p.stock?'disabled':''}>${p.colors.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select>` : ''}
            <label for="product-quantity" class="form-label">Số lượng</label>
            <div class="input-group sv-detail__quantity mb-3"><button id="decrease" type="button" class="btn btn-outline-secondary" aria-label="Giảm số lượng" ${!p.stock?'disabled':''}>−</button><input id="product-quantity" class="form-control text-center" type="number" min="1" max="${Math.max(1,p.stock)}" step="1" value="1" required ${!p.stock?'disabled':''}><button id="increase" type="button" class="btn btn-outline-secondary" aria-label="Tăng số lượng" ${!p.stock?'disabled':''}>+</button></div>
            <button id="detail-wishlist" type="button" class="btn btn-outline-secondary mb-3"></button>
            <div class="d-grid gap-2"><button type="submit" class="btn btn-primary" ${!p.stock?'disabled':''}>Thêm vào giỏ hàng</button><button id="buy-now" type="submit" class="btn btn-warning" ${!p.stock?'disabled':''}>Mua ngay</button></div>
            <p id="purchase-message" class="mt-2" role="status"></p>
          </form>
          <aside class="sv-detail__commitment mt-4"><h2 class="h5">Cam kết mua sắm</h2><p class="mb-0">Thông tin và giá bán rõ ràng. Kiểm tra màu sắc và số lượng trước khi đặt hàng.</p></aside>
        </div>
      </section>
      <section class="mb-5 sv-detail__tabs" aria-labelledby="detail-title"><h2 id="detail-title" class="h3">Thông tin chi tiết</h2>
        <ul class="nav nav-tabs" role="tablist">${[['description','Mô tả'],['specs','Thông số'],['reviews','Đánh giá']].map(([id,label],i)=>`<li class="nav-item" role="presentation"><button id="tab-${id}" class="nav-link ${i===0?'active':''}" data-bs-toggle="tab" data-bs-target="#pane-${id}" type="button" role="tab" aria-controls="pane-${id}" aria-selected="${i===0}">${label}</button></li>`).join('')}</ul>
        <div class="tab-content border border-top-0 p-3 p-md-4"><div id="pane-description" class="tab-pane fade show active" role="tabpanel" aria-labelledby="tab-description" tabindex="0"><h3 class="h5">${esc(p.name)}</h3><p>${esc(p.description)}</p></div><div id="pane-specs" class="tab-pane fade" role="tabpanel" aria-labelledby="tab-specs" tabindex="0"><table class="table"><caption>Thông số sản phẩm</caption><tbody>${Object.entries(p.specs).map(([k,v])=>`<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div><div id="pane-reviews" class="tab-pane fade" role="tabpanel" aria-labelledby="tab-reviews" tabindex="0"><p>Điểm tổng hợp: ${p.rating.toFixed(1)}/5 từ ${p.reviews} lượt đánh giá mẫu.</p><p class="mb-0">Chưa có nội dung đánh giá chi tiết. Các số liệu được dùng để minh họa trong bài tập.</p></div></div>
      </section>
      <section class="mb-5"><h2 class="h3 mb-4">Có thể bạn cũng thích</h2><div class="row row-cols-1 row-cols-md-2 row-cols-xl-4 g-3">${cards(related)}</div></section>
      ${recent.length?`<section class="mb-5"><h2 class="h3 mb-4">Sản phẩm đã xem</h2><div class="row row-cols-1 row-cols-md-2 row-cols-xl-4 g-3">${cards(recent)}</div></section>`:''}`;
    const mainImage = document.getElementById('main-image');
    const zoom = document.getElementById('zoom-image');
    zoom.src = mainImage.src; zoom.alt = p.name;
    main.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => {
      mainImage.src = p.images[Number(button.dataset.image)]; zoom.src = mainImage.src;
      main.querySelectorAll('[data-image]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    }));
    const favorite = document.getElementById('detail-wishlist');
    const updateFavorite = () => { const has = Wishlist.has(p.id); favorite.textContent = has ? '♥ Đã lưu yêu thích' : '♡ Lưu yêu thích'; favorite.setAttribute('aria-pressed', String(has)); };
    favorite.addEventListener('click', () => { Wishlist.toggle(p.id); updateFavorite(); });
    document.addEventListener('wishlist:changed', updateFavorite); updateFavorite();
    const qty = document.getElementById('product-quantity');
    for (const [id,step] of [['decrease',-1],['increase',1]]) document.getElementById(id).addEventListener('click', () => { qty.value = Math.max(1,Math.min(p.stock,(Number(qty.value)||1)+step)); });
    const form = document.getElementById('purchase-form');
    let busy = false;
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (busy || !p.stock || !form.reportValidity()) return;
      const count = Number(qty.value);
      if (!Number.isInteger(count) || count < 1 || count > p.stock) return;
      busy = true;
      const buttons = form.querySelectorAll('[type="submit"]'); buttons.forEach(b => b.disabled = true);
      const message = document.getElementById('purchase-message');
      try {
        const result = await Cart.add(p.id,count,document.getElementById('product-color')?.value || '');
        message.textContent = result.message;
        showToast(result.message,result.ok?'success':'error');
        if (result.ok && event.submitter?.id === 'buy-now') location.href = 'cart.html';
      } catch (error) { message.textContent = 'Không thể thêm sản phẩm. Vui lòng thử lại.'; console.error(error); }
      finally { busy = false; buttons.forEach(b => b.disabled = false); }
    });
  } catch (error) {
    main.innerHTML = '<h1>Không thể tải sản phẩm</h1><p>Vui lòng tải lại trang.</p><a href="products.html">Về danh mục</a>';
    console.error('[Chi tiết sản phẩm]', error);
  }
})();
