(function () {
  "use strict";

  const PHONES = window.PHONES || [];
  const MAX = 4;
  const byId = Object.fromEntries(PHONES.map(p => [p.id, p]));
  const $ = s => document.querySelector(s);

  const BRAND_COLORS = {
    Apple: "#6b7280", Samsung: "#1428a0", Google: "#1a73e8",
    OnePlus: "#eb0028", Xiaomi: "#ff6900", Nothing: "#111111"
  };

  // ---- formatting helpers ----
  const dash = "—";
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const fmtDate = v => { const [y, m] = v.split("-"); return `${months[+m - 1]} ${y}`; };
  const gb = n => n >= 1024 ? `${n / 1024} TB` : `${n} GB`;
  const price = p => p.priceUSD ? `$${p.priceUSD.toLocaleString("en-US")}` : (p.priceNote || dash);
  const unit = (u, d) => v => v == null ? (d || dash) : `${v}${u}`;

  // ---- comparison spec definition ----
  // better: "high" | "low" picks which numeric value wins in a row.
  const SPECS = [
    { group: "Overview", rows: [
      { label: "Launch price", val: p => p.priceUSD, fmt: (v, p) => price(p), better: "low" },
      { label: "Released", val: p => p.released, fmt: fmtDate },
      { label: "Type", val: p => p.form },
      { label: "Operating system", val: p => p.os },
      { label: "Security updates", val: p => p.updates, fmt: unit(" years", "Not stated"), better: "high" }
    ]},
    { group: "Display", rows: [
      { label: "Screen size", val: p => p.display.size, fmt: unit("\""), better: "high" },
      { label: "Resolution", val: p => p.display.res[0] * p.display.res[1],
        fmt: (v, p) => `${p.display.res[0]} × ${p.display.res[1]}`, better: "high" },
      { label: "Refresh rate", val: p => p.display.refresh, fmt: unit(" Hz"), better: "high" },
      { label: "Peak brightness", val: p => p.display.nits, fmt: v => `${v.toLocaleString("en-US")} nits`, better: "high" },
      { label: "Panel", val: p => p.display.panel }
    ]},
    { group: "Performance", rows: [
      { label: "Chip", val: p => p.chip },
      { label: "RAM (max)", val: p => p.ram, fmt: unit(" GB"), better: "high" },
      { label: "Storage", val: p => Math.max(...p.storage), fmt: (v, p) => p.storage.map(gb).join(" / "), better: "high" }
    ]},
    { group: "Cameras", rows: [
      { label: "Main", val: p => p.cam.main, fmt: unit(" MP"), better: "high" },
      { label: "Ultra-wide", val: p => p.cam.ultra, fmt: unit(" MP", "None"), better: "high" },
      { label: "Telephoto", val: p => p.cam.tele, fmt: v => v || "None" },
      { label: "Optical zoom", val: p => p.cam.zoom, fmt: v => v > 1 ? `${v}×` : "None", better: "high" },
      { label: "Front", val: p => p.cam.front, fmt: unit(" MP"), better: "high" }
    ]},
    { group: "Battery & charging", rows: [
      { label: "Battery", val: p => p.battery, fmt: v => v ? `${v.toLocaleString("en-US")} mAh` : "Not disclosed", better: "high" },
      { label: "Wired charging", val: p => p.charge.wired, fmt: unit(" W"), better: "high" },
      { label: "Wireless charging", val: p => p.charge.wireless, fmt: unit(" W", "None"), better: "high" }
    ]},
    { group: "Build", rows: [
      { label: "Weight", val: p => p.weight, fmt: unit(" g"), better: "low" },
      { label: "Thickness", val: p => p.thickness, fmt: unit(" mm"), better: "low" },
      { label: "Water/dust rating", val: p => p.ip }
    ]}
  ];

  // ---- state ----
  const state = {
    selected: [],
    q: "", brand: "", form: "", maxPrice: 2000, sort: "newest",
    onlyDiff: false, highlight: true
  };

  function readHash() {
    const m = location.hash.match(/compare=([^&]+)/);
    if (m) state.selected = m[1].split(",").filter(id => byId[id]).slice(0, MAX);
  }
  function writeHash() {
    const h = state.selected.length ? `#compare=${state.selected.join(",")}` : "";
    history.replaceState(null, "", location.pathname + location.search + h);
  }

  // ---- catalog ----
  function filtered() {
    const q = state.q.toLowerCase();
    const list = PHONES.filter(p =>
      (!q || `${p.brand} ${p.model} ${p.chip}`.toLowerCase().includes(q)) &&
      (!state.brand || p.brand === state.brand) &&
      (!state.form || p.form === state.form) &&
      (p.priceUSD == null || p.priceUSD <= state.maxPrice)
    );
    const cmp = {
      "newest": (a, b) => b.released.localeCompare(a.released),
      "price-asc": (a, b) => (a.priceUSD ?? 1e9) - (b.priceUSD ?? 1e9),
      "price-desc": (a, b) => (b.priceUSD ?? -1) - (a.priceUSD ?? -1),
      "battery": (a, b) => (b.battery ?? 0) - (a.battery ?? 0),
      "screen": (a, b) => b.display.size - a.display.size,
      "weight": (a, b) => a.weight - b.weight
    }[state.sort];
    return list.sort(cmp);
  }

  function phoneArt(p, small) {
    const c = BRAND_COLORS[p.brand] || "#444";
    return `<div class="art ${small ? "sm" : ""} ${p.form.toLowerCase()}" style="--c:${c}" aria-hidden="true"><i></i></div>`;
  }

  function renderGrid() {
    const list = filtered();
    $("#result-count").textContent = `${list.length} phone${list.length === 1 ? "" : "s"}`;
    $("#grid").innerHTML = list.map(p => {
      const on = state.selected.includes(p.id);
      const full = !on && state.selected.length >= MAX;
      return `
      <article class="card ${on ? "on" : ""}">
        ${phoneArt(p)}
        <div class="card-body">
          <div class="brand">${p.brand}</div>
          <h3>${p.model}</h3>
          <div class="card-price">${price(p)}</div>
          <ul class="keys">
            <li><span>Screen</span>${p.display.size}" ${p.display.refresh} Hz</li>
            <li><span>Chip</span>${p.chip}</li>
            <li><span>Camera</span>${p.cam.main} MP${p.cam.zoom > 1 ? ` · ${p.cam.zoom}× zoom` : ""}</li>
            <li><span>Battery</span>${p.battery ? p.battery.toLocaleString("en-US") + " mAh" : "Not disclosed"}</li>
          </ul>
          <button class="btn ${on ? "" : "ghost"}" data-toggle="${p.id}" ${full ? "disabled title=\"You can compare up to 4 phones\"" : ""}>
            ${on ? "✓ Added to compare" : full ? "Compare full (4)" : "+ Compare"}
          </button>
        </div>
      </article>`;
    }).join("") || `<p class="empty">No phones match these filters.</p>`;
  }

  // ---- comparison ----
  function bestIndexes(row, phones) {
    if (!row.better) return new Set();
    const vals = phones.map(row.val);
    const nums = vals.filter(v => typeof v === "number");
    if (nums.length < 2) return new Set();
    const target = row.better === "high" ? Math.max(...nums) : Math.min(...nums);
    if (nums.every(v => v === target)) return new Set();
    return new Set(vals.map((v, i) => v === target ? i : -1).filter(i => i >= 0));
  }

  function renderCompare() {
    const phones = state.selected.map(id => byId[id]);
    const body = $("#compare-body");
    if (!phones.length) {
      body.innerHTML = `<div class="empty-compare">
        <p>No phones selected yet.</p>
        <p>Click <b>+ Compare</b> on up to 4 phones above to see them side by side.</p></div>`;
      return;
    }

    const cols = phones.length + 1;
    let html = `<div class="table-scroll"><table class="cmp" style="--cols:${phones.length}"><thead><tr><th class="corner"></th>`;
    html += phones.map(p => `<th class="col-head">
        ${phoneArt(p, true)}
        <div class="brand">${p.brand}</div>
        <div class="name">${p.model}</div>
        <div class="card-price">${price(p)}</div>
        <button class="x" data-remove="${p.id}" aria-label="Remove ${p.model}">Remove</button>
      </th>`).join("");
    if (phones.length < MAX) {
      html += `<th class="col-head add"><a href="#catalog" class="add-slot">+ Add a phone</a></th>`;
    }
    html += `</tr></thead><tbody>`;

    for (const g of SPECS) {
      let rows = "";
      for (const row of g.rows) {
        const cells = phones.map(p => {
          const v = row.val(p);
          return row.fmt ? row.fmt(v, p) : (v ?? dash);
        });
        if (state.onlyDiff && phones.length > 1 && cells.every(c => c === cells[0])) continue;
        const best = state.highlight ? bestIndexes(row, phones) : new Set();
        rows += `<tr><th scope="row">${row.label}</th>` +
          cells.map((c, i) => `<td class="${best.has(i) ? "best" : ""}">${c}</td>`).join("") +
          (phones.length < MAX ? "<td></td>" : "") + `</tr>`;
      }
      if (rows) {
        html += `<tr class="group"><th colspan="${cols + (phones.length < MAX ? 1 : 0)}">${g.group}</th></tr>` + rows;
      }
    }
    html += `</tbody></table></div>`;
    if (phones.length > 1) html += summary(phones);
    body.innerHTML = html;
  }

  // "Wins" count per phone, like a car comparison scorecard.
  function summary(phones) {
    const wins = phones.map(() => []);
    for (const g of SPECS) for (const row of g.rows) {
      bestIndexes(row, phones).forEach(i => wins[i].push(row.label));
    }
    return `<div class="scorecard"><h3>Scorecard</h3><div class="score-grid">` +
      phones.map((p, i) => `<div class="score">
        <div class="score-num">${wins[i].length}</div>
        <div><b>${p.model}</b><br><small>best in: ${wins[i].join(", ") || "no categories"}</small></div>
      </div>`).join("") +
      `</div><p class="hint">Counts the spec rows where each phone has the best value. Price, comfort and software count too, so weigh what matters to you.</p></div>`;
  }

  function renderTray() {
    const n = state.selected.length;
    $("#nav-count").textContent = n;
    $("#tray").hidden = n === 0;
    $("#tray-items").innerHTML = state.selected.map(id => {
      const p = byId[id];
      return `<span class="chip">${p.model}<button data-remove="${id}" aria-label="Remove ${p.model}">×</button></span>`;
    }).join("") + (n < MAX ? `<span class="chip slot">${MAX - n} slot${MAX - n === 1 ? "" : "s"} left</span>` : "");
  }

  function render() {
    renderGrid();
    renderCompare();
    renderTray();
    writeHash();
  }

  function toggle(id) {
    const i = state.selected.indexOf(id);
    if (i >= 0) state.selected.splice(i, 1);
    else if (state.selected.length < MAX) state.selected.push(id);
    render();
  }

  // ---- wiring ----
  function init() {
    const brands = [...new Set(PHONES.map(p => p.brand))].sort();
    $("#brand").innerHTML += brands.map(b => `<option>${b}</option>`).join("");
    const priced = PHONES.map(p => p.priceUSD).filter(Boolean);
    const maxP = Math.ceil(Math.max(...priced) / 50) * 50;
    const priceInput = $("#price");
    priceInput.max = maxP; priceInput.value = maxP; state.maxPrice = maxP;
    $("#price-out").textContent = `$${maxP.toLocaleString("en-US")}`;

    $("#search").addEventListener("input", e => { state.q = e.target.value; renderGrid(); });
    $("#brand").addEventListener("change", e => { state.brand = e.target.value; renderGrid(); });
    $("#form").addEventListener("change", e => { state.form = e.target.value; renderGrid(); });
    $("#sort").addEventListener("change", e => { state.sort = e.target.value; renderGrid(); });
    priceInput.addEventListener("input", e => {
      state.maxPrice = +e.target.value;
      $("#price-out").textContent = `$${state.maxPrice.toLocaleString("en-US")}`;
      renderGrid();
    });
    $("#only-diff").addEventListener("change", e => { state.onlyDiff = e.target.checked; renderCompare(); });
    $("#highlight").addEventListener("change", e => { state.highlight = e.target.checked; renderCompare(); });
    $("#clear").addEventListener("click", () => { state.selected = []; render(); });
    $("#share").addEventListener("click", async e => {
      const btn = e.currentTarget;
      try { await navigator.clipboard.writeText(location.href); btn.textContent = "Link copied"; }
      catch { btn.textContent = "Copy from address bar"; }
      setTimeout(() => (btn.textContent = "Copy link"), 1800);
    });

    document.addEventListener("click", e => {
      const t = e.target.closest("[data-toggle],[data-remove]");
      if (!t) return;
      if (t.dataset.toggle) toggle(t.dataset.toggle);
      else toggle(t.dataset.remove);
    });

    readHash();
    render();
    if (state.selected.length) $("#compare").scrollIntoView();
  }

  init();
})();
