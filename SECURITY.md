# Security

Rafael.tools is a static site: HTML, CSS and JavaScript files that run in the visitor's browser.
There is no server-side code, no database, no user accounts and no file uploads to a server.
Everything a visitor types or picks (images, CSV tables, text) stays in their browser.

## What applies, and what is done about it

| Risk | Applies here? | Protection |
|---|---|---|
| **XSS** (injected script) | Yes: pages build HTML from typed text, shared links, pasted tables and answers from outside APIs. | Every value inserted into HTML goes through `Site.esc` (or `textContent`). Every page also has a strict **Content-Security-Policy** (`scripts/csp.mjs`): scripts run only from this site and from the page's own inline scripts, matched by their SHA-256 hash, so injected markup cannot run code, inline event handlers and `javascript:` links are refused, and the page can only contact the hosts it needs. Answers from outside services are checked before use: currency codes must be three capital letters and rates positive numbers, photo addresses must be `https://upload.wikimedia.org/…`. |
| **Path traversal** | On the server, and in one place in the page. | nginx serves only the site folder: `..` paths are refused (400), symlinks are not followed, folders are never listed, hidden files (`.env`, `.git`), backups and config files return 404. In the page, a shared comparison link can name a car's spec file; only files in the site's own list are fetched. |
| **SQL injection** | No: there is no database and no server code that could pass input to one. | — If a backend is ever added, use parameterised queries only. |
| **IDOR** (opening someone else's record by changing an id) | No: there are no accounts and no stored records per user. Shared links hold only what the sender chose to share. | — If accounts are ever added, check ownership on the server for every request. |
| **CSRF** | No: nothing on the server changes state. | nginx accepts only GET and HEAD (405 for the rest); `form-action 'self'`. |
| **Clickjacking** | Yes. | `frame-ancestors 'none'` and `X-Frame-Options: DENY` (on hosts that send headers). |
| **Tabnabbing** | Yes, for links to other sites. | Every `target="_blank"` link has `rel="noopener"`. |
| **Prototype pollution** | From pasted tables. | Tables are read into objects with no prototype. |
| **MIME sniffing, referrer leaks, browser features** | Yes. | `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` turns off camera, microphone, location, payment, USB and sensors. |
| **Downgrade to HTTP** | Yes. | `Strict-Transport-Security` (two years). |
| **Cross-origin leaks** | Yes. | `Cross-Origin-Opener-Policy` and `Cross-Origin-Resource-Policy: same-origin`. |
| **Flooding and slow clients** | On the Docker/nginx server. | Per-address rate and connection limits (429), short timeouts, 1 KB request bodies (413). |
| **Container breakout** | On the Docker server. | nginx runs as a non-root user; `docker-compose.yml` runs read-only, with no Linux capabilities, `no-new-privileges`, and memory and process limits. |
| **Leaked secrets, stray files** | Yes. | `scripts/security-check.mjs` stops a deploy if the published folder holds dotfiles, backups, keys or anything that looks like an API key or token. |
| **Third-party code** | One library (`assets/vendor/qrcode.js`, MIT). | Kept inside the site, not loaded from a CDN. Google Fonts serves only fonts and stylesheets, allowed by the policy. |

## Checked before every deploy

`node scripts/check.mjs` (run by every workflow, by the Docker build and by the Netlify, Vercel and
Cloudflare build commands) fails when:

- a page has no Content-Security-Policy, or its policy no longer matches its inline scripts
  (fix: `node scripts/csp.mjs`);
- a page has an inline event handler (`onclick=` and the like) or a `javascript:` link;
- the site's code uses `eval`, `new Function`, string timers or `document.write`;
- a new-tab link has no `rel="noopener"`;
- the code fetches from a host the policy does not name (add it to `HOSTS` in `scripts/csp.mjs`);
- the published folder holds a file that should not be published, or something that looks like a secret;
- a server config lost one of its security headers.

The Docker CI job also starts the image and checks that traversal, hidden files, folder listings
and POST requests are refused.

## Limits

- **GitHub Pages cannot send headers.** There, the page's `<meta>` policy protects against XSS, but
  `frame-ancestors`, HSTS and the other headers are not sent. For all of them, deploy with Netlify,
  Cloudflare Pages, Vercel or Docker.
- Styles may be inline (`style-src 'unsafe-inline'`): the pages set colours and sizes in `style`
  attributes. Styles cannot run code.

## Reporting a problem

Please report security problems privately through GitHub:
**Security → Report a vulnerability** in this repository, rather than in a public issue.
