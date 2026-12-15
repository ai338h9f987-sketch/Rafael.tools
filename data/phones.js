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
