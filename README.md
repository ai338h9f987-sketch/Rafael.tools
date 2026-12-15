# Rafael.tools: PhoneCompare

A static smartphone comparison site that works like a car comparison site:

- **Browse** the catalog. Filter by brand, type (bar, foldable, flip) and max price, then sort.
- **Compare** up to 4 phones side by side across overview, display, performance, cameras, battery and build.
- **Highlight best** marks the winning value in each row with a ★.
- **Hide identical specs** shows only the rows where the phones differ.
- **Scorecard** counts how many rows each phone wins.
- **Shareable links**: the selection is stored in the URL (`#compare=id1,id2`).

There's no build step and no dependencies. Everything that gets deployed is in `public/`.

## Project layout

```
public/              ← the website (deploy this folder)
  index.html
  app.js
  styles.css
  data/phones.js     ← phone catalog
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

## Add or edit phones

Edit `public/data/phones.js`. Each phone is one object, and the field meanings are documented at the top of the file.
Use `null` for values the maker doesn't publish. Then run `npm run check`.
CI runs the same check on every push.
