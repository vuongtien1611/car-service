/**
 * DỮ LIỆU SẢN PHẨM PHỤ TÙNG & PHỤ KIỆN Ô TÔ CHÍNH HÃNG
 * 5 SAO CAR SERVICE - E-COMMERCE CATALOG
 */
// Đường dẫn tuyệt đối tới thư viện ảnh, đúng cho cả trang gốc lẫn trang trong /pages/
window.ASSET_IMG = window.ASSET_IMG || new URL("../assets/img/", document.currentScript.src).href;
const PRODUCTS_DATA = [
  {
    id: "sp-01",
    sku: "CAS-MAG-5W30-4L",
    name: "Dầu nhớt Castrol MAGNATEC 5W-30 (4L)",
    category: "dau-nhot",
    categoryName: "Dầu nhớt động cơ",
    subCategory: "Dầu tổng hợp",
    brand: "Castrol",
    price: 1250000,
    originalPrice: 1450000,
    rating: 4.8,
    reviewCount: 312,
    image: window.ASSET_IMG + "products/sp-01.webp",
    gallery: [
      window.ASSET_IMG + "products/sp-01.webp",
      window.ASSET_IMG + "products/sp-01-2.webp",
      window.ASSET_IMG + "products/sp-01-3.webp"
    ],
    badge: "Bán chạy nhất",
    inStock: true,
    isFeatured: true,
    fitment: {
      type: "specific",
      fuels: ["Xăng"],
      noElectric: true,
      rules: [
        { make: "Kia", model: "K3", years: [2013, 2024] },
        { make: "Kia", model: "Cerato", years: [2016, 2021] },
        { make: "Hyundai", model: "Accent", years: [2018, 2024] },
        { make: "Hyundai", model: "Elantra", years: [2016, 2024] },
        { make: "Toyota", model: "Vios", years: [2013, 2024] },
        { make: "Mazda", model: "Mazda 3", years: [2015, 2024] }
      ],
      vehicles: [
        "Kia K3 (2013 - 2024)",
        "Kia Cerato (2016 - 2021)",
        "Hyundai Accent (2018 - 2024)",
        "Hyundai Elantra (2016 - 2024)",
        "Toyota Vios (2013 - 2024)",
        "Mazda 3 (2015 - 2024)"
      ],
      note: "Đạt chuẩn API SP / ILSAC GF-6, chống mài mòn từ khi khởi động."
    },
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    videoTitle: "Đánh giá chi tiết Castrol MAGNATEC phân tử kép thông minh",
    specs: {
      "Thương hiệu": "Castrol (Anh Quốc)",
      "Độ nhớt SAE": "5W-30",
      "Dung tích": "Can 4 Lít",
      "Tiêu chuẩn": "API SP, ILSAC GF-6",
      "Loại dầu": "Công nghệ tổng hợp toàn phần",
      "Chu kỳ thay": "8.000 – 10.000 km hoặc 6 tháng",
      "Xuất xứ": "Chính hãng Castrol Việt Nam"
    },
    description: "Castrol MAGNATEC 5W-30 sở hữu các phân tử DUALOCK thông minh bám dính như nam châm lên bề mặt động cơ, tạo thành màng bảo vệ vượt trội, giảm đến 50% hao mòn trong giai đoạn khởi động và khi chạy dừng liên tục trong đô thị."
  },
  {
    id: "sp-02",
    sku: "BOS-AF-K3-1318",
    name: "Lọc gió động cơ Bosch Kia K3 (2013 – 2018)",
    category: "loc-gio",
    categoryName: "Lọc gió & Lọc dầu",
    subCategory: "Lọc gió động cơ",
    brand: "Bosch",
    price: 350000,
    originalPrice: 420000,
    rating: 4.7,
    reviewCount: 128,
    image: window.ASSET_IMG + "products/sp-02.webp",
    gallery: [
      window.ASSET_IMG + "products/sp-02.webp",
      window.ASSET_IMG + "products/sp-02-2.webp",
      window.ASSET_IMG + "products/sp-02-3.webp"
    ],
    badge: "Chính hãng Bosch",
    inStock: true,
    isFeatured: true,
    fitment: {
      type: "specific",
      noElectric: true,
      rules: [
        { make: "Kia", model: "K3", years: [2013, 2018] },
        { make: "Kia", model: "Cerato", years: [2016, 2018] },
        { make: "Hyundai", model: "Elantra", years: [2016, 2018] }
      ],
      vehicles: [
        "Kia K3 (2013 - 2016)",
        "Kia K3 (2016 - 2018)",
        "Kia Cerato (2016 - 2018)",
        "Hyundai Elantra (2016 - 2018)"
      ],
      note: "Kích thước chuẩn OEM 100%, lắp khít không cong vênh."
    },
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    videoTitle: "Hướng dẫn tự thay lọc gió động cơ Bosch cho Kia K3",
    specs: {
      "Thương hiệu": "Bosch (Đức)",
      "Mã phụ tùng OEM": "28113-3X000",
      "Chất liệu": "Sợi vi mô Polyurethane xếp nếp đa lớp",
      "Hiệu suất lọc bụi": "Lọc sạch đến 99% bụi mịn",
      "Chu kỳ khuyến nghị": "Kiểm tra mỗi 5.000 km, thay mới 15.000 – 20.000 km",
      "Bảo hành": "12 tháng đổi mới"
    },
    description: "Lọc gió động cơ Bosch cao cấp giúp bảo vệ buồng đốt khỏi bụi bẩn, cát sạn và vi phân tử mài mòn, tối ưu lượng gió nạp vào buồng đốt giúp xe vận hành êm ái, bốc máy và tiết kiệm nhiên liệu."
  },
  {
    id: "sp-03",
    sku: "GS-BAT-DIN60L",
    name: "Ắc quy GS DIN60L (12V – 60Ah)",
    category: "ac-quy",
    categoryName: "Ắc quy ô tô",
    subCategory: "Ắc quy miễn bảo dưỡng (MF)",
    brand: "GS",
    price: 2390000,
    originalPrice: 2600000,
    rating: 4.9,
    reviewCount: 206,
    image: window.ASSET_IMG + "products/sp-03.webp",
    gallery: [
      window.ASSET_IMG + "products/sp-03.webp",
      window.ASSET_IMG + "products/sp-03-2.webp",
      window.ASSET_IMG + "products/sp-03-3.webp"
    ],
    badge: "Bảo hành 12T",
    inStock: true,
    isFeatured: true,
    fitment: {
      type: "specific",
      battery: "DIN60L",
      rules: [
        { make: "Kia", model: "K3", years: [2013, 2024] },
        { make: "Kia", model: "Cerato", years: [2016, 2021] },
        { make: "Kia", model: "Seltos", years: [2020, 2024] },
        { make: "Hyundai", model: "Accent", years: [2018, 2024] },
        { make: "Hyundai", model: "Elantra", years: [2016, 2024] },
        { make: "Honda", model: "Civic", years: [2016, 2024] }
      ],
      vehicles: [
        "Kia K3 (2013 - 2024)",
        "Kia Cerato (2016 - 2021)",
        "Kia Seltos (2020 - 2024)",
        "Hyundai Accent (2018 - 2024)",
        "Hyundai Elantra (2016 - 2024)",
        "Honda Civic (2016 - 2024)"
      ],
      note: "Cọc chìm DIN tiêu chuẩn châu Âu, dung lượng chuẩn 60Ah."
    },
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    videoTitle: "Quy trình đo đạc dòng sạc và thay ắc quy GS DIN60L tại 5 Sao Car Service",
    specs: {
      "Thương hiệu": "GS Yuasa (Nhật Bản / SX Việt Nam)",
      "Điện thế": "12V",
      "Dung lượng (20HR)": "60Ah",
      "Dòng khởi động nguội (CCA)": "540A",
      "Kích thước": "242 x 175 x 175 mm",
      "Bảo hành": "12 tháng chính hãng",
      "Dịch vụ đi kèm": "Miễn phí lắp đặt & thu mua bình cũ trợ giá 200.000 đ"
    },
    description: "Ắc quy khô miễn bảo dưỡng GS DIN60L thiết kế cọc thụt chuyên dụng cho các dòng xe đời mới lắp chuẩn châu Âu như Kia K3, Cerato, Elantra. Dòng khởi động mạnh mẽ, tuổi thọ bền bỉ từ 2.5 – 3 năm."
  },
  {
    id: "sp-04",
    sku: "MIC-TIRE-20555R16-P4",
    name: "Lốp Michelin Primacy 4 205/55R16",
    category: "lop-xe",
    categoryName: "Lốp xe ô tô",
    subCategory: "Lốp êm ái cao cấp",
    brand: "Michelin",
    price: 2450000,
    originalPrice: 2800000,
    rating: 4.8,
    reviewCount: 199,
    image: window.ASSET_IMG + "products/sp-04.webp",
    gallery: [
      window.ASSET_IMG + "products/sp-04.webp",
      window.ASSET_IMG + "products/sp-04-2.webp",
      window.ASSET_IMG + "products/sp-04-3.webp",
      window.ASSET_IMG + "services/tire.webp"
    ],
    badge: "Êm ái số 1",
    inStock: true,
    isFeatured: true,
    fitment: {
      type: "specific",
      rules: [
        { make: "Kia", model: "K3", years: [2013, 2024] },
        { make: "Kia", model: "Cerato", years: [2016, 2018], engines: ["1.6"] },
        { make: "Toyota", model: "Corolla Altis" },
        { make: "Mazda", model: "Mazda 3", years: [2015, 2019], engines: ["1.5"] },
        { make: "Hyundai", model: "Elantra", engines: ["1.6"] },
        { make: "Ford", model: "Focus", years: [2013, 2019] }
      ],
      tireSize: "205/55R16",
      vehicles: [
        "Kia K3 (2013 - 2024)",
        "Kia Cerato (2016 - 2018 bản 1.6)",
        "Toyota Corolla Altis",
        "Mazda 3 (2015 - 2019 bản 1.5)",
        "Hyundai Elantra 1.6",
        "Ford Focus (2013 - 2019)"
      ],
      note: "Kích thước 205/55R16 chuẩn zin cho mâm 16 inch."
    },
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    videoTitle: "Trải nghiệm độ ồn lốp Michelin Primacy 4 sau 10.000km",
    specs: {
      "Thương hiệu": "Michelin (Pháp / SX Thái Lan)",
      "Kích thước": "205/55R16",
      "Chỉ số tải trọng / Tốc độ": "91V (615 kg / 240 km/h)",
      "Công nghệ": "Silent Rib & EverGrip rãnh gai sâu",
      "Bảo hành": "6 năm chính hãng Michelin",
      "Ưu đãi gara": "Miễn phí công thay, cân bằng động chì dán & bơm khí nitơ"
    },
    description: "Michelin Primacy 4 nổi tiếng với độ êm ái vượt trội, công nghệ hợp chất cao su thế hệ mới giúp khoảng cách phanh ngắn hơn 2.5m khi lốp còn mới và ngắn hơn 5.1m khi lốp đã mòn so với các đối thủ cùng phân khúc."
  },
  {
    id: "sp-05",
    sku: "3M-INT-CL-475",
    name: "Dung dịch vệ sinh nội thất 3M (475ml)",
    category: "cham-soc-xe",
    categoryName: "Chăm sóc xe & Detailing",
    subCategory: "Vệ sinh nội thất",
    brand: "3M",
    price: 290000,
    originalPrice: 350000,
    rating: 4.8,
    reviewCount: 87,
    image: window.ASSET_IMG + "products/sp-05.webp",
    gallery: [
      window.ASSET_IMG + "products/sp-05.webp",
      window.ASSET_IMG + "products/sp-05-2.webp",
      window.ASSET_IMG + "products/sp-05-3.webp"
    ],
    badge: "Chính hãng 3M",
    inStock: true,
    isFeatured: true,
    fitment: {
      type: "universal",
      vehicles: ["Phù hợp với mọi dòng xe ô tô (Kia, Hyundai, Toyota, Mazda, Honda...)"],
      note: "An toàn cho bề mặt da, nỉ, nhựa taplo, trần xe."
    },
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    videoTitle: "Hướng dẫn vệ sinh ghế da và taplo sạch bong với chai xịt 3M",
    specs: {
      "Thương hiệu": "3M (Mỹ)",
      "Dung tích": "475ml (dạng bọt tuyết mịn)",
      "Mùi hương": "Hương cam chanh tự nhiên, khử sạch mùi ẩm mốc",
      "Ứng dụng": "Vệ sinh ghế da, ghế nỉ, taplo, tappi cửa, trần xe",
      "Xuất xứ": "Chính hãng 3M phân phối tại VN"
    },
    description: "Chai xịt bọt vệ sinh nội thất đa năng 3M Interior Cleaner loại bỏ nhanh chóng bụi bẩn, vết ố cà phê, vết dầu mỡ mà không làm khô da hay bay màu nhựa nội thất xe hơi."
  },
  {
    id: "sp-06",
    sku: "DEN-SP-IK20",
    name: "Bugi Denso Iridium Power IK20",
    category: "phu-tung-thay-the",
    categoryName: "Phụ tùng động cơ & gầm",
    subCategory: "Hệ thống đánh lửa",
    brand: "Denso",
    price: 450000,
    originalPrice: 550000,
    rating: 4.7,
    reviewCount: 74,
    image: window.ASSET_IMG + "products/sp-06.webp",
    gallery: [
      window.ASSET_IMG + "products/sp-06.webp",
      window.ASSET_IMG + "products/sp-06-2.webp",
      window.ASSET_IMG + "products/sp-06-3.webp"
    ],
    badge: "Made in Japan",
    inStock: true,
    isFeatured: true,
    fitment: {
      type: "specific",
      fuels: ["Xăng"],
      fuelStrict: true,
      noElectric: true,
      sparkPlug: "IK20",
      rules: [
        { make: "Kia", model: "K3", years: [2013, 2024], engines: ["2.0"] },
        { make: "Kia", model: "Cerato", years: [2016, 2021], engines: ["2.0"] },
        { make: "Hyundai", model: "Elantra", engines: ["2.0"] },
        { make: "Hyundai", model: "Tucson", engines: ["2.0"], fuels: ["Xăng"] },
        { make: "Toyota", model: "Corolla Altis", engines: ["1.8", "2.0"] },
        { make: "Mazda", model: "Mazda 3", engines: ["2.0"] },
        { make: "Mazda", model: "CX-5", engines: ["2.0"] }
      ],
      vehicles: [
        "Kia K3 2.0 (2013 - 2024)",
        "Kia Cerato 2.0 (2016 - 2021)",
        "Hyundai Elantra 2.0",
        "Hyundai Tucson 2.0 Xăng",
        "Toyota Corolla Altis 1.8 / 2.0",
        "Mazda 3 / CX-5 2.0"
      ],
      note: "Cực điện cực Iridium siêu mỏng 0.4mm cho tia lửa đánh cực mạnh."
    },
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    videoTitle: "Bugi Denso Iridium Power chính hãng vs Bugi thường: Khác biệt ra sao?",
    specs: {
      "Thương hiệu": "Denso (Nhật Bản)",
      "Chất liệu đầu cực": "Hợp kim Iridium siêu bền",
      "Đường kính đầu cực": "0.4 mm",
      "Tuổi thọ đánh lửa": "Lên tới 100.000 km",
      "Xuất xứ": "Nhật Bản (Made in Japan)",
      "Đơn vị tính": "Chiếc (Bộ 4 chiếc cho động cơ 4 xy lanh)"
    },
    description: "Bugi Denso Iridium Power IK20 sở hữu cực đánh lửa iridium siêu mảnh 0.4mm giúp tăng cường khả năng bắt lửa, tăng tốc mượt mà, triệt tiêu hiện tượng bỏ máy và giảm thiểu lượng xăng tiêu hao."
  },
  {
    id: "sp-07",
    sku: "MOB-1-5W30-4L",
    name: "Dầu nhớt Mobil 1 Advanced 5W-30 (4L)",
    category: "dau-nhot",
    categoryName: "Dầu nhớt động cơ",
    subCategory: "Dầu tổng hợp cao cấp",
    brand: "Mobil",
    price: 1350000,
    originalPrice: 1550000,
    rating: 4.9,
    reviewCount: 182,
    image: window.ASSET_IMG + "products/sp-07.webp",
    gallery: [
      window.ASSET_IMG + "products/sp-07.webp",
      window.ASSET_IMG + "products/sp-07-2.webp",
      window.ASSET_IMG + "products/sp-07-3.webp",
      window.ASSET_IMG + "services/oil-change.webp"
    ],
    badge: "Cao cấp USA",
    inStock: true,
    isFeatured: true,
    fitment: {
      type: "specific",
      fuels: ["Xăng"],
      noElectric: true,
      rules: [
        { make: "Kia", model: "K3", years: [2013, 2024] },
        { make: "Kia", model: "Cerato", years: [2016, 2021] },
        { make: "Hyundai", model: "Tucson", fuels: ["Xăng"] },
        { make: "Toyota", model: "Camry" },
        { make: "Toyota", model: "Corolla Cross" },
        { make: "Honda", model: "CR-V" },
        { make: "Honda", model: "Civic" },
        { make: "Mazda", model: "CX-5" },
        { make: "Mazda", model: "Mazda 3" }
      ],
      vehicles: [
        "Kia K3 (2013 - 2024)",
        "Kia Cerato (2016 - 2021)",
        "Hyundai Tucson Xăng",
        "Toyota Camry, Corolla Cross",
        "Honda CR-V, Civic",
        "Mazda CX-5, Mazda 3"
      ],
      note: "Dầu nhớt số 1 tại Mỹ, hiệu suất bôi trơn tối đa ở nhiệt độ cao."
    },
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    videoTitle: "Mobil 1 Advanced 5W-30: Phân tích độ nhớt sau 12.000km",
    specs: {
      "Thương hiệu": "Mobil 1 (ExxonMobil - Mỹ)",
      "Độ nhớt": "SAE 5W-30 Full Synthetic",
      "Dung tích": "4 Lít",
      "Tiêu chuẩn": "API SP, ILSAC GF-6A, GM dexos1 Gen 3",
      "Chu kỳ khuyến nghị": "10.000 – 12.000 km",
      "Xuất xứ": "Mỹ / Singapore"
    },
    description: "Mobil 1 Advanced Full Synthetic 5W-30 được tin dùng bởi các hãng xe hàng đầu thế giới, bảo vệ động cơ chống đóng cặn bẩn, kéo dài tuổi thọ động cơ và duy trì công suất tối đa."
  },
  {
    id: "sp-08",
    sku: "SHE-HX8-5W30-4L",
    name: "Dầu nhớt Shell Helix HX8 5W-30 (4L)",
    category: "dau-nhot",
    categoryName: "Dầu nhớt động cơ",
    subCategory: "Dầu tổng hợp",
    brand: "Shell",
    price: 1190000,
    originalPrice: 1350000,
    rating: 4.7,
    reviewCount: 145,
    image: window.ASSET_IMG + "products/sp-08.webp",
    gallery: [
      window.ASSET_IMG + "products/sp-08.webp",
      window.ASSET_IMG + "products/sp-08-2.webp",
      window.ASSET_IMG + "products/sp-08-3.webp"
    ],
    badge: "Tiết kiệm",
    inStock: true,
    isFeatured: true,
    fitment: {
      type: "specific",
      fuels: ["Xăng"],
      noElectric: true,
      rules: [
        { make: "Kia", model: "K3", years: [2013, 2024] },
        { make: "Kia", model: "Morning" },
        { make: "Kia", model: "Soluto" },
        { make: "Hyundai", model: "Grand i10" },
        { make: "Hyundai", model: "Accent" },
        { make: "Toyota", model: "Vios" },
        { make: "Toyota", model: "Innova" },
        { make: "Mitsubishi", model: "Xpander" }
      ],
      vehicles: [
        "Kia K3 (2013 - 2024)",
        "Kia Morning, Soluto",
        "Hyundai Grand i10, Accent",
        "Toyota Vios, Innova",
        "Mitsubishi Xpander"
      ],
      note: "Công nghệ làm sạch chủ động Shell PurePlus từ khí tự nhiên."
    },
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    videoTitle: "Review Shell Helix HX8: Giá hợp lý, bốc máy chạy phố",
    specs: {
      "Thương hiệu": "Shell (Hà Lan / Anh)",
      "Độ nhớt": "SAE 5W-30 Tổng hợp hoàn toàn",
      "Dung tích": "Can 4 Lít",
      "Tiêu chuẩn": "API SP / ACEA A3/B4",
      "Chu kỳ khuyến nghị": "8.000 – 10.000 km",
      "Xuất xứ": "Chính hãng Shell Việt Nam"
    },
    description: "Shell Helix HX8 5W-30 sử dụng công nghệ dầu gốc tổng hợp tinh khiết từ khí tự nhiên PurePlus, giúp làm sạch muội than và bùn cặn động cơ tốt hơn 2 lần so với dầu gốc khoáng thông thường."
  },
  {
    id: "sp-09",
    sku: "CAM-70MAI-A500S",
    name: "Camera hành trình 70mai A500S Pro Plus+ (Trước & Sau)",
    category: "phu-kien",
    categoryName: "Phụ kiện & Đồ chơi xe",
    subCategory: "Camera & Điện tử",
    brand: "70mai",
    price: 2390000,
    originalPrice: 2890000,
    rating: 4.9,
    reviewCount: 310,
    image: window.ASSET_IMG + "products/sp-09.webp",
    gallery: [
      window.ASSET_IMG + "products/sp-09.webp",
      window.ASSET_IMG + "products/sp-09-2.webp",
      window.ASSET_IMG + "products/sp-09-3.webp"
    ],
    badge: "Bán chạy nhất",
    inStock: true,
    isFeatured: true,
    fitment: {
      type: "universal",
      vehicles: ["Phù hợp với mọi dòng xe ô tô 4 - 7 chỗ"],
      note: "Đi dây giấu kín chuyên nghiệp tại xưởng 5 Sao Car Service."
    },
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    videoTitle: "Mở hộp và test thực tế chất lượng video ban đêm camera 70mai A500S",
    specs: {
      "Thương hiệu": "70mai (Hệ sinh thái Xiaomi)",
      "Độ phân giải": "Trước 2.7K (2592x1944) + Sau Full HD 1080P",
      "Cảm biến hình ảnh": "Sony IMX335 khẩu độ F1.8",
      "Tính năng": "Tích hợp GPS, cảnh báo làn đường ADAS, WiFi kết nối App",
      "Hỗ trợ thẻ nhớ": "Lên tới 128GB MicroSD",
      "Bảo hành": "12 tháng đổi mới"
    },
    description: "Camera hành trình quốc dân 70mai A500S Pro Plus+ ghi hình sắc nét 2.7K ngày và đêm, tích hợp GPS hiển thị tốc độ và tọa độ, cảnh báo lệch làn và va chạm sớm ADAS an toàn."
  },
  {
    id: "sp-10",
    sku: "BRI-TIRE-20555R16-T005A",
    name: "Lốp Bridgestone Turanza T005A 205/55R16",
    category: "lop-xe",
    categoryName: "Lốp xe ô tô",
    subCategory: "Lốp êm ái cao cấp",
    brand: "Bridgestone",
    price: 2350000,
    originalPrice: 2650000,
    rating: 4.7,
    reviewCount: 115,
    image: window.ASSET_IMG + "products/sp-10.webp",
    gallery: [
      window.ASSET_IMG + "products/sp-10.webp",
      window.ASSET_IMG + "products/sp-10-2.webp",
      window.ASSET_IMG + "products/sp-10-3.webp",
      window.ASSET_IMG + "services/tire.webp"
    ],
    badge: "Bền bỉ",
    inStock: true,
    isFeatured: false,
    fitment: {
      type: "specific",
      rules: [
        { make: "Kia", model: "K3", years: [2013, 2024] },
        { make: "Kia", model: "Cerato", engines: ["1.6"] },
        { make: "Toyota", model: "Corolla Altis" },
        { make: "Mazda", model: "Mazda 3", engines: ["1.5"] },
        { make: "Hyundai", model: "Elantra", engines: ["1.6"] }
      ],
      tireSize: "205/55R16",
      vehicles: [
        "Kia K3 (2013 - 2024)",
        "Kia Cerato 1.6",
        "Toyota Corolla Altis",
        "Mazda 3 1.5",
        "Hyundai Elantra 1.6"
      ],
      note: "Hông lốp gia cường hấp thụ xung lực tuyệt hảo."
    },
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    videoTitle: "So sánh lốp Bridgestone T005A và Michelin Primacy 4",
    specs: {
      "Thương hiệu": "Bridgestone (Nhật Bản / SX Thái Lan/Indonesia)",
      "Kích cỡ": "205/55R16",
      "Tải trọng / Tốc độ": "91V",
      "Bảo hành": "7 năm chính hãng",
      "Ưu đãi gara": "Miễn phí lắp đặt & cân mâm bấm chì"
    },
    description: "Bridgestone Turanza T005A là dòng lốp êm ái hàng đầu mang lại trải nghiệm êm tĩnh, độ bền cao và bám đường chắc chắn trong điều kiện mưa trơn trượt tại Việt Nam."
  },
  {
    id: "sp-11",
    sku: "VAR-BAT-56030-60AH",
    name: "Ắc quy Varta Blue Dynamic 56030 (12V – 60Ah)",
    category: "ac-quy",
    categoryName: "Ắc quy ô tô",
    subCategory: "Ắc quy nhập khẩu",
    brand: "Varta",
    price: 2450000,
    originalPrice: 2750000,
    rating: 4.9,
    reviewCount: 92,
    image: window.ASSET_IMG + "products/sp-11.webp",
    gallery: [
      window.ASSET_IMG + "products/sp-11.webp",
      window.ASSET_IMG + "products/sp-11-2.webp",
      window.ASSET_IMG + "products/sp-11-3.webp"
    ],
    badge: "Châu Âu",
    inStock: true,
    isFeatured: false,
    fitment: {
      type: "specific",
      battery: "DIN60L",
      rules: [
        { make: "Kia", model: "K3", years: [2013, 2024] },
        { make: "Kia", model: "Cerato" },
        { make: "Hyundai", model: "Accent" },
        { make: "Hyundai", model: "Elantra" },
        { make: "Ford", model: "Focus" }
      ],
      vehicles: [
        "Kia K3 (2013 - 2024)",
        "Kia Cerato",
        "Hyundai Accent",
        "Hyundai Elantra",
        "Ford Focus"
      ],
      note: "Công nghệ tấm lưới PowerFrame độc quyền của Varta Đức."
    },
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    videoTitle: "Công nghệ lưới PowerFrame trên ắc quy Varta hoạt động thế nào?",
    specs: {
      "Thương hiệu": "Varta (Đức / SX Hàn Quốc)",
      "Điện thế / Dung lượng": "12V - 60Ah",
      "Dòng CCA": "540A",
      "Kích thước": "DIN60L (242 x 175 x 175 mm)",
      "Bảo hành": "12 tháng"
    },
    description: "Ắc quy Varta Blue Dynamic xuất xứ Đức, sản xuất tại Hàn Quốc với công nghệ bản cực PowerFrame cung cấp dòng phóng khởi động cao và sạc nhanh hơn 20% so với ắc quy thông thường."
  },
  {
    id: "sp-12",
    sku: "BOS-CABIN-CF01",
    name: "Lọc gió điều hòa than hoạt tính Bosch Cabin Filter Kia K3",
    category: "loc-gio",
    categoryName: "Lọc gió & Lọc dầu",
    subCategory: "Lọc gió điều hòa (Cabin)",
    brand: "Bosch",
    price: 280000,
    originalPrice: 350000,
    rating: 4.8,
    reviewCount: 164,
    image: window.ASSET_IMG + "products/sp-12.webp",
    gallery: [
      window.ASSET_IMG + "products/sp-12.webp",
      window.ASSET_IMG + "products/sp-12-2.webp",
      window.ASSET_IMG + "products/sp-12-3.webp"
    ],
    badge: "Khử mùi kháng khuẩn",
    inStock: true,
    isFeatured: false,
    fitment: {
      type: "specific",
      rules: [
        { make: "Kia", model: "K3", years: [2013, 2024] },
        { make: "Kia", model: "Cerato", years: [2016, 2021] },
        { make: "Hyundai", model: "Elantra", years: [2016, 2023] }
      ],
      vehicles: [
        "Kia K3 (2013 - 2024)",
        "Kia Cerato (2016 - 2021)",
        "Hyundai Elantra (2016 - 2023)"
      ],
      note: "Chứa lớp than hoạt tính lọc bụi mịn PM2.5 và khử mùi hôi điều hòa."
    },
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    videoTitle: "Hướng dẫn 2 phút tự thay lọc gió điều hòa tại nhà",
    specs: {
      "Thương hiệu": "Bosch (Đức)",
      "Công nghệ": "Than hoạt tính Active Carbon 3 lớp",
      "Khả năng lọc": "Bụi mịn PM2.5, khói thuốc, phấn hoa, vi khuẩn",
      "Khuyến nghị thay": "Mỗi 10.000 km hoặc sau mùa mưa nồm ẩm"
    },
    description: "Lọc gió máy lạnh than hoạt tính Bosch ngăn chặn vi khuẩn nấm mốc phát triển trong giàn lạnh ô tô, lọc sạch khí ô nhiễm trước khi vào khoang cabin bảo vệ hệ hô hấp cả gia đình."
  }
];

if (typeof window !== "undefined") {
  window.PRODUCTS_DATA = PRODUCTS_DATA;
}
