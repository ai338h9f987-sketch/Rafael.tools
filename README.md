# Rafael.tools

Набор бесплатных инструментов в браузере, на русском, в тёмном дизайне с тёплым «сиянием». Статический сайт: без сервера и без сборки.

| Раздел | Путь | Что делает |
|---|---|---|
| Сравнение машин | `cars/` | Один каталог: больше 3 740 моделей (215 марок) с фото и поколениями; 14 000 версий для рынка США с характеристиками; 140 подробных моделей, от ВАЗ-2101 до новинок, до 4 бок о бок |
| История автомарок | `car-brands/` | 44 марки: год, страна, основатели, лента времени |
| Расшифровка шин | `tires/` | Код вроде 225/45 R17 94W: нагрузка, скорость, DOT, сравнение размеров |
| Номера | `plates/` | Один список всех 187 стран с международными кодами (у России и Украины коды регионов), номер любой страны |
| Продажи автомобилей | `car-sales/` | Годовые продажи по странам (оценки) и свои месячные данные из CSV |
| Сравнение телефонов | `phones/` | 182 смартфона 2007–2026 годов с фото из Википедии |
| Расшифровка VIN | `vin/` | Страна, производитель, год, контрольная цифра; по кнопке запрос в базу NHTSA |
| Угадай марку | `guess-brand/` | Викторина на данных `car-brands/data.js` |
| Конвертер единиц | `units/` | Мощность, длина, давление, скорость, момент, расход, вес, объём, температура |
| Конвертер валют | `currency/` | Дневной курс open.er-api.com (ссылка на источник обязательна) или свой курс |
| Генератор паролей | `password/` | Случайный, читаемый, PIN; оценка надёжности |
| Колесо выбора | `wheel/` | Случайный выбор из своего списка |
| Генератор градиентов | `gradient/` | CSS и PNG, до 6 цветов |
| Угадай цвет | `guess-color/` | Игра с HEX-кодами |
| Тест Морзе | `morse-test/` | На слух, по знакам, передача |
| Коды цвета | `color/` | HEX, RGB, HSL, HSV, CMYK, оттенки, гармонии, контраст |
| Смешивание цветов | `mix/` | До 6 цветов в процентах, итоговый код |
| Азбука Морзе | `morse/` | Генератор и переводчик: звук и свет, скачивание WAV и PNG, ссылка |
| Генератор QR-кода | `qr/` | Ссылка, текст, Wi-Fi, контакт, телефон, SMS, email; цвета, форма точек, PNG и SVG |
| Картинка в символы | `ascii/` | Картинка из знаков . , : / ? > < # @ в окне терминала: 3 уровня качества, цвета, TXT и PNG |
| Генератор подписи | `signature/` | 16 рукописных шрифтов, PNG |

Справочник марок, моделей и поколений (`public/cars/models.js`) собран скриптом `scripts/build-models.py` из открытой базы [auto-parts-db](https://github.com/lifeofcapo/car-api) (lifeofcapo, лицензия MIT).

Характеристики 14 000 версий (`public/cars/specs/*.json`, по файлу на марку) добавлены скриптом `scripts/build-specs.py` из базы расхода топлива EPA и Министерства энергетики США ([fueleconomy.gov](https://www.fueleconomy.gov/feg/download.shtml), открытые данные, модельные годы 1984–2020). Скрипт также дополняет справочник моделями, которых в нём не было:

```bash
python3 scripts/build-models.py <auto-parts-db>/dist/esm/data/brands.js
python3 scripts/build-specs.py vehicles.csv
```

Фотографии моделей (`public/cars/photos.json`, «Марка|Модель» → файл на Wikimedia Commons) подбирает скрипт `scripts/build-photos.py`: главное фото статьи о модели в английской Википедии, статьи, на которую Википедия перенаправляет её название, или базовой модели для комплектаций («Model 3 Long Range» → Tesla Model 3). Берутся только свободные фото, и только если заголовок статьи называет саму модель. Для остальных моделей сайт ищет фото прямо в браузере посетителя: поиск по Википедии, затем по Wikimedia Commons, с той же проверкой названия.

```bash
python3 scripts/build-photos.py <папка-кэша> --no-search
```

QR-коды кодирует библиотека [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (Kazuhiko Arase, лицензия MIT), копия лежит в `public/assets/vendor/qrcode.js`.

Общие файлы: `public/assets/site.css` (дизайн), `site.js` (меню, список инструментов), `compare.js` (движок сравнения), `color.js` (работа с цветом).
Проверка данных и ссылок: `node scripts/check.mjs`. Локальный запуск: `npm start` → http://localhost:3000.

## Project layout

```
public/              ← the website (deploy this folder)
  index.html         ← hub page with all tools
  assets/            ← shared site.css, site.js, compare.js, color.js
  phones/, cars/     ← comparisons (data.js = catalog)
  car-brands/, tires/, plates/, car-sales/, color/, mix/, morse/, qr/, ascii/, signature/
  vin/, units/, currency/, password/, wheel/, gradient/, guess-brand/, guess-color/, morse-test/
  assets/vendor/     ← qrcode.js (MIT, Kazuhiko Arase)
  404.html, favicon.svg, robots.txt, _headers
scripts/check.mjs    ← validates the catalog and file references
deploy/              ← nginx config for the Docker image
Dockerfile
netlify.toml, vercel.json, .github/workflows/
```

## Run locally

```bash
npm start            # serves public/ at http://localhost:3000
npm run check        # validates data/phones.js
```

You can also open `public/index.html` directly in a browser.

## Deploy

Pick one option. In every case the publish directory is `public` and there's no build command.

### GitHub Pages
1. Merge this branch into `main`.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Each push to `main` runs `.github/workflows/pages.yml`, which checks the data and then deploys.

Note: GitHub Pages on a private repo needs a paid GitHub plan (Pro, Team or Enterprise).

### Netlify
Import the repo. `netlify.toml` already sets the publish directory to `public`.

### Vercel
Import the repo. `vercel.json` already sets the output directory to `public`, with no framework and no build.

### Cloudflare Pages
Create a project from the repo. Set **Build command** to empty and **Build output directory** to `public`.
Cloudflare picks up the headers in `public/_headers`.

### Docker (any server or container platform)
```bash
docker build -t phonecompare .
docker run -p 8080:8080 phonecompare
```
This is nginx (unprivileged, port 8080) with gzip, security headers, a 404 page and a `/healthz` endpoint.
It works on Fly.io, Render, Railway, Cloud Run, Kubernetes and similar platforms.

### Any static host or bucket (S3, GCS, Azure)
Upload the contents of `public/` and set `index.html` as the index document and `404.html` as the error document.

## Add or edit phones and cars

Edit `public/phones/data.js`. Each phone is one object, and the field meanings are documented at the top of the file.
Use `null` for values the maker doesn't publish. Then run `npm run check`.
CI runs the same check on every push.
