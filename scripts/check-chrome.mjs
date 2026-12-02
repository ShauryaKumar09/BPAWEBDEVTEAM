// Fails if any page's header or footer differs from the partials (run `npm run build` to fix).
import { readFileSync } from "node:fs";
import { pages, render, block } from "./chrome.mjs";

const errors = [];
for (const file of pages()) {
  const html = readFileSync(file, "utf8");
  for (const part of ["header", "footer"]) {
    const m = html.match(block(part));
    if (!m) { errors.push(`${file}: missing <!-- chrome:${part} --> markers`); continue; }
    const inner = m[0].replace(`<!-- chrome:${part} -->`, "").replace(`<!-- /chrome:${part} -->`, "").trim();
    if (inner !== render(part, file, html)) errors.push(`${file}: ${part} differs from partials/${part}.html`);
  }
}
if (errors.length) { console.error("check-chrome: FAIL\n  " + errors.join("\n  ")); process.exit(1); }
console.log(`check-chrome: OK (${pages().length} pages)`);
