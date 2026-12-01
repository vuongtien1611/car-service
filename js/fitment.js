/**
 * fitment.js — kiểm tra tương thích xe.
 *
 * Nguyên tắc:
 *  - Chỉ "fit" khi hãng, dòng, năm và mọi điều kiện sản phẩm yêu cầu (động cơ,
 *    nhiên liệu, cỡ lốp, mã ắc quy, mã bugi) đều khớp.
 *  - Thiếu dữ liệu (ở sản phẩm hoặc ở xe) => "unverified", không tự kết luận.
 *  - Có điều kiện trái ngược => "nofit".
 */
const Fitment = {
  LABELS: {
    fit: "Phù hợp với xe của bạn",
    universal: "Dùng chung nhiều dòng xe",
    unverified: "Chưa xác minh khả năng tương thích",
    nofit: "Không phù hợp với xe của bạn"
  },

  norm(s) {
    return String(s ?? "").trim().toLowerCase();
  },

  /** "2.0L Nu MPI" -> "2.0" ; "1.25L Kappa" -> "1.25" */
  displacement(engine) {
    const m = /(\d\.\d{1,2})\s*[LD]?/i.exec(engine || "");
    return m ? m[1] : null;
  },

  /** Thông số kỹ thuật lấy từ dữ liệu phiên bản; không có phiên bản thì coi là chưa biết */
  resolve(vehicle) {
    if (!vehicle) return null;
    const make = (window.VEHICLE_DATA || []).find(v => v.make === vehicle.make);
    const model = make?.models.find(m => m.name === vehicle.model);
    const trim = model?.trims?.find(t => t.name === vehicle.trim) || null;
    return {
      make: vehicle.make || null,
      model: vehicle.model || null,
      year: parseInt(vehicle.year, 10) || null,
      yearKnown: !model || model.years.includes(parseInt(vehicle.year, 10)),
      trim: trim ? trim.name : null,
      engine: trim ? trim.engine : null,
      fuel: trim ? trim.fuel : vehicle.fuel || null,
      tireSize: trim?.tireSize || null,
      battery: trim?.battery || null,
      sparkPlug: trim?.sparkPlug || null,
      oilCapacity: trim?.oilCapacity || null
    };
  },

  vehicleName(v) {
    return v && v.make ? `${v.make} ${v.model} ${v.year}` : "xe của bạn";
  },

  result(status, reason, checks = []) {
    return {
      status,
      reason,
      checks,
      label: this.LABELS[status],
      fits: status === "fit" || status === "universal", // tương thích API cũ
      isUniversal: status === "universal"
    };
  },

  check(product, vehicle) {
    const f = product?.fitment;
    if (!product || !f) return this.result("unverified", "Sản phẩm chưa có dữ liệu tương thích.");
    if (f.type === "universal") return this.result("universal", "Sản phẩm không phụ thuộc đời xe, động cơ.");

    const car = this.resolve(vehicle);
    if (!car || !car.make || !car.model || !car.year) {
      return this.result("unverified", "Hãy chọn đủ hãng, dòng và năm sản xuất của xe.");
    }
    const name = this.vehicleName(car);
    const electric = this.norm(car.fuel) === "điện";
    if (f.noElectric && electric) return this.result("nofit", `${name} chạy điện, không dùng loại sản phẩm này.`);
    if (f.fuels && f.fuelStrict && car.fuel && !f.fuels.includes(car.fuel)) {
      return this.result("nofit", `Sản phẩm chỉ dành cho máy ${f.fuels.join(", ")}; xe của bạn dùng ${car.fuel}.`);
    }

    const rules = (f.rules || []).filter(r => this.norm(r.make) === this.norm(car.make) && this.norm(r.model) === this.norm(car.model));
    if (!rules.length) {
      if (f.tireSize && car.tireSize === f.tireSize) {
        return this.result("unverified", `Cùng cỡ lốp ${f.tireSize} nhưng ${car.make} ${car.model} chưa có trong danh sách tương thích.`, [
          { label: "Dòng xe", need: "Theo danh sách", have: `${car.make} ${car.model}`, state: "unknown" },
          { label: "Cỡ lốp", need: f.tireSize, have: car.tireSize, state: "ok" }
        ]);
      }
      return this.result("nofit", `${car.make} ${car.model} không có trong danh sách xe tương thích.`, [
        { label: "Dòng xe", need: "Theo danh sách", have: `${car.make} ${car.model}`, state: "no" }
      ]);
    }

    // Đánh giá từng dòng quy tắc của đúng hãng + dòng xe, lấy kết quả tốt nhất
    const rank = { nofit: 0, unverified: 1, fit: 2 };
    let best = null;
    rules.forEach(rule => {
      const checks = [{ label: "Hãng & dòng xe", need: `${rule.make} ${rule.model}`, have: `${car.make} ${car.model}`, state: "ok" }];
      const add = (label, need, have, state) => checks.push({ label, need, have: have ?? "Chưa chọn", state });

      if (!rule.years) add("Năm sản xuất", "Chưa khai báo", car.year, "unknown");
      else {
        const inRange = car.year >= rule.years[0] && car.year <= rule.years[1];
        add("Năm sản xuất", `${rule.years[0]} – ${rule.years[1]}`, car.year, !inRange ? "no" : car.yearKnown ? "ok" : "unknown");
      }

      if (rule.engines) {
        const d = this.displacement(car.engine);
        add("Động cơ", rule.engines.map(e => e + "L").join(" / "), car.engine, !d ? "unknown" : rule.engines.includes(d) ? "ok" : "no");
      }

      const fuels = rule.fuels || f.fuels;
      if (fuels) {
        const match = car.fuel && fuels.includes(car.fuel);
        // Quy tắc ghi rõ nhiên liệu mà xe khác => loại; chỉ có yêu cầu chung => cần xác minh
        const strict = !!rule.fuels || f.fuelStrict;
        add("Nhiên liệu", fuels.join(" / "), car.fuel, !car.fuel ? "unknown" : match ? "ok" : strict ? "no" : "unknown");
      }

      if (f.tireSize) add("Cỡ lốp", f.tireSize, car.tireSize, !car.tireSize ? "unknown" : car.tireSize === f.tireSize ? "ok" : "no");
      if (f.battery) add("Mã ắc quy", f.battery, car.battery, car.battery === f.battery ? "ok" : "unknown");
      if (f.sparkPlug) add("Mã bugi theo xe", f.sparkPlug, car.sparkPlug, !car.sparkPlug ? "unknown" : car.sparkPlug === f.sparkPlug ? "ok" : "no");

      const status = checks.some(c => c.state === "no") ? "nofit" : checks.some(c => c.state === "unknown") ? "unverified" : "fit";
      if (!best || rank[status] > rank[best.status]) best = { status, checks };
    });

    const list = state => best.checks.filter(c => c.state === state).map(c => c.label.toLowerCase()).join(", ");
    const reason = best.status === "fit"
      ? `Đã khớp ${best.checks.map(c => c.label.toLowerCase()).join(", ")} với ${name}.`
      : best.status === "nofit"
        ? `Không khớp ${list("no")} với ${name}.`
        : `Cần xác minh thêm ${list("unknown")} trước khi lắp cho ${name}.`;
    return this.result(best.status, reason, best.checks);
  },

  /** Sản phẩm dùng được chắc chắn cho xe: đã khớp hoặc dùng chung */
  isCompatible(product, vehicle) {
    return this.check(product, vehicle).fits;
  }
};

window.Fitment = Fitment;
