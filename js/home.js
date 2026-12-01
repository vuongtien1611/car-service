/**
 * home.js — logic trang chủ. Nghiệp vụ nằm trong các module dùng chung
 * (garage, cart, fitment, pricing, product-card).
 */
const HOME_BRANDS = [
  ["Bosch", "Lọc · Phanh · Gạt mưa"],
  ["Michelin", "Lốp ô tô"],
  ["Castrol", "Dầu động cơ"],
  ["Mobil", "Dầu Mobil 1"],
  ["Shell", "Dầu Shell Helix"],
  ["GS", "Ắc quy"],
  ["Varta", "Ắc quy"],
  ["Denso", "Bugi · Điện lạnh"],
  ["3M", "Chăm sóc xe"],
  ["Bridgestone", "Lốp ô tô"]
];

const HOME_TABS = [
  { key: "all", label: "Nổi bật", ids: ["sp-01", "sp-02", "sp-03", "sp-04", "sp-05", "sp-06", "sp-07", "sp-09"] },
  { key: "oil", label: "Dầu nhớt", categories: ["dau-nhot"] },
  { key: "power", label: "Ắc quy & đánh lửa", categories: ["ac-quy", "phu-tung-thay-the"] },
  { key: "tire", label: "Lốp xe", categories: ["lop-xe"] },
  { key: "filter", label: "Lọc gió", categories: ["loc-gio"] },
  { key: "care", label: "Chăm sóc & phụ kiện", categories: ["cham-soc-xe", "phu-kien"] }
];

const SERVICE_IMAGES = {
  "dv-02": ["services/maintenance.webp", "Kỹ thuật viên kiểm tra khoang động cơ"],
  "dv-03": ["services/tire.webp", "Kỹ thuật viên lắp lốp lên mâm xe"],
  "dv-04": ["services/interior.webp", "Nhân viên vệ sinh ghế da trong xe"]
};

let activeTab = "all";
let currentOilId = null;

const money = n => window.store.formatCurrency(n);
const carName = v => v ? `${v.make} ${v.model} ${v.year}` : "xe của bạn";

document.addEventListener("DOMContentLoaded", () => {
  UI.init("home");
  VehicleSelector.initInlineSelector("hero");
  UI.hydrateIcons();
  Pricing.apply();
  renderBrandWall();
  renderCategoryCounts();
  renderProductTabs();
  renderHomepageProducts();
  renderServiceList();
  renderOilBookingWidget();
  renderVehicleSummary();
  renderHomepageVideos();
  renderGarage(0);

  window.addEventListener("5sao:vehicle_changed", () => {
    VehicleSelector.initInlineSelector("hero");
    renderVehicleSummary();
    renderHomepageProducts();
    renderOilBookingWidget();
  });
});

function renderVehicleSummary() {
  const v = window.store.getCurrentVehicle();
  if (!v) return;
  const spec = Fitment.resolve(v);
  const chip = (icon, text, cls = "") => `<span class="chip ${cls}">${icon ? ICONS[icon] : ""}${text}</span>`;
  document.getElementById("finderCurrent").innerHTML = [
    chip("check", `Đang chọn <b>${carName(v)}</b>`, "chip-ok"),
    spec.engine ? chip("", `Động cơ <b>${spec.engine}</b>`) : "",
    spec.oilCapacity ? chip("", `Dầu <b>${spec.oilCapacity} lít</b>`) : "",
    spec.tireSize ? chip("", `Lốp <b>${spec.tireSize}</b>`) : "",
    spec.trim ? "" : chip("alert", "Chọn phiên bản để kiểm tra chính xác", "chip-warn")
  ].join("");
  document.getElementById("activeBannerCarName").textContent = `${carName(v)}${v.trim ? ` (${v.trim})` : ""}`;
  document.getElementById("oilCar").textContent = carName(v);
  document.getElementById("oilCapacity").textContent = spec.oilCapacity ? `${spec.oilCapacity} lít` : "Chưa xác định";
}

