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
 *   (AZN prices of new phones in Baku live in one place: PHONE_PRICES_AZN below)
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
    // 2026. Samsung chips are the ones sold outside the US and China (GSMArena); iPhone batteries are the SIM-tray versions
    ["iphone-18-pro-max", "Apple", "iPhone 18 Pro Max", "2026-09", 1299, "iOS 27", null, "Bar", [6.9, 2868, 1320, 120, 3000, LO], "Apple A20 Pro", 12, [256, 512, 1024, 2048], [48, 48, "48 MP 4×", 4, 18], 5391, [60, 25], 249, 8.75, "IP68", ["iPhone 18 Pro"]],
    ["iphone-18-pro", "Apple", "iPhone 18 Pro", "2026-09", 1199, "iOS 27", null, "Bar", [6.3, 2622, 1206, 120, 3000, LO], "Apple A20 Pro", 12, [256, 512, 1024, 2048], [48, 48, "48 MP 4×", 4, 18], 4056, [60, 25], 211, 8.75, "IP68", ["iPhone 18 Pro"]],
    ["pixel-11-pro-xl", "Google", "Pixel 11 Pro XL", "2026-08", 1299, "Android 17", 7, "Bar", [6.8, 2992, 1344, 120, 3600, LO], "Google Tensor G6", 16, [256, 512, 1024], [50, 48, "48 MP 5×", 5, 42], 5115, [45, 25], 226, 8.5, "IP68", ["Pixel 11 Pro"]],
    ["pixel-11-pro", "Google", "Pixel 11 Pro", "2026-08", 1099, "Android 17", 7, "Bar", [6.3, 2856, 1280, 120, 3600, LO], "Google Tensor G6", 16, [256, 512, 1024], [50, 48, "48 MP 5×", 5, 42], 4850, [30, 25], 204, 8.4, "IP68", ["Pixel 11 Pro"]],
    ["pixel-11", "Google", "Pixel 11", "2026-08", 899, "Android 17", 7, "Bar", [6.3, 2424, 1080, 120, 3000, O], "Google Tensor G6", 12, [256, 512], [48, 13, "10.8 MP 5×", 5, 10.5], 4985, [30, 25], 197, 8.6, "IP68", ["Pixel 11"]],
    ["galaxy-z-fold8-ultra", "Samsung", "Galaxy Z Fold8 Ultra", "2026-08", 2099, "Android 17 (One UI 9)", 7, "Foldable", [8.0, 2504, 2256, 120, 3000, LA], "Snapdragon 8 Elite Gen 5 for Galaxy", 16, [256, 512, 1024], [200, 50, "10 MP 3×", 3, 10], 5000, [45, 20], 215, 8.9, "IP48", ["Samsung Galaxy Z Fold8"]],
    ["galaxy-z-fold8", "Samsung", "Galaxy Z Fold8", "2026-08", 1899, "Android 17 (One UI 9)", 7, "Foldable", [7.6, 2448, 1848, 120, 3000, LA], "Snapdragon 8 Elite Gen 5 for Galaxy", 16, [256, 512, 1024], [50, 50, null, 1, 10], 4800, [45, 20], 201, 9.7, "IP48", ["Samsung Galaxy Z Fold8"]],
    ["galaxy-z-flip8", "Samsung", "Galaxy Z Flip8", "2026-08", 1199, "Android 17 (One UI 9)", 7, "Flip", [6.9, 2520, 1080, 120, null, LA], "Exynos 2600", 12, [256, 512], [50, 12, null, 1, 10], 4300, [25, 15], 180, 13.1, "IP48", ["Samsung Galaxy Z Flip8"]],
    ["galaxy-s26-ultra", "Samsung", "Galaxy S26 Ultra", "2026-03", 1300, "Android 16 (One UI 8.5)", 7, "Bar", [6.9, 3120, 1440, 120, 2600, LA], "Snapdragon 8 Elite Gen 5 for Galaxy", 16, [256, 512, 1024], [200, 50, "10 MP 3× + 50 MP 5×", 5, 12], 5000, [60, 25], 214, 7.9, "IP68", ["Samsung Galaxy S26"]],
    ["galaxy-s26-plus", "Samsung", "Galaxy S26+", "2026-03", 1100, "Android 16 (One UI 8.5)", 7, "Bar", [6.7, 3120, 1440, 120, 2600, LA], "Exynos 2600", 12, [256, 512], [50, 12, "10 MP 3×", 3, 12], 4900, [45, 20], 190, 7.3, "IP68", ["Samsung Galaxy S26"]],
    ["galaxy-s26", "Samsung", "Galaxy S26", "2026-03", 900, "Android 16 (One UI 8.5)", 7, "Bar", [6.3, 2340, 1080, 120, 2600, LA], "Exynos 2600", 12, [256, 512], [50, 12, "10 MP 3×", 3, 12], 4300, [25, 15], 167, 7.2, "IP68", ["Samsung Galaxy S26"]],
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
    ["fairphone-5", "Fairphone", "5", "2023-09", null, "Android 13", 8, "Bar", [6.46, 2770, 1224, 90, 1000, O], "Qualcomm QCM6490", 8, [256], [50, 50, null, 1, 50], 4200, [30, null], 212, 9.6, "IP55", ["Fairphone 5", "Fairphone"], "€699 (EU)"],
    // Старые модели, 2007–2022; null = точных данных нет
    ["iphone-14-plus", "Apple", "iPhone 14 Plus", "2022-10", 899, "iOS 16", null, "Bar", [6.7, 2778, 1284, 60, 1200, "OLED"], "Apple A15 Bionic", 6, [128, 256, 512], [12, 12, null, 1, 12], null, [20, 15], 203, 7.8, "IP68", ["iPhone 14"]],
    ["iphone-13-pro", "Apple", "iPhone 13 Pro", "2021-09", 999, "iOS 15", null, "Bar", [6.1, 2532, 1170, 120, 1200, "LTPO OLED"], "Apple A15 Bionic", 6, [128, 256, 512, 1024], [12, 12, "12 MP 3×", 3, 12], null, [23, 15], 204, 7.65, "IP68", ["iPhone 13 Pro"]],
    ["iphone-13-mini", "Apple", "iPhone 13 mini", "2021-09", 699, "iOS 15", null, "Bar", [5.4, 2340, 1080, 60, 1200, "OLED"], "Apple A15 Bionic", 4, [128, 256, 512], [12, 12, null, 1, 12], null, [20, 12], 141, 7.65, "IP68", ["iPhone 13"]],
    ["iphone-12-pro-max", "Apple", "iPhone 12 Pro Max", "2020-11", 1099, "iOS 14", null, "Bar", [6.7, 2778, 1284, 60, 1200, "OLED"], "Apple A14 Bionic", 6, [128, 256, 512], [12, 12, "12 MP 2.5×", 2.5, 12], null, [20, 15], 228, 7.4, "IP68", ["iPhone 12 Pro"]],
    ["iphone-12-pro", "Apple", "iPhone 12 Pro", "2020-10", 999, "iOS 14", null, "Bar", [6.1, 2532, 1170, 60, 1200, "OLED"], "Apple A14 Bionic", 6, [128, 256, 512], [12, 12, "12 MP 2×", 2, 12], null, [20, 15], 189, 7.4, "IP68", ["iPhone 12 Pro"]],
    ["iphone-12-mini", "Apple", "iPhone 12 mini", "2020-11", 699, "iOS 14", null, "Bar", [5.4, 2340, 1080, 60, 1200, "OLED"], "Apple A14 Bionic", 4, [64, 128, 256], [12, 12, null, 1, 12], null, [20, 12], 135, 7.4, "IP68", ["iPhone 12"]],
    ["iphone-se-2", "Apple", "iPhone SE (2-е поколение)", "2020-04", 399, "iOS 13", null, "Bar", [4.7, 1334, 750, 60, 625, "IPS LCD"], "Apple A13 Bionic", 3, [64, 128, 256], [12, null, null, 1, 7], null, [18, 7.5], 148, 7.3, "IP67", ["iPhone SE (2nd generation)"]],
    ["iphone-11-pro-max", "Apple", "iPhone 11 Pro Max", "2019-09", 1099, "iOS 13", null, "Bar", [6.5, 2688, 1242, 60, 1200, "OLED"], "Apple A13 Bionic", 4, [64, 256, 512], [12, 12, "12 MP 2×", 2, 12], null, [18, 7.5], 226, 8.1, "IP68", ["iPhone 11 Pro"]],
    ["iphone-11-pro", "Apple", "iPhone 11 Pro", "2019-09", 999, "iOS 13", null, "Bar", [5.8, 2436, 1125, 60, 1200, "OLED"], "Apple A13 Bionic", 4, [64, 256, 512], [12, 12, "12 MP 2×", 2, 12], null, [18, 7.5], 188, 8.1, "IP68", ["iPhone 11 Pro"]],
    ["iphone-xs-max", "Apple", "iPhone XS Max", "2018-09", 1099, "iOS 12", null, "Bar", [6.5, 2688, 1242, 60, 625, "OLED"], "Apple A12 Bionic", 4, [64, 256, 512], [12, null, "12 MP 2×", 2, 7], null, [18, 7.5], 208, 7.7, "IP68", ["iPhone XS"]],
    ["iphone-xs", "Apple", "iPhone XS", "2018-09", 999, "iOS 12", null, "Bar", [5.8, 2436, 1125, 60, 625, "OLED"], "Apple A12 Bionic", 4, [64, 256, 512], [12, null, "12 MP 2×", 2, 7], null, [18, 7.5], 177, 7.7, "IP68", ["iPhone XS"]],
    ["iphone-xr", "Apple", "iPhone XR", "2018-10", 749, "iOS 12", null, "Bar", [6.1, 1792, 828, 60, 625, "IPS LCD"], "Apple A12 Bionic", 3, [64, 128, 256], [12, null, null, 1, 7], null, [18, 7.5], 194, 8.3, "IP67", ["iPhone XR"]],
    ["iphone-x", "Apple", "iPhone X", "2017-11", 999, "iOS 11", null, "Bar", [5.8, 2436, 1125, 60, 625, "OLED"], "Apple A11 Bionic", 3, [64, 256], [12, null, "12 MP 2×", 2, 7], null, [18, 7.5], 174, 7.7, "IP67", ["iPhone X"]],
    ["iphone-8-plus", "Apple", "iPhone 8 Plus", "2017-09", 799, "iOS 11", null, "Bar", [5.5, 1920, 1080, 60, 625, "IPS LCD"], "Apple A11 Bionic", 3, [64, 128, 256], [12, null, "12 MP 2×", 2, 7], null, [18, 7.5], 202, 7.5, "IP67", ["iPhone 8"]],
    ["iphone-8", "Apple", "iPhone 8", "2017-09", 699, "iOS 11", null, "Bar", [4.7, 1334, 750, 60, 625, "IPS LCD"], "Apple A11 Bionic", 2, [64, 128, 256], [12, null, null, 1, 7], null, [18, 7.5], 148, 7.3, "IP67", ["iPhone 8"]],
    ["iphone-7-plus", "Apple", "iPhone 7 Plus", "2016-09", 769, "iOS 10", null, "Bar", [5.5, 1920, 1080, 60, 625, "IPS LCD"], "Apple A10 Fusion", 3, [32, 128, 256], [12, null, "12 MP 2×", 2, 7], null, [10, null], 188, 7.3, "IP67", ["iPhone 7"]],
    ["iphone-7", "Apple", "iPhone 7", "2016-09", 649, "iOS 10", null, "Bar", [4.7, 1334, 750, 60, 625, "IPS LCD"], "Apple A10 Fusion", 2, [32, 128, 256], [12, null, null, 1, 7], null, [10, null], 138, 7.1, "IP67", ["iPhone 7"]],
    ["iphone-se-1", "Apple", "iPhone SE (1-е поколение)", "2016-03", 399, "iOS 9", null, "Bar", [4.0, 1136, 640, 60, 500, "IPS LCD"], "Apple A9", 2, [16, 64], [12, null, null, 1, 1.2], null, [5, null], 113, 7.6, "нет", ["iPhone SE (1st generation)"]],
    ["iphone-6s-plus", "Apple", "iPhone 6s Plus", "2015-09", 749, "iOS 9", null, "Bar", [5.5, 1920, 1080, 60, 500, "IPS LCD"], "Apple A9", 2, [16, 64, 128], [12, null, null, 1, 5], null, [10, null], 192, 7.3, "нет", ["iPhone 6s"]],
    ["iphone-6s", "Apple", "iPhone 6s", "2015-09", 649, "iOS 9", null, "Bar", [4.7, 1334, 750, 60, 500, "IPS LCD"], "Apple A9", 2, [16, 64, 128], [12, null, null, 1, 5], null, [10, null], 143, 7.1, "нет", ["iPhone 6s"]],
    ["iphone-6-plus", "Apple", "iPhone 6 Plus", "2014-09", 749, "iOS 8", null, "Bar", [5.5, 1920, 1080, 60, 500, "IPS LCD"], "Apple A8", 1, [16, 64, 128], [8, null, null, 1, 1.2], null, [10, null], 172, 7.1, "нет", ["iPhone 6"]],
    ["iphone-6", "Apple", "iPhone 6", "2014-09", 649, "iOS 8", null, "Bar", [4.7, 1334, 750, 60, 500, "IPS LCD"], "Apple A8", 1, [16, 64, 128], [8, null, null, 1, 1.2], null, [10, null], 129, 6.9, "нет", ["iPhone 6"]],
    ["iphone-5s", "Apple", "iPhone 5s", "2013-09", 649, "iOS 7", null, "Bar", [4.0, 1136, 640, 60, 500, "IPS LCD"], "Apple A7", 1, [16, 32, 64], [8, null, null, 1, 1.2], null, [5, null], 112, 7.6, "нет", ["iPhone 5s"]],
    ["iphone-5c", "Apple", "iPhone 5c", "2013-09", 549, "iOS 7", null, "Bar", [4.0, 1136, 640, 60, 500, "IPS LCD"], "Apple A6", 1, [16, 32], [8, null, null, 1, 1.2], null, [5, null], 132, 8.97, "нет", ["iPhone 5c"]],
    ["iphone-5", "Apple", "iPhone 5", "2012-09", 649, "iOS 6", null, "Bar", [4.0, 1136, 640, 60, 500, "IPS LCD"], "Apple A6", 1, [16, 32, 64], [8, null, null, 1, 1.2], null, [5, null], 112, 7.6, "нет", ["iPhone 5"]],
    ["iphone-4s", "Apple", "iPhone 4s", "2011-10", 649, "iOS 5", null, "Bar", [3.5, 960, 640, 60, 500, "IPS LCD"], "Apple A5", 0.5, [16, 32, 64], [8, null, null, 1, 0.3], null, [5, null], 140, 9.3, "нет", ["iPhone 4s"]],
    ["iphone-4", "Apple", "iPhone 4", "2010-06", null, "iOS 4", null, "Bar", [3.5, 960, 640, 60, 500, "IPS LCD"], "Apple A4", 0.5, [16, 32], [5, null, null, 1, 0.3], null, [5, null], 137, 9.3, "нет", ["iPhone 4"], "$199 с контрактом"],
    ["iphone-3gs", "Apple", "iPhone 3GS", "2009-06", null, "iPhone OS 3", null, "Bar", [3.5, 480, 320, 60, null, "TFT LCD"], "Samsung S5PC100", 0.25, [16, 32], [3, null, null, 1, null], null, [5, null], 135, 12.3, "нет", ["iPhone 3GS"], "$199 с контрактом"],
    ["iphone-3g", "Apple", "iPhone 3G", "2008-07", null, "iPhone OS 2", null, "Bar", [3.5, 480, 320, 60, null, "TFT LCD"], "Samsung S5L8900", 0.125, [8, 16], [2, null, null, 1, null], null, [5, null], 133, 12.3, "нет", ["iPhone 3G"], "$199 с контрактом"],
    ["iphone-2007", "Apple", "iPhone (2007)", "2007-06", null, "iPhone OS 1", null, "Bar", [3.5, 480, 320, 60, null, "TFT LCD"], "Samsung S5L8900", 0.125, [4, 8, 16], [2, null, null, 1, null], null, [5, null], 135, 11.6, "нет", ["iPhone (1st generation)"], "$499 с контрактом"],
    ["galaxy-s21-ultra", "Samsung", "Galaxy S21 Ultra", "2021-01", 1199, "Android 11", null, "Bar", [6.8, 3200, 1440, 120, 1500, "LTPO AMOLED"], "Snapdragon 888 / Exynos 2100", 16, [128, 256, 512], [108, 12, "10 MP 10× + 10 MP 3×", 10, 40], 5000, [25, 15], 227, 8.9, "IP68", ["Samsung Galaxy S21"]],
    ["galaxy-s21", "Samsung", "Galaxy S21", "2021-01", 799, "Android 11", null, "Bar", [6.2, 2400, 1080, 120, 1300, "AMOLED"], "Snapdragon 888 / Exynos 2100", 8, [128, 256], [12, 12, "64 MP", 1, 10], 4000, [25, 15], 169, 7.9, "IP68", ["Samsung Galaxy S21"]],
    ["galaxy-note20-ultra", "Samsung", "Galaxy Note 20 Ultra", "2020-08", 1299, "Android 10", null, "Bar", [6.9, 3088, 1440, 120, 1500, "LTPO AMOLED"], "Snapdragon 865+ / Exynos 990", 12, [128, 256, 512], [108, 12, "12 MP 5×", 5, 10], 4500, [25, 15], 208, 8.1, "IP68", ["Samsung Galaxy Note 20"]],
    ["galaxy-s20-ultra", "Samsung", "Galaxy S20 Ultra", "2020-03", 1399, "Android 10", null, "Bar", [6.9, 3200, 1440, 120, 1400, "AMOLED"], "Snapdragon 865 / Exynos 990", 16, [128, 256, 512], [108, 12, "48 MP 4×", 4, 40], 5000, [45, 15], 220, 8.8, "IP68", ["Samsung Galaxy S20"]],
    ["galaxy-s20", "Samsung", "Galaxy S20", "2020-03", 999, "Android 10", null, "Bar", [6.2, 3200, 1440, 120, 1200, "AMOLED"], "Snapdragon 865 / Exynos 990", 12, [128], [12, 12, "64 MP", 1, 10], 4000, [25, 15], 163, 7.9, "IP68", ["Samsung Galaxy S20"]],
    ["galaxy-note10-plus", "Samsung", "Galaxy Note 10+", "2019-08", 1099, "Android 9", null, "Bar", [6.8, 3040, 1440, 60, 1200, "AMOLED"], "Snapdragon 855 / Exynos 9825", 12, [256, 512], [12, 16, "12 MP 2×", 2, 10], 4300, [45, 15], 196, 7.9, "IP68", ["Samsung Galaxy Note 10"]],
    ["galaxy-s10-plus", "Samsung", "Galaxy S10+", "2019-03", 999, "Android 9", null, "Bar", [6.4, 3040, 1440, 60, 1200, "AMOLED"], "Snapdragon 855 / Exynos 9820", 12, [128, 512, 1024], [12, 16, "12 MP 2×", 2, 10], 4100, [15, 15], 175, 7.8, "IP68", ["Samsung Galaxy S10"]],
    ["galaxy-s10", "Samsung", "Galaxy S10", "2019-03", 899, "Android 9", null, "Bar", [6.1, 3040, 1440, 60, 1200, "AMOLED"], "Snapdragon 855 / Exynos 9820", 8, [128, 512], [12, 16, "12 MP 2×", 2, 10], 3400, [15, 15], 157, 7.8, "IP68", ["Samsung Galaxy S10"]],
    ["galaxy-note9", "Samsung", "Galaxy Note 9", "2018-08", 999, "Android 8.1", null, "Bar", [6.4, 2960, 1440, 60, null, "AMOLED"], "Snapdragon 845 / Exynos 9810", 8, [128, 512], [12, null, "12 MP 2×", 2, 8], 4000, [15, 15], 201, 8.8, "IP68", ["Samsung Galaxy Note 9"]],
    ["galaxy-s9", "Samsung", "Galaxy S9", "2018-03", 719, "Android 8", null, "Bar", [5.8, 2960, 1440, 60, null, "AMOLED"], "Snapdragon 845 / Exynos 9810", 4, [64, 128, 256], [12, null, null, 1, 8], 3000, [15, 15], 163, 8.5, "IP68", ["Samsung Galaxy S9"]],
    ["galaxy-s8", "Samsung", "Galaxy S8", "2017-04", 725, "Android 7", null, "Bar", [5.8, 2960, 1440, 60, null, "AMOLED"], "Snapdragon 835 / Exynos 8895", 4, [64], [12, null, null, 1, 8], 3000, [15, 10], 155, 8.0, "IP68", ["Samsung Galaxy S8"]],
    ["galaxy-s7", "Samsung", "Galaxy S7", "2016-03", null, "Android 6", null, "Bar", [5.1, 2560, 1440, 60, null, "AMOLED"], "Snapdragon 820 / Exynos 8890", 4, [32, 64], [12, null, null, 1, 5], 3000, [15, 10], 152, 7.9, "IP68", ["Samsung Galaxy S7"], "около $670"],
    ["galaxy-s6", "Samsung", "Galaxy S6", "2015-04", null, "Android 5", null, "Bar", [5.1, 2560, 1440, 60, null, "AMOLED"], "Exynos 7420", 3, [32, 64, 128], [16, null, null, 1, 5], 2550, [15, 10], 138, 6.8, "нет", ["Samsung Galaxy S6"], "около $650"],
    ["galaxy-s5", "Samsung", "Galaxy S5", "2014-04", null, "Android 4.4", null, "Bar", [5.1, 1920, 1080, 60, null, "AMOLED"], "Snapdragon 801", 2, [16, 32], [16, null, null, 1, 2], 2800, [10, null], 145, 8.1, "IP67", [], "около $650"],
    ["galaxy-s4", "Samsung", "Galaxy S4", "2013-04", null, "Android 4.2", null, "Bar", [5.0, 1920, 1080, 60, null, "AMOLED"], "Snapdragon 600 / Exynos 5410", 2, [16, 32, 64], [13, null, null, 1, 2], 2600, [10, null], 130, 7.9, "нет", [], "около $640"],
    ["galaxy-s3", "Samsung", "Galaxy S III", "2012-05", null, "Android 4.0", null, "Bar", [4.8, 1280, 720, 60, null, "AMOLED"], "Exynos 4412 / Snapdragon S4", 1, [16, 32, 64], [8, null, null, 1, 1.9], 2100, [5, null], 133, 8.6, "нет", ["Samsung Galaxy S III"], "около $600"],
    ["galaxy-s2", "Samsung", "Galaxy S II", "2011-05", null, "Android 2.3", null, "Bar", [4.3, 800, 480, 60, null, "AMOLED"], "Exynos 4210", 1, [16, 32], [8, null, null, 1, 2], 1650, [5, null], 116, 8.5, "нет", ["Samsung Galaxy S II"], "цена неизвестна"],
    ["galaxy-s1", "Samsung", "Galaxy S (2010)", "2010-06", null, "Android 2.1", null, "Bar", [4.0, 800, 480, 60, null, "AMOLED"], "Samsung Hummingbird", 0.5, [8, 16], [5, null, null, 1, 0.3], 1500, [5, null], 119, 9.9, "нет", [], "цена неизвестна"],
    ["galaxy-a52", "Samsung", "Galaxy A52", "2021-03", null, "Android 11", null, "Bar", [6.5, 2400, 1080, 90, 800, "AMOLED"], "Snapdragon 720G", 8, [128, 256], [64, 12, null, 1, 32], 4500, [25, null], 189, 8.4, "IP67", ["Samsung Galaxy A52"], "€349"],
    ["galaxy-a51", "Samsung", "Galaxy A51", "2019-12", 399, "Android 10", null, "Bar", [6.5, 2400, 1080, 60, null, "AMOLED"], "Exynos 9611", 8, [64, 128, 256], [48, 12, null, 1, 32], 4000, [15, null], 172, 7.9, "нет", ["Samsung Galaxy A51"]],
    ["galaxy-a50", "Samsung", "Galaxy A50", "2019-03", 349, "Android 9", null, "Bar", [6.4, 2340, 1080, 60, null, "AMOLED"], "Exynos 9610", 6, [64, 128], [25, 8, null, 1, 25], 4000, [15, null], 166, 7.7, "нет", ["Samsung Galaxy A50"]],
    ["pixel-6-pro", "Google", "Pixel 6 Pro", "2021-10", 899, "Android 12", null, "Bar", [6.7, 3120, 1440, 120, null, "LTPO OLED"], "Google Tensor", 12, [128, 256, 512], [50, 12, "48 MP 4×", 4, 11.1], 5003, [23, 23], 210, 8.9, "IP68", ["Pixel 6"]],
    ["pixel-6", "Google", "Pixel 6", "2021-10", 599, "Android 12", null, "Bar", [6.4, 2400, 1080, 90, null, "OLED"], "Google Tensor", 8, [128, 256], [50, 12, null, 1, 8], 4614, [21, 21], 207, 8.9, "IP68", ["Pixel 6"]],
    ["pixel-5", "Google", "Pixel 5", "2020-10", 699, "Android 11", null, "Bar", [6.0, 2340, 1080, 90, null, "OLED"], "Snapdragon 765G", 8, [128], [12.2, 16, null, 1, 8], 4080, [18, 12], 151, 8.0, "IP68", ["Pixel 5"]],
    ["pixel-4", "Google", "Pixel 4", "2019-10", 799, "Android 10", null, "Bar", [5.7, 2280, 1080, 90, null, "OLED"], "Snapdragon 855", 6, [64, 128], [12.2, null, "16 MP 2×", 2, 8], 2800, [18, 11], 162, 8.2, "IP68", ["Pixel 4"]],
    ["pixel-3", "Google", "Pixel 3", "2018-10", 799, "Android 9", null, "Bar", [5.5, 2160, 1080, 60, null, "OLED"], "Snapdragon 845", 4, [64, 128], [12.2, null, null, 1, 8], 2915, [18, 10], 148, 7.9, "IP68", ["Pixel 3"]],
    ["pixel-2", "Google", "Pixel 2", "2017-10", 649, "Android 8", null, "Bar", [5.0, 1920, 1080, 60, null, "AMOLED"], "Snapdragon 835", 4, [64, 128], [12.2, null, null, 1, 8], 2700, [18, null], 143, 7.8, "IP67", ["Pixel 2"]],
    ["pixel-1", "Google", "Pixel (2016)", "2016-10", 649, "Android 7.1", null, "Bar", [5.0, 1920, 1080, 60, null, "AMOLED"], "Snapdragon 821", 4, [32, 128], [12.3, null, null, 1, 8], 2770, [18, null], 143, 8.5, "IP53", ["Pixel (1st generation)"]],
    ["nexus-5", "Google", "Nexus 5", "2013-10", 349, "Android 4.4", null, "Bar", [4.95, 1920, 1080, 60, null, "IPS LCD"], "Snapdragon 800", 2, [16, 32], [8, null, null, 1, 1.3], 2300, [null, 5], 130, 8.6, "нет", ["Nexus 5"]],
    ["oneplus-9-pro", "OnePlus", "OnePlus 9 Pro", "2021-03", 969, "Android 11", null, "Bar", [6.7, 3216, 1440, 120, 1300, "LTPO AMOLED"], "Snapdragon 888", 12, [128, 256], [48, 50, "8 MP 3.3×", 3.3, 16], 4500, [65, 50], 197, 8.7, "IP68", []],
    ["oneplus-7-pro", "OnePlus", "OnePlus 7 Pro", "2019-05", 669, "Android 9", null, "Bar", [6.67, 3120, 1440, 90, null, "AMOLED"], "Snapdragon 855", 12, [128, 256], [48, 16, "8 MP 3×", 3, 16], 4000, [30, null], 206, 8.8, "нет", ["OnePlus 7"]],
    ["oneplus-6t", "OnePlus", "OnePlus 6T", "2018-11", 549, "Android 9", null, "Bar", [6.41, 2340, 1080, 60, null, "AMOLED"], "Snapdragon 845", 10, [128, 256], [16, null, null, 1, 16], 3700, [20, null], 185, 8.2, "нет", ["OnePlus 6T"]],
    ["oneplus-one", "OnePlus", "OnePlus One", "2014-04", 299, "Android 4.4", null, "Bar", [5.5, 1920, 1080, 60, null, "IPS LCD"], "Snapdragon 801", 3, [16, 64], [13, null, null, 1, 5], 3100, [10, null], 162, 8.9, "нет", ["OnePlus One"]],
    ["xiaomi-mi-11", "Xiaomi", "Xiaomi Mi 11", "2021-01", null, "Android 11", null, "Bar", [6.81, 3200, 1440, 120, 1500, "AMOLED"], "Snapdragon 888", 12, [128, 256], [108, 13, null, 1, 20], 4600, [55, 50], 196, 8.1, "нет", ["Xiaomi Mi 11"], "€749"],
    ["redmi-note-10-pro", "Xiaomi", "Redmi Note 10 Pro", "2021-03", null, "Android 11", null, "Bar", [6.67, 2400, 1080, 120, 1200, "AMOLED"], "Snapdragon 732G", 8, [64, 128], [108, 8, null, 1, 16], 5020, [33, null], 193, 8.1, "IP53", ["Redmi Note 10"], "около $279"],
    ["redmi-note-8", "Xiaomi", "Redmi Note 8", "2019-08", null, "Android 9", null, "Bar", [6.3, 2340, 1080, 60, null, "IPS LCD"], "Snapdragon 665", 6, [32, 64, 128], [48, 8, null, 1, 13], 4000, [18, null], 190, 8.4, "нет", ["Redmi Note 8"], "¥999"],
    ["redmi-note-7", "Xiaomi", "Redmi Note 7", "2019-01", null, "Android 9", null, "Bar", [6.3, 2340, 1080, 60, 450, "IPS LCD"], "Snapdragon 660", 6, [32, 64, 128], [48, null, null, 1, 13], 4000, [18, null], 186, 8.1, "нет", ["Redmi Note 7"], "¥999"],
    ["xiaomi-mi-9", "Xiaomi", "Xiaomi Mi 9", "2019-02", null, "Android 9", null, "Bar", [6.39, 2340, 1080, 60, null, "AMOLED"], "Snapdragon 855", 8, [64, 128, 256], [48, 16, "12 MP 2×", 2, 20], 3300, [27, 20], 173, 7.6, "нет", ["Xiaomi Mi 9"], "€449"],
    ["poco-f1", "Xiaomi", "Poco F1", "2018-08", null, "Android 8.1", null, "Bar", [6.18, 2246, 1080, 60, null, "IPS LCD"], "Snapdragon 845", 8, [64, 128, 256], [12, null, null, 1, 20], 4000, [18, null], 182, 8.8, "нет", ["Pocophone F1"], "₹20 999"],
    ["huawei-p30-pro", "Huawei", "P30 Pro", "2019-03", null, "Android 9", null, "Bar", [6.47, 2340, 1080, 60, null, "OLED"], "Kirin 980", 8, [128, 256, 512], [40, 20, "8 MP 5×", 5, 32], 4200, [40, 15], 192, 8.4, "IP68", ["Huawei P30"], "€999"],
    ["huawei-p20-pro", "Huawei", "P20 Pro", "2018-04", null, "Android 8.1", null, "Bar", [6.1, 2240, 1080, 60, null, "OLED"], "Kirin 970", 6, [128], [40, null, "8 MP 3×", 3, 24], 4000, [22.5, null], 180, 7.8, "IP67", ["Huawei P20"], "€899"],
    ["lg-g6", "LG", "LG G6", "2017-03", null, "Android 7", null, "Bar", [5.7, 2880, 1440, 60, null, "IPS LCD"], "Snapdragon 821", 4, [32, 64], [13, 13, null, 1, 5], 3300, [18, null], 163, 7.9, "IP68", [], "около $650"],
    ["xperia-z", "Sony", "Xperia Z", "2013-02", null, "Android 4.1", null, "Bar", [5.0, 1920, 1080, 60, null, "TFT LCD"], "Snapdragon S4 Pro", 2, [16], [13, null, null, 1, 2.2], 2330, [null, null], 146, 7.9, "IP57", ["Sony Xperia Z"], "цена неизвестна"],
    ["htc-one-m7", "HTC", "HTC One (M7)", "2013-03", null, "Android 4.1", null, "Bar", [4.7, 1920, 1080, 60, null, "LCD"], "Snapdragon 600", 2, [32, 64], [4, null, null, 1, 2.1], 2300, [null, null], 143, 9.3, "нет", ["HTC One (M7)"], "около $600"],
    ["lumia-1020", "Nokia", "Nokia Lumia 1020", "2013-07", null, "Windows Phone 8", null, "Bar", [4.5, 1280, 768, 60, null, "AMOLED"], "Snapdragon S4 Plus", 2, [32, 64], [41, null, null, 1, 1.2], 2000, [null, null], 158, 10.4, "нет", ["Nokia Lumia 1020"], "$299 с контрактом"],
    ["moto-g-1", "Motorola", "Moto G (2013)", "2013-11", 179, "Android 4.3", null, "Bar", [4.5, 1280, 720, 60, null, "IPS LCD"], "Snapdragon 400", 1, [8, 16], [5, null, null, 1, 1.3], 2070, [null, null], 143, 11.6, "нет", ["Moto G (1st generation)"]]
  ].map(phone));
})();

