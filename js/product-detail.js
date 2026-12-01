/**
 * product-detail.js — trang chi tiết sản phẩm.
 */
const ProductDetail = (() => {
  const $ = id => document.getElementById(id);
  const money = n => window.store.formatCurrency(n);
  const params = new URLSearchParams(location.search);
  const product = (window.PRODUCTS_DATA || []).find(p => p.id === (params.get("id") || "sp-01"));
  let images = [];
  let current = 0;
  let qty = 1;

  const STATE_ICON = { ok: ["check", "st-ok", "Khớp"], no: ["close", "st-out", "Không khớp"], unknown: ["alert", "st-warn", "Cần xác minh"] };
  const FIT_ICON = { fit: "check", universal: "check", unverified: "alert", nofit: "close" };

  const category = () => (window.CATEGORIES_DATA || []).find(c => c.id === product.category);
  const serviceId = () => category()?.serviceId || "dv-02";

  function bookingUrl() {
    const q = new URLSearchParams({ service: serviceId(), product: product.id });
    const oilId = Object.entries(Pricing.config.oilProducts).find(([, id]) => id === product.id)?.[0];
    if (oilId) q.set("oilId", oilId);
    return `service-booking.html?${q}`;
  }

  /* ---------- Thư viện ảnh ---------- */
  function buildImages() {
    const base = window.ASSET_IMG + "products/";
    const renders = [product.image, `${base}${product.id}-2.webp`, `${base}${product.id}-3.webp`]
      .map((src, i) => ({ src, photo: false, label: ["Góc chính", "Góc phụ", "Góc nhìn khác"][i] }));
    const photos = (product.gallery || []).filter(src => !src.includes("/products/"))
      .map(src => ({ src, photo: true, label: "Ảnh tại xưởng (minh họa)" }));
    return [...renders, ...photos];
  }

  function showImage(index) {
    current = (index + images.length) % images.length;
    const img = images[current];
    const stage = $("stage");
    stage.classList.toggle("is-photo", img.photo);
    stage.classList.remove("is-zoom");
    const main = $("mainImage");
    delete main.dataset.fallback;
    main.src = img.src;
    main.alt = `${product.name} — ${img.label.toLowerCase()}`;
    document.querySelectorAll(".pd-thumb").forEach((t, i) => t.setAttribute("aria-current", String(i === current)));
    if ($("lightbox").classList.contains("open")) updateLightbox();
  }

  function updateLightbox() {
    const img = $("lightboxImage");
    img.classList.remove("zoomed");
    img.src = images[current].src;
    img.alt = product.name;
    $("lightboxCount").textContent = `${current + 1} / ${images.length} · ${images[current].label}`;
  }

  function openLightbox(open) {
    $("lightbox").classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      updateLightbox();
      $("lightbox").querySelector("[data-close]").focus();
    }
  }

  function renderGallery() {
    images = buildImages();
    $("thumbs").innerHTML = images.map((img, i) => `
      <button type="button" class="pd-thumb ${img.photo ? "is-photo" : ""}" data-index="${i}" aria-label="${img.label}">
        <img src="${img.src}" alt="">
      </button>`).join("");
    showImage(0);

    const stage = $("stage");
    $("thumbs").addEventListener("click", e => {
      const t = e.target.closest("[data-index]");
      if (t) showImage(Number(t.dataset.index));
    });
    // Phóng to theo vị trí chuột trên màn hình có chuột
    stage.addEventListener("mousemove", e => {
      if (!matchMedia("(hover: hover)").matches || e.target.closest("button")) return stage.classList.remove("is-zoom");
      const r = stage.getBoundingClientRect();
      stage.classList.add("is-zoom");
      $("mainImage").style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    });
    stage.addEventListener("mouseleave", () => stage.classList.remove("is-zoom"));
    stage.addEventListener("click", e => {
      const step = e.target.closest("[data-step]");
      if (step) return showImage(current + Number(step.dataset.step));
      openLightbox(true);
    });
    $("lightbox").addEventListener("click", e => {
      if (e.target.closest("[data-close]")) return openLightbox(false);
      const step = e.target.closest("[data-step]");
      if (step) return showImage(current + Number(step.dataset.step));
      if (e.target.id === "lightboxImage") e.target.classList.toggle("zoomed");
    });
    document.addEventListener("keydown", e => {
      if (!$("lightbox").classList.contains("open")) return;
      if (e.key === "Escape") openLightbox(false);
      if (e.key === "ArrowLeft") showImage(current - 1);
      if (e.key === "ArrowRight") showImage(current + 1);
    });
  }

  /* ---------- Khối mua hàng ---------- */
  function renderBuyBox() {
    const off = ProductCard.discount(product);
    $("brandRow").innerHTML = `<a href="brands.html?brand=${product.brand.toLowerCase()}" title="Xem thương hiệu ${product.brand}">${ProductCard.logo(product.brand)}</a>${product.badge ? `<span class="pd-badge">${product.badge}</span>` : ""}`;
    $("title").textContent = product.name;
    $("meta").innerHTML = `
      <a href="#reviews"><span class="stars" style="--v:${product.rating}" aria-hidden="true"></span><b>${product.rating}</b> (${product.reviewCount} đánh giá)</a>
      <span>SKU <b>${product.sku}</b></span>
      <span>Loại <b>${product.subCategory}</b></span>`;
    $("price").innerHTML = `
      <div>
        <div class="pd-price-now"><strong>${money(product.price)}</strong>${off ? `<del>${money(product.originalPrice)}</del><em>−${off}%</em>` : ""}</div>
        ${off ? `<p class="pd-save">Tiết kiệm ${money(product.originalPrice - product.price)} so với giá niêm yết</p>` : ""}
      </div>
      <span class="pd-stock ${product.inStock ? "" : "is-out"}">${product.inStock ? "Còn hàng" : "Tạm hết hàng"}</span>`;
    $("addButton").disabled = $("buyButton").disabled = !product.inStock;
    $("installLink").href = bookingUrl();
    $("wishButton").dataset.id = $("compareButton").dataset.id = product.id;
    $("perks").innerHTML = [
      ["truck", "Giao hàng COD toàn quốc", "Thanh toán khi nhận hàng"],
      ["refresh", "Đổi trả trong 7 ngày", `Khi không tương thích. <a href="support.html#returns"><u>Xem điều kiện</u></a>`],
      ["wrench", "Lắp đặt tại xưởng", `${Pricing.service(serviceId()).name} · ${Pricing.laborLabel(serviceId())}`]
    ].map(([icon, t, d]) => `<li>${ICONS[icon]}<span><b>${t}</b><span>${d}</span></span></li>`).join("");
    $("buybarImage").src = product.image;
    $("buybarName").textContent = product.name;
    $("buybarPrice").textContent = money(product.price);
    ProductCard.syncButtons();
  }

  function setQty(value) {
    qty = Math.min(20, Math.max(1, value || 1));
    $("qtyInput").value = qty;
  }

  /* ---------- Tương thích ---------- */
  function renderFitment() {
    const vehicle = window.store.getCurrentVehicle();
    const fit = Fitment.check(product, vehicle);
    const spec = Fitment.resolve(vehicle);
    const name = Fitment.vehicleName(vehicle);

    $("fitCard").className = `fitcard fit-${fit.status}`;
    $("fitCard").innerHTML = `
      <div class="fitcard-head">
        <span class="fitcard-icon">${ICONS[FIT_ICON[fit.status]]}</span>
        <div><h2>${fit.label}</h2><p>${fit.reason}</p></div>
      </div>
      <div class="fitcard-foot">
        <b>${name}${spec.trim ? ` · ${spec.trim}` : " · chưa chọn phiên bản"}</b>
        <span>
          ${fit.status === "unverified" ? `<a href="${bookingUrl()}">Đặt lịch kiểm tra</a>` : ""}
          ${fit.status === "nofit" ? `<a href="products.html?category=${product.category}&fit=1">Tìm loại phù hợp</a>` : `<a href="#fitment">Xem chi tiết</a>`}
          <button type="button" onclick="UI.openVehicleModal()">Đổi xe</button>
        </span>
      </div>`;
    $("buybarFit").textContent = fit.label;
    $("buybarFit").className = ProductCard.FIT_STYLE[fit.status][0];

    const checks = fit.checks.length ? `
      <h3 class="sub-title">Đối chiếu với ${name}</h3>
      <div class="table-scroll"><table class="data-table">
        <thead><tr><th>Điều kiện</th><th>Sản phẩm yêu cầu</th><th>Xe của bạn</th><th>Kết quả</th></tr></thead>
        <tbody>${fit.checks.map(c => {
          const [icon, cls, text] = STATE_ICON[c.state];
          return `<tr><td data-label="Điều kiện">${c.label}</td><td data-label="Sản phẩm yêu cầu">${c.need}</td><td data-label="Xe của bạn">${c.have}</td><td data-label="Kết quả"><span class="check-state ${cls}">${ICONS[icon]}${text}</span></td></tr>`;
        }).join("")}</tbody>
      </table></div>` : "";

    const f = product.fitment;
    let list;
    if (f.type === "universal") {
      list = `<p class="pd-note">${ICONS.info}<span>Sản phẩm dùng chung, không giới hạn theo đời xe hay động cơ. ${f.note || ""}</span></p>`;
    } else {
      const cell = v => v ? v : '<span class="muted">Chưa khai báo</span>';
      const chips = [["Cỡ lốp", f.tireSize], ["Mã ắc quy", f.battery], ["Mã bugi", f.sparkPlug], ["Nhiên liệu", f.fuels?.join(", ")]]
        .filter(([, v]) => v).map(([k, v]) => `<span>${k}: <b>${v}</b></span>`).join("");
      list = `
        <h3 class="sub-title">Danh sách xe theo dữ liệu sản phẩm</h3>
        <div class="table-scroll"><table class="data-table">
          <thead><tr><th>Hãng</th><th>Dòng xe</th><th>Năm sản xuất</th><th>Động cơ</th><th>Nhiên liệu</th></tr></thead>
          <tbody>${f.rules.map(r => {
            const mine = r.make === vehicle.make && r.model === vehicle.model;
            return `<tr class="${mine ? "is-mine" : ""}"><td data-label="Hãng">${r.make}</td><td data-label="Dòng xe">${r.model}</td>
              <td data-label="Năm sản xuất">${cell(r.years && `${r.years[0]} – ${r.years[1]}`)}</td>
              <td data-label="Động cơ">${r.engines ? r.engines.map(e => e + "L").join(" / ") : '<span class="muted">Không giới hạn</span>'}</td>
              <td data-label="Nhiên liệu">${(r.fuels || f.fuels)?.join(", ") || '<span class="muted">Không yêu cầu</span>'}</td></tr>`;
          }).join("")}</tbody>
        </table></div>
        ${chips ? `<div class="req-chips">${chips}</div>` : ""}
        <p class="pd-note">${ICONS.info}<span>${f.note || ""} Năm sản xuất “Chưa khai báo” nghĩa là dữ liệu chưa đủ để xác nhận, hãy liên hệ kỹ thuật viên trước khi lắp.</span></p>`;
    }
    $("fitDetail").innerHTML = checks + list;
  }

  /* ---------- Nội dung chi tiết ---------- */
  function renderContent() {
    $("specs").innerHTML = Object.entries(product.specs || {})
      .map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("");
    $("description").textContent = product.longDesc || product.description;
    $("descPoints").innerHTML = Object.entries(product.specs || {}).slice(1, 4)
      .map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join("");
    // Ngành ắc quy chưa có ảnh banner, dùng ảnh khoang động cơ làm nền
    const poster = product.category === "ac-quy" ? "phu-tung-thay-the" : product.category;
    $("video").innerHTML = UI.videoEmbed(product.videoUrl, product.videoTitle, `${window.ASSET_IMG}banners/${poster}.webp`);
  }

  function renderReviews() {
    const mine = (Storage5S.read(STORAGE_KEYS.REVIEWS, {})[product.id]) || [];
    $("reviewScore").innerHTML = `<strong>${product.rating}</strong><span class="stars" style="--v:${product.rating}" aria-hidden="true"></span><span>${product.reviewCount} lượt đánh giá</span>`;
    $("reviewList").innerHTML = mine.length
      ? mine.map(r => `<article class="rv-item"><header><span><b>Đánh giá của bạn</b> · ${r.rating}/5 sao</span><span>${escapeHtml(r.date)}</span></header><p>${escapeHtml(r.text)}</p></article>`).join("")
      : `<article class="rv-item"><p>Nội dung đánh giá chi tiết đang được cập nhật. Bạn có thể là người viết đầu tiên.</p></article>`;
  }

  function submitReview(e) {
    e.preventDefault();
    const form = e.target;
    const text = form.elements.text.value.trim();
    if (!text) return UI.showToast("Vui lòng nhập nội dung đánh giá.", "error");
    const store = Storage5S.read(STORAGE_KEYS.REVIEWS, {});
    (store[product.id] = store[product.id] || []).unshift({
      rating: Number(form.elements.rating.value), text: text.slice(0, 600), date: new Date().toLocaleDateString("vi-VN")
    });
    Storage5S.write(STORAGE_KEYS.REVIEWS, store);
    form.reset();
    renderReviews();
    UI.showToast("Đã lưu đánh giá trên thiết bị của bạn.");
  }

  function renderRelated() {
    const vehicle = window.store.getCurrentVehicle();
    const rank = { fit: 0, universal: 1, unverified: 2, nofit: 3 };
    // Ưu tiên cùng danh mục, sau đó tới sản phẩm dùng được cho xe
    const related = (window.PRODUCTS_DATA || [])
      .filter(p => p.id !== product.id)
      .map(p => ({ p, status: Fitment.check(p, vehicle).status }))
      .sort((a, b) => ((b.p.category === product.category) - (a.p.category === product.category)) || (rank[a.status] - rank[b.status]) || (b.p.reviewCount - a.p.reviewCount))
      .slice(0, 4);
    $("related").innerHTML = related.map(({ p }) => ProductCard.render(p, { vehicle })).join("");
  }

  function renderInstall() {
    const service = Pricing.service(serviceId());
    const images = { "dv-01": "services/oil-change", "dv-02": "services/maintenance", "dv-03": "services/tire", "dv-04": "services/interior" };
    $("install").innerHTML = `
      <img src="${window.ASSET_IMG}${images[service.id]}.webp" alt="" loading="lazy">
      <h3>Đặt lịch lắp đặt sản phẩm này</h3>
      <p>${service.name}. ${service.shortDesc}</p>
      <div class="install-meta"><span>${ICONS.clock}~${service.durationMinutes} phút</span><span>${ICONS.tag}${Pricing.laborLabel(service.id)}</span></div>
      <a class="v-btn v-btn-gold" href="${bookingUrl()}">${ICONS.calendar} Đặt lịch lắp đặt</a>`;
  }

  function bindPage() {
    $("qtyMinus").addEventListener("click", () => setQty(qty - 1));
    $("qtyPlus").addEventListener("click", () => setQty(qty + 1));
    $("qtyInput").addEventListener("change", e => setQty(parseInt(e.target.value, 10)));
    $("addButton").addEventListener("click", () => ProductCard.add(product.id, qty));
    $("buybarAdd").addEventListener("click", () => ProductCard.add(product.id, qty));
    $("buyButton").addEventListener("click", () => {
      window.store.addToCart(product.id, qty);
      location.href = "checkout.html";
    });
    $("reviewForm").addEventListener("submit", submitReview);

    // Thanh mua nhanh xuất hiện khi khối nút chính đã cuộn khỏi màn hình
    const actions = $("actions");
    const links = [...document.querySelectorAll(".pd-nav a")];
    const onScroll = () => {
      const show = actions.getBoundingClientRect().bottom < 120;
      $("buybar").classList.toggle("show", show && product.inStock);
      document.body.classList.toggle("has-buybar", show && product.inStock);
      let active = null;
      links.forEach(a => {
        if (document.querySelector(a.getAttribute("href")).getBoundingClientRect().top < 240) active = a;
      });
      links.forEach(a => a.classList.toggle("active", a === active));
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    window.addEventListener("5sao:vehicle_changed", () => { renderFitment(); renderRelated(); });
  }

  function init() {
    UI.init(product?.category === "lop-xe" ? "tires" : "products");
    UI.hydrateIcons();
    $("notFound").hidden = !!product;
    $("productView").hidden = !product;
    if (!product) {
      $("crumbs").innerHTML = UI.breadcrumb([["Phụ tùng ô tô", "products.html"], ["Không tìm thấy sản phẩm"]]);
      return;
    }
    const c = category();
    document.title = `${product.name} - 5 Sao Car Service`;
    $("crumbs").innerHTML = UI.breadcrumb([["Phụ tùng ô tô", "products.html"], [c.name, `products.html?category=${c.id}`], [product.name]]);
    renderGallery();
    renderBuyBox();
    renderFitment();
    renderContent();
    renderReviews();
    renderInstall();
    renderRelated();
    $("relatedLink").href = `products.html?category=${c.id}`;
    bindPage();
  }

  return { init };
})();

document.addEventListener("DOMContentLoaded", ProductDetail.init);
