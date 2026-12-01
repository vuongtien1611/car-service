/**
 * brand-page.js — danh sách thương hiệu A-Z và trang chi tiết một thương hiệu.
 */
const BrandPage = (() => {
  const $ = id => document.getElementById(id);
  const brands = window.BRANDS_DATA || [];
  const products = window.PRODUCTS_DATA || [];
  const param = (new URLSearchParams(location.search).get("brand") || "").toLowerCase();
  const brand = brands.find(b => b.id === param || b.name.toLowerCase() === param) || null;

  // data/brands.js dùng id viết thường trùng với tên hãng trong sản phẩm
  const productsOf = b => products.filter(p => p.brand.toLowerCase() === b.id);
  const logoKey = b => Object.keys(BRAND_LOGOS).find(k => k.toLowerCase() === b.id);
  const logo = b => logoKey(b) ? ProductCard.logo(logoKey(b)) : `<b>${b.name}</b>`;
  const countText = n => n ? `${n} sản phẩm` : "Liên hệ để đặt hàng";

  const card = b => `
    <a class="bcard" href="brands.html?brand=${b.id}">
      <span class="bcard-logo">${logo(b)}</span>
      <span class="bcard-body">
        <h3>${b.name}</h3>
        <p>${b.category}</p>
        <span class="bcard-foot">${countText(productsOf(b).length)}${ICONS.arrow}</span>
      </span>
    </a>`;

  /* ---------- Danh sách A-Z ---------- */
  function renderDirectory() {
    $("directory").hidden = false;
    $("detail").hidden = true;
    $("pageHero").innerHTML = `
      <div class="page-hero-media"><img src="../assets/img/banners/brands.webp" alt="" fetchpriority="high"></div>
      <span class="page-hero-note">Ảnh minh họa</span>
      <div class="wrap page-hero-inner on-dark">
        ${UI.breadcrumb([["Thương hiệu"]])}
        <h1>Thương hiệu phụ tùng A&nbsp;–&nbsp;Z</h1>
        <p class="lead">Tra cứu theo hãng sản xuất và xem sản phẩm hiện có trong danh mục của 5 Sao Car Service.</p>
        <label class="brand-find">${ICONS.search}<input type="search" id="brandSearch" placeholder="Tìm tên hãng hoặc nhóm sản phẩm" aria-label="Tìm thương hiệu"></label>
      </div>`;
    renderList("");
    $("brandSearch").addEventListener("input", e => renderList(e.target.value));
  }

  function renderList(query) {
    const q = Search.fold(query).trim();
    const list = brands
      .filter(b => !q || Search.fold(`${b.name} ${b.category} ${b.country}`).includes(q))
      .sort((a, b) => a.name.localeCompare(b.name, "vi", { numeric: true }));
    const key = b => /^\d/.test(b.name) ? "0-9" : b.name[0].toUpperCase();
    const groups = [...new Set(list.map(key))];

    $("azLetters").innerHTML = ["0-9", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(l =>
      groups.includes(l) ? `<a href="#nhom-${l}">${l}</a>` : `<span aria-hidden="true">${l}</span>`).join("");
    $("brandCount").textContent = `${list.length} thương hiệu`;
    $("groups").innerHTML = list.length
      ? groups.map(g => `<section class="brand-group" id="nhom-${g}"><h2>${g}</h2><div class="brand-cards">${list.filter(b => key(b) === g).map(card).join("")}</div></section>`).join("")
      : `<div class="empty">${ICONS.search}<h3>Không tìm thấy thương hiệu</h3><p>Thử tên khác hoặc gọi 024 7305 5555 để được tư vấn.</p></div>`;
  }

  /* ---------- Chi tiết thương hiệu ---------- */
  function renderDetail() {
    $("directory").hidden = true;
    $("detail").hidden = false;
    const list = productsOf(brand);
    const vehicle = window.store.getCurrentVehicle();
    const cats = (window.CATEGORIES_DATA || []).filter(c => list.some(p => p.category === c.id));
    document.title = `${brand.name} - Thương hiệu | 5 Sao Car Service`;

    $("pageHero").innerHTML = `
      <div class="wrap brand-detail-hero on-dark">
        ${UI.breadcrumb([["Thương hiệu", "brands.html"], [brand.name]])}
        <div class="brand-id">
          <div class="brand-id-logo">${logo(brand)}</div>
          <div>
            <h1>${brand.name}</h1>
            <p class="lead">${brand.description}</p>
            <div class="page-hero-meta">
              <span>${ICONS.pin}Quốc gia: <b>${brand.country}</b></span>
              <span>${ICONS.tag}${brand.category}</span>
              <span>${ICONS.box}<b>${list.length}</b> sản phẩm trong danh mục</span>
            </div>
          </div>
        </div>
      </div>`;

    $("brandCats").innerHTML = cats.map(c => `<a class="tab" style="display:inline-flex;align-items:center" href="products.html?category=${c.id}&brand=${brand.id}">${c.short}</a>`).join("");
    $("brandHeading").textContent = `Sản phẩm ${brand.name}`;
    $("brandCatalog").href = `products.html?brand=${brand.id}`;
    $("brandCatalog").hidden = !list.length;
    $("brandProducts").hidden = !list.length;
    $("brandProducts").innerHTML = list.map(p => ProductCard.render(p, { vehicle })).join("");
    $("brandEmpty").hidden = !!list.length;
    $("others").innerHTML = brands.filter(b => b.id !== brand.id).slice(0, 14)
      .map(b => `<a href="brands.html?brand=${b.id}" title="${b.name}">${logo(b)}</a>`).join("");
  }

  function init() {
    UI.init("brands");
    UI.hydrateIcons();
    if (brand) {
      renderDetail();
      window.addEventListener("5sao:vehicle_changed", renderDetail);
    } else renderDirectory();
  }

  return { init };
})();

document.addEventListener("DOMContentLoaded", BrandPage.init);
