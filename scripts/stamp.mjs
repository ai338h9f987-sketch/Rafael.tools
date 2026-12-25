// Runs at deploy time only: adds ?v=<content hash> to local .js/.css links in the pages, so that
// browsers never mix a new page with an old cached script. The files in the repo stay clean.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { createHash } from "node:crypto";

const root = process.argv[2] || "public";
let links = 0;
for (const f of readdirSync(root, { recursive: true })) {
  if (!f.endsWith(".html")) continue;
  const page = join(root, f), html = readFileSync(page, "utf8");
  const out = html.replace(/(<(?:script|link)\b[^>]*?(?:src|href)=")(?![a-z]+:|\/)([^"?#]+\.(?:js|css))"/g, (_, pre, ref) => {
    links++;
    return `${pre}${ref}?v=${createHash("sha256").update(readFileSync(join(dirname(page), ref))).digest("hex").slice(0, 10)}"`;
  });
  if (out !== html) writeFileSync(page, out);
}
if (!links) { console.error("stamp: no links found"); process.exit(1); }
console.log(`stamp: ${links} links`);
