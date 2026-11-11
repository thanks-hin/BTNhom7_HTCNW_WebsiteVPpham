# HTCNW_WebsiteVPpham

Website giới thiệu, bán văn phòng phẩm trực tuyến (12 trang), xây dựng bằng HTML, CSS, JavaScript thuần, kết hợp thư viện giao diện Bootstrap 5 (không dùng jQuery) và theme màu riêng của nhóm.

---

## Thành viên

| STT | Họ và tên | Tên gọi trong tài liệu | Vai trò chính |
|---|---|---|---|
| 1 | Phạm Thị Thanh Hiền | Hiền | Nhóm trưởng, wireframe, quy ước, trang mẫu, kiểm thử và triển khai, Trang 2 |
| 2 | Võ Quốc Tín | Tín | Khung trang (CSS nền, header), Trang 1 |
| 3 | Nguyễn Tuấn Duy | Duy | Thẻ sản phẩm, chân trang, Trang 3, 9 |
| 4 | Nguyễn Hoàng Gia Vỹ | Vỹ | Dữ liệu sản phẩm, Trang 4 |
| 5 | Đoàn Lê Ngọc Ngà | Ngà | Giỏ hàng, mã giảm giá, Blog, Trang 5, 10 |
| 6 | Lâm Xuân Ân Thiên | Thiên | Kiểm tra form, đơn hàng, thanh toán, chính sách, Trang 6, 12 |
| 7 | Nguyễn Thị Thúy Kiều | Kiều | Tài khoản, đăng nhập, yêu thích, Trang 7, 8 |
| 8 | Võ Hà Minh Thắng | Thắng | Hình ảnh, logo, Liên hệ, sitemap, Trang 11 |

---

## Tài liệu

- [Hướng dẫn kỹ thuật](docs/HUONG-DAN-KY-THUAT.md): cách chạy, cấu trúc thư mục, quy tắc đặt tên, cấu trúc dữ liệu, danh sách hàm, thứ tự nạp script, cách dùng Bootstrap cùng theme của nhóm.
- [Phân công công việc](docs/PHAN-CONG.md): kế hoạch 7 ngày (12/10 đến hết 18/10/2026), ai làm file nào, làm khi nào, cần chờ gì, yêu cầu đầu ra, bảng mức độ ưu tiên, kịch bản kiểm thử.

Đọc **Hướng dẫn kỹ thuật** một lần trước khi bắt đầu, sau đó mở **Phân công công việc** để xem phần việc của mình.

---

## Chạy nhanh

1. Cài VS Code, Git và tiện ích **Live Server**.
2. Tải code về:

   ```bash
   git clone https://github.com/thanks-hin/BTNhom7_HTCNW_WebsiteVPpham.git
   ```

3. Mở thư mục bằng VS Code, bấm chuột phải vào `index.html`, chọn **Open with Live Server**.

