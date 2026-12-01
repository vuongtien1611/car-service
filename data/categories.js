/**
 * Thông tin ngành hàng dùng cho trang danh mục, tìm kiếm và chi tiết sản phẩm.
 * Phần "tips" là hướng dẫn chọn mua phổ thông, không phải cam kết của hãng.
 */
const CATEGORIES_DATA = [
  {
    id: "dau-nhot", name: "Dầu nhớt động cơ", short: "Dầu nhớt", thumb: "sp-01", serviceId: "dv-01",
    desc: "Dầu động cơ theo cấp độ nhớt và dung tích. Chọn đúng phiên bản xe để tính theo định mức dầu.",
    tips: [
      ["Đúng cấp độ nhớt", "Đối chiếu cấp độ nhớt (ví dụ 5W-30) với sổ hướng dẫn sử dụng của xe."],
      ["Đúng loại động cơ", "Máy xăng và máy dầu dùng tiêu chuẩn dầu khác nhau. Kiểm tra tiêu chuẩn API/ACEA trên can."],
      ["Đúng dung tích", "Chọn đầy đủ phiên bản xe để website tính lượng dầu theo định mức."]
    ]
  },
  {
    id: "loc-gio", name: "Lọc gió & lọc dầu", short: "Lọc gió", thumb: "sp-02", serviceId: "dv-02",
    desc: "Lọc gió động cơ và lọc gió điều hòa. Cùng dòng xe nhưng khác đời có thể dùng kích thước lọc khác nhau.",
    tips: [
      ["Phân biệt hai loại", "Lọc gió động cơ bảo vệ buồng đốt, lọc điều hòa lọc không khí vào cabin."],
      ["Đối chiếu đời xe", "Kiểm tra năm sản xuất trong danh sách tương thích trước khi mua."],
      ["Kiểm tra định kỳ", "Đi đường nhiều bụi nên kiểm tra lọc sớm hơn chu kỳ thông thường."]
    ]
  },
  {
    id: "ac-quy", name: "Ắc quy ô tô", short: "Ắc quy", thumb: "sp-03", serviceId: "dv-02",
    desc: "Ắc quy khởi động 12V. Đối chiếu mã kích thước, chiều cọc và dung lượng với bình đang dùng.",
    tips: [
      ["Mã kích thước", "Mã như DIN60L cho biết kích thước và vị trí cọc, thường in trên bình cũ."],
      ["Dung lượng (Ah)", "Không nên chọn dung lượng thấp hơn khuyến nghị của xe."],
      ["Xe có Start-Stop", "Cần loại ắc quy được thiết kế cho hệ thống Start-Stop."]
    ]
  },
  {
    id: "lop-xe", name: "Lốp xe ô tô", short: "Lốp xe", thumb: "sp-04", serviceId: "dv-03",
    desc: "Lốp ô tô theo kích thước mâm. Đọc cỡ lốp trên hông lốp đang dùng trước khi chọn.",
    tips: [
      ["Đọc cỡ lốp", "205/55R16 nghĩa là rộng 205 mm, tỷ lệ thành lốp 55%, mâm 16 inch."],
      ["Tải trọng & tốc độ", "Chỉ số như 91V không nên thấp hơn khuyến nghị của nhà sản xuất xe."],
      ["Cân bằng sau khi thay", "Cân bằng động giúp giảm rung vô lăng và mòn lốp không đều."]
    ]
  },
  {
    id: "cham-soc-xe", name: "Chăm sóc xe", short: "Chăm sóc xe", thumb: "sp-05", serviceId: "dv-04",
    desc: "Dung dịch vệ sinh và chăm sóc nội thất, ngoại thất ô tô.",
    tips: [
      ["Thử trước", "Thử dung dịch ở vị trí khuất trước khi dùng trên diện rộng."],
      ["Dụng cụ sạch", "Dùng khăn mềm riêng cho từng bề mặt để tránh xước."],
      ["Đọc hướng dẫn", "Làm theo thời gian chờ và cách pha ghi trên nhãn sản phẩm."]
    ]
  },
  {
    id: "phu-kien", name: "Phụ kiện & công nghệ", short: "Phụ kiện", thumb: "sp-09", serviceId: "dv-02",
    desc: "Camera hành trình và phụ kiện điện tử cho xe.",
    tips: [
      ["Vị trí lắp", "Không lắp thiết bị che tầm nhìn hoặc nằm trên vùng bung túi khí."],
      ["Đi dây gọn", "Đi dây âm giúp nội thất gọn và an toàn hơn."],
      ["Thẻ nhớ phù hợp", "Chọn thẻ nhớ đúng dung lượng tối đa mà thiết bị hỗ trợ."]
    ]
  },
  {
    id: "phu-tung-thay-the", name: "Phụ tùng động cơ & gầm", short: "Phụ tùng động cơ", thumb: "sp-06", serviceId: "dv-02",
    desc: "Phụ tùng thay thế cho động cơ và gầm xe. Đối chiếu mã theo động cơ trước khi đặt hàng.",
    tips: [
      ["Đúng mã động cơ", "Mã bugi phụ thuộc động cơ, không chỉ phụ thuộc dòng xe."],
      ["Chỉ cho máy xăng", "Động cơ dầu không sử dụng bugi đánh lửa."],
      ["Thay theo bộ", "Bugi thường được thay đồng thời cho tất cả xy lanh."]
    ]
  }
];

window.CATEGORIES_DATA = CATEGORIES_DATA;
