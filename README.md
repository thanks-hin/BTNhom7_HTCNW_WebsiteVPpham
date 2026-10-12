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
> Máy cũng cần có Internet, vì Bootstrap và font chữ được nạp từ mạng.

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