/**
 * DỮ LIỆU HỆ THỐNG CHI NHÁNH GARAGE 5 SAO CAR SERVICE
 */
// Đường dẫn tuyệt đối tới thư viện ảnh
window.ASSET_IMG = window.ASSET_IMG || new URL("../assets/img/", document.currentScript.src).href;
const BRANCHES_DATA = [
  {
    id: "branch-lb",
    name: "Gara 5 Sao - Long Biên (Hà Nội)",
    isHeadquarters: true,
    address: "Số 8 Nguyễn Văn Cừ, P. Bồ Đề, Q. Long Biên, TP. Hà Nội",
    hotline: "024 7305 5555",
    zalo: "0988 555 555",
    openHours: "8:00 - 19:00 (Từ Thứ 2 đến Chủ Nhật, cả ngày lễ)",
    image: window.ASSET_IMG + "branches/workshop.webp",
    features: [
      "Diện tích xưởng hơn 600m² với 8 cầu nâng hiện đại",
      "Máy cân chỉnh góc đặt bánh xe Hunter 3D Hoa Kỳ",
      "Phòng chờ VIP máy lạnh, trà cà phê và Wi-Fi tốc độ cao miễn phí",
      "Hệ thống camera trực tiếp quan sát kỹ thuật viên thao tác xe",
      "Bãi đỗ xe rộng rãi chứa hơn 20 xe ô tô cùng lúc"
    ],
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.924467389445!2d105.8679469!3d21.0357067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135abd451b6a7a5%3A0xbcf2f6ee3507d30f!2zOCBOZ3V54buFbiBWxINuIEPhu6ssIELhu5MgxJDhu4EsIExvbmcgQmnDqm4sIEjDoCBO4buZaSwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1700000000000!5m2!1svi!2s",
    lat: 21.0357,
    lng: 105.8679
  },
  {
    id: "branch-cd",
    name: "Gara 5 Sao - Cầu Diễn (Hà Nội)",
    isHeadquarters: false,
    address: "Số 2, ngõ 31, phố Cầu Diễn, P. Phúc Diễn, Q. Bắc Từ Liêm, TP. Hà Nội",
    hotline: "024 7305 5556",
    zalo: "0988 555 556",
    openHours: "8:00 - 19:00 (Từ Thứ 2 đến Chủ Nhật)",
    image: window.ASSET_IMG + "services/maintenance.webp",
    features: [
      "Cơ sở đầu tiên đặt nền móng cho chuỗi garage 5 Sao Car Service",
      "Xưởng dịch vụ chuyên sâu bảo dưỡng nhanh, thay dầu & lốp",
      "Đội ngũ thợ trưởng hơn 10 năm kinh nghiệm các dòng xe Nhật - Hàn - Mỹ",
      "Kho phụ tùng sẵn hàng thay thế ngay không cần chờ đợi"
    ],
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.6339178491763!2d105.7533835!3d21.0473305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x313454c7d0d04c45%3A0xd68037b51b329eb!2zMzEgUC4gQ-G6p3UgRGnhu4VuLCBQaMO6YyBEaeG7hW4sIELhuq9jIFThu6sgTGnDqm0sIEjDoCBO4buZaSwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1700000000000!5m2!1svi!2s",
    lat: 21.0473,
    lng: 105.7533
  }
];

if (typeof window !== "undefined") {
  window.BRANCHES_DATA = BRANCHES_DATA;
}
