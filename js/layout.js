/**
 * layout.js — header, mega menu, menu di động và footer dùng chung cho MỌI trang.
 */
(() => {
  const I = ICONS;

  const NAV_PARTS = [
    ["Động cơ & dầu nhớt", [
      ["products.html?category=dau-nhot", "Dầu động cơ Castrol / Mobil 1"],
      ["products.html?category=dau-nhot", "Dầu nhớt Shell Helix cao cấp"],
      ["products.html?category=loc-gio", "Lọc gió động cơ chuẩn OEM"],
      ["products.html?category=loc-gio", "Lọc dầu nhớt chính hãng"],
      ["products.html?category=phu-tung-thay-the", "Bugi Iridium Denso Power"]]],
    ["Gầm & hệ thống phanh", [
      ["products.html?category=phu-tung-thay-the", "Má phanh Bosch / Brembo"],
      ["products.html?category=phu-tung-thay-the", "Đĩa phanh tản nhiệt"],
      ["products.html?category=phu-tung-thay-the", "Gạt mưa xương mềm Aerotwin"],
      ["products.html?category=phu-tung-thay-the", "Rô-tuyn & cao su chân máy"],
      ["products.html", "<strong>Xem tất cả phụ tùng</strong>"]]],
    ["Điện, ắc quy & phụ kiện", [
      ["products.html?category=ac-quy", "Ắc quy GS miễn bảo dưỡng (MF)"],
      ["products.html?category=ac-quy", "Ắc quy Varta tiêu chuẩn Đức"],
      ["products.html?category=ac-quy", "Ắc quy AGM Start-Stop"],
      ["products.html?category=phu-kien", "Camera hành trình 70mai 2.7K"],
      ["products.html?category=phu-kien", "Cảm biến áp suất lốp van trong"],
      ["products.html?collection=bestseller", "<strong>Sản phẩm được quan tâm</strong>"],
      ["products.html?collection=sale", "<strong>Đang giảm giá</strong>"]]]
  ];
  const NAV_SERVICES = [
    ["Bảo dưỡng kỹ thuật", [
      ["service-booking.html", "<strong>Đặt lịch thay dầu nhanh 30 phút</strong>"],
      ["service-detail.html?id=dv-02", "Bảo dưỡng định kỳ 30 hạng mục"],
      ["service-detail.html?id=dv-03", "Thay lốp & cân bằng động Hunter"],
      ["services.html", "Cân chỉnh góc đặt bánh xe 3D"]]],
    ["Chăm sóc & phục hồi", [
      ["service-detail.html?id=dv-04", "Chăm sóc nội thất & khử mùi ozone"],
      ["services.html", "Vệ sinh khoang máy hơi nước nóng"],
      ["services.html", "Cứu hộ ắc quy & kích bình tận nơi"],
      ["services.html", "<strong>Xem bảng giá dịch vụ</strong>"]]]
  ];
  const NAV_TIRES = [
    ["tire-search.html", "<strong>Tra cứu theo kích thước lốp xe</strong>"],
    ["products.html?category=lop-xe&brand=Michelin", "Lốp Michelin Primacy 4 & Pilot Sport"],
    ["products.html?category=lop-xe&brand=Bridgestone", "Lốp Bridgestone Turanza T005A"],
    ["products.html?category=lop-xe&brand=Continental", "Lốp Continental MaxContact MC6"]
  ];

  const esc = escapeHtml;

  UI.renderHeader = function (activeMenu = "") {
    const base = this.getBasePath();
    const pg = `${base}pages/`;
    const img = `${base}assets/img/`;
    const store = window.store;
    const vehicle = store ? store.getCurrentVehicle() : null;
    const user = store ? store.getUser() : { isLoggedIn: false };
    const cartCount = store ? store.getCartCount() : 0;
    const wishCount = store ? store.getWishlist().length : 0;
    const vehicleText = vehicle ? `${vehicle.make} ${vehicle.model} ${vehicle.year}` : "Chọn xe của bạn";
    const userHref = pg + (user.isLoggedIn ? "account.html" : "login.html");
    const userName = user.isLoggedIn ? (user.name ? user.name.split(" ").pop() : "Tài khoản") : "Đăng nhập";

    const list = items => `<ul>${items.map(([h, t]) => `<li><a href="${pg}${h}">${t}</a></li>`).join("")}</ul>`;
    const cols = groups => groups.map(([t, items]) => `<div><h4>${t}</h4>${list(items)}</div>`).join("");
    const feature = (href, image, title, desc, cta) => `
      <a class="mega-feature" href="${pg}${href}">
        <img src="${img}${image}" alt="" loading="lazy">
        <b>${title}</b><span>${desc}</span><em>${cta} ${I.arrow}</em>
      </a>`;
    const thumbs = [["dau-nhot", "sp-01", "Dầu nhớt"], ["loc-gio", "sp-02", "Lọc gió"], ["ac-quy", "sp-03", "Ắc quy"],
      ["lop-xe", "sp-04", "Lốp xe"], ["phu-tung-thay-the", "sp-06", "Bugi & động cơ"], ["phu-kien", "sp-09", "Phụ kiện"]]
      .map(([c, p, t]) => `<a class="mega-thumb" href="${pg}products.html?category=${c}"><img src="${img}products/${p}.webp" alt="" loading="lazy">${t}</a>`).join("");

    const item = (key, href, label, mega = "", extra = "") => `
      <li class="nv-item ${activeMenu === key ? "active" : ""} ${extra}">
        <a class="nv-link" href="${href}">${label}${mega ? I.down : ""}</a>${mega}
      </li>`;

    const nav = [
      item("home", `${base}index.html`, "Trang chủ", "", "nv-item-extra"),
      item("products", `${pg}products.html`, "Phụ tùng ô tô", `
        <div class="mega mega-parts">
          <div class="mega-thumbs">${thumbs}</div>${cols(NAV_PARTS)}
          ${feature("products.html", "categories/engine.webp", "Phụ tùng chính hãng", "Tra đúng mã theo đời xe và động cơ của bạn.", "Xem toàn bộ catalog")}
        </div>`),
      item("services", `${pg}services.html`, "Dịch vụ garage", `
        <div class="mega mega-services">${cols(NAV_SERVICES)}
          ${feature("service-booking.html", "services/oil-change.webp", "Thay dầu nhanh 30 phút", Pricing.isPromoActive() ? "Miễn phí công thay khi đặt lịch online." : `Công thay ${Pricing.money(Pricing.labor("dv-01").net)}.`, "Đặt lịch ngay")}
          ${feature("service-detail.html?id=dv-03", "services/tire.webp", "Lốp & cân bằng động", "Cân bằng động điện tử, kiểm tra góc lái.", "Xem dịch vụ")}
        </div>`),
      item("tires", `${pg}products.html?category=lop-xe`, "Lốp xe", `
        <div class="mega mega-tires">
          <div><h4>Công cụ & dòng lốp</h4>${list(NAV_TIRES)}</div>
          <div><h4>Thương hiệu lốp</h4><div class="mega-logos">
            <a href="${pg}products.html?category=lop-xe&brand=Michelin"><img src="${img}brands/michelin.svg" alt="Michelin"></a>
            <a href="${pg}products.html?category=lop-xe&brand=Bridgestone"><img src="${img}brands/bridgestone.svg" alt="Bridgestone"></a>
            <a href="${pg}products.html?category=lop-xe&brand=Continental">Continental</a>
          </div></div>
          ${feature("tire-search.html", "campaign/tire.webp", "Gói cân mâm 3D Hunter", "Tặng kèm khi thay 4 lốp Michelin hoặc Bridgestone.", "Chọn cỡ lốp")}
        </div>`),
      item("care", `${pg}products.html?category=cham-soc-xe`, "Chăm sóc xe"),
      item("brands", `${pg}brands.html`, "Thương hiệu"),
      item("garage", `${pg}garage.html`, "My Garage"),
      item("tracking", `${pg}order-tracking.html`, "Tra cứu đơn", "", "nv-item-extra")
    ].join("");

    const mGroup = (label, links) => `<details><summary>${label}${I.down}</summary>${list(links)}</details>`;

    const html = `
      <div class="tb">
        <div class="wrap">
          <div class="tb-group">
            <span class="tb-item">${I.phone}<span>Hotline <strong><a href="tel:02473055555">024 7305 5555</a></strong></span></span>
            <span class="tb-item tb-addr">${I.pin}<span>Long Biên & Cầu Diễn, Hà Nội</span></span>
            <span class="tb-item">${I.clock}<span>8:00 – 19:00, T2 – CN</span></span>
          </div>
          <div class="tb-item tb-promo">
            <span>Ưu đãi tháng này: giảm đến 20% <span class="tb-promo-long">phụ tùng & bảo dưỡng</span></span>
            <a href="${pg}promotions.html">Xem ngay</a>
          </div>
          <div class="tb-group">
            <a href="${pg}branches.html">Hệ thống gara</a>
            <a href="${pg}support.html">Hỗ trợ</a>
          </div>
        </div>
      </div>

      <div class="hd">
        <div class="wrap">
          <button class="hd-burger" type="button" aria-label="Mở menu" aria-expanded="false" data-menu="open">${I.menu}</button>
          <a class="hd-logo" href="${base}index.html" title="5 Sao Car Service">
            <img src="${img}brand/logo-5sao.webp" alt="5 Sao Car Service" width="86" height="56">
          </a>
          <div class="hd-search header-search">
            <form id="mainSearchForm" role="search" onsubmit="UI.handleSearchSubmit(event)">
              ${I.search}
              <input type="search" id="headerSearchInput" aria-label="Tìm kiếm" placeholder="${window.innerWidth < 768 ? "Tìm phụ tùng, mã SKU…" : "Tìm phụ tùng, mã SKU, dịch vụ…"}" autocomplete="off" oninput="UI.handleSearchInput(this.value)">
              <button type="submit">Tìm</button>
            </form>
            <div class="search-results-dropdown" id="searchResultsDropdown"></div>
          </div>
          <div class="hd-actions">
            <button type="button" class="hd-act header-vehicle-btn" onclick="UI.openVehicleModal({ navigate: true })" aria-label="Chọn xe">
              <span class="hd-icon-wrap">${I.car}</span>
              <span><small>Xe của bạn</small><b id="headerVehicleName">${esc(vehicleText)}</b></span>
            </button>
            <a class="hd-act hd-act-user" href="${userHref}" aria-label="Tài khoản">
              <span class="hd-icon-wrap">${I.user}</span>
              <span><small>Tài khoản</small><b>${esc(userName)}</b></span>
            </a>
            <a class="hd-act hd-act-wish" href="${pg}wishlist.html" aria-label="Sản phẩm yêu thích">
              <span class="hd-icon-wrap">${I.heart}<span class="hd-badge" id="headerWishCount">${wishCount}</span></span>
              <span><small>Đã lưu</small><b>Yêu thích</b></span>
            </a>
            <button type="button" class="hd-act" onclick="UI.toggleMiniCart()" aria-label="Giỏ hàng">
              <span class="hd-icon-wrap">${I.bag}<span class="hd-badge" id="headerCartCount">${cartCount}</span></span>
              <span><small>Giỏ hàng</small><b id="headerCartTotal">${store ? store.formatCurrency(store.getCartTotal()) : "0 đ"}</b></span>
            </button>
          </div>
        </div>
      </div>

      <nav class="nv" aria-label="Điều hướng chính">
        <div class="wrap">
          <ul class="nv-list">${nav}</ul>
          <div class="nv-side">
            <a class="nv-promo" href="${pg}promotions.html">${I.tag}Khuyến mãi tháng</a>
            <a class="nv-book" href="${pg}service-booking.html">${I.calendar}Đặt lịch</a>
          </div>
        </div>
      </nav>`;

    const container = document.getElementById("header-container");
    if (container) container.innerHTML = html;

    // Menu di động nằm ngoài header để không bị giới hạn bởi stacking context
    let drawer = document.getElementById("mnavRoot");
    if (!drawer) {
      drawer = document.createElement("div");
      drawer.id = "mnavRoot";
      document.body.appendChild(drawer);
    }
    drawer.innerHTML = `
      <div class="mnav-overlay" data-menu="close"></div>
      <aside class="mnav" aria-label="Menu">
        <div class="mnav-head">
          <img src="${img}brand/logo-5sao.webp" alt="5 Sao Car Service">
          <button type="button" class="mnav-close" aria-label="Đóng menu" data-menu="close">${I.close}</button>
        </div>
        <div class="mnav-body">
          <a href="${base}index.html">Trang chủ</a>
          ${mGroup("Phụ tùng ô tô", NAV_PARTS.flatMap(g => g[1]))}
          ${mGroup("Dịch vụ garage", NAV_SERVICES.flatMap(g => g[1]))}
          ${mGroup("Lốp xe", [["products.html?category=lop-xe", "<strong>Tất cả lốp xe</strong>"], ...NAV_TIRES])}
          <a href="${pg}products.html?category=cham-soc-xe">Chăm sóc xe</a>
          <a href="${pg}brands.html">Thương hiệu</a>
          <a href="${pg}garage.html">My Garage</a>
          <a href="${userHref}">Tài khoản${user.isLoggedIn ? " · " + esc(userName) : ""}</a>
          <a href="${pg}wishlist.html">Yêu thích</a>
          <a href="${pg}compare.html">So sánh sản phẩm</a>
          <a href="${pg}order-tracking.html">Tra cứu đơn</a>
          <a href="${pg}promotions.html">Khuyến mãi tháng</a>
          <a href="${pg}branches.html">Hệ thống gara</a>
          <a href="${pg}support.html">Hỗ trợ</a>
        </div>
        <div class="mnav-foot">
          <a class="v-btn v-btn-gold" href="${pg}service-booking.html">${I.calendar}Đặt lịch dịch vụ</a>
          <a class="v-btn v-btn-dark" href="tel:02473055555">${I.phone}024 7305 5555</a>
        </div>
      </aside>`;
  };

  UI.setMenu = open => {
    document.body.classList.toggle("menu-open", open);
    document.querySelector(".hd-burger")?.setAttribute("aria-expanded", String(open));
    if (open) setTimeout(() => document.querySelector(".mnav-close")?.focus(), 60);
  };
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-menu]");
    if (t) UI.setMenu(t.dataset.menu === "open");
  });

  UI.renderFooter = function () {
    const base = this.getBasePath();
    const pg = `${base}pages/`;
    const links = items => `<ul>${items.map(([h, t]) => `<li><a href="${pg}${h}">${t}</a></li>`).join("")}</ul>`;
    const promise = (icon, t, d) => `<li>${I[icon]}<span><b>${t}</b><span>${d}</span></span></li>`;

    const html = `
      <section class="promise" aria-label="Cam kết dịch vụ">
        <ul class="wrap">
          ${promise("shield", "Phụ tùng chính hãng", "Nguồn gốc rõ ràng, CO/CQ đầy đủ")}
          ${promise("wrench", "Kỹ thuật viên chuyên nghiệp", "Đào tạo bài bản, tay nghề cao")}
          ${promise("badge", "Bảo hành rõ ràng", "An tâm sử dụng, đổi mới 7 ngày")}
          ${promise("calendar", "Đặt lịch nhanh", "Chọn giờ online, tiếp đón ưu tiên")}
        </ul>
      </section>
      <footer class="ft">
        <div class="wrap">
          <div class="ft-grid">
            <div class="ft-about">
              <img class="ft-logo" src="${base}assets/img/brand/logo-5sao.webp" alt="5 Sao Car Service" loading="lazy">
              <p><strong>Công ty TNHH 5 Sao Car Service</strong><br>Chuỗi garage cung cấp phụ tùng ô tô chính hãng, bảo dưỡng nhanh, sửa chữa và chăm sóc xe.</p>
              <ul class="ft-addr">
                <li>${I.pin}<span>Cơ sở 1: Số 8 Nguyễn Văn Cừ, P. Bồ Đề, Q. Long Biên, Hà Nội</span></li>
                <li>${I.pin}<span>Cơ sở 2: Số 2, ngõ 31, phố Cầu Diễn, Bắc Từ Liêm, Hà Nội</span></li>
              </ul>
              <p>MST: 0109999999</p>
              <div class="ft-social">
                <a href="https://facebook.com" target="_blank" rel="noopener">Facebook</a>
                <a href="https://youtube.com" target="_blank" rel="noopener">YouTube</a>
                <a href="https://tiktok.com" target="_blank" rel="noopener">TikTok</a>
                <a href="https://zalo.me" target="_blank" rel="noopener">Zalo</a>
              </div>
            </div>
            <div><h4>Về chúng tôi</h4>${links([["about.html", "Giới thiệu chuỗi garage"], ["branches.html", "Hệ thống xưởng dịch vụ"], ["news.html", "Cẩm nang kỹ thuật xe"], ["videos.html", "Video quy trình tại xưởng"], ["branches.html#contact", "Liên hệ hợp tác"]])}</div>
            <div><h4>Chính sách</h4>${links([["support.html#warranty", "Chính sách bảo hành"], ["support.html#returns", "Chính sách đổi trả 7 ngày"], ["support.html#shipping", "Vận chuyển & giao COD"], ["support.html#privacy", "Chính sách bảo mật"], ["support.html#terms", "Điều khoản sử dụng"]])}</div>
            <div><h4>Hỗ trợ khách hàng</h4>${links([["support.html#guide-buy", "Hướng dẫn mua hàng COD"], ["support.html#guide-booking", "Hướng dẫn đặt lịch"], ["order-tracking.html", "Tra cứu vận đơn"], ["garage.html", "Quản lý xe trong My Garage"], ["support.html#faq", "Câu hỏi thường gặp"]])}</div>
            <div class="ft-time">
              <h4>Thời gian phục vụ</h4>
              <p><strong>8:00 – 19:00</strong><br>Thứ 2 đến Chủ Nhật, kể cả ngày lễ, Tết</p>
              <a class="ft-hot" href="tel:02473055555">Tư vấn kỹ thuật 24/7<b>024 7305 5555</b></a>
            </div>
          </div>
          <div class="ft-bottom">
            <span>© 2026 5 Sao Car Service. Tất cả quyền được bảo lưu.</span>
            <div class="ft-pay"><span>Tiền mặt COD</span><span>VISA</span><span>Mastercard</span><span>MoMo</span><span>ZaloPay</span></div>
          </div>
        </div>
      </footer>`;

    const container = document.getElementById("footer-container");
    if (container) container.innerHTML = html;
  };
})();
