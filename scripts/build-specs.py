"""Adds specs for every US-market car version to the car directory.

Source: the U.S. EPA / Department of Energy fuel-economy database (public domain), as vehicles.csv
from https://www.fueleconomy.gov/feg/epadata/vehicles.csv.zip or a faithful copy of it.
  python3 scripts/build-specs.py vehicles.csv
Run after scripts/build-models.py: it reads public/cars/models.js, adds the models the directory
lacks to their make, and writes public/cars/specs/<make>.json with the versions of each model.
Identical versions in consecutive model years are merged into one row with a year range.
"""
import csv, json, re, sys, statistics, os, unicodedata
from collections import defaultdict

MAKE = {"McLaren Automotive": "McLaren", "smart": "Smart", "Volga Associated Automobile": "Lada",
        "Ruf Automobile Gmbh": "RUF", "RUF Automobile": "RUF", "Saleen Performance": "Saleen", "BMW Alpina": "Alpina"}
DRIVE = {"Front-Wheel Drive": "Передний", "Rear-Wheel Drive": "Задний", "4-Wheel or All-Wheel Drive": "Полный",
         "All-Wheel Drive": "Полный", "4-Wheel Drive": "Полный", "Part-time 4-Wheel Drive": "Подключаемый полный", "2-Wheel Drive": "Задний"}
CLASS = [("Two Seaters", "Двухместный"), ("Minicompact", "Седан или купе, мини"), ("Subcompact", "Седан или хэтчбек, малый"),
         ("Compact Cars", "Седан или хэтчбек, компактный"), ("Midsize Cars", "Седан, средний"), ("Large Cars", "Седан, большой"),
         ("Station Wagon", "Универсал"), ("Pickup", "Пикап"), ("Sport Utility", "Внедорожник или кроссовер"), ("Minivan", "Минивэн"),
         ("Van", "Фургон"), ("Special Purpose", "Спецавтомобиль")]
SHAPE = {"Универсал": "hatch", "Пикап": "suv", "Внедорожник или кроссовер": "suv", "Минивэн": "suv", "Фургон": "suv", "Спецавтомобиль": "suv"}

def gearbox(t):
    n = re.search(r"(\d+)", t)
    n = n.group(1) + "-ст. " if n else ""
    if "variable" in t or "(AV" in t: return "Вариатор"
    if t.startswith("Manual"): return n + "механика"
    if "AM" in t: return n + "робот"
    return n + "автомат" if t.startswith("Auto") else t

def fuel(r):
    ft, atv = r["fuelType"], r["atvType"]
    if ft == "Electricity": return "Электро"
    if atv == "Plug-in Hybrid": return "Подключаемый гибрид"
    if atv == "Hybrid": return "Гибрид"
    if ft == "Diesel": return "Дизель"
    if "CNG" in ft or "natural gas" in ft: return "Газ (метан)"
    if "Propane" in ft: return "Газ (пропан)"
    return "Бензин"

def num(x):
    try: v = float(x); return v if v > 0 else None
    except ValueError: return None

l100 = lambda mpg: round(235.215 / mpg, 1) if mpg else None
norm = lambda t: unicodedata.normalize("NFD", t).encode("ascii", "ignore").decode().lower().replace("'", "").strip()
base = lambda m: re.sub(r"\s+", " ", re.sub(r"\b(2WD|4WD|AWD|FWD|RWD|4x4|2x4|4X4|2X4)\b", "", m)).strip(" -/") or m
TR = dict(zip("абвгдеёжзийклмнопрстуфхцчшщъыьэюя", ["a","b","v","g","d","e","e","zh","z","i","y","k","l","m","n","o","p","r","s","t","u","f","h","ts","ch","sh","sch","","y","","e","yu","ya"]))
slug = lambda t: re.sub(r"[^a-z0-9]+", "-", norm("".join(TR.get(c, c) for c in t.lower()))).strip("-") or "make"

# ---- the directory as built by build-models.py ----
path = "public/cars/models.js"
src = open(path, encoding="utf-8").read()
head, body = src.split("window.CAR_MODELS = ", 1)
directory = json.loads(body[:body.rindex("]") + 1])
dmap = {b: {m[0]: m for m in ms} for b, ms in directory}
dbrand = {norm(b): b for b in dmap if norm(b)}

