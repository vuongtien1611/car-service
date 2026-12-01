/**
 * motion.js — hệ thống chuyển động dùng chung, đi cùng css/motion.css.
 * Nạp trong <head>. Chỉ quan sát giao diện: không đọc/ghi LocalStorage nghiệp vụ,
 * không đổi nội dung giá, không chặn sự kiện của các module khác.
 *
 *   data-motion="up|fade|left|right|scale|clip"  bật hiện dần cho phần tử bất kỳ
 *   data-motion-skip                             không áp dụng cho khối này
 *   data-parallax="0.08"                         ảnh con trôi nhẹ khi cuộn (desktop)
 *   data-count-up                                số tiền đổi bằng hiệu ứng đếm
 */
(() => {
  if (window.Motion) return;

  const root = document.documentElement;
  const media = q => window.matchMedia(q);
  const reduce = media("(prefers-reduced-motion: reduce)");
  const supported = "IntersectionObserver" in window && "MutationObserver" in window &&
    typeof Element.prototype.animate === "function" && !!window.CSS?.supports?.("translate", "0 0");
  const $$ = (sel, scope = document) => [...scope.querySelectorAll(sel)];
  const isMobile = () => media("(max-width: 767px)").matches;
  const canParallax = () => media("(min-width: 1100px) and (hover: hover)").matches;

  /* Bảng gán hiệu ứng hiện dần: sửa ở đây, không viết riêng trong từng trang */
  const REVEAL = {
    up: [
      ".sec-head > div, .sec-head > .more, .brands > div:first-child, .cat, .camp, .svc-cta, .oil, .vid-main, .review, .promise li",
      ".pcard, .subtile, .guide li, .guide > div > h2, .pd-sec h2, .pd-sec-intro, .pd-desc, .pd-desc-points > div, .table-scroll, .rv-item, .rv-form, .hit, .bcard",
      ".service-card-full, .step-card, .promo-card, .news-card, .video-card, .branch-full-card, .value-card, .garage-car-card, .add-car-box, .policy-block, .booking-step-section, .section-title, .tire-guide-card, [data-motion='up']"
    ].join(", "),
    fade: ".spec-table tr, .brand-strip a, .ft-grid > div, [data-motion='fade']",
    left: ".svc-feature, .brand-group > h2, [data-motion='left']",
    right: ".svc-row, .vid-row, .garage-panel, [data-motion='right']",
    scale: ".brand-cell, .rv-score, [data-motion='scale']",
    clip: ".garage-photo, .install, [data-motion='clip']"
  };
  /* Khối có ảnh nền: khi hiện ra, ảnh bên trong thu nhẹ về đúng khung */
  const ZOOM_BOX = ".camp, .cat, .svc-feature, .install, .garage-photo, .vid, .service-card-full, [data-motion='clip']";
  const ZOOM_IMG = ":scope > img, .camp-tire-art img, .camp-oil-art img, .vid-thumb img";
  /* Vùng do JavaScript dựng nội dung (chắc chắn chưa hiện trên màn hình lúc khởi tạo) */
  const DYNAMIC = "#brandWall, #productGrid, #homepageProductsGrid, #serviceList, #homepageVideosGrid, #related, #subTiles, #results, #groups, #brandProducts, #others, #guide, #fitDetail, #specs, #servicesGridContainer, #stepsTimelineContainer, #footer-container";
  const COUNTERS = "#headerCartTotal, #miniCartSubtotal, #selectedOilCost, #laborCostLabel, #discountCostLabel, #totalCostLabel, #sumOilCost, #sumMaterialCost, #sumLaborCost, #sumDiscount, #sumFinalTotal, #cartSubtotalText, #cartFinalTotalText, #chkSubtotal, #chkTotal, [data-count-up]";

  let enabled = false;
  let speed = 1;
  let io = null;

  /* ---------- Tiện ích ---------- */
  /** Gắn lại lớp để keyframe chạy lại từ đầu, tự gỡ khi xong */
  function pulse(el, cls, fallback = 1400) {
    if (!el || !enabled) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    const end = e => {
      if (e && e.target !== el) return;
      el.removeEventListener("animationend", end);
      clearTimeout(timer);
      el.classList.remove(cls);
    };
    const timer = setTimeout(end, fallback * speed);
    el.addEventListener("animationend", end);
  }

  /** Lớp xác nhận phủ lên nút (không đổi kích thước nút), tự gỡ khi xong */
  function confirmOn(button, text = "Đã thêm") {
    if (!button || !enabled) return;
    button.querySelector(":scope > .m-done-layer")?.remove();
    clearTimeout(button.mDone);
    const layer = document.createElement("span");
    layer.className = "m-done-layer";
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML = `${window.Icons ? window.Icons.svg("check") : ""}<span></span>`;
    layer.lastElementChild.textContent = text;
    button.classList.add("m-done");
    button.appendChild(layer);
    button.mDone = setTimeout(() => { layer.remove(); button.classList.remove("m-done"); }, 1650 * speed);
  }

  /* ---------- 1. Hiện dần khi cuộn ---------- */
  function settle(el) {
    el.classList.remove("m-wait", "m-in", "m-quick");
    delete el.dataset.m;
    el.style.removeProperty("--m-delay");
  }

  function decorate(el, cls, delay) {
    el.style.setProperty("--m-delay", `${delay}ms`);
    el.classList.add(cls);
    const end = e => {
      if (e && e.target !== el) return;
      el.removeEventListener("animationend", end);
      clearTimeout(timer);
      el.classList.remove(cls);
      el.style.removeProperty("--m-delay");
    };
    const timer = setTimeout(end, delay + 2000 * speed);
    el.addEventListener("animationend", end);
  }

  function play(el, delay) {
    let fx = el.mFx || "up";
    if (isMobile() && (fx === "left" || fx === "right")) fx = "up";
    el.classList.remove("m-wait");
    el.dataset.m = fx;
    el.style.setProperty("--m-delay", `${delay}ms`);
    if (el.mQuick) el.classList.add("m-quick");
    el.classList.add("m-in");
    const end = e => {
      if (e && e.target !== el) return;
      el.removeEventListener("animationend", end);
      clearTimeout(timer);
      settle(el);
    };
    const timer = setTimeout(end, delay + 1500 * speed);
    el.addEventListener("animationend", end);
    if (el.matches(ZOOM_BOX)) $$(ZOOM_IMG, el).forEach(img => decorate(img, "m-zoom", delay));
    const badge = el.querySelector(".pcard-fit");
    if (badge) decorate(badge, "m-badge", delay + 280 * speed);
  }

  const inViewport = r => r.width > 0 && r.top < innerHeight && r.bottom > 0 && r.left < innerWidth && r.right > 0;

  function register(el, fx, mode) {
    if (!enabled || el.mSeen || el.closest("[data-motion-skip], .m-fly")) return;
    el.mSeen = true;
    el.mFx = el.dataset.motion || fx;
    const rect = el.getBoundingClientRect();
    // Mục nằm ngoài mép ngang (dải cuộn ngang) giữ nguyên, để vuốt tới là thấy ngay
    if (rect.width && (rect.left >= root.clientWidth || rect.right <= 0)) return;
    const visible = inViewport(rect);
    if (mode === "initial" && visible) {
      // Nội dung tĩnh đã vẽ ra rồi thì để yên, tránh nháy tắt rồi hiện lại
      const painted = performance.getEntriesByType("paint").length > 0;
      if (painted && !el.closest(DYNAMIC)) return;
    }
    el.mQuick = mode === "update" && visible;
    el.classList.add("m-wait");
    io.observe(el);
  }

  function scan(scope, mode) {
    Object.entries(REVEAL).forEach(([fx, sel]) => {
      if (scope.nodeType === 1 && scope.matches(sel)) register(scope, fx, mode);
      $$(sel, scope).forEach(el => register(el, fx, mode));
    });
  }

  function onIntersect(entries) {
    const show = [];
    entries.forEach(entry => {
      const el = entry.target;
      if (entry.isIntersecting) show.push(el);
      else if (entry.boundingClientRect.bottom <= 0 && el.classList.contains("m-wait")) { io.unobserve(el); settle(el); }
    });
    show.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    show.forEach((el, i) => {
      io.unobserve(el);
      const step = el.mQuick ? 50 : isMobile() ? 70 : 90;
      play(el, Math.min(i, 7) * step * speed);
    });
  }

  /** Lưới an toàn: sau khi ngừng cuộn, không phần tử nào trong khung nhìn còn bị ẩn */
  function sweep() {
    const atBottom = scrollY + innerHeight >= root.scrollHeight - 4;
    $$(".m-wait").forEach(el => {
      const r = el.getBoundingClientRect();
      // Đã cuộn lướt qua (vuốt nhanh, nhảy tới mục neo): hiện luôn, không diễn lại
      if (r.height && r.bottom <= 0) { io.unobserve(el); settle(el); }
      else if (inViewport(r) && r.top < innerHeight * (atBottom ? 1 : 0.9)) { io.unobserve(el); play(el, 0); }
    });
  }

  const showAll = () => $$(".m-wait, .m-in").forEach(el => { io?.unobserve(el); settle(el); });

  function setupReveal() {
    io = new IntersectionObserver(onIntersect, { rootMargin: "0px 0px -6% 0px", threshold: 0.01 });
    scan(document.body, "initial");
    new MutationObserver(list => {
      if (!enabled) return;
      list.forEach(m => m.addedNodes.forEach(node => node.nodeType === 1 && node.isConnected && scan(node, "update")));
    }).observe(document.body, { childList: true, subtree: true });
    let idle;
    addEventListener("scroll", () => { clearTimeout(idle); idle = setTimeout(sweep, 400); }, { passive: true });
    document.addEventListener("focusin", e => {
      const hidden = e.target.closest?.(".m-wait");
      if (hidden) { io.unobserve(hidden); settle(hidden); }
    });
    addEventListener("beforeprint", showAll);
  }

  /* ---------- 2. Header thu gọn & parallax ---------- */
  let scrolled = false;
  let ticking = false;

  function frame() {
    ticking = false;
    if (!enabled) return;
    const y = scrollY;
    const next = scrolled ? y > 60 : y > 140;
    if (next !== scrolled) {
      scrolled = next;
      document.body.classList.toggle("m-scrolled", scrolled);
    }
    parallax(y);
  }

  function parallax(y) {
    const on = canParallax();
    $$(".hero-media img, .page-hero-media img").forEach(img => {
      const box = img.closest(".hero, .page-hero");
      if (!on) img.style.translate = "";
      else if (y < box.offsetTop + box.offsetHeight) img.style.translate = `0 ${(Math.max(0, y - 110) * 0.12).toFixed(1)}px`;
    });
    $$("[data-parallax]").forEach(box => {
      const img = box.querySelector("img");
      if (!img) return;
      if (!on) { img.style.translate = ""; return; }
      const r = box.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const k = Number(box.dataset.parallax) || 0.08;
      const limit = r.height * 0.08;
      const shift = Math.max(-limit, Math.min(limit, (r.top + r.height / 2 - innerHeight / 2) * -k));
      img.style.translate = `0 ${shift.toFixed(1)}px`;
    });
  }

  const requestFrame = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };

  /* ---------- 3. Phản hồi giỏ hàng, yêu thích, so sánh ---------- */
  const cartIcon = () => document.querySelector('.hd-act[aria-label="Giỏ hàng"] .hd-icon-wrap');

  /** Ảnh nhỏ bay từ sản phẩm vào giỏ hàng */
  function fly(source) {
    const target = cartIcon();
    if (!enabled || !source || !target) return;
    const from = source.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    if (!from.width || !to.width || from.bottom < 0 || from.top > innerHeight) return;
    const ghost = new Image();
    ghost.src = source.currentSrc || source.src;
    ghost.alt = "";
    ghost.className = "m-fly";
    Object.assign(ghost.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
    document.body.appendChild(ghost);
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const done = () => ghost.remove();
    const anim = ghost.animate([
      { translate: "0px 0px", scale: "0.9", opacity: 0.95 },
      { translate: `${dx * 0.45}px ${dy * 0.45 - 70}px`, scale: "0.5", opacity: 0.95, offset: 0.45 },
      { translate: `${dx}px ${dy}px`, scale: String(Math.min(0.5, 26 / from.width)), opacity: 0.25 }
    ], { duration: 720 * speed, easing: "cubic-bezier(.45, .05, .3, 1)" });
    anim.onfinish = anim.oncancel = done;
    setTimeout(done, 1000 * speed);
  }

  function setupFeedback() {
    const store = window.store;
    let quantities = store ? Object.fromEntries(store.getCart().map(i => [i.id, i.qty])) : {};
    let count = store ? store.getCartCount() : 0;
    let wishes = store ? store.getWishlist().length : 0;

    // Giai đoạn capture: ghi nhận nút trước khi module khác xử lý, hiệu ứng chạy sau đó
    document.addEventListener("click", e => {
      if (!enabled) return;
      const add = e.target.closest('[data-act="add"], #addButton, #buybarAdd, [data-m-add]');
      if (add && !add.disabled) {
        const source = add.closest(".pcard")?.querySelector(".pcard-img")
          || document.getElementById(add.id === "buybarAdd" ? "buybarImage" : "mainImage");
        setTimeout(() => { confirmOn(add); fly(source?.getBoundingClientRect().width ? source : add.querySelector("img")); }, 0);
      }
      const toggle = e.target.closest('[data-act="wish"], [data-act="compare"]');
      if (toggle) {
        const before = toggle.classList.contains("active");
        setTimeout(() => {
          const now = toggle.classList.contains("active");
          if (now !== before) pulse(toggle, now ? "m-pop" : "m-unpop");
        }, 0);
      }
    }, true);

    addEventListener("5sao:cart_updated", () => {
      const s = window.store;
      if (!s) return;
      const next = s.getCartCount();
      if (next !== count) {
        pulse(document.getElementById("headerCartCount"), "m-bump");
        pulse(cartIcon(), "m-swing");
      }
      count = next;
      const items = s.getCartItemsDetailed();
      const rows = $$("#miniCartBody .cart-item-row");
      items.forEach((item, i) => {
        if (!rows[i]) return;
        if (!(item.id in quantities)) pulse(rows[i], "m-new");
        else if (quantities[item.id] !== item.qty) pulse(rows[i].querySelector(".qty-num"), "m-bump");
      });
      quantities = Object.fromEntries(items.map(i => [i.id, i.qty]));
    });
    addEventListener("5sao:wishlist_updated", () => {
      const next = window.store.getWishlist().length;
      if (next !== wishes) pulse(document.getElementById("headerWishCount"), "m-bump");
      wishes = next;
    });

    const drawer = document.getElementById("miniCartDrawer");
    if (drawer) {
      let wasOpen = false;
      new MutationObserver(() => {
        const open = drawer.classList.contains("open");
        if (open && !wasOpen && enabled) {
          drawer.classList.add("m-opening");
          setTimeout(() => drawer.classList.remove("m-opening"), 900 * speed);
        }
        wasOpen = open;
      }).observe(drawer, { attributes: true, attributeFilter: ["class"] });
    }
  }

  /* ---------- 4. Accordion (details) mở và đóng mượt ---------- */
  function setupAccordion() {
    document.addEventListener("click", e => {
      const summary = e.target.closest("summary");
      const box = summary?.parentElement;
      if (!enabled || !box?.matches(".fgroup, .mnav-body details, [data-accordion] details")) return;
      e.preventDefault();
      const start = box.offsetHeight;
      const opening = !box.open || box.classList.contains("m-closing");
      box.mAnim?.cancel();
      box.classList.remove("m-closing", "m-opening");
      box.open = true;
      const full = box.offsetHeight;
      const closed = summary.offsetHeight + (box.offsetHeight - box.clientHeight);
      box.classList.add(opening ? "m-opening" : "m-closing");
      box.style.overflow = "hidden";
      const anim = box.animate(
        { height: [`${start}px`, `${opening ? full : closed}px`] },
        { duration: 320 * speed, easing: "cubic-bezier(.22, 1, .36, 1)" });
      box.mAnim = anim;
      const finish = () => {
        if (box.mAnim !== anim) return;
        box.mAnim = null;
        box.open = opening;
        box.classList.remove("m-closing", "m-opening");
        box.style.overflow = "";
      };
      anim.onfinish = finish;
      setTimeout(finish, 600 * speed);
    });
  }

  /* ---------- 5. Ảnh chính đổi bằng chuyển mờ ---------- */
  function setupGallery() {
    $$(".pd-stage > img, .lightbox-stage > img").forEach(img => {
      const snapshot = () => { const s = getComputedStyle(img); return { objectFit: s.objectFit, padding: s.padding }; };
      let look = snapshot();
      new MutationObserver(list => {
        const old = list[0].oldValue;
        if (enabled && old && old !== img.getAttribute("src")) {
          if (img.parentElement.matches(".pd-stage")) {
            $$("img.m-ghost", img.parentElement).forEach(g => g.remove());
            const ghost = new Image();
            ghost.src = old;
            ghost.alt = "";
            ghost.className = "m-ghost";
            Object.assign(ghost.style, look);
            img.after(ghost);
            setTimeout(() => ghost.remove(), 520 * speed);
          }
          pulse(img, "m-imgin", 700);
        }
        look = snapshot();
      }).observe(img, { attributes: true, attributeFilter: ["src"], attributeOldValue: true });
    });
  }

  /* ---------- 6. Số tiền đổi bằng hiệu ứng đếm ---------- */
  const NUMBER = /\d{1,3}(?:\.\d{3})+|\d+/;
  const readNumber = text => { const m = NUMBER.exec(text); return m ? Number(m[0].replace(/\./g, "")) : null; };

  /** textContent luôn là giá trị thật; số đang đếm chỉ vẽ đè bằng ::after */
  function watchNumber(el) {
    if (el.mCounter) return;
    el.mCounter = true;
    let last = el.textContent;
    let raf = 0;
    let timer = 0;
    const stop = () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      el.classList.remove("m-counting", "m-align-left");
      el.removeAttribute("data-m-num");
    };
    new MutationObserver(() => {
      const target = el.textContent;
      const shown = readNumber(el.getAttribute("data-m-num") || last);
      const goal = readNumber(target);
      last = target;
      stop();
      if (!enabled || shown === null || goal === null || shown === goal) return;
      const style = getComputedStyle(el);
      if (style.display === "block" && !/right|end/.test(style.textAlign)) el.classList.add("m-align-left");
      const duration = 520 * speed;
      const start = performance.now();
      const draw = value => el.setAttribute("data-m-num", target.replace(NUMBER, new Intl.NumberFormat("vi-VN").format(value)));
      const step = now => {
        const p = Math.min(1, Math.max(0, (now - start) / duration));
        const eased = 1 - Math.pow(1 - p, 3);
        draw(Math.round((shown + (goal - shown) * eased) / 500) * 500);
        if (p < 1) raf = requestAnimationFrame(step);
        else stop();
      };
      draw(shown);
      el.classList.add("m-counting");
      raf = requestAnimationFrame(step);
      timer = setTimeout(stop, duration + 300);
    }).observe(el, { childList: true, characterData: true, subtree: true });
  }

  /* ---------- 7. Dấu hoàn tất, thanh chuyển trang ---------- */
  function drawChecks(scope = document) {
    $$(".success-icon-wrap, .order-success-icon", scope).forEach(el => {
      el.querySelector("svg.ic-check")?.classList.add("m-check");
    });
  }

  function setupNavigation() {
    let bar = null;
    const hide = () => { bar?.remove(); bar = null; };
    const show = () => {
      if (!enabled || bar) return;
      bar = document.createElement("div");
      bar.className = "m-progress";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
      setTimeout(hide, 8000);
    };
    // Chỉ hiện thanh tiến trình; không trì hoãn và không chặn việc chuyển trang
    addEventListener("click", e => {
      const a = e.target.closest?.("a[href]");
      if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      if (a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.protocol !== location.protocol || url.host !== location.host) return;
      if (url.pathname === location.pathname && url.search === location.search) return;
      show();
    });
    addEventListener("pageshow", hide);
  }

  /* ---------- 8. Thành phần dùng lại (hoạt động cả khi tắt hiệu ứng) ---------- */
  function setupComponents() {
    document.addEventListener("click", e => {
      const slide = e.target.closest("[data-slide]");
      if (slide) {
        const box = slide.closest("[data-carousel]");
        const slides = $$(".m-slide", box);
        const now = slides.findIndex(s => s.classList.contains("is-active"));
        const to = slide.dataset.slide;
        const next = /^[+-]/.test(to) ? (now + Number(to) + slides.length) % slides.length : Number(to);
        slides.forEach((s, i) => s.classList.toggle("is-active", i === next));
        $$("[data-slide]:not([data-slide^='+']):not([data-slide^='-'])", box).forEach(d => d.setAttribute("aria-current", String(Number(d.dataset.slide) === next)));
      }
      const go = e.target.closest("[data-step-go]");
      if (go) {
        const box = go.closest("[data-stepper]");
        const panes = $$("[data-pane]", box);
        const next = Number(go.dataset.stepGo);
        const now = panes.findIndex(p => !p.hidden);
        panes.forEach((p, i) => { p.classList.toggle("m-back", next < now); p.hidden = i !== next; });
        $$("[data-step-label]", box).forEach((l, i) => l.setAttribute("aria-current", String(i === next)));
        box.querySelector(".m-track")?.style.setProperty("--m-p", String((next + 1) / panes.length));
      }
    });
  }

  /* ---------- Nhãn xem thử trên website thật ---------- */
  function previewPill() {
    let on = false;
    try { on = sessionStorage.getItem("5sao_motion_preview") === "1"; } catch (e) { /* trình duyệt chặn lưu trữ */ }
    if (!on || document.body.dataset.motionDemo !== undefined) return;
    const base = location.pathname.includes("/pages/") ? "" : "pages/";
    const pill = document.createElement("div");
    pill.className = "m-pill";
    pill.setAttribute("data-motion-skip", "");
    pill.innerHTML = `<span>Đang xem thử hiệu ứng · <a href="${base}motion-demo.html">Trang demo</a></span><button type="button">Tắt</button>`;
    pill.querySelector("button").addEventListener("click", () => {
      try { sessionStorage.removeItem("5sao_motion_preview"); } catch (e) { /* bỏ qua */ }
      const url = new URL(location.href);
      url.searchParams.delete("motion");
      location.replace(url.href);
    });
    document.body.appendChild(pill);
  }

  /* ---------- Điều khiển ---------- */
  function disable() {
    enabled = false;
    showAll();
    root.classList.remove("motion", "m-return");
    document.body?.classList.remove("m-scrolled");
    scrolled = false;
    $$(".m-fly, .m-ghost, .m-progress").forEach(el => el.remove());
    $$(".m-counting").forEach(el => el.classList.remove("m-counting", "m-align-left"));
    $$(".hero-media img, .page-hero-media img, [data-parallax] img").forEach(img => { img.style.translate = ""; });
  }

  function enable() {
    if (!supported || reduce.matches) return false;
    enabled = true;
    root.classList.add("motion");
    requestFrame();
    return true;
  }

  const Motion = {
    get enabled() { return enabled; },
    get supported() { return supported; },
    enable,
    disable,
    setSpeed(k) { speed = k; root.style.setProperty("--m-k", k); },
    /** Chạy lại hiệu ứng hiện dần trong một khối */
    replay(scope) {
      if (!enabled) return;
      Object.entries(REVEAL).forEach(([, sel]) => $$(sel, scope).forEach(el => { io.unobserve(el); settle(el); el.mSeen = false; }));
      void scope.offsetWidth;
      scan(scope, "replay");
    },
    loading(button, on) { button?.classList.toggle("m-loading", on); button?.setAttribute("aria-busy", String(on)); },
    done: confirmOn,
    fly,
    watchNumber,
    drawChecks
  };
  window.Motion = Motion;

  function init() {
    try {
      setupComponents();
      if (!supported) return;
      setupReveal();
      setupFeedback();
      setupAccordion();
      setupGallery();
      setupNavigation();
      $$(COUNTERS).forEach(watchNumber);
      if (enabled) drawChecks();
      addEventListener("scroll", requestFrame, { passive: true });
      addEventListener("resize", requestFrame, { passive: true });
      reduce.addEventListener?.("change", () => (reduce.matches ? disable() : enable()));
      requestFrame();
      previewPill();
    } catch (error) {
      // Lỗi hiệu ứng không được làm ảnh hưởng nội dung: tắt toàn bộ chuyển động
      console.warn("Motion đã tắt do lỗi:", error);
      disable();
    }
  }

  // Bật lớp .motion ngay để hiệu ứng mở đầu bằng CSS không bị nháy
  enable();
  if (enabled && performance.getEntriesByType("navigation")[0]?.type === "back_forward") root.classList.add("m-return");

  // Sự kiện trên window chạy sau các trình nghe DOMContentLoaded của trang (nội dung đã dựng xong)
  if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", init);
  else if (document.readyState === "complete") init();
  else window.addEventListener("load", init);
})();
