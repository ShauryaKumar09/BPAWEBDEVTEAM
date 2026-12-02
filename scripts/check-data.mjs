// Checks js/data.js: every reference points at something that exists, and every photo has a credit and files.
import { readFileSync, existsSync } from "node:fs";
import vm from "node:vm";

const ctx = { window: {} };
vm.runInNewContext(readFileSync("js/data.js", "utf8"), ctx);
const d = ctx.window.MARLOWBY;
const errors = [];
const cityIds = new Set(d.cities.map((c) => c.id));
const makerIds = new Set(d.makers.map((m) => m.id));
const credited = new Set(d.photos.map((p) => p.file));

if (!cityIds.has(d.currentCity)) errors.push(`currentCity "${d.currentCity}" is not a city`);
for (const m of d.makers) if (!cityIds.has(m.city)) errors.push(`maker ${m.id}: unknown city ${m.city}`);
for (const p of d.products) {
  if (!makerIds.has(p.maker)) errors.push(`product ${p.id}: unknown maker ${p.maker}`);
  if (!cityIds.has(p.city)) errors.push(`product ${p.id}: unknown city ${p.city}`);
}
const used = new Set([...d.cities, ...d.makers].map((x) => x.photo));
for (const f of used) {
  if (!credited.has(f)) errors.push(`photo ${f} has no credit row`);
  for (const size of [800, 1600]) for (const ext of ["jpg", "webp"])
    if (!existsSync(`assets/img/${f}-${size}.${ext}`)) errors.push(`missing assets/img/${f}-${size}.${ext}`);
}
for (const c of d.cities) if (!existsSync(c.url)) errors.push(`city page missing: ${c.url}`);

if (errors.length) { console.error("check-data: FAIL\n  " + errors.join("\n  ")); process.exit(1); }
console.log(`check-data: OK (${d.cities.length} cities, ${d.makers.length} makers, ${d.products.length} products, ${d.photos.length} credits)`);
