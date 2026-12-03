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
const MODELS = new Set(["bottle", "candle", "bag", "cards", "tin", "jar"]);
for (const p of d.products) if (p.model !== undefined && !MODELS.has(p.model)) errors.push(`product ${p.id}: unknown model "${p.model}"`);
const shown = d.products.filter((p) => p.city === d.currentCity && p.model).length;
if (shown < 6) errors.push(`current city has ${shown} products with a 3D model; the box story needs 6`);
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

// Map positions and the demo member used by the route map and account.html.
const isGeo = (g) => Array.isArray(g) && g.length === 2 && g[0] > -125 && g[0] < -66 && g[1] > 24 && g[1] < 50;
for (const c of d.cities) if (!isGeo(c.geo)) errors.push(`city ${c.id}: missing or bad geo [lon, lat]`);
const m = d.member;
if (!m) errors.push("member is missing");
else {
  if (!isGeo(m.home && m.home.geo)) errors.push("member.home.geo missing or bad");
  for (const id of m.received) if (!cityIds.has(id)) errors.push(`member.received: unknown city ${id}`);
  const stops = (m.shipment && m.shipment.stops) || [];
  if (stops.length < 2) errors.push("member.shipment needs at least 2 stops");
  stops.forEach((s, i) => { if (!isGeo(s.geo)) errors.push(`shipment stop ${i + 1}: bad geo`); });
  if (!(m.shipment.day >= 1 && m.shipment.day <= stops.length)) errors.push("member.shipment.day is out of range");
}

if (errors.length) { console.error("check-data: FAIL\n  " + errors.join("\n  ")); process.exit(1); }
console.log(`check-data: OK (${d.cities.length} cities, ${d.makers.length} makers, ${d.products.length} products, ${d.photos.length} credits)`);
