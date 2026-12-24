/*
 * Smartphone spec catalog.
 *
 * Specs are taken from launch announcements. Verify them before buying.
 * Add a phone by appending an object with the same shape.
 * Use null where a maker doesn't publish a value (e.g. Apple battery capacity).
 *
 * Fields:
 *   priceUSD     US launch price of the base model (null if not sold in the US)
 *   priceNote    shown when priceUSD is null
 *   updates      years of promised security updates (null = not stated)
 *   display      size in inches (inner screen for foldables), res [w, h], refresh Hz, peak nits
 *   ram          max RAM in GB
 *   storage      storage options in GB
 *   cam.zoom     max optical zoom (1 = no telephoto)
 *   charge       wired / wireless watts
 */
window.PHONES = [
  {
    id: "iphone-17-pro-max", brand: "Apple", model: "iPhone 17 Pro Max", released: "2025-09",
    priceUSD: 1199, os: "iOS 26", updates: null, form: "Bar",
    display: { size: 6.9, res: [2868, 1320], refresh: 120, nits: 3000, panel: "LTPO OLED" },
    chip: "Apple A19 Pro", ram: 12, storage: [256, 512, 1024, 2048],
    cam: { main: 48, ultra: 48, tele: "48 MP 4×", zoom: 4, front: 18 },
    battery: null, charge: { wired: 40, wireless: 25 },
    weight: 231, thickness: 8.75, ip: "IP68"
  },
  {
    id: "iphone-17-pro", brand: "Apple", model: "iPhone 17 Pro", released: "2025-09",
    priceUSD: 1099, os: "iOS 26", updates: null, form: "Bar",
    display: { size: 6.3, res: [2622, 1206], refresh: 120, nits: 3000, panel: "LTPO OLED" },
    chip: "Apple A19 Pro", ram: 12, storage: [256, 512, 1024],
    cam: { main: 48, ultra: 48, tele: "48 MP 4×", zoom: 4, front: 18 },
    battery: null, charge: { wired: 40, wireless: 25 },
    weight: 204, thickness: 8.75, ip: "IP68"
  },
  {
    id: "iphone-air", brand: "Apple", model: "iPhone Air", released: "2025-09",
    priceUSD: 999, os: "iOS 26", updates: null, form: "Bar",
    display: { size: 6.5, res: [2736, 1260], refresh: 120, nits: 3000, panel: "LTPO OLED" },
    chip: "Apple A19 Pro", ram: 12, storage: [256, 512, 1024],
    cam: { main: 48, ultra: null, tele: null, zoom: 1, front: 18 },
    battery: null, charge: { wired: 20, wireless: 20 },
    weight: 165, thickness: 5.64, ip: "IP68"
  },
  {
    id: "iphone-17", brand: "Apple", model: "iPhone 17", released: "2025-09",
    priceUSD: 799, os: "iOS 26", updates: null, form: "Bar",
    display: { size: 6.3, res: [2622, 1206], refresh: 120, nits: 3000, panel: "LTPO OLED" },
    chip: "Apple A19", ram: 8, storage: [256, 512],
    cam: { main: 48, ultra: 48, tele: null, zoom: 1, front: 18 },
    battery: null, charge: { wired: 40, wireless: 25 },
    weight: 177, thickness: 7.95, ip: "IP68"
  },
  {
    id: "galaxy-s25-ultra", brand: "Samsung", model: "Galaxy S25 Ultra", released: "2025-02",
    priceUSD: 1299, os: "Android 15 (One UI 7)", updates: 7, form: "Bar",
    display: { size: 6.9, res: [3120, 1440], refresh: 120, nits: 2600, panel: "LTPO AMOLED" },
    chip: "Snapdragon 8 Elite for Galaxy", ram: 12, storage: [256, 512, 1024],
    cam: { main: 200, ultra: 50, tele: "50 MP 5× + 10 MP 3×", zoom: 5, front: 12 },
    battery: 5000, charge: { wired: 45, wireless: 15 },
    weight: 218, thickness: 8.2, ip: "IP68"
  },
  {
    id: "galaxy-s25-edge", brand: "Samsung", model: "Galaxy S25 Edge", released: "2025-05",
    priceUSD: 1099, os: "Android 15 (One UI 7)", updates: 7, form: "Bar",
    display: { size: 6.7, res: [3120, 1440], refresh: 120, nits: 2600, panel: "LTPO AMOLED" },
    chip: "Snapdragon 8 Elite for Galaxy", ram: 12, storage: [256, 512],
    cam: { main: 200, ultra: 12, tele: null, zoom: 1, front: 12 },
    battery: 3900, charge: { wired: 25, wireless: 15 },
    weight: 163, thickness: 5.8, ip: "IP68"
  },
  {
    id: "galaxy-s25", brand: "Samsung", model: "Galaxy S25", released: "2025-02",
    priceUSD: 799, os: "Android 15 (One UI 7)", updates: 7, form: "Bar",
    display: { size: 6.2, res: [2340, 1080], refresh: 120, nits: 2600, panel: "LTPO AMOLED" },
    chip: "Snapdragon 8 Elite for Galaxy", ram: 12, storage: [128, 256, 512],
    cam: { main: 50, ultra: 12, tele: "10 MP 3×", zoom: 3, front: 12 },
    battery: 4000, charge: { wired: 25, wireless: 15 },
    weight: 162, thickness: 7.2, ip: "IP68"
  },
  {
    id: "galaxy-z-fold7", brand: "Samsung", model: "Galaxy Z Fold7", released: "2025-07",
    priceUSD: 1999, os: "Android 16 (One UI 8)", updates: 7, form: "Foldable",
    display: { size: 8.0, res: [2184, 1968], refresh: 120, nits: 2600, panel: "LTPO AMOLED" },
    chip: "Snapdragon 8 Elite for Galaxy", ram: 16, storage: [256, 512, 1024],
    cam: { main: 200, ultra: 12, tele: "10 MP 3×", zoom: 3, front: 10 },
    battery: 4400, charge: { wired: 25, wireless: 15 },
    weight: 215, thickness: 8.9, ip: "IP48"
  },
  {
    id: "galaxy-z-flip7", brand: "Samsung", model: "Galaxy Z Flip7", released: "2025-07",
    priceUSD: 1099, os: "Android 16 (One UI 8)", updates: 7, form: "Flip",
    display: { size: 6.9, res: [2520, 1080], refresh: 120, nits: 2600, panel: "LTPO AMOLED" },
    chip: "Exynos 2500", ram: 12, storage: [256, 512],
    cam: { main: 50, ultra: 12, tele: null, zoom: 1, front: 10 },
    battery: 4300, charge: { wired: 25, wireless: 15 },
    weight: 188, thickness: 13.7, ip: "IP48"
  },
  {
    id: "galaxy-a56", brand: "Samsung", model: "Galaxy A56", released: "2025-03",
    priceUSD: 499, os: "Android 15 (One UI 7)", updates: 6, form: "Bar",
    display: { size: 6.7, res: [2340, 1080], refresh: 120, nits: 1900, panel: "Super AMOLED" },
    chip: "Exynos 1580", ram: 8, storage: [128, 256],
    cam: { main: 50, ultra: 12, tele: null, zoom: 1, front: 12 },
    battery: 5000, charge: { wired: 45, wireless: null },
    weight: 198, thickness: 7.4, ip: "IP67"
  },
  {
    id: "pixel-10-pro-xl", brand: "Google", model: "Pixel 10 Pro XL", released: "2025-08",
    priceUSD: 1199, os: "Android 16", updates: 7, form: "Bar",
    display: { size: 6.8, res: [2992, 1344], refresh: 120, nits: 3300, panel: "LTPO OLED" },
    chip: "Google Tensor G5", ram: 16, storage: [256, 512, 1024],
    cam: { main: 50, ultra: 48, tele: "48 MP 5×", zoom: 5, front: 42 },
    battery: 5200, charge: { wired: 45, wireless: 25 },
    weight: 232, thickness: 8.5, ip: "IP68"
  },
  {
    id: "pixel-10-pro", brand: "Google", model: "Pixel 10 Pro", released: "2025-08",
    priceUSD: 999, os: "Android 16", updates: 7, form: "Bar",
    display: { size: 6.3, res: [2856, 1280], refresh: 120, nits: 3300, panel: "LTPO OLED" },
    chip: "Google Tensor G5", ram: 16, storage: [128, 256, 512, 1024],
    cam: { main: 50, ultra: 48, tele: "48 MP 5×", zoom: 5, front: 42 },
    battery: 4870, charge: { wired: 30, wireless: 15 },
    weight: 207, thickness: 8.6, ip: "IP68"
  },
  {
    id: "pixel-10", brand: "Google", model: "Pixel 10", released: "2025-08",
    priceUSD: 799, os: "Android 16", updates: 7, form: "Bar",
    display: { size: 6.3, res: [2424, 1080], refresh: 120, nits: 3000, panel: "OLED" },
    chip: "Google Tensor G5", ram: 12, storage: [128, 256],
    cam: { main: 48, ultra: 13, tele: "10.8 MP 5×", zoom: 5, front: 10.5 },
    battery: 4970, charge: { wired: 29, wireless: 15 },
    weight: 204, thickness: 8.6, ip: "IP68"
  },
  {
    id: "pixel-9a", brand: "Google", model: "Pixel 9a", released: "2025-04",
    priceUSD: 499, os: "Android 15", updates: 7, form: "Bar",
    display: { size: 6.3, res: [2424, 1080], refresh: 120, nits: 2700, panel: "OLED" },
    chip: "Google Tensor G4", ram: 8, storage: [128, 256],
    cam: { main: 48, ultra: 13, tele: null, zoom: 1, front: 13 },
    battery: 5100, charge: { wired: 23, wireless: 7.5 },
    weight: 186, thickness: 8.9, ip: "IP68"
  },
  {
    id: "oneplus-13", brand: "OnePlus", model: "OnePlus 13", released: "2025-01",
    priceUSD: 899, os: "Android 15 (OxygenOS 15)", updates: 6, form: "Bar",
    display: { size: 6.82, res: [3168, 1440], refresh: 120, nits: 4500, panel: "LTPO AMOLED" },
    chip: "Snapdragon 8 Elite", ram: 16, storage: [256, 512],
    cam: { main: 50, ultra: 50, tele: "50 MP 3×", zoom: 3, front: 32 },
    battery: 6000, charge: { wired: 80, wireless: 50 },
    weight: 210, thickness: 8.9, ip: "IP68 / IP69"
  },
  {
    id: "xiaomi-15-ultra", brand: "Xiaomi", model: "Xiaomi 15 Ultra", released: "2025-03",
    priceUSD: null, priceNote: "€1,499 (EU)", os: "Android 15 (HyperOS 2)", updates: 6, form: "Bar",
    display: { size: 6.73, res: [3200, 1440], refresh: 120, nits: 3200, panel: "LTPO AMOLED" },
    chip: "Snapdragon 8 Elite", ram: 16, storage: [512, 1024],
    cam: { main: 50, ultra: 50, tele: "200 MP 4.3× + 50 MP 3×", zoom: 4.3, front: 32 },
    battery: 5410, charge: { wired: 90, wireless: 80 },
    weight: 226, thickness: 9.35, ip: "IP68"
  },
  {
    id: "nothing-phone-3", brand: "Nothing", model: "Phone (3)", released: "2025-07",
    priceUSD: 799, os: "Android 15 (Nothing OS 3.5)", updates: 7, form: "Bar",
    display: { size: 6.67, res: [2800, 1260], refresh: 120, nits: 4500, panel: "AMOLED" },
    chip: "Snapdragon 8s Gen 4", ram: 16, storage: [256, 512],
    cam: { main: 50, ultra: 50, tele: "50 MP 3×", zoom: 3, front: 50 },
    battery: 5150, charge: { wired: 65, wireless: 15 },
    weight: 218, thickness: 9.0, ip: "IP68"
  }
];

