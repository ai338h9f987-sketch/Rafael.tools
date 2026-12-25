/* Generic side-by-side comparison engine (catalog + command bar + compare table + scorecard).
   A page sets window.COMPARE = { items, specs, ... } before loading this file. */
(function () {
  "use strict";

  const C = window.COMPARE;
  const S = window.Site;
  const ITEMS = C.items;
  const MAX = 4;
  const byId = Object.fromEntries(ITEMS.map(p => [p.id, p]));
  const $ = s => document.querySelector(s);
  const esc = S.esc;
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const KEY = isMac ? "⌘K" : "Ctrl K";
  const MOD = isMac ? "⌘" : "Ctrl";
  const n = (k, forms = C.noun) => `${k} ${S.plural(k, forms)}`;
  const dash = "—";

  const state = {
    selected: [], q: "", filters: {}, range: null, sort: C.sorts[0].id,
    onlyDiff: false, highlight: true,
    cmdQ: C.cmdQuery || "", cmdActive: 0, cmdResults: []
  };

  // ---- url hash (#compare=id1,id2) ----
  // Ids in a shared link that other scripts add later (e.g. US versions from the model directory).
  let pending = [];
  function readHash() {
    const m = location.hash.match(/compare=([^&]+)/);
    if (!m) return;
    const ids = decodeURIComponent(m[1]).split(",").slice(0, MAX);
    state.selected = ids.filter(id => byId[id]);
    pending = ids.filter(id => !byId[id]);
  }
  function writeHash() {
    const keep = location.hash && !location.hash.startsWith("#compare=") ? location.hash : "";
    const h = state.selected.length ? `#compare=${state.selected.join(",")}` : keep;
    history.replaceState(null, "", location.pathname + location.search + h);
  }

  // ---- catalog ----
  const matches = (p, q) => {
    if (!q) return true;
    const hay = C.search(p).toLowerCase();
    return q.toLowerCase().split(/\s+/).filter(Boolean).every(t => hay.includes(t));
  };

  function filtered() {
    const list = ITEMS.filter(p =>
      matches(p, state.q) &&
      (C.selects || []).every(f => !state.filters[f.id] || f.get(p) === state.filters[f.id]) &&
      (!C.range || state.range == null || state.range >= state.rangeMax || (C.range.get(p) ?? Infinity) <= state.range)
    );
    return list.sort(C.sorts.find(s => s.id === state.sort).cmp);
  }

  // Long catalogs show one page of cards at a time; changing the search, filters or sort starts again from page one.
  const PAGE = 24;
  let shown = PAGE, lastView = "";
  // A page may leave out the engine's own catalog (the car page lists every model with cars/directory.js).
  function renderGrid() {
    if (!$("#grid")) return;
    const list = filtered();
    const view = JSON.stringify([state.q, state.filters, state.range, state.sort]);
    if (view !== lastView) { shown = PAGE; lastView = view; }
    $("#result-count").textContent = `Показано: ${list.length} из ${ITEMS.length}`;
    let more = $("#grid-more");
    if (!more) {
      more = document.createElement("div");
      more.id = "grid-more"; more.className = "grid-more";
      $("#grid").after(more);
      more.addEventListener("click", e => { if (e.target.closest("button")) { shown += PAGE; renderGrid(); } });
    }
    const rest = list.length - shown;
    more.innerHTML = rest > 0 ? `<button class="ghost-pill" type="button">Показать ещё ${Math.min(PAGE, rest)} · осталось ${rest}</button>` : "";
    $("#grid").innerHTML = list.slice(0, shown).map(p => {
      const on = state.selected.includes(p.id);
      const full = !on && state.selected.length >= MAX;
      return `
      <article class="card ${on ? "on" : ""}">
        ${C.art(p)}
        <div class="card-body">
          <div class="brand">${esc(C.kicker(p))}</div>
          <h3>${esc(C.name(p))}</h3>
          <div class="card-price">${esc(C.sub(p))}</div>
          <ul class="keys">${C.keys(p).map(([k, v]) => `<li><span>${k}</span>${esc(v)}</li>`).join("")}</ul>
          <button class="${on ? "ghost-pill" : "keycap sm"}" type="button" data-toggle="${p.id}" ${full ? 'disabled title="Можно сравнить до 4"' : ""}>
            ${on ? "✓ В сравнении" : full ? "Сравнение заполнено (4)" : "+ Добавить к сравнению"}
          </button>
        </div>
      </article>`;
    }).join("") || `<p class="empty">Ничего не найдено. Измените фильтры.</p>`;
  }

  // ---- comparison ----
  function bestIndexes(row, items) {
    if (!row.better) return new Set();
    const vals = items.map(row.val);
    const nums = vals.filter(v => typeof v === "number");
    if (nums.length < 2) return new Set();
    const target = row.better === "high" ? Math.max(...nums) : Math.min(...nums);
    if (nums.every(v => v === target)) return new Set();
    return new Set(vals.map((v, i) => v === target ? i : -1).filter(i => i >= 0));
  }

  function renderCompare() {
    const items = state.selected.map(id => byId[id]);
    const body = $("#compare-body");
    if (!items.length) {
      body.innerHTML = `<div class="empty-compare">
        <p>Пока ничего не выбрано.</p>
        <p>Нажмите <b>+ Добавить к сравнению</b> (до 4) или <span class="kbd">${KEY}</span> для поиска.</p></div>`;
      return;
    }
    const extra = items.length < MAX ? 1 : 0;
    let html = `<div class="table-scroll"><table class="cmp" style="--cols:${items.length}"><thead><tr><th class="corner"></th>`;
    html += items.map(p => `<th class="col-head">
        ${C.art(p, true)}
        <div class="brand">${esc(C.kicker(p))}</div>
        <div class="name">${esc(C.name(p))}</div>
        <div class="card-price">${esc(C.sub(p))}</div>
        <button class="x" type="button" data-remove="${p.id}" aria-label="Убрать ${esc(C.name(p))}">Убрать</button>
      </th>`).join("");
    if (extra) html += `<th class="col-head add"><a href="#catalog" class="add-slot">+ Добавить</a></th>`;
    html += `</tr></thead><tbody>`;
    for (const g of C.specs) {
      let rows = "";
      for (const row of g.rows) {
        const cells = items.map(p => { const v = row.val(p); return row.fmt ? row.fmt(v, p) : (v ?? dash); });
        if (state.onlyDiff && items.length > 1 && cells.every(c => c === cells[0])) continue;
        const best = state.highlight ? bestIndexes(row, items) : new Set();
        rows += `<tr><th scope="row">${row.label}</th>` +
          cells.map((c, i) => `<td class="${best.has(i) ? "best" : ""}">${esc(c)}</td>`).join("") +
          (extra ? "<td></td>" : "") + `</tr>`;
      }
      if (rows) html += `<tr class="group"><th colspan="${items.length + 1 + extra}">${g.group}</th></tr>` + rows;
    }
    html += `</tbody></table></div>`;
    if (items.length > 1) html += scorecard(items);
    body.innerHTML = html;
  }

  function scorecard(items) {
    const wins = items.map(() => []);
    for (const g of C.specs) for (const row of g.rows) bestIndexes(row, items).forEach(i => wins[i].push(row.label));
    const top = Math.max(...wins.map(w => w.length));
    return `<div class="scorecard" id="scorecard"><h3>Итог</h3><div class="score-grid">` +
      items.map((p, i) => `<div class="score ${wins[i].length === top && top > 0 ? "lead" : ""}">
        <div class="score-num">${wins[i].length}</div>
        <div><b>${esc(C.name(p))}</b><br><small>Лучший по: ${wins[i].join(", ") || "ни одной строке"}</small></div>
      </div>`).join("") +
      `</div><p class="hint">Число строк, где у модели лучшее значение. Учитывайте и то, что не измерить цифрами.</p></div>`;
  }

  function renderTray() {
    const k = state.selected.length;
    $("#tray").hidden = k === 0;
    $("#tray-items").innerHTML = state.selected.map(id => {
      const p = byId[id];
      return `<span class="chip">${esc(C.name(p))}<button type="button" data-remove="${id}" aria-label="Убрать">×</button></span>`;
    }).join("") + (k < MAX ? `<span class="chip slot">ещё ${MAX - k}</span>` : "");
  }

  // ---- command bar ----
  function renderCmd() {
    const q = state.cmdQ.trim();
    const results = ITEMS.filter(p => matches(p, q)).sort(C.sorts[0].cmp);
    state.cmdResults = results;
    state.cmdActive = Math.min(state.cmdActive, Math.max(0, results.length - 1));
    $("#cmd-mirror").textContent = state.cmdQ;
    $(".field").classList.toggle("empty", !state.cmdQ);
    const list = $("#cmd-list");
    if (!results.length) { list.innerHTML = `<li class="cmd-empty">Ничего не найдено по «${esc(q)}».</li>`; return; }
    list.innerHTML = results.map((p, i) => {
      const on = state.selected.includes(p.id);
      const keys = S.cmdKeys(i, state.cmdActive, MOD);
      return `<li class="cmd-row ${i === state.cmdActive ? "active" : ""}" role="option" id="cmd-opt-${i}" aria-selected="${i === state.cmdActive}" data-cmd="${i}">
        <span class="ico">${S.icon(C.icon)}</span>
        <span class="label">${on ? "Убрать" : "Сравнить"} ${esc(C.name(p))}</span>
        <span class="arg">${esc(C.arg(p))}</span>
        ${on ? `<span class="added">добавлено</span>` : ""}
        <span class="shortcut">${keys}</span>
      </li>`;
    }).join("");
    $("#cmd-q").setAttribute("aria-activedescendant", `cmd-opt-${state.cmdActive}`);
  }

  let capTimer;
  const setCaption = () => { $("#caption").textContent = C.caption(KEY); };
  function flash(text) { $("#caption").textContent = text; clearTimeout(capTimer); capTimer = setTimeout(setCaption, 2200); }

  function cmdSet(i, scroll) {
    state.cmdActive = i;
    S.cmdActivate($("#cmd-list"), i, MOD, scroll);
    $("#cmd-q").setAttribute("aria-activedescendant", `cmd-opt-${i}`);
  }

  function cmdPick(i) {
    const p = state.cmdResults[i];
    if (!p) return;
    if (!state.selected.includes(p.id) && state.selected.length >= MAX) return flash("Сравнение заполнено: сначала уберите модель");
    toggle(p.id);
    flash(state.selected.includes(p.id) ? `Добавлено: ${C.name(p)} · ${state.selected.length}/${MAX}` : `Убрано: ${C.name(p)}`);
  }

  function focusCmd() {
    const input = $("#cmd-q");
    $("#cmd").scrollIntoView({ block: "center", behavior: "smooth" });
    input.focus({ preventScroll: true });
    input.select();
  }

  function render() {
    renderGrid(); renderCompare(); renderTray(); renderCmd(); writeHash();
    document.dispatchEvent(new CustomEvent("compare:change"));
  }
  // Lets other parts of the page (e.g. the full model directory) add items to the comparison.
  window.CompareUI = {
    MAX,
    has: id => state.selected.includes(id),
    count: () => state.selected.length,
    toggle: id => { if (byId[id]) toggle(id); },
    // Makes an item comparable without listing it in the catalog; restores it if a shared link named it.
    register: item => {
      byId[item.id] = item;
      const i = pending.indexOf(item.id);
      if (i >= 0) { pending.splice(i, 1); if (state.selected.length < MAX) { state.selected.push(item.id); render(); } }
    },
    pending: () => pending.slice()
  };

  function toggle(id) {
    const i = state.selected.indexOf(id);
    if (i >= 0) state.selected.splice(i, 1);
    else if (state.selected.length < MAX) state.selected.push(id);
    render();
  }

  // ---- filters UI ----
  function setRange() {
    if (!$("#range-out")) return;
    const vals = ITEMS.map(C.range.get).filter(v => v != null), r = $("#range");
    r.min = Math.floor(Math.min(...vals) / C.range.step) * C.range.step;
    r.max = r.value = state.range = state.rangeMax = Math.ceil(Math.max(...vals) / C.range.step) * C.range.step;
    $("#range-out").textContent = C.range.fmt(state.range);
  }
  // Called by a page when its prices change after loading (a fresh exchange rate)
  C.refresh = () => { if (C.range && state.range >= state.rangeMax) setRange(); render(); };
  function buildFilters() {
    const f = $("#filters");
    if (!f) return;
    let html = `<input id="search" type="search" aria-label="Поиск">`;
    for (const s of C.selects || []) {
      const opts = [...new Set(ITEMS.map(s.get))].sort((a, b) => String(a).localeCompare(String(b), "ru"));
      html += `<select data-filter="${s.id}" aria-label="${s.all}"><option value="">${s.all}</option>${opts.map(o => `<option>${esc(o)}</option>`).join("")}</select>`;
    }
    if (C.range) {
      html += `<label class="price">${C.range.label} <output id="range-out"></output><input id="range" type="range" step="${C.range.step}"></label>`;
    }
    html += `<select id="sort" aria-label="Сортировка">${C.sorts.map(s => `<option value="${s.id}">${s.label}</option>`).join("")}</select>`;
    f.innerHTML = html;

    $("#search").addEventListener("input", e => { state.q = e.target.value; renderGrid(); });
    f.querySelectorAll("[data-filter]").forEach(sel => sel.addEventListener("change", e => {
      state.filters[sel.dataset.filter] = e.target.value; renderGrid();
    }));
    $("#sort").addEventListener("change", e => { state.sort = e.target.value; renderGrid(); });
    if (C.range) {
      setRange();
      const r = $("#range");
      r.addEventListener("input", e => { state.range = +e.target.value; $("#range-out").textContent = C.range.fmt(state.range); renderGrid(); });
    }
  }

  // ---- wiring ----
  function init() {
    buildFilters();
    setCaption();
    document.querySelectorAll("[data-key-hint]").forEach(k => (k.textContent = KEY));

    $("#only-diff").addEventListener("change", e => { state.onlyDiff = e.target.checked; renderCompare(); });
    $("#highlight").addEventListener("change", e => { state.highlight = e.target.checked; renderCompare(); });
    $("#clear").addEventListener("click", () => { state.selected = []; render(); });
    $("#share").addEventListener("click", () => S.copy(location.href, "ссылка на сравнение"));

    document.querySelectorAll("[data-preset]").forEach(b => b.addEventListener("click", () => {
      state.selected = (C.presets[b.dataset.preset] || []).filter(id => byId[id]);
      render();
      $("#compare").scrollIntoView({ behavior: "smooth" });
    }));

    const input = $("#cmd-q");
    input.value = state.cmdQ;
    input.addEventListener("input", e => { state.cmdQ = e.target.value; state.cmdActive = 0; renderCmd(); $("#cmd-list").scrollTop = 0; });
    input.addEventListener("keydown", e => {
      const k = state.cmdResults.length;
      if (e.key === "ArrowDown" && k) { e.preventDefault(); cmdSet((state.cmdActive + 1) % k, true); }
      else if (e.key === "ArrowUp" && k) { e.preventDefault(); cmdSet((state.cmdActive - 1 + k) % k, true); }
      else if (e.key === "Enter") { e.preventDefault(); cmdPick(state.cmdActive); }
      else if (e.key === "Escape") input.blur();
      else if ((e.metaKey || e.ctrlKey) && /^[1-9]$/.test(e.key)) { e.preventDefault(); cmdPick(+e.key - 1); }
    });
    $("#cmd-list").addEventListener("mousemove", e => {
      const row = e.target.closest("[data-cmd]");
      if (row && +row.dataset.cmd !== state.cmdActive) cmdSet(+row.dataset.cmd, false);
    });
    $("#cmd-list").addEventListener("click", e => { const row = e.target.closest("[data-cmd]"); if (row) cmdPick(+row.dataset.cmd); });

    document.addEventListener("keydown", e => {
      const typing = /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); focusCmd(); }
      else if (e.key === "/" && !typing) { e.preventDefault(); focusCmd(); }
    });
    document.addEventListener("click", e => {
      const t = e.target.closest("[data-toggle],[data-remove]");
      if (t) toggle(t.dataset.toggle || t.dataset.remove);
    });

    readHash();
    render();
    if (state.selected.length) $("#compare").scrollIntoView();
  }

  init();
})();
