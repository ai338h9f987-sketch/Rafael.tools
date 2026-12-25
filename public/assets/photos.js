/* Photos for catalog cards: the lead image of each item's English Wikipedia article
   (a free-licensed file on Wikimedia Commons).
   Usage (may be called more than once per page):
     WikiPhotos({ titles: { id: ["Article title", "Fallback title"] }, alt: id => "Name" })
   An element with data-photo="id" gets an <img> once its photo loads; its placeholder stays otherwise.
   Only elements near the screen are looked up, at most 50 titles per request, and every answer
   (including "no photo") is cached in the browser for a week. */
(function () {
  "use strict";
  if (typeof document === "undefined") { window.WikiPhotos = () => {}; return; }

  const KEY = "wiki-photos-v1", TTL = 7 * 864e5;
  const items = {};               // id -> { titles, alt }
  let cache = {};                 // article title -> { src, file } | null
  try { const c = JSON.parse(localStorage.getItem(KEY)); if (c && Date.now() - c.t < TTL) cache = c.d; } catch {}
  let saveTimer;
  const save = () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => {
    try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: cache })); } catch {}
  }, 500); };

  const waiting = new Map();      // title -> [resolve]
  let flushTimer;

  function query(titles) {
    const q = new URLSearchParams({ action: "query", prop: "pageimages", piprop: "thumbnail|name", pithumbsize: "640",
      redirects: "1", format: "json", formatversion: "2", origin: "*", titles: titles.join("|") });
    return fetch(`https://en.wikipedia.org/w/api.php?${q}`).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(j => {
      const alias = {}, pages = {};
      for (const m of [...(j.query?.normalized || []), ...(j.query?.redirects || [])]) alias[m.from] = m.to;
      for (const pg of j.query?.pages || []) pages[pg.title] = pg;
      const resolve = t => { let x = t, n = 0; while (alias[x] && n++ < 5) x = alias[x]; return x; };
      for (const t of titles) {
        const pg = pages[resolve(t)];
        cache[t] = pg && pg.thumbnail?.source && pg.pageimage ? { src: pg.thumbnail.source, file: pg.pageimage } : null;
      }
      save();
    });
  }

  function flush() {
    const titles = [...waiting.keys()];
    const done = list => list.forEach(t => { (waiting.get(t) || []).forEach(f => f()); waiting.delete(t); });
    for (let i = 0; i < titles.length; i += 50) {
      const chunk = titles.slice(i, i + 50);
      // On a network error nothing is cached, so the next visit tries again.
      query(chunk).catch(() => {}).finally(() => done(chunk));
    }
  }
  const lookup = title => title in cache ? Promise.resolve() : new Promise(res => {
    if (!waiting.has(title)) waiting.set(title, []);
    waiting.get(title).push(res);
    clearTimeout(flushTimer); flushTimer = setTimeout(flush, 80);
  });

  // Try each title in order until one has a photo.
  async function photoFor(id) {
    for (const t of items[id].titles) {
      await lookup(t);
      if (cache[t]) return cache[t];
    }
    return null;
  }

  function show(el, v, id) {
    const img = new Image();
    img.alt = items[id].alt(id);
    img.decoding = "async";
    img.onload = () => el.classList.add("has-photo");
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
    }
  }

  const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { io.unobserve(e.target); load(e.target); }
  }, { rootMargin: "300px 0px" }) : null;

  function load(el) {
    const id = el.dataset.photo;
    if (!items[id] || el.querySelector("img")) return;
    photoFor(id).then(v => { if (v && el.isConnected) show(el, v, id); });
  }
  function scan() {
    document.querySelectorAll("[data-photo]:not([data-seen])").forEach(el => {
      if (!items[el.dataset.photo]) return;
      el.dataset.seen = "1";
      io ? io.observe(el) : load(el);
    });
  }

  let started = false;
  window.WikiPhotos = function (opt) {
    for (const [id, titles] of Object.entries(opt.titles)) items[id] = { titles, alt: opt.alt };
    if (!started) {
      started = true;
      new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scan);
    }
    scan();
  };
})();