/* ---- Wider catalog, one phone per line ----
   id, brand, model, released, US price, OS at launch, update years, form,
   [screen ″, res long, res short, Hz, peak nits, panel], chip, max RAM, storage,
   [main MP, ultra-wide MP, telephoto, optical zoom, front MP], battery mAh, [wired W, wireless W],
   weight g, thickness mm, protection, Wikipedia articles for the photo, price note when not sold in the US */
(function () {
  const phone = ([id, brand, model, released, priceUSD, os, updates, form, d, chip, ram, storage, c, battery, ch, weight, thickness, ip, wiki, priceNote]) => ({
    id, brand, model, released, priceUSD, priceNote: priceNote || (priceUSD == null ? "нет цены в США" : undefined),
    os, updates, form, display: { size: d[0], res: [d[1], d[2]], refresh: d[3], nits: d[4], panel: d[5] },
    chip, ram, storage, cam: { main: c[0], ultra: c[1], tele: c[2], zoom: c[3], front: c[4] },
    battery, charge: { wired: ch[0], wireless: ch[1] }, weight, thickness, ip, wiki
  });
  const O = "OLED", LO = "LTPO OLED", A = "AMOLED", LA = "LTPO AMOLED", SA = "Super AMOLED";
  window.PHONES.push(...[
    // Apple
    ["iphone-16-pro-max", "Apple", "iPhone 16 Pro Max", "2024-09", 1199, "iOS 18", null, "Bar", [6.9, 2868, 1320, 120, 2000, LO], "Apple A18 Pro", 8, [256, 512, 1024], [48, 48, "12 MP 5×", 5, 12], null, [30, 25], 227, 8.25, "IP68", ["iPhone 16 Pro"]],
    ["iphone-16-pro", "Apple", "iPhone 16 Pro", "2024-09", 999, "iOS 18", null, "Bar", [6.3, 2622, 1206, 120, 2000, LO], "Apple A18 Pro", 8, [128, 256, 512, 1024], [48, 48, "12 MP 5×", 5, 12], null, [30, 25], 199, 8.25, "IP68", ["iPhone 16 Pro"]],
    ["iphone-16-plus", "Apple", "iPhone 16 Plus", "2024-09", 899, "iOS 18", null, "Bar", [6.7, 2796, 1290, 60, 2000, O], "Apple A18", 8, [128, 256, 512], [48, 12, null, 1, 12], null, [20, 25], 199, 7.8, "IP68", ["iPhone 16"]],
    ["iphone-16", "Apple", "iPhone 16", "2024-09", 799, "iOS 18", null, "Bar", [6.1, 2556, 1179, 60, 2000, O], "Apple A18", 8, [128, 256, 512], [48, 12, null, 1, 12], null, [20, 25], 170, 7.8, "IP68", ["iPhone 16"]],
    ["iphone-16e", "Apple", "iPhone 16e", "2025-02", 599, "iOS 18", null, "Bar", [6.1, 2532, 1170, 60, 1200, O], "Apple A18", 8, [128, 256, 512], [48, null, null, 1, 12], null, [20, 7.5], 167, 7.8, "IP68", ["iPhone 16e"]],
    ["iphone-15-pro-max", "Apple", "iPhone 15 Pro Max", "2023-09", 1199, "iOS 17", null, "Bar", [6.7, 2796, 1290, 120, 2000, LO], "Apple A17 Pro", 8, [256, 512, 1024], [48, 12, "12 MP 5×", 5, 12], null, [27, 15], 221, 8.25, "IP68", ["iPhone 15 Pro"]],
    ["iphone-15-pro", "Apple", "iPhone 15 Pro", "2023-09", 999, "iOS 17", null, "Bar", [6.1, 2556, 1179, 120, 2000, LO], "Apple A17 Pro", 8, [128, 256, 512, 1024], [48, 12, "12 MP 3×", 3, 12], null, [27, 15], 187, 8.25, "IP68", ["iPhone 15 Pro"]],
    ["iphone-15-plus", "Apple", "iPhone 15 Plus", "2023-09", 899, "iOS 17", null, "Bar", [6.7, 2796, 1290, 60, 2000, O], "Apple A16 Bionic", 6, [128, 256, 512], [48, 12, null, 1, 12], null, [20, 15], 201, 7.8, "IP68", ["iPhone 15"]],
    ["iphone-15", "Apple", "iPhone 15", "2023-09", 799, "iOS 17", null, "Bar", [6.1, 2556, 1179, 60, 2000, O], "Apple A16 Bionic", 6, [128, 256, 512], [48, 12, null, 1, 12], null, [20, 15], 171, 7.8, "IP68", ["iPhone 15"]],
    ["iphone-14-pro-max", "Apple", "iPhone 14 Pro Max", "2022-09", 1099, "iOS 16", null, "Bar", [6.7, 2796, 1290, 120, 2000, LO], "Apple A16 Bionic", 6, [128, 256, 512, 1024], [48, 12, "12 MP 3×", 3, 12], null, [27, 15], 240, 7.85, "IP68", ["iPhone 14 Pro"]],
    ["iphone-14-pro", "Apple", "iPhone 14 Pro", "2022-09", 999, "iOS 16", null, "Bar", [6.1, 2556, 1179, 120, 2000, LO], "Apple A16 Bionic", 6, [128, 256, 512, 1024], [48, 12, "12 MP 3×", 3, 12], null, [27, 15], 206, 7.85, "IP68", ["iPhone 14 Pro"]],
    ["iphone-14", "Apple", "iPhone 14", "2022-09", 799, "iOS 16", null, "Bar", [6.1, 2532, 1170, 60, 1200, O], "Apple A15 Bionic", 6, [128, 256, 512], [12, 12, null, 1, 12], null, [20, 15], 172, 7.8, "IP68", ["iPhone 14"]],
    ["iphone-13-pro-max", "Apple", "iPhone 13 Pro Max", "2021-09", 1099, "iOS 15", null, "Bar", [6.7, 2778, 1284, 120, 1200, LO], "Apple A15 Bionic", 6, [128, 256, 512, 1024], [12, 12, "12 MP 3×", 3, 12], null, [20, 15], 238, 7.65, "IP68", ["iPhone 13 Pro"]],
    ["iphone-13", "Apple", "iPhone 13", "2021-09", 799, "iOS 15", null, "Bar", [6.1, 2532, 1170, 60, 1200, O], "Apple A15 Bionic", 4, [128, 256, 512], [12, 12, null, 1, 12], null, [20, 15], 174, 7.65, "IP68", ["iPhone 13"]],
    ["iphone-se-3", "Apple", "iPhone SE (3-го поколения)", "2022-03", 429, "iOS 15", null, "Bar", [4.7, 1334, 750, 60, 625, "IPS LCD"], "Apple A15 Bionic", 4, [64, 128, 256], [12, null, null, 1, 7], null, [20, 7.5], 144, 7.3, "IP67", ["iPhone SE (3rd generation)"]],
    ["iphone-12", "Apple", "iPhone 12", "2020-10", 799, "iOS 14", null, "Bar", [6.1, 2532, 1170, 60, 1200, O], "Apple A14 Bionic", 4, [64, 128, 256], [12, 12, null, 1, 12], null, [20, 15], 164, 7.4, "IP68", ["iPhone 12"]],
    ["iphone-11", "Apple", "iPhone 11", "2019-09", 699, "iOS 13", null, "Bar", [6.1, 1792, 828, 60, 625, "IPS LCD"], "Apple A13 Bionic", 4, [64, 128, 256], [12, 12, null, 1, 12], null, [18, 7.5], 194, 8.3, "IP68", ["iPhone 11"]],
    // Samsung
    ["galaxy-s24-ultra", "Samsung", "Galaxy S24 Ultra", "2024-01", 1299, "Android 14", 7, "Bar", [6.8, 3120, 1440, 120, 2600, LA], "Snapdragon 8 Gen 3", 12, [256, 512, 1024], [200, 12, "50 MP 5× + 10 MP 3×", 5, 12], 5000, [45, 15], 232, 8.6, "IP68", ["Samsung Galaxy S24"]],
    ["galaxy-s24-plus", "Samsung", "Galaxy S24+", "2024-01", 999, "Android 14", 7, "Bar", [6.7, 3120, 1440, 120, 2600, LA], "Snapdragon 8 Gen 3 / Exynos 2400", 12, [256, 512], [50, 12, "10 MP 3×", 3, 12], 4900, [45, 15], 196, 7.7, "IP68", ["Samsung Galaxy S24"]],
    ["galaxy-s24", "Samsung", "Galaxy S24", "2024-01", 799, "Android 14", 7, "Bar", [6.2, 2340, 1080, 120, 2600, LA], "Snapdragon 8 Gen 3 / Exynos 2400", 8, [128, 256, 512], [50, 12, "10 MP 3×", 3, 12], 4000, [25, 15], 167, 7.6, "IP68", ["Samsung Galaxy S24"]],
    ["galaxy-s24-fe", "Samsung", "Galaxy S24 FE", "2024-10", 649, "Android 14", 7, "Bar", [6.7, 2340, 1080, 120, 1900, "Dynamic AMOLED"], "Exynos 2400e", 8, [128, 256, 512], [50, 12, "8 MP 3×", 3, 10], 4700, [25, 15], 213, 8.0, "IP68", ["Samsung Galaxy S24 FE", "Samsung Galaxy S24"]],
    ["galaxy-s23-ultra", "Samsung", "Galaxy S23 Ultra", "2023-02", 1199, "Android 13", 5, "Bar", [6.8, 3088, 1440, 120, 1750, LA], "Snapdragon 8 Gen 2", 12, [256, 512, 1024], [200, 12, "10 MP 10× + 10 MP 3×", 10, 12], 5000, [45, 15], 234, 8.9, "IP68", ["Samsung Galaxy S23"]],
    ["galaxy-s23", "Samsung", "Galaxy S23", "2023-02", 799, "Android 13", 5, "Bar", [6.1, 2340, 1080, 120, 1750, "Dynamic AMOLED"], "Snapdragon 8 Gen 2", 8, [128, 256, 512], [50, 12, "10 MP 3×", 3, 12], 3900, [25, 15], 168, 7.6, "IP68", ["Samsung Galaxy S23"]],
    ["galaxy-s22-ultra", "Samsung", "Galaxy S22 Ultra", "2022-02", 1199, "Android 12", 5, "Bar", [6.8, 3088, 1440, 120, 1750, LA], "Snapdragon 8 Gen 1", 12, [128, 256, 512, 1024], [108, 12, "10 MP 10× + 10 MP 3×", 10, 40], 5000, [45, 15], 228, 8.9, "IP68", ["Samsung Galaxy S22"]],
    ["galaxy-z-fold6", "Samsung", "Galaxy Z Fold6", "2024-07", 1899, "Android 14", 7, "Foldable", [7.6, 2160, 1856, 120, 2600, LA], "Snapdragon 8 Gen 3", 12, [256, 512, 1024], [50, 12, "10 MP 3×", 3, 10], 4400, [25, 15], 239, 5.6, "IP48", ["Samsung Galaxy Z Fold 6", "Samsung Galaxy Z Fold6"]],
    ["galaxy-z-flip6", "Samsung", "Galaxy Z Flip6", "2024-07", 1099, "Android 14", 7, "Flip", [6.7, 2640, 1080, 120, 2600, LA], "Snapdragon 8 Gen 3", 12, [256, 512], [50, 12, null, 1, 10], 4000, [25, 15], 187, 6.9, "IP48", ["Samsung Galaxy Z Flip 6", "Samsung Galaxy Z Flip6"]],
    ["galaxy-z-fold5", "Samsung", "Galaxy Z Fold5", "2023-08", 1799, "Android 13", 5, "Foldable", [7.6, 2176, 1812, 120, 1750, LA], "Snapdragon 8 Gen 2", 12, [256, 512, 1024], [50, 12, "10 MP 3×", 3, 10], 4400, [25, 15], 253, 6.1, "IPX8", ["Samsung Galaxy Z Fold 5", "Samsung Galaxy Z Fold5"]],
    ["galaxy-z-flip5", "Samsung", "Galaxy Z Flip5", "2023-08", 999, "Android 13", 5, "Flip", [6.7, 2640, 1080, 120, 1750, LA], "Snapdragon 8 Gen 2", 8, [256, 512], [12, 12, null, 1, 10], 3700, [25, 15], 187, 6.9, "IPX8", ["Samsung Galaxy Z Flip 5", "Samsung Galaxy Z Flip5"]],
    ["galaxy-a55", "Samsung", "Galaxy A55", "2024-03", null, "Android 14", 5, "Bar", [6.6, 2340, 1080, 120, 1000, SA], "Exynos 1480", 8, [128, 256], [50, 12, null, 1, 32], 5000, [25, null], 213, 8.2, "IP67", ["Samsung Galaxy A55 5G", "Samsung Galaxy A55"], "€479 (EU)"],
    ["galaxy-a36", "Samsung", "Galaxy A36", "2025-03", 399, "Android 15", 6, "Bar", [6.7, 2340, 1080, 120, 1900, SA], "Snapdragon 6 Gen 3", 8, [128, 256], [50, 8, null, 1, 12], 5000, [45, null], 195, 7.4, "IP67", ["Samsung Galaxy A36 5G", "Samsung Galaxy A36"]],
    ["galaxy-a35", "Samsung", "Galaxy A35", "2024-03", 399, "Android 14", 5, "Bar", [6.6, 2340, 1080, 120, 1000, SA], "Exynos 1380", 8, [128, 256], [50, 8, null, 1, 13], 5000, [25, null], 209, 8.2, "IP67", ["Samsung Galaxy A35 5G", "Samsung Galaxy A35"]],
    ["galaxy-a16", "Samsung", "Galaxy A16 5G", "2024-10", 199, "Android 14", 6, "Bar", [6.7, 2340, 1080, 90, 800, SA], "Exynos 1330", 4, [128], [50, 5, null, 1, 13], 5000, [25, null], 200, 7.9, "IP54", ["Samsung Galaxy A16", "Samsung Galaxy A16 5G"]],
    // Google
    ["pixel-10-pro-fold", "Google", "Pixel 10 Pro Fold", "2025-10", 1799, "Android 16", 7, "Foldable", [8.0, 2152, 2076, 120, 3000, LO], "Google Tensor G5", 16, [256, 512, 1024], [48, 10.5, "10.8 MP 5×", 5, 10], 5015, [30, 15], 258, 5.2, "IP68", ["Pixel 10 Pro Fold", "Pixel 10"]],
    ["pixel-9-pro-xl", "Google", "Pixel 9 Pro XL", "2024-08", 1099, "Android 14", 7, "Bar", [6.8, 2992, 1344, 120, 3000, LO], "Google Tensor G4", 16, [128, 256, 512, 1024], [50, 48, "48 MP 5×", 5, 42], 5060, [37, 23], 221, 8.5, "IP68", ["Pixel 9 Pro", "Pixel 9"]],
    ["pixel-9-pro", "Google", "Pixel 9 Pro", "2024-08", 999, "Android 14", 7, "Bar", [6.3, 2856, 1280, 120, 3000, LO], "Google Tensor G4", 16, [128, 256, 512, 1024], [50, 48, "48 MP 5×", 5, 42], 4700, [27, 21], 199, 8.5, "IP68", ["Pixel 9 Pro", "Pixel 9"]],
    ["pixel-9", "Google", "Pixel 9", "2024-08", 799, "Android 14", 7, "Bar", [6.3, 2424, 1080, 120, 2700, O], "Google Tensor G4", 12, [128, 256], [50, 48, null, 1, 10.5], 4700, [27, 15], 198, 8.5, "IP68", ["Pixel 9"]],
    ["pixel-9-pro-fold", "Google", "Pixel 9 Pro Fold", "2024-09", 1799, "Android 14", 7, "Foldable", [8.0, 2152, 2076, 120, 2700, LO], "Google Tensor G4", 16, [256, 512], [48, 10.5, "10.8 MP 5×", 5, 10], 4650, [21, 7.5], 257, 5.1, "IPX8", ["Pixel 9 Pro Fold", "Pixel 9"]],
    ["pixel-8-pro", "Google", "Pixel 8 Pro", "2023-10", 999, "Android 14", 7, "Bar", [6.7, 2992, 1344, 120, 2400, LO], "Google Tensor G3", 12, [128, 256, 512, 1024], [50, 48, "48 MP 5×", 5, 10.5], 5050, [30, 23], 213, 8.8, "IP68", ["Pixel 8 Pro", "Pixel 8"]],
    ["pixel-8", "Google", "Pixel 8", "2023-10", 699, "Android 14", 7, "Bar", [6.2, 2400, 1080, 120, 2000, O], "Google Tensor G3", 8, [128, 256], [50, 12, null, 1, 10.5], 4575, [27, 18], 187, 8.9, "IP68", ["Pixel 8"]],
    ["pixel-8a", "Google", "Pixel 8a", "2024-05", 499, "Android 14", 7, "Bar", [6.1, 2400, 1080, 120, 2000, O], "Google Tensor G3", 8, [128, 256], [64, 13, null, 1, 13], 4492, [18, 7.5], 188, 8.9, "IP67", ["Pixel 8a"]],
    ["pixel-7-pro", "Google", "Pixel 7 Pro", "2022-10", 899, "Android 13", 5, "Bar", [6.7, 3120, 1440, 120, 1500, LO], "Google Tensor G2", 12, [128, 256, 512], [50, 12, "48 MP 5×", 5, 10.8], 5000, [23, 23], 212, 8.9, "IP68", ["Pixel 7 Pro", "Pixel 7"]],
    ["pixel-7a", "Google", "Pixel 7a", "2023-05", 499, "Android 13", 5, "Bar", [6.1, 2400, 1080, 90, 1000, O], "Google Tensor G2", 8, [128], [64, 13, null, 1, 13], 4385, [18, 7.5], 194, 9.0, "IP67", ["Pixel 7a"]],
    // OnePlus
    ["oneplus-13r", "OnePlus", "13R", "2025-01", 599, "Android 15", 6, "Bar", [6.78, 2780, 1264, 120, 4500, LA], "Snapdragon 8 Gen 3", 16, [256, 512], [50, 8, "50 MP 2×", 2, 16], 6000, [80, null], 206, 8.0, "IP65", ["OnePlus 13R", "OnePlus 13"]],
    ["oneplus-12", "OnePlus", "12", "2024-01", 799, "Android 14", 5, "Bar", [6.82, 3168, 1440, 120, 4500, LA], "Snapdragon 8 Gen 3", 16, [256, 512], [50, 48, "64 MP 3×", 3, 32], 5400, [80, 50], 220, 9.2, "IP65", ["OnePlus 12"]],
    ["oneplus-11", "OnePlus", "11", "2023-02", 699, "Android 13", 5, "Bar", [6.7, 3216, 1440, 120, 1300, LA], "Snapdragon 8 Gen 2", 16, [128, 256], [50, 48, "32 MP 2×", 2, 16], 5000, [80, null], 205, 8.5, "IP64", ["OnePlus 11"]],
    ["oneplus-open", "OnePlus", "Open", "2023-10", 1699, "Android 13", 5, "Foldable", [7.82, 2440, 2268, 120, 2800, LA], "Snapdragon 8 Gen 2", 16, [512], [48, 48, "64 MP 3×", 3, 20], 4805, [67, null], 239, 5.8, "IPX4", ["OnePlus Open"]],
    ["oneplus-nord-4", "OnePlus", "Nord 4", "2024-07", null, "Android 14", 6, "Bar", [6.74, 2772, 1240, 120, 2150, A], "Snapdragon 7+ Gen 3", 16, [256, 512], [50, 8, null, 1, 16], 5500, [100, null], 200, 8.0, "IP65", ["OnePlus Nord 4"], "€499 (EU)"],
    // Xiaomi, Redmi, POCO
    ["xiaomi-15", "Xiaomi", "15", "2024-10", null, "Android 15", 6, "Bar", [6.36, 2670, 1200, 120, 3200, LA], "Snapdragon 8 Elite", 12, [256, 512], [50, 50, "50 MP 2,6×", 2.6, 32], 5240, [90, 50], 191, 8.08, "IP68", ["Xiaomi 15"], "€999 (EU)"],
    ["xiaomi-14-ultra", "Xiaomi", "14 Ultra", "2024-02", null, "Android 14", 5, "Bar", [6.73, 3200, 1440, 120, 3000, LA], "Snapdragon 8 Gen 3", 16, [512], [50, 50, "50 MP 5× + 50 MP 3,2×", 5, 32], 5000, [90, 80], 220, 9.2, "IP68", ["Xiaomi 14 Ultra", "Xiaomi 14"], "€1 499 (EU)"],
    ["xiaomi-14", "Xiaomi", "14", "2023-10", null, "Android 14", 5, "Bar", [6.36, 2670, 1200, 120, 3000, LA], "Snapdragon 8 Gen 3", 12, [256, 512], [50, 50, "50 MP 3,2×", 3.2, 32], 4610, [90, 50], 193, 8.2, "IP68", ["Xiaomi 14"], "€999 (EU)"],
    ["xiaomi-14t-pro", "Xiaomi", "14T Pro", "2024-09", null, "Android 14", 5, "Bar", [6.67, 2712, 1220, 144, 4000, A], "MediaTek Dimensity 9300+", 12, [256, 512, 1024], [50, 12, "50 MP 2,6×", 2.6, 32], 5000, [120, 50], 209, 8.4, "IP68", ["Xiaomi 14T Pro", "Xiaomi 14T"], "€799 (EU)"],
    ["redmi-note-14-pro-plus", "Redmi", "Note 14 Pro+ 5G", "2025-01", null, "Android 14", 6, "Bar", [6.67, 2712, 1220, 120, 3000, A], "Snapdragon 7s Gen 3", 12, [256, 512], [200, 8, null, 1, 20], 5110, [120, null], 210, 8.75, "IP68", ["Redmi Note 14 Pro+", "Redmi Note 14"], "€499 (EU)"],
    ["redmi-note-14-pro", "Redmi", "Note 14 Pro 5G", "2025-01", null, "Android 14", 6, "Bar", [6.67, 2712, 1220, 120, 3000, A], "MediaTek Dimensity 7300 Ultra", 12, [256, 512], [200, 8, null, 1, 20], 5110, [45, null], 190, 8.24, "IP68", ["Redmi Note 14 Pro", "Redmi Note 14"], "€399 (EU)"],
    ["redmi-note-13", "Redmi", "Note 13", "2024-01", null, "Android 13", null, "Bar", [6.67, 2400, 1080, 120, 1800, A], "Snapdragon 685", 8, [128, 256], [108, 8, null, 1, 16], 5000, [33, null], 189, 7.97, "IP54", ["Redmi Note 13"], "€199 (EU)"],
    ["poco-f7-pro", "POCO", "F7 Pro", "2025-03", null, "Android 15", 6, "Bar", [6.67, 3200, 1440, 120, 3200, A], "Snapdragon 8 Gen 3", 12, [256, 512], [50, 8, null, 1, 20], 6000, [90, null], 206, 8.12, "IP68", ["Poco F7 Pro", "Poco F7"], "€499 (EU)"],
    ["poco-x7-pro", "POCO", "X7 Pro", "2025-01", null, "Android 15", 6, "Bar", [6.67, 2712, 1220, 120, 3200, A], "MediaTek Dimensity 8400 Ultra", 12, [256, 512], [50, 8, null, 1, 20], 6000, [90, null], 195, 8.29, "IP68", ["Poco X7 Pro", "Poco X7"], "€399 (EU)"],
    // Nothing
    ["nothing-phone-3a", "Nothing", "Phone (3a)", "2025-03", 379, "Android 15", 6, "Bar", [6.77, 2392, 1084, 120, 3000, A], "Snapdragon 7s Gen 3", 12, [128, 256], [50, 8, "50 MP 2×", 2, 32], 5000, [50, null], 201, 8.35, "IP64", ["Nothing Phone (3a)", "Nothing Phone (3)"]],
    ["nothing-phone-2a", "Nothing", "Phone (2a)", "2024-03", null, "Android 14", 4, "Bar", [6.7, 2412, 1080, 120, 1300, A], "MediaTek Dimensity 7200 Pro", 12, [128, 256], [50, 50, null, 1, 32], 5000, [45, null], 190, 8.55, "IP54", ["Nothing Phone (2a)"], "€329 (EU)"],
    ["nothing-phone-2", "Nothing", "Phone (2)", "2023-07", 599, "Android 13", 4, "Bar", [6.7, 2412, 1080, 120, 1600, LO], "Snapdragon 8+ Gen 1", 12, [128, 256, 512], [50, 50, null, 1, 32], 4700, [45, 15], 201, 8.6, "IP54", ["Nothing Phone (2)"]],
    // Sony
    ["xperia-1-vii", "Sony", "Xperia 1 VII", "2025-06", null, "Android 15", 6, "Bar", [6.5, 2340, 1080, 120, 1500, LO], "Snapdragon 8 Elite", 12, [256, 512], [48, 48, "12 MP 3,5–7,1×", 7.1, 12], 5000, [30, 15], 197, 8.2, "IP68", ["Sony Xperia 1 VII", "Sony Xperia 1 VI"], "€1 499 (EU)"],
    ["xperia-1-vi", "Sony", "Xperia 1 VI", "2024-05", null, "Android 14", 6, "Bar", [6.5, 2340, 1080, 120, 1500, LO], "Snapdragon 8 Gen 3", 12, [256, 512], [48, 12, "12 MP 3,5–7,1×", 7.1, 12], 5000, [30, 15], 192, 8.2, "IP68", ["Sony Xperia 1 VI"], "€1 399 (EU)"],
    ["xperia-10-vi", "Sony", "Xperia 10 VI", "2024-05", null, "Android 14", 4, "Bar", [6.1, 2520, 1080, 60, 1000, O], "Snapdragon 6 Gen 1", 8, [128], [48, 8, null, 1, 8], 5000, [30, null], 164, 8.3, "IP68", ["Sony Xperia 10 VI"], "€399 (EU)"],
    // Motorola
    ["razr-ultra-2025", "Motorola", "Razr Ultra (2025)", "2025-05", 1299, "Android 15", 3, "Flip", [7.0, 2992, 1224, 165, 4500, "LTPO pOLED"], "Snapdragon 8 Elite", 16, [512, 1024], [50, 50, null, 1, 50], 4700, [68, 30], 199, 7.29, "IP48", ["Motorola Razr (2025)", "Motorola Razr"]],
    ["razr-2025", "Motorola", "Razr (2025)", "2025-05", 699, "Android 15", 3, "Flip", [6.9, 2640, 1080, 120, 3000, "pOLED"], "MediaTek Dimensity 7400X", 8, [256], [50, 13, null, 1, 32], 4500, [30, 15], 188, 7.25, "IP48", ["Motorola Razr (2025)", "Motorola Razr"]],
    ["moto-edge-2025", "Motorola", "Edge (2025)", "2025-06", 549, "Android 15", 4, "Bar", [6.7, 2712, 1220, 120, 4500, "pOLED"], "MediaTek Dimensity 7400", 8, [256], [50, 50, "10 MP 3×", 3, 50], 5200, [68, 15], 202, 8.0, "IP68/IP69", ["Motorola Edge (2025)", "Motorola Edge"]],
    ["moto-g85", "Motorola", "Moto G85 5G", "2024-07", null, "Android 14", 3, "Bar", [6.67, 2400, 1080, 120, 1600, "pOLED"], "Snapdragon 6s Gen 3", 8, [128, 256], [50, 8, null, 1, 32], 5000, [30, null], 172, 7.6, "IP54", ["Moto G85", "Moto G series"], "€299 (EU)"],
    // Huawei, Honor
    ["huawei-pura-70-ultra", "Huawei", "Pura 70 Ultra", "2024-04", null, "HarmonyOS 4.2", null, "Bar", [6.8, 2844, 1260, 120, 2500, LO], "Kirin 9010", 16, [512, 1024], [50, 40, "50 MP 3,5×", 3.5, 13], 5200, [100, 80], 226, 8.4, "IP68", ["Huawei Pura 70"], "€1 499 (EU)"],
    ["huawei-mate-60-pro", "Huawei", "Mate 60 Pro", "2023-08", null, "HarmonyOS 4", null, "Bar", [6.82, 2720, 1260, 120, 2500, LO], "Kirin 9000S", 12, [256, 512, 1024], [50, 12, "48 MP 3,5×", 3.5, 13], 5000, [88, 50], 225, 8.1, "IP68", ["Huawei Mate 60"], "¥6 999 (Китай)"],
    ["huawei-mate-x6", "Huawei", "Mate X6", "2024-11", null, "HarmonyOS 4.3", null, "Foldable", [7.93, 2440, 2240, 120, 1800, LO], "Kirin 9020", 12, [512], [50, 40, "48 MP 4×", 4, 8], 5110, [66, 50], 239, 4.6, "IP58", ["Huawei Mate X6", "Huawei Mate X5"], "€1 999 (EU)"],
    ["honor-magic7-pro", "Honor", "Magic7 Pro", "2025-01", null, "Android 15", 7, "Bar", [6.8, 2800, 1280, 120, 5000, LO], "Snapdragon 8 Elite", 12, [512], [50, 50, "200 MP 3×", 3, 50], 5270, [100, 80], 223, 8.8, "IP68/IP69", ["Honor Magic7 Pro", "Honor Magic 7 Pro"], "€1 299 (EU)"],
    ["honor-magic-v3", "Honor", "Magic V3", "2024-07", null, "Android 14", 5, "Foldable", [7.92, 2344, 2156, 120, 1800, LO], "Snapdragon 8 Gen 3", 12, [512], [50, 40, "50 MP 3,5×", 3.5, 20], 5150, [66, 50], 226, 4.35, "IPX8", ["Honor Magic V3"], "€1 999 (EU)"],
    ["honor-400", "Honor", "400", "2025-05", null, "Android 15", 6, "Bar", [6.55, 2736, 1264, 120, 5000, A], "Snapdragon 7 Gen 4", 12, [256, 512], [200, 12, null, 1, 50], 5300, [66, null], 184, 7.3, "IP65", ["Honor 400"], "€499 (EU)"],
    // OPPO, vivo, realme
    ["oppo-find-x8-pro", "OPPO", "Find X8 Pro", "2024-11", null, "Android 15", 5, "Bar", [6.78, 2780, 1264, 120, 4500, LA], "MediaTek Dimensity 9400", 16, [512], [50, 50, "50 MP 6× + 50 MP 3×", 6, 32], 5910, [80, 50], 215, 8.24, "IP68/IP69", ["Oppo Find X8", "Oppo Find X8 Pro"], "€1 199 (EU)"],
    ["vivo-x200-pro", "vivo", "X200 Pro", "2024-10", null, "Android 15", 5, "Bar", [6.78, 2800, 1260, 120, 4500, LA], "MediaTek Dimensity 9400", 16, [512], [50, 50, "200 MP 3,7×", 3.7, 32], 6000, [90, 30], 228, 8.5, "IP68/IP69", ["Vivo X200", "Vivo X200 Pro"], "€1 499 (EU)"],
    ["realme-gt-7-pro", "realme", "GT 7 Pro", "2024-11", null, "Android 15", 4, "Bar", [6.78, 2780, 1264, 120, 6500, LA], "Snapdragon 8 Elite", 12, [256, 512], [50, 8, "50 MP 3×", 3, 16], 5800, [120, null], 222, 8.55, "IP68/IP69", ["Realme GT 7 Pro"], "€799 (EU)"],
    // Asus, Fairphone
    ["rog-phone-9-pro", "Asus", "ROG Phone 9 Pro", "2024-11", 1199, "Android 15", 5, "Bar", [6.78, 2400, 1080, 185, 2500, LA], "Snapdragon 8 Elite", 24, [512, 1024], [50, 13, "32 MP 3×", 3, 32], 5800, [65, 15], 227, 8.9, "IP68", ["Asus ROG Phone 9", "ROG Phone 9"]],
    ["zenfone-11-ultra", "Asus", "Zenfone 11 Ultra", "2024-03", 899, "Android 14", 4, "Bar", [6.78, 2400, 1080, 144, 2500, A], "Snapdragon 8 Gen 3", 16, [256, 512], [50, 13, "32 MP 3×", 3, 32], 5500, [65, 15], 225, 8.9, "IP68", ["Asus Zenfone 11 Ultra", "Asus Zenfone"]],
    ["fairphone-5", "Fairphone", "5", "2023-09", null, "Android 13", 8, "Bar", [6.46, 2770, 1224, 90, 1000, O], "Qualcomm QCM6490", 8, [256], [50, 50, null, 1, 50], 4200, [30, null], 212, 9.6, "IP55", ["Fairphone 5", "Fairphone"], "€699 (EU)"]
  ].map(phone));
})();

