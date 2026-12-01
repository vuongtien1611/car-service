# 5 Sao Car Service

Website tĩnh cho cửa hàng phụ tùng và garage ô tô 5 Sao tại Hà Nội: bán phụ tùng (đặt hàng COD), đặt lịch dịch vụ, kiểm tra phụ tùng theo xe.

HTML, CSS và JavaScript thuần. Không có bước build, không có máy chủ, không cần cài thư viện.

> Đây là **bản demo giao diện (front-end)**. Dữ liệu sản phẩm, giá, đánh giá và tài khoản là dữ liệu mẫu; giỏ hàng, đơn hàng, lịch hẹn lưu trong LocalStorage của trình duyệt; đăng nhập chỉ là minh họa.

**Xem trực tuyến:** https://vuongtien1611.github.io/car-service/

## Chạy website

Tải mã nguồn rồi mở `index.html` bằng trình duyệt.

```bash
git clone https://github.com/vuongtien1611/car-service.git
```

Cũng có thể phục vụ thư mục bằng web server tĩnh bất kỳ, ví dụ `python -m http.server 8000` rồi mở `http://localhost:8000`.

Cần mạng cho phông chữ Google Fonts và bản đồ Google Maps. Phần còn lại, gồm cả icon, chạy offline.

## Chức năng chính

| Nhóm | Trang (trong `pages/`) |
|---|---|
| Sản phẩm | `products.html`, `product-detail.html`, `search.html`, `brands.html` |
| Xe và so sánh | `garage.html`, `tire-search.html`, `compare.html`, `wishlist.html` |
| Dịch vụ và đặt lịch | `services.html`, `service-detail.html`, `service-booking.html`, `booking-success.html` |
| Mua hàng | `cart.html`, `checkout.html`, `order-success.html`, `order-tracking.html` |
| Tài khoản | `login.html`, `account.html` |
| Nội dung | `news.html`, `videos.html`, `promotions.html`, `branches.html`, `about.html`, `support.html` |
| Thư viện hiệu ứng | `motion-demo.html` |

## Cấu trúc thư mục

```
index.html      Trang chủ
pages/          Các trang con
css/            design-system, icons, header, components, footer, home, products,
                responsive, motion; styles.css cho các trang chưa chuyển bố cục
js/             Module dùng chung (storage, garage, cart, booking, auth, fitment,
                pricing, search, components, layout, product-card, vehicle-selector,
                icons, motion) và mã riêng từng trang
data/           Dữ liệu xe, sản phẩm, dịch vụ, chi nhánh, thương hiệu, tin, video
assets/img/     Hình ảnh website (nguồn và giấy phép: assets/img/CREDITS.md)
assets/icons/   SVG Lucide gốc
tools/          build-icons.mjs
```

Dữ liệu nằm trong các tệp `data/*.js` (không dùng JSON) để mở được trực tiếp bằng `file://`. Video chưa có tệp thật nên trang hiển thị “Video đang được cập nhật”.

## Ghi chú phát triển

- **Thứ tự nạp:** `data/*` → `storage, garage, cart, booking, auth, store` → `fitment, pricing, search` → `icons, components, layout, product-card, vehicle-selector` → mã của trang.
- **Giá dịch vụ:** một công thức duy nhất trong `js/pricing.js`. Bật hoặc tắt ưu đãi miễn công tại `PRICING_CONFIG.onlineLaborDiscount.active`.
- **Tương thích xe:** `js/fitment.js`. Thiếu dữ liệu thì báo “Chưa xác minh khả năng tương thích”.
- **Icon:** chỉ dùng [Lucide](https://lucide.dev) (giấy phép ISC). Thêm icon: chép tệp SVG vào `assets/icons/` rồi chạy `node tools/build-icons.mjs`. Quy chuẩn kích thước và nét nằm ở đầu `css/icons.css`.
- **Hiệu ứng chuyển động** (`css/motion.css`, `js/motion.js`): bật trên mọi trang, nạp trong `<head>`. Bỏ hai dòng nạp là trang trở về không hiệu ứng; hệ điều hành bật “giảm chuyển động” thì hiệu ứng tự tắt. Thêm hiệu ứng hiện dần cho phần tử bằng `data-motion="up|fade|left|right|scale|clip"`. Xem đủ các kiểu tại `pages/motion-demo.html`.

## Cập nhật bản trực tuyến

GitHub Pages xuất bản từ nhánh `gh-pages`. Sau khi commit trên `main`:

```bash
git push origin main
git push origin main:gh-pages
```

## Trạng thái

Tiến độ từng trang và các việc còn lại: [KE-HOACH-GIAI-DOAN-2.md](KE-HOACH-GIAI-DOAN-2.md).

## Hình ảnh và thương hiệu

Ảnh chụp và logo có nguồn, giấy phép ghi trong [assets/img/CREDITS.md](assets/img/CREDITS.md); ảnh CC BY / CC BY-SA bắt buộc ghi nguồn khi sử dụng. Ảnh sản phẩm là ảnh dựng 3D minh họa, không phải ảnh đóng gói của hãng. Logo là nhãn hiệu của chủ sở hữu tương ứng và cần xác nhận quyền sử dụng trước khi công bố chính thức.

Repository chưa kèm giấy phép mã nguồn.
