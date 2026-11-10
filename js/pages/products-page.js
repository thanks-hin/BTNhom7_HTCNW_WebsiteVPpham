
(function () {
    "use strict";

    const productList = document.getElementById("product-list");
    const productCount = document.getElementById("product-count");
    const sortSelect = document.getElementById("product-sort");
    const categoryFilter = document.getElementById("category-filter");

    if (!productList || !categoryFilter) return;

    let allProducts = [];

    // Lấy danh mục từ URL nếu có
    let currentCategory =
        new URLSearchParams(window.location.search).get("category") || "all";

    // Cập nhật trạng thái nút danh mục đang được chọn
    function updateActiveCategory() {
        const categoryButtons =
            categoryFilter.querySelectorAll("[data-category]");

        categoryButtons.forEach(function (button) {
            button.classList.toggle(
                "active",
                button.dataset.category === currentCategory
            );
        });
    }

    // Tạo danh sách nút danh mục tự động
    async function renderCategories() {
        const categories = await window.Products.getCategories();

        categories.forEach(function (category) {
            const button = document.createElement("button");

            button.type = "button";
            button.className =
                "list-group-item list-group-item-action";

            button.dataset.category = category.id;
            button.textContent = category.name;

            categoryFilter.appendChild(button);
        });

        const categoryButtons =
            categoryFilter.querySelectorAll("[data-category]");

        categoryButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                currentCategory = button.dataset.category;

                // Cập nhật tham số danh mục trên URL
                const url = new URL(window.location.href);

                if (currentCategory === "all") {
                    url.searchParams.delete("category");
                } else {
                    url.searchParams.set("category", currentCategory);
                }

                window.history.replaceState(null, "", url);

                updateActiveCategory();
                renderProducts();
            });
        });

        // Kiểm tra danh mục trên URL có hợp lệ không
        const validCategory = categories.some(function (category) {
            return category.id === currentCategory;
        });

        if (currentCategory !== "all" && !validCategory) {
            currentCategory = "all";
        }

        updateActiveCategory();
    }

    // Hiển thị sản phẩm
    function renderProducts() {
        let products = allProducts.filter(function (product) {
            return currentCategory === "all" ||
                product.category === currentCategory;
        });

        // Sắp xếp sản phẩm
        const sortValue = sortSelect ? sortSelect.value : "default";

        if (sortValue === "price-asc") {
            products.sort(function (a, b) {
                return (a.salePrice ?? a.price) -
                    (b.salePrice ?? b.price);
            });
        } else if (sortValue === "price-desc") {
            products.sort(function (a, b) {
                return (b.salePrice ?? b.price) -
                    (a.salePrice ?? a.price);
            });
        } else if (sortValue === "name") {
            products.sort(function (a, b) {
                return a.name.localeCompare(b.name, "vi");
            });
        }

        // Cập nhật số lượng sản phẩm
        if (productCount) {
            productCount.textContent =
                products.length + " sản phẩm";
        }

        // Trường hợp không có sản phẩm
        if (products.length === 0) {
            productList.innerHTML = `
                <div class="col-12 text-center py-5">
                    Chưa có sản phẩm trong danh mục này.
                </div>
            `;
            return;
        }

        // Hiển thị thẻ sản phẩm
        productList.innerHTML = products.map(function (product) {
            return `
                <div class="col-12 col-sm-6 col-xl-4">
                    ${window.renderProductCard(product)}
                </div>
            `;
        }).join("");
    }

    // Khởi tạo trang
    async function init() {
        try {
            allProducts = await window.Products.load();

            await renderCategories();

            renderProducts();

            if (sortSelect) {
                sortSelect.addEventListener(
                    "change",
                    renderProducts
                );
            }

        } catch (error) {
            console.error("Lỗi tải sản phẩm:", error);

            productList.innerHTML = `
                <div class="col-12 text-center py-5 text-danger">
                    Không thể tải danh sách sản phẩm.
                    Vui lòng thử lại.
                </div>
            `;
        }
    }

    init();
})();
