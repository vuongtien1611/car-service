# 5 Sao Car Service – Danh sách trang Giai đoạn 2

Chuẩn thiết kế: Homepage đã duyệt. Cập nhật ngày 01/12/2026.

Đã bổ sung trên toàn website: bộ icon Lucide (`DANH-SACH-ICON.md`) và hiệu ứng chuyển động (`css/motion.css`, `js/motion.js`).

Ký hiệu: ✅ xong, chờ duyệt · 🔶 đã có header/footer mới, nội dung còn bố cục cũ · ⬜ chưa có trang

## 2A – Sản phẩm ✅ (chờ duyệt)

| Trang yêu cầu | Đường dẫn trong `pages/` |
|---|---|
| Tất cả sản phẩm | `products.html` |
| Danh mục, danh mục con | `products.html?category=…&sub=…` |
| Sản phẩm được quan tâm, đang khuyến mãi | `products.html?collection=bestseller` / `sale` |
| Chi tiết sản phẩm | `product-detail.html?id=…` |
| Tìm kiếm | `search.html?q=…` (trang mới) |
| Thương hiệu A-Z, chi tiết thương hiệu | `brands.html`, `brands.html?brand=…` |
| Header, mega menu, footer | Mọi trang |

## 2B – Xe, so sánh, yêu thích

| Trang | File | Trạng thái |
|---|---|---|
| My Garage, quản lý nhiều xe (cần thêm: sửa xe) | `garage.html` | 🔶 |
| Chi tiết xe | — | ⬜ |
| Phụ tùng tương thích | `products.html?fit=1` | ✅ (làm cùng 2A) |
| Tra cứu cỡ lốp | `tire-search.html` | 🔶 (đã sửa lọc đúng cỡ) |
| So sánh | `compare.html` | 🔶 (tự thêm 3 sản phẩm mẫu khi danh sách < 2: cần bỏ) |
| Yêu thích | `wishlist.html` | 🔶 |

## 2C – Dịch vụ và đặt lịch

| Trang | File | Trạng thái |
|---|---|---|
| Tất cả dịch vụ, danh mục dịch vụ | `services.html` | 🔶 / ⬜ |
| Chi tiết dịch vụ | `service-detail.html` | 🔶 (giá đã đồng bộ) |
| Đặt lịch, chọn vật tư | `service-booking.html` | 🔶 (logic lưu và giá đã sửa) |
| Xác nhận đặt lịch | — | ⬜ |
| Đặt lịch thành công | `booking-success.html` | 🔶 (đã sửa) |
| Lịch sử đặt lịch | `account.html#bookings` | 🔶 (đã sửa) |
| Thêm dịch vụ: vệ sinh khoang máy, kiểm tra tổng quát, tách cân bằng động | `data/services.js` | Cần bạn cung cấp giá và quy trình |

## 2D – Giỏ hàng, đơn hàng, tài khoản

| Trang | File | Trạng thái |
|---|---|---|
| Mini cart | dùng chung | 🔶 |
| Giỏ hàng | `cart.html` | 🔶 (tự thêm sản phẩm khi giỏ trống: cần bỏ) |
| Checkout COD | `checkout.html` | 🔶 (chưa nhận mã giảm giá từ giỏ hàng) |
| Xác nhận đơn hàng, chi tiết đơn hàng | — | ⬜ |
| Đặt hàng thành công | `order-success.html` | 🔶 |
| Tra cứu đơn | `order-tracking.html` | 🔶 (mã sai vẫn hiện đơn đầu tiên: cần sửa) |
| Đăng nhập, đăng ký | `login.html` | 🔶 |
| Quên mật khẩu | — | ⬜ |
| Dashboard, hồ sơ, địa chỉ, xe, đơn, lịch, yêu thích, bảo hành, đổi trả | `account.html` | 🔶 / ⬜ |

## 2E – Nội dung, chi nhánh, hỗ trợ

| Trang | File | Trạng thái |
|---|---|---|
| Tin tức, chi tiết bài viết | `news.html` | 🔶 / ⬜ |
| Video, chi tiết video | `videos.html` | 🔶 (cần liên kết video thật) |
| Khuyến mãi | `promotions.html` | 🔶 |
| Đánh giá khách hàng | `support.html#reviews` | ⬜ (cần nội dung thật) |
| FAQ và chính sách, hướng dẫn | `support.html` | 🔶 (“Điều khoản sử dụng” chưa có nội dung) |
| Giới thiệu | `about.html` | 🔶 |
| Hệ thống garage, liên hệ, bản đồ | `branches.html` | 🔶 |
| Chi tiết chi nhánh | — | ⬜ |

## Cấu trúc mã nguồn

- CSS: `design-system`, `header`, `footer`, `components`, `home`, `products`, `responsive`; `styles.css` còn giữ cho các trang chưa chuyển và sẽ gỡ dần. `services`, `booking`, `account` tạo ở 2C, 2D.
- JS dùng chung: `storage`, `garage`, `cart`, `booking`, `auth`, `store`, `fitment`, `pricing`, `search`, `components`, `layout`, `product-card`, `vehicle-selector`.
- Tắt/bật ưu đãi miễn công: `PRICING_CONFIG.onlineLaborDiscount.active` trong `js/pricing.js`.
- Bản sao lưu: `_backup-phase1/` (trước Giai đoạn 2), `_backup-v1/` (trước Giai đoạn 1).
