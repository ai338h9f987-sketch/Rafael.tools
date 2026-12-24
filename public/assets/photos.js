/* Photos for catalog cards: the lead image of each item's English Wikipedia article
   (a free-licensed file on Wikimedia Commons). Up to 50 titles per request, cached for a week.
   Pass files: { id: "Name.jpg" } instead of titles to use exact Wikimedia Commons files;
   crops: { id: [x, y, w, h, degrees] } shows a part of the file, notes: { id: "text" } labels it.
   Usage: WikiPhotos({ key, titles: { id: ["Article title", "Fallback title"] }, alt: id => "Name" })
   Elements with data-photo="id" get an <img> once it loads; their placeholder stays otherwise. */
(function () {
  "use strict";
  window.WikiPhotos = function (opt) {
    if (typeof document === "undefined") return;
    const TTL = 7 * 864e5;
    let cache = {};
    try { const c = JSON.parse(localStorage.getItem(opt.key)); if (c && Date.now() - c.t < TTL) cache = c.d; } catch {}
    const save = () => { try { localStorage.setItem(opt.key, JSON.stringify({ t: Date.now(), d: cache })); } catch {} };
    let batch = null;

    const query = titles => {
      const q = new URLSearchParams({ action: "query", prop: "pageimages", piprop: "thumbnail|name", pithumbsize: "640",
        redirects: "1", format: "json", formatversion: "2", origin: "*", titles: titles.join("|") });
      return fetch(`https://en.wikipedia.org/w/api.php?${q}`).then(r => r.ok ? r.json() : Promise.reject(r.status));
    };

    // Exact Commons files: ask for a 500px version of each, larger when only a part is shown.
    function loadFiles() {
      const chunks = [];
      for (const big of [false, true]) {
        const all = [...new Set(Object.keys(opt.files).filter(id => !!opt.crops?.[id] === big).map(id => "File:" + opt.files[id]))];
        for (let i = 0; i < all.length; i += 50) chunks.push([big, all.slice(i, i + 50)]);
      }
      return Promise.all(chunks.map(([big, c]) => fetch(`https://commons.wikimedia.org/w/api.php?${new URLSearchParams({ action: "query", prop: "imageinfo",
        iiprop: "url", iiurlwidth: big ? "1280" : "500", format: "json", formatversion: "2", origin: "*", titles: c.join("|") })}`)
        .then(r => r.ok ? r.json() : Promise.reject(r.status)).catch(() => null))).then(results => {
        const alias = {}, urls = [{}, {}];
        results.forEach((j, n) => {
          for (const m of j?.query?.normalized || []) alias[m.from] = m.to;
          for (const pg of j?.query?.pages || []) { const i = pg.imageinfo?.[0]; if (i) urls[+chunks[n][0]][pg.title] = i.thumburl || i.url; }
        });
        for (const [id, f] of Object.entries(opt.files)) {
          const t = "File:" + f, src = urls[+!!opt.crops?.[id]][alias[t] || t];
          if (src) cache[id] = { src, file: f };
          else if (results.every(Boolean)) cache[id] = null;
        }
        save();
      });
    }

    function loadAll() {
      if (opt.files) return loadFiles();
      const all = [...new Set(Object.values(opt.titles).flat())];
      const chunks = [];
      for (let i = 0; i < all.length; i += 50) chunks.push(all.slice(i, i + 50));
      return Promise.all(chunks.map(c => query(c).catch(() => null))).then(results => {
        const alias = {}, pages = {};
        for (const j of results) {
          if (!j) continue;
          for (const m of [...(j.query?.normalized || []), ...(j.query?.redirects || [])]) alias[m.from] = m.to;
          for (const pg of j.query?.pages || []) if (pg.thumbnail?.source && pg.pageimage) pages[pg.title] = pg;
        }
        const resolve = t => { let x = t, n = 0; while (alias[x] && n++ < 5) x = alias[x]; return x; };
        const complete = results.every(Boolean);
        for (const [id, ts] of Object.entries(opt.titles)) {
          const pg = ts.map(t => pages[resolve(t)]).find(Boolean);
          // Remember "no photo" only when every request succeeded, so a network hiccup is retried next visit.
          if (pg) cache[id] = { src: pg.thumbnail.source, file: pg.pageimage };
          else if (complete) cache[id] = null;
        }
        save();
      });
    }

    // The wanted part of a loaded picture as a canvas, turned upright if needed.
    function cut(img, [x, y, w, h, deg]) {
      const W = img.naturalWidth, H = img.naturalHeight, sw = w * W, sh = h * H, k = Math.min(1, 600 / Math.max(sw, sh));
      const c = document.createElement("canvas"), g = c.getContext("2d"), side = deg % 180 !== 0;
      c.width = Math.round((side ? sh : sw) * k); c.height = Math.round((side ? sw : sh) * k);
      g.translate(c.width / 2, c.height / 2); g.rotate(deg * Math.PI / 180);
      g.drawImage(img, x * W, y * H, sw, sh, -sw * k / 2, -sh * k / 2, sw * k, sh * k);
      c.setAttribute("role", "img"); c.setAttribute("aria-label", img.alt);
      return c;
    }

    const photo = id => id in cache ? Promise.resolve(cache[id]) : (batch ||= loadAll()).then(() => cache[id] || null);

    function hydrate(el) {
      if (el.dataset.loaded) return;
      el.dataset.loaded = "1";
      const id = el.dataset.photo;
      if (!(opt.files || opt.titles)[id]) return;
      // Hide the drawn placeholder while a photo is on its way; bring it back only if there is none.
      el.classList.add("photo-wait");
      const giveUp = () => el.classList.remove("photo-wait");
      photo(id).then(v => {
        if (!v) return giveUp();
        const img = new Image(), crop = opt.crops?.[id];
        img.alt = opt.alt(id);
        img.decoding = "async";
        img.loading = "lazy";
        img.onload = () => {
          if (crop) img.replaceWith(cut(img, crop));
          el.classList.add("has-photo");
        };
        // Wikimedia answers "too many requests" when a page of photos loads at once: try again a few times.
        let tries = 0;
        img.onerror = () => { if (tries >= 4) giveUp(); else setTimeout(() => { img.loading = "eager"; img.src = v.src + (v.src.includes("?") ? "&" : "?") + "retry=" + tries; }, 2500 * 2 ** tries++ + Math.random() * 2000); };
        img.src = v.src;
        el.prepend(img);
        if (!el.classList.contains("sm")) {
          const a = document.createElement("a");
          a.className = "photo-credit";
          a.href = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(v.file)}`;
          a.target = "_blank"; a.rel = "noopener";
          a.textContent = "Фото: Wikimedia Commons";
          a.title = "Автор и лицензия фотографии";
          el.append(a);
          const note = opt.notes?.[id];
          if (note) { const n = document.createElement("span"); n.className = "photo-note"; n.textContent = "На фото: " + note; el.append(n); }
        }
      });
    }
    const scan = () => document.querySelectorAll("[data-photo]:not([data-loaded])").forEach(hydrate);
    new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scan); else scan();
  };
})();
