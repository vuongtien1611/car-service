/**
 * pricing.js — NGUỒN DUY NHẤT cho giá dịch vụ và ưu đãi.
 * Công thức dùng ở mọi trang:  Tiền dầu + Vật tư + Tiền công − Ưu đãi = Tổng chi phí
 *
 * Giá công niêm yết và giá công sau ưu đãi nằm trong data/services.js
 * (laborCost, laborDiscounted). Giá dầu theo can nằm trong oilOptions.
 */
const PRICING_CONFIG = {
  // Đổi active thành false để tắt ưu đãi công trên TOÀN BỘ website
  onlineLaborDiscount: { active: true, name: "Ưu đãi đặt lịch trực tuyến" },
  // Sản phẩm catalog tương ứng với từng lựa chọn dầu (dùng cho ảnh minh họa)
  oilProducts: { "oil-castrol": "sp-01", "oil-mobil": "sp-07", "oil-shell": "sp-08" }
};

const Pricing = {
  config: PRICING_CONFIG,

  money(n) {
    return new Intl.NumberFormat("vi-VN").format(n) + " đ";
  },

  isPromoActive() {
    return !!PRICING_CONFIG.onlineLaborDiscount.active;
  },

  service(id) {
    return (window.SERVICES_DATA || []).find(s => s.id === id) || null;
  },

  /** Tiền công: niêm yết, ưu đãi, thực trả */
  labor(serviceId) {
    const s = this.service(serviceId);
    const list = s?.laborCost || 0;
    const discount = s && this.isPromoActive() ? Math.max(0, list - (s.laborDiscounted ?? list)) : 0;
    return { list, discount, net: list - discount };
  },

  laborLabel(serviceId) {
    const { list, net } = this.labor(serviceId);
    if (net === 0 && list > 0) return "Miễn phí công khi đặt online";
    return `Công ${this.money(net)}`;
  },

  /** Tiền dầu theo định mức của xe; chưa biết định mức thì tạm tính 1 can */
  oil(oilId, vehicle) {
    const options = this.service("dv-01")?.oilOptions || [];
    const oil = options.find(o => o.id === oilId) || options[0];
    if (!oil) return null;
    const capacity = window.Fitment ? window.Fitment.resolve(vehicle)?.oilCapacity : vehicle?.oilCapacity;
    const known = !!capacity;
    const liters = known ? capacity : oil.canSize;
    return {
      id: oil.id,
      name: oil.name,
      liters,
      capacityKnown: known,
      cost: Math.round((liters / oil.canSize) * oil.canPrice)
    };
  },

  /** Báo giá đầy đủ cho một dịch vụ */
  quote({ serviceId, oilId, vehicle, materials = 0 }) {
    const service = this.service(serviceId) || this.service("dv-01");
    const oil = service.isOilService ? this.oil(oilId, vehicle) : null;
    const labor = this.labor(service.id);
    const oilCost = oil ? oil.cost : 0;
    return {
      service,
      oil,
      pricing: {
        oil: oilCost,
        materials,
        labor: labor.list,
        discount: labor.discount,
        total: oilCost + materials + labor.list - labor.discount,
        estimated: !!oil && !oil.capacityKnown
      }
    };
  },

  /** Gắn giá/ưu đãi vào các phần tử tĩnh: data-price="loại:mã-dịch-vụ" */
  apply(root = document) {
    root.querySelectorAll("[data-price]").forEach(el => {
      const [type, id] = el.dataset.price.split(":");
      const l = this.labor(id);
      if (type === "labor-big") el.innerHTML = `${new Intl.NumberFormat("vi-VN").format(l.net)}<small>đ</small>`;
      else if (type === "net") el.textContent = this.money(l.net);
      else if (type === "list") {
        el.textContent = this.money(l.list);
        el.hidden = l.discount === 0;
      } else if (type === "label") el.textContent = this.laborLabel(id);
    });
    root.querySelectorAll("[data-promo]").forEach(el => { el.hidden = (el.dataset.promo === "on") !== this.isPromoActive(); });
  }
};

window.Pricing = Pricing;
