/**
 * DỮ LIỆU VIDEO REVIEW & QUY TRÌNH XƯỞNG
 * 5 SAO CAR SERVICE
 */
// Đường dẫn tuyệt đối tới thư viện ảnh, đúng cho cả trang gốc lẫn trang trong /pages/
window.ASSET_IMG = window.ASSET_IMG || new URL("../assets/img/", document.currentScript.src).href;
const VIDEOS_DATA = [
  {
    id: "vid-01",
    title: "Đánh giá Kia K3 2016: Ưu nhược điểm sau 8 năm sử dụng",
    duration: "10:24",
    views: "98K lượt xem",
    publishedTime: "2 tháng trước",
    badge: "Đánh giá xe",
    thumbnail: window.ASSET_IMG + "videos/kia-k3.webp",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "Cùng chuyên gia kỹ thuật 5 Sao Car Service mổ xẻ chi tiết độ bền máy móc, dàn gầm và chi phí bảo dưỡng của chiếc Kia K3 đời 2016 sau 120.000 km."
  },
  {
    id: "vid-02",
    title: "Quy trình thay dầu tại 5 Sao Car Service",
    duration: "06:37",
    views: "54K lượt xem",
    publishedTime: "1 tháng trước",
    badge: "Quy trình chuẩn",
    thumbnail: window.ASSET_IMG + "videos/oil-process.webp",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "Thao tác tiêu chuẩn 6 bước: xả đáy cacte, kiểm tra que thăm, thay long-đen mới và đong chính xác số lít dầu theo định mức của từng động cơ xe."
  },
  {
    id: "vid-03",
    title: "Quy trình bảo dưỡng định kỳ tại gara 5 Sao",
    duration: "09:10",
    views: "37K lượt xem",
    publishedTime: "1 tháng trước",
    badge: "Bảo dưỡng xưởng",
    thumbnail: window.ASSET_IMG + "videos/maintenance.webp",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "Kiểm tra 30 hạng mục an toàn, vệ sinh 4 cụm cùm phanh, lọc gió và cắm máy chẩn đoán lỗi chuyên sâu trước chuyến đi xa."
  },
  {
    id: "vid-04",
    title: "Thay lốp & cân bằng động – Vì sao quan trọng?",
    duration: "05:39",
    views: "41K lượt xem",
    publishedTime: "3 tuần trước",
    badge: "Kỹ thuật lốp",
    thumbnail: window.ASSET_IMG + "videos/tire-balance.webp",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "Tại sao vô lăng bị rung lắc ở dải tốc độ 80-100km/h? Trải nghiệm máy cân mâm bấm chì điện tử Hunter chuẩn xác từng gram tại 5 Sao Car Service."
  }
];

if (typeof window !== "undefined") {
  window.VIDEOS_DATA = VIDEOS_DATA;
}
