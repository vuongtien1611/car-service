/**
 * DỮ LIỆU XE LƯU HÀNH TẠI VIỆT NAM (2013 - 2024+)
 * 5 SAO CAR SERVICE - FITMENT DATABASE
 */
const VEHICLE_DATA = [
  {
    make: "Kia",
    models: [
      {
        name: "K3",
        years: [2013, 2014, 2015, 2016, 2017, 2018, 2021, 2022, 2023, 2024],
        trims: [
          {
            name: "2.0 AT Premium",
            engine: "2.0L Nu MPI",
            fuel: "Xăng",
            oilCapacity: 4.0, // Định mức lít dầu
            tireSize: "205/55R16",
            battery: "DIN60L",
            sparkPlug: "IK20"
          },
          {
            name: "1.6 AT Luxury",
            engine: "1.6L Gamma MPI",
            fuel: "Xăng",
            oilCapacity: 3.6,
            tireSize: "205/55R16",
            battery: "DIN60L",
            sparkPlug: "IK16"
          },
          {
            name: "1.6 MT Standard",
            engine: "1.6L Gamma MPI",
            fuel: "Xăng",
            oilCapacity: 3.6,
            tireSize: "205/55R16",
            battery: "DIN60L",
            sparkPlug: "IK16"
          },
          {
            name: "1.6 Turbo GT",
            engine: "1.6L T-GDi",
            fuel: "Xăng",
            oilCapacity: 4.2,
            tireSize: "225/45R17",
            battery: "DIN65L",
            sparkPlug: "IK22"
          }
        ]
      },
      {
        name: "Cerato",
        years: [2016, 2017, 2018, 2019, 2020, 2021],
        trims: [
          {
            name: "2.0 AT Premium",
            engine: "2.0L Nu MPI",
            fuel: "Xăng",
            oilCapacity: 4.0,
            tireSize: "225/45R17",
            battery: "DIN60L",
            sparkPlug: "IK20"
          },
          {
            name: "1.6 AT Deluxe",
            engine: "1.6L Gamma",
            fuel: "Xăng",
            oilCapacity: 3.6,
            tireSize: "205/55R16",
            battery: "DIN60L",
            sparkPlug: "IK16"
          }
        ]
      },
      {
        name: "Seltos",
        years: [2020, 2021, 2022, 2023, 2024],
        trims: [
          {
            name: "1.4 Turbo Premium",
            engine: "1.4L Kappa T-GDi",
            fuel: "Xăng",
            oilCapacity: 4.2,
            tireSize: "215/60R17",
            battery: "DIN60L",
            sparkPlug: "IK20"
          },
          {
            name: "1.6 AT Luxury",
            engine: "1.6L Gamma",
            fuel: "Xăng",
            oilCapacity: 3.6,
            tireSize: "215/60R17",
            battery: "DIN60L",
            sparkPlug: "IK16"
          }
        ]
      },
      {
        name: "Carnival",
        years: [2021, 2022, 2023, 2024],
        trims: [
          {
            name: "2.2D Signature",
            engine: "2.2L Smartstream D",
            fuel: "Dầu (Diesel)",
            oilCapacity: 6.5,
            tireSize: "235/55R19",
            battery: "DIN80L",
            sparkPlug: "None"
          },
          {
            name: "3.5G Signature",
            engine: "3.5L Smartstream G",
            fuel: "Xăng",
            oilCapacity: 5.7,
            tireSize: "235/55R19",
            battery: "DIN80L",
            sparkPlug: "IK20"
          }
        ]
      },
      {
        name: "Morning",
        years: [2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
        trims: [
          {
            name: "1.25 AT",
            engine: "1.25L Kappa",
            fuel: "Xăng",
            oilCapacity: 3.0,
            tireSize: "175/50R15",
            battery: "35B19L",
            sparkPlug: "IK16"
          }
        ]
      }
    ]
  },
  {
    make: "Hyundai",
    models: [
      {
        name: "Accent",
        years: [2018, 2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          {
            name: "1.4 AT Đặc Biệt",
            engine: "1.4L Kappa MPI",
            fuel: "Xăng",
            oilCapacity: 3.5,
            tireSize: "195/55R16",
            battery: "DIN55L",
            sparkPlug: "IK16"
          },
          {
            name: "1.4 MT Tiêu Chuẩn",
            engine: "1.4L Kappa MPI",
            fuel: "Xăng",
            oilCapacity: 3.5,
            tireSize: "185/65R15",
            battery: "DIN55L",
            sparkPlug: "IK16"
          }
        ]
      },
      {
        name: "Tucson",
        years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          {
            name: "2.0 AT Xăng Đặc Biệt",
            engine: "2.0L Smartstream G",
            fuel: "Xăng",
            oilCapacity: 4.2,
            tireSize: "225/55R18",
            battery: "DIN65L",
            sparkPlug: "IK20"
          },
          {
            name: "2.0 AT Dầu Đặc Biệt",
            engine: "2.0L Smartstream D",
            fuel: "Dầu (Diesel)",
            oilCapacity: 6.2,
            tireSize: "225/55R18",
            battery: "DIN80L",
            sparkPlug: "None"
          },
          {
            name: "1.6 T-GDi Turbo",
            engine: "1.6L Smartstream Turbo",
            fuel: "Xăng",
            oilCapacity: 4.5,
            tireSize: "235/55R19",
            battery: "DIN70L",
            sparkPlug: "IK22"
          }
        ]
      },
      {
        name: "Santa Fe",
        years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          {
            name: "2.2 Dầu Cao Cấp",
            engine: "2.2L Smartstream D",
            fuel: "Dầu (Diesel)",
            oilCapacity: 6.5,
            tireSize: "235/55R19",
            battery: "DIN90L",
            sparkPlug: "None"
          },
          {
            name: "2.5 Xăng Cao Cấp",
            engine: "2.5L Smartstream G",
            fuel: "Xăng",
            oilCapacity: 5.2,
            tireSize: "235/55R19",
            battery: "DIN75L",
            sparkPlug: "IK20"
          }
        ]
      },
      {
        name: "Grand i10",
        years: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
        trims: [
          {
            name: "1.2 AT Hatchback",
            engine: "1.2L Kappa",
            fuel: "Xăng",
            oilCapacity: 3.2,
            tireSize: "165/65R14",
            battery: "35B19L",
            sparkPlug: "IK16"
          }
        ]
      }
    ]
  },
  {
    make: "Toyota",
    models: [
      {
        name: "Vios",
        years: [2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          {
            name: "1.5G CVT",
            engine: "1.5L 2NR-FE Dual VVT-i",
            fuel: "Xăng",
            oilCapacity: 3.3,
            tireSize: "185/60R15",
            battery: "46B24L",
            sparkPlug: "IK16"
          },
          {
            name: "1.5E CVT",
            engine: "1.5L 2NR-FE",
            fuel: "Xăng",
            oilCapacity: 3.3,
            tireSize: "185/60R15",
            battery: "46B24L",
            sparkPlug: "IK16"
          }
        ]
      },
      {
        name: "Corolla Cross",
        years: [2020, 2021, 2022, 2023, 2024],
        trims: [
          {
            name: "1.8V",
            engine: "1.8L 2ZR-FE",
            fuel: "Xăng",
            oilCapacity: 4.2,
            tireSize: "225/50R18",
            battery: "DIN55L",
            sparkPlug: "IK20"
          },
          {
            name: "1.8HV Hybrid",
            engine: "1.8L Hybrid",
            fuel: "Xăng",
            oilCapacity: 4.0,
            tireSize: "225/50R18",
            battery: "DIN55L",
            sparkPlug: "IK16"
          }
        ]
      },
      {
        name: "Fortuner",
        years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          {
            name: "2.4 AT 4x2 Dầu",
            engine: "2.4L 2GD-FTV Diesel",
            fuel: "Dầu (Diesel)",
            oilCapacity: 7.2,
            tireSize: "265/65R17",
            battery: "105D31L",
            sparkPlug: "None"
          },
          {
            name: "2.7 AT 4x2 Xăng",
            engine: "2.7L 2TR-FE Dual VVT-i",
            fuel: "Xăng",
            oilCapacity: 5.6,
            tireSize: "265/60R18",
            battery: "80D26L",
            sparkPlug: "IK20"
          }
        ]
      }
    ]
  },
  {
    make: "Mazda",
    models: [
      {
        name: "Mazda 3",
        years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          {
            name: "1.5 AT Premium",
            engine: "1.5L SkyActiv-G",
            fuel: "Xăng",
            oilCapacity: 4.0,
            tireSize: "205/60R16",
            battery: "Q85 (i-Stop)",
            sparkPlug: "IK20"
          },
          {
            name: "2.0 AT Signature",
            engine: "2.0L SkyActiv-G",
            fuel: "Xăng",
            oilCapacity: 4.2,
            tireSize: "215/45R18",
            battery: "Q85 (i-Stop)",
            sparkPlug: "IK20"
          }
        ]
      },
      {
        name: "CX-5",
        years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          {
            name: "2.0 AT Premium",
            engine: "2.0L SkyActiv-G",
            fuel: "Xăng",
            oilCapacity: 4.2,
            tireSize: "225/55R19",
            battery: "Q85 (i-Stop)",
            sparkPlug: "IK20"
          },
          {
            name: "2.5 AT Signature",
            engine: "2.5L SkyActiv-G",
            fuel: "Xăng",
            oilCapacity: 4.5,
            tireSize: "225/55R19",
            battery: "Q85 (i-Stop)",
            sparkPlug: "IK20"
          }
        ]
      }
    ]
  },
  {
    make: "Ford",
    models: [
      {
        name: "Ranger",
        years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          {
            name: "Wildtrak 2.0L Bi-Turbo",
            engine: "2.0L Bi-Turbo Diesel",
            fuel: "Dầu (Diesel)",
            oilCapacity: 7.0,
            tireSize: "265/60R18",
            battery: "DIN80L",
            sparkPlug: "None"
          },
          {
            name: "XLT 2.0L Single Turbo",
            engine: "2.0L Turbo Diesel",
            fuel: "Dầu (Diesel)",
            oilCapacity: 6.8,
            tireSize: "255/65R17",
            battery: "DIN75L",
            sparkPlug: "None"
          }
        ]
      },
      {
        name: "Everest",
        years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          {
            name: "Titanium+ 2.0L Bi-Turbo 4x4",
            engine: "2.0L Bi-Turbo Diesel",
            fuel: "Dầu (Diesel)",
            oilCapacity: 7.0,
            tireSize: "255/55R20",
            battery: "DIN80L",
            sparkPlug: "None"
          }
        ]
      }
    ]
  },
  {
    make: "Honda",
    models: [
      {
        name: "City",
        years: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          {
            name: "RS 1.5 CVT",
            engine: "1.5L i-VTEC DOHC",
            fuel: "Xăng",
            oilCapacity: 3.5,
            tireSize: "185/55R16",
            battery: "44B19L",
            sparkPlug: "IK20"
          }
        ]
      },
      {
        name: "CR-V",
        years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          {
            name: "1.5 Turbo L",
            engine: "1.5L VTEC Turbo",
            fuel: "Xăng",
            oilCapacity: 3.8,
            tireSize: "235/60R18",
            battery: "DIN60L",
            sparkPlug: "IK22"
          }
        ]
      }
    ]
  },
  {
    make: "Mitsubishi",
    models: [
      {
        name: "Xpander",
        years: [2018, 2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          {
            name: "1.5 AT Premium",
            engine: "1.5L MIVEC",
            fuel: "Xăng",
            oilCapacity: 4.0,
            tireSize: "205/55R17",
            battery: "46B24L",
            sparkPlug: "IK16"
          }
        ]
      }
    ]
  },
  {
    make: "VinFast",
    models: [
      {
        name: "Fadil",
        years: [2019, 2020, 2021, 2022],
        trims: [
          {
            name: "1.4 Plus/Premium",
            engine: "1.4L DOHC",
            fuel: "Xăng",
            oilCapacity: 3.8,
            tireSize: "185/55R15",
            battery: "DIN50L",
            sparkPlug: "IK16"
          }
        ]
      },
      {
        name: "Lux A2.0",
        years: [2019, 2020, 2021, 2022, 2023],
        trims: [
          {
            name: "2.0 Turbo Cao Cấp",
            engine: "2.0L N20 Turbo",
            fuel: "Xăng",
            oilCapacity: 5.5,
            tireSize: "245/45R18",
            battery: "DIN80L AGM",
            sparkPlug: "IK22"
          }
        ]
      }
    ]
  }
];

// Helper xuất ra toàn cục
if (typeof window !== "undefined") {
  window.VEHICLE_DATA = VEHICLE_DATA;
}