# ---- versions ----
rows = list(csv.DictReader(open(sys.argv[1], encoding="utf-8", errors="replace")))
groups = defaultdict(list)
for r in rows:
    make = MAKE.get(r["make"], r["make"])
    make = dbrand.get(norm(make), make)
    boost = "турбо" if r["tCharger"] == "TRUE" else "компрессор" if r["sCharger"] == "S" else ""
    key = (make, r["model"], r["displ"], r["cylinders"], r["trany"], r["drive"], r["fuelType"], r["atvType"], boost, r["evMotor"], r["VClass"])
    groups[key].append(r)

out = defaultdict(lambda: defaultdict(list))   # make -> directory model -> versions
added = 0
for (make, model, displ, cyl, trany, drive, ft, atv, boost, motor, vclass), rs in groups.items():
    years = sorted(int(r["year"]) for r in rs)
    med = lambda k: statistics.median([v for v in (num(r[k]) for r in rs) if v] or [0]) or None
    ev = ft == "Electricity"
    cls = next((ru for en, ru in CLASS if en in vclass), "Легковой")
    # Which directory model this belongs to: the longest name the US model name starts with.
    models = dmap.setdefault(make, {})
    b = base(model)
    best = max((n for n in models if norm(b) == norm(n) or norm(b).startswith(norm(n) + " ")), key=len, default=None)
    if best is None:
        best = b
        models[b] = [b, [["Модельные годы в США", years[0], years[-1]]]]
        added += 1
    elif models[best][1][0][0] == "Модельные годы в США":
        g = models[best][1][0]; g[1] = min(g[1], years[0]); g[2] = max(g[2], years[-1])
    co2 = med("co2TailpipeGpm")
    out[make][best].append([
        model, years[0], years[-1], num(displ), int(num(cyl) or 0) or None, gearbox(trany), DRIVE.get(drive),
        fuel(rs[0]), cls, SHAPE.get(cls, "sedan"),
        None if ev else l100(med("comb08")), None if ev else l100(med("city08")), None if ev else l100(med("highway08")),
        round(co2 / 1.609344) if co2 and not ev else (0 if ev else None),
        round(med("range") * 1.609344) if med("range") else None,
        round(3370.5 / (med("comb08") * 1.609344), 1) if ev and med("comb08") else None,
        boost, motor if motor not in ("", "NA") else None
    ])

os.makedirs("public/cars/specs", exist_ok=True)
for f in os.listdir("public/cars/specs"): os.remove(os.path.join("public/cars/specs", f))
files = {}
for make, models in out.items():
    s = slug(make)
    while s in files.values(): s += "-2"
    files[make] = s
    data = {m: sorted(v, key=lambda x: (-x[2], x[0], x[3] or 0)) for m, v in models.items()}
    json.dump(data, open(f"public/cars/specs/{s}.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))

# ---- write the directory back: [make, models, spec file], models [name, gens, version count] ----
merged = []
for b in sorted(dmap, key=lambda b: b.lower()):
    ms = sorted(dmap[b].values(), key=lambda m: norm(m[0]))
    merged.append([b, [[m[0], m[1], len(out.get(b, {}).get(m[0], []))] for m in ms], files.get(b)])
n_models = sum(len(m) for _, m, _ in merged)
head = re.sub(r"Every car make, model and generation in the directory: .*\n",
              f"Every car make, model and generation in the directory: {len(merged)} makes, {n_models} models.\n", head)
if "build-specs.py" not in head:
    head = head.replace(" * Format: [make, [[model, [[generation, from year, to year or null], ...]], ...]]",
        " * Format: [make, [[model, [[generation, from year, to year or null], ...], US versions with specs], ...], specs file]\n"
        " * Models and specs of US-market versions added by scripts/build-specs.py from the U.S. EPA /\n"
        " * Department of Energy fuel-economy data (fueleconomy.gov, public domain); see public/cars/specs/.")
body = "window.CAR_MODELS = [\n" + ",\n".join(json.dumps(b, ensure_ascii=False, separators=(",", ":")) for b in merged) + "\n];\n"
open(path, "w", encoding="utf-8").write(head + body)
total = sum(len(v) for m in out.values() for v in m.values())
print(f"{len(merged)} makes, {n_models} models ({added} added from US data), {total} versions with specs in {len(files)} files")
