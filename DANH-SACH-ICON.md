# 5 Sao Car Service – Hệ thống icon và danh sách icon

Cập nhật ngày 01/12/2026. Bộ icon duy nhất của website: **Lucide v1.84.0** (gói chính thức `lucide-static`, giấy phép ISC). Đã tích hợp **52 icon**, cả 52 đều được mã nguồn gọi tới.

## 1. Cấu trúc

| Thành phần | Vai trò |
|---|---|
| `assets/icons/*.svg` | SVG gốc của Lucide, không chỉnh sửa. Giấy phép ở `assets/icons/LICENSE` |
| `tools/build-icons.mjs` | Đọc thư mục trên và sinh `js/icons.js` |
| `js/icons.js` | Tệp sinh tự động, không sửa tay. Nạp trước `components.js` |
| `css/icons.css` | Kích thước, nét, màu, hàng sao đánh giá |

Website không gọi CDN nào để lấy icon.

## 2. Quy chuẩn

### Kích thước

| Biến | px | Lớp dùng trực tiếp |
|---|---|---|
| `--icon-2xs` | 12 | (chỉ dùng trong CSS) |
| `--icon-xs` | 14 | `ic-xs` |
| `--icon-sm` | 16 | `ic-sm` |
| `--icon-btn` | 18 | (chỉ dùng trong CSS: icon trong nút) |
| `--icon-md` | 20 | `ic-md`, mặc định |
| `--icon-lg` | 24 | `ic-lg` |
| `--icon-xl` | 32 | `ic-xl` |
| `--icon-display` | 40 | (chỉ dùng trong CSS: dấu hoàn tất) |
| `--icon-2xl` | 48 | `ic-2xl`, dùng cho trạng thái trống (đứng riêng một dòng) |

### Nét

| Biến | Giá trị | Áp dụng |
|---|---|---|
| `--icon-stroke` | 1,75 | Mặc định |
| `--icon-stroke-bold` | 2,25 | `ic-xs`, icon trạng thái (còn hàng, tương thích, chip lọc, nút tăng giảm), dấu hoàn tất 40px |
| `--icon-stroke-display` | 1,5 | `ic-xl`, `ic-2xl`, dải cam kết cuối trang, ảnh xe ở My Garage |

Ngoại lệ đang tồn tại: icon 14px ở thanh trên cùng, mũi chỉ menu, chip “Đang chọn” và sao trong nhãn chi nhánh dùng nét 1,75; icon 48px ở giỏ mini trống và kết quả tìm kiếm trống cũng dùng 1,75.

### Màu và biến thể

Icon lấy màu theo chữ (`currentColor`). Màu theo nghĩa: `ic-gold`, `ic-ok`, `ic-warn`, `ic-danger`, `ic-muted`. Thêm `ic-filled` để tô đặc, `ic-inline` cho icon nằm giữa dòng chữ (16px, hoặc 14px trong nhãn nhỏ).

### Cách dùng

```html
<span data-icon="phone" data-size="sm" class="ic-muted"></span>
```

```js
ICONS.phone                                              // icon mặc định
Icons.svg("star", { size: "sm", cls: "ic-filled", label: "Nổi bật" })
```

