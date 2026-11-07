/* Trang Chính sách và Hỏi đáp: hiển thị dữ liệu từ window.SV_DATA */
(function () {
  'use strict';
  var POLICY_IDS = { returns: 'returns', shipping: 'shipping', privacy: 'privacy', payment: 'payment' };

  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }

  function renderPolicyContent(content) {
    return String(content || '').trim().split(/\n\s*\n/).map(function (part) { return part.trim(); }).filter(Boolean)
      .map(function (part) { return '<p>' + escapeHTML(part) + '</p>'; }).join('');
  }

  function renderPolicies(policies) {
    var container = document.getElementById('policy-sections');
    if (!container) return;
    var list = Array.isArray(policies) ? policies : [];
    container.innerHTML = list.map(function (policy) {
      var id = POLICY_IDS[policy.id] || policy.id || 'policy';
      return '<section class="sv-policy-section" id="' + escapeHTML(id) + '" aria-labelledby="' + escapeHTML(id) + '-title">' +
        '<p class="sv-policy-eyebrow mb-2">THÔNG TIN DỊCH VỤ</p>' +
        '<h2 class="sv-policy-section-title" id="' + escapeHTML(id) + '-title">' + escapeHTML(policy.title || 'Chính sách') + '</h2>' +
        '<div class="sv-policy-copy">' + renderPolicyContent(policy.content) + '</div></section>';
    }).join('') || '<p class="text-secondary">Chưa có dữ liệu chính sách. Hãy kiểm tra js/data/faqs.data.js.</p>';
  }

  function renderFAQs(faqs) {
    var container = document.getElementById('faq-accordion');
    var empty = document.getElementById('faq-empty');
    if (!container) return;
    var list = Array.isArray(faqs) ? faqs : [];
    if (!list.length) { container.innerHTML = ''; if (empty) empty.classList.remove('d-none'); return; }
    if (empty) empty.classList.add('d-none');
    container.innerHTML = list.map(function (faq, index) {
      var item = 'sv-faq-' + (index + 1), heading = item + '-heading', panel = item + '-panel';
      return '<div class="accordion-item"><h3 class="accordion-header" id="' + heading + '">' +
        '<button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#' + panel + '" aria-expanded="false" aria-controls="' + panel + '">' + escapeHTML(faq.question || 'Câu hỏi') + '</button></h3>' +
        '<div id="' + panel + '" class="accordion-collapse collapse" aria-labelledby="' + heading + '" data-bs-parent="#faq-accordion"><div class="accordion-body">' +
        (faq.group ? '<span class="sv-policy-faq-group mb-3">' + escapeHTML(faq.group) + '</span><br>' : '') + escapeHTML(faq.answer || '') + '</div></div></div>';
    }).join('');
  }

  function setupTableOfContents() {
    var toc = document.getElementById('policy-toc');
    if (!toc) return;
    var links = Array.prototype.slice.call(toc.querySelectorAll('.sv-policy-toc-link'));
    var targets = links.map(function (link) { return document.querySelector(link.getAttribute('href')); }).filter(Boolean);
    function setActive(id) {
      links.forEach(function (link) {
        var active = link.getAttribute('href') === '#' + id;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
      });
    }
    links.forEach(function (link) { link.addEventListener('click', function () { setActive(link.getAttribute('href').slice(1)); }); });
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        var visible = entries.filter(function (entry) { return entry.isIntersecting; }).sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; })[0];
        if (visible) setActive(visible.target.id);
      }, { rootMargin: '-15% 0px -65% 0px', threshold: [0, 0.1, 0.25, 0.5] });
      targets.forEach(function (target) { observer.observe(target); });
    }
  }

  function init() {
    var data = window.SV_DATA || {};
    renderPolicies(data.policies);
    renderFAQs(data.faqs);
    setupTableOfContents();
    if (!Array.isArray(data.policies)) console.error('[policy.js] Không tìm thấy SV_DATA.policies. Kiểm tra js/data/faqs.data.js.');
    if (!Array.isArray(data.faqs)) console.error('[policy.js] Không tìm thấy SV_DATA.faqs. Kiểm tra js/data/faqs.data.js.');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
