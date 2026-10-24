/* ==========================================================================
   product-detail.js  |  Xử lý nghiệp vụ trang Chi tiết sản phẩm (Trang 4)
   Người phụ trách: Nguyễn Hoàng Gia Vỹ
   - Đọc ?slug= hoặc ?id= từ URL; nếu không truyền trên URL thì hiển thị sản phẩm
     mặc định đầu tiên để dễ xem thử, còn nếu truyền sai slug/id thì hiện
     thông báo "Không tìm thấy sản phẩm".
   - Hiển thị thư viện ảnh + 4 góc xem (thumbnails) + hộp thoại phóng to (Modal).
   - Chọn màu sắc, chọn số lượng (+/-) có kiểm tra tồn kho, thêm giỏ (Cart.add),
     mua ngay, yêu thích (Wishlist.toggle).
   - Hiển thị 3 tab Bootstrap (Mô tả, Thông số, Đánh giá).
   - Hiển thị sản phẩm liên quan (Products.related) và sản phẩm đã xem (sv_recent).
   ========================================================================== */

(function () {
  "use strict";

  var CATEGORY_ICONS = {
    "but-viet": "✒",
    "so-vo": "▤",
    "giay-in": "📄",
    "dung-cu": "✂",
    "bia-file": "📁",
    "dung-cu-hoc-tap": "📐",
    "my-thuat": "🎨",
    "thiet-bi": "🖩"
  };

  var state = {
    product: null,
    categories: [],
    selectedColor: "",
    quantity: 1,
    activeSlideIndex: 0,
    gallerySlides: []
  };

  function money(n) {
    if (typeof window.formatPrice === "function") {
      return window.formatPrice(n);
    }
    var num = Number(n) || 0;
    return num.toLocaleString("vi-VN") + "đ";
  }

  function actualPrice(p) {
    if (!p) return 0;
    return typeof p.salePrice === "number" && p.salePrice >= 0
      ? p.salePrice
      : Number(p.price) || 0;
  }

  function renderStarText(rating) {
    var r = Math.max(0, Math.min(5, Number(rating) || 0));
    var full = Math.round(r);
    return "★★★★★".slice(0, full) + "☆☆☆☆☆".slice(0, 5 - full);
  }

  function getCategoryName(categoryId) {
    var found = state.categories.find(function (c) {
      return c && c.id === categoryId;
    });
    return found ? found.name : "Văn phòng phẩm";
  }

  function buildGallerySlides(product) {
    var rawImages = Array.isArray(product.images) ? product.images : [];
    var labels = ["Ảnh chính • Toàn cảnh", "Góc nhìn 2 • Chi tiết", "Góc nhìn 3 • Chất liệu", "Góc nhìn 4 • Thực tế"];
    var slides = [];

    for (var i = 0; i < 4; i++) {
      slides.push({
        index: i,
        src: rawImages[i] || rawImages[0] || "",
        label: labels[i] || "Ảnh " + (i + 1),
        shortLabel: i === 0 ? "Chính" : "Góc " + (i + 1)
      });
    }
    return slides;
  }

  /* ------------------------------------------------------------------------
     1. CẬP NHẬT SEO & BREADCRUMB
     ------------------------------------------------------------------------ */
  function updateSeoAndBreadcrumb(product) {
    var catName = getCategoryName(product.category);
    document.title = product.name + " | NÉT Stationery – Văn phòng phẩm SV";

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && product.description) {
      metaDesc.setAttribute("content", product.description);
    }
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", product.name + " | NÉT Stationery");
    }
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && product.description) {
      ogDesc.setAttribute("content", product.description);
    }

    var breadcrumb = document.getElementById("pdp-breadcrumb");
    if (!breadcrumb) return;
    breadcrumb.replaceChildren();

    var liHome = document.createElement("li");
    liHome.className = "breadcrumb-item";
    var aHome = document.createElement("a");
    aHome.href = "index.html";
    aHome.textContent = "Trang chủ";
    liHome.appendChild(aHome);

    var liCat = document.createElement("li");
    liCat.className = "breadcrumb-item";
    var aCat = document.createElement("a");
    aCat.href = "products.html?category=" + encodeURIComponent(product.category || "");
    aCat.textContent = catName;
    liCat.appendChild(aCat);

    var liCurrent = document.createElement("li");
    liCurrent.className = "breadcrumb-item active";
    liCurrent.setAttribute("aria-current", "page");
    liCurrent.textContent = product.name;

    breadcrumb.append(liHome, liCat, liCurrent);
  }

  /* ------------------------------------------------------------------------
     2. THƯ VIỆN ẢNH & MODAL PHÓNG TO
     ------------------------------------------------------------------------ */
  function renderMediaInto(container, product, slide, isLarge) {
    container.replaceChildren();
    var iconSymbol = CATEGORY_ICONS[product.category] || "✎";

    function showPlaceholder() {
      container.replaceChildren();
      var box = document.createElement("div");
      box.className = "sv-pdp-gallery__placeholder";

      var icon = document.createElement("span");
      icon.className = "sv-pdp-gallery__placeholder-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = iconSymbol;

      var title = document.createElement("span");
      title.className = "sv-pdp-gallery__placeholder-title";
      title.textContent = product.name;

      var sub = document.createElement("span");
      sub.className = "sv-pdp-gallery__placeholder-sub";
      sub.textContent = slide.label + " • Mã " + product.id;

      box.append(icon, title, sub);
      container.appendChild(box);
    }

    if (!slide.src) {
      showPlaceholder();
      return;
    }

    var img = document.createElement("img");
    img.className = isLarge ? "img-fluid rounded" : "sv-pdp-gallery__main-img";
    img.src = slide.src;
    img.alt = product.name + " - " + slide.label;
    img.loading = "lazy";
    img.addEventListener("error", showPlaceholder, { once: true });
    container.appendChild(img);
  }

  function selectGallerySlide(index) {
    var product = state.product;
    if (!product || !state.gallerySlides.length) return;
    var safeIndex = Math.max(0, Math.min(state.gallerySlides.length - 1, Number(index) || 0));
    state.activeSlideIndex = safeIndex;
    var activeSlide = state.gallerySlides[safeIndex];

    var caption = document.getElementById("pdp-gallery-caption");
    if (caption) {
      caption.textContent = activeSlide.label;
    }

    var mediaHost = document.getElementById("pdp-main-media");
    if (mediaHost) {
      renderMediaInto(mediaHost, product, activeSlide, false);
    }

    var thumbButtons = document.querySelectorAll("#pdp-thumbnails .sv-pdp-gallery__thumb");
    thumbButtons.forEach(function (btn, idx) {
      var active = idx === safeIndex;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function renderGallery(product) {
    state.gallerySlides = buildGallerySlides(product);
    state.activeSlideIndex = 0;

    var discountBadge = document.getElementById("pdp-discount-badge");
    if (discountBadge) {
      if (typeof product.salePrice === "number" && product.salePrice < product.price) {
        var percent = Math.round(((product.price - product.salePrice) / product.price) * 100);
        discountBadge.textContent = "Giảm " + percent + "%";
        discountBadge.classList.remove("d-none");
      } else {
        discountBadge.classList.add("d-none");
      }
    }

    var thumbsHost = document.getElementById("pdp-thumbnails");
    if (thumbsHost) {
      thumbsHost.replaceChildren();
      var iconSymbol = CATEGORY_ICONS[product.category] || "✎";

      state.gallerySlides.forEach(function (slide, idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sv-pdp-gallery__thumb" + (idx === 0 ? " is-active" : "");
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", String(idx === 0));
        btn.setAttribute("aria-label", slide.label);

        var icon = document.createElement("span");
        icon.className = "sv-pdp-gallery__thumb-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = iconSymbol;

        var text = document.createElement("span");
        text.textContent = slide.shortLabel;

        btn.append(icon, text);

        if (slide.src) {
          var thumbImg = document.createElement("img");
          thumbImg.src = slide.src;
          thumbImg.alt = product.name + " - " + slide.shortLabel;
          thumbImg.loading = "lazy";
          thumbImg.addEventListener(
            "load",
            function () {
              btn.replaceChildren(thumbImg);
            },
            { once: true }
          );
          thumbImg.addEventListener(
            "error",
            function () {
              thumbImg.remove();
            },
            { once: true }
          );
        }

        btn.addEventListener("click", function () {
          selectGallerySlide(idx);
        });

        thumbsHost.appendChild(btn);
      });
    }

    selectGallerySlide(0);
  }

  function openZoomModal() {
    var product = state.product;
    if (!product) return;
    var slide = state.gallerySlides[state.activeSlideIndex] || {
      label: "Ảnh chính",
      src: (product.images && product.images[0]) || ""
    };

    var titleEl = document.getElementById("pdpZoomModalTitle");
    var bodyEl = document.getElementById("pdpZoomModalBody");
    var captionEl = document.getElementById("pdpZoomModalCaption");
    var modalEl = document.getElementById("pdpZoomModal");

    if (titleEl) titleEl.textContent = product.name;
    if (captionEl) {
      captionEl.textContent =
        slide.label +
        (state.selectedColor ? " • Màu đã chọn: " + state.selectedColor : "");
    }
    if (bodyEl) {
      renderMediaInto(bodyEl, product, slide, true);
    }

    if (modalEl && window.bootstrap && window.bootstrap.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }
  }

  /* ------------------------------------------------------------------------
     3. THÔNG TIN SẢN PHẨM, CHỌN MÀU, SỐ LƯỢNG, GIỎ HÀNG & YÊU THÍCH
     ------------------------------------------------------------------------ */
  function refreshWishlistButton() {
    var product = state.product;
    var btn = document.getElementById("pdp-wishlist-btn");
    var icon = document.getElementById("pdp-wishlist-icon");
    var text = document.getElementById("pdp-wishlist-text");
    if (!product || !btn) return;

    var liked =
      typeof window.Wishlist?.has === "function"
        ? Boolean(window.Wishlist.has(product.id))
        : false;

    btn.classList.toggle("is-liked", liked);
    btn.setAttribute("aria-pressed", String(liked));
    if (icon) icon.textContent = liked ? "♥" : "♡";
    if (text) text.textContent = liked ? "Đã lưu" : "Lưu";
  }

  function renderColorOptions(product) {
    var group = document.getElementById("pdp-color-group");
    var host = document.getElementById("pdp-color-options");
    var selectedText = document.getElementById("pdp-selected-color");
    if (!group || !host || !selectedText) return;

    var colors = Array.isArray(product.colors) ? product.colors.filter(Boolean) : [];
    host.replaceChildren();

    if (colors.length === 0) {
      state.selectedColor = "";
      selectedText.textContent = "Tiêu chuẩn (không phân màu)";
      var badge = document.createElement("span");
      badge.className = "badge text-bg-secondary";
      badge.textContent = "Mặc định";
      host.appendChild(badge);
      return;
    }

    state.selectedColor = colors[0];
    selectedText.textContent = state.selectedColor;

    colors.forEach(function (color, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sv-pdp-color-btn" + (idx === 0 ? " is-active" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(idx === 0));
      btn.textContent = color;

      btn.addEventListener("click", function () {
        state.selectedColor = color;
        selectedText.textContent = color;
        host.querySelectorAll(".sv-pdp-color-btn").forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-checked", String(active));
        });
      });

      host.appendChild(btn);
    });
  }

  function clampQuantity(val) {
    var maxStock = state.product ? Math.max(0, Number(state.product.stock) || 0) : 1;
    var num = Math.floor(Number(val) || 1);
    if (num < 1) num = 1;
    if (maxStock > 0 && num > maxStock) {
      num = maxStock;
      if (typeof window.showToast === "function") {
        window.showToast("Chỉ còn " + maxStock + " sản phẩm trong kho.", "info");
      }
    }
    state.quantity = num;
    var input = document.getElementById("pdp-qty-input");
    if (input) input.value = String(num);
    return num;
  }

  function renderProductInfo(product) {
    document.getElementById("pdp-title").textContent = product.name;
    document.getElementById("pdp-brand").textContent = product.brand || "NÉT Stationery";
    document.getElementById("pdp-sku").textContent = product.id;

    var catLink = document.getElementById("pdp-category-link");
    if (catLink) {
      catLink.textContent = getCategoryName(product.category);
      catLink.href = "products.html?category=" + encodeURIComponent(product.category || "");
    }

    var rating = Number(product.rating) || 0;
    var reviews = Number(product.reviews) || 0;
    document.getElementById("pdp-stars").textContent = renderStarText(rating);
    document.getElementById("pdp-rating-num").textContent = rating.toFixed(1).replace(".", ",");
    document.getElementById("pdp-reviews-count").textContent = String(reviews);
    document.getElementById("pdp-tab-reviews-count").textContent = String(reviews);

    var priceNow = actualPrice(product);
    document.getElementById("pdp-price-current").textContent = money(priceNow);

    var priceSub = document.getElementById("pdp-price-sub");
    if (typeof product.salePrice === "number" && product.salePrice < product.price) {
      var percent = Math.round(((product.price - product.salePrice) / product.price) * 100);
      document.getElementById("pdp-price-old").textContent = money(product.price);
      document.getElementById("pdp-price-save").textContent = "Tiết kiệm " + percent + "%";
      priceSub.classList.remove("d-none");
    } else {
      priceSub.classList.add("d-none");
    }

    document.getElementById("pdp-short-desc").textContent =
      product.description || "Sản phẩm văn phòng phẩm chất lượng cao tại NÉT Stationery.";

    renderColorOptions(product);

    // Hiển thị 1 dòng thông số nhanh (như "Kích thước: A5 • 148 × 210 mm" trên wireframe)
    var quickSpecEl = document.getElementById("pdp-quick-spec");
    if (quickSpecEl) {
      var specsObj = product.specs && typeof product.specs === "object" ? product.specs : {};
      var entries = Object.entries(specsObj);
      if (entries.length > 0) {
        var firstTwo = entries
          .slice(0, 2)
          .map(function (pair) {
            return pair[0] + ": " + pair[1];
          })
          .join(" • ");
        quickSpecEl.textContent = firstTwo;
      } else {
        quickSpecEl.textContent = "Danh mục: " + getCategoryName(product.category);
      }
    }

    // Trạng thái tồn kho
    var stock = Math.max(0, Number(product.stock) || 0);
    var stockBadge = document.getElementById("pdp-stock-badge");
    var addBtn = document.getElementById("pdp-add-cart-btn");
    var buyBtn = document.getElementById("pdp-buy-now-btn");
    var qtyInput = document.getElementById("pdp-qty-input");
    var minusBtn = document.getElementById("pdp-qty-minus");
    var plusBtn = document.getElementById("pdp-qty-plus");

    if (stock > 0) {
      stockBadge.className = "sv-pdp-stock-pill";
      stockBadge.textContent = "✓ Còn hàng • " + stock + " sản phẩm";
      addBtn.disabled = false;
      addBtn.textContent = "Thêm vào giỏ hàng";
      buyBtn.disabled = false;
      qtyInput.disabled = false;
      qtyInput.max = String(stock);
      minusBtn.disabled = false;
      plusBtn.disabled = false;
    } else {
      stockBadge.className = "sv-pdp-stock-pill sv-pdp-stock-pill--out";
      stockBadge.textContent = "✕ Tạm hết hàng (0 sản phẩm)";
      addBtn.disabled = true;
      addBtn.textContent = "Hết hàng";
      buyBtn.disabled = true;
      qtyInput.disabled = true;
      minusBtn.disabled = true;
      plusBtn.disabled = true;
    }

    state.quantity = 1;
    if (qtyInput) qtyInput.value = "1";

    // Cam kết mua sắm
    var commitList = document.getElementById("pdp-commit-list");
    if (commitList) {
      var specValues = product.specs ? Object.values(product.specs).slice(0, 2).join(" • ") : "";
      commitList.innerHTML =
        "<li>✓ " +
        (specValues ? specValues + " • " : "") +
        "Thương hiệu " +
        (product.brand || "NÉT") +
        " chính hãng</li>" +
        "<li>✓ Giao hàng 2–4 ngày • Đổi trả trong 7 ngày</li>";
    }

    refreshWishlistButton();
  }

  /* ------------------------------------------------------------------------
     4. RENDER 3 TABS: MÔ TẢ / THÔNG SỐ / ĐÁNH GIÁ
     ------------------------------------------------------------------------ */
  function renderTabs(product) {
    // Tab 1: Mô tả
    var descPane = document.getElementById("pdp-desc-pane");
    if (descPane) {
      descPane.replaceChildren();

      var h3 = document.createElement("h3");
      h3.className = "h5 mb-2";
      h3.textContent = "Giới thiệu " + product.name;

      var lead = document.createElement("p");
      lead.className = "text-secondary mb-3";
      lead.textContent = product.description || "";

      var detailP = document.createElement("p");
      detailP.className = "mb-3";
      detailP.textContent =
        "Sản phẩm thuộc dòng " +
        getCategoryName(product.category).toLowerCase() +
        " của thương hiệu " +
        (product.brand || "NÉT Stationery") +
        ", được thiết kế tối ưu cho nhu cầu ghi chép, học tập và làm việc văn phòng hằng ngày. Chất liệu hoàn thiện bền bỉ, cảm giác sử dụng thoải mái và dễ dàng kết hợp cùng các dụng cụ học tập khác.";

      var illustration = document.createElement("div");
      illustration.className = "sv-pdp-tabs__illustration";
      var illTitle = document.createElement("div");
      illTitle.innerHTML =
        '<div class="fs-2 mb-2" aria-hidden="true">' +
        (CATEGORY_ICONS[product.category] || "✎") +
        "</div>" +
        "<strong>Cấu tạo & chất lượng hoàn thiện của " +
        product.name +
        "</strong>" +
        '<p class="small text-secondary mb-0 mt-1">Kiểm định tiêu chuẩn văn phòng phẩm học đường • Mã ' +
        product.id +
        "</p>";
      illustration.appendChild(illTitle);

      var bulletTitle = document.createElement("h4");
      bulletTitle.className = "h6 mt-3 mb-2";
      bulletTitle.textContent = "Điểm nổi bật:";

      var ul = document.createElement("ul");
      ul.className = "text-secondary mb-0";
      var highlights = [
        "Thương hiệu chính hãng: " + (product.brand || "NÉT Stationery"),
        "Phù hợp sử dụng cho học sinh, sinh viên và nhân viên văn phòng",
        Array.isArray(product.colors) && product.colors.length
          ? "Tùy chọn màu sắc đa dạng: " + product.colors.join(", ")
          : "Thiết kế tiêu chuẩn, tiện dụng ngay khi mở hộp"
      ];
      highlights.forEach(function (line) {
        var li = document.createElement("li");
        li.textContent = line;
        ul.appendChild(li);
      });

      descPane.append(h3, lead, detailP, illustration, bulletTitle, ul);
    }

    // Tab 2: Thông số kỹ thuật
    var specsBody = document.getElementById("pdp-specs-tbody");
    if (specsBody) {
      specsBody.replaceChildren();
      var rows = [
        ["Mã sản phẩm (SKU)", product.id],
        ["Tên sản phẩm", product.name],
        ["Danh mục", getCategoryName(product.category)],
        ["Thương hiệu", product.brand || "NÉT Stationery"],
        [
          "Màu sắc tùy chọn",
          Array.isArray(product.colors) && product.colors.length
            ? product.colors.join(", ")
            : "Tiêu chuẩn"
        ]
      ];
      if (product.specs && typeof product.specs === "object") {
        Object.entries(product.specs).forEach(function (entry) {
          rows.push([entry[0], String(entry[1])]);
        });
      }
      rows.forEach(function (pair) {
        var tr = document.createElement("tr");
        var th = document.createElement("th");
        th.scope = "row";
        th.textContent = pair[0];
        var td = document.createElement("td");
        td.textContent = pair[1];
        tr.append(th, td);
        specsBody.appendChild(tr);
      });
    }

    // Tab 3: Đánh giá
    var reviewsPane = document.getElementById("pdp-reviews-pane");
    if (reviewsPane) {
      reviewsPane.replaceChildren();

      var summaryRow = document.createElement("div");
      summaryRow.className =
        "d-flex flex-wrap align-items-center justify-content-between gap-3 p-3 rounded border mb-3";

      var left = document.createElement("div");
      var score = Number(product.rating) || 0;
      var count = Number(product.reviews) || 0;
      left.innerHTML =
        '<div class="d-flex align-items-baseline gap-2">' +
        '<span class="h3 mb-0 fw-bold">' +
        score.toFixed(1).replace(".", ",") +
        "/5</span>" +
        '<span class="sv-pdp-info__stars">' +
        renderStarText(score) +
        "</span>" +
        "</div>" +
        '<p class="small text-secondary mb-0">Dựa trên ' +
        count +
        " lượt đánh giá từ khách hàng đã mua tại NÉT Stationery.</p>";

      summaryRow.appendChild(left);
      reviewsPane.appendChild(summaryRow);

      var sampleReviews = [
        {
          author: "Minh Anh • Sinh viên",
          stars: 5,
          comment:
            "Sản phẩm đúng mô tả, đóng gói cẩn thận và chắc chắn. Rất ưng ý khi sử dụng hằng ngày ở trường."
        },
        {
          author: "Thu Hà • Giáo viên",
          stars: 5,
          comment:
            "Chất lượng hoàn thiện tốt so với tầm giá, giao hàng nhanh và hỗ trợ chu đáo."
        },
        {
          author: "Gia Huy • Nhân viên văn phòng",
          stars: 4,
          comment:
            "Thiết kế gọn đẹp, tiện lợi để trên bàn làm việc. Sẽ tiếp tục ủng hộ NÉT Stationery."
        }
      ];

      var listWrap = document.createElement("div");
      listWrap.className = "d-grid gap-3";
      sampleReviews.forEach(function (rv) {
        var item = document.createElement("article");
        item.className = "sv-pdp-review-item";
        var top = document.createElement("div");
        top.className = "d-flex justify-content-between align-items-center mb-1";
        var strong = document.createElement("strong");
        strong.className = "small";
        strong.textContent = rv.author;
        var st = document.createElement("span");
        st.className = "sv-pdp-info__stars small";
        st.textContent = renderStarText(rv.stars);
        top.append(strong, st);

        var p = document.createElement("p");
        p.className = "small text-secondary mb-0";
        p.textContent = rv.comment;

        item.append(top, p);
        listWrap.appendChild(item);
      });

      reviewsPane.appendChild(listWrap);
    }
  }

  /* ------------------------------------------------------------------------
     5. THẺ SẢN PHẨM (DÙNG renderProductCard CỦA DUY HOẶC FALLBACK AN TOÀN)
     ------------------------------------------------------------------------ */
  function createFallbackProductCard(p) {
    var card = document.createElement("article");
    card.className = "sv-product-card";

    var thumb = document.createElement("div");
    thumb.className = "sv-product-card__thumb";
    thumb.textContent = CATEGORY_ICONS[p.category] || "✎";

    if (Array.isArray(p.images) && p.images[0]) {
      var img = document.createElement("img");
      img.src = p.images[0];
      img.alt = p.name;
      img.loading = "lazy";
      img.addEventListener(
        "load",
        function () {
          thumb.textContent = "";
          thumb.append(img, favBtn);
          if (badgeEl) thumb.appendChild(badgeEl);
        },
        { once: true }
      );
      img.addEventListener(
        "error",
        function () {
          img.remove();
        },
        { once: true }
      );
    }

    var badgeEl = null;
    if (Number(p.stock) <= 0) {
      badgeEl = document.createElement("span");
      badgeEl.className = "badge text-bg-danger sv-product-card__badge";
      badgeEl.textContent = "Hết hàng";
      thumb.appendChild(badgeEl);
    } else if (typeof p.salePrice === "number" && p.salePrice < Number(p.price)) {
      var pct = Math.round(((p.price - p.salePrice) / p.price) * 100);
      badgeEl = document.createElement("span");
      badgeEl.className = "badge text-bg-warning sv-product-card__badge";
      badgeEl.textContent = "-" + pct + "%";
      thumb.appendChild(badgeEl);
    }

    var favBtn = document.createElement("button");
    favBtn.type = "button";
    var isLiked =
      typeof window.Wishlist?.has === "function" ? Boolean(window.Wishlist.has(p.id)) : false;
    favBtn.className = "sv-product-card__fav" + (isLiked ? " is-liked" : "");
    favBtn.setAttribute("aria-label", "Yêu thích " + p.name);
    favBtn.textContent = isLiked ? "♥" : "♡";
    favBtn.addEventListener("click", function () {
      if (typeof window.Wishlist?.toggle === "function") {
        var added = window.Wishlist.toggle(p.id);
        favBtn.textContent = added ? "♥" : "♡";
        favBtn.classList.toggle("is-liked", Boolean(added));
      }
    });
    thumb.appendChild(favBtn);

    var body = document.createElement("div");
    body.className = "sv-product-card__body";

    var tag = document.createElement("div");
    tag.className = "sv-product-card__tag mb-1";
    tag.textContent = p.brand || "Văn phòng phẩm";

    var titleLink = document.createElement("a");
    titleLink.href = "product-detail.html?slug=" + encodeURIComponent(p.slug || "");
    titleLink.className = "sv-product-card__name";
    titleLink.textContent = p.name;

    var ratingEl = document.createElement("div");
    ratingEl.className = "sv-rating small mb-2";
    ratingEl.innerHTML =
      '<span class="sv-rating__stars">' +
      renderStarText(p.rating) +
      '</span><span class="sv-rating__count">' +
      (Number(p.rating) || 0).toFixed(1).replace(".", ",") +
      " (" +
      (Number(p.reviews) || 0) +
      ")</span>";

    var priceWrap = document.createElement("div");
    priceWrap.className = "sv-price mb-3";
    var saleSpan = document.createElement("span");
    saleSpan.className = "sv-price__sale";
    saleSpan.textContent = money(actualPrice(p));
    priceWrap.appendChild(saleSpan);

    if (typeof p.salePrice === "number" && p.salePrice < Number(p.price)) {
      var oldDel = document.createElement("del");
      oldDel.className = "sv-price__old";
      oldDel.textContent = money(p.price);
      priceWrap.appendChild(oldDel);
    }

    var addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary sv-product-card__btn";
    var inStock = Number(p.stock) > 0;
    addBtn.textContent = inStock ? "Thêm giỏ" : "Hết hàng";
    addBtn.disabled = !inStock;
    addBtn.addEventListener("click", async function () {
      if (typeof window.Cart?.add !== "function") return;
      addBtn.disabled = true;
      try {
        var defaultColor = Array.isArray(p.colors) && p.colors.length ? p.colors[0] : "";
        var res = await window.Cart.add(p.id, 1, defaultColor);
        if (typeof window.showToast === "function") {
          window.showToast(
            (res && res.message) || "Đã thêm vào giỏ hàng",
            res && res.ok === false ? "error" : "success"
          );
        }
      } catch (_) {
        if (typeof window.showToast === "function") {
          window.showToast("Không thể thêm vào giỏ hàng", "error");
        }
      } finally {
        addBtn.disabled = false;
      }
    });

    body.append(tag, titleLink, ratingEl, priceWrap, addBtn);
    card.append(thumb, body);
    return card;
  }

  function renderCardList(host, items) {
    if (!host) return;
    host.replaceChildren();
    if (!Array.isArray(items) || items.length === 0) {
      var emptyCol = document.createElement("div");
      emptyCol.className = "col-12 text-secondary small";
      emptyCol.textContent = "Chưa có sản phẩm phù hợp để hiển thị.";
      host.appendChild(emptyCol);
      return;
    }

    items.forEach(function (item) {
      if (!item || !item.id) return;
      var col = document.createElement("div");
      col.className = "col";

      if (typeof window.renderProductCard === "function") {
        try {
          var html = window.renderProductCard(item);
          var tpl = document.createElement("template");
          tpl.innerHTML = String(html);
          tpl.content.querySelectorAll("script").forEach(function (s) {
            s.remove();
          });
          col.appendChild(tpl.content);
        } catch (err) {
          console.warn("[Chi tiết sản phẩm] renderProductCard lỗi, dùng thẻ dự phòng:", err);
          col.appendChild(createFallbackProductCard(item));
        }
      } else {
        col.appendChild(createFallbackProductCard(item));
      }

      host.appendChild(col);
    });
  }

  /* ------------------------------------------------------------------------
     6. SẢN PHẨM LIÊN QUAN & SẢN PHẨM ĐÃ XEM GẦN ĐÂY (sv_recent)
     ------------------------------------------------------------------------ */
  async function renderRelatedProducts(product) {
    var grid = document.getElementById("pdp-related-grid");
    var moreLink = document.getElementById("pdp-related-more");
    if (moreLink) {
      moreLink.href = "products.html?category=" + encodeURIComponent(product.category || "");
    }
    if (!grid || typeof window.Products?.related !== "function") return;
    try {
      var related = await window.Products.related(product.id, 4);
      renderCardList(grid, related);
    } catch (err) {
      console.warn("[Chi tiết sản phẩm] Không tải được sản phẩm liên quan:", err);
    }
  }

  function readRecentIds() {
    if (window.Store && typeof window.Store.get === "function") {
      var list = window.Store.get("sv_recent", []);
      return Array.isArray(list) ? list : [];
    }
    return [];
  }

  function saveRecentProduct(productId) {
    if (!productId || !window.Store || typeof window.Store.set !== "function") return;
    var current = readRecentIds().filter(function (id) {
      return typeof id === "string" && id.toUpperCase() !== String(productId).toUpperCase();
    });
    current.unshift(productId);
    window.Store.set("sv_recent", current.slice(0, 8));
  }

  async function renderRecentProducts(currentProductId) {
    var section = document.getElementById("pdp-recent-section");
    var grid = document.getElementById("pdp-recent-grid");
    if (!section || !grid || typeof window.Products?.getById !== "function") return;

    var ids = readRecentIds()
      .filter(function (id) {
        return id && String(id).toUpperCase() !== String(currentProductId || "").toUpperCase();
      })
      .slice(0, 4);

    if (ids.length === 0) {
      section.classList.add("d-none");
      return;
    }

    var products = [];
    for (var i = 0; i < ids.length; i++) {
      var p = await window.Products.getById(ids[i]);
      if (p) products.push(p);
    }

    if (products.length === 0) {
      section.classList.add("d-none");
      return;
    }

    section.classList.remove("d-none");
    renderCardList(grid, products);
  }

  /* ------------------------------------------------------------------------
     7. GẮN SỰ KIỆN TƯƠNG TÁC TRÊN TRANG
     ------------------------------------------------------------------------ */
  async function handleCartAction(redirectToCart) {
    var product = state.product;
    if (!product) return;
    if (Number(product.stock) <= 0) {
      if (typeof window.showToast === "function") {
        window.showToast("Sản phẩm này hiện đã hết hàng.", "error");
      }
      return;
    }

    var qty = clampQuantity(document.getElementById("pdp-qty-input")?.value || 1);
    if (typeof window.Cart?.add !== "function") return;

    var addBtn = document.getElementById("pdp-add-cart-btn");
    var buyBtn = document.getElementById("pdp-buy-now-btn");
    if (addBtn) addBtn.disabled = true;
    if (buyBtn) buyBtn.disabled = true;

    try {
      var res = await window.Cart.add(product.id, qty, state.selectedColor || "");
      var ok = !res || res.ok !== false;
      if (typeof window.showToast === "function") {
        window.showToast(
          (res && res.message) ||
            "Đã thêm " + qty + " × " + product.name + " vào giỏ hàng",
          ok ? "success" : "error"
        );
      }
      if (ok && redirectToCart) {
        window.location.href = "cart.html";
      }
    } catch (err) {
      console.warn("[Chi tiết sản phẩm] Lỗi thêm vào giỏ:", err);
      if (typeof window.showToast === "function") {
        window.showToast("Không thể thêm sản phẩm vào giỏ hàng.", "error");
      }
    } finally {
      if (Number(product.stock) > 0) {
        if (addBtn) addBtn.disabled = false;
        if (buyBtn) buyBtn.disabled = false;
      }
    }
  }

  function bindEvents() {
    var minusBtn = document.getElementById("pdp-qty-minus");
    var plusBtn = document.getElementById("pdp-qty-plus");
    var qtyInput = document.getElementById("pdp-qty-input");

    minusBtn?.addEventListener("click", function () {
      clampQuantity((Number(qtyInput?.value) || 1) - 1);
    });

    plusBtn?.addEventListener("click", function () {
      clampQuantity((Number(qtyInput?.value) || 1) + 1);
    });

    qtyInput?.addEventListener("change", function () {
      clampQuantity(qtyInput.value);
    });

    document.getElementById("pdp-add-cart-btn")?.addEventListener("click", function () {
      handleCartAction(false);
    });

    document.getElementById("pdp-buy-now-btn")?.addEventListener("click", function () {
      handleCartAction(true);
    });

    document.getElementById("pdp-wishlist-btn")?.addEventListener("click", function () {
      if (!state.product || typeof window.Wishlist?.toggle !== "function") return;
      var added = window.Wishlist.toggle(state.product.id);
      refreshWishlistButton();
      if (typeof window.showToast === "function") {
        window.showToast(
          added ? "Đã lưu vào danh sách yêu thích" : "Đã bỏ khỏi danh sách yêu thích",
          "info"
        );
      }
    });

    document.addEventListener("wishlist:changed", refreshWishlistButton);

    var stage = document.getElementById("pdp-main-stage");
    stage?.addEventListener("click", openZoomModal);
    stage?.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openZoomModal();
      }
    });

    document.getElementById("pdp-reviews-jump")?.addEventListener("click", function () {
      var tabBtn = document.getElementById("tab-reviews-btn");
      if (tabBtn && window.bootstrap && window.bootstrap.Tab) {
        window.bootstrap.Tab.getOrCreateInstance(tabBtn).show();
      }
    });

    document.getElementById("pdp-clear-recent")?.addEventListener("click", function () {
      if (window.Store && typeof window.Store.remove === "function") {
        window.Store.remove("sv_recent");
      }
      document.getElementById("pdp-recent-section")?.classList.add("d-none");
      if (typeof window.showToast === "function") {
        window.showToast("Đã xóa lịch sử sản phẩm đã xem.", "info");
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. KHỞI CHẠY TRANG
     ------------------------------------------------------------------------ */
  function showNotFound(slugOrId) {
    document.getElementById("pdp-content")?.classList.add("d-none");
    var nfSection = document.getElementById("pdp-not-found");
    var nfMsg = document.getElementById("pdp-not-found-msg");
    if (nfSection) nfSection.classList.remove("d-none");
    if (nfMsg && slugOrId) {
      nfMsg.textContent =
        'Không tìm thấy sản phẩm với đường dẫn "' +
        slugOrId +
        '". Vui lòng kiểm tra lại địa chỉ hoặc chọn một sản phẩm khác trong danh mục.';
    }

    var breadcrumb = document.getElementById("pdp-breadcrumb");
    if (breadcrumb) {
      var activeItem = breadcrumb.querySelector(".breadcrumb-item.active");
      if (activeItem) activeItem.textContent = "Không tìm thấy";
    }
  }

  async function init() {
    bindEvents();

    try {
      if (typeof window.Products?.getCategories === "function") {
        state.categories = await window.Products.getCategories();
      }
    } catch (err) {
      console.warn("[Chi tiết sản phẩm] Không tải được danh mục:", err);
    }

    var params = new URLSearchParams(window.location.search);
    var slug = (params.get("slug") || "").trim();
    var id = (params.get("id") || "").trim();

    var product = null;
    if (slug && typeof window.Products?.getBySlug === "function") {
      product = await window.Products.getBySlug(slug);
      if (!product) {
        showNotFound(slug);
        return;
      }
    } else if (id && typeof window.Products?.getById === "function") {
      product = await window.Products.getById(id);
      if (!product) {
        showNotFound(id);
        return;
      }
    } else {
      // Khi mở trực tiếp product-detail.html không truyền ?slug=, hiển thị sản phẩm tiêu biểu trên wireframe (SP009 - Sổ tay A5 chấm bi) hoặc sản phẩm đầu tiên
      if (typeof window.Products?.getBySlug === "function") {
        product = await window.Products.getBySlug("so-tay-a5-cham-bi");
      }
      if (!product && typeof window.Products?.load === "function") {
        var all = await window.Products.load();
        product = Array.isArray(all) && all.length ? all[0] : null;
      }
      if (!product) {
        showNotFound("");
        return;
      }
    }

    state.product = product;
    updateSeoAndBreadcrumb(product);
    renderGallery(product);
    renderProductInfo(product);
    renderTabs(product);
    await renderRelatedProducts(product);
    await renderRecentProducts(product.id);
    saveRecentProduct(product.id);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