> Nên chạy bằng Live Server để mọi người thấy kết quả giống nhau. Dữ liệu sản phẩm nằm trong các file `.js` ở `js/data/` (không dùng file `.json`, không dùng `fetch`). Chi tiết xem mục 1 và mục 4 của [Hướng dẫn kỹ thuật](docs/HUONG-DAN-KY-THUAT.md#cach-chay).
>
> Máy cũng cần có Internet, vì font chữ được nạp từ mạng.

---

## Quy trình làm việc với Git

Nhánh `main` là bản chính thức, đã được **bảo vệ**: không ai push thẳng vào `main`. Mọi thay đổi phải đi qua nhánh riêng, Pull Request (PR) và được duyệt: **Hiền duyệt PR của cả nhóm, Ngà duyệt PR của Hiền** (xem [Phân công, mục 3](docs/PHAN-CONG.md#quy-trinh)).

### Trước khi bắt đầu công việc: luôn cập nhật `main`

Đây là thói quen rất quan trọng, giúp nhánh của bạn bắt đầu từ phiên bản mới nhất.

```bash
git switch main
git pull origin main
```

### Tạo nhánh mới

```bash
git switch -c loại/tên-file
```

Một số `loại` thường gặp:

| Tiền tố | Dùng khi |
|---|---|
| `feature/` | Thêm chức năng hoặc thay đổi mới |
| `data/` | Thêm hoặc sửa dữ liệu |
| `fix/` | Sửa lỗi |
| `docs/` | Tài liệu |
| `refactor/` | Tổ chức lại code, không đổi chức năng |

Ví dụ:

```bash
git switch main
git pull origin main
git switch -c feature/cart
```

### Lưu và đẩy code lên

```bash
git add .
git commit -m "feat(cart): thêm kiểm tra tồn kho"
git push origin feature/cart
```

Quy ước câu commit: `loại(phạm vi): nội dung`, viết rõ nghĩa. Các loại hay dùng: `feat` (tính năng mới), `fix` (sửa lỗi), `data` (dữ liệu), `docs` (tài liệu), `refactor` (tổ chức lại code), `style` (chỉnh giao diện nhỏ).

### Tạo Pull Request

1. Lên GitHub, bấm **Compare & pull request** cho nhánh vừa đẩy.
2. Chọn nhánh đích là `main`, gắn **Hiền** vào mục Reviewers (riêng PR của Hiền thì gắn **Ngà**).
3. Mô tả ngắn đã làm gì và tự đối chiếu với cột **Yêu cầu đầu ra** trong [Phân công công việc](docs/PHAN-CONG.md).
4. Người duyệt xem và chạy thử trong vòng 4 giờ làm việc (Hiền duyệt theo thứ tự ưu tiên: dữ liệu và module trước, trang sau). Đạt thì người duyệt bấm **Merge**; chưa đạt thì sửa theo góp ý rồi đẩy lại lên cùng nhánh. Không ai tự duyệt PR của mình.

Sau khi PR được merge, quay lại bước "cập nhật `main`" rồi mới tạo nhánh cho việc tiếp theo.

## Đánh giá mức độ hoàn thành

Đối chiếu `docs/PHAN-CONG.md` với file thực tế trong repo (kiểm tra tĩnh). Không tính các việc không kiểm chứng được từ mã nguồn: bảo vệ nhánh, kiểm thử toàn luồng, deploy/demo, rà soát giao diện, sitemap, soát chính tả. Việc làm một phần tính nửa việc.

| Mức | Việc kiểm chứng được | Xong | Một phần | Chưa làm | Tỷ lệ |
|---|---|---|---|---|---|
| 1 – Bắt buộc | 15 | 14 | 1 | 0 | ~97% |
| 2 – Cao | 13 | 10 | 3 | 0 | ~88% |
| 3 – Trung bình | 5 | 4 | 0 | 1 | 80% |
| **Mức 1–3** | **33** | **28** | **4** | **1** | **~91%** |
| 4 – Làm thêm | 8 | ~3,5 | 0 | ~4,5 | ~44% |
| **Tổng** | **41** | | | | **~82%** |

### Đã có
- 11/12 trang, đủ module (sản phẩm, giỏ hàng, mã giảm giá, đơn hàng, đăng nhập, yêu thích) và 40 sản phẩm trong dữ liệu.
- Luồng chính chạy được: xem sản phẩm, giỏ hàng, thanh toán, đăng nhập, xem đơn.

### Còn thiếu
- Trang Khuyến mãi (`promotions.html`) chưa có.
- Trang Danh mục: thiếu lọc thương hiệu/giá/màu/đánh giá, phân trang, lưu bộ lọc trên URL, thẻ SEO; lưới cột chưa đúng kế hoạch.
- `content.md` chưa có; favicon 404 ở 4 trang (`account`, `contact`, `login`, `_template` trỏ `favicon.ico`, chỉ có `favicon.png`).
- Mức 4: nút lưới/danh sách, đếm ngược flash sale, độ mạnh mật khẩu và quên mật khẩu, con số tự chạy, mini-cart.

### Ảnh sản phẩm (40 món)
- **Không có ảnh (3):** SP019, SP021, SP036.
- **Ảnh sai món (6):** SP008, SP012, SP032, SP033, SP034, SP035.
- **Nghi lệch (4):** SP024, SP037, SP038, SP040.
- **Khớp (27).**
- 7 món (SP015, 016, 023, 024, 026, 027, 030) trỏ file mang mã món khác, hình vẫn đúng.
- Nhiều file đúng mã trong thư mục theo danh mục chưa được dùng; nên trỏ lại `images` trong `products.data.js`.

## Đánh giá mức độ hoàn thành

Đối chiếu với `docs/PHAN-CONG.md` (47 việc, 4 mức ưu tiên). Số liệu từ kiểm tra tĩnh code, việc làm một phần tính nửa việc.

| Mức | Số việc | Xong | Một phần | Chưa làm | Tỷ lệ |
|---|---|---|---|---|---|
| 1 – Bắt buộc | 18 | 17 | 1 | 0 | ~97% |
| 2 – Cao | 15 | 14 | 1 | 0 | ~97% |
| 3 – Trung bình | 6 | 5 | 0 | 1 | ~83% |
| **Mức 1–3** | **39** | **36** | **2** | **1** | **~95%** |
| 4 – Làm thêm | 8 | ~3,5 | 0 | ~4,5 | ~44% |
| **Tổng** | **47** | | | | **~86%** |

**Kết quả:** 11/12 trang, đủ 40 sản phẩm và ảnh. Luồng chính (xem sản phẩm, giỏ hàng, thanh toán, đăng nhập, xem đơn) chạy được.
