/**
 * booking.js — NGUỒN DUY NHẤT quản lý lịch hẹn dịch vụ.
 * Trang đặt lịch ghi, trang thành công và trang tài khoản đọc qua module này.
 *
 * Cấu trúc một lịch hẹn (schema 2):
 * { schema, code, status, createdAt,
 *   service: {id, name}, vehicle: {label, year, make, model, trim, engine, fuel},
 *   branch: {id, name, address}, date: "yyyy-mm-dd", time,
 *   customer: {name, phone, note}, oil: {id, name, liters} | null,
 *   pricing: {oil, materials, labor, discount, total, estimated} }
 */
const Booking = {
  KEY: "5sao_service_bookings",
  LEGACY_KEY: "5sao_bookings", // khóa cũ của trang đặt lịch trước khi thống nhất

  /** Ngày địa phương dạng yyyy-mm-dd (không dùng UTC để tránh lệch ngày) */
  isoDate(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  },

  formatDate(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
    return m ? `${m[3]}/${m[2]}/${m[1]}` : iso || "—";
  },

  vehicleSnapshot(v) {
    if (!v) return { label: "Chưa rõ xe" };
    if (typeof v === "string") return { label: v };
    const label = [v.make, v.model, v.year].filter(Boolean).join(" ") + (v.trim ? ` (${v.trim})` : "");
    return { label, year: v.year, make: v.make, model: v.model, trim: v.trim || null, engine: v.engine || null, fuel: v.fuel || null };
  },

  /** Đưa mọi định dạng cũ về schema 2 */
  normalize(r) {
    if (!r || r.schema === 2) return r || null;
    const money = x => (typeof x === "number" ? x : parseInt(String(x ?? "").replace(/\D/g, ""), 10) || 0);
    const services = window.SERVICES_DATA || [];
    const serviceName = r.serviceName || (typeof r.service === "string" ? r.service : r.service?.name) || "Dịch vụ";
    const serviceId = r.serviceId || services.find(s => s.name === serviceName)?.id || null;
    const branchName = typeof r.branch === "string" ? r.branch : r.branch?.name || "";
    const dmy = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(r.date || "");
    const oilName = r.oilOption || r.oil || null;
    const total = money(r.totalPrice ?? r.totalCost ?? r.estimatedCost);
    return {
      schema: 2,
      code: r.code || r.bookingCode || r.id,
      status: r.status || "Đã xác nhận lịch hẹn",
      createdAt: r.createdAt || null,
      service: { id: serviceId, name: serviceName },
      vehicle: this.vehicleSnapshot(r.vehicle),
      branch: { id: r.branchId || null, name: branchName, address: "" },
      date: dmy ? `${dmy[3]}-${dmy[2]}-${dmy[1]}` : r.date || "",
      time: r.time || "",
      customer: { name: r.customerName || r.customer?.name || "", phone: r.customerPhone || r.customer?.phone || "", note: r.note || r.customer?.note || "" },
      oil: oilName ? { id: null, name: oilName, liters: null } : null,
      pricing: { oil: money(r.oilPrice), materials: 0, labor: money(r.laborCost), discount: 0, total, estimated: false }
    };
  },

  /** Seed dữ liệu mẫu và gộp lịch hẹn nằm ở khóa cũ (không làm mất lịch đã đặt) */
  init() {
    if (!Storage.has(this.KEY)) {
      Storage.write(this.KEY, [this.normalize({
        bookingCode: "BK-5S-8821", date: "02/12/2026", time: "09:30", serviceId: "dv-01",
        serviceName: "Thay dầu động cơ nhanh", vehicle: "Kia K3 2016 (2.0 AT Premium)",
        oilOption: "Castrol MAGNATEC 5W-30", oilPrice: 1250000, laborCost: 0, totalPrice: 1250000,
        branch: "Gara 5 Sao - Long Biên (Hà Nội)", customerName: "Anh Nguyễn Minh Đức",
        customerPhone: "0912 345 678", status: "Đã xác nhận lịch hẹn"
      })]);
    }
    const legacy = Storage.read(this.LEGACY_KEY, null);
    if (legacy === null) return;
    const list = this.all();
    (Array.isArray(legacy) ? legacy : []).forEach(raw => {
      const item = this.normalize(raw);
      if (item && item.code && !list.some(b => b.code === item.code)) list.unshift(item);
    });
    Storage.write(this.KEY, list);
    Storage.remove(this.LEGACY_KEY);
  },

  /** Toàn bộ lịch hẹn, mới đặt xếp trước */
  all() {
    return Storage.read(this.KEY, []).map(r => this.normalize(r)).filter(Boolean);
  },

  get(code) {
    return this.all().find(b => b.code === code) || null;
  },

  newCode(list) {
    let code;
    do {
      code = "BK-5S-" + String(Math.floor(Math.random() * 1000000)).padStart(6, "0");
    } while (list.some(b => b.code === code));
    return code;
  },

  validate(input) {
    const errors = [];
    const phone = String(input.customer?.phone || "").replace(/[\s.\-]/g, "");
    if (!input.service?.id) errors.push("Vui lòng chọn dịch vụ.");
    if (!input.vehicle?.make || !input.vehicle?.model) errors.push("Vui lòng chọn xe.");
    if (!input.branch?.name) errors.push("Vui lòng chọn chi nhánh.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date || "")) errors.push("Vui lòng chọn ngày hẹn.");
    else if (input.date < this.isoDate()) errors.push("Ngày hẹn không được ở trong quá khứ.");
    if (!input.time) errors.push("Vui lòng chọn khung giờ.");
    if (!input.customer?.name?.trim()) errors.push("Vui lòng nhập họ và tên.");
    if (!/^(0|\+84)\d{9,10}$/.test(phone)) errors.push("Số điện thoại chưa đúng định dạng.");
    return errors;
  },

  /** Tạo lịch hẹn. Gửi lặp cùng nội dung sẽ trả về lịch đã có, không tạo bản trùng. */
  create(input) {
    const errors = this.validate(input);
    if (errors.length) return { ok: false, errors };

    const list = this.all();
    const vehicle = this.vehicleSnapshot(input.vehicle);
    const digits = s => String(s || "").replace(/\D/g, "");
    const existing = list.find(b =>
      b.service.id === input.service.id && b.date === input.date && b.time === input.time &&
      digits(b.customer.phone) === digits(input.customer.phone) && b.vehicle.label === vehicle.label);
    if (existing) return { ok: true, booking: existing, duplicate: true };

    const booking = {
      schema: 2,
      code: this.newCode(list),
      status: "Đã ghi nhận, chờ xưởng xác nhận",
      createdAt: new Date().toISOString(),
      service: { id: input.service.id, name: input.service.name },
      vehicle,
      branch: { id: input.branch.id, name: input.branch.name, address: input.branch.address || "" },
      date: input.date,
      time: input.time,
      customer: { name: input.customer.name.trim(), phone: input.customer.phone.trim(), note: (input.customer.note || "").trim() },
      oil: input.oil || null,
      pricing: input.pricing
    };
    list.unshift(booking);
    Storage.write(this.KEY, list);
    window.dispatchEvent(new CustomEvent("5sao:booking_updated"));
    return { ok: true, booking, duplicate: false };
  }
};

Object.assign(AppStore.prototype, {
  getBookings() { return Booking.all(); },
  createBooking(data) { return Booking.create(data); }
});

window.Booking = Booking;
