// Writes the shared header and footer partials into every page between its chrome markers.
import { readFileSync, writeFileSync } from "node:fs";
import { pages, render, block } from "./chrome.mjs";

for (const file of pages()) {
  let html = readFileSync(file, "utf8");
  for (const part of ["header", "footer"]) {
    if (!block(part).test(html)) { console.warn(`sync-chrome: ${file} has no ${part} markers, skipped`); continue; }
    html = html.replace(block(part), (_, a, b) => `${a}\n${render(part, file, html)}\n${b}`);
  }
  writeFileSync(file, html);
}
console.log("sync-chrome: done");
