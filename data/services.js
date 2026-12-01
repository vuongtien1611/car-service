/**
 * DỮ LIỆU DỊCH VỤ GARAGE & GÓI BẢO DƯỠNG
 * 5 SAO CAR SERVICE
 */
// Đường dẫn tuyệt đối tới thư viện ảnh, đúng cho cả trang gốc lẫn trang trong /pages/
window.ASSET_IMG = window.ASSET_IMG || new URL("../assets/img/", document.currentScript.src).href;
const SERVICES_DATA = [
  {
    id: "dv-01",
    slug: "thay-dau-nhanh",
    name: "Thay dầu động cơ nhanh",
    category: "bao-duong",
    categoryName: "Bảo dưỡng động cơ",
    shortDesc: "Sử dụng dầu nhớt chính hãng, đúng tiêu chuẩn từng dòng xe, hoàn thành trong 30 phút.",
    image: window.ASSET_IMG + "services/oil-change.webp",
    laborCost: 150000,
    laborDiscounted: 0, // Ưu đãi miễn phí công thay khi đặt online
    durationMinutes: 30,
    warranty: "Cam kết 100% dầu chính hãng nguyên can, đền gấp 10 lần nếu phát hiện hàng giả",
    isOilService: true,
    oilOptions: [
      {
        id: "oil-castrol",
        name: "Castrol MAGNATEC 5W-30",
        brand: "Castrol",
        canSize: 4,
        canPrice: 1250000,
        pricePerLiter: 312500,
        badge: "Bảo vệ vượt trội, phù hợp xe phổ thông",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        videoTitle: "Quy trình thay nhớt Castrol MAGNATEC và kiểm tra 12 hạng mục"
      },
      {
        id: "oil-mobil",
        name: "Mobil 1 5W-30",
        brand: "Mobil 1",
        canSize: 4,
        canPrice: 1350000,
        pricePerLiter: 337500,
        badge: "Hiệu suất cao, vận hành êm ái",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        videoTitle: "Quy trình thay dầu nhớt Mobil 1 cao cấp tiêu chuẩn Hoa Kỳ"
      },
      {
        id: "oil-shell",
        name: "Shell Helix HX8 5W-30",
        brand: "Shell",
        canSize: 4,
        canPrice: 1190000,
        pricePerLiter: 297500,
        badge: "Làm sạch động cơ, kéo dài tuổi thọ",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        videoTitle: "Quy trình thay dầu Shell Helix làm sạch cặn bẩn"
      }
    ],
    steps: [
      "Bước 1: Tiếp nhận xe, kiểm tra tình trạng dầu cũ qua que thăm nhớt.",
      "Bước 2: Nâng xe bằng cầu nâng 2 trụ chuyên dụng, xả sạch dầu nhớt đáy cacte.",
      "Bước 3: Thay long-đen ốc rốn dầu mới, kiểm tra hoặc thay cốc lọc dầu.",
      "Bước 4: Châm dầu nhớt mới chính xác theo định mức dung tích của xe.",
      "Bước 5: Nổ máy kiểm tra áp suất dầu và kiểm tra rò rỉ rốn xả.",
      "Bước 6: Dán tem nhắc lịch bảo dưỡng kế tiếp và bàn giao xe."
    ]
  },
  {
    id: "dv-02",
    slug: "bao-duong-dinh-ky",
    name: "Bảo dưỡng định kỳ",
    category: "bao-duong",
    categoryName: "Bảo dưỡng toàn diện",
    shortDesc: "Kiểm tra toàn diện 30 hạng mục, thay thế theo khuyến nghị của hãng giúp xe luôn an toàn.",
    image: window.ASSET_IMG + "services/maintenance.webp",
    laborCost: 350000,
    laborDiscounted: 250000,
    durationMinutes: 90,
    warranty: "Bảo hành 6 tháng hoặc 10.000 km",
    isOilService: false,
    steps: [
      "Kiểm tra hệ thống đèn chiếu sáng, còi, gạt mưa.",
      "Kiểm tra dung dịch làm mát động cơ, dầu trợ lực lái, dầu phanh.",
      "Bảo dưỡng vệ sinh 4 cụm phanh đĩa (tra mỡ ắc phanh, làm sạch má phanh).",
      "Vệ sinh lọc gió động cơ, lọc gió điều hòa.",
      "Kiểm tra hệ thống gầm, rô-tuyn, giảm xóc, lốp và ắc quy.",
      "Quét lỗi hệ thống điện bằng máy chẩn đoán OBD2 chuyên dụng."
    ]
  },
  {
    id: "dv-03",
    slug: "thay-lop-can-bang-dong",
    name: "Thay lốp & Cân bằng động",
    category: "lop-gam",
    categoryName: "Lốp & Khung gầm",
    shortDesc: "Lốp chính hãng, cân bằng động mâm bấm chì, kiểm tra góc đặt bánh xe an toàn.",
    image: window.ASSET_IMG + "services/tire.webp",
    laborCost: 100000,
    laborDiscounted: 0,
    durationMinutes: 45,
    warranty: "Bảo hành lốp theo chính sách nhà sản xuất lên tới 6 - 7 năm",
    isOilService: false,
    steps: [
      "Tháo lốp cũ bằng máy ra vào lốp không chạm mâm hiện đại.",
      "Thay van cao su mới, vệ sinh mép lazang chống xì hơi.",
      "Cân bằng động điện tử Hunter chính xác từng gram chì dán.",
      "Bơm khí Nitơ tinh khiết giúp giữ áp suất lốp ổn định và mát lốp.",
      "Siết ốc lazang bằng cờ lê lực đúng tiêu chuẩn kỹ thuật nhà sản xuất."
    ]
  },
  {
    id: "dv-04",
    slug: "cham-soc-noi-that",
    name: "Chăm sóc nội thất & Detailing",
    category: "detailing",
    categoryName: "Chăm sóc & Làm đẹp xe",
    shortDesc: "Làm sạch sâu từng kẽ hở, dưỡng da, khử mùi ozone, cho không gian xe luôn như mới.",
    image: window.ASSET_IMG + "services/interior.webp",
    laborCost: 650000,
    laborDiscounted: 500000,
    durationMinutes: 120,
    warranty: "Sạch sâu, khử mùi triệt để, sử dụng 100% hóa chất sinh học 3M và Sonax",
    isOilService: false,
    steps: [
      "Hút bụi toàn bộ sàn xe, cốp xe và các hốc kẽ nội thất.",
      "Giặt hơi nước nóng diệt khuẩn trần nỉ và ghế ngồi.",
      "Vệ sinh chi tiết taplo, tappi cửa, vô lăng, khe gió máy lạnh bằng chổi cọ mềm.",
      "Dưỡng bóng và làm mềm da cao cấp, phục hồi bề mặt nhựa nguyên bản.",
      "Xông tinh dầu khử mùi và chạy máy ozone thanh lọc không khí khoang xe."
    ]
  }
];

if (typeof window !== "undefined") {
  window.SERVICES_DATA = SERVICES_DATA;
}
