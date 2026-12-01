/**
 * components.js — lõi giao diện dùng chung: icon SVG, ảnh dự phòng, giỏ hàng mini,
 * modal chọn xe, thông báo, gợi ý tìm kiếm, breadcrumb.
 * Header/footer nằm trong layout.js.
 */

// Xem thử Motion Design trên website thật (mặc định TẮT, bật từ pages/motion-demo.html).
// Khi được duyệt: thêm motion.css + motion.js vào <head> mọi trang và xóa khối này.
(() => {
  try {
    const wanted = new URLSearchParams(location.search).get("motion");
    if (wanted === "preview") sessionStorage.setItem("5sao_motion_preview", "1");
    if (wanted === "off") sessionStorage.removeItem("5sao_motion_preview");
    if (sessionStorage.getItem("5sao_motion_preview") !== "1" || window.Motion) return;
    const base = document.currentScript.src.replace(/js\/components\.js.*$/, "");
    // document.write nạp đồng bộ, giống hệt cách trang sẽ chạy sau khi áp dụng chính thức
    document.write(`<link rel="stylesheet" href="${base}css/motion.css"><script src="${base}js/motion.js"><\/script>`);
  } catch (e) { /* trình duyệt chặn lưu trữ: bỏ qua phần xem thử */ }
})();

// Ảnh dự phòng: ảnh nào tải lỗi sẽ được thay bằng khung trung tính thay vì biểu tượng ảnh vỡ
const IMAGE_FALLBACK = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#ecece8"/>' +
  '<g transform="translate(158 88) scale(3.5)" fill="none" stroke="#9a9d96" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
  Icons.nodes["image-off"] + '</g>' +
  '<text x="200" y="222" font-family="Arial" font-size="17" fill="#6a6d66" text-anchor="middle">Ảnh đang cập nhật</text></svg>'
);
document.addEventListener("error", (e) => {
  const img = e.target;
  if (img && img.tagName === "IMG" && !img.dataset.fallback) {
    img.dataset.fallback = "1";
    img.closest("picture")?.querySelectorAll("source").forEach(s => s.remove());
    img.removeAttribute("onerror");
    img.src = IMAGE_FALLBACK;
  }
}, true);

