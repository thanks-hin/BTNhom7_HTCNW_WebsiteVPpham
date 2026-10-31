
document.addEventListener("DOMContentLoaded", async function () {
    const productList = document.getElementById("product-list");
    const productCount = document.getElementById("product-count");
    const categoryFilter = document.getElementById("category-filter");
    const sortSelect = document.getElementById("product-sort");

    if (!productList || !categoryFilter) return;

    let products = [];
    let currentCategory =
        new URLSearchParams(window.location.search).get("category") || "all";

    // Tạo danh mục tự động từ dữ liệu
    async function renderCategories() {
        const categories = await Products.getCategories();

        categories.forEach(function (category) {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "list-group-item list-group-item-action";
            button.dataset.category = category.id;
            button.textContent = category.name;

            categoryFilter.appendChild(button);
        });

        const categoryButtons =
            categoryFilter.querySelectorAll("[data-category]");

        categoryButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                currentCategory = button.dataset.category;

                // Cập nhật đường dẫn URL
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

        updateActiveCategory();
    }

    // Đánh dấu danh mục đang chọn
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

    // Lọc và sắp xếp sản phẩm
    function renderProducts() {
        let filteredProducts = [...products];

        if (currentCategory !== "all") {
            filteredProducts = filteredProducts.filter(function (product) {
                return product.category === currentCategory;
            });
        }

        const sortValue = sortSelect ? sortSelect.value : "default";

        if (sortValue === "price-asc") {
            filteredProducts.sort(function (a, b) {
                return (a.salePrice || a.price) - (b.salePrice || b.price);
            });
        } else if (sortValue === "price-desc") {
            filteredProducts.sort(function (a, b) {
                return (b.salePrice || b.price) - (a.salePrice || a.price);
            });
        } else if (sortValue === "name") {
            filteredProducts.sort(function (a, b) {
                return a.name.localeCompare(b.name, "vi");
            });
        }

        // Hiển thị số lượng sản phẩm
        if (productCount) {
            productCount.textContent =
                filteredProducts.length + " sản phẩm";
        }

        // Nếu danh mục không có sản phẩm
        if (filteredProducts.length === 0) {
            productList.innerHTML = `
                <div class="col-12 text-center py-5">
                    Chưa có sản phẩm trong danh mục này.
                </div>
            `;
            return;
        }

        // Hiển thị danh sách sản phẩm
        productList.innerHTML = filteredProducts
            .map(function (product) {
                return window.renderProductCard(product);
            })
            .join("");
    }

    // Khởi tạo trang
    try {
        products = await Products.load();

        await renderCategories();
        renderProducts();

        if (sortSelect) {
            sortSelect.addEventListener("change", renderProducts);
        }
    } catch (error) {
        console.error("Lỗi tải danh mục sản phẩm:", error);

        productList.innerHTML = `
            <div class="col-12 text-center py-5">
                Không thể tải sản phẩm. Vui lòng thử lại.
            </div>
        `;
    }
});