/* ---- Comparison config for the shared engine (assets/compare.js) ---- */
(function () {
  const P = window.PHONES;
  const months = ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
  const fmtDate = v => { const [y, m] = v.split("-"); return `${months[+m - 1]} ${y}`; };
  const gb = n => n >= 1024 ? `${n / 1024} ТБ` : `${n} ГБ`;
  const num = v => Number(v).toLocaleString("ru-RU");
  const price = p => p.priceUSD ? `$${num(p.priceUSD)}` : (p.priceNote || "—");
  const unit = (u, d) => v => v == null ? (d || "—") : `${String(v).replace(".", ",")}${u}`;
  const FORM = { Bar: "Моноблок", Foldable: "Складной", Flip: "Раскладушка" };

  const WIKI = {
    "iphone-17-pro-max": ["iPhone 17 Pro"], "iphone-17-pro": ["iPhone 17 Pro"], "iphone-air": ["iPhone Air"], "iphone-17": ["iPhone 17"],
    "galaxy-s25-ultra": ["Samsung Galaxy S25"], "galaxy-s25-edge": ["Samsung Galaxy S25 Edge", "Samsung Galaxy S25"], "galaxy-s25": ["Samsung Galaxy S25"],
    "galaxy-z-fold7": ["Samsung Galaxy Z Fold 7", "Samsung Galaxy Z Fold7"], "galaxy-z-flip7": ["Samsung Galaxy Z Flip 7", "Samsung Galaxy Z Flip7"],
    "galaxy-a56": ["Samsung Galaxy A56 5G", "Samsung Galaxy A56"], "pixel-10-pro-xl": ["Pixel 10 Pro", "Pixel 10"], "pixel-10-pro": ["Pixel 10 Pro", "Pixel 10"],
    "pixel-10": ["Pixel 10"], "pixel-9a": ["Pixel 9a"], "oneplus-13": ["OnePlus 13"], "xiaomi-15-ultra": ["Xiaomi 15 Ultra", "Xiaomi 15"],
    "nothing-phone-3": ["Nothing Phone (3)"]
  };
  if (window.WikiPhotos) WikiPhotos({
    key: "phone-photos-v1",
    titles: Object.fromEntries(P.map(p => [p.id, p.wiki || WIKI[p.id] || [`${p.brand} ${p.model}`]])),
    alt: id => { const p = P.find(x => x.id === id); return `${p.brand} ${p.model}`; }
  });

  window.COMPARE = {
    items: P,
    noun: ["телефон", "телефона", "телефонов"],
    icon: "phone",
    caption: key => `${P.length} телефонов · ${new Set(P.map(p => p.brand)).size} брендов · ${key} — поиск`,
    presets: {
      apple: ["iphone-17-pro-max", "iphone-17-pro", "iphone-air", "iphone-17"],
      android: ["galaxy-s25-ultra", "pixel-10-pro-xl", "oneplus-13", "xiaomi-15-ultra"]
    },
    selects: [
      { id: "brand", all: "Все бренды", get: p => p.brand },
      { id: "form", all: "Все типы", get: p => FORM[p.form] }
    ],
    range: { label: "Цена до", step: 50, get: p => p.priceUSD, fmt: v => `$${num(v)}` },
    sorts: [
      { id: "new", label: "Сначала новые", cmp: (a, b) => b.released.localeCompare(a.released) },
      { id: "cheap", label: "Сначала дешёвые", cmp: (a, b) => (a.priceUSD ?? 1e9) - (b.priceUSD ?? 1e9) },
      { id: "pricey", label: "Сначала дорогие", cmp: (a, b) => (b.priceUSD ?? -1) - (a.priceUSD ?? -1) },
      { id: "battery", label: "Большая батарея", cmp: (a, b) => (b.battery ?? 0) - (a.battery ?? 0) },
      { id: "screen", label: "Большой экран", cmp: (a, b) => b.display.size - a.display.size },
      { id: "light", label: "Самые лёгкие", cmp: (a, b) => a.weight - b.weight }
    ],
    name: p => p.model,
    kicker: p => p.brand,
    sub: price,
    search: p => `${p.brand} ${p.model} ${p.chip} ${FORM[p.form]}`,
    arg: p => `${p.chip.toLowerCase().replace(/\s+/g, "-")} · ${String(p.display.size).replace(".", ",")}″ · ${price(p)}`,
    keys: p => [
      ["Экран", `${String(p.display.size).replace(".", ",")}″ · ${p.display.refresh} Гц`],
      ["Процессор", p.chip],
      ["Камера", `${p.cam.main} Мп${p.cam.zoom > 1 ? ` · зум ${String(p.cam.zoom).replace(".", ",")}×` : ""}`],
      ["Батарея", p.battery ? `${num(p.battery)} мА·ч` : "не раскрыта"]
    ],
    art: (p, small) => `<div class="art photo phone-photo ${small ? "sm" : ""} ${p.form.toLowerCase()}" data-photo="${p.id}"><span class="sil" aria-hidden="true"><i></i></span></div>`,
    specs: [
      { group: "Общее", rows: [
        { label: "Цена на старте", val: p => p.priceUSD, fmt: (v, p) => price(p), better: "low" },
        { label: "Выход", val: p => p.released, fmt: fmtDate },
        { label: "Тип", val: p => FORM[p.form] },
        { label: "Система", val: p => p.os },
        { label: "Обновления безопасности", val: p => p.updates, fmt: v => v == null ? "не указано" : `${v} лет`, better: "high" }
      ]},
      { group: "Экран", rows: [
        { label: "Диагональ", val: p => p.display.size, fmt: unit("″"), better: "high" },
        { label: "Разрешение", val: p => p.display.res[0] * p.display.res[1], fmt: (v, p) => `${p.display.res[0]} × ${p.display.res[1]}`, better: "high" },
        { label: "Частота", val: p => p.display.refresh, fmt: unit(" Гц"), better: "high" },
        { label: "Пиковая яркость", val: p => p.display.nits, fmt: v => `${num(v)} нит`, better: "high" },
        { label: "Матрица", val: p => p.display.panel }
      ]},
      { group: "Производительность", rows: [
        { label: "Процессор", val: p => p.chip },
        { label: "ОЗУ (макс.)", val: p => p.ram, fmt: unit(" ГБ"), better: "high" },
        { label: "Память", val: p => Math.max(...p.storage), fmt: (v, p) => p.storage.map(gb).join(" / "), better: "high" }
      ]},
      { group: "Камеры", rows: [
        { label: "Основная", val: p => p.cam.main, fmt: unit(" Мп"), better: "high" },
        { label: "Широкоугольная", val: p => p.cam.ultra, fmt: unit(" Мп", "нет"), better: "high" },
        { label: "Телеобъектив", val: p => p.cam.tele, fmt: v => v ? v.replace(/MP/g, "Мп") : "нет" },
        { label: "Оптический зум", val: p => p.cam.zoom, fmt: v => v > 1 ? `${String(v).replace(".", ",")}×` : "нет", better: "high" },
        { label: "Фронтальная", val: p => p.cam.front, fmt: unit(" Мп"), better: "high" }
      ]},
      { group: "Батарея и зарядка", rows: [
        { label: "Ёмкость", val: p => p.battery, fmt: v => v ? `${num(v)} мА·ч` : "не раскрыта", better: "high" },
        { label: "Проводная зарядка", val: p => p.charge.wired, fmt: unit(" Вт"), better: "high" },
        { label: "Беспроводная", val: p => p.charge.wireless, fmt: unit(" Вт", "нет"), better: "high" }
      ]},
      { group: "Корпус", rows: [
        { label: "Вес", val: p => p.weight, fmt: unit(" г"), better: "low" },
        { label: "Толщина", val: p => p.thickness, fmt: unit(" мм"), better: "low" },
        { label: "Защита", val: p => p.ip }
      ]}
    ]
  };
})();
