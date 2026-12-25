// Writes a Content-Security-Policy <meta> tag into every page, right after <meta charset>.
// The policy allows scripts only from this site plus each page's own inline scripts (by their
// SHA-256 hash), so injected markup cannot run code. The meta tag is used because GitHub Pages
// cannot send headers; hosts that can (nginx, Netlify, Vercel, Cloudflare) also send the
// header-only parts (frame-ancestors and the rest; see deploy/).
//   node scripts/csp.mjs          update the tags after changing an inline script
//   node scripts/csp.mjs --check  fail if any tag is missing or out of date (run by check.mjs)
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

// Every outside host the pages use, and what for.
export const HOSTS = {
  style: ["https://fonts.googleapis.com"],                        // Google Fonts stylesheets
  font: ["https://fonts.gstatic.com"],                            // Google Fonts files
  img: ["https://upload.wikimedia.org"],                          // car and phone photos
  connect: [
    "https://en.wikipedia.org", "https://commons.wikimedia.org",  // photo lookups
    "https://open.er-api.com",                                    // exchange rates
    "https://vpic.nhtsa.dot.gov"                                  // VIN decoding (NHTSA)
  ]
};

export function policy(html) {
  const hashes = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)]
    .map(m => `'sha256-${createHash("sha256").update(m[1], "utf8").digest("base64")}'`);
  return [
    "default-src 'self'",
    `script-src 'self' ${hashes.join(" ")}`.trim(),
    `style-src 'self' 'unsafe-inline' ${HOSTS.style.join(" ")}`,
    `font-src 'self' ${HOSTS.font.join(" ")}`,
    `img-src 'self' data: blob: ${HOSTS.img.join(" ")}`,
    `connect-src 'self' ${HOSTS.connect.join(" ")}`,
    "media-src 'self' data: blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "worker-src 'none'",
    "manifest-src 'self'"
  ].join("; ");
}

const TAG = /\n?[ \t]*<meta http-equiv="Content-Security-Policy" content="[^"]*">/;

export function pages(root = "public") {
  return readdirSync(root, { recursive: true }).filter(f => f.endsWith(".html")).map(f => join(root, f));
}

// The page with its tag set to the policy its current scripts need.
export function withPolicy(html) {
  const bare = html.replace(TAG, "");
  const m = bare.match(/^([ \t]*)<meta charset="utf-8">/mi);
  if (!m) throw new Error("no <meta charset>");
  return bare.replace(m[0], `${m[0]}\n${m[1]}<meta http-equiv="Content-Security-Policy" content="${policy(bare)}">`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const check = process.argv.includes("--check");
  const stale = [];
  for (const page of pages()) {
    const html = readFileSync(page, "utf8"), next = withPolicy(html);
    if (next === html) continue;
    if (check) stale.push(page); else writeFileSync(page, next);
  }
  if (check && stale.length) {
    console.error(`csp: out of date in ${stale.join(", ")}\n  run: node scripts/csp.mjs`);
    process.exit(1);
  }
  console.log(check ? "csp: all pages up to date" : "csp: pages updated");
}
