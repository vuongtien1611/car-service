/**
 * DỮ LIỆU TIN TỨC & BÀI VIẾT KINH NGHIỆM CHĂM SÓC XE
 * 5 SAO CAR SERVICE
 */
// Đường dẫn tuyệt đối tới thư viện ảnh
window.ASSET_IMG = window.ASSET_IMG || new URL("../assets/img/", document.currentScript.src).href;
const NEWS_DATA = [
  {
    id: "news-01",
    slug: "khi-nao-nen-thay-dau-nhot-o-to",
    title: "Bao nhiêu km thì nên thay dầu nhớt ô tô một lần? Cách nhận biết dầu biến chất",
    date: "25/11/2026",
    category: "Kinh nghiệm bảo dưỡng",
    image: window.ASSET_IMG + "services/oil-change.webp",
    summary: "Dầu khoáng, dầu bán tổng hợp hay dầu tổng hợp toàn phần có chu kỳ thay khác nhau. Hãy cùng chuyên gia 5 Sao Car Service phân biệt chuẩn xác để tránh xót máy hỏng động cơ.",
    content: `
      <p>Dầu nhớt được ví như máu lưu thông trong cơ thể của chiếc xe. Sau một thời gian hoạt động, các phụ gia chống mài mòn, chống oxy hóa trong dầu sẽ bị thoái hóa và ngậm đầy muội than bẩn.</p>
      <h3>1. Chu kỳ thay dầu theo từng loại nhớt</h3>
      <ul>
        <li><strong>Dầu gốc khoáng (Mineral):</strong> Nên thay sau 5.000 km hoặc 3-4 tháng.</li>
        <li><strong>Dầu bán tổng hợp (Semi-synthetic):</strong> Chu kỳ tối ưu từ 7.000 – 8.000 km.</li>
        <li><strong>Dầu tổng hợp toàn phần (Fully synthetic):</strong> Đạt từ 10.000 – 12.000 km hoặc 1 năm.</li>
      </ul>
      <h3>2. Cách tự kiểm tra qua que thăm nhớt</h3>
      <p>Rút que thăm nhớt khi động cơ nguội, lau sạch bằng giấy trắng rồi cắm lại. Mức dầu lý tưởng phải nằm giữa 2 vạch Min và Max. Nếu dầu chuyển sang màu đen đặc quánh và có mùi khét, bạn cần đưa xe đến xưởng thay dầu ngay lập tức.</p>
    `
  },
  {
    id: "news-02",
    slug: "dau-hieu-can-thay-ac-quy-o-to",
    title: "5 dấu hiệu nhận biết ắc quy ô tô sắp hỏng trước khi xe chết máy giữa đường",
    date: "18/11/2026",
    category: "Kỹ thuật điện ô tô",
    image: window.ASSET_IMG + "categories/battery.webp",
    summary: "Đề xe dai, đèn pha mờ khi nổ máy, bình ắc quy bị phồng rộp hoặc mắt thần chuyển màu đen là những tín hiệu cấp bách cần kiểm tra.",
    content: `
      <p>Tuổi thọ trung bình của ắc quy ô tô tại Việt Nam dao động từ 2 đến 3 năm do khí hậu nhiệt đới nắng nóng đẩy nhanh quá trình bay hơi điện dịch.</p>
      <h3>Các biểu hiện cảnh báo:</h3>
      <ol>
        <li>Động cơ khởi động chậm chạp, tiếng củ đề quay yếu.</li>
        <li>Mắt thần trên bình ắc quy báo màu Đen hoặc Trắng/Đỏ thay vì màu Xanh chuẩn.</li>
        <li>Vỏ bình có hiện tượng phồng rộp cạnh hoặc đóng muối trắng ở cọc bình.</li>
      </ol>
    `
  },
  {
    id: "news-03",
    slug: "cach-doc-thong-so-lop-o-to",
    title: "Hướng dẫn cách đọc thông số lốp xe ô tô từ A-Z cho chủ xe mới",
    date: "12/11/2026",
    category: "Cẩm nang lốp xe",
    image: window.ASSET_IMG + "categories/tires.webp",
    summary: "Dãy ký tự 205/55R16 91V trên lốp xe có ý nghĩa gì? Làm sao biết tuần và năm sản xuất của lốp để không mua phải hàng tồn kho?",
    content: `
      <p>Hiểu rõ thông số lốp giúp bạn chọn đúng loại lốp vừa vặn an toàn và tiết kiệm chi phí.</p>
      <p>Ví dụ: <strong>205/55R16 91V</strong>:</p>
      <ul>
        <li><strong>205:</strong> Bề rộng mặt lốp tiếp xúc mặt đường (205 mm).</li>
        <li><strong>55:</strong> Tỷ lệ chiều cao thành lốp so với bề rộng lốp (55%).</li>
        <li><strong>R:</strong> Cấu trúc lốp Radial bố thép tỏa tròn.</li>
        <li><strong>16:</strong> Đường kính mâm vành lazang (16 inch).</li>
        <li><strong>91:</strong> Chỉ số tải trọng tối đa (615 kg / bánh).</li>
        <li><strong>V:</strong> Tốc độ tối đa cho phép (240 km/h).</li>
      </ul>
    `
  }
];

if (typeof window !== "undefined") {
  window.NEWS_DATA = NEWS_DATA;
}