const UI = {
  getBasePath() {
    return window.location.pathname.includes("/pages/") ? "../" : "./";
  },

  /** Breadcrumb dùng chung: items = [[nhãn, href?], ...] ; Trang chủ được thêm tự động */
  breadcrumb(items) {
    const all = [["Trang chủ", `${this.getBasePath()}index.html`], ...items];
    return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${all.map(([label, href], i) =>
      i === all.length - 1
        ? `<li aria-current="page">${escapeHtml(label)}</li>`
        : `<li><a href="${href}">${escapeHtml(label)}</a></li>`).join("")}</ol></nav>`;
  },

  /** Thay <span data-icon="ten"></span> bằng SVG */
  hydrateIcons(root = document) {
    Icons.hydrate(root);
  },

  /** Bước hiện tại của đơn hàng suy ra từ trạng thái đang lưu: 1 đóng gói, 2 đang giao, 4 đã giao */
  orderStage(status) {
    const text = String(status || "").toLowerCase();
    if (/thành công|đã giao|hoàn tất/.test(text)) return 4;
    return /vận chuyển|đang giao/.test(text) ? 2 : 1;
  },

  /** Dòng thời gian đơn hàng dùng chung; chỉ trình bày dữ liệu có trong đơn, không tự đặt giờ */
  orderTimeline(order) {
    const stage = this.orderStage(order?.status);
    const steps = [["Đặt hàng", "clipboard-check"], ["Đóng gói", "package"], ["Đang giao", "truck"], ["Giao thành công", "package-check"]];
    return `<ol class="otl" aria-label="Trạng thái đơn hàng">${steps.map(([label, icon], i) => {
      const state = i < stage ? "done" : i === stage ? "current" : "upcoming";
      const note = i === 0 && order?.date ? escapeHtml(order.date)
        : state === "done" ? "Đã hoàn tất" : state === "current" ? "Đang thực hiện" : i === 3 ? "Dự kiến trong 24h" : "Chờ xử lý";
      return `<li class="otl-step is-${state}"${state === "current" ? ' aria-current="step"' : ""}>
        <span class="otl-mark">${ICONS[icon]}${state === "done" ? `<span class="otl-tick">${ICONS.check}</span>` : ""}</span>
        <span class="otl-text"><b>${label}</b><small>${note}</small></span>
      </li>`;
    }).join("")}</ol>`;
  },

  /** Khung video: liên kết giữ chỗ hoặc trống thì hiện thông báo, không phát video không liên quan */
  videoEmbed(url, title, poster) {
    const placeholder = !url || url.includes("dQw4w9WgXcQ");
    if (placeholder) {
      return `<div class="video-pending">${poster ? `<img src="${poster}" alt="">` : ""}
        <div>${ICONS.play}<b>Video đang được cập nhật</b><span>${escapeHtml(title || "")}</span></div></div>`;
    }
    const src = url.replace("watch?v=", "embed/");
    return `<iframe src="${src}" title="${escapeHtml(title || "Video")}" loading="lazy" allowfullscreen></iframe>`;
  },

  renderFloatingWidgets() {
    const base = this.getBasePath();
    const html = `
      <div class="floating-contact">
        <a href="https://zalo.me" target="_blank" rel="noopener" class="floating-btn zalo" title="Chat Zalo tư vấn">
          <span class="tooltip">Tư vấn Zalo</span>
          <span style="font-weight: 800; font-size: 15px;">Zalo</span>
        </a>
        <a href="tel:02473055555" class="floating-btn hotline" title="Gọi hotline">
          <span class="tooltip">Hotline: 024 7305 5555</span>
          ${ICONS.phone}
        </a>
      </div>

      <div class="drawer-overlay" id="drawerOverlay" onclick="UI.toggleMiniCart(false)"></div>
      <div class="mini-cart-drawer" id="miniCartDrawer">
        <div class="drawer-header">
          <h3>Giỏ hàng của bạn</h3>
          <button type="button" class="drawer-close-btn" aria-label="Đóng" onclick="UI.toggleMiniCart(false)">${ICONS.close}</button>
        </div>
        <div class="drawer-body" id="miniCartBody"></div>
        <div class="drawer-footer">
          <div class="drawer-subtotal">
            <span>Tổng cộng</span>
            <span id="miniCartSubtotal">0 đ</span>
          </div>
          <a href="${base}pages/cart.html" class="btn btn-primary btn-block" style="margin-bottom: 8px;">Xem giỏ hàng & đặt hàng COD</a>
          <button type="button" class="btn btn-outline-dark btn-block btn-sm" onclick="UI.toggleMiniCart(false)">Tiếp tục xem sản phẩm</button>
        </div>
      </div>

      <div class="modal-wrapper" id="vehicleModal" role="dialog" aria-modal="true" aria-labelledby="vehicleModalTitle">
        <div class="modal-box">
          <div class="modal-header">
            <h3 id="vehicleModalTitle">Chọn xe của bạn</h3>
            <button type="button" class="drawer-close-btn" aria-label="Đóng" onclick="UI.closeVehicleModal()">${ICONS.close}</button>
          </div>
          <div class="modal-body">
            <p class="modal-note">Thông tin xe dùng để kiểm tra tương thích phụ tùng và định mức dầu. Chọn đủ phiên bản để có kết quả chính xác nhất.</p>
            <div class="modal-fields">
              <div class="selector-field"><label for="modalYearSelect">Năm sản xuất</label><select id="modalYearSelect"></select></div>
              <div class="selector-field"><label for="modalMakeSelect">Hãng xe</label><select id="modalMakeSelect"></select></div>
              <div class="selector-field"><label for="modalModelSelect">Dòng xe</label><select id="modalModelSelect"></select></div>
              <div class="selector-field"><label for="modalTrimSelect">Phiên bản / Động cơ</label><select id="modalTrimSelect"></select></div>
              <div class="selector-field"><label for="modalFuelSelect">Nhiên liệu</label>
                <select id="modalFuelSelect">
                  <option value="Xăng">Máy Xăng</option>
                  <option value="Dầu (Diesel)">Máy Dầu (Diesel)</option>
                  <option value="Điện">Động cơ Điện</option>
                </select>
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-block btn-lg" onclick="VehicleSelector.applyModalVehicle()">Xác nhận chọn xe này</button>
          </div>
        </div>
      </div>

      <div class="toast-container" id="toastContainer" aria-live="polite"></div>
    `;
    const container = document.getElementById("floating-container");
    if (container) container.innerHTML = html;
  },

  init(activeMenu = "") {
    this.renderHeader(activeMenu);
    this.renderFooter();
    this.renderFloatingWidgets();
    this.updateCartUI();
    this.hydrateIcons();

    window.addEventListener("5sao:cart_updated", () => this.updateCartUI());
    window.addEventListener("5sao:vehicle_changed", e => this.updateVehicleUI(e.detail));
    window.addEventListener("5sao:wishlist_updated", () => {
      const el = document.getElementById("headerWishCount");
      if (el) el.textContent = window.store.getWishlist().length;
    });
    document.addEventListener("click", e => {
      const wrap = document.querySelector(".header-search");
      const dropdown = document.getElementById("searchResultsDropdown");
      if (wrap && !wrap.contains(e.target) && dropdown) dropdown.classList.remove("active");
    });
    document.addEventListener("keydown", e => {
      if (e.key !== "Escape") return;
      this.setMenu?.(false);
      this.toggleMiniCart(false);
      this.closeVehicleModal();
    });
  },

  updateCartUI() {
    if (!window.store) return;
    const countEl = document.getElementById("headerCartCount");
    if (countEl) countEl.textContent = window.store.getCartCount();
    const totalEl = document.getElementById("headerCartTotal");
    if (totalEl) totalEl.textContent = window.store.formatCurrency(window.store.getCartTotal());

    const body = document.getElementById("miniCartBody");
    const subtotalEl = document.getElementById("miniCartSubtotal");
    if (!body || !subtotalEl) return;

    const items = window.store.getCartItemsDetailed();
    if (!items.length) {
      body.innerHTML = `<div class="drawer-empty">${ICONS.bag}<p>Giỏ hàng của bạn đang trống</p></div>`;
      subtotalEl.textContent = "0 đ";
      return;
    }
    body.innerHTML = items.map(item => `
      <div class="cart-item-row">
        <img src="${item.image}" alt="${escapeHtml(item.name)}" class="cart-item-img">
        <div class="cart-item-details">
          <div class="cart-item-title">${escapeHtml(item.name)}</div>
          <div class="cart-item-sku">SKU ${escapeHtml(item.sku || "—")}</div>
          <div class="cart-item-price">${window.store.formatCurrency(item.price)}</div>
          <div class="cart-qty-ctrl">
            <span class="qty-btn" role="button" tabindex="0" aria-label="Giảm số lượng" onclick="window.store.updateCartQty('${item.id}', -1)">${ICONS.minus}</span>
            <span class="qty-num">${item.qty}</span>
            <span class="qty-btn" role="button" tabindex="0" aria-label="Tăng số lượng" onclick="window.store.updateCartQty('${item.id}', 1)">${ICONS.plus}</span>
            <span class="cart-item-remove" onclick="window.store.removeFromCart('${item.id}')" title="Xóa" aria-label="Xóa khỏi giỏ">${ICONS["trash-2"]}</span>
          </div>
        </div>
      </div>`).join("");
    subtotalEl.textContent = window.store.formatCurrency(window.store.getCartTotal());
  },

  updateVehicleUI(vehicle) {
    if (!vehicle) return;
    const name = `${vehicle.make} ${vehicle.model} ${vehicle.year}`;
    const el = document.getElementById("headerVehicleName");
    if (el) el.textContent = name;
    const banner = document.getElementById("activeBannerCarName");
    if (banner) banner.textContent = vehicle.trim ? `${name} (${vehicle.trim})` : name;
  },

  toggleMiniCart(forceOpen) {
    const drawer = document.getElementById("miniCartDrawer");
    const overlay = document.getElementById("drawerOverlay");
    if (!drawer || !overlay) return;
    const open = forceOpen !== undefined ? forceOpen : !drawer.classList.contains("open");
    drawer.classList.toggle("open", open);
    overlay.classList.toggle("active", open);
  },

  openVehicleModal() {
    const modal = document.getElementById("vehicleModal");
    if (!modal) return;
    modal.classList.add("active");
    window.VehicleSelector?.initModal();
  },

  closeVehicleModal() {
    document.getElementById("vehicleModal")?.classList.remove("active");
  },

  /** message cho phép HTML nội bộ (liên kết); không truyền dữ liệu người dùng nhập vào đây */
  showToast(message, type = "success") {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.innerHTML = `${type === "success" ? ICONS.check : ICONS.alert}<span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(40px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 250);
    }, 2800);
  },

  handleSearchInput(query) {
    const dropdown = document.getElementById("searchResultsDropdown");
    if (!dropdown) return;
    query = query.trim();
    if (query.length < 2) {
      dropdown.classList.remove("active");
      dropdown.innerHTML = "";
      return;
    }
    const base = this.getBasePath();
    const allProducts = window.Search.products(query);
    const products = allProducts.slice(0, 4);
    const services = window.Search.services(query).slice(0, 2);

    let html = "";
    if (products.length) {
      html += `<div class="search-result-group">Sản phẩm (${allProducts.length})</div>`;
      html += products.map(p => `
        <a href="${base}pages/product-detail.html?id=${p.id}" class="search-result-item">
          <img src="${p.image}" alt="">
          <span><b>${escapeHtml(p.name)}</b><small>${window.store.formatCurrency(p.price)}</small></span>
        </a>`).join("");
    }
    if (services.length) {
      html += `<div class="search-result-group">Dịch vụ</div>`;
      html += services.map(s => `
        <a href="${base}pages/service-detail.html?id=${s.id}" class="search-result-item">
          <span class="search-result-icon">${ICONS.wrench}</span>
          <span><b>${escapeHtml(s.name)}</b><small>${escapeHtml(window.Pricing.laborLabel(s.id))}</small></span>
        </a>`).join("");
    }
    html = html
      ? html + `<a class="search-result-all" href="${base}pages/search.html?q=${encodeURIComponent(query)}">Xem tất cả kết quả ${ICONS.arrow}</a>`
      : `<div class="search-result-none">Không tìm thấy kết quả cho “${escapeHtml(query)}”</div>`;
    dropdown.innerHTML = html;
    dropdown.classList.add("active");
  },

  handleSearchSubmit(e) {
    e.preventDefault();
    const input = document.getElementById("headerSearchInput");
    if (!input || !input.value.trim()) return;
    window.location.href = `${this.getBasePath()}pages/search.html?q=${encodeURIComponent(input.value.trim())}`;
  }
};

window.UI = UI;
