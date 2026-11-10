# Phần việc của Vỹ

Đã bổ sung 40 sản phẩm, 8 danh mục, API `Products` và trang `product-detail.html` theo wireframe. Dữ liệu có 16 món giảm giá, hai món hết hàng là `SP003` và `SP027`. Giá và điểm đánh giá dùng để minh họa bài tập. API hỗ trợ tìm theo tên, thương hiệu và nhãn bằng từ khóa có dấu hoặc không dấu.

Trang nhận `?slug=` và `?id=` (tương thích thẻ sản phẩm hiện tại), có thư viện ảnh, Modal phóng to, chọn màu/số lượng, thêm giỏ thật, lưu yêu thích, tab Bootstrap, sản phẩm liên quan, lịch sử `sv_recent` và SEO theo sản phẩm. Mua ngay thêm món thành công rồi mở giỏ hàng vì trang thanh toán chưa có trong checkout hiện tại.

## Kiểm tra

Chạy `node --test html/test/test-products.cjs` từ thư mục gốc để kiểm tra dữ liệu, các hàm API và tích hợp giỏ hàng. Mở bằng Live Server để kiểm tra giao diện:

- `product-detail.html?slug=but-bi-thien-long-tl-027`: đổi ảnh, phóng to, chọn màu, tăng giảm số lượng, thêm giỏ và kiểm tra số trên header.
- `product-detail.html?id=SP003`: hết hàng, nút mua bị khóa.
- `product-detail.html?slug=khong-ton-tai`: thông báo không tìm thấy.
- Mở một số sản phẩm rồi tải lại: lịch sử đã xem còn được lưu.
- Chuyển ba tab; kiểm tra ở 375px và chế độ tối.

## Điểm cần phối hợp

Ảnh dùng từ kho có sẵn, không có đường dẫn hỏng. Tuy nhiên ảnh giấy in, một số sổ, mỹ thuật và máy tính đang là ảnh minh họa, cần Thắng thay ảnh đúng từng mẫu; tên file cũ được giữ để tránh sửa tài sản của bạn khác.

Danh mục của Duy hiện dùng bộ lọc `but`, `vo`, `giay`, còn dữ liệu chuẩn theo tài liệu dùng `but-viet`, `so-vo`, `giay-in`. Cần Duy cập nhật các nút theo 8 danh mục và nạp `categories.data.js`. Các trang khác cần nạp dữ liệu và module thật trước `stubs.js` để dùng đủ 40 món. Chưa đẩy mã, tạo PR hoặc cập nhật Kanban.
