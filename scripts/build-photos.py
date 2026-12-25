"""Finds a free-licensed photo for every model in the car catalog and writes public/cars/photos.json.

  python3 scripts/build-photos.py [cache-dir] [--no-search]

For each model (public/cars/models.js) it asks English Wikipedia for the lead image of the model's
article, trying the names a reader would use ("Toyota Camry", "VAZ-2107", "UAZ Patriot"), and,
for models without one, the best match of a Wikipedia search. A photo is kept only if the article's
title names the model itself, so a model never shows another car. Only images with a free license
(Wikimedia Commons) are used. The result maps "Make|Model" to the Commons file's path under
upload.wikimedia.org/wikipedia/commons/, e.g. "Toyota|Camry": "a/ab/2018_Toyota_Camry.jpg".
Answers are cached in cache-dir (default: none), so a rerun asks only for what changed. Wikipedia
limits how often one address may ask; the script waits as long as it is told to (Retry-After).
With --no-search it skips the search pass: the site searches for the rest in the visitor's browser.
"""
import json, os, re, sys, time, unicodedata, urllib.error, urllib.parse, urllib.request, hashlib

API = "https://en.wikipedia.org/w/api.php"
UA = "RafaelToolsPhotoBuilder/1.0 (static site build; contact via repository)"
LATIN = {"ГАЗ": "GAZ", "ЗАЗ": "ZAZ", "МАЗ": "MAZ", "Москвич": "Moskvitch", "УАЗ": "UAZ"}
TR = dict(zip("абвгдеёжзийклмнопрстуфхцчшщъыьэюя",
              ["a","b","v","g","d","e","e","zh","z","i","y","k","l","m","n","o","p","r","s","t","u","f","kh","ts","ch","sh","shch","","y","","e","yu","ya"]))
args = [a for a in sys.argv[1:] if not a.startswith("--")]
cache_dir = args[0] if args else None
SEARCH = "--no-search" not in sys.argv
if cache_dir: os.makedirs(cache_dir, exist_ok=True)

def get(params):
    params = {"format": "json", "formatversion": "2", **params}
    url = API + "?" + urllib.parse.urlencode(params)
    key = hashlib.sha1(url.encode()).hexdigest()
    path = cache_dir and os.path.join(cache_dir, key + ".json")
    if path and os.path.exists(path):
        return json.load(open(path, encoding="utf-8"))
    for attempt in range(30):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60) as r:
                data = json.load(r)
            break
        except urllib.error.HTTPError as e:
            if attempt == 29 or e.code not in (429, 500, 502, 503, 504): raise
            time.sleep(int(e.headers.get("Retry-After") or 30) + 2)
        except OSError:
            if attempt == 29: raise
            time.sleep(30)
    time.sleep(1)
    if path: json.dump(data, open(path, "w", encoding="utf-8"))
    return data

norm = lambda t: re.sub(r"[^a-z0-9]+", " ", unicodedata.normalize("NFD", "".join(TR.get(c, c) for c in t.lower())).encode("ascii", "ignore").decode()).strip()
translit = lambda t: re.sub(r"(^|\s)(\S)", lambda m: m.group(1) + m.group(2).upper(), "".join(TR.get(c, c) for c in t.lower()))

def names(make, model):
    """Article titles to try, most likely first."""
    L, num, out = LATIN.get(make, make), re.match(r"(\d+)", model), []
    if num and make == "Lada": out.append(f"VAZ-{num.group(1)}")
    if num and make in LATIN: out.append(f"{L}-{num.group(1)}")
    if not re.search("[А-Яа-яЁё]", model): out += [f"{L} {model}", f"{L} {model} (automobile)"]
    elif not num: out.append(f"{L} {translit(re.sub('[«»\"]', '', model))}")
    return out

def names_model(title, make, model):
    """True if an article title is about this model: it has the model's own words (and the make's)."""
    t = set(norm(title).split())
    words = [w for w in norm(model).split() if w not in norm(make).split()]
    if not words: return False
    # Numbers must match whole ("2107", "3"), words may be the start of one ("Patriot" in "Patriot's")
    if not all(w in t or (not w.isdigit() and any(x.startswith(w) for x in t)) for w in words): return False
    mk = set(norm(make).split()) | set(norm(LATIN.get(make, "")).split()) | ({"vaz", "zhiguli"} if make == "Lada" else set())
    return bool(t & mk) or norm(title) == norm(model)

def commons_path(page):
    """'a/ab/File.jpg' for a free image on Commons, None otherwise."""
    # Thumbnails come from upload.wikimedia.org or, lately, thumb.wikimedia.org (with tracking parameters).
    src = (page.get("thumbnail") or {}).get("source", "").split("?")[0]
    m = re.match(r"https://(?:upload|thumb)\.wikimedia\.org/wikipedia/commons/thumb/([0-9a-f]/[0-9a-f]{2}/[^/]+)/", src) or \
        re.match(r"https://(?:upload|thumb)\.wikimedia\.org/wikipedia/commons/([0-9a-f]/[0-9a-f]{2}/[^/]+)$", src)
    return urllib.parse.unquote(m.group(1)) if m else None

