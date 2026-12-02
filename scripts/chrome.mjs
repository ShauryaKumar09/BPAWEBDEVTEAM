// Shared helpers: find site pages and render the header/footer partials for a page.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

export function pages() {
  const top = readdirSync(".").filter((f) => f.endsWith(".html"));
  const sub = readdirSync("cities").filter((f) => f.endsWith(".html")).map((f) => join("cities", f));
  return [...top, ...sub];
}
const rootFor = (file) => (file.includes("/") ? "../" : "");
const navFor = (html) => (html.match(/<body[^>]*data-nav="([^"]+)"/) || [])[1] || "";

export function render(part, file, html) {
  let out = readFileSync(`partials/${part}.html`, "utf8").replaceAll("{{root}}", rootFor(file));
  const nav = navFor(html);
  if (nav) out = out.replaceAll(`data-nav="${nav}"`, `data-nav="${nav}" aria-current="page"`);
  return out.trim();
}
export const block = (part) => new RegExp(`(<!-- chrome:${part} -->)[\\s\\S]*?(<!-- /chrome:${part} -->)`);
