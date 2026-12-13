import { $$, data, esc } from "./util.js";
import { MAP_W, MAP_H, US_PATH, project } from "./us-map.js";

// Route map: a box travels by truck from this month's city to the member's home.
//   <div data-route="once">       homepage; the truck drives the whole route once when scrolled into view.
//   <div data-route="dashboard">  account page; the truck drives to today's stop and waits there.
// Both modes print a text summary and a stop-by-stop timeline, which carry the same information as the map.

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const NS = "http://www.w3.org/2000/svg";

const TRUCK =
  `<g class="route__truck-art" transform="translate(-22 -26)">` +
  `<rect x="0" y="4" width="28" height="18" rx="2" fill="#FAF7F2" stroke="#1E2A23" stroke-width="2"/>` +
  `<path d="M28 9h8l6 6v7H28z" fill="#B4471F" stroke="#1E2A23" stroke-width="2" stroke-linejoin="round"/>` +
  `<text x="14" y="17" text-anchor="middle" font-size="7" font-weight="700" fill="#1E2A23">M</text>` +
  `<circle cx="9" cy="24" r="4" fill="#1E2A23"/><circle cx="34" cy="24" r="4" fill="#1E2A23"/></g>`;

export function initRoutes() {
  $$("[data-route]").forEach((host) => build(host, host.dataset.route));
}

function build(host, mode) {
  const ship = data().member.shipment;
  const stops = ship.stops;
  const last = stops[stops.length - 1];
  const day = mode === "once" ? stops.length : ship.day;
  const pts = stops.map((s) => project(s.geo));

  // Cumulative distance to each stop, so a stop's place on the path is a fraction of the total.
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = cum[cum.length - 1];
  const target = cum[day - 1] / total;

  // The account map zooms to the route; the homepage map shows the whole country.
  let vb = [0, 0, MAP_W, MAP_H];
  if (mode !== "once") {
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), pad = 150;
    const x0 = Math.min(...xs) - pad * 1.6, x1 = Math.max(...xs) + pad * 1.6, y0 = Math.min(...ys) - pad, y1 = Math.max(...ys) + pad;
    vb = [x0, y0, x1 - x0, y1 - y0];
  }
  const k = vb[2] / MAP_W + 0.25; // scales markers, labels and the truck with the zoom
  const d = "M" + pts.map((p) => p.map((n) => n.toFixed(1)).join(" ")).join("L");
  const label = (p, text, anchor, dy) =>
    `<text x="${p[0].toFixed(1)}" y="${(p[1] + dy).toFixed(1)}" text-anchor="${anchor}" class="route__label" style="font-size:${(20 * k).toFixed(1)}px;stroke-width:${(5 * k).toFixed(1)}px">${esc(text)}</text>`;
  const dots = pts.map((p, i) => `<circle class="route__stop${i === 0 || i === pts.length - 1 ? " route__stop--end" : ""}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${((i === 0 || i === pts.length - 1 ? 7 : 4.5) * k).toFixed(1)}"/>`).join("");

  const summary =
    mode === "once"
      ? `A box leaves ${stops[0].name} on day 1 and reaches ${last.name}, ${last.state}, on day ${stops.length}.`
      : `Your box is in ${stops[day - 1].name}, ${stops[day - 1].state}: day ${day} of ${stops.length}. It arrives ${ship.arrives}.`;
  const uid = `route-${Math.random().toString(36).slice(2, 7)}`;

  host.classList.add("route");
  host.innerHTML =
    `<p class="route__summary" id="${uid}">${esc(summary)}</p>` +
    `<div class="route__map"><svg viewBox="${vb.map((n) => n.toFixed(1)).join(" ")}" aria-hidden="true" focusable="false">` +
    `<path class="route__land" d="${US_PATH}"/>` +
    `<path class="route__path" d="${d}"/>` +
    `<path class="route__done" d="${d}" pathLength="1"/>` +
    dots +
    label(pts[0], stops[0].name, "start", 28 * k) +
    label(pts[pts.length - 1], last.name, "start", -14 * k) +
    `<g class="route__truck"><g transform="scale(${k.toFixed(2)})">${TRUCK}</g></g></svg></div>` +
    `<ol class="route__timeline" aria-label="Shipping timeline">` +
    stops
      .map((s, i) => {
        const state = i + 1 < day ? "done" : i + 1 === day ? "now" : "next";
        const cur = i + 1 === day && mode !== "once" ? ' aria-current="step"' : "";
        return `<li class="is-${mode === "once" ? "done" : state}"${cur}><span class="route__day">Day ${s.day}</span> <strong>${esc(s.name)}, ${esc(s.state)}</strong> <span class="route__note">${esc(s.note)}</span></li>`;
      })
      .join("") +
    `</ol>`;

  const path = host.querySelector(".route__path");
  const done = host.querySelector(".route__done");
  const truck = host.querySelector(".route__truck");
  const len = path.getTotalLength();

  const place = (f) => {
    const p = path.getPointAtLength(len * f);
    truck.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
    done.style.strokeDasharray = `${f} 1`;
  };

  const drive = () => {
    if (reduced()) return place(target);
    const ms = 900 + 2600 * target, t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / ms);
      const eased = 1 - Math.pow(1 - t, 3);
      place(target * eased);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  place(reduced() ? target : 0);
  if (mode === "once" && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); drive(); }
    }, { threshold: 0.4 });
    io.observe(host);
  } else drive();
}
