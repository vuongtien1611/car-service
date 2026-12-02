/**
 * vehicle-selector.js — bộ chọn xe dùng chung (modal trên header, widget trang chủ, form Garage).
 * Thông số kỹ thuật chỉ lấy từ phiên bản người dùng chọn; không chọn phiên bản thì để trống.
 */
const VehicleSelector = {
  el(prefix, name) {
    return document.getElementById(`${prefix}${name}Select`);
  },

  findModel(make, model) {
    return (window.VEHICLE_DATA || []).find(v => v.make === make)?.models.find(m => m.name === model) || null;
  },

  options(placeholder, list) {
    return `<option value="">${placeholder}</option>` + list.map(([value, label]) => `<option value="${value}">${label}</option>`).join("");
  },

  initInlineSelector(prefix = "hero") {
    const yearEl = this.el(prefix, "Year");
    const makeEl = this.el(prefix, "Make");
    const modelEl = this.el(prefix, "Model");
    const trimEl = this.el(prefix, "Trim");
    const fuelEl = this.el(prefix, "Fuel");
    if (!yearEl || !makeEl || !modelEl) return;

    const years = [];
    for (let y = 2024; y >= 2013; y--) years.push([y, y]);
    yearEl.innerHTML = this.options("Chọn năm", years);
    makeEl.innerHTML = this.options("Chọn hãng", (window.VEHICLE_DATA || []).map(v => [v.make, v.make]));
    modelEl.innerHTML = this.options("Chọn dòng", []);
    if (trimEl) trimEl.innerHTML = this.options("Chọn phiên bản", []);

    const current = window.store?.getCurrentVehicle();
    if (current) {
      yearEl.value = current.year;
      makeEl.value = current.make;
      this.populateModels(prefix, current.make, current.year);
      modelEl.value = current.model;
      if (trimEl) {
        this.populateTrims(prefix, current.make, current.model);
        trimEl.value = current.trim || "";
      }
      if (fuelEl) fuelEl.value = current.fuel || "Xăng";
    }

    yearEl.onchange = () => {
      if (!makeEl.value) return;
      const model = modelEl.value;
      this.populateModels(prefix, makeEl.value, yearEl.value);
      modelEl.value = model;
      if (modelEl.value && trimEl) this.populateTrims(prefix, makeEl.value, modelEl.value);
    };
    makeEl.onchange = () => this.populateModels(prefix, makeEl.value, yearEl.value);
    modelEl.onchange = () => this.populateTrims(prefix, makeEl.value, modelEl.value);
  },

  populateModels(prefix, make, year) {
    const modelEl = this.el(prefix, "Model");
    const trimEl = this.el(prefix, "Trim");
    if (!modelEl) return;
    let models = (window.VEHICLE_DATA || []).find(v => v.make === make)?.models || [];
    if (year) models = models.filter(m => m.years.includes(parseInt(year, 10)));
    modelEl.innerHTML = this.options("Chọn dòng", models.map(m => [m.name, m.name]));
    if (trimEl) trimEl.innerHTML = this.options("Chọn phiên bản", []);
  },

  populateTrims(prefix, make, model) {
    const trimEl = this.el(prefix, "Trim");
    const fuelEl = this.el(prefix, "Fuel");
    if (!trimEl) return;
    const trims = this.findModel(make, model)?.trims || [];
    trimEl.innerHTML = this.options("Chọn phiên bản", trims.map(t => [t.name, `${t.name} (${t.engine})`]));
    trimEl.onchange = () => {
      const trim = trims.find(t => t.name === trimEl.value);
      if (trim && fuelEl) fuelEl.value = trim.fuel;
    };
  },

  /** Tạo đối tượng xe từ lựa chọn trên form; trả về null nếu thiếu năm/hãng/dòng */
  readVehicle(prefix) {
    const val = name => this.el(prefix, name)?.value || "";
    const year = parseInt(val("Year"), 10);
    const make = val("Make");
    const model = val("Model");
    if (!year || !make || !model) return null;
    const trim = this.findModel(make, model)?.trims?.find(t => t.name === val("Trim")) || null;
    return {
      year,
      make,
      model,
      trim: trim?.name || null,
      engine: trim?.engine || null,
      fuel: trim?.fuel || val("Fuel") || null,
      oilCapacity: trim?.oilCapacity || null,
      tireSize: trim?.tireSize || null,
      battery: trim?.battery || null,
      sparkPlug: trim?.sparkPlug || null
    };
  },

  initModal() {
    this.initInlineSelector("modal");
  },

  applyModalVehicle() {
    const vehicle = this.readVehicle("modal");
    if (!vehicle) {
      alert("Vui lòng chọn đầy đủ Năm, Hãng và Dòng xe!");
      return;
    }
    const goToParts = document.getElementById("vehicleModal")?.dataset.navigate === "1";
    window.store.setCurrentVehicle(vehicle);
    UI.closeVehicleModal();
    if (goToParts) {
      window.location.href = `${UI.getBasePath()}pages/products.html?fitment=current`;
      return;
    }
    UI.showToast(`Đã chọn xe: ${vehicle.make} ${vehicle.model} ${vehicle.year}`);
  },

  applyHeroVehicle() {
    const vehicle = this.readVehicle("hero");
    if (!vehicle) {
      alert("Vui lòng chọn đầy đủ Năm, Hãng xe và Dòng xe!");
      return;
    }
    window.store.setCurrentVehicle(vehicle);
    window.location.href = `${UI.getBasePath()}pages/products.html?fitment=current`;
  },

  checkFitment(product, vehicle) {
    return window.Fitment.check(product, vehicle);
  }
};

window.VehicleSelector = VehicleSelector;
