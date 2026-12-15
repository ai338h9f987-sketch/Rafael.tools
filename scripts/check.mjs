// Validates public/data/phones.js and that index.html references existing files.
import { readFileSync, existsSync } from "node:fs";
import vm from "node:vm";

const ctx = { window: {} };
vm.runInNewContext(readFileSync("public/data/phones.js", "utf8"), ctx);
const phones = ctx.window.PHONES;
const errors = [];
if (!Array.isArray(phones) || !phones.length) errors.push("PHONES is empty or missing");

const ids = new Set();
const num = v => typeof v === "number" && Number.isFinite(v);
const numOrNull = v => v === null || num(v);
for (const p of phones || []) {
  const where = p.id || JSON.stringify(p).slice(0, 40);
  const req = (ok, field) => { if (!ok) errors.push(`${where}: bad or missing ${field}`); };
  req(typeof p.id === "string" && /^[a-z0-9-]+$/.test(p.id), "id (lowercase-dashes)");
  if (ids.has(p.id)) errors.push(`${where}: duplicate id`);
  ids.add(p.id);
  req(p.brand && p.model && p.os && p.chip, "brand/model/os/chip");
  req(/^\d{4}-\d{2}$/.test(p.released), "released (YYYY-MM)");
  req(numOrNull(p.priceUSD) && (p.priceUSD !== null || p.priceNote), "priceUSD (or priceNote)");
  req(["Bar", "Foldable", "Flip"].includes(p.form), "form");
  req(p.display && num(p.display.size) && Array.isArray(p.display.res) && p.display.res.length === 2 &&
      num(p.display.refresh) && num(p.display.nits) && p.display.panel, "display");
  req(num(p.ram), "ram");
  req(Array.isArray(p.storage) && p.storage.length && p.storage.every(num), "storage");
  req(p.cam && num(p.cam.main) && numOrNull(p.cam.ultra) && num(p.cam.zoom) && num(p.cam.front), "cam");
  req(numOrNull(p.battery) && p.charge && num(p.charge.wired) && numOrNull(p.charge.wireless), "battery/charge");
  req(num(p.weight) && num(p.thickness) && p.ip, "weight/thickness/ip");
  req(numOrNull(p.updates), "updates");
}

const html = readFileSync("public/index.html", "utf8");
for (const [, ref] of html.matchAll(/(?:src|href)="([^"#:]+)"/g)) {
  if (!existsSync(`public/${ref}`)) errors.push(`index.html references missing file: ${ref}`);
}

if (errors.length) {
  console.error(errors.map(e => "✗ " + e).join("\n"));
  process.exit(1);
}
console.log(`✓ ${phones.length} phones valid, all index.html references exist`);
