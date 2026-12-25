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
  const norm = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/['’]/g, "").toLowerCase().trim();
  const BRAND = { "уаз": "uaz" };
  const nb = b => BRAND[norm(b)] || norm(b);
  const CARS = window.CARS || [];
  // Names a car with specs may go by in the directory: "ВАЗ-2107 «Семёрка»" → "2107",
  // Mercedes "C 180" → "C-Class", BMW "325i" → "3 Series".
  function candidates(c) {
    const m = norm(c.model), out = [m, m.replace(/^ваз-/, "")];
    const mb = /^(?:amg )?([a-z]{1,3}) ?\d/.exec(m);
    if (nb(c.brand) === "mercedes-benz" && mb) out.push(`${mb[1]}-class`);
    const bm = /^(\d)\d\d[a-z]*$/.exec(m.split(" ")[0]);
    if (nb(c.brand) === "bmw" && bm) out.push(`${bm[1]} series`, `series ${bm[1]}`);
    out.push(out[1].replace(/^(\d+)[a-zа-яё]+(?=\s|$)/, "$1"));   // ЗАЗ "968М" → "968"
    const extra = { "kia|k5": "optima", "volkswagen|kafer": "beetle", "nissan|skyline": "gt-r" }[`${nb(c.brand)}|${m.split(" ")[0]}`];
    if (extra) out.push(extra);
    return out;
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
  for (const [brand, models, file] of DATA) {
    for (const [name, gens, n] of models) {
      const from = Math.min(...gens.map(g => g[1]).filter(Number.isFinite));
      const current = gens.some(g => g[2] == null || g[2] >= nowYear);
      const to = current ? null : Math.max(...gens.map(g => g[2]));
      const id = `m:${brand}|${name}`;
      MODELS.push({
        id, brand, name, gens, from, to, current, specs: [], file, n,
        hay: norm(`${brand} ${LATIN[brand] || ""} ${RU[brand] || ""} ${name} ${gens.map(g => g[0]).filter(g => g !== "Модельные годы в США").join(" ")}`)
      });
      const last = MODELS[MODELS.length - 1], split = t => t.split(/[\s()«»"',./+-]+/).filter(Boolean);
      last.words = split(last.hay); last.snd = split(sound(last.hay));
    }
  }

  const byBrand = {};
  for (const m of MODELS) (byBrand[nb(m.brand)] ||= []).push(m);
  for (const c of CARS) {
    const cands = candidates(c);
    let best = null;
    // Same make first; Renault models sold as Dacia elsewhere (Logan, Duster) fall back to Dacia.
    for (const brand of [nb(c.brand), ...(nb(c.brand) === "renault" ? ["dacia"] : [])]) {
      for (const m of byBrand[brand] || []) {
        const n = norm(m.name), sn = sound(n);
        const hit = cands.some(x => x === n || x.startsWith(n + " ") || sound(x) === sn || sound(x).startsWith(sn + " "));
        if (hit && (!best || n.length > norm(best.name).length)) best = m;
      }
      if (best) break;
    }
    if (best) { best.specs.push(c.id); continue; }
    // A car with specs that the directory lacks gets its own entry, so every comparable car is listed.
    const span = /(\d{4})\s*[–-]\s*(\d{4})/.exec(c.gen);
    const to = span ? +span[2] : null;
    const extra = { id: `m:${c.brand}|${c.model}`, brand: c.brand, name: c.model, gens: [[c.gen, c.from, to]], from: c.from, to, current: to == null, specs: [c.id] };
    extra.hay = norm(`${c.brand} ${RU[c.brand] || ""} ${c.model} ${c.gen}`);
    extra.words = extra.hay.split(/[\s()«»"',./+-]+/).filter(Boolean);
    extra.snd = sound(extra.hay).split(/[\s()«»"',./+-]+/).filter(Boolean);
    MODELS.push(extra);
  }

  // Photos: the model's English Wikipedia article. Soviet and Russian models go by their
  // English article names: "ГАЗ 21 «Волга»" → "GAZ-21", Lada "2107" → "VAZ-2107", "Патриот" → "UAZ Patriot".
  const latinWords = t => t.toLowerCase().replace(/[а-яё]/g, ch => TR[ch]).replace(/(^|\s)(\S)/g, (_, a, b) => a + b.toUpperCase());
  // What to search for when no article has a photo: the title must have the model's own words and the make.
  function searchFor(m) {
    const L = LATIN[m.brand] || m.brand, name = /[А-Яа-яЁё]/.test(m.name) ? latinWords(m.name.replace(/[«»"]/g, "")) : m.name;
    const w = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(Boolean);
    const make = [...new Set([...w(m.brand.replace(/[А-Яа-яЁё]/g, "")), ...w(L), ...(m.brand === "Lada" ? ["vaz", "zhiguli"] : [])])];
    return { q: `${L} ${name}`, words: w(name).filter(x => !make.includes(x)), make };
  }
  function titlesFor(m) {
    const L = LATIN[m.brand] || m.brand, num = /^(\d+)/.exec(m.name), out = [];
    if (num && m.brand === "Lada") out.push(`VAZ-${num[1]}`);
    if (num && LATIN[m.brand]) out.push(`${L}-${num[1]}`);
    if (!/[А-Яа-яЁё]/.test(m.name)) out.push(`${L} ${m.name}`);
    else if (!num) out.push(`${L} ${latinWords(m.name.replace(/[«»"]/g, ""))}`);
    return out;
  }
  // Photos found ahead of time by scripts/build-photos.py (photos.json, "Make|Model" -> Commons path);
  // a model without one there is looked up on Wikipedia by its article names.
  let PHOTO_PATHS = {};
  const photoAlt = id => id.slice(2).replace("|", " ");
  const photosReady = fetch("photos.json").then(r => r.ok ? r.json() : {}).catch(() => ({})).then(p => {
    PHOTO_PATHS = p;
    if (!window.WikiPhotos) return;
    const paths = {}, titles = {}, search = {};
    for (const m of MODELS) {
      const path = p[m.id.slice(2)];
      if (path) paths[m.id] = path;
      else { const t = titlesFor(m); if (t.length) titles[m.id] = t; search[m.id] = searchFor(m); }
    }
    WikiPhotos({ paths, titles, search, alt: photoAlt });
  });

  const state = { q: "", brand: "", era: "", sort: "", shown: PAGE, view: "" };
  const byName = (a, b) => a.brand.localeCompare(b.brand, "ru") || a.name.localeCompare(b.name, "ru", { numeric: true });
  // Popular first: the cars with full specs, then models with US versions, then the rest; newest first inside each.
  const rank = m => m.specs.length ? 0 : m.n ? 1 : 2;
  const SORTS = {
    "": (a, b) => rank(a) - rank(b) || (b.to || 9999) - (a.to || 9999) || b.from - a.from || byName(a, b),
    name: byName,
    new: (a, b) => b.from - a.from || byName(a, b),
    old: (a, b) => a.from - b.from || byName(a, b)
  };

  function list() {
    const words = norm(state.q).split(/\s+/).filter(Boolean);
    return MODELS.filter(m =>
      (!state.brand || m.brand === state.brand) &&
      (state.era !== "now" || m.current) &&
      (state.era !== "specs" || m.specs.length || m.n) &&
      words.every(w => m.words.some(t => t.startsWith(w)) || m.snd.some(t => t.startsWith(sound(w))))
    ).sort(SORTS[state.sort]);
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
    const us = m.n ? `<button class="ghost-pill sm specs-btn" type="button" data-specs="${esc(m.id)}">Характеристики · ${m.n} ${S.plural(m.n, ["версия", "версии", "версий"])}</button>` : "";
    return `<article class="card dir-card">
      <div class="art car photo" data-photo="${esc(m.id)}"><span class="sil" aria-hidden="true">${sil}</span></div>
      <div class="card-body">
        <div class="brand">${esc(m.brand)}</div>
        <h3>${esc(m.name)}</h3>
        <div class="card-price">${years(m.from, m.to)} · ${m.gens.length} ${S.plural(m.gens.length, ["поколение", "поколения", "поколений"])}</div>
        <ul class="keys gens">${gens.map(g => `<li><span>${esc(g[0] === "Модельные годы в США" ? "Модельные годы (США)" : g[0])}</span>${years(g[1], g[2])}</li>`).join("")}</ul>
        ${extra > 0 ? `<p class="gens-more">и ещё ${extra} ${S.plural(extra, ["поколение", "поколения", "поколений"])} раньше</p>` : ""}
        ${btns || us ? `<div class="dir-cmp">${us}${btns ? `<span>Подробное сравнение:</span>${btns}` : ""}</div>` : ""}
      </div>
    </article>`;
  }

  function render() {
    const view = JSON.stringify([state.q, state.brand, state.era, state.sort]);
    if (view !== state.view) { state.view = view; state.shown = PAGE; }
    const all = list();
    $("#dir-count").textContent = `${S.fmtNum(all.length)} из ${S.fmtNum(MODELS.length)} моделей`;
    $("#dir-grid").innerHTML = all.slice(0, state.shown).map(card).join("") ||
      `<p class="empty">Ничего не найдено. Попробуйте другое название или марку.</p>`;
    const rest = all.length - state.shown;
    $("#dir-more").innerHTML = rest > 0 ? `<button class="ghost-pill" type="button">Показать ещё ${Math.min(PAGE, rest)} · осталось ${S.fmtNum(rest)}</button>` : "";
  }

  // ---- US versions with specs (specs/<make>.json, from the EPA fuel-economy data) ----
  const files = new Map();
  // Only the files the directory names: an id from a shared link must not lead anywhere else.
  const SPEC_FILES = new Set(MODELS.map(m => m.file).filter(Boolean));
  const loadSpecs = file => {
    if (!SPEC_FILES.has(file) || !/^[a-z0-9-]+$/.test(file)) return Promise.reject("unknown file");
    if (!files.has(file)) files.set(file, fetch(`specs/${file}.json`).then(r => r.ok ? r.json() : Promise.reject(r.status))
      .catch(e => { files.delete(file); throw e; }));
    return files.get(file);
  };
  // One version as a comparison item, shaped like the detailed cars in data.js.
  function usItem(m, data, mi, vi) {
    const [model, y1, y2, displ, cyl, gearbox, drive, fuelType, body, shape, comb, city, hwy, co2, range, kwh, boost, motor] = data[m.name][vi];
    const ev = fuelType === "Электро";
    const engine = ev ? `Электромотор${motor ? ` ${motor}` : ""}` :
      `${displ ? `${String(displ).replace(".", ",")} л` : ""}${cyl ? `, ${cyl} цил.` : ""}${boost ? `, ${boost}` : ""}${motor ? ` + ${motor}` : ""}`.replace(/^, /, "");
    return { id: `us-${m.file}-${mi}-${vi}`, brand: m.brand, model, gen: `рынок США, ${years(y1, y2)}`, country: "версия для США",
      body, shape, from: y1, engine, fuelType, power: null, torque: null, accel: null, vmax: null, fuel: comb, range,
      drive: drive || "—", gearbox, length: null, width: null, height: null, wheelbase: null, clearance: null, weight: null,
      trunk: null, tank: null, city, hwy, co2, kwh, dirId: m.id };
  }
  function registerUs(m, data, mi, vi) {
    const it = usItem(m, data, mi, vi);
    if (window.WikiPhotos) {
      const path = PHOTO_PATHS[m.id.slice(2)], alt = () => `${it.brand} ${it.model}`;
      WikiPhotos(path ? { paths: { [it.id]: path }, alt } : { titles: { [it.id]: titlesFor(m) }, search: { [it.id]: searchFor(m) }, alt });
    }
    if (window.CompareUI) CompareUI.register(it);
    return it;
  }

  let dlg, dlgModel = null;
  function openSpecs(m) {
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.className = "spec-dialog";
      dlg.innerHTML = `<div class="sd-head"><div><div class="brand" id="sd-brand"></div><h3 id="sd-title"></h3><p class="sd-sub" id="sd-sub"></p></div>
        <button class="sd-close" type="button" aria-label="Закрыть">×</button></div>
        <div class="sd-filters"><select id="sd-fuel" aria-label="Топливо"></select><select id="sd-drive" aria-label="Привод"></select></div>
        <div class="sd-body" id="sd-body"></div>
        <p class="sd-note">Версии для рынка США по данным EPA и Министерства энергетики США (fueleconomy.gov), модельные годы 1984–2020. Расход пересчитан из миль на галлон, мощность в этих данных не указана.</p>`;
      document.body.append(dlg);
      dlg.querySelector(".sd-close").addEventListener("click", () => dlg.close());
      dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener("change", () => dlgModel && renderSpecs());
      dlg.addEventListener("click", e => {
        const b = e.target.closest("[data-us]");
        if (!b || !window.CompareUI) return;
        CompareUI.toggle(b.dataset.us);
        S.toast(CompareUI.has(b.dataset.us) ? "Добавлено к сравнению" : "Убрано из сравнения");
        renderSpecs();
      });
    }
    dlgModel = { m, data: null };
    dlg.querySelector("#sd-brand").textContent = m.brand;
    dlg.querySelector("#sd-title").textContent = m.name;
    dlg.querySelector("#sd-sub").textContent = `${m.n} ${S.plural(m.n, ["версия", "версии", "версий"])} с характеристиками`;
    dlg.querySelector("#sd-body").innerHTML = `<p class="empty">Загрузка…</p>`;
    dlg.querySelector("#sd-fuel").innerHTML = dlg.querySelector("#sd-drive").innerHTML = "";
    dlg.showModal();
    loadSpecs(m.file).then(data => {
      dlgModel.data = data;
      const vs = data[m.name] || [];
      const opts = (sel, i, all) => { sel.innerHTML = `<option value="">${all}</option>` + [...new Set(vs.map(v => v[i]).filter(Boolean))].map(o => `<option>${esc(o)}</option>`).join(""); };
      opts(dlg.querySelector("#sd-fuel"), 7, "Любое топливо");
      opts(dlg.querySelector("#sd-drive"), 6, "Любой привод");
      renderSpecs();
    }, () => { dlg.querySelector("#sd-body").innerHTML = `<p class="empty">Не удалось загрузить характеристики. Проверьте интернет и откройте ещё раз.</p>`; });
  }
  function renderSpecs() {
    const { m, data } = dlgModel;
    if (!data) return;
    const mi = Object.keys(data).indexOf(m.name), fuelF = dlg.querySelector("#sd-fuel").value, driveF = dlg.querySelector("#sd-drive").value;
    const ui = window.CompareUI, dec = v => String(v).replace(".", ",");
    const rows = (data[m.name] || []).map((v, vi) => ({ v, vi })).filter(({ v }) => (!fuelF || v[7] === fuelF) && (!driveF || v[6] === driveF));
    dlg.querySelector("#sd-body").innerHTML = rows.length ? `<table class="sd-table"><thead><tr><th>Годы</th><th>Версия</th><th>Двигатель</th><th>Коробка</th><th>Привод</th><th>Топливо</th><th>Расход, л/100 км<br><small>смешанный · город / трасса</small></th><th>CO₂, г/км</th><th>Запас хода</th><th></th></tr></thead><tbody>${rows.map(({ v, vi }) => {
      const it = registerUs(m, data, mi, vi), on = ui && ui.has(it.id), full = ui && !on && ui.count() >= ui.MAX;
      const use = it.fuel != null ? `<b>${dec(it.fuel)}</b> · ${dec(it.city)} / ${dec(it.hwy)}` : it.kwh ? `${dec(it.kwh)} кВт·ч/100 км` : "—";
      return `<tr><td>${years(v[1], v[2])}</td><td>${esc(v[0])}</td><td>${esc(it.engine || "—")}</td><td>${esc(v[5])}</td><td>${esc(v[6] || "—")}</td><td>${esc(v[7])}</td><td>${use}</td><td>${v[13] ?? "—"}</td><td>${v[14] ? `${v[14]} км` : "—"}</td>
        <td><button class="${on ? "ghost-pill" : "keycap"} sm" type="button" data-us="${it.id}" ${full ? "disabled" : ""}>${on ? "✓ В сравнении" : "+ Сравнить"}</button></td></tr>`;
    }).join("")}</tbody></table>` : `<p class="empty">Нет версий с такими параметрами.</p>`;
  }

  // A shared link may name US versions: load their makes and put them back into the comparison.
  function restorePending() {
    const ids = window.CompareUI ? CompareUI.pending().filter(id => id.startsWith("us-")) : [];
    for (const id of ids) {
      const [, file, mi, vi] = /^us-([a-z0-9-]+)-(\d{1,4})-(\d{1,4})$/.exec(id) || [];
      if (!file) continue;
      loadSpecs(file).then(data => {
        const name = Object.keys(data)[+mi], m = MODELS.find(x => x.file === file && x.name === name);
        if (m && data[name][+vi]) registerUs(m, data, +mi, +vi);
      }, () => {});
    }
  }

  function init() {
    // The caption counts the catalog: the directory plus the detailed cars it did not list.
    window.CAR_COUNT = MODELS.length;
    const cap = $("#caption");
    if (cap && window.COMPARE?.caption) cap.textContent = cap.textContent.replace(/^[\d\s\u00a0]+\S+/, COMPARE.caption("").split(" · ")[0]);
    const brands = DATA.map(d => d[0]).sort((a, b) => a.localeCompare(b, "ru"));
    $("#dir-brand").innerHTML = `<option value="">Все марки (${brands.length})</option>` + brands.map(b => `<option>${esc(b)}</option>`).join("");
    const withSpecs = MODELS.filter(m => m.specs.length || m.n).length;
    $("#dir-era").innerHTML = `<option value="">Все годы</option><option value="now">Выпускаются сейчас</option><option value="specs">С характеристиками (${withSpecs})</option>`;
    $("#dir-q").addEventListener("input", e => { state.q = e.target.value; render(); });
    $("#dir-brand").addEventListener("change", e => { state.brand = e.target.value; render(); });
    $("#dir-era").addEventListener("change", e => { state.era = e.target.value; render(); });
    $("#dir-sort").addEventListener("change", e => { state.sort = e.target.value; render(); });
    $("#dir-more").addEventListener("click", e => { if (e.target.closest("button")) { state.shown += PAGE; render(); } });
    $("#dir-grid").addEventListener("click", e => {
      const b = e.target.closest("[data-cmp]");
      if (b && window.CompareUI) { CompareUI.toggle(b.dataset.cmp); S.toast(CompareUI.has(b.dataset.cmp) ? "Добавлено к сравнению" : "Убрано из сравнения"); }
    });
    $("#dir-grid").addEventListener("click", e => {
      const b = e.target.closest("[data-specs]");
      if (b) openSpecs(MODELS.find(m => m.id === b.dataset.specs));
    });
    document.addEventListener("compare:change", render);
    photosReady.then(restorePending);
    // Old links pointed at the separate "all models" list, which is now the catalog.
    if (location.hash === "#all-models") requestAnimationFrame(() => $("#catalog").scrollIntoView());
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
