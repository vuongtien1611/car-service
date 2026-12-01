/**
 * product-card.js — thẻ sản phẩm duy nhất dùng cho mọi trang, kèm hành động
 * thêm giỏ / yêu thích / so sánh (ủy quyền sự kiện qua data-act).
 */
const BRAND_LOGOS = {
  Bosch: "bosch.svg", Michelin: "michelin.svg", Castrol: "castrol.svg", Mobil: "mobil.svg",
  Shell: "shell.png", GS: "gs.png", Varta: "varta.png", Denso: "denso.svg", "3M": "3m.svg",
  Bridgestone: "bridgestone.svg", Brembo: "brembo.png", Continental: "continental.svg", Motul: "motul.png"
};

const ProductCard = {
  FIT_STYLE: {
    fit: ["st-ok", "check"],
    universal: ["st-neutral", "check"],
    unverified: ["st-warn", "alert"],
    nofit: ["st-out", "close"]
  },

  url(p) {
    return `${UI.getBasePath()}pages/product-detail.html?id=${p.id}`;
  },

  /** Logo hãng, hoặc tên hãng nếu chưa có tệp logo */
  logo(brand) {
    const file = BRAND_LOGOS[brand];
    return file
      ? `<img src="${UI.getBasePath()}assets/img/brands/${file}" alt="${brand}" data-brand="${brand}">`
      : `<b>${brand}</b>`;
  },

  discount(p) {
    return p.originalPrice > p.price ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
  },

  render(p, { vehicle = window.store.getCurrentVehicle(), lazy = true } = {}) {
    const fit = Fitment.check(p, vehicle);
    const [fitClass, fitIcon] = this.FIT_STYLE[fit.status];
    const saved = window.store.isInWishlist(p.id);
    const compared = window.store.getCompareList().includes(p.id);
    const off = this.discount(p);
    const url = this.url(p);
    const money = n => window.store.formatCurrency(n);

    return `
      <article class="pcard" data-id="${p.id}" data-fit="${fit.status}">
        <div class="pcard-media">
          ${p.badge ? `<span class="pcard-badge">${p.badge}</span>` : ""}
          <div class="pcard-tools">
            <button type="button" class="pcard-tool wish ${saved ? "active" : ""}" data-act="wish" data-id="${p.id}" aria-pressed="${saved}" aria-label="Yêu thích" title="Yêu thích">${ICONS.heart}</button>
            <button type="button" class="pcard-tool cmp ${compared ? "active" : ""}" data-act="compare" data-id="${p.id}" aria-pressed="${compared}" aria-label="So sánh" title="So sánh">${ICONS.compare}</button>
          </div>
          <a href="${url}" tabindex="-1"><img class="pcard-img" src="${p.image}" alt="${p.name}"${lazy ? ' loading="lazy"' : ""}></a>
          <span class="pcard-illu">Ảnh minh họa</span>
        </div>
        <div class="pcard-body">
          <div class="pcard-brand">${this.logo(p.brand)}<span class="pcard-sku">SKU ${p.sku}</span></div>
          <h3><a href="${url}" title="${p.name}">${p.name}</a></h3>
          <div class="pcard-rating">
            <span class="stars" style="--v:${p.rating}" aria-hidden="true"></span>
            <b>${p.rating}</b><span>(${p.reviewCount}<span class="rv-word"> đánh giá</span>)</span>
          </div>
          <div class="pcard-specs">${Object.entries(p.specs || {}).slice(1, 4).map(([k, v]) => `<span><em>${k}</em>${v}</span>`).join("")}</div>
          <div class="pcard-price">
            <strong>${money(p.price)}</strong>
            ${off ? `<del>${money(p.originalPrice)}</del><em>−${off}%</em>` : ""}
          </div>
          <ul class="pcard-status">
            <li class="${p.inStock ? "st-ok" : "st-out"}">${ICONS[p.inStock ? "check" : "alert"]}<span>${p.inStock ? "Còn hàng" : "Tạm hết hàng"}</span></li>
            <li class="pcard-fit ${fitClass}" title="${fit.reason}">${ICONS[fitIcon]}<span>${fit.label}</span></li>
          </ul>
          <button type="button" class="v-btn v-btn-dark" data-act="add" data-id="${p.id}" ${p.inStock ? "" : "disabled"}>${ICONS.bag} Thêm vào giỏ</button>
        </div>
      </article>`;
  },

  add(id, qty = 1) {
    window.store.addToCart(id, qty);
    UI.showToast(qty > 1 ? `Đã thêm ${qty} sản phẩm vào giỏ hàng!` : "Đã thêm vào giỏ hàng!");
  },

  toggleWishlist(id) {
    const added = window.store.toggleWishlist(id);
    UI.showToast(added ? "Đã thêm vào danh sách yêu thích!" : "Đã xóa khỏi danh sách yêu thích");
  },

  toggleCompare(id) {
    const result = window.store.toggleCompare(id);
    if (!result.success) return UI.showToast(result.message, "error");
    UI.showToast(result.isInCompare
      ? `Đã thêm vào so sánh. <a href="${UI.getBasePath()}pages/compare.html" style="text-decoration:underline">Xem bảng</a>`
      : "Đã bỏ khỏi danh sách so sánh");
  },

  /** Đồng bộ trạng thái mọi nút yêu thích / so sánh trên trang */
  syncButtons() {
    const wish = window.store.getWishlist();
    const cmp = window.store.getCompareList();
    document.querySelectorAll('[data-act="wish"], [data-act="compare"]').forEach(btn => {
      const on = (btn.dataset.act === "wish" ? wish : cmp).includes(btn.dataset.id);
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", String(on));
      const text = btn.querySelector("[data-on]");
      if (text) text.textContent = on ? text.dataset.on : text.dataset.off;
    });
  }
};

document.addEventListener("click", e => {
  const btn = e.target.closest("[data-act]");
  if (!btn || btn.disabled) return;
  const { act, id } = btn.dataset;
  if (act === "add") ProductCard.add(id);
  else if (act === "wish") ProductCard.toggleWishlist(id);
  else if (act === "compare") ProductCard.toggleCompare(id);
});
window.addEventListener("5sao:wishlist_updated", () => ProductCard.syncButtons());
window.addEventListener("5sao:compare_updated", () => ProductCard.syncButtons());

window.ProductCard = ProductCard;
