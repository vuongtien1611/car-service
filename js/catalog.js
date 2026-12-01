/**
 * catalog.js — trang tất cả sản phẩm / danh mục / danh mục con / bộ sưu tập.
 * Trạng thái bộ lọc nằm trên URL để chia sẻ và quay lại được.
 */
const Catalog = (() => {
  const PAGE_SIZE = 9;
  const PRICE_PRESETS = [
    ["0-500000", "Dưới 500.000 đ"],
    ["500000-1500000", "500.000 – 1.500.000 đ"],
    ["1500000-3000000", "1.500.000 – 3.000.000 đ"],
    ["3000000-", "Trên 3.000.000 đ"]
  ];
  const SORTS = {
    featured: ["Nổi bật", (a, b) => (b.isFeatured - a.isFeatured) || (b.reviewCount - a.reviewCount)],
    popular: ["Nhiều đánh giá nhất", (a, b) => b.reviewCount - a.reviewCount],
    rating: ["Điểm đánh giá cao", (a, b) => (b.rating - a.rating) || (b.reviewCount - a.reviewCount)],
    discount: ["Giảm giá nhiều nhất", (a, b) => ProductCard.discount(b) - ProductCard.discount(a)],
    "price-asc": ["Giá: thấp đến cao", (a, b) => a.price - b.price],
    "price-desc": ["Giá: cao đến thấp", (a, b) => b.price - a.price]
  };
  const COLLECTIONS = {
    bestseller: {
      title: "Sản phẩm được quan tâm", short: "Được quan tâm",
      desc: "Xếp theo số lượt đánh giá trên website. Đây không phải số liệu doanh số bán hàng.",
      sort: "popular", art: ["sp-04", "sp-01"], pick: list => [...list].sort(SORTS.popular[1]).slice(0, 8)
    },
    sale: {
      title: "Sản phẩm đang giảm giá", short: "Đang giảm giá",
      desc: "Các sản phẩm có giá bán thấp hơn giá niêm yết.",
      sort: "discount", art: ["sp-09", "sp-07"], pick: list => list.filter(p => p.originalPrice > p.price)
    }
  };

  /* Thông số kỹ thuật dùng làm bộ lọc, trích từ dữ liệu sản phẩm */
  const FACETS = [
    ["viscosity", "Độ nhớt", p => p.category === "dau-nhot" ? (/\d{1,2}W-\d{2}/.exec(p.name) || [])[0] : null],
    ["volume", "Dung tích", p => {
      const m = /(\d+)\s*(ml|lít|l)\b/i.exec(p.specs?.["Dung tích"] || "");
      return m ? `${m[1]} ${m[2].toLowerCase() === "ml" ? "ml" : "lít"}` : null;
    }],
    ["tire", "Kích thước lốp", p => p.fitment?.tireSize || null],
    ["ah", "Dung lượng ắc quy", p => p.category === "ac-quy" ? (/(\d+)\s*Ah/i.exec(p.name) || [])[0]?.replace(/\s/g, "") : null],
    ["batterycode", "Mã ắc quy", p => p.fitment?.battery || null]
  ];

  const params = new URLSearchParams(location.search);
  const listParam = key => (params.get(key) || "").split(",").filter(Boolean);
  const all = window.PRODUCTS_DATA || [];
  const category = (window.CATEGORIES_DATA || []).find(c => c.id === params.get("category")) || null;
  const collection = COLLECTIONS[params.get("collection")] || null;
  const baseList = collection ? collection.pick(all) : category ? all.filter(p => p.category === category.id) : all;
  const defaultSort = collection ? collection.sort : "featured";

  const state = {
    sub: params.get("sub") || "",
    brands: listParam("brand").map(b => b.toLowerCase()),
    fit: params.get("fit") === "1" || params.get("fitment") === "current",
    unverified: params.get("unverified") === "1",
    price: params.get("price") || "",
    stock: params.get("stock") === "1",
    sale: params.get("sale") === "1",
    facets: Object.fromEntries(FACETS.map(([key]) => [key, listParam(key)])),
    sort: SORTS[params.get("sort")] ? params.get("sort") : defaultSort,
    view: params.get("view") === "list" ? "list" : "grid",
    page: Math.max(1, parseInt(params.get("page"), 10) || 1)
  };

  const $ = id => document.getElementById(id);
  const vehicle = () => window.store.getCurrentVehicle();
  const money = n => window.store.formatCurrency(n);

  /** except: bỏ qua một nhóm lọc để đếm số lượng cho chính nhóm đó */
  function matches(p, except) {
    if (except !== "sub" && state.sub && p.subCategory !== state.sub) return false;
    if (except !== "brand" && state.brands.length && !state.brands.includes(p.brand.toLowerCase())) return false;
    if (except !== "fit" && state.fit) {
      const status = Fitment.check(p, vehicle()).status;
      const ok = status === "fit" || status === "universal" || (state.unverified && status === "unverified");
      if (!ok) return false;
    }
    if (except !== "price" && state.price) {
      const [min, max] = state.price.split("-");
      if (p.price < Number(min || 0) || (max && p.price > Number(max))) return false;
    }
    if (state.stock && !p.inStock) return false;
    if (state.sale && !(p.originalPrice > p.price)) return false;
    return FACETS.every(([key, , get]) => except === key || !state.facets[key].length || state.facets[key].includes(get(p)));
  }

  function syncUrl() {
    const q = new URLSearchParams();
    if (category) q.set("category", category.id);
    if (collection) q.set("collection", params.get("collection"));
    if (state.sub) q.set("sub", state.sub);
    if (state.brands.length) q.set("brand", state.brands.join(","));
    if (state.fit) q.set("fit", "1");
    if (state.fit && state.unverified) q.set("unverified", "1");
    if (state.price) q.set("price", state.price);
    if (state.stock) q.set("stock", "1");
    if (state.sale) q.set("sale", "1");
    FACETS.forEach(([key]) => state.facets[key].length && q.set(key, state.facets[key].join(",")));
    if (state.sort !== defaultSort) q.set("sort", state.sort);
    if (state.view === "list") q.set("view", "list");
    if (state.page > 1) q.set("page", state.page);
    history.replaceState(null, "", q.toString() ? `?${q}` : location.pathname);
  }

  /* ---------- Phần đầu trang ---------- */
  function renderHero() {
    const title = collection?.title || category?.name || "Phụ tùng & phụ kiện ô tô";
    const desc = collection?.desc || category?.desc || "Dầu nhớt, lọc, ắc quy, lốp, chăm sóc xe và phụ kiện. Chọn xe để biết sản phẩm nào đã được đối chiếu tương thích.";
    document.title = `${title} - 5 Sao Car Service`;
    const crumbs = [["Phụ tùng ô tô", "products.html"]];
    if (category) crumbs.push([category.name, `products.html?category=${category.id}`]);
    if (collection) crumbs.push([collection.short]);
    if (state.sub) crumbs.push([state.sub]);
    if (!category && !collection) crumbs[0] = ["Tất cả phụ tùng"];

    const art = collection?.art || (category?.id === "ac-quy" ? ["sp-11", "sp-03"] : null);
    const v = vehicle();
    $("pageHero").innerHTML = `
      ${art
        ? `<div class="page-hero-art" aria-hidden="true">${art.map(id => `<img src="../assets/img/products/${id}.webp" alt="">`).join("")}</div>`
        : `<div class="page-hero-media"><img src="../assets/img/banners/${category?.id || "all"}.webp" alt="" fetchpriority="high"></div>
           <span class="page-hero-note">Ảnh minh họa</span>`}
      <div class="wrap page-hero-inner on-dark">
        ${UI.breadcrumb(crumbs)}
        <h1>${title}</h1>
        <p class="lead">${desc}</p>
        <div class="page-hero-meta">
          <span>${ICONS.box}<b>${baseList.length}</b> sản phẩm</span>
          <button type="button" class="page-hero-vehicle" onclick="UI.openVehicleModal()">${ICONS.car}<span><b>${Fitment.vehicleName(v)}</b> · Đổi xe</span></button>
        </div>
      </div>`;
  }

  function renderSubtiles() {
    let tiles;
    if (category) {
      const subs = [...new Set(baseList.map(p => p.subCategory))];
      tiles = [["", `Tất cả ${category.short.toLowerCase()}`, category.thumb, baseList.length],
        ...subs.map(s => {
          const items = baseList.filter(p => p.subCategory === s);
          return [s, s, items[0].id, items.length];
        })].map(([sub, label, img, count]) => `
          <a class="subtile" href="products.html?category=${category.id}${sub ? `&sub=${encodeURIComponent(sub)}` : ""}" data-sub="${sub}" aria-current="${state.sub === sub}">
            <img src="../assets/img/products/${img}.webp" alt="">
            <b>${label}</b><small>${count} sản phẩm</small>
          </a>`);
    } else {
      tiles = (window.CATEGORIES_DATA || []).map(c => `
        <a class="subtile" href="products.html?category=${c.id}">
          <img src="../assets/img/products/${c.thumb}.webp" alt="">
          <b>${c.short}</b><small>${all.filter(p => p.category === c.id).length} sản phẩm</small>
        </a>`);
    }
    $("subTiles").innerHTML = tiles.join("");
  }

  /* ---------- Bộ lọc ---------- */
  function renderFilters() {
    const open = new Set([...document.querySelectorAll(".fgroup")].filter(d => d.open).map(d => d.dataset.group));
    const first = !document.querySelector(".fgroup");
    const group = (key, title, body, defaultOpen = true) => body ? `
      <details class="fgroup" data-group="${key}" ${(first ? defaultOpen : open.has(key)) ? "open" : ""}>
        <summary>${title}${ICONS.down}</summary><div class="fgroup-body">${body}</div>
      </details>` : "";
    const check = (name, value, label, count, checked, type = "checkbox") => `
      <label class="fopt ${count === 0 && !checked ? "is-empty" : ""}">
        <input type="${type}" name="${name}" value="${value}" ${checked ? "checked" : ""}>
        <span>${label}</span>${count === null ? "" : `<em>${count}</em>`}
      </label>`;
    const countFor = (except, test) => baseList.filter(p => matches(p, except) && test(p)).length;

    const v = vehicle();
    const spec = Fitment.resolve(v);
    const fitCount = baseList.filter(p => matches(p, "fit") && Fitment.isCompatible(p, v)).length;
    const unCount = baseList.filter(p => matches(p, "fit") && Fitment.check(p, v).status === "unverified").length;

    const categories = [["", "Tất cả sản phẩm", all.length], ...(window.CATEGORIES_DATA || []).map(c => [c.id, c.name, all.filter(p => p.category === c.id).length])]
      .map(([id, label, n]) => `<a class="flink" href="products.html${id ? `?category=${id}` : ""}" aria-current="${!collection && (category?.id || "") === id}">${label}<em>${n}</em></a>`)
      .join("");

    const brands = [...new Set(baseList.map(p => p.brand))].sort((a, b) => a.localeCompare(b));
    const [min = "", max = ""] = state.price.split("-");
    const isPreset = PRICE_PRESETS.some(([value]) => value === state.price);

    const facets = FACETS.map(([key, title, get]) => {
      const values = [...new Set(baseList.map(get).filter(Boolean))].sort((a, b) => a.localeCompare(b, "vi", { numeric: true }));
      // Chỉ hiện thông số khi giúp phân biệt sản phẩm
      if (!values.length || (!category && !["viscosity", "tire"].includes(key))) return "";
      return group(key, title, values.map(val => check(key, val, val, countFor(key, p => get(p) === val), state.facets[key].includes(val))).join(""), !!category);
    }).join("");

    $("filterBody").innerHTML = `
      <div class="fit-filter">
        <div class="fit-filter-car">${ICONS.car}
          <div><small>Xe đang chọn</small><b>${Fitment.vehicleName(v)}</b><small>${spec.trim ? spec.trim : "Chưa chọn phiên bản"}</small></div>
          <button type="button" onclick="UI.openVehicleModal()">Đổi xe</button>
        </div>
        <label class="switch"><input type="checkbox" name="fit" ${state.fit ? "checked" : ""}><span>Chỉ hiện sản phẩm dùng được cho xe này (${fitCount})</span></label>
        <label class="switch"><input type="checkbox" name="unverified" ${state.unverified ? "checked" : ""} ${state.fit ? "" : "disabled"}><span>Kèm sản phẩm chưa xác minh (${unCount})</span></label>
      </div>
      ${group("category", "Danh mục", categories)}
      ${group("brand", "Thương hiệu", brands.map(b => check("brand", b.toLowerCase(), b, countFor("brand", p => p.brand === b), state.brands.includes(b.toLowerCase()))).join(""))}
      ${group("price", "Khoảng giá", `
        ${check("price", "", "Tất cả mức giá", null, !state.price, "radio")}
        ${PRICE_PRESETS.map(([value, label]) => {
          const [lo, hi] = value.split("-");
          return check("price", value, label, countFor("price", p => p.price >= +lo && (!hi || p.price <= +hi)), state.price === value, "radio");
        }).join("")}
        <form class="price-range" id="priceForm">
          <input type="number" name="min" min="0" step="10000" placeholder="Từ" aria-label="Giá từ" value="${isPreset ? "" : min}">
          <input type="number" name="max" min="0" step="10000" placeholder="Đến" aria-label="Giá đến" value="${isPreset ? "" : max}">
          <button type="submit">Lọc</button>
        </form>`)}
      ${facets}
      ${group("status", "Tình trạng",
        check("stock", "1", "Còn hàng", countFor("stock", p => p.inStock), state.stock) +
        check("sale", "1", "Đang giảm giá", countFor("sale", p => p.originalPrice > p.price), state.sale))}`;
  }

  function activeChips() {
    const chips = [];
    if (state.sub) chips.push(["sub", "", state.sub]);
    if (state.fit) chips.push(["fit", "", `Dùng được cho ${Fitment.vehicleName(vehicle())}${state.unverified ? " (kèm chưa xác minh)" : ""}`]);
    state.brands.forEach(b => chips.push(["brand", b, baseList.find(p => p.brand.toLowerCase() === b)?.brand || all.find(p => p.brand.toLowerCase() === b)?.brand || b]));
    if (state.price) {
      const [lo, hi] = state.price.split("-");
      chips.push(["price", "", hi ? `${money(+lo || 0)} – ${money(+hi)}` : `Từ ${money(+lo)}`]);
    }
    FACETS.forEach(([key]) => state.facets[key].forEach(v => chips.push([key, v, v])));
    if (state.stock) chips.push(["stock", "", "Còn hàng"]);
    if (state.sale) chips.push(["sale", "", "Đang giảm giá"]);
    return chips;
  }

  /* ---------- Kết quả ---------- */
  function renderResults() {
    const list = baseList.filter(p => matches(p)).sort(SORTS[state.sort][1]);
    const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    state.page = Math.min(state.page, pages);
    const slice = list.slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE);
    const from = list.length ? (state.page - 1) * PAGE_SIZE + 1 : 0;

    $("resultCount").innerHTML = `<b>${list.length}</b> sản phẩm${list.length ? ` · đang xem ${from}–${from + slice.length - 1}` : ""}`;
    $("sortSelect").value = state.sort;
    document.querySelectorAll("[data-view]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));
    const chips = activeChips();
    $("activeChips").innerHTML = chips.map(([k, v, label]) => `<button type="button" class="fchip" data-chip="${k}" data-value="${escapeHtml(v)}">${escapeHtml(label)}${ICONS.close}</button>`).join("")
      + (chips.length > 1 ? `<button type="button" class="link-btn" data-reset>Xóa tất cả</button>` : "");
    $("filterCount").textContent = chips.length ? ` (${chips.length})` : "";
    $("applyCount").textContent = list.length;

    const grid = $("productGrid");
    grid.className = `pgrid results-grid ${state.view === "list" ? "is-list" : ""}`;
    grid.hidden = !list.length;
    grid.innerHTML = slice.map(p => ProductCard.render(p, { vehicle: vehicle() })).join("");

    const empty = $("emptyState");
    empty.hidden = !!list.length;
    if (!list.length) {
      const byVehicle = state.fit && baseList.some(p => matches(p, "fit"));
      empty.innerHTML = `
        ${ICONS[byVehicle ? "car" : "search"]}
        <h3>${byVehicle ? `Chưa có sản phẩm đã xác minh cho ${Fitment.vehicleName(vehicle())}` : "Không có sản phẩm khớp bộ lọc"}</h3>
        <p>${byVehicle ? "Website chỉ liệt kê sản phẩm đã đối chiếu đủ thông tin. Bạn có thể xem cả sản phẩm chưa xác minh hoặc đặt lịch để kỹ thuật viên kiểm tra." : "Thử bỏ bớt điều kiện lọc hoặc chọn danh mục khác."}</p>
        <div class="empty-actions">
          ${byVehicle && !state.unverified ? `<button type="button" class="v-btn v-btn-gold" data-show-unverified>Xem cả sản phẩm chưa xác minh</button>` : ""}
          <button type="button" class="v-btn v-btn-dark" data-reset>Xóa bộ lọc</button>
          <a class="v-btn v-btn-line" href="service-booking.html">Đặt lịch kiểm tra</a>
        </div>`;
    }

    const pager = $("pager");
    pager.hidden = pages < 2;
    pager.innerHTML = pages < 2 ? "" : `
      <button type="button" data-page="${state.page - 1}" ${state.page === 1 ? "disabled" : ""} aria-label="Trang trước">${ICONS.left}</button>
      ${Array.from({ length: pages }, (_, i) => `<button type="button" data-page="${i + 1}" ${i + 1 === state.page ? 'aria-current="page"' : ""}>${i + 1}</button>`).join("")}
      <button type="button" data-page="${state.page + 1}" ${state.page === pages ? "disabled" : ""} aria-label="Trang sau">${ICONS.right}</button>`;
    syncUrl();
  }

  function renderGuide() {
    const c = category || (window.CATEGORIES_DATA || [])[0];
    const service = Pricing.service(c.serviceId);
    const images = { "dv-01": "services/oil-change", "dv-02": "services/maintenance", "dv-03": "services/tire", "dv-04": "services/interior" };
    $("guide").innerHTML = `
      <div>
        <p class="eyebrow">Chọn cho đúng</p>
        <h2>Lưu ý khi mua ${c.short.toLowerCase()}</h2>
        <ol>${c.tips.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join("")}</ol>
      </div>
      <article class="install">
        <img src="../assets/img/${images[service.id]}.webp" alt="" loading="lazy">
        <h3>Mua phụ tùng, lắp tại xưởng</h3>
        <p>${service.name}: ${service.shortDesc}</p>
        <div class="install-meta"><span>${ICONS.clock}~${service.durationMinutes} phút</span><span>${ICONS.tag}${Pricing.laborLabel(service.id)}</span></div>
        <a class="v-btn v-btn-gold" href="service-booking.html?service=${service.id}">${ICONS.calendar} Đặt lịch lắp đặt</a>
      </article>`;
  }

  function refresh({ keepPage = false } = {}) {
    if (!keepPage) state.page = 1;
    renderFilters();
    renderResults();
  }

  function reset() {
    Object.assign(state, { sub: "", brands: [], fit: false, unverified: false, price: "", stock: false, sale: false, page: 1 });
    FACETS.forEach(([key]) => { state.facets[key] = []; });
    document.querySelectorAll(".subtile[data-sub]").forEach(t => t.setAttribute("aria-current", String(t.dataset.sub === "")));
    renderHero();
    refresh();
  }

  const setDrawer = open => document.body.classList.toggle("filters-open", open);

  function bind() {
    $("filterBody").addEventListener("change", e => {
      const { name, value, checked } = e.target;
      if (name === "fit" || name === "stock" || name === "sale" || name === "unverified") state[name] = checked;
      else if (name === "price") state.price = value;
      else if (name === "brand") state.brands = checked ? [...state.brands, value] : state.brands.filter(b => b !== value);
      else if (state.facets[name]) state.facets[name] = checked ? [...state.facets[name], value] : state.facets[name].filter(v => v !== value);
      else return;
      refresh();
    });
    $("filterBody").addEventListener("submit", e => {
      e.preventDefault();
      const min = e.target.elements.min.value;
      const max = e.target.elements.max.value;
      state.price = min || max ? `${min || 0}-${max}` : "";
      refresh();
    });
    $("sortSelect").addEventListener("change", e => { state.sort = e.target.value; refresh(); });
    document.addEventListener("click", e => {
      const chip = e.target.closest("[data-chip]");
      if (chip) {
        const { chip: key, value } = chip.dataset;
        if (key === "sub") { state.sub = ""; document.querySelectorAll(".subtile[data-sub]").forEach(t => t.setAttribute("aria-current", String(t.dataset.sub === ""))); renderHero(); }
        else if (key === "fit") state.fit = state.unverified = false;
        else if (key === "price") state.price = "";
        else if (key === "stock" || key === "sale") state[key] = false;
        else if (key === "brand") state.brands = state.brands.filter(b => b !== value);
        else state.facets[key] = state.facets[key].filter(v => v !== value);
        return refresh();
      }
      if (e.target.closest("[data-reset]")) return reset();
      if (e.target.closest("[data-show-unverified]")) { state.unverified = true; return refresh(); }
      const view = e.target.closest("[data-view]");
      if (view) { state.view = view.dataset.view; return renderResults(); }
      const page = e.target.closest("[data-page]");
      if (page) {
        state.page = Number(page.dataset.page);
        renderResults();
        $("resultsTop").scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      const drawer = e.target.closest("[data-filters]");
      if (drawer) setDrawer(drawer.dataset.filters === "open");
    });
    document.addEventListener("keydown", e => e.key === "Escape" && setDrawer(false));
    window.addEventListener("5sao:vehicle_changed", () => { renderHero(); refresh(); });
  }

  function init() {
    const q = params.get("q");
    if (q) return location.replace(`search.html?q=${encodeURIComponent(q)}`);
    UI.init(category?.id === "lop-xe" ? "tires" : category?.id === "cham-soc-xe" ? "care" : "products");
    UI.hydrateIcons();
    $("sortSelect").innerHTML = Object.entries(SORTS).map(([key, [label]]) => `<option value="${key}">${label}</option>`).join("");
    renderHero();
    renderSubtiles();
    renderGuide();
    bind();
    refresh({ keepPage: true });
  }

  return { init, state };
})();

document.addEventListener("DOMContentLoaded", Catalog.init);
