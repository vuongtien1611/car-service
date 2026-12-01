/**
 * search-page.js — trang kết quả tìm kiếm: sản phẩm, dịch vụ, bài viết, video.
 */
const SearchPage = (() => {
  const $ = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const query = (params.get("q") || "").trim().slice(0, 80);
  const SUGGESTIONS = ["Dầu nhớt 5W-30", "Lốp 205/55R16", "Ắc quy DIN60L", "Lọc gió Kia K3", "Bugi Iridium", "Thay dầu"];
  const state = { tab: params.get("tab") || "products", category: "", sort: "relevance", fit: false };

  const results = {
    products: Search.products(query),
    services: Search.services(query),
    articles: Search.articles(query),
    videos: Search.videos(query)
  };
  const TABS = [["products", "Sản phẩm"], ["services", "Dịch vụ"], ["articles", "Bài viết"], ["videos", "Video"]];
  const total = Object.values(results).reduce((n, list) => n + list.length, 0);

  const browseTiles = () => (window.CATEGORIES_DATA || []).map(c => `
    <a class="subtile" href="products.html?category=${c.id}"><img src="../assets/img/products/${c.thumb}.webp" alt=""><b>${c.short}</b><small>${(window.PRODUCTS_DATA || []).filter(p => p.category === c.id).length} sản phẩm</small></a>`).join("");

  function renderHead() {
    document.title = query ? `Tìm “${query}” - 5 Sao Car Service` : "Tìm kiếm - 5 Sao Car Service";
    $("crumbs").innerHTML = UI.breadcrumb([["Tìm kiếm"]]);
    $("heading").innerHTML = query
      ? (total ? `${total} kết quả cho <em>“${escapeHtml(query)}”</em>` : `Chưa có kết quả cho <em>“${escapeHtml(query)}”</em>`)
      : "Bạn đang tìm gì cho xe?";
    $("searchInput").value = query;
    const header = $("headerSearchInput");
    if (header) header.value = query;
    $("suggest").innerHTML = `<span>Gợi ý:</span>${SUGGESTIONS.map(s => `<a href="search.html?q=${encodeURIComponent(s)}">${s}</a>`).join("")}`;
  }

  function productPanel() {
    const vehicle = window.store.getCurrentVehicle();
    const cats = [...new Set(results.products.map(p => p.category))];
    let list = results.products.filter(p => (!state.category || p.category === state.category) && (!state.fit || Fitment.isCompatible(p, vehicle)));
    if (state.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (state.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (state.sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    const tab = (id, label, n) => `<button type="button" class="tab" data-category="${id}" aria-pressed="${state.category === id}">${label} (${n})</button>`;
    return `
      <div class="sbar">
        <div class="tabs">${tab("", "Tất cả", results.products.length)}${cats.map(id => tab(id, window.CATEGORIES_DATA.find(c => c.id === id).short, results.products.filter(p => p.category === id).length)).join("")}</div>
        <div class="sbar-right">
          <label class="switch"><input type="checkbox" id="fitOnly" ${state.fit ? "checked" : ""}><span>Chỉ loại dùng được cho <b>${Fitment.vehicleName(vehicle)}</b></span></label>
          <label class="sort"><span>Sắp xếp</span><select id="searchSort">
            ${[["relevance", "Liên quan nhất"], ["price-asc", "Giá tăng dần"], ["price-desc", "Giá giảm dần"], ["rating", "Đánh giá cao"]].map(([v, l]) => `<option value="${v}" ${state.sort === v ? "selected" : ""}>${l}</option>`).join("")}
          </select></label>
        </div>
      </div>
      ${list.length
        ? `<div class="pgrid">${list.map(p => ProductCard.render(p, { vehicle })).join("")}</div>`
        : `<div class="empty">${ICONS.car}<h3>Không có sản phẩm nào đã xác minh cho xe này</h3><p>Tắt bộ lọc theo xe để xem toàn bộ kết quả và trạng thái tương thích của từng sản phẩm.</p><div class="empty-actions"><button type="button" class="v-btn v-btn-gold" data-clear>Xem tất cả kết quả</button></div></div>`}`;
  }

  const hits = (list, map) => `<div class="hit-list">${list.map(item => {
    const h = map(item);
    return `<a class="hit" href="${h.href}"><img src="${h.image}" alt="" loading="lazy"><div><small>${h.tag}</small><h3>${h.title}</h3><p>${h.text}</p></div></a>`;
  }).join("")}</div>`;

  function renderBody() {
    const body = $("results");
    if (!query || !total) {
      $("tabs").hidden = true;
      const popular = [...window.PRODUCTS_DATA].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 4);
      body.innerHTML = `
        ${query ? `<div class="empty">${ICONS.search}<h3>Không tìm thấy kết quả phù hợp</h3><p>Kiểm tra chính tả, thử từ khóa ngắn hơn (ví dụ “lọc gió”) hoặc mã SKU.</p><div class="empty-actions"><a class="v-btn v-btn-gold" href="products.html">Xem tất cả sản phẩm</a><a class="v-btn v-btn-line" href="tel:02473055555">Gọi 024 7305 5555</a></div></div>` : ""}
        <h2 class="sub-title">Duyệt theo danh mục</h2><div class="browse">${browseTiles()}</div>
        <h2 class="sub-title">Được quan tâm nhiều</h2><div class="pgrid">${popular.map(p => ProductCard.render(p)).join("")}</div>`;
      return;
    }
    if (!results[state.tab]?.length) state.tab = TABS.find(([k]) => results[k].length)[0];
    $("tabs").hidden = false;
    $("tabList").innerHTML = TABS.map(([key, label]) =>
      `<button type="button" class="stab" role="tab" data-tab="${key}" aria-selected="${state.tab === key}" ${results[key].length ? "" : "disabled"}>${label}<span>${results[key].length}</span></button>`).join("");
    body.innerHTML = state.tab === "products" ? productPanel()
      : state.tab === "services" ? hits(results.services, s => ({ href: `service-detail.html?id=${s.id}`, image: s.image, tag: `~${s.durationMinutes} phút · ${Pricing.laborLabel(s.id)}`, title: s.name, text: s.shortDesc }))
      : state.tab === "articles" ? hits(results.articles, a => ({ href: `news.html?id=${a.id}`, image: a.image, tag: `${a.category} · ${a.date}`, title: a.title, text: a.summary }))
      : hits(results.videos, v => ({ href: `videos.html?id=${v.id}`, image: v.thumbnail, tag: `${v.badge} · ${v.duration}`, title: v.title, text: v.description }));
  }

  function init() {
    UI.init("products");
    UI.hydrateIcons();
    renderHead();
    renderBody();
    $("tabList").addEventListener("click", e => {
      const t = e.target.closest("[data-tab]");
      if (!t) return;
      state.tab = t.dataset.tab;
      history.replaceState(null, "", `?q=${encodeURIComponent(query)}&tab=${state.tab}`);
      renderBody();
    });
    $("results").addEventListener("click", e => {
      const c = e.target.closest("[data-category]");
      if (c) { state.category = c.dataset.category; renderBody(); }
      if (e.target.closest("[data-clear]")) { state.fit = false; state.category = ""; renderBody(); }
    });
    $("results").addEventListener("change", e => {
      if (e.target.id === "fitOnly") state.fit = e.target.checked;
      else if (e.target.id === "searchSort") state.sort = e.target.value;
      else return;
      renderBody();
    });
    window.addEventListener("5sao:vehicle_changed", renderBody);
  }

  return { init };
})();

document.addEventListener("DOMContentLoaded", SearchPage.init);
