/*
 * Car catalog for the comparison tool.
 * Figures are approximate manufacturer data for the listed engine/gearbox version.
 * Versions differ by market; use null when a value isn't known.
 *
 * power hp (л.с.) · torque Nm · accel 0–100 km/h s · vmax km/h · fuel l/100 km (combined)
 * range km (EVs) · sizes mm · weight kg (curb) · trunk l · tank l
 */
window.CARS = [
  { id: "lada-granta", brand: "Lada", model: "Granta", gen: "седан, с 2018", country: "Россия", body: "Седан", shape: "sedan", from: 2018,
    engine: "1.6 бензин", fuelType: "Бензин", power: 90, torque: 143, accel: 11.6, vmax: 170, fuel: 6.8, range: null,
    drive: "Передний", gearbox: "5-ст. механика", length: 4280, width: 1700, height: 1500, wheelbase: 2476, clearance: 180, weight: 1160, trunk: 520, tank: 50 },
  { id: "lada-vesta", brand: "Lada", model: "Vesta", gen: "седан, 2015–2022", country: "Россия", body: "Седан", shape: "sedan", from: 2015,
    engine: "1.6 бензин", fuelType: "Бензин", power: 106, torque: 148, accel: 11.8, vmax: 178, fuel: 6.9, range: null,
    drive: "Передний", gearbox: "5-ст. механика", length: 4410, width: 1764, height: 1497, wheelbase: 2635, clearance: 178, weight: 1230, trunk: 480, tank: 55 },
  { id: "lada-niva-legend", brand: "Lada", model: "Niva Legend", gen: "3 двери, с 1977", country: "Россия", body: "Внедорожник", shape: "suv", from: 1977,
    engine: "1.7 бензин", fuelType: "Бензин", power: 83, torque: 129, accel: 17.0, vmax: 142, fuel: 9.9, range: null,
    drive: "Полный", gearbox: "5-ст. механика", length: 3740, width: 1680, height: 1640, wheelbase: 2200, clearance: 200, weight: 1285, trunk: 265, tank: 42 },
  { id: "kia-rio", brand: "Kia", model: "Rio", gen: "4-е поколение, 2017–2022", country: "Южная Корея", body: "Седан", shape: "sedan", from: 2017,
    engine: "1.6 бензин", fuelType: "Бензин", power: 123, torque: 151, accel: 11.2, vmax: 192, fuel: 6.6, range: null,
    drive: "Передний", gearbox: "6-ст. автомат", length: 4400, width: 1740, height: 1470, wheelbase: 2600, clearance: 160, weight: 1198, trunk: 480, tank: 50 },
  { id: "vw-polo", brand: "Volkswagen", model: "Polo", gen: "лифтбек, с 2020", country: "Германия", body: "Лифтбек", shape: "hatch", from: 2020,
    engine: "1.6 бензин", fuelType: "Бензин", power: 110, torque: 155, accel: 11.9, vmax: 184, fuel: 6.2, range: null,
    drive: "Передний", gearbox: "6-ст. автомат", length: 4483, width: 1706, height: 1471, wheelbase: 2552, clearance: 163, weight: 1215, trunk: 550, tank: 55 },
  { id: "skoda-octavia", brand: "Škoda", model: "Octavia", gen: "A8, с 2020", country: "Чехия", body: "Лифтбек", shape: "hatch", from: 2020,
    engine: "1.4 турбо", fuelType: "Бензин", power: 150, torque: 250, accel: 8.6, vmax: 220, fuel: 6.1, range: null,
    drive: "Передний", gearbox: "8-ст. автомат", length: 4689, width: 1829, height: 1470, wheelbase: 2686, clearance: null, weight: 1365, trunk: 600, tank: 50 },
  { id: "toyota-camry", brand: "Toyota", model: "Camry", gen: "XV70, 2017–2024", country: "Япония", body: "Седан", shape: "sedan", from: 2017,
    engine: "2.5 бензин", fuelType: "Бензин", power: 200, torque: 243, accel: 8.7, vmax: 210, fuel: 7.6, range: null,
    drive: "Передний", gearbox: "8-ст. автомат", length: 4885, width: 1840, height: 1445, wheelbase: 2825, clearance: 155, weight: 1550, trunk: 493, tank: 60 },
  { id: "toyota-rav4", brand: "Toyota", model: "RAV4", gen: "XA50, с 2019", country: "Япония", body: "Кроссовер", shape: "suv", from: 2019,
    engine: "2.0 бензин", fuelType: "Бензин", power: 149, torque: 206, accel: 11.0, vmax: 180, fuel: 7.3, range: null,
    drive: "Полный", gearbox: "Вариатор", length: 4600, width: 1855, height: 1685, wheelbase: 2690, clearance: 195, weight: 1615, trunk: 580, tank: 55 },
  { id: "bmw-330i", brand: "BMW", model: "330i", gen: "G20, с 2019", country: "Германия", body: "Седан", shape: "sedan", from: 2019,
    engine: "2.0 турбо", fuelType: "Бензин", power: 258, torque: 400, accel: 5.8, vmax: 250, fuel: 6.4, range: null,
    drive: "Задний", gearbox: "8-ст. автомат", length: 4709, width: 1827, height: 1442, wheelbase: 2851, clearance: null, weight: 1545, trunk: 480, tank: 59 },
  { id: "mercedes-c200", brand: "Mercedes-Benz", model: "C 200", gen: "W206, с 2021", country: "Германия", body: "Седан", shape: "sedan", from: 2021,
    engine: "1.5 турбо + мягкий гибрид", fuelType: "Бензин", power: 204, torque: 300, accel: 7.3, vmax: 246, fuel: 6.9, range: null,
    drive: "Задний", gearbox: "9-ст. автомат", length: 4751, width: 1820, height: 1438, wheelbase: 2865, clearance: null, weight: 1640, trunk: 455, tank: 66 },
  { id: "tesla-model-3", brand: "Tesla", model: "Model 3 Long Range", gen: "с 2024", country: "США", body: "Седан", shape: "sedan", from: 2024,
    engine: "Два электромотора", fuelType: "Электро", power: null, torque: null, accel: 4.4, vmax: 201, fuel: null, range: 629,
    drive: "Полный", gearbox: "Редуктор", length: 4720, width: 1850, height: 1441, wheelbase: 2875, clearance: 138, weight: 1828, trunk: 594, tank: null },
  { id: "geely-monjaro", brand: "Geely", model: "Monjaro", gen: "с 2022", country: "Китай", body: "Кроссовер", shape: "suv", from: 2022,
    engine: "2.0 турбо", fuelType: "Бензин", power: 238, torque: 350, accel: 7.7, vmax: 215, fuel: 8.1, range: null,
    drive: "Полный", gearbox: "8-ст. автомат", length: 4770, width: 1895, height: 1689, wheelbase: 2845, clearance: 200, weight: 1765, trunk: null, tank: 62 }
];