src = open("public/cars/models.js", encoding="utf-8").read()
directory = json.loads(src.split("window.CAR_MODELS = ", 1)[1].rsplit("]", 1)[0] + "]")
models = [(b, m[0]) for b, ms, _ in directory for m in ms]

def base_names(make, model):
    """For a trim or body style ("Model 3 Long Range", "2000 Sunbird Convertible"): its shorter names."""
    words = [w for w in re.split(r"\s+", re.sub(r"[/,]", " ", model).strip()) if w]
    if re.search("[А-Яа-яЁё]", model) or len(words) < 2: return []
    L = LATIN.get(make, make)
    return [f"{L} {' '.join(words[:n])}" for n in range(len(words) - 1, 0, -1)]

# ---- pass 1: the model's own article (and the make's, to recognise redirects to it), 50 per request ----
# (The order keeps earlier runs' requests the same, so their cached answers are reused.)
want = {}
for make, model in models:
    for t in names(make, model): want[t] = 1
for make in sorted({LATIN.get(b, b) for b, _ in models}): want[make] = 1
for make, model in models:
    for t in base_names(make, model): want[t] = 1
titles, found, target_of = list(want), {}, {}
for i in range(0, len(titles), 50):
    chunk = titles[i:i + 50]
    j = get({"action": "query", "prop": "pageimages", "piprop": "thumbnail|name", "pithumbsize": "500",
             "pilicense": "free", "redirects": "1", "titles": "|".join(chunk)})
    alias = {m["from"]: m["to"] for m in j["query"].get("normalized", []) + j["query"].get("redirects", [])}
    pages = {p["title"]: p for p in j["query"].get("pages", [])}
    for t in chunk:
        x = t
        for _ in range(5): x = alias.get(x, x)
        target_of[t] = x
        p = pages.get(x)
        if p and not p.get("missing") and commons_path(p):
            # Redirected: Wikipedia itself files this name under that article (e.g. Subaru BRZ -> Toyota 86).
            found[t] = (x, commons_path(p), x != t and norm(x) != norm(t))
    print(f"\rarticles {min(i + 50, len(titles))}/{len(titles)}", end="", file=sys.stderr)
print(file=sys.stderr)

photos, how = {}, {"article": 0, "redirect": 0, "base model": 0, "search": 0}
def accept(t, make, model):
    """The photo of title t, if its article is about this model (or Wikipedia redirects the name to one)."""
    if t not in found: return None
    title, path, redirected = found[t]
    if names_model(title, make, model): return path
    L = LATIN.get(make, make)
    mk = set(norm(make).split()) | set(norm(L).split()) | ({"vaz", "zhiguli"} if make == "Lada" else set())
    # A redirect to another article of the same make counts; one to the make's own article does not.
    if redirected and set(norm(title).split()) & mk and title != target_of.get(L) and norm(title) != norm(L):
        return path
    return None
for make, model in models:
    key = f"{make}|{model}"
    for t in names(make, model):
        path = accept(t, make, model)
        if path: photos[key] = path; how["redirect" if found[t][2] and not names_model(found[t][0], make, model) else "article"] += 1; break
    if key in photos: continue
    # A trim or body style: the photo of its base model ("Model 3 Long Range" -> "Tesla Model 3").
    for t in base_names(make, model):
        path = accept(t, make, t.split(" ", len(LATIN.get(make, make).split()))[-1])
        if path: photos[key] = path; how["base model"] += 1; break

# ---- pass 2: a Wikipedia search for the rest ----
missing = [(b, m) for b, m in models if f"{b}|{m}" not in photos] if SEARCH else []
for n, (make, model) in enumerate(missing):
    L = LATIN.get(make, make)
    q = f"{L} {model if not re.search('[А-Яа-яЁё]', model) else translit(model)} car"
    j = get({"action": "query", "generator": "search", "gsrsearch": q, "gsrlimit": "6", "gsrnamespace": "0",
             "prop": "pageimages", "piprop": "thumbnail|name", "pithumbsize": "500", "pilicense": "free"})
    for p in sorted(j.get("query", {}).get("pages", []), key=lambda p: p.get("index", 99)):
        if names_model(p["title"], make, model) and commons_path(p):
            photos[f"{make}|{model}"] = commons_path(p); how["search"] += 1; break
    print(f"\rsearch {n + 1}/{len(missing)}", end="", file=sys.stderr)
print(file=sys.stderr)

json.dump(dict(sorted(photos.items())), open("public/cars/photos.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(f"{len(photos)} of {len(models)} models have a photo: " + ", ".join(f"{v} {k}" for k, v in how.items()))
