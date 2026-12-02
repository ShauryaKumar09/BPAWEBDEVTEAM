// Every internal href must point at an existing file and, if it has a #hash, an existing id there.
import { readFileSync, existsSync } from "node:fs";
import { dirname, join, normalize } from "node:path";
import { pages } from "./chrome.mjs";

const ids = (file) => new Set([...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const errors = [];
let count = 0;
for (const file of pages()) {
  const html = readFileSync(file, "utf8");
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(href)) continue;
    count++;
    if (href === "#" || href === "") { errors.push(`${file}: empty link href="${href}"`); continue; }
    const [path, hash] = href.split("#");
    const target = path ? normalize(join(dirname(file), path.split("?")[0])) : file;
    if (!existsSync(target)) { errors.push(`${file}: ${href} -> missing file ${target}`); continue; }
    if (hash && !ids(target).has(hash)) errors.push(`${file}: ${href} -> no id="${hash}" in ${target}`);
  }
}
if (errors.length) { console.error("check-links: FAIL\n  " + errors.join("\n  ")); process.exit(1); }
console.log(`check-links: OK (${count} internal links)`);
