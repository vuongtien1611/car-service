/**
 * storage.js — lớp truy cập LocalStorage dùng chung & lõi AppStore.
 * Các module garage.js, cart.js, booking.js, auth.js bổ sung phương thức vào AppStore.
 * store.js (nạp sau cùng) tạo window.store.
 */
const STORAGE_KEYS = {
  CURRENT_VEHICLE: "5sao_current_vehicle",
  GARAGE: "5sao_garage_vehicles",
  CART: "5sao_cart_items",
  WISHLIST: "5sao_wishlist_ids",
  COMPARE: "5sao_compare_ids",
  ORDERS: "5sao_orders",
  BOOKINGS: "5sao_service_bookings",
  USER: "5sao_user_profile",
  REVIEWS: "5sao_my_reviews"
};

const Storage = {
  read(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value ?? fallback;
    } catch (e) {
      return fallback;
    }
  },
  write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  has(key) {
    return localStorage.getItem(key) !== null;
  },
  remove(key) {
    localStorage.removeItem(key);
  }
};

/** Thoát ký tự HTML cho mọi dữ liệu do người dùng nhập trước khi đưa vào innerHTML */
const escapeHtml = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

class AppStore {
  constructor() {
    this.init();
  }

  /** Khởi tạo dữ liệu mẫu cho lần truy cập đầu tiên */
  init() {
    if (!Storage.has(STORAGE_KEYS.CURRENT_VEHICLE)) {
      this.setCurrentVehicle(DEFAULT_VEHICLE);
    }
    if (!Storage.has(STORAGE_KEYS.GARAGE)) {
      Storage.write(STORAGE_KEYS.GARAGE, SAMPLE_GARAGE);
    }
    if (!Storage.has(STORAGE_KEYS.CART)) {
      Storage.write(STORAGE_KEYS.CART, [{ id: "sp-01", qty: 1 }]);
    }
    if (!Storage.has(STORAGE_KEYS.USER)) {
      Storage.write(STORAGE_KEYS.USER, SAMPLE_USER);
    }
    if (!Storage.has(STORAGE_KEYS.ORDERS)) {
      Storage.write(STORAGE_KEYS.ORDERS, SAMPLE_ORDERS);
    }
    Booking.init();
  }

  formatCurrency(num) {
    if (isNaN(num)) return "0 đ";
    return new Intl.NumberFormat("vi-VN").format(num) + " đ";
  }
}

window.Storage5S = Storage;
window.escapeHtml = escapeHtml;
