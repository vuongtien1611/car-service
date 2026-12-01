/**
 * DỮ LIỆU CÁC THƯƠNG HIỆU PHỤ TÙNG CHÍNH HÃNG A-Z (CHUẨN CARiD DIRECTORY)
 */
const BRANDS_DATA = [
  {
    id: "bosch",
    name: "Bosch",
    country: "Đức",
    logoText: "BOSCH",
    badgeColor: "#EA1C24",
    category: "Lọc gió, gạt mưa, má phanh & bugi",
    description: "Nhà cung ứng linh kiện ô tô lớn nhất thế giới, biểu tượng của độ bền và chuẩn xác công nghệ cơ khí Đức.",
    itemCount: 120,
    featured: true
  },
  {
    id: "michelin",
    name: "Michelin",
    country: "Pháp",
    logoText: "MICHELIN",
    badgeColor: "#002F6C",
    category: "Lốp xe ô tô cao cấp",
    description: "Thương hiệu lốp xe êm ái hàng đầu thế giới với các dòng lốp Primacy 4 và Pilot Sport danh tiếng.",
    itemCount: 95,
    featured: true
  },
  {
    id: "castrol",
    name: "Castrol",
    country: "Anh Quốc",
    logoText: "Castrol",
    badgeColor: "#007A33",
    category: "Dầu nhớt động cơ & mỡ bôi trơn",
    description: "Dầu nhớt công nghệ phân tử kép thông minh MAGNATEC và EDGE bảo vệ động cơ toàn diện.",
    itemCount: 42,
    featured: true
  },
  {
    id: "mobil",
    name: "Mobil 1",
    country: "Mỹ",
    logoText: "Mobil 1",
    badgeColor: "#002B49",
    category: "Dầu nhớt tổng hợp toàn phần",
    description: "Dầu động cơ tổng hợp toàn phần chính thức cho giải đua F1 và giải NASCAR danh tiếng.",
    itemCount: 28,
    featured: true
  },
  {
    id: "shell",
    name: "Shell",
    country: "Hà Lan / Anh",
    logoText: "Shell",
    badgeColor: "#DD1D21",
    category: "Dầu nhớt khí thiên nhiên PurePlus",
    description: "Dầu nhớt Shell Helix làm sạch cặn bẩn chủ động, công nghệ độc quyền từ khí tự nhiên GTL.",
    itemCount: 38,
    featured: true
  },
  {
    id: "gs",
    name: "GS Battery",
    country: "Nhật Bản",
    logoText: "GS BATTERY",
    badgeColor: "#0055A5",
    category: "Ắc quy khởi động ô tô",
    description: "Ắc quy khởi động chiếm thị phần số 1 tại Việt Nam, bền bỉ và nguồn điện khởi động ổn định.",
    itemCount: 35,
    featured: true
  },
  {
    id: "varta",
    name: "Varta",
    country: "Đức",
    logoText: "VARTA",
    badgeColor: "#003366",
    category: "Ắc quy tiêu chuẩn Đức & AGM Start-Stop",
    description: "Thương hiệu ắc quy được các hãng xe Mercedes-Benz, BMW, Audi, Porsche chọn làm phụ tùng theo xe xuất xưởng.",
    itemCount: 40,
    featured: true
  },
  {
    id: "denso",
    name: "Denso",
    country: "Nhật Bản",
    logoText: "DENSO",
    badgeColor: "#E2001A",
    category: "Bugi, lốc lạnh & còi xe",
    description: "Thương hiệu phụ tùng điện lạnh và đánh lửa tiêu chuẩn OEM cho hầu hết các dòng xe Toyota, Lexus, Honda.",
    itemCount: 78,
    featured: true
  },
  {
    id: "3m",
    name: "3M",
    country: "Mỹ",
    logoText: "3M AUTO",
    badgeColor: "#ED1C24",
    category: "Chăm sóc xe & Phim cách nhiệt",
    description: "Tập đoàn công nghệ đa quốc gia hàng đầu thế giới về hóa chất chăm sóc xe, băng keo và vật liệu phụ trợ ô tô.",
    itemCount: 45,
    featured: true
  },
  {
    id: "bridgestone",
    name: "Bridgestone",
    country: "Nhật Bản",
    logoText: "BRIDGESTONE",
    badgeColor: "#000000",
    category: "Lốp xe ô tô",
    description: "Thương hiệu lốp xe số 1 Nhật Bản, nổi tiếng với độ bền cao và thích nghi hoàn hảo địa hình Việt Nam.",
    itemCount: 85,
    featured: true
  },
  {
    id: "brembo",
    name: "Brembo",
    country: "Ý",
    logoText: "brembo",
    badgeColor: "#E30613",
    category: "Hệ thống phanh hiệu năng cao",
    description: "Hãng sản xuất đĩa phanh và má phanh hàng đầu cho các dòng xe thể thao và xe sang.",
    itemCount: 32,
    featured: false
  },
  {
    id: "continental",
    name: "Continental",
    country: "Đức",
    logoText: "Continental",
    badgeColor: "#FFA500",
    category: "Lốp xe & phụ tùng an toàn",
    description: "Tập đoàn công nghệ lốp xe cao cấp hàng đầu châu Âu, nổi bật với khả năng kiểm soát lái và quãng đường phanh ngắn.",
    itemCount: 64,
    featured: false
  },
  {
    id: "70mai",
    name: "70mai",
    country: "Trung Quốc / Hệ sinh thái Xiaomi",
    logoText: "70mai",
    badgeColor: "#FF6700",
    category: "Camera hành trình & Phụ kiện thông minh",
    description: "Thương hiệu camera hành trình ô tô thông minh bán chạy nhất với chất lượng ghi hình vượt trội và độ ổn định cao.",
    itemCount: 18,
    featured: false
  },
  {
    id: "motul",
    name: "Motul",
    country: "Pháp",
    logoText: "MOTUL",
    badgeColor: "#EE1D23",
    category: "Dầu nhớt xe đua & chất bôi trơn cao cấp",
    description: "Tiên phong công nghệ este tổng hợp toàn phần 300V cho xe thể thao và xe sang.",
    itemCount: 30,
    featured: false
  }
];

if (typeof window !== "undefined") {
  window.BRANDS_DATA = BRANDS_DATA;
}
