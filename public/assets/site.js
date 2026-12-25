/* Rafael.tools: shared layout (nav, aurora, footer), tool registry and helpers.
   Load it at the end of <body> on every page: <script src="../assets/site.js"></script> */
(function () {
  "use strict";

  // Site root, worked out from this script's URL, so links work at a domain root
  // and under a GitHub Pages project path like /Rafael.tools/.
  const ROOT = document.currentScript.src.replace(/assets\/site\.js(\?.*)?$/, "");

  const ICONS = {
    phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M10.5 18.5h3"/>',
    car: '<path d="M3 15.5V13l2-5.2A2 2 0 0 1 6.9 6.5h10.2a2 2 0 0 1 1.9 1.3L21 13v2.5a1 1 0 0 1-1 1h-1"/><path d="M5 16.5H4a1 1 0 0 1-1-1"/><path d="M3.5 12h17"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/><path d="M9.3 16.5h5.4"/>',
    book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20v-3"/><path d="M8 7h8M8 10.5h6"/>',
    tire: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/>',
    plate: '<rect x="2.5" y="7" width="19" height="10" rx="1.6"/><path d="M6 12h6M14.5 10v4M17.5 10v4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
    drop: '<path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
    mix: '<circle cx="9" cy="9.5" r="5.5"/><circle cx="15" cy="9.5" r="5.5"/><circle cx="12" cy="14.5" r="5.5"/>',
    morse: '<circle cx="5" cy="12" r="1.6"/><path d="M9.5 12h5"/><circle cx="19" cy="12" r="1.6"/>',
    pen: '<path d="M4 20c3-1 5-4 7-7l5-5a2.1 2.1 0 0 1 3 3l-5 5c-3 2-6 4-7 7z"/><path d="M14 7l3 3"/>',
    qr: '<rect x="3.5" y="3.5" width="6" height="6" rx="1"/><rect x="14.5" y="3.5" width="6" height="6" rx="1"/><rect x="3.5" y="14.5" width="6" height="6" rx="1"/><path d="M14.5 14.5h2.5v2.5M20.5 14.5v.01M14.5 20.5h6v-3"/>',
    terminal: '<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M6.5 9.5l3 2.5-3 2.5M12 15h5"/>',
    vin: '<path d="M3 8V5.5A1.5 1.5 0 0 1 4.5 4H7M17 4h2.5A1.5 1.5 0 0 1 21 5.5V8M21 16v2.5a1.5 1.5 0 0 1-1.5 1.5H17M7 20H4.5A1.5 1.5 0 0 1 3 18.5V16"/><path d="M7 9v6M10 9v6M13.5 9v6M17 9v6"/>',
    medal: '<circle cx="12" cy="15" r="5.5"/><path d="M8.5 10.5 5 3h4.5L12 8l2.5-5H19l-3.5 7.5"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5"/>',
    gradient: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M3.5 14 14 3.5M4 20 20 4M10 20.5 20.5 10"/>',
    ruler: '<path d="M3 16.5 16.5 3 21 7.5 7.5 21z"/><path d="M7 12.5l2 2M10 9.5l3 3M13 6.5l2 2"/>',
    coins: '<circle cx="9" cy="9" r="5.5"/><path d="M16.6 9.8a5.5 5.5 0 1 1-6.8 6.8M9 6.5v5"/>',
    wheel: '<circle cx="12" cy="13" r="8.5"/><path d="M12 13V4.5M12 13l7.4 4.2M12 13l-7.4 4.2M10 1.5h4L12 5z"/>',
    ear: '<path d="M4 10v4M8 6.5v11M12 3.5v17M16 7.5v9M20 10.5v3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };
  const icon = (name, cls = "") =>
    `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;

  const TOOLS = [
    { id: "cars", cat: "auto", icon: "car", title: "Сравнение машин", desc: "Больше 3 740 моделей 215 марок с фото и поколениями; 14 000 версий с характеристиками (двигатель, коробка, привод, расход, CO₂), 140 подробных (от ВАЗ-2101 до новинок), до 4 бок о бок. Лучшее значение в каждой строке подсвечено.", keys: "авто машина авто машина сравнить cars" },
    { id: "vin", cat: "auto", icon: "vin", title: "Расшифровка VIN", desc: "17 знаков VIN: страна, производитель, модельный год и контрольная цифра. Каждая часть номера объяснена.", keys: "авто машина вин vin кузов номер проверка год" },
    { id: "car-brands", cat: "auto", icon: "book", title: "История автомарок", desc: "Год основания, страна, основатели и главные вехи 44 марок. Поиск, фильтр по странам и лента времени.", keys: "авто машина марка бренд история brand" },
    { id: "tires", cat: "auto", icon: "tire", title: "Расшифровка шин", desc: "Код вроде 225/45 R17 94W: размеры, индекс нагрузки и скорости, дата выпуска и сравнение двух размеров.", keys: "шина авто машина шина колесо индекс скорости нагрузки dot tire" },
    { id: "plates", cat: "auto", icon: "plate", title: "Номера: регионы и страны", desc: "Международные коды всех 187 стран, у России и Украины коды регионов. Можно нарисовать номер любой страны.", keys: "авто машина номер регион код страна plate" },
    { id: "car-sales", cat: "auto", icon: "chart", title: "Продажи автомобилей", desc: "Продажи новых машин по странам и годам, рост и падение. Свои месячные данные можно вставить из таблицы.", keys: "авто машина продажи статистика рынок sales" },
    { id: "guess-brand", cat: "auto", icon: "medal", title: "Угадай марку", desc: "Викторина: узнайте автомобильную марку по году, стране, городу и основателям. Чем меньше подсказок, тем больше очков.", keys: "авто машина игра викторина марка угадай quiz" },
    { id: "phones", cat: "tech", icon: "phone", title: "Сравнение телефонов", desc: "182 смартфона с 2007 года, от первого iPhone: экран, камеры, батарея, цена. Как сравнение машин, только для телефонов.", keys: "техника телефон смартфон iphone android phone" },
    { id: "units", cat: "calc", icon: "ruler", title: "Конвертер единиц", desc: "Л.с. и кВт, мили и километры, дюймы, psi и бар. Введите число в любое поле, остальные пересчитаются.", keys: "единицы конвертер лс л.с квт kw hp миля дюйм psi bar бар давление мощность скорость" },
    { id: "currency", cat: "calc", icon: "coins", title: "Конвертер валют", desc: "Манат, доллар, евро, рубль, лира и другие валюты по курсу, который обновляется раз в день.", keys: "валюта курс манат доллар евро рубль лира деньги azn usd eur currency" },
    { id: "password", cat: "calc", icon: "lock", title: "Генератор паролей", desc: "Случайный пароль, легко читаемый или PIN. Оценка надёжности и примерное время подбора.", keys: "пароль генератор безопасность надежность надёжность pin password" },
    { id: "wheel", cat: "calc", icon: "wheel", title: "Колесо выбора", desc: "Впишите варианты и крутите колесо. Победителя можно убирать, а список отправить ссылкой.", keys: "колесо фортуны рулетка случайный выбор жребий wheel random" },
    { id: "color", cat: "color", icon: "drop", title: "Коды цвета", desc: "HEX, RGB, HSL, HSV, CMYK одного цвета, оттенки от светлого к тёмному, гармонии и контраст для текста.", keys: "цвет цвет код hex rgb hsl cmyk оттенок color" },
    { id: "mix", cat: "color", icon: "mix", title: "Смешивание цветов", desc: "Смешайте до 6 цветов в процентах и получите итоговый цвет с кодом HEX, RGB, HSL и CMYK.", keys: "цвет смешать палитра процент mix" },
    { id: "gradient", cat: "color", icon: "gradient", title: "Генератор градиентов", desc: "Линейный, радиальный или конический градиент до 6 цветов. Готовый CSS и картинка PNG.", keys: "цвет градиент css фон переход gradient" },
    { id: "guess-color", cat: "color", icon: "target", title: "Угадай цвет по HEX", desc: "Игра: найдите цвет по коду или код по цвету. Три уровня сложности.", keys: "цвет игра hex угадай код game" },
    { id: "morse", cat: "text", icon: "morse", title: "Азбука Морзе", desc: "Генератор и переводчик Морзе: русский и латинский алфавит, звук и свет, скачивание аудио WAV и картинки.", keys: "текст морзе азбука код сигнал morse" },
    { id: "morse-test", cat: "text", icon: "ear", title: "Тест азбуки Морзе", desc: "Проверьте себя: на слух, по точкам и тире или передайте букву сами. Русский и латинский алфавит.", keys: "текст морзе тест тренажер тренажёр игра слух morse" },
    { id: "qr", cat: "text", icon: "qr", title: "Генератор QR-кода", desc: "Ссылка, текст, Wi-Fi, контакт, телефон, SMS или email в QR-коде. Цвета, форма точек, PNG и SVG.", keys: "текст qr код кьюар qr-code wifi вайфай визитка ссылка генератор" },
    { id: "ascii", cat: "text", icon: "terminal", title: "Картинка в символы (ASCII)", desc: "Загрузите картинку, и она нарисуется в терминале знаками . , : / ? > < # @. Три уровня качества, цвета, TXT и PNG.", keys: "текст ascii аски арт картинка фото символы терминал изображение art" },
    { id: "signature", cat: "text", icon: "pen", title: "Генератор подписи", desc: "Ваша подпись в 16 рукописных шрифтах, с кириллицей. Цвет, наклон, росчерк и скачивание PNG.", keys: "текст подпись шрифт автограф signature font" }
  ];

  const url = path => ROOT + path;
  const here = location.pathname.replace(/index\.html$/, "");
  const current = TOOLS.find(t => here.endsWith("/" + t.id + "/"));

  // ---------- helpers ----------
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Russian plural: plural(5, ["машина","машины","машин"]) -> "машин"
  const plural = (n, f) => {
    const a = Math.abs(n) % 100, b = a % 10;
    return f[a > 10 && a < 20 ? 2 : b > 1 && b < 5 ? 1 : b === 1 ? 0 : 2];
  };
  const fmtNum = (n, d = 0) => Number(n).toLocaleString("ru-RU", { maximumFractionDigits: d, minimumFractionDigits: 0 });

  let toastTimer;
  function toast(msg) {
    let el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
  }
  async function copy(text, label) {
    try { await navigator.clipboard.writeText(text); toast(`Скопировано${label ? ": " + label : ""}`); }
    catch {
      const ta = Object.assign(document.createElement("textarea"), { value: text });
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast("Скопировано"); } catch { toast("Не удалось скопировать"); }
      ta.remove();
    }
  }
  // Any element with data-copy="text" copies on click.
  document.addEventListener("click", e => {
    const c = e.target.closest("[data-copy]");
    if (c) copy(c.dataset.copy, c.dataset.copyLabel || c.dataset.copy);
  });

  // Fair random integer 0..n-1 from the browser's cryptographic generator.
  function rand(n) {
    const lim = Math.floor(4294967296 / n) * n, b = new Uint32Array(1);
    do crypto.getRandomValues(b); while (b[0] >= lim);
    return b[0] % n;
  }
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const k = rand(i + 1); [a[i], a[k]] = [a[k], a[i]]; } return a; };
  // Small per-browser memory; quietly does nothing where storage is unavailable.
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem("rt-" + k)); return v ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("rt-" + k, JSON.stringify(v)); } catch {} }
  };
  // Segmented control: buttons with data-v inside host; calls back with the chosen value.
  function seg(host, cb) {
    host.addEventListener("click", e => {
      const b = e.target.closest("button[data-v]"); if (!b) return;
      host.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      cb(b.dataset.v);
    });
  }

  // ---------- nav ----------
  function renderNav() {
    const host = document.querySelector("[data-site-nav]");
    if (!host) return;
    host.outerHTML = `
    <header class="nav-wrap">
      <nav class="pill-nav" aria-label="Главное меню">
        <a class="logo" href="${url("")}"><svg class="logo-mark" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="lg-warm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb347"/><stop offset=".5" stop-color="#ff6b4a"/><stop offset="1" stop-color="#ff2f3a"/></linearGradient></defs><path d="M12 1.5 22.5 12 12 22.5 1.5 12z" fill="url(#lg-warm)"/><path d="M12 6.5 17.5 12 12 17.5 6.5 12z" fill="#07080a" opacity=".55"/></svg><span>Rafael<span class="logo-dim">.tools</span></span></a>
        <div class="nav-right">
          ${current ? `<span class="nav-here">${icon(current.icon)}${esc(current.title)}</span>` : ""}
          <a class="nav-cta" href="${url("")}#tools">${icon("search")}Все инструменты</a>
        </div>
      </nav>
    </header>`;
  }

  // ---------- aurora ----------
  function renderAurora() {
    document.querySelectorAll(".aurora:empty").forEach(a => {
      a.setAttribute("aria-hidden", "true");
      a.innerHTML = `
        <span class="blade b1"></span><span class="blade b2"></span><span class="blade b3"></span>
        <span class="blade b4"></span><span class="blade b5"></span><span class="scrim"></span>
        <svg class="grain" xmlns="http://www.w3.org/2000/svg"><filter id="grain-f"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#grain-f)"/></svg>
        <span class="vignette"></span>`;
    });
  }

  // Softer streaks that continue the aurora down the rest of the page.
  function renderAmbient() {
    if (document.querySelector(".ambient")) return;
    document.body.insertAdjacentHTML("afterbegin", `<div class="ambient" aria-hidden="true">
      <span class="blade a1"></span><span class="blade a2"></span><span class="blade a3"></span>
      <span class="blade a4"></span><span class="blade a5"></span><span class="blade a6"></span></div>`);
    const amb = document.querySelector(".ambient");
    const place = () => {
      const h = document.querySelector(".hero, .page-hero");
      amb.style.setProperty("--amb-top", h ? `${h.offsetTop + h.offsetHeight}px` : "0px");
    };
    place();
    addEventListener("resize", place);
    addEventListener("load", place);
  }

  // ---------- footer ----------
  function renderFooter() {
    const host = document.querySelector("[data-site-footer]");
    if (!host) return;
    const cols = TOOLS.map(t => `<a href="${url(t.id + "/")}">${esc(t.title)}</a>`).join("");
    host.outerHTML = `<footer class="site-foot"><div class="wrap foot-inner">
      <div class="foot-brand"><a class="logo" href="${url("")}"><span>Rafael<span class="logo-dim">.tools</span></span></a>
      <p>Бесплатные инструменты, которые работают прямо в браузере. Ваши файлы и тексты остаются на вашем устройстве.</p></div>
      <div class="foot-cols">${cols}</div></div></footer>`;
  }

  renderNav();
  renderAurora();
  renderAmbient();
  renderFooter();

  // ---------- command bar list: shortcut chips + highlight that scrolls only the list ----------
  const cmdKeys = (k, active, mod) => (k === active ? ["↵"] : k < 9 ? [mod, String(k + 1)] : []).map(x => `<kbd>${x}</kbd>`).join("");
  function cmdActivate(list, i, mod, scroll) {
    const rows = list.querySelectorAll(".cmd-row");
    rows.forEach((row, k) => {
      const on = k === i;
      row.classList.toggle("active", on); row.setAttribute("aria-selected", on);
      const sc = row.querySelector(".shortcut"); if (sc) sc.innerHTML = cmdKeys(k, i, mod);
    });
    const row = rows[i];
    if (!scroll || !row) return;
    const top = row.offsetTop - 6, bottom = row.offsetTop + row.offsetHeight + 6;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
  }

  window.Site = { ROOT, TOOLS, cmdKeys, cmdActivate, url, icon, esc, plural, fmtNum, toast, copy, current, rand, shuffle, store, seg };
})();
