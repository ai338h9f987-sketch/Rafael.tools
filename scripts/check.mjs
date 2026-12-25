// Validates the catalog data files and checks that every page's local links/scripts exist.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname, normalize } from "node:path";
import vm from "node:vm";
import { securityErrors } from "./security-check.mjs";

const errors = [];
const load = (file, key) => {
  const ctx = { window: {} };
  vm.runInNewContext(readFileSync(file, "utf8"), ctx);
  return ctx.window[key];
};
const num = v => typeof v === "number" && Number.isFinite(v);
const numOrNull = v => v === null || num(v);

// ---- phones ----
const phones = load("public/phones/data.js", "PHONES");
const ids = new Set();
for (const p of phones || []) {
  const req = (ok, f) => { if (!ok) errors.push(`phones/${p.id}: bad ${f}`); };
  req(/^[a-z0-9-]+$/.test(p.id) && !ids.has(p.id), "id"); ids.add(p.id);
  req(p.brand && p.model && p.os && p.chip, "brand/model/os/chip");
  req(/^\d{4}-\d{2}$/.test(p.released), "released");
  req(numOrNull(p.priceUSD) && (p.priceUSD !== null || p.priceNote), "price");
  req(["Bar", "Foldable", "Flip"].includes(p.form), "form");
  req(p.display && num(p.display.size) && p.display.res?.length === 2 && num(p.display.refresh) && numOrNull(p.display.nits), "display");
  req(num(p.ram) && Array.isArray(p.storage) && p.storage.every(num), "ram/storage");
  req(p.cam && num(p.cam.main) && numOrNull(p.cam.ultra) && num(p.cam.zoom) && numOrNull(p.cam.front), "cam");
  req(numOrNull(p.battery) && numOrNull(p.charge?.wired) && numOrNull(p.charge?.wireless), "battery");
  req(num(p.weight) && num(p.thickness) && p.ip, "build");
}
if (!phones?.length) errors.push("phones: empty");
for (const [id, v] of Object.entries(load("public/phones/data.js", "PHONE_PRICES_AZN") || {})) {
  if (!ids.has(id)) errors.push(`PHONE_PRICES_AZN: unknown phone ${id}`);
  if (!num(v) || v < 50 || v > 10000) errors.push(`PHONE_PRICES_AZN: bad price for ${id}`);
}

// ---- cars ----
const cars = load("public/cars/data.js", "CARS");
const cids = new Set();
for (const c of cars || []) {
  const req = (ok, f) => { if (!ok) errors.push(`cars/${c.id}: bad ${f}`); };
  req(/^[a-z0-9-]+$/.test(c.id) && !cids.has(c.id), "id"); cids.add(c.id);
  req(c.brand && c.model && c.body && c.engine && c.drive && c.gearbox, "text fields");
  req(["sedan", "hatch", "suv"].includes(c.shape), "shape");
  req(numOrNull(c.accel) && num(c.vmax) && num(c.from), "accel/vmax/from");
  for (const k of ["power", "torque", "fuel", "range", "length", "width", "height", "wheelbase", "clearance", "weight", "trunk", "tank"]) req(numOrNull(c[k]), k);
  req(c.fuelType !== "Электро" || num(c.range), "range");
}
if (!cars?.length) errors.push("cars: empty");

// ---- full model directory ----
const dir = load("public/cars/models.js", "CAR_MODELS");
let dirModels = 0;
// Prebuilt car photos (scripts/build-photos.py): every key a catalog model, every value a Commons path.
let carPhotos = 0;
if (existsSync("public/cars/photos.json")) {
  const known = new Set((dir || []).flatMap(([make, models]) => models.map(m => `${make}|${m[0]}`)));
  for (const [k, v] of Object.entries(JSON.parse(readFileSync("public/cars/photos.json", "utf8")))) {
    if (!known.has(k)) errors.push(`photos.json: ${k} is not in the catalog`);
    if (!/^[0-9a-f]\/[0-9a-f]{2}\/[^/]+$/.test(v)) errors.push(`photos.json: ${k} has a bad path ${v}`);
    carPhotos++;
  }
}
let usVersions = 0;
for (const [make, models, file] of dir || []) {
  if (!make || !models?.length) errors.push(`models/${make}: no models`);
  if (file) {
    const p = `public/cars/specs/${file}.json`;
    if (!existsSync(p)) errors.push(`models/${make}: missing ${p}`);
    else {
      const specs = JSON.parse(readFileSync(p, "utf8"));
      for (const [name, , n] of models) if (n && specs[name]?.length !== n) errors.push(`specs/${make} ${name}: ${n} versions listed, ${specs[name]?.length} in file`);
      usVersions += Object.values(specs).reduce((a, v) => a + v.length, 0);
    }
  }
  for (const [name, gens] of models || []) {
    dirModels++;
    if (!name || !gens?.length || !gens.every(([g, a, b]) => g && num(a) && (b === null || num(b)))) errors.push(`models/${make} ${name}: bad generations`);
  }
}
if (!dirModels) errors.push("models: empty");

// ---- brands ----
const brands = load("public/car-brands/data.js", "BRANDS");
for (const b of brands || []) if (!(b.name && b.country && num(b.year) && b.text && b.models?.length)) errors.push(`brands/${b.name}: incomplete`);

// ---- every html page: local references exist ----
const pages = [];
const walk = d => readdirSync(d).forEach(f => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") && pages.push(p); });
walk("public");
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  for (const [, ref] of html.matchAll(/(?:src|href)="(?![a-z]+:)([^"#?]+)[^"]*"/g)) {
    if (ref.startsWith("/") || ref.startsWith("$")) continue;
    let target = normalize(join(dirname(page), ref));
    if (ref.endsWith("/")) target = join(target, "index.html");
    if (!existsSync(target)) errors.push(`${page} references missing file: ${ref}`);
  }
}

// ---- security: policy tags, unsafe code, published files, secrets, server headers ----
errors.push(...securityErrors());

if (errors.length) { console.error(errors.map(e => "✗ " + e).join("\n")); process.exit(1); }
console.log(`✓ ${phones.length} phones, ${cars.length} cars, ${dirModels} directory models, ${usVersions} US versions, ${carPhotos} car photos, ${brands.length} brands valid; ${pages.length} pages' references exist; security checks passed`);