/* ---- Prices of NEW phones in Azerbaijan, in manat ----
   Lowest shop price for the smallest storage on offer, collected by hand.
   tap: tap.az on 24 Dec 2026, shops ("Mağaza") with the filter "Yeni"; pixels are private sellers
   (10 Pro, 11 and 11 Pro XL are 512 GB; 11 Pro is 256 GB, one odd 512 GB ad at 1999 left out).
   qiymeti: qiymeti.net, price comparison of Baku shops, page copies from Sep to Dec 2026.
   No line = no fresh price for a new one; the page then shows the launch price. Used phones are not listed.
   To refresh: change the numbers and PHONE_PRICES_DATE. */
window.PHONE_PRICES_DATE = "24.12.2026";
window.PHONE_PRICES_AZN = {
  // tap.az
  "iphone-18-pro-max": 3239, "iphone-18-pro": 2998, "galaxy-s26-ultra": 2129, "galaxy-s26-plus": 1799, "galaxy-s26": 1570,
  "galaxy-z-fold8-ultra": 3489, "galaxy-z-fold8": 2999, "galaxy-z-flip8": 1899,
  "pixel-11": 2200, "pixel-11-pro": 2500, "pixel-11-pro-xl": 3999,
  "iphone-17-pro-max": 2698, "iphone-17-pro": 2599, "iphone-air": 1970, "iphone-17": 1899,
  "iphone-16-pro-max": 2649, "iphone-16-pro": 1949, "iphone-16-plus": 1849, "iphone-16": 1549, "iphone-16e": 1299,
  "iphone-15-pro-max": 1580, "iphone-15-pro": 1449, "iphone-15-plus": 1259, "iphone-15": 1149,
  "iphone-14-plus": 1349, "iphone-14": 949, "iphone-13-pro-max": 1299, "iphone-13": 799, "iphone-13-mini": 1000,
  "iphone-12-pro-max": 999, "iphone-12-pro": 1099, "iphone-11-pro-max": 600, "iphone-11": 500,
  "galaxy-s25-ultra": 1699, "galaxy-s25": 1149, "galaxy-z-fold7": 2199, "galaxy-z-flip7": 1400, "galaxy-a56": 639,
  "galaxy-s24-ultra": 1399, "galaxy-s24-plus": 1099, "galaxy-s24": 899, "galaxy-s24-fe": 799,
  "galaxy-s23-ultra": 1399, "galaxy-s23": 799, "galaxy-z-fold6": 1449, "galaxy-z-flip6": 869,
  "pixel-10-pro": 3099, "honor-400": 950,
  // qiymeti.net
  "galaxy-a55": 700, "galaxy-a36": 730, "galaxy-a16": 450,
  "xiaomi-15": 2000, "redmi-note-14-pro-plus": 700, "poco-x7-pro": 1049, "poco-f7-pro": 1199,
  "nothing-phone-3": 2069, "nothing-phone-3a": 779, "razr-2025": 1700, "oneplus-9-pro": 1199
};

