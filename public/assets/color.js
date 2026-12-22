/* Color helpers shared by the color and mixer tools. All channels are 0–255 unless noted. */
(function () {
  "use strict";
  const clamp = (v, a = 0, b = 255) => Math.min(b, Math.max(a, v));
  const r1 = (v, d = 0) => { const p = 10 ** d; return Math.round(v * p) / p; };

  // Parse any CSS colour (hex, rgb(), hsl(), names) using the browser itself.
  const probe = document.createElement("canvas").getContext("2d");
  function parse(str) {
    if (!str) return null;
    let s = String(str).trim();
    if (/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(s)) s = "#" + s;
    probe.fillStyle = "#010203"; probe.fillStyle = s;
    const a = probe.fillStyle;
    probe.fillStyle = "#fefdfc"; probe.fillStyle = s;
    if (a !== probe.fillStyle) return null;           // not a valid colour
    probe.fillRect(0, 0, 1, 1); probe.clearRect(0, 0, 1, 1);
    probe.fillStyle = s; probe.fillRect(0, 0, 1, 1);
    const [r, g, b, al] = probe.getImageData(0, 0, 1, 1).data;
    probe.clearRect(0, 0, 1, 1);
    return { r, g, b, a: r1(al / 255, 2) };
  }

  const hex = ({ r, g, b }) => "#" + [r, g, b].map(v => clamp(Math.round(v)).toString(16).padStart(2, "0")).join("");

  function toHsl({ r, g, b }) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    let h = 0, s = 0; const l = (max + min) / 2;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60; if (h < 0) h += 360;
    }
    return { h: r1(h), s: r1(s * 100), l: r1(l * 100) };
  }
  function fromHsl({ h, s, l }) {
    s /= 100; l /= 100;
    const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
    return { r: Math.round(f(0) * 255), g: Math.round(f(8) * 255), b: Math.round(f(4) * 255) };
  }
  function toHsv({ r, g, b }) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    const h = toHsl({ r: r * 255, g: g * 255, b: b * 255 }).h;
    return { h, s: r1(max ? d / max * 100 : 0), v: r1(max * 100) };
  }
  function toCmyk({ r, g, b }) {
    const R = r / 255, G = g / 255, B = b / 255, k = 1 - Math.max(R, G, B);
    if (k >= 1) return { c: 0, m: 0, y: 0, k: 100 };
    return { c: r1((1 - R - k) / (1 - k) * 100), m: r1((1 - G - k) / (1 - k) * 100), y: r1((1 - B - k) / (1 - k) * 100), k: r1(k * 100) };
  }

  // sRGB <-> linear light, for physically sensible mixing and contrast.
  const lin = v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; };
  const unlin = v => 255 * (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055);
  const luminance = c => .2126 * lin(c.r) + .7152 * lin(c.g) + .0722 * lin(c.b);
  const contrast = (a, b) => { const x = luminance(a), y = luminance(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };

  // Weighted mix. parts: [{c:{r,g,b}, w:number}]; mode "linear" (light) or "srgb" (simple average).
  function mix(parts, mode = "linear") {
    const tot = parts.reduce((s, p) => s + p.w, 0) || 1;
    const acc = { r: 0, g: 0, b: 0 };
    for (const p of parts) for (const k of "rgb") acc[k] += (mode === "linear" ? lin(p.c[k]) : p.c[k]) * p.w / tot;
    if (mode === "linear") for (const k of "rgb") acc[k] = unlin(acc[k]);
    return { r: Math.round(acc.r), g: Math.round(acc.g), b: Math.round(acc.b) };
  }

  const formats = c => {
    const h = toHsl(c), v = toHsv(c), k = toCmyk(c);
    const dec = String(c.r * 65536 + c.g * 256 + c.b);
    return [
      ["HEX", hex(c).toUpperCase()],
      ["RGB", `rgb(${c.r}, ${c.g}, ${c.b})`],
      ["HSL", `hsl(${h.h}, ${h.s}%, ${h.l}%)`],
      ["HSV", `hsv(${v.h}, ${v.s}%, ${v.v}%)`],
      ["CMYK", `cmyk(${k.c}%, ${k.m}%, ${k.y}%, ${k.k}%)`],
      ["DEC", dec],
      ["0–1", `${r1(c.r / 255, 3)}, ${r1(c.g / 255, 3)}, ${r1(c.b / 255, 3)}`]
    ];
  };

  // Approximate Russian colour names for the nearest-name readout.
  const NAMES = [
    ["чёрный", "#000000"], ["белый", "#ffffff"], ["серый", "#808080"], ["светло-серый", "#c8c8c8"], ["тёмно-серый", "#404040"],
    ["красный", "#e32636"], ["алый", "#ff2400"], ["бордовый", "#7b001c"], ["малиновый", "#dc143c"], ["розовый", "#ffc0cb"],
    ["ярко-розовый", "#ff1493"], ["коралловый", "#ff7f50"], ["лососевый", "#fa8072"], ["персиковый", "#ffcba4"], ["оранжевый", "#ff8c00"],
    ["янтарный", "#ffbf00"], ["золотой", "#ffd700"], ["жёлтый", "#ffff00"], ["бежевый", "#f5f5dc"], ["песочный", "#c2b280"],
    ["коричневый", "#8b4513"], ["шоколадный", "#4a2c2a"], ["хаки", "#c3b091"], ["оливковый", "#808000"], ["лаймовый", "#bfff00"],
    ["салатовый", "#99ff99"], ["зелёный", "#008000"], ["изумрудный", "#50c878"], ["тёмно-зелёный", "#013220"], ["мятный", "#98ff98"],
    ["бирюзовый", "#30d5c8"], ["морской волны", "#008080"], ["голубой", "#42aaff"], ["небесный", "#87ceeb"], ["синий", "#0000ff"],
    ["ультрамарин", "#120a8f"], ["тёмно-синий", "#000080"], ["индиго", "#4b0082"], ["фиолетовый", "#8b00ff"], ["сиреневый", "#c8a2c8"],
    ["лавандовый", "#e6e6fa"], ["пурпурный", "#800080"], ["фуксия", "#ff00ff"], ["серебряный", "#c0c0c0"]
  ];
  function nearestName(c) {
    let best = null, bd = 1e9;
    for (const [n, h] of NAMES) {
      const o = parse(h);
      const rm = (c.r + o.r) / 2;
      const d = (2 + rm / 256) * (c.r - o.r) ** 2 + 4 * (c.g - o.g) ** 2 + (2 + (255 - rm) / 256) * (c.b - o.b) ** 2;
      if (d < bd) { bd = d; best = n; }
    }
    return best;
  }

  window.Color = { parse, hex, toHsl, fromHsl, toHsv, toCmyk, luminance, contrast, mix, formats, nearestName, clamp };
})();
