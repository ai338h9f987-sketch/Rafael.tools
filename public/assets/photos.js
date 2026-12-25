/* Photos for catalog cards, from Wikipedia and Wikimedia Commons (free-licensed files).
   Usage (may be called more than once per page; each call adds its items):
     WikiPhotos({ titles: { id: ["Article title", "Fallback title"] }, alt: id => "Name" })
       the lead image of the first English Wikipedia article that has one;
     WikiPhotos({ files: { id: "Name.jpg" }, crops: { id: [x, y, w, h, degrees] }, notes: { id: "text" }, alt })
       an exact Commons file, optionally only a part of it (turned upright) and labelled.
   An element with data-photo="id" gets the picture once it loads; its placeholder stays otherwise.
   Only elements near the screen are looked up, at most 50 names per request, and every answer
   (including "no photo") is cached in the browser for a week. */
(function () {
  "use strict";
  if (typeof document === "undefined") { window.WikiPhotos = () => {}; return; }

  const KEY = "wiki-photos-v2", TTL = 7 * 864e5;
  const items = {};               // id -> { titles } | { file, crop, note }, plus alt
  let cache = {};                 // "t:Title" | "f:File.jpg" | "F:File.jpg" (large) -> { src, file } | null
  try { const c = JSON.parse(localStorage.getItem(KEY)); if (c && Date.now() - c.t < TTL) cache = c.d; } catch {}
  let saveTimer;
  const save = () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => {
    try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: cache })); } catch {}
  }, 500); };

  // ---- lookups, batched: Wikipedia article images, and Commons files in two sizes ----
  const api = (host, params) => fetch(`https://${host}/w/api.php?${new URLSearchParams({ format: "json", formatversion: "2", origin: "*", ...params })}`)
    .then(r => r.ok ? r.json() : Promise.reject(r.status));

  function queryTitles(titles) {
    return api("en.wikipedia.org", { action: "query", prop: "pageimages", piprop: "thumbnail|name", pithumbsize: "640", redirects: "1", titles: titles.join("|") })
      .then(j => {
        const alias = {}, pages = {};
        for (const m of [...(j.query?.normalized || []), ...(j.query?.redirects || [])]) alias[m.from] = m.to;
        for (const pg of j.query?.pages || []) pages[pg.title] = pg;
        const resolve = t => { let x = t, n = 0; while (alias[x] && n++ < 5) x = alias[x]; return x; };
        for (const t of titles) {
          const pg = pages[resolve(t)];
          cache["t:" + t] = pg?.thumbnail?.source && pg.pageimage ? { src: pg.thumbnail.source, file: pg.pageimage } : null;
        }
      });
  }
  // A cropped file is fetched larger, so the part that is shown stays sharp.
  function queryFiles(files, big) {
    return api("commons.wikimedia.org", { action: "query", prop: "imageinfo", iiprop: "url", iiurlwidth: big ? "1280" : "500", titles: files.map(f => "File:" + f).join("|") })
      .then(j => {
        const alias = {}, urls = {};
        for (const m of j.query?.normalized || []) alias[m.from] = m.to;
        for (const pg of j.query?.pages || []) { const i = pg.imageinfo?.[0]; if (i) urls[pg.title] = i.thumburl || i.url; }
        for (const f of files) {
          const t = "File:" + f, src = urls[alias[t] || t];
          cache[(big ? "F:" : "f:") + f] = src ? { src, file: f } : null;
        }
      });
  }

  const waiting = new Map();      // cache key -> [resolve]
  let flushTimer;
  function flush() {
    const groups = { t: [], f: [], F: [] };
    for (const k of waiting.keys()) groups[k[0]].push(k.slice(2));
    const finish = (prefix, names) => names.forEach(n => { const k = prefix + ":" + n; (waiting.get(k) || []).forEach(f => f()); waiting.delete(k); });
    for (const [prefix, names] of Object.entries(groups)) {
      for (let i = 0; i < names.length; i += 50) {
        const chunk = names.slice(i, i + 50);
        const q = prefix === "t" ? queryTitles(chunk) : queryFiles(chunk, prefix === "F");
        // On a network error nothing is cached, so the next visit tries again.
        q.then(save, () => {}).finally(() => finish(prefix, chunk));
      }
    }
  }
  const lookup = key => key in cache ? Promise.resolve() : new Promise(res => {
    if (!waiting.has(key)) waiting.set(key, []);
    waiting.get(key).push(res);
    clearTimeout(flushTimer); flushTimer = setTimeout(flush, 80);
  });

  async function photoFor(it) {
    if (it.file) { const k = (it.crop ? "F:" : "f:") + it.file; await lookup(k); return cache[k] || null; }
    for (const t of it.titles) { await lookup("t:" + t); if (cache["t:" + t]) return cache["t:" + t]; }
    return null;
  }

  // ---- showing a photo ----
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

  function show(el, it, id, v, giveUp) {
    const img = new Image();
    img.alt = it.alt(id);
    img.decoding = "async";
    img.onload = () => { if (it.crop) img.replaceWith(cut(img, it.crop)); el.classList.add("has-photo"); };
    // Wikimedia answers "too many requests" when many photos load at once: try again a few times.
    let tries = 0;
    img.onerror = () => {
      if (tries >= 4) return giveUp();
      setTimeout(() => { img.src = v.src + (v.src.includes("?") ? "&" : "?") + "retry=" + tries; }, 2500 * 2 ** tries++ + Math.random() * 2000);
    };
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
      if (it.note) { const n = document.createElement("span"); n.className = "photo-note"; n.textContent = "На фото: " + it.note; el.append(n); }
    }
  }

  function load(el) {
    const id = el.dataset.photo, it = items[id];
    if (!it || el.querySelector("img, canvas")) return;
    // Hide the drawn placeholder while a photo is on its way; bring it back only if there is none.
    el.classList.add("photo-wait");
    const giveUp = () => el.classList.remove("photo-wait");
    photoFor(it).then(v => { if (!v) giveUp(); else if (el.isConnected) show(el, it, id, v, giveUp); });
  }

  const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { io.unobserve(e.target); load(e.target); }
  }, { rootMargin: "300px 0px" }) : null;
  function scan() {
    document.querySelectorAll("[data-photo]:not([data-seen])").forEach(el => {
      if (!items[el.dataset.photo]) return;
      el.dataset.seen = "1";
      io ? io.observe(el) : load(el);
    });
  }

  let started = false;
  window.WikiPhotos = function (opt) {
    for (const [id, titles] of Object.entries(opt.titles || {})) items[id] = { titles, alt: opt.alt };
    for (const [id, file] of Object.entries(opt.files || {})) items[id] = { file, crop: opt.crops?.[id], note: opt.notes?.[id], alt: opt.alt };
    if (!started) {
      started = true;
      new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scan);
    }
    scan();
  };
})();
