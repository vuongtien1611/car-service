/**
 * auth.js — hồ sơ khách hàng (đăng nhập demo, lưu trên trình duyệt).
 */
const SAMPLE_USER = {
  name: "Anh Nguyễn Minh Đức",
  phone: "0912 345 678",
  email: "duc.nguyen@gmail.com",
  address: "Số 15 ngõ 124 Hoàng Hoa Thám, Ba Đình, Hà Nội",
  isLoggedIn: true
};

Object.assign(AppStore.prototype, {
  getUser() {
    return Storage.read(STORAGE_KEYS.USER, { isLoggedIn: false });
  },

  saveUser(userData) {
    Storage.write(STORAGE_KEYS.USER, userData);
    window.dispatchEvent(new CustomEvent("5sao:user_updated"));
  }
});
