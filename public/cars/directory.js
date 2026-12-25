/* "Все марки и модели": the full directory of makes, models and generations (models.js),
   with a photo per model and a link into the comparison where detailed specs exist. */
(function () {
  "use strict";
  const S = window.Site, esc = S.esc, $ = s => document.querySelector(s);
  const DATA = window.CAR_MODELS || [];
  const PAGE = 36;

  // Latin names for Wikipedia titles, and Russian spellings people search with.
  const LATIN = { "ГАЗ": "GAZ", "ЗАЗ": "ZAZ", "МАЗ": "MAZ", "Москвич": "Moskvitch", "УАЗ": "UAZ" };
  const RU = {
    Lada: "лада ваз жигули", Toyota: "тойота", Kia: "киа кия", Hyundai: "хендай хундай хёндэ", Volkswagen: "фольксваген вв",
    Skoda: "шкода", BMW: "бмв", "Mercedes-Benz": "мерседес мерс", Audi: "ауди", Renault: "рено", Nissan: "ниссан",
    Mitsubishi: "мицубиси митсубиси", Mazda: "мазда", Honda: "хонда", Lexus: "лексус", Haval: "хавал хавейл", Chery: "чери",
    Geely: "джили", Changan: "чанган", Tesla: "тесла", Ford: "форд", Chevrolet: "шевроле", Opel: "опель", Peugeot: "пежо",
    "Citroën": "ситроен", Subaru: "субару", Suzuki: "сузуки", Volvo: "вольво", Porsche: "порше", "Land Rover": "ленд ровер",
    Jeep: "джип", Infiniti: "инфинити", Daewoo: "дэу деу", Datsun: "датсун", Exeed: "эксид", Omoda: "омода", BYD: "бид",
    Zeekr: "зикр", "Great Wall": "грейт волл", Tank: "танк", Jetour: "джетур", JAC: "джак", Lifan: "лифан", Ferrari: "феррари",
    Lamborghini: "ламборгини", Bentley: "бентли", "Rolls-Royce": "роллс ройс", Jaguar: "ягуар", MINI: "мини", Fiat: "фиат",
    Cadillac: "кадиллак", Dodge: "додж", SsangYong: "ссангйонг", Genesis: "дженезис", Xiaomi: "сяоми", "Li Auto": "лисян",
    "ГАЗ": "gaz", "УАЗ": "uaz", "ЗАЗ": "zaz запорожец", "МАЗ": "maz", "Москвич": "moskvich moskvitch"
  };

  // Detailed spec entries (cars/data.js) that belong to a directory model.
  const norm = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const BRAND = { "уаз": "uaz" };
  const nb = b => BRAND[norm(b)] || norm(b);
  const ALIAS = {
    "bmw|3 series": ["bmw-330i"], "bmw|5 series": ["bmw-530i"],
    "mercedes-benz|c-class": ["mercedes-c200"], "mercedes-benz|e-class": ["mercedes-e200"],
    "mercedes-benz|s-class": ["mercedes-s450"], "mercedes-benz|g-class": ["mercedes-g500"],
    "toyota|land cruiser": ["toyota-land-cruiser-300"]
  };
  const CARS = window.CARS || [];
  function specsFor(brand, model) {
    const b = nb(brand), m = norm(model);
    const ids = CARS.filter(c => nb(c.brand) === b && (norm(c.model) === m || norm(c.model).startsWith(m + " "))).map(c => c.id);
    for (const id of ALIAS[`${b}|${m}`] || []) if (!ids.includes(id)) ids.push(id);
    return ids;
  }

  // Search by Russian spelling: Cyrillic is transliterated, then both sides are simplified so that
  // "камри" matches "camry" and "тигуан" matches "tiguan".
  const TR = { а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z", и: "i", й: "i", к: "k", л: "l", м: "m",
    н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "ts", ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "i",
    ь: "", э: "e", ю: "iu", я: "ia" };
  const sound = t => t.replace(/х(?=\d)/g, "x").replace(/([бвгджзклмнпрстфхцчшщ])[ьъ]?я/g, "$1а").replace(/([бвгджзклмнпрстфхцчшщ])[ьъ]?ю/g, "$1у")
    .replace(/[а-яё]/g, ch => TR[ch]).replace(/ph/g, "f").replace(/ck|c|q/g, "k").replace(/x/g, "ks")
    .replace(/w/g, "v").replace(/y/g, "i").replace(/([a-z])\1/g, "$1");
  const years = (a, b) => b == null ? `с ${a}` : a === b ? `${a}` : `${a}–${b}`;
  const nowYear = new Date().getFullYear();
  const MODELS = [];
  for (const [brand, models] of DATA) {
    for (const [name, gens] of models) {
      const from = Math.min(...gens.map(g => g[1]).filter(Number.isFinite));
      const current = gens.some(g => g[2] == null || g[2] >= nowYear);
      const to = current ? null : Math.max(...gens.map(g => g[2]));
      const id = `m:${brand}|${name}`;
      MODELS.push({
        id, brand, name, gens, from, to, current, specs: specsFor(brand, name),
        hay: norm(`${brand} ${LATIN[brand] || ""} ${RU[brand] || ""} ${name} ${gens.map(g => g[0]).join(" ")}`)
      });
      const last = MODELS[MODELS.length - 1], split = t => t.split(/[\s()«»"',./+-]+/).filter(Boolean);
      last.words = split(last.hay); last.snd = split(sound(last.hay));
    }
  }

  // Photos: the model's English Wikipedia article; Cyrillic model names have no such article title.
  if (window.WikiPhotos) WikiPhotos({
    titles: Object.fromEntries(MODELS.filter(m => !/[А-Яа-яЁё]/.test(m.name))
      .map(m => [m.id, [`${LATIN[m.brand] || m.brand} ${m.name}`]])),
    alt: id => id.slice(2).replace("|", " ")
  });

  const state = { q: "", brand: "", era: "", shown: PAGE, view: "" };
  const byName = (a, b) => a.brand.localeCompare(b.brand, "ru") || a.name.localeCompare(b.name, "ru", { numeric: true });

  function list() {
    const words = norm(state.q).split(/\s+/).filter(Boolean);
    return MODELS.filter(m =>
      (!state.brand || m.brand === state.brand) &&
      (state.era !== "now" || m.current) &&
      (state.era !== "specs" || m.specs.length) &&
      words.every(w => m.words.some(t => t.startsWith(w)) || m.snd.some(t => t.startsWith(sound(w))))
    ).sort(byName);
  }

  function card(m) {
    const ui = window.CompareUI;
    const sil = window.CarArt ? window.CarArt.silhouette({ id: "dir", shape: "sedan" }) : "";
    const gens = m.gens.slice(-4).reverse();
    const extra = m.gens.length - gens.length;
    const btns = m.specs.map(id => {
      const c = CARS.find(x => x.id === id), on = ui && ui.has(id), full = ui && !on && ui.count() >= ui.MAX;
      return `<button class="${on ? "ghost-pill" : "keycap sm"}" type="button" data-cmp="${id}" ${full ? "disabled" : ""}>${on ? "✓" : "+"} ${esc(c.model)}</button>`;
    }).join("");
    return `<article class="card dir-card">
      <div class="art car photo" data-photo="${esc(m.id)}"><span class="sil" aria-hidden="true">${sil}</span></div>
      <div class="card-body">
        <div class="brand">${esc(m.brand)}</div>
        <h3>${esc(m.name)}</h3>
        <div class="card-price">${years(m.from, m.to)} · ${m.gens.length} ${S.plural(m.gens.length, ["поколение", "поколения", "поколений"])}</div>
        <ul class="keys gens">${gens.map(g => `<li><span>${esc(g[0])}</span>${years(g[1], g[2])}</li>`).join("")}</ul>
        ${extra > 0 ? `<p class="gens-more">и ещё ${extra} ${S.plural(extra, ["поколение", "поколения", "поколений"])} раньше</p>` : ""}
        ${btns ? `<div class="dir-cmp"><span>Сравнить характеристики:</span>${btns}</div>` : ""}
      </div>
    </article>`;
  }

  function render() {
    const view = JSON.stringify([state.q, state.brand, state.era]);
    if (view !== state.view) { state.view = view; state.shown = PAGE; }
    const all = list();
    $("#dir-count").textContent = `${S.fmtNum(all.length)} из ${S.fmtNum(MODELS.length)} моделей`;
    $("#dir-grid").innerHTML = all.slice(0, state.shown).map(card).join("") ||
      `<p class="empty">Ничего не найдено. Попробуйте другое название или марку.</p>`;
    const rest = all.length - state.shown;
    $("#dir-more").innerHTML = rest > 0 ? `<button class="ghost-pill" type="button">Показать ещё ${Math.min(PAGE, rest)} · осталось ${S.fmtNum(rest)}</button>` : "";
  }

  function init() {
    const brands = DATA.map(d => d[0]).sort((a, b) => a.localeCompare(b, "ru"));
    $("#dir-brand").innerHTML = `<option value="">Все марки (${brands.length})</option>` + brands.map(b => `<option>${esc(b)}</option>`).join("");
    const withSpecs = MODELS.filter(m => m.specs.length).length;
    $("#dir-era").innerHTML = `<option value="">Все годы</option><option value="now">Выпускаются сейчас</option><option value="specs">С характеристиками (${withSpecs})</option>`;
    $("#dir-q").addEventListener("input", e => { state.q = e.target.value; render(); });
    $("#dir-brand").addEventListener("change", e => { state.brand = e.target.value; render(); });
    $("#dir-era").addEventListener("change", e => { state.era = e.target.value; render(); });
    $("#dir-more").addEventListener("click", e => { if (e.target.closest("button")) { state.shown += PAGE; render(); } });
    $("#dir-grid").addEventListener("click", e => {
      const b = e.target.closest("[data-cmp]");
      if (b && window.CompareUI) { CompareUI.toggle(b.dataset.cmp); S.toast(CompareUI.has(b.dataset.cmp) ? "Добавлено к сравнению" : "Убрано из сравнения"); }
    });
    document.addEventListener("compare:change", render);
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
