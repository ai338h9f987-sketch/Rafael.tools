// Security checks over the published files, run by check.mjs (and so before every deploy).
// Each rule guards against a way a static site can still be attacked:
//  - every page carries an up-to-date Content-Security-Policy (no injected script can run);
//  - no inline event handlers or javascript: links, which a policy would have to allow;
//  - no eval, new Function, string timers or document.write in the site's own code;
//  - links that open a new tab cannot reach back into this page (rel="noopener");
//  - every outside host the code contacts is one the policy names;
//  - nothing but site files is published (no dotfiles, backups, keys or source maps);
//  - no secrets (API keys, tokens, private keys) in what is published;
//  - the server configs keep their security headers.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, basename } from "node:path";
import { pages, withPolicy, HOSTS } from "./csp.mjs";

export function securityErrors(root = "public") {
  const errors = [];
  const files = readdirSync(root, { recursive: true }).map(f => join(root, f)).filter(f => statSync(f).isFile());
  const own = files.filter(f => /\.(html|js)$/.test(f) && !f.includes("/vendor/"));
  const text = f => readFileSync(f, "utf8");

  for (const page of pages(root)) {
    const html = text(page);
    if (!/<meta http-equiv="Content-Security-Policy"/.test(html)) errors.push(`${page}: no Content-Security-Policy (run node scripts/csp.mjs)`);
    else if (withPolicy(html) !== html) errors.push(`${page}: Content-Security-Policy out of date (run node scripts/csp.mjs)`);
    for (const [m] of html.matchAll(/<[a-z][^>]*\son[a-z]+\s*=/gi)) errors.push(`${page}: inline event handler ${m.slice(0, 60)}`);
  }
  for (const f of own) {
    const src = text(f);
    for (const [m] of src.matchAll(/(?:href|src|action)\s*=\s*["'`]?\s*javascript:/gi)) errors.push(`${f}: javascript: link ${m}`);
    for (const [m] of src.matchAll(/\beval\s*\(|\bnew\s+Function\s*\(|\bset(?:Timeout|Interval)\s*\(\s*["'`]|document\.write(?:ln)?\s*\(/g)) errors.push(`${f}: unsafe code ${m}`);
    for (const [m] of src.matchAll(/<a\b[^>]*target="?_blank"?[^>]*>/g)) if (!/rel="[^"]*noopener/.test(m)) errors.push(`${f}: target=_blank without rel=noopener: ${m.slice(0, 80)}`);
    const allowed = [...HOSTS.connect, ...HOSTS.img, ...HOSTS.style, ...HOSTS.font];
    for (const [, url] of src.matchAll(/fetch\(\s*[`"'](https:\/\/[^/`"'$]+)/g)) if (!allowed.includes(url)) errors.push(`${f}: fetches ${url}, which the policy does not allow`);
  }
  for (const f of files) {
    const name = basename(f), rel = f.slice(root.length + 1);
    const allowedDot = rel.startsWith(".well-known/") || name === "_headers";
    if (!allowedDot && (rel.split("/").some(p => p.startsWith(".")) || /\.(bak|old|orig|swp|tmp|log|sql|sqlite|db|env|pem|key|p12|map|zip|tar|gz)$/i.test(name)))
      errors.push(`${f}: should not be published`);
    if (/\.(html|js|json|css|txt|svg)$/.test(name) || name === "_headers") {
      const src = text(f);
      const secret = src.match(/AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{40,}|sk-[A-Za-z0-9_-]{32,}|xox[baprs]-[A-Za-z0-9-]{10,}|AIza[0-9A-Za-z_-]{35}|-----BEGIN [A-Z ]*PRIVATE KEY-----/);
      if (secret) errors.push(`${f}: looks like a secret (${secret[0].slice(0, 8)}…)`);
    }
  }
  const must = ["frame-ancestors 'none'", "X-Content-Type-Options", "Strict-Transport-Security", "Referrer-Policy", "Permissions-Policy"];
  for (const conf of ["deploy/security-headers.inc", "public/_headers", "vercel.json"])
    for (const h of must) if (!text(conf).includes(h)) errors.push(`${conf}: missing ${h}`);
  return errors;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const errors = securityErrors();
  if (errors.length) { console.error(errors.map(e => "✗ " + e).join("\n")); process.exit(1); }
  console.log("✓ security checks passed");
}