(function () {
  const A = window.CARS;
  const num = v => Number(v).toLocaleString("ru-RU");
  const dec = v => String(v).replace(".", ",");
  const unit = (u, d) => v => v == null ? (d || "—") : `${typeof v === "number" ? (Number.isInteger(v) ? num(v) : dec(v)) : v}${u}`;

  const SHAPES = {
    sedan: "M6 36 L10 27 Q14 23 24 22 L40 21 L52 11.5 Q56 9 62 9 L80 9 Q86 9 90 13 L98 21 L108 23 Q114 24 115 29 L116 36 Z",
    hatch: "M6 36 L9 27 Q11 23 19 22 L35 21 L47 11 Q50 8.5 55 8.5 L92 8.5 Q97 8.5 99 12 L107 23 Q111 25 111 29 L111 36 Z",
    suv: "M5 36 L6 25 Q7 21 13 20 L29 19 L39 7 Q41 5 45 5 L93 5 Q98 5 101 9 L109 19 Q115 20 116 25 L117 36 Z"
  };
  const WIN = {
    sedan: "M44 21 L54 12.5 Q57 11 61 11 L71 11 L71 21 Z M74 21 L74 11 L80 11 Q85 11 88 14 L94 21 Z",
    hatch: "M39 21 L49 12.5 Q52 10.5 56 10.5 L70 10.5 L70 21 Z M73 21 L73 10.5 L91 10.5 Q95 10.5 97 13 L101 21 Z",
    suv: "M33 19 L41 8.5 Q43 7 46 7 L66 7 L66 19 Z M69 19 L69 7 L92 7 Q96 7 99 10 L105 19 Z"
  };
  const silhouette = (p, small) => `<svg viewBox="0 0 122 46">
      <defs><linearGradient id="cb-${p.id}${small ? "s" : ""}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4b50"/><stop offset="1" stop-color="#17181b"/></linearGradient></defs>
      <path d="${SHAPES[p.shape]}" fill="url(#cb-${p.id}${small ? "s" : ""})" stroke="rgba(255,255,255,.16)" stroke-width=".6"/>
      <path d="${WIN[p.shape]}" fill="#0b0c0e" opacity=".85"/>
      <circle cx="29" cy="36" r="7.5" fill="#0b0c0e" stroke="#5a5b60" stroke-width="1.6"/><circle cx="29" cy="36" r="2.6" fill="#3a3b3f"/>
      <circle cx="95" cy="36" r="7.5" fill="#0b0c0e" stroke="#5a5b60" stroke-width="1.6"/><circle cx="95" cy="36" r="2.6" fill="#3a3b3f"/>
      <path d="M110 27 h5" stroke="#ff6b4a" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  // Photo from the model's English Wikipedia article (free-licensed image on Wikimedia Commons).
  const WIKI = {
    "lada-granta": ["Lada Granta"],
    "lada-vesta": ["Lada Vesta"],
    "lada-niva-legend": ["Lada Niva Legend", "Lada Niva"],
    "kia-rio": ["Kia Rio"],
    "vw-polo": ["Volkswagen Polo Sedan", "Volkswagen Polo"],
    "skoda-octavia": ["Škoda Octavia (Mk4)", "Škoda Octavia"],
    "toyota-camry": ["Toyota Camry (XV70)", "Toyota Camry"],
    "toyota-rav4": ["Toyota RAV4 (XA50)", "Toyota RAV4"],
    "bmw-330i": ["BMW 3 Series (G20)", "BMW 3 Series"],
    "mercedes-c200": ["Mercedes-Benz C-Class (W206)", "Mercedes-Benz C-Class"],
    "tesla-model-3": ["Tesla Model 3"],
    "geely-monjaro": ["Geely Monjaro", "Geely Xingyue L"]
  };
  const art = (p, small) => `<div class="art car photo ${small ? "sm" : ""}" data-photo="${p.id}">
      <span class="sil" aria-hidden="true">${silhouette(p, small)}</span></div>`;

  if (typeof document !== "undefined") {
  const CACHE_KEY = "car-photos-v1", TTL = 7 * 864e5;
  let cache = {};
  try { const c = JSON.parse(localStorage.getItem(CACHE_KEY)); if (c && Date.now() - c.t < TTL) cache = c.d; } catch {}
  const save = () => { try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), d: cache })); } catch {} };
  let batch = null;

  // One request for every car: the lead image of each model's English Wikipedia article.
  function loadAll() {
    const titles = [...new Set(Object.values(WIKI).flat())];
    const q = new URLSearchParams({ action: "query", prop: "pageimages", piprop: "thumbnail|name", pithumbsize: "640",
      redirects: "1", format: "json", formatversion: "2", origin: "*", titles: titles.join("|") });
    return fetch(`https://en.wikipedia.org/w/api.php?${q}`).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(j => {
      const alias = {};
      for (const m of [...(j.query?.normalized || []), ...(j.query?.redirects || [])]) alias[m.from] = m.to;
      const resolve = t => { let x = t, n = 0; while (alias[x] && n++ < 5) x = alias[x]; return x; };
      const pages = {};
      for (const pg of j.query?.pages || []) if (pg.thumbnail?.source && pg.pageimage) pages[pg.title] = pg;
      for (const [id, ts] of Object.entries(WIKI)) {
        const pg = ts.map(t => pages[resolve(t)]).find(Boolean);
        cache[id] = pg ? { src: pg.thumbnail.source, file: pg.pageimage } : null;
      }
      save();
    }).catch(() => {});
  }
  function photo(id) {
    if (id in cache) return Promise.resolve(cache[id]);
    return (batch ||= loadAll()).then(() => cache[id] || null);
  }
  function hydrate(el) {
    if (el.dataset.loaded) return;
    el.dataset.loaded = "1";
    const p = A.find(x => x.id === el.dataset.photo);
    photo(p.id).then(v => {
      if (!v) return;
      const img = new Image();
      img.alt = `${p.brand} ${p.model}`;
      img.decoding = "async";
      img.onload = () => { el.classList.add("has-photo"); };
      img.src = v.src;
      el.prepend(img);
      if (!el.classList.contains("sm")) {
        const a = document.createElement("a");
        a.className = "photo-credit"; a.href = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(v.file)}`;
        a.target = "_blank"; a.rel = "noopener"; a.textContent = "Фото: Wikimedia Commons";
        a.title = "Автор и лицензия фотографии";
        el.append(a);
      }
    });
  }
  const scan = () => document.querySelectorAll("[data-photo]:not([data-loaded])").forEach(hydrate);
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", scan);
  }

  window.COMPARE = {
    items: A,
    noun: ["машина", "машины", "машин"],
    icon: "car",
    cmdQuery: "toyota",
    searchPlaceholder: "Марка, модель или кузов…",
    caption: key => `${A.length} моделей · ${new Set(A.map(p => p.brand)).size} марок · ${key} — поиск`,
    presets: {
      people: ["lada-granta", "lada-vesta", "kia-rio", "vw-polo"],
      business: ["toyota-camry", "bmw-330i", "mercedes-c200", "tesla-model-3"]
    },
    selects: [
      { id: "brand", all: "Все марки", get: p => p.brand },
      { id: "body", all: "Все кузова", get: p => p.body },
      { id: "drive", all: "Любой привод", get: p => p.drive }
    ],
    range: { label: "Разгон до 100 не дольше", step: 1, get: p => p.accel, fmt: v => `${v} с` },
    sorts: [
      { id: "new", label: "Сначала новые", cmp: (a, b) => b.from - a.from },
      { id: "power", label: "Самые мощные", cmp: (a, b) => (b.power ?? 0) - (a.power ?? 0) },
      { id: "fast", label: "Быстрый разгон", cmp: (a, b) => a.accel - b.accel },
      { id: "eco", label: "Экономичные", cmp: (a, b) => (a.fuel ?? 0) - (b.fuel ?? 0) },
      { id: "trunk", label: "Большой багажник", cmp: (a, b) => (b.trunk ?? 0) - (a.trunk ?? 0) }
    ],
    name: p => `${p.brand} ${p.model}`,
    kicker: p => `${p.country} · ${p.gen}`,
    sub: p => `${p.engine}${p.power ? `, ${p.power} л.с.` : ""}`,
    search: p => `${p.brand} ${p.model} ${p.body} ${p.country} ${p.drive} ${p.fuelType}`,
    arg: p => `${p.body.toLowerCase()} · ${p.power ? p.power + " л.с." : p.fuelType.toLowerCase()} · 0–100 за ${dec(p.accel)} с`,
    keys: p => [
      ["Мощность", p.power ? `${p.power} л.с.` : "—"],
      ["0–100 км/ч", `${dec(p.accel)} с`],
      [p.fuel != null ? "Расход" : "Запас хода", p.fuel != null ? `${dec(p.fuel)} л/100 км` : `${p.range} км`],
      ["Привод", `${p.drive}, ${p.gearbox.toLowerCase()}`]
    ],
    art,
    specs: [
      { group: "Общее", rows: [
        { label: "Кузов", val: p => p.body },
        { label: "Поколение", val: p => p.gen },
        { label: "Страна марки", val: p => p.country },
        { label: "Двигатель", val: p => p.engine },
        { label: "Топливо", val: p => p.fuelType }
      ]},
      { group: "Динамика", rows: [
        { label: "Мощность", val: p => p.power, fmt: unit(" л.с."), better: "high" },
        { label: "Крутящий момент", val: p => p.torque, fmt: unit(" Н·м"), better: "high" },
        { label: "Разгон 0–100 км/ч", val: p => p.accel, fmt: unit(" с"), better: "low" },
        { label: "Макс. скорость", val: p => p.vmax, fmt: unit(" км/ч"), better: "high" }
      ]},
      { group: "Расход и запас хода", rows: [
        { label: "Расход (смешанный)", val: p => p.fuel, fmt: unit(" л/100 км"), better: "low" },
        { label: "Запас хода (электро)", val: p => p.range, fmt: unit(" км"), better: "high" },
        { label: "Бак", val: p => p.tank, fmt: unit(" л") }
      ]},
      { group: "Трансмиссия", rows: [
        { label: "Привод", val: p => p.drive },
        { label: "Коробка", val: p => p.gearbox }
      ]},
      { group: "Размеры и вес", rows: [
        { label: "Длина", val: p => p.length, fmt: unit(" мм") },
        { label: "Ширина", val: p => p.width, fmt: unit(" мм") },
        { label: "Высота", val: p => p.height, fmt: unit(" мм") },
        { label: "Колёсная база", val: p => p.wheelbase, fmt: unit(" мм"), better: "high" },
        { label: "Клиренс", val: p => p.clearance, fmt: unit(" мм"), better: "high" },
        { label: "Масса", val: p => p.weight, fmt: unit(" кг"), better: "low" },
        { label: "Багажник", val: p => p.trunk, fmt: unit(" л"), better: "high" }
      ]}
    ]
  };
})();
