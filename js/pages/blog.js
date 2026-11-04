/* ==========================================================================
   blog.js  |  Logic trang Blog (blog.html)
   Người phụ trách: Ngà.

   Dữ liệu : window.SV_DATA.posts (nạp js/data/posts.data.js trước file này).
   Cần     : Bootstrap bundle (Modal) để mở bài. Không cần module nào khác.

   Chức năng:
   - Bài nổi bật = bài mới nhất; chỉ hiện khi chưa lọc hay tìm kiếm.
   - Lọc theo chủ đề, tìm bài (không phân biệt hoa thường và dấu, mọi từ phải khớp).
   - Phân trang (4 bài mỗi trang, bài nổi bật không lặp lại trong danh sách).
   - Bấm vào bài mở hộp thoại đọc toàn bộ. Địa chỉ blog.html#slug-bai mở thẳng bài đó.
   ========================================================================== */
(function () {
  "use strict";

  var PAGE_SIZE = 4;
  var TOPIC_ORDER = ["Góc học tập", "Mẹo văn phòng", "Sáng tạo"];
  var state = { topic: "all", query: "", page: 1 };
  var items = [];      // [{ post, hay }]  đã sắp mới nhất trước; hay = chữ không dấu để tìm
  var featured = null; // bài nổi bật

  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Hàm hỗ trợ ---------- */

  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Chữ thường, bỏ dấu tiếng Việt, gộp khoảng trắng. "Ghi chú" và "ghi chu" thành một.
  function normalize(text) {
    return String(text)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/\s+/g, " ")
      .trim();
  }

  function formatDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    return m ? m[3] + "/" + m[2] + "/" + m[1] : String(iso);
  }

  function readMinutes(post) {
    var words = String(post.content).trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
  }

  function show(el, visible) { el.hidden = !visible; }

  // Ảnh lỗi thì ẩn ảnh, còn lại khung nền xám của ô ảnh
  function hideBrokenImage(img) {
    img.addEventListener("error", function () { img.style.visibility = "hidden"; });
  }

  /* ---------- Lọc và tìm ---------- */

  function getResult() {
    var words = normalize(state.query).split(" ").filter(Boolean);
    var filtering = state.topic !== "all" || words.length > 0;

    var list = items.filter(function (it) {
      if (state.topic !== "all" && it.post.topic !== state.topic) return false;
      return words.every(function (w) { return it.hay.indexOf(w) !== -1; });
    }).map(function (it) { return it.post; });

    // Chưa lọc: bài nổi bật đã có khung riêng ở trên, không lặp lại trong danh sách
    if (!filtering) list = list.filter(function (p) { return p !== featured; });

    return { list: list, filtering: filtering };
  }

  /* ---------- Vẽ ---------- */

  function cardHtml(p) {
    return '' +
      '<div class="col">' +
        '<article class="card h-100 sv-blog__card">' +
          '<div class="card-body">' +
            '<h3 class="h5 sv-blog__card-title">' + esc(p.title) + '</h3>' +
            '<div class="sv-blog__cover ratio ratio-16x9">' +
              '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" width="800" height="450" loading="lazy">' +
            '</div>' +
            '<p class="sv-blog__meta mb-0">' +
              '<span class="badge sv-blog__topic">' + esc(p.topic) + '</span>' +
              '<span>' + esc(formatDate(p.date)) + '</span>' +
              '<span aria-hidden="true">·</span>' +
              '<span>' + readMinutes(p) + ' phút đọc</span>' +
            '</p>' +
            '<p class="sv-blog__summary">' + esc(p.summary) + '</p>' +
            '<a class="sv-blog__more stretched-link" href="#' + esc(p.slug) + '" data-post="' + esc(p.slug) + '">' +
              'Đọc thêm<span class="visually-hidden">: ' + esc(p.title) + '</span> →' +
            '</a>' +
          '</div>' +
        '</article>' +
      '</div>';
  }

  function renderFeatured() {
    if (!featured) return;
    var img = $("blog-featured-img");
    img.src = featured.image;
    img.alt = featured.title;
    hideBrokenImage(img);
    $("blog-featured-title").textContent = featured.title;
    $("blog-featured-summary").textContent = featured.summary;
    $("blog-featured-topic").textContent = featured.topic;
    $("blog-featured-read").textContent = readMinutes(featured) + " phút đọc";
    var link = $("blog-featured-link");
    link.href = "#" + featured.slug;
    link.dataset.post = featured.slug;
  }

  function renderTopics(topics) {
    var all = [{ value: "all", label: "Tất cả" }].concat(topics.map(function (t) {
      return { value: t, label: t };
    }));
    $("blog-topics").innerHTML = all.map(function (t) {
      return '<button type="button" class="nav-link" data-topic="' + esc(t.value) + '">' + esc(t.label) + "</button>";
    }).join("");
  }

  function markActiveTopic() {
    var buttons = $("blog-topics").querySelectorAll("[data-topic]");
    for (var i = 0; i < buttons.length; i++) {
      var active = buttons[i].dataset.topic === state.topic;
      buttons[i].classList.toggle("active", active);
      buttons[i].setAttribute("aria-pressed", String(active));
    }
  }

  function pageButton(label, page, extra) {
    return '<li class="page-item' + (extra || "") + '"><button type="button" class="page-link" data-page="' + page + '">' + label + "</button></li>";
  }

  function renderPagination(pages) {
    var box = $("blog-pagination");
    if (pages <= 1) { box.innerHTML = ""; return; }

    var html = state.page > 1
      ? pageButton("« Trước", state.page - 1)
      : '<li class="page-item disabled"><span class="page-link">« Trước</span></li>';

    var last = 0;
    for (var n = 1; n <= pages; n++) {
      // Hiện trang đầu, trang cuối và các trang sát trang hiện tại; chỗ khuyết thay bằng "…"
      if (n === 1 || n === pages || Math.abs(n - state.page) <= 1) {
        if (last && n - last > 1) html += '<li class="page-item disabled"><span class="page-link">…</span></li>';
        html += n === state.page
          ? '<li class="page-item active" aria-current="page"><span class="page-link">' + n + "</span></li>"
          : pageButton(String(n), n);
        last = n;
      }
    }

    html += state.page < pages
      ? pageButton("Sau »", state.page + 1)
      : '<li class="page-item disabled"><span class="page-link">Sau »</span></li>';
    box.innerHTML = html;
  }

  function render() {
    var res = getResult();
    var pages = Math.max(1, Math.ceil(res.list.length / PAGE_SIZE));
    if (state.page > pages) state.page = pages;
    var start = (state.page - 1) * PAGE_SIZE;
    var slice = res.list.slice(start, start + PAGE_SIZE);

    show($("blog-featured"), !res.filtering && !!featured);
    markActiveTopic();

    if (res.list.length === 0) {
      $("blog-status").textContent = "Không tìm thấy bài viết nào.";
      $("blog-grid").innerHTML =
        '<div class="col-12"><div class="card text-center p-4">' +
          '<p class="mb-3">Không có bài viết phù hợp với bộ lọc hiện tại.</p>' +
          '<div><button type="button" class="btn btn-secondary" data-action="reset">Xem tất cả bài viết</button></div>' +
        "</div></div>";
    } else {
      $("blog-status").textContent = res.list.length + " bài viết" + (res.filtering ? " phù hợp" : "") +
        (pages > 1 ? " · trang " + state.page + "/" + pages : "");
      $("blog-grid").innerHTML = slice.map(cardHtml).join("");
      var imgs = $("blog-grid").querySelectorAll("img");
      for (var i = 0; i < imgs.length; i++) hideBrokenImage(imgs[i]);
    }
    renderPagination(res.list.length === 0 ? 1 : pages);
  }

  /* ---------- Hộp thoại đọc bài ---------- */

  function findPost(slug) {
    for (var i = 0; i < items.length; i++) {
      if (items[i].post.slug === slug) return items[i].post;
    }
    return null;
  }

  function openPost(slug) {
    var p = findPost(slug);
    if (!p) return;
    if (!window.bootstrap || !window.bootstrap.Modal) {
      console.error("[blog] Thiếu Bootstrap bundle nên không mở được hộp thoại.");
      return;
    }

    $("post-modal-title").textContent = p.title;
    $("post-modal-meta").textContent = p.topic + " · " + formatDate(p.date) + " · " + readMinutes(p) + " phút đọc";
    var img = $("post-modal-img");
    img.style.visibility = "";
    img.src = p.image;
    img.alt = p.title;
    hideBrokenImage(img);

    var body = $("post-modal-content");
    body.textContent = "";
    String(p.content).split(/\n\s*\n/).forEach(function (para) {
      if (!para.trim()) return;
      var el = document.createElement("p");
      el.textContent = para.trim();
      body.appendChild(el);
    });

    window.bootstrap.Modal.getOrCreateInstance($("post-modal")).show();
    if (location.hash !== "#" + slug) history.replaceState(null, "", "#" + slug);
  }

  /* ---------- Sự kiện ---------- */

  function goToList() {
    $("blog-list-title").scrollIntoView({ block: "start" });
  }

  function onClick(event) {
    var postLink = event.target.closest("[data-post]");
    if (postLink) {
      event.preventDefault();
      openPost(postLink.dataset.post);
      return;
    }
    var topicBtn = event.target.closest("[data-topic]");
    if (topicBtn) {
      state.topic = topicBtn.dataset.topic;
      state.page = 1;
      render();
      return;
    }
    var pageBtn = event.target.closest("[data-page]");
    if (pageBtn) {
      state.page = parseInt(pageBtn.dataset.page, 10) || 1;
      render();
      goToList();
      return;
    }
    if (event.target.closest('[data-action="reset"]')) {
      state.topic = "all";
      state.query = "";
      state.page = 1;
      $("blog-search").value = "";
      render();
    }
  }

  function init() {
    var data = window.SV_DATA && window.SV_DATA.posts;
    if (!Array.isArray(data) || data.length === 0) {
      console.error("[blog] Thiếu window.SV_DATA.posts (nạp js/data/posts.data.js trước blog.js).");
      $("blog-status").textContent = "Không tải được bài viết. Vui lòng tải lại trang.";
      return;
    }

    // Mới nhất trước (cùng ngày thì theo mã bài)
    var sorted = data.slice().sort(function (a, b) {
      return b.date.localeCompare(a.date) || b.id.localeCompare(a.id);
    });
    items = sorted.map(function (p) {
      return { post: p, hay: normalize([p.title, p.summary, p.topic, p.content].join(" ")) };
    });
    featured = sorted[0];

    // Chủ đề: theo thứ tự quen thuộc, chủ đề lạ (nếu có) xếp sau
    var found = [];
    sorted.forEach(function (p) { if (found.indexOf(p.topic) === -1) found.push(p.topic); });
    var topics = TOPIC_ORDER.filter(function (t) { return found.indexOf(t) !== -1; })
      .concat(found.filter(function (t) { return TOPIC_ORDER.indexOf(t) === -1; }));

    renderFeatured();
    renderTopics(topics);
    render();

    document.addEventListener("click", onClick);

    var timer = null;
    $("blog-search").addEventListener("input", function (e) {
      clearTimeout(timer);
      var value = e.target.value;
      timer = setTimeout(function () {
        state.query = value;
        state.page = 1;
        render();
      }, 200);
    });
    $("blog-search-form").addEventListener("submit", function (e) {
      e.preventDefault();
      clearTimeout(timer);
      state.query = $("blog-search").value;
      state.page = 1;
      render();
    });

    // Địa chỉ blog.html#slug-bai mở thẳng bài đó; đóng hộp thoại thì xóa phần #
    var modalEl = $("post-modal");
    modalEl.addEventListener("hidden.bs.modal", function () {
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    });
    if (location.hash.length > 1) openPost(decodeURIComponent(location.hash.slice(1)));
  }

  init();
})();