/* ---- Comparison config for the shared engine (assets/compare.js) ---- */
(function () {
  const P = window.PHONES;
  const months = ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
  const fmtDate = v => { const [y, m] = v.split("-"); return `${months[+m - 1]} ${y}`; };
  const gb = n => n >= 1024 ? `${n / 1024} ТБ` : `${n} ГБ`;
  const num = v => Number(v).toLocaleString("ru-RU");
  const AZN = window.PHONE_PRICES_AZN;
  const azn = p => AZN[p.id] ?? null;
  const launch = p => p.priceUSD ? `$${num(p.priceUSD)}` : (p.priceNote || "—");
  // Rates against the dollar. Start values: Central Bank of Azerbaijan, 24 Dec 2026. The page then uses
  // today's rate from open.er-api.com (same cache as the currency converter); a wild value is ignored.
  const FX = { AZN: 1.7, EUR: 0.936, CNY: 6.682, INR: 92.9 };
  function useRates(rates) {
    let changed = false;
    for (const k in FX) {
      const v = +(+rates?.[k]).toFixed(k === "AZN" ? 3 : 2);
      if (v > FX[k] / 3 && v < FX[k] * 3 && v !== FX[k]) { FX[k] = v; changed = true; }
    }
    return changed;
  }
  const showRate = () => { const e = document.getElementById("usd-rate"); if (e) e.textContent = FX.AZN.toFixed(2).replace(".", ","); };
  if (window.Site) {
    const saved = Site.store.get("rates", null);
    if (saved) useRates(saved.rates);
    showRate();
    if (!saved || Date.now() > saved.time_next_update_unix * 1000) fetch("https://open.er-api.com/v6/latest/USD").then(x => x.json()).then(d => {
      if (d.result !== "success") return;
      Site.store.set("rates", { rates: d.rates, time_last_update_unix: d.time_last_update_unix, time_next_update_unix: d.time_next_update_unix });
      if (useRates(d.rates)) { showRate(); window.COMPARE.refresh?.(); }
    }).catch(() => {});
  }

  const usd = p => azn(p) ? Math.round(azn(p) / FX.AZN) : null;
  const round10 = v => Math.round(v / 10) * 10;
  const SIGN = { "€": "EUR", "¥": "CNY", "₹": "INR" };
  const startPrice = p => {
    if (p.priceUSD) return `$${num(p.priceUSD)}`;
    const m = /^([€¥₹])([\d\s,]+)/.exec(p.priceNote);
    return m ? `≈ $${num(round10(m[2].replace(/\D/g, "") / FX[SIGN[m[1]]]))}` : p.priceNote;
  };
  const price = p => azn(p) ? `от $${num(usd(p))}` : /неизвестна/.test(p.priceNote) ? p.priceNote : `на старте ${startPrice(p)}`;
  const unit = (u, d) => v => v == null ? (d || "—") : `${String(v).replace(".", ",")}${u}`;
  const FORM = { Bar: "Моноблок", Foldable: "Складной", Flip: "Раскладушка" };

  // Photos of the BACK of each phone: files on Wikimedia Commons. A phone without
  // a good one keeps the drawn back panel below. Models with the same design in another size share a photo.
  const BACKS = {
    "iphone-18-pro-max": "IPhone 18 Pro Max rear.jpg",
    "iphone-18-pro": "IPhone 18 Pro rear.jpg",
    "galaxy-s26-ultra": "Galaxy S26 Ultra - 2.jpg",
    "galaxy-s26-plus": "Samsung Galaxy S26 Plus rear.jpg",
    "galaxy-s26": "Samsung Galaxy S26 rear.jpg",
    "galaxy-z-fold8-ultra": "Samsung Galaxy Z Fold8 Ultra rear.jpg",
    "galaxy-z-fold8": "Samsung Galaxy Z Fold8 rear.jpg",
    "galaxy-z-flip8": "Galaxy Z Flip8 - 2.jpg",
    "pixel-11-pro-xl": "Pixel 11 Pro XL back (Canyon).svg",
    "pixel-11-pro": "Pixel 11 Pro back (Olive).svg",
    "pixel-11": "Pixel 11 back (Hibiscus).svg",
    "iphone-17-pro-max": "IPhone 17 Pro Max (Cosmic Orange) - Backside.jpg",
    "iphone-17-pro": "IPhone 17 Pro backside (Deep Blue) (Oct 1, 2025).jpg",
    "iphone-air": "IPhone Air (Cloud White) - Backside.jpg",
    "iphone-17": "IPhone 17 (Lavender) - Backside.jpg",
    "iphone-15-plus": "Apple iPhone 15 Pink - back view (November 1, 2024).jpg",
    "iphone-14-plus": "IPhone 14 Plus yellow.jpg",
    "iphone-13": "IPhone 13.jpg",
    "iphone-13-mini": "IPhone 13 Mini Grün Freigestellt.png",
    "iphone-12": "IPhone 12 - 3.jpg",
    "iphone-12-mini": "IPhone 12 mini.jpg",
    "iphone-12-pro": "IPhone 12 Pro - 3.jpg",
    "iphone-12-pro-max": "IPhone 12 Pro Max - 3.jpg",
    "iphone-11-pro": "20191227 iPhone 11 Pro 3.jpg",
    "iphone-xs-max": "IPhone XS Max gold & Cappuccino 20180921.jpg",
    "iphone-8-plus": "IPhone 8 Plus silver.jpg",
    "iphone-6s-plus": "IPhone 6s backside (Silver) (Oct 1, 2025).jpg",
    "iphone-6-plus": "Apple iPhone 6 (Gold) - Back.jpg",
    "iphone-5s": "IPhone 5S (10575698015).jpg",
    "iphone-5": "Iphone 5 análisis xataka 03.jpg",
    "iphone-4": "IPhone 4 - back.jpg",
    "iphone-16-pro-max": "IPhone 16 Pro Max Desert Titanium Rear.png",
    "iphone-16-pro": "Back view of iPhone 16 Pro White Titanium.jpg",
    "iphone-16-plus": "Back view of iPhone 16 Plus Teal.jpg",
    "iphone-16": "IPhone 16 Ultramarine Rear.png",
    "iphone-16e": "IPhone 16e black rear view.jpg",
    "iphone-15-pro-max": "Back view of iPhone 15 Pro Max Natural Titanium.jpg",
    "iphone-15-pro": "Back view of iPhone 15 Pro Natural titanium.jpg",
    "iphone-15": "Back view of iPhone 15 blue.jpg",
    "iphone-14-pro-max": "Back view of iPhone 14 Pro Max Deep Purple.jpg",
    "iphone-14-pro": "Back of the iPhone 14 Pro.jpg",
    "iphone-14": "Back view of iPhone 14 Blue.jpg",
    "iphone-13-pro-max": "Back view of iPhone 13 Pro Max Gold.jpg",
    "iphone-13-pro": "Back of the iPhone 13 Pro.jpg",
    "iphone-se-3": "Back of the iPhone SE (3rd generation).jpg",
    "iphone-11": "Back view of iPhone 11 white.jpg",
    "iphone-11-pro-max": "Scan of back of iPhone 11 Pro Max Space Grey.jpg",
    "iphone-xs": "Apple iPhone XS, rear (gold).jpg",
    "iphone-xr": "Back view of iPhone XR white.jpg",
    "iphone-x": "Apple iPhone X - back (8111).jpg",
    "iphone-8": "IPhone 8 silver with white rear.jpg",
    "iphone-7-plus": "IPhone 7 Plus Black dual camera back.jpg",
    "iphone-7": "IPhone 7 - A1778 Rose Gold - Back (retouch) (transparent BG no shadow).png",
    "iphone-se-1": "IPhone SE rose gold rear.png",
    "iphone-se-2": "IPhone SE 4.7\" product red back.jpg",
    "iphone-6s": "IPhone 6s rear, Space Gray.jpg",
    "iphone-6": "Apple iPhone 6 (Silver) - Back.jpg",
    "iphone-5c": "IPhone 5C - back.jpg",
    "iphone-4s": "IPhone 4s Rear Side.jpg",
    "iphone-3gs": "IPhone 3G S back.jpg",
    "iphone-3g": "IPhone 3G rear.jpg",
    "iphone-2007": "Original iPhone rear.jpg",
    "galaxy-s25-ultra": "Rear view of the Samsung Galaxy S25 Ultra smartphone.jpg",
    "galaxy-s24-ultra": "Back view of Samsung Galaxy S24 Ultra Black.jpg",
    "galaxy-s23-ultra": "Back view of Samsung Galaxy S23 Ultra Green.jpg",
    "galaxy-s22-ultra": "Back of the Samsung Galaxy S22 Ultra.jpg",
    "galaxy-s21": "Samsung Galaxy S21 back.jpg",
    "galaxy-note9": "Rear of a blue Samsung Galaxy Note 9 (Lavender Purple).jpg",
    "galaxy-s10-plus": "Samsung Galaxy S10+ back side Blue version.jpg",
    "galaxy-s6": "Samsung Galaxy S6 (Gold Platinum) - Back.jpg",
    "galaxy-s4": "Samsung Galaxy S4 (White Frost) - Back.jpg",
    "galaxy-s3": "Samsung Galaxy S III (Titanium Grey) - Back.jpg",
    "galaxy-s2": "Samsung Galaxy S II black back.jpg",
    "galaxy-s1": "Samsung Galaxy S (Metallic Black) - Back.jpg",
    "galaxy-a50": "Samsung Galaxy A50 back.jpg",
    "galaxy-a35": "Samsung Galaxy A35 5G Phone (Back).jpg",
    "pixel-10-pro-xl": "Pixel 10 Pro XL back (Moonstone).svg",
    "pixel-10-pro": "Pixel 10 Pro back (Moonstone).svg",
    "pixel-10": "Pixel 10 back (Indigo).svg",
    "pixel-10-pro-fold": "Pixel 10 Pro Fold back (Moonstone).svg",
    "pixel-9a": "Pixel 9a back.jpg",
    "pixel-9-pro-xl": "Google Pixel 9 Pro XL (back).jpg",
    "pixel-8-pro": "Google Pixel 8 Pro back (Bay).svg",
    "pixel-8": "Google Pixel 8 Rose rear.jpg",
    "pixel-7-pro": "Google Pixel 7 Pro back (Hazel).svg",
    "pixel-6-pro": "Google Pixel 6 Pro back (Cloudy White).svg",
    "pixel-6": "Google Pixel 6 Sorta Seafoam rear.jpg",
    "pixel-5": "Google Pixel 5 back.jpg",
    "pixel-4": "Pixel 4 back schematic.svg",
    "nexus-5": "NEXUS 5-back PNr°0412.jpg",
    "oneplus-7-pro": "Oneplus 7 Pro back 2019.jpg",
    "oneplus-one": "OnePlus One 64GB Black Back (16228477873).jpg",
    "redmi-note-10-pro": "Redmi Note 10 Pro Back.jpg",
    "nothing-phone-2a": "Back of Nothing phone (2a) mock-up.jpg",
    "honor-400": "Honor 400 backside.jpg",
    "huawei-mate-60-pro": "Back view of Huawei Mate 60 Pro Black.jpg",
    "huawei-pura-70-ultra": "Back view of the Huawei Pura 70 Ultra phone.jpg",
    "oppo-find-x8-pro": "OPPO Find X8 Pro white back.png",
    "htc-one-m7": "HTC One back 01.JPG",
    "galaxy-z-flip6": "三星Galaxy Z Flip6.png",
    "galaxy-z-fold6": "Samsung Galaxy Z Fold6.png",
    "pixel-9-pro": "Google Pixel 9 Pro XL (back).jpg",
    "galaxy-s25-edge": "Samsung Galaxy S25 Edge (2).jpg",
    "galaxy-s25": "第一手！Samsung Galaxy S25系列拿到了：5个升级！S Pen不支持蓝牙了.jpg",
    "galaxy-z-fold7": "Samsung Galaxy Z Fold 7 - 2.jpg",
    "galaxy-z-flip7": "Samsung Galaxy Z Flip 7 - 2.jpg",
    "galaxy-a56": "Galaxy A56.png",
    "galaxy-s24-plus": "Samsung Galaxy s24 series.jpg",
    "galaxy-s24": "Samsung Galaxy s24 series 4.jpg",
    "galaxy-s24-fe": "Galaxy S24 FE.png",
    "galaxy-s23": "Galaxy s23.jpg",
    "galaxy-z-fold5": "Samsung Galaxy Z Fold 4.jpg",
    "galaxy-z-flip5": "三星Galaxy Z Flip6.png",
    "galaxy-a55": "Samsung Galaxy A35 5G Phone (Back).jpg",
    "galaxy-a36": "Galaxy A56.png",
    "galaxy-a16": "Samsung Galaxy A14 5G.jpg",
    "galaxy-s21-ultra": "SAMSUNG Galaxy S21 Ultra(1).jpg",
    "galaxy-note20-ultra": "Samsung Galaxy Note 9 (SM-N960F) and Samsung Galaxy Note 20 Ultra 5G (SM-N986B) in Poland, May 2021.jpg",
    "galaxy-s20-ultra": "Rückseite Galaxy S20 Ultra 20200305.jpg",
    "galaxy-s20": "Samsung Galaxy S20.jpg",
    "galaxy-note10-plus": "Galaxy Note 10+.png",
    "galaxy-s10": "SAMSUNG Galaxy S10 5G (4).jpg",
    "galaxy-s9": "Samsung Galaxy S8+ Coral Blue.jpg",
    "galaxy-s8": "Samsung Galaxy S8+ Coral Blue.jpg",
    "galaxy-s7": "Samsung Galaxy S7.jpg",
    "galaxy-s5": "Samsung Galaxy S5.jpg",
    "galaxy-a52": "Back of the Samsung Galaxy A53 5G.jpg",
    "galaxy-a51": "Samsung galaxy A51.jpg",
    "oneplus-13": "OnePlus 13 back.jpg",
    "oneplus-13r": "OnePlus 13R back.jpg",
    "oneplus-12": "OnePlus 13R back.jpg",
    "oneplus-11": "OnePlus 13R back.jpg",
    "oneplus-open": "OnePlus Open.jpg",
    "oneplus-nord-4": "OnePlus Nord 5 back.jpg",
    "oneplus-9-pro": "OnePlus 9 Pro back.jpg",
    "oneplus-6t": "Oneplus 7 Pro back 2019.jpg",
    "xiaomi-15-ultra": "Xiaomi 15 Ultra 002.jpg",
    "xiaomi-15": "Xiaomi 15 (54239541799).jpg",
    "xiaomi-14-ultra": "Xiaomi 15 Ultra 002.jpg",
    "xiaomi-14": "Xiaomi 14 rear (July 10, 2026).jpg",
    "xiaomi-14t-pro": "Xiaomi 14T Pro.jpg",
    "xiaomi-mi-11": "Xiaomi 11 lite 5g ne.jpg",
    "redmi-note-8": "Redmi Note 8.jpg",
    "redmi-note-7": "Xiaomi Redmi Note 7 4 GB Blue.jpg",
    "xiaomi-mi-9": "Xiaomi MI 9 backpanel blue.jpg",
    "poco-f1": "Xiaomi Pocophone F1.jpg",
    "nothing-phone-3": "半夜首发！第一手拿到了Nothing Phone (3) ！灯条没了、背后多一个screen！-00.00.33.095.png",
    "nothing-phone-3a": "Back of Nothing phone (2a) mock-up.jpg",
    "nothing-phone-2": "Nothing phone (2) (Booredatwork.com) 010.png",
    "pixel-9": "Google Pixel 9 (Peony) rear.svg",
    "pixel-9-pro-fold": "Google Pixel 9 Pro Fold (Porcelain) rear folded.svg",
    "pixel-8a": "Rear view of Pixel 8a.jpg",
    "pixel-7a": "Google Pixel 7A.jpg",
    "pixel-3": "Google Pixel White 01.jpg",
    "pixel-2": "Google Pixel White 01.jpg",
    "pixel-1": "Google Pixel White 01.jpg",
    "redmi-note-14-pro-plus": "Redmi Note 14 ProPlus.jpg",
    "redmi-note-14-pro": "Redmi Note 15 Pro backside.jpg",
    "redmi-note-13": "Redmi Note 12 back.jpg",
    "poco-f7-pro": "POCO F8 Pro back.jpg",
    "poco-x7-pro": "Poco X7 Phone.png",
    "xperia-1-vii": "Sony Xperia 1 V.png",
    "xperia-1-vi": "Sony Xperia 1 V.png",
    "xperia-10-vi": "SONY Xperia 5 III (SOG05) Frost Silver Backside.jpg",
    "xperia-z": "Sony Xperia Z1 Black C6903 rear.JPG",
    "razr-ultra-2025": "Motorola Razr 70 Ultra back.jpg",
    "razr-2025": "Motorola razr 40 - 3.jpg",
    "moto-edge-2025": "Motorola Edge 70 back.jpg",
    "moto-g85": "Motorola Edge 50 Neo Nautical Blue Rear View.png",
    "moto-g-1": "Motorola Moto G 2014 (15060889067).jpg",
    "huawei-mate-x6": "Huawei Mate X6 Red (2024-11-30).jpg",
    "huawei-p30-pro": "Huawei P30 Pro.jpg",
    "huawei-p20-pro": "Huawei P20 Pro.jpg",
    "honor-magic7-pro": "Honor Magic7 RSR Porsche Design backside (May 1, 2025).jpg",
    "honor-magic-v3": "Honor Magic V3 Series (May 1, 2025).jpg",
    "vivo-x200-pro": "Vivo X200 Pro blue.png",
    "realme-gt-7-pro": "Realme GT2 back.jpg",
    "rog-phone-9-pro": "ROG Phone 9.jpg",
    "zenfone-11-ultra": "ROG Phone 9.jpg",
    "fairphone-5": "Fairphone 5.png",
    "lg-g6": "LG G6 제품사진3.jpg",
    "lumia-1020": "Nokia Lumia 1020.jpg"
  };
  // Part of the picture to show when the phone fills only a piece of it: [x, y, width, height] as fractions, then rotation.
  const CROPS = {
    "galaxy-z-fold8-ultra": [0.02, 0.17, 0.45, 0.74, 0],
    "galaxy-z-fold8": [0.04, 0.25, 0.47, 0.55, 0],
    "galaxy-z-flip8": [0.2, 0.19, 0.71, 0.65, 0],
    "galaxy-s26-ultra": [0.24, 0.02, 0.63, 0.96, 0],
    "lg-g6": [0.385, 0.04, 0.49, 0.82, 0],
    "fairphone-5": [0.155, 0.01, 0.295, 0.92, 0],
    "galaxy-s25-edge": [0.36, 0.4, 0.24, 0.42, 0],
    "galaxy-s25": [0.15, 0.09, 0.2, 0.77, 0],
    "galaxy-z-flip7": [0.05, 0, 0.9, 0.6, 0],
    "galaxy-s24-plus": [0.03, 0.08, 0.28, 0.92, 0],
    "galaxy-s24": [0.3, 0.04, 0.55, 0.92, 0],
    "galaxy-note20-ultra": [0.5, 0.02, 0.42, 0.98, 0],
    "galaxy-s20-ultra": [0.09, 0.15, 0.8, 0.67, 90],
    "galaxy-s20": [0.48, 0.18, 0.5, 0.8, 0],
    "galaxy-s7": [0.18, 0.14, 0.62, 0.78, 0],
    "galaxy-s5": [0.18, 0, 0.7, 1, 0],
    "galaxy-a51": [0.1, 0.08, 0.73, 0.82, -90],
    "xiaomi-15": [0, 0.21, 0.82, 0.63, -90],
    "redmi-note-7": [0.02, 0.18, 0.52, 0.78, 0],
    "nothing-phone-3": [0.3, 0.1, 0.35, 0.76, 0],
    "nothing-phone-2": [0.33, 0.1, 0.42, 0.9, 0],
    "pixel-8a": [0.24, 0, 0.56, 1, 0],
    "pixel-7a": [0, 0.36, 0.76, 0.62, 0],
    "pixel-1": [0.08, 0.12, 0.86, 0.78, 0],
    "redmi-note-14-pro-plus": [0.54, 0.1, 0.36, 0.64, 0],
    "poco-x7-pro": [0, 0.01, 0.48, 0.97, 0],
    "xperia-1-vi": [0, 0, 0.455, 1, 0],
    "xperia-10-vi": [0.14, 0.02, 0.74, 0.96, 0],
    "huawei-p30-pro": [0.55, 0, 0.36, 1, 0],
    "huawei-p20-pro": [0.4, 0.02, 0.4, 0.98, 0],
    "honor-magic-v3": [0.12, 0.33, 0.14, 0.34, 0],
    "rog-phone-9-pro": [0.47, 0.12, 0.47, 0.78, 0],
    "zenfone-11-ultra": [0.05, 0.12, 0.47, 0.78, 0],
    "lumia-1020": [0.08, 0.06, 0.86, 0.86, 0],
    "xperia-1-vii": [0, 0, 0.455, 1, 0],
    "honor-magic7-pro": [0.35, 0.12, 0.4, 0.86, 0],
    "pixel-3": [0.08, 0.12, 0.86, 0.78, 0],
    "pixel-2": [0.08, 0.12, 0.86, 0.78, 0]
  };
  // No free photo of this exact model exists: the card says which close relative is shown.
  const RELATIVES = {
    "galaxy-s24-plus": "серия Galaxy S24",
    "galaxy-s24": "серия Galaxy S24",
    "galaxy-s10": "Galaxy S10 5G",
    "galaxy-s8": "Galaxy S8+",
    "galaxy-a52": "Galaxy A53",
    "oneplus-12": "OnePlus 13R",
    "oneplus-11": "OnePlus 13R",
    "oneplus-nord-4": "OnePlus Nord 5",
    "nothing-phone-3a": "Nothing Phone (2a)",
    "redmi-note-13": "Redmi Note 12",
    "poco-f7-pro": "POCO F8 Pro",
    "poco-x7-pro": "POCO X7",
    "xperia-1-vii": "Xperia 1 V",
    "xperia-1-vi": "Xperia 1 V",
    "xperia-10-vi": "Xperia 5 III",
    "razr-ultra-2025": "Razr 70 Ultra",
    "razr-2025": "Razr 40",
    "moto-edge-2025": "Edge 70",
    "moto-g85": "Edge 50 Neo",
    "realme-gt-7-pro": "Realme GT 2",
    "rog-phone-9-pro": "ROG Phone 9",
    "zenfone-11-ultra": "ROG Phone 9",
    "galaxy-a36": "Galaxy A56",
    "galaxy-a55": "Galaxy A35",
    "galaxy-a16": "Galaxy A14",
    "galaxy-s9": "Galaxy S8+",
    "galaxy-z-fold5": "Galaxy Z Fold4",
    "galaxy-z-flip5": "Galaxy Z Flip6",
    "xiaomi-14-ultra": "Xiaomi 15 Ultra",
    "xiaomi-mi-11": "Xiaomi 11 Lite",
    "oneplus-6t": "OnePlus 7 Pro",
    "redmi-note-14-pro": "Redmi Note 15 Pro",
    "xperia-z": "Xperia Z1",
    "moto-g-1": "Moto G (2014)",
    "honor-magic7-pro": "Magic7 RSR",
    "pixel-3": "Pixel (2016)",
    "pixel-2": "Pixel (2016)"
  };
  if (window.WikiPhotos) WikiPhotos({
    key: "phone-backs-v9",
    files: BACKS, crops: CROPS, notes: RELATIVES,
    alt: id => { const p = P.find(x => x.id === id); return `${p.model.startsWith(p.brand) ? "" : p.brand + " "}${p.model}${RELATIVES[id] ? `: на фото ${RELATIVES[id]}` : ""}`; }
  });

  // Neutral back panel with as many lenses as the phone has (not a drawing of the real model).
  function backArt(p) {
    if (p.form !== "Bar") return "<i></i>";
    const tele = p.cam.tele ? p.cam.tele.split("+").length : 0, n = Math.min(4, 1 + (p.cam.ultra ? 1 : 0) + tele);
    const old = p.released < "2016", id = `bk-${p.id}`;
    const lens = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0b0c0e" stroke="#7a7b82" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${r * .45}" fill="#25324a"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .16}" fill="#cfd6e4"/>`;
    const spots = n === 1 ? [[14, 15]] : n === 2 ? [[14, 15], [14, 28]] : n === 3 ? [[14, 15], [14, 28], [26, 21.5]] : [[14, 15], [14, 28], [26, 15], [26, 28]];
    const r = n === 1 ? 4.4 : 5, w = n > 2 ? 29 : 16, h = n > 1 ? 30 : 16;
    return `<svg class="back" viewBox="0 0 60 120"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a5c64"/><stop offset=".55" stop-color="#34353b"/><stop offset="1" stop-color="#1d1e22"/></linearGradient></defs>
      <rect x="1" y="1" width="58" height="118" rx="${old ? 8 : 11}" fill="url(#${id})" stroke="rgba(255,255,255,.28)"/>
      ${n > 1 ? `<rect x="6" y="6.5" width="${w}" height="${h}" rx="7" fill="rgba(0,0,0,.28)" stroke="rgba(255,255,255,.12)"/>` : ""}
      ${spots.map(([x, y]) => lens(x, y, r)).join("")}<circle cx="${n === 3 ? 26 : n === 1 ? 24 : n === 2 ? 27 : 40}" cy="${n === 3 ? 11 : 15}" r="1.7" fill="#fff3d6"/></svg>`;
  }

  window.COMPARE = {
    items: P,
    noun: ["телефон", "телефона", "телефонов"],
    icon: "phone",
    caption: key => `${P.length} ${Site.plural(P.length, ["телефон", "телефона", "телефонов"])} · ${new Set(P.map(p => p.brand)).size} брендов · ${key} — поиск`,
    presets: {
      apple: ["iphone-18-pro-max", "iphone-18-pro", "iphone-air", "iphone-17"],
      android: ["galaxy-s26-ultra", "pixel-11-pro-xl", "oneplus-13", "xiaomi-15-ultra"]
    },
    selects: [
      { id: "brand", all: "Все бренды", get: p => p.brand },
      { id: "form", all: "Все типы", get: p => FORM[p.form] },
      { id: "year", all: "Все годы", get: p => p.released.slice(0, 4) }
    ],
    range: { label: "Новый до", step: 50, get: usd, fmt: v => `$${num(v)}` },
    sorts: [
      { id: "new", label: "Сначала новые", cmp: (a, b) => b.released.localeCompare(a.released) },
      { id: "old", label: "Сначала старые", cmp: (a, b) => a.released.localeCompare(b.released) },
      { id: "cheap", label: "Сначала дешёвые", cmp: (a, b) => (usd(a) ?? 1e9) - (usd(b) ?? 1e9) },
      { id: "pricey", label: "Сначала дорогие", cmp: (a, b) => (usd(b) ?? -1) - (usd(a) ?? -1) },
      { id: "battery", label: "Большая батарея", cmp: (a, b) => (b.battery ?? 0) - (a.battery ?? 0) },
      { id: "screen", label: "Большой экран", cmp: (a, b) => b.display.size - a.display.size },
      { id: "light", label: "Самые лёгкие", cmp: (a, b) => a.weight - b.weight }
    ],
    name: p => p.model,
    kicker: p => p.brand,
    sub: price,
    search: p => `${p.brand} ${p.model} ${p.chip} ${FORM[p.form]}`,
    arg: p => `${p.chip} · ${String(p.display.size).replace(".", ",")}″ · ${price(p)}`,
    keys: p => [
      ["Экран", `${String(p.display.size).replace(".", ",")}″ · ${p.display.refresh} Гц`],
      ["Процессор", p.chip],
      ["Камера", `${p.cam.main} Мп${p.cam.zoom > 1 ? ` · зум ${String(p.cam.zoom).replace(".", ",")}×` : ""}`],
      ["Батарея", p.battery ? `${num(p.battery)} мА·ч` : "не раскрыта"]
    ],
    art: (p, small) => `<div class="art photo phone-photo ${small ? "sm" : ""} ${p.form.toLowerCase()}" data-photo="${p.id}"><span class="sil" aria-hidden="true">${backArt(p)}</span></div>`,
    specs: [
      { group: "Общее", rows: [
        { label: "Новый в Азербайджане", val: usd, fmt: (v, p) => v == null ? "нет свежей цены" : `от $${num(v)} (${num(azn(p))} ₼)`, better: "low" },
        { label: "Цена на старте", val: p => p.priceUSD, fmt: (v, p) => launch(p), better: "low" },
        { label: "Выход", val: p => p.released, fmt: fmtDate },
        { label: "Тип", val: p => FORM[p.form] },
        { label: "Система", val: p => p.os },
        { label: "Обновления безопасности", val: p => p.updates, fmt: v => v == null ? "не указано" : `${v} лет`, better: "high" }
      ]},
      { group: "Экран", rows: [
        { label: "Диагональ", val: p => p.display.size, fmt: unit("″"), better: "high" },
        { label: "Разрешение", val: p => p.display.res[0] * p.display.res[1], fmt: (v, p) => `${p.display.res[0]} × ${p.display.res[1]}`, better: "high" },
        { label: "Частота", val: p => p.display.refresh, fmt: unit(" Гц"), better: "high" },
        { label: "Пиковая яркость", val: p => p.display.nits, fmt: v => v ? `${num(v)} нит` : "—", better: "high" },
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
        { label: "Фронтальная", val: p => p.cam.front, fmt: unit(" Мп", "нет"), better: "high" }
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