function renderBrandWall() {
  document.getElementById("brandWall").innerHTML = HOME_BRANDS.map(([name, desc]) => `
    <a class="brand-cell" href="pages/products.html?brand=${encodeURIComponent(name)}">
      <span class="brand-logo-box">${ProductCard.logo(name)}</span>
      <small>${desc}</small>
    </a>`).join("");
}

function renderCategoryCounts() {
  document.querySelectorAll("[data-count]").forEach(el => {
    const n = (window.PRODUCTS_DATA || []).filter(p => p.category === el.dataset.count).length;
    el.textContent = `${n} sản phẩm`;
  });
}

function renderProductTabs() {
  const wrap = document.getElementById("productTabs");
  wrap.innerHTML = HOME_TABS.map(t =>
    `<button type="button" class="tab" data-tab="${t.key}" aria-pressed="${t.key === activeTab}">${t.label}</button>`).join("");
  wrap.addEventListener("click", e => {
    const btn = e.target.closest("[data-tab]");
    if (!btn) return;
    activeTab = btn.dataset.tab;
    wrap.querySelectorAll(".tab").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
    renderHomepageProducts();
  });
}

function renderHomepageProducts() {
  const grid = document.getElementById("homepageProductsGrid");
  if (!grid) return;
  const all = window.PRODUCTS_DATA || [];
  const tab = HOME_TABS.find(t => t.key === activeTab);
  const list = tab.ids
    ? tab.ids.map(id => all.find(p => p.id === id)).filter(Boolean)
    : all.filter(p => tab.categories.includes(p.category)).slice(0, 8);
  const vehicle = window.store.getCurrentVehicle();
  grid.innerHTML = list.map(p => ProductCard.render(p, { vehicle })).join("");
}

function renderServiceList() {
  const wrap = document.getElementById("serviceList");
  const list = (window.SERVICES_DATA || []).filter(s => SERVICE_IMAGES[s.id]);
  wrap.innerHTML = list.map(s => {
    const [image, alt] = SERVICE_IMAGES[s.id];
    return `
      <article class="svc-row">
        <a class="svc-row-media" href="pages/service-detail.html?id=${s.id}" tabindex="-1"><img src="assets/img/${image}" alt="${alt}" loading="lazy"></a>
        <div class="svc-row-body">
          <h3><a href="pages/service-detail.html?id=${s.id}">${s.name}</a></h3>
          <p>${s.shortDesc}</p>
          <div class="svc-meta">
            <span>${ICONS.clock}~${s.durationMinutes} phút</span>
            <span>${ICONS.tag}${Pricing.laborLabel(s.id)}</span>
          </div>
          <a class="more" href="pages/service-booking.html?service=${s.id}">Đặt lịch ${ICONS.arrow}</a>
        </div>
      </article>`;
  }).join("");
}

/* ---------- Tính phí thay dầu nhanh (công thức trong pricing.js) ---------- */
function renderOilBookingWidget() {
  const service = Pricing.service("dv-01");
  const container = document.getElementById("oilOptionsContainer");
  if (!service?.oilOptions || !container) return;
  const vehicle = window.store.getCurrentVehicle();
  currentOilId = currentOilId || service.oilOptions[0].id;

  container.innerHTML = service.oilOptions.map(oil => {
    const calc = Pricing.oil(oil.id, vehicle);
    const checked = oil.id === currentOilId;
    return `
    <label class="oil-radio-option ${checked ? "selected" : ""}">
      <input type="radio" name="oilChoice" value="${oil.id}" ${checked ? "checked" : ""} onchange="selectOilOption('${oil.id}', this.closest('label'))">
      <img class="oil-thumb" src="assets/img/products/${Pricing.config.oilProducts[oil.id]}.webp" alt="">
      <span>
        <span class="oil-option-name" style="display:block">${oil.name}</span>
        <span class="oil-option-sub" style="display:block">${oil.badge}</span>
      </span>
      <span class="oil-option-price">${money(calc.cost)}</span>
    </label>`;
  }).join("");

  const oil = Pricing.oil(currentOilId, vehicle);
  document.getElementById("oilBasis").textContent = oil.capacityKnown
    ? `Tính theo định mức dầu ${oil.liters} lít của xe đang chọn.`
    : `Chưa biết định mức dầu của xe, tạm tính theo 1 can ${oil.liters} lít. Chọn đúng phiên bản để tính chính xác.`;
  updateOilSummary();
}