- `UI.init()` tự đổi mọi `data-icon` có sẵn trong trang thành SVG. HTML do JavaScript dựng sau đó phải dùng `ICONS` / `Icons.svg`, hoặc gọi `UI.hydrateIcons(vùng)`.
- Chuỗi chứa `${ICONS…}` phải là chuỗi mẫu (dấu `` ` ``), không phải nháy đơn hay nháy kép.
- Icon mặc định bị ẩn với trình đọc màn hình. Nút chỉ có icon cần `aria-label`.

### Thêm icon mới

1. Chép tệp `.svg` nguyên bản từ <https://lucide.dev/icons/> vào `assets/icons/`.
2. Nếu cần tên gọi theo ý nghĩa, thêm vào bảng `ALIAS` trong `tools/build-icons.mjs`.
3. Chạy `node tools/build-icons.mjs`.

## 3. Danh sách icon

“Gọi trong code” là tên theo ý nghĩa (dùng được song song tên Lucide). “ICONS cũ” là bộ SVG tự vẽ trước đây trong `components.js`. Đường dẫn trang không ghi `pages/`. “layout” là header, menu, chân trang nên xuất hiện ở mọi trang.

| Icon Lucide | Gọi trong code | Dùng ở đâu | Thay cho |
|---|---|---|---|
| `arrow-left-right` | `compare` | Thẻ sản phẩm, chi tiết sản phẩm, demo | ICONS cũ (so sánh) |
| `arrow-right` | `arrow` | Trang chủ, layout (mega menu), tìm kiếm, thương hiệu và nút, liên kết ở nhiều trang | ICONS cũ; mũi tên gõ `>` ở trang bố cục cũ; chữ `→` ở mega menu; SVG viết tay ở giỏ hàng |
| `award` | `badge` | Cam kết ở trang chủ và chân trang, demo | ICONS cũ |
| `calendar-days` | `calendar` | Trang chủ, layout, danh mục, chi tiết sản phẩm, chi tiết dịch vụ, tài khoản, hỗ trợ, demo | ICONS cũ; 📅 |
| `car-front` | `car` | Trang chủ, layout, danh mục, tìm kiếm, tài khoản, dịch vụ, chi tiết dịch vụ, yêu thích, so sánh, garage, demo | ICONS cũ; 🚗; 2 SVG viết tay ở garage |
| `check` | | Trang chủ, thẻ và chi tiết sản phẩm, đặt lịch, hai trang hoàn tất, chi nhánh, hỗ trợ, garage, thông báo thành công, dòng thời gian đơn, hiệu ứng “Đã thêm” | ICONS cũ; ✓; SVG viết tay (garage, đặt lịch, dấu tích hiệu ứng) |
| `chevron-down` | `down` | Menu, bộ lọc, demo | ICONS cũ |
| `chevron-left` | `left` | Phân trang, thư viện ảnh, demo | ICONS cũ |
| `chevron-right` | `right` | Breadcrumb (cả hai kiểu), phân trang, thư viện ảnh, demo | ICONS cũ; dấu `/` breadcrumb trang cũ; mũi tên vẽ bằng viền CSS; `→` ở demo |
| `circle-alert` | `alert` | Thông báo lỗi, “chưa xác minh” tương thích, hết hàng, nhắc chọn phiên bản | ICONS cũ |
| `circle-question-mark` | | Mục lục hỗ trợ | ❓ |
| `clipboard-check` | | Bước “Đặt hàng” trên dòng thời gian đơn | ✓ |
| `clipboard-list` | | Giới thiệu | 📋 |
| `clock` | | Trang chủ, layout, danh mục, chi tiết sản phẩm, chi nhánh | ICONS cũ; ⏰ |
| `coffee` | | Giới thiệu | ☕ |
| `heart` | | Header, thẻ và chi tiết sản phẩm, yêu thích trống, demo | ICONS cũ; ♥ |
| `image-off` | | Khung thay thế khi ảnh tải lỗi | Hình vẽ tay trong `components.js` |
| `info` | | Ghi chú tương thích, đặt lịch | ICONS cũ; SVG viết tay |
| `layout-dashboard` | | Menu tài khoản | 📊 |
| `layout-grid` | `grid` | Nút xem dạng lưới (danh mục, demo) | ICONS cũ |
| `lightbulb` | | Tra cỡ lốp | 💡 |
| `list` | | Nút xem dạng danh sách (danh mục, demo) | ICONS cũ |
| `list-filter` | `filter` | Nút mở bộ lọc (danh mục) | ICONS cũ |
| `lock` | | Mục lục hỗ trợ | 🔒 |
| `log-in` | | Hai nút Google và Apple ở đăng nhập | 🇬, 🍎 |
| `log-out` | | Menu tài khoản | 🚪 |
| `map-pin` | `pin` | Trang chủ, layout, thương hiệu, chi nhánh, đặt lịch thành công | ICONS cũ; 📍 |
| `menu` | | Nút menu di động | ICONS cũ |
| `minus` | | Số lượng ở giỏ mini, giỏ hàng, chi tiết sản phẩm, demo | ICONS cũ; dấu `-` gõ tay |
| `package` | `box` | Danh mục, thương hiệu, tài khoản, đặt hàng thành công, bước “Đóng gói” | ICONS cũ; 📦; ✓ ở dòng thời gian cũ |
| `package-check` | | Nút đặt hàng (thanh toán), bước “Giao thành công” | 📦 |
| `phone` | | Trang chủ, layout, nút gọi nổi, chi nhánh, chi tiết sản phẩm | ICONS cũ; 📞 |
| `play` | | Video ở trang chủ, trang video, khung “đang cập nhật” | ICONS cũ; ▶ |
| `plus` | | Số lượng, “Đặt lịch mới”, FAQ, thêm xe ở garage | ICONS cũ; dấu `+` gõ tay; SVG viết tay |
| `refresh-cw` | `refresh` | Đổi trả (chi tiết sản phẩm), giỏ hàng, hỗ trợ | ICONS cũ; 🔄; SVG viết tay |
| `ruler` | | Giới thiệu | 📐 |
| `scroll-text` | | Mục lục hỗ trợ | 📜 |
| `search` | | Trang chủ, header, danh mục, tìm kiếm, thương hiệu, chi tiết sản phẩm, tra đơn, tra lốp | ICONS cũ; 🔍 |
| `shield-check` | `shield` | Trang chủ, chân trang, giới thiệu, tài khoản, hỗ trợ, giỏ hàng, bảo hành ở dịch vụ, demo | ICONS cũ; 🛡️; ✓; SVG viết tay |
| `shopping-bag` | `bag` | Giỏ hàng trên header, nút thêm giỏ, giỏ mini trống, demo | ICONS cũ |
| `shopping-cart` | | Giỏ hàng trống, mục lục hỗ trợ | 🛒; SVG viết tay |
| `star` | | Hàng sao đánh giá (`.stars`), tài khoản, chi nhánh, garage, mục lục hỗ trợ | ★, ⭐ |
| `tag` | | Header, trang chủ, danh mục, chi tiết sản phẩm, thương hiệu | ICONS cũ |
| `trash-2` | | Xóa dòng ở giỏ mini và giỏ hàng | ✕ |
| `triangle-alert` | | Ghi chú demo ở đăng nhập | ⚠️ |
| `truck` | | Giao hàng (chi tiết sản phẩm), giỏ hàng, hỗ trợ, bước “Đang giao” | ICONS cũ; 🚚; SVG viết tay |
| `user-round` | `user` | Header, ảnh đại diện tài khoản, demo | ICONS cũ; 👤 |
| `user-round-cog` | | Giới thiệu | 👨‍🔧 |
| `video` | | Giới thiệu | 📹 |
| `wrench` | | Cam kết, trang chủ, gợi ý tìm kiếm dịch vụ, chi tiết sản phẩm, demo | ICONS cũ |
| `x` | `close` | Đóng giỏ mini, hộp thoại, menu, bộ lọc, ảnh lớn; bỏ chip, bỏ so sánh, bỏ yêu thích; “không khớp” | ICONS cũ; `×`, ✕, ✖ |
| `zoom-in` | `zoom` | Nút phóng to ảnh sản phẩm | ICONS cũ |

**Icon đã đóng gói nhưng không dùng: không có.** `circle-alert` và `image-off` không xuất hiện khi mở trang ở trạng thái mặc định; chúng chỉ hiện khi có lỗi, cảnh báo hoặc ảnh hỏng.

Ba nút “Xác nhận đặt hàng COD”, “Xác nhận đặt lịch hẹn” và “Đặt lịch dịch vụ này” đã bỏ ký tự `>` ở cuối mà không thay mũi tên (đã có icon đầu nút).

## 4. Những gì không dùng Lucide

- **Google, Apple:** Lucide không có logo thương hiệu, nên hai nút đăng nhập dùng chung icon `log-in`. Muốn hiện logo thật cần bộ nhận diện chính thức của hai hãng.
- **Zalo:** nút nổi giữ nguyên chữ “Zalo”.
- **Logo hãng phụ tùng:** là ảnh trong `assets/img/brands/`.
- **Điều khiển của trình duyệt:** mũi tên ô chọn, ô kiểm, nút radio.
- **Hình trang trí bằng CSS:** chấm “Còn hàng”, vạch vàng đầu tiêu đề, đường nối dòng thời gian, vòng xoay chờ trong `motion.css`.
- Chữ `×` trong “Quay chậm 3×” ở trang demo là ký hiệu nhân.

Ảnh đối chiếu nằm trong thư mục `review-lucide/` trên máy phát triển (không đưa lên Git).
