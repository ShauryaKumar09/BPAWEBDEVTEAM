import { esc } from "./util.js";
import { MAP_W, US_PATH, project } from "./us-map.js";

// Route map on the account page: the stops between this month's city and the member's town.
// The box waits at stop number `start`. "Play the trip" moves it to the door and steps through the timeline,
// which carries the same information as the map in text. This file draws a plain map; where 3D works,
// js/src/three/route-globe.js swaps in the satellite globe through `host.route`.
// Positions are counted in stops: 1.5 is halfway between the second and third stop.

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const TRUCK =
  `<g class="route__truck-art" transform="translate(-22 -26)">` +
  `<rect x="0" y="4" width="28" height="18" rx="2" fill="#FAF7F2" stroke="#1E2A23" stroke-width="2"/>` +
  `<path d="M28 9h8l6 6v7H28z" fill="#B4471F" stroke="#1E2A23" stroke-width="2" stroke-linejoin="round"/>` +
  `<text x="14" y="17" text-anchor="middle" font-size="7" font-weight="700" fill="#1E2A23">M</text>` +
  `<circle cx="9" cy="24" r="4" fill="#1E2A23"/><circle cx="34" cy="24" r="4" fill="#1E2A23"/></g>`;

export function drawRoute(host, stops, { summary, start }) {
  const onMap = stops.filter((s) => !s.offMap);
  const pts = onMap.map((s) => project(s.geo));
  const first = pts[0], end = pts[pts.length - 1];

  // Each stop's place on the path, as a fraction of its length.
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const at = cum.map((c) => c / cum[cum.length - 1]);

  // Zoom to the route.
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), padX = 170, padY = 100;
  const x0 = Math.min(...xs) - padX, y0 = Math.min(...ys) - padY;
  const vb = [x0, y0, Math.max(...xs) + padX - x0, Math.max(...ys) + padY - y0];
  const k = vb[2] / MAP_W + 0.25; // scales markers, labels and the truck with the zoom
  const d = "M" + pts.map((p) => p.map((n) => n.toFixed(1)).join(" ")).join("L");
  const label = (p, text, below) =>
    `<text x="${p[0].toFixed(1)}" y="${(p[1] + (below ? 36 : -34) * k).toFixed(1)}" text-anchor="middle" class="route__label" style="font-size:${(20 * k).toFixed(1)}px;stroke-width:${(5 * k).toFixed(1)}px">${esc(text)}</text>`;
  const isEnd = (i) => i === 0 || i === pts.length - 1;
  const dots = pts.map((p, i) => `<circle class="route__stop${isEnd(i) ? " route__stop--end" : ""}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${((isEnd(i) ? 7 : 4.5) * k).toFixed(1)}"/>`).join("");
  const homeIsSouth = end[1] > first[1];

  host.classList.add("route");
  host.innerHTML =
    `<p class="route__summary">${esc(summary)}</p>` +
    `<div class="route__map"><svg viewBox="${vb.map((n) => n.toFixed(1)).join(" ")}" aria-hidden="true" focusable="false">` +
    `<path class="route__land" d="${US_PATH}"/><path class="route__path" d="${d}"/><path class="route__done" d="${d}" pathLength="1"/>` +
    dots +
    label(first, onMap[0].name, !homeIsSouth) +
    label(end, onMap[onMap.length - 1].name, homeIsSouth) +
    `<g class="route__truck"><g transform="scale(${k.toFixed(2)})">${TRUCK}</g></g></svg></div>` +
    `<div><button class="btn btn--line btn--sm" type="button">Play the trip</button> <span class="route__arrived" role="status"></span></div>` +
    `<ol class="route__timeline" aria-label="Delivery timeline">` +
    stops.map((s) => `<li><span class="route__day">Day ${s.day}</span> <strong>${esc(s.name)}, ${esc(s.state)}</strong> <span class="route__note">${esc(s.note)}</span></li>`).join("") +
    `</ol>`;

  const path = host.querySelector(".route__path"), done = host.querySelector(".route__done"), truck = host.querySelector(".route__truck");
  const rows = [...host.querySelectorAll(".route__timeline li")];
  const len = path.getTotalLength();

  const route = (host.route = { stops, at: start, view: null });

  // Marks the timeline, and moves the truck on the drawn map.
  const place = (pos) => {
    const now = Math.min(rows.length - 1, Math.floor(pos + 1e-6));
    rows.forEach((li, i) => {
      li.className = i < now ? "is-done" : i === now ? "is-now" : "is-next";
      if (i === now) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    const i = Math.min(Math.floor(pos), at.length - 2), f = at[i] + (at[i + 1] - at[i]) * Math.min(1, pos - i);
    const p = path.getPointAtLength(len * f);
    truck.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
    done.style.strokeDasharray = `${f} 1`;
  };

  const arrived = host.querySelector(".route__arrived"), lastStop = stops.length - 1;
  const finish = () => { place(lastStop); arrived.textContent = "Delivered"; };
  let frame = 0;
  host.querySelector("button").addEventListener("click", (e) => {
    cancelAnimationFrame(frame);
    e.currentTarget.textContent = "Play it again";
    const view = route.view;
    if (reduced()) { finish(); if (view) view.still(lastStop); return; }
    arrived.textContent = "";
    if (view) view.begin();
    const t0 = performance.now(), ms = view ? view.duration : 5000;
    const step = (now) => {
      const t = Math.min(1, Math.max(0, (now - t0) / ms));
      place(view ? view.play(t, now - t0) : lastStop * (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2));
      if (t < 1) frame = requestAnimationFrame(step); else finish();
    };
    frame = requestAnimationFrame(step);
  });
  place(start);
}