function selectOilOption(oilId, element) {
  document.querySelectorAll(".oil-radio-option").forEach(el => el.classList.remove("selected"));
  element.classList.add("selected");
  element.querySelector('input[type="radio"]').checked = true;
  currentOilId = oilId;
  updateOilSummary();
}

function updateOilSummary() {
  const { oil, pricing } = Pricing.quote({ serviceId: "dv-01", oilId: currentOilId, vehicle: window.store.getCurrentVehicle() });
  const set = (id, text) => { document.getElementById(id).textContent = text; };
  set("selectedOilLabel", `${oil.name} · ${oil.liters} lít`);
  set("selectedOilCost", money(pricing.oil));
  set("laborCostLabel", money(pricing.labor));
  document.getElementById("discountRow").hidden = pricing.discount === 0;
  set("discountCostLabel", `−${money(pricing.discount)}`);
  set("totalCostLabel", money(pricing.total));
}

function handleQuickOilBooking() {
  if (!currentOilId) return;
  window.location.href = `pages/service-booking.html?service=dv-01&oilId=${currentOilId}`;
}

/* ---------- Video ---------- */
function renderHomepageVideos() {
  const grid = document.getElementById("homepageVideosGrid");
  const videos = (window.VIDEOS_DATA || []).slice(0, 4);
  if (!grid || !videos.length) return;

  const thumb = v => `
    <a class="vid-thumb" href="pages/videos.html?id=${v.id}" aria-label="Xem video: ${v.title}">
      <img src="${v.thumbnail}" alt="" loading="lazy">
      <span class="vid-play">${ICONS.play}</span>
      <span class="vid-time">${v.duration}</span>
    </a>`;
  const info = v => `
    <div class="vid-info">
      <span class="vid-cat">${v.badge}</span>
      <h3><a href="pages/videos.html?id=${v.id}">${v.title}</a></h3>
      ${v === videos[0] ? `<p class="vid-desc">${v.description}</p>` : ""}
      <span class="vid-meta">${v.views} · ${v.publishedTime}</span>
    </div>`;

  grid.innerHTML = `
    <article class="vid vid-main">${thumb(videos[0])}${info(videos[0])}</article>
    <div class="vid-side">${videos.slice(1).map(v => `<article class="vid vid-row">${thumb(v)}${info(v)}</article>`).join("")}</div>`;
}

/* ---------- Chi nhánh ---------- */
function renderGarage(index) {
  const branches = window.BRANCHES_DATA || [];
  const b = branches[index];
  if (!b) return;
  const tabs = document.getElementById("garageTabs");
  tabs.innerHTML = branches.map((x, i) =>
    `<button type="button" class="garage-tab" aria-pressed="${i === index}" onclick="renderGarage(${i})">${i === 0 ? "Long Biên" : "Cầu Diễn"}</button>`).join("");

  const tel = b.hotline.replace(/\s/g, "");
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.address)}`;
  document.getElementById("garageInfo").innerHTML = `
    <h3>${b.name.replace(" (Hà Nội)", "")}</h3>
    <ul>
      <li>${ICONS.pin}<span>${b.address}</span></li>
      <li>${ICONS.phone}<span><a href="tel:${tel}">${b.hotline}</a></span></li>
      <li>${ICONS.clock}<span>${b.openHours}</span></li>
      <li>${ICONS.wrench}<span>${b.features[0]}</span></li>
    </ul>
    <div class="garage-actions">
      <a class="v-btn v-btn-gold v-btn-sm" href="${maps}" target="_blank" rel="noopener">Chỉ đường ${ICONS.arrow}</a>
      <a class="v-btn v-btn-ghost v-btn-sm" href="pages/service-booking.html">Đặt lịch tại đây</a>
    </div>`;

  const map = document.getElementById("garageMap");
  if (map.getAttribute("src") !== b.mapEmbedUrl) map.setAttribute("src", b.mapEmbedUrl);
}
