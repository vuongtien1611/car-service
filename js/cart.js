/**
 * cart.js — giỏ hàng, yêu thích, so sánh và đơn hàng COD.
 */
const SAMPLE_ORDERS = [
  {
    orderCode: "5S-20261128-091",
    date: "28/11/2026 14:30",
    customer: {
      name: "Anh Nguyễn Minh Đức",
      phone: "0912 345 678",
      address: "Số 15 ngõ 124 Hoàng Hoa Thám, Ba Đình, Hà Nội",
      note: "Giao giờ hành chính, gọi trước 15 phút"
    },
    items: [
      {
        id: "sp-02",
        name: "Lọc gió động cơ Bosch Kia K3 (2013 – 2018)",
        price: 350000,
        qty: 1,
        image: (window.ASSET_IMG || "") + "products/sp-02.webp"
      }
    ],
    total: 350000,
    paymentMethod: "COD (Thanh toán khi nhận hàng)",
    status: "Đang vận chuyển",
    trackingNumber: "VNPOST-8839210"
  }
];

Object.assign(AppStore.prototype, {
  /* ---------- Giỏ hàng ---------- */
  getCart() {
    return Storage.read(STORAGE_KEYS.CART, []);
  },

  saveCart(cart) {
    Storage.write(STORAGE_KEYS.CART, cart);
    window.dispatchEvent(new CustomEvent("5sao:cart_updated"));
  },

  getCartCount() {
    return this.getCart().reduce((sum, item) => sum + (item.qty || 1), 0);
  },

  getCartItemsDetailed() {
    const products = window.PRODUCTS_DATA || [];
    // Mã sản phẩm không còn trong catalog bị bỏ qua, không hiển thị giá giả định
    return this.getCart()
      .map(item => {
        const prod = products.find(p => p.id === item.id);
        const qty = item.qty || 1;
        return prod ? { ...prod, qty, itemTotal: prod.price * qty } : null;
      })
      .filter(Boolean);
  },

  getCartTotal() {
    return this.getCartItemsDetailed().reduce((sum, item) => sum + item.itemTotal, 0);
  },

  addToCart(productId, qty = 1) {
    const cart = this.getCart();
    const existing = cart.find(item => item.id === productId);
    if (existing) existing.qty += qty;
    else cart.push({ id: productId, qty });
    this.saveCart(cart);
  },

  updateCartQty(productId, delta) {
    const cart = this.getCart();
    const existing = cart.find(item => item.id === productId);
    if (existing) {
      existing.qty += delta;
      if (existing.qty <= 0) return this.removeFromCart(productId);
    }
    this.saveCart(cart);
  },

  removeFromCart(productId) {
    this.saveCart(this.getCart().filter(item => item.id !== productId));
  },

  clearCart() {
    this.saveCart([]);
  },

  /* ---------- Yêu thích ---------- */
  getWishlist() {
    return Storage.read(STORAGE_KEYS.WISHLIST, []);
  },

  isInWishlist(productId) {
    return this.getWishlist().includes(productId);
  },

  toggleWishlist(productId) {
    let list = this.getWishlist();
    list = list.includes(productId) ? list.filter(id => id !== productId) : [...list, productId];
    Storage.write(STORAGE_KEYS.WISHLIST, list);
    window.dispatchEvent(new CustomEvent("5sao:wishlist_updated"));
    return list.includes(productId);
  },

  /* ---------- So sánh ---------- */
  getCompareList() {
    return Storage.read(STORAGE_KEYS.COMPARE, []);
  },

  toggleCompare(productId) {
    let list = this.getCompareList();
    if (list.includes(productId)) {
      list = list.filter(id => id !== productId);
    } else {
      if (list.length >= 4) {
        return { success: false, message: "Tối đa chỉ so sánh được 4 sản phẩm cùng lúc!" };
      }
      list.push(productId);
    }
    Storage.write(STORAGE_KEYS.COMPARE, list);
    window.dispatchEvent(new CustomEvent("5sao:compare_updated"));
    return { success: true, isInCompare: list.includes(productId) };
  },

  /* ---------- Đơn hàng ---------- */
  createOrder(orderData) {
    const orders = this.getOrders();
    const orderCode = "5S-" + new Date().getFullYear() + Math.floor(100000 + Math.random() * 900000);
    const newOrder = {
      orderCode,
      date: new Date().toLocaleString("vi-VN"),
      status: "Đang chuẩn bị hàng",
      trackingNumber: "VNPOST-" + Math.floor(1000000 + Math.random() * 9000000),
      ...orderData
    };
    orders.unshift(newOrder);
    Storage.write(STORAGE_KEYS.ORDERS, orders);
    this.clearCart();
    return newOrder;
  },

  getOrders() {
    return Storage.read(STORAGE_KEYS.ORDERS, []);
  }
});
