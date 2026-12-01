/**
 * garage.js — xe đang chọn & My Garage.
 */
const DEFAULT_VEHICLE = {
  year: 2016,
  make: "Kia",
  model: "K3",
  trim: "2.0 AT Premium",
  engine: "2.0L Nu MPI",
  fuel: "Xăng",
  oilCapacity: 4.0,
  tireSize: "205/55R16",
  battery: "DIN60L",
  sparkPlug: "IK20"
};

const SAMPLE_GARAGE = [
  DEFAULT_VEHICLE,
  {
    year: 2021,
    make: "Hyundai",
    model: "Tucson",
    trim: "2.0 AT Xăng Đặc Biệt",
    engine: "2.0L Smartstream G",
    fuel: "Xăng",
    oilCapacity: 4.2,
    tireSize: "225/55R18",
    battery: "DIN65L",
    sparkPlug: "IK20"
  }
];

const sameVehicle = (a, b) =>
  !!a && !!b && a.make === b.make && a.model === b.model && Number(a.year) === Number(b.year) && (a.trim || null) === (b.trim || null);

Object.assign(AppStore.prototype, {
  getCurrentVehicle() {
    return Storage.read(STORAGE_KEYS.CURRENT_VEHICLE, DEFAULT_VEHICLE);
  },

  setCurrentVehicle(vehicle) {
    Storage.write(STORAGE_KEYS.CURRENT_VEHICLE, vehicle);
    this.addToGarage(vehicle);
    window.dispatchEvent(new CustomEvent("5sao:vehicle_changed", { detail: vehicle }));
  },

  getGarage() {
    return Storage.read(STORAGE_KEYS.GARAGE, []);
  },

  addToGarage(vehicle) {
    const garage = this.getGarage();
    if (!garage.some(v => sameVehicle(v, vehicle))) {
      garage.unshift(vehicle);
      Storage.write(STORAGE_KEYS.GARAGE, garage);
    }
  },

  removeFromGarage(index) {
    const garage = this.getGarage();
    if (index >= 0 && index < garage.length) {
      garage.splice(index, 1);
      Storage.write(STORAGE_KEYS.GARAGE, garage);
    }
  }
});

window.sameVehicle = sameVehicle;
