// Homepage box story: a pinned stage where scrolling opens the 3D box, raises this month's
// items, packs them again, and hands off to a satellite globe that follows the box. Text lives in the HTML.
import { cityMonth } from "../calendar.js";
import { Vector3 } from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { createStage } from "./stage.js";
import { buildBox, H, LID_REST } from "./box.js";
import { buildItems } from "./items.js";
import { C } from "./textures.js";
import { createGlobe } from "./globe.js";
import { MAP_W, US_PATH, project } from "../us-map.js";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function mapSVG(stops) {
  const pts = stops.map((s) => project(s.geo));
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const m = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2];
    d += ` Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
  // Frame the route with room around it.
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs) - 120, x1 = Math.max(...xs) + 90, y0 = Math.min(...ys) - 55, y1 = Math.max(...ys) + 65;
  const end = (i) => i === 0 || i === pts.length - 1;
  return (
    `<svg viewBox="${x0.toFixed(0)} ${y0.toFixed(0)} ${(x1 - x0).toFixed(0)} ${(y1 - y0).toFixed(0)}" aria-hidden="true" focusable="false">` +
    `<path class="land" d="${US_PATH}"/><path class="road" d="${d}"/><path class="road-done" d="${d}" pathLength="1"/>` +
    pts.map((p, i) => `<g class="stop${end(i) ? " end" : ""}" transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})"><circle r="${end(i) ? 4 : 2.6}"/><text x="7" y="${i === 0 ? 12 : -6}">${esc(stops[i].name)}</text></g>`).join("") +
    `<g class="truck"><g transform="translate(-11 -12) scale(.5)"><rect x="0" y="4" width="28" height="18" rx="2" fill="${C.paper}" stroke="${C.forest}" stroke-width="2.4"/><path d="M28 9h8l6 6v7H28z" fill="${C.rust}" stroke="${C.forest}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="9" cy="24" r="4" fill="${C.forest}"/><circle cx="34" cy="24" r="4" fill="${C.forest}"/></g></g></svg>`
  );
}

export function initStory(host) {
  const data = window.MARLOWBY;
  const city = data.cities.find((c) => c.id === data.currentCity);
  const makerName = (id) => (data.makers.find((m) => m.id === id) || { name: "" }).name;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches || /[?&]still=1/.test(location.search);
  const stageEl = host.querySelector(".story__stage");
  const phone = stageEl.clientWidth / stageEl.clientHeight < 0.8;

  // Phones: give the captions a band as tall as the tallest one, plus room for the announcement bar above the page.
  if (phone) {
    const fit = () => stageEl.style.setProperty("--caps-h", `${Math.max(...[...host.querySelectorAll(".story__cap")].map((c) => c.offsetHeight)) + 60}px`);
    fit();
    document.fonts.ready.then(fit);
    window.addEventListener("resize", fit);
  }
  const stage = createStage(host.querySelector("canvas"), stageEl, { fov: 32 });
  const { camera, target, rig } = stage;
  const { box, lid, printed } = buildBox(city);
  rig.add(box);
  const items = buildItems(data.products.filter((p) => p.city === city.id), makerName, { phone });
  items.forEach((it) => box.add(it.obj));

  // Text from data: step label, item list, labels that follow the items.
  const step = host.querySelector("[data-story-step]");
  if (step) step.textContent = `${cityMonth(city).split(" ")[0]} · Box ${city.boxNo}`;
  const list = host.querySelector("[data-story-items]");
  if (list) list.innerHTML = items.map((it) => `<li>${esc(it.product.name)}, from ${esc(it.maker)}</li>`).join("");
  const makers = host.querySelector("[data-story-makers]");
  if (makers) makers.textContent = `Small-batch goods from ${city.name}'s independent makers: ${[...new Set(items.map((it) => it.maker))].join(", ")}.`;
  const tags = host.querySelector(".story__tags");
  items.forEach((it) => {
    it.tag = document.createElement("p");
    it.tag.className = "story__tag";
    it.tag.innerHTML = `<strong>${esc(it.product.name.split(",")[0])}</strong><span>${esc(it.maker)}</span>`;
    tags.append(it.tag);
  });

  const stops = data.exampleRoute.stops, last = stops[stops.length - 1];
  const mapEl = host.querySelector(".story__map");
  mapEl.innerHTML = mapSVG(stops);
  // The map card is sized by width and height in CSS; it needs the map's aspect ratio for that.
  const vb = mapEl.querySelector("svg").viewBox.baseVal;
  mapEl.style.setProperty("--map-r", (vb.width / vb.height).toFixed(3));
  const route = host.querySelector("[data-story-route]");
  if (route) route.textContent = `The box leaves ${stops[0].name} on day 1 and reaches ${last.name}, ${last.state}, on day ${stops.length}, by way of ${stops.slice(1, -1).map((s) => s.name).join(", ")}.`;
  const truck = mapEl.querySelector(".truck"), done = mapEl.querySelector(".road-done");

  const caps0 = [...host.querySelectorAll(".story__cap")];
  // Layout: wide screens keep the box right of the captions; phones center it above the caption band.
  const L = phone
    ? { x0: 0, cam: [0, 4.2, 9.2], target: 0.95, upTarget: 2.25, upCam: [0, 5.2, 10.4], endRig: [0, 1.2, -1], endScale: 0.001 }
    : { x0: 1.35, cam: [0, 4.2, 9.5], target: 1.2, upTarget: 2.45, upCam: [0, 5.4, 10.8], endRig: [3.6, 0.2, -1], endScale: 0.001 };
  // Wide screens: center the box in the empty space between the captions and the stage's right edge.
  if (!phone) {
    const W = stageEl.clientWidth, H = stageEl.clientHeight;
    const halfW = Math.tan((stage.camera.fov * Math.PI) / 360) * Math.hypot(...L.cam) * (W / H);
    const capsRight = host.querySelector(".story__caps").getBoundingClientRect().right - stageEl.getBoundingClientRect().left;
    const centerPx = (Math.min(capsRight, W * 0.6) + W) / 2;
    L.x0 = Math.min(halfW - 3.1, Math.max(1.0, (centerPx / W * 2 - 1) * halfW));
  }
  // Wide screens, last scene: the map scene's caption sits centered vertically in the stage.
  if (!phone) {
    const sr = stageEl.getBoundingClientRect(), capsR = host.querySelector(".story__caps").getBoundingClientRect();
    const lastCap = caps0[caps0.length - 1];
    lastCap.style.bottom = `${(sr.bottom - capsR.bottom) * -1 + stageEl.clientHeight / 2}px`;
    gsap.set(lastCap, { yPercent: 50 });
  }
  rig.position.x = L.x0;
  target.y = L.target;
  camera.position.set(...L.cam);

  // "Skip the intro" scrolls smoothly to the map scene without playing the box animation on the way:
  // the scroll link is paused, the stage fades to the map scene, then the page glides there.
  let trigger = null, skipping = false;
  const MAP_AT = 7.2; // seconds into the timeline: box gone, map in, box about to leave Savannah
  const skip = host.querySelector(".story__skip");
  if (skip) skip.addEventListener("click", (e) => {
    if (!trigger) return; // still layout: the plain anchor link is enough
    e.preventDefault();
    if (skipping) return;
    skipping = true;
    const p = MAP_AT / tl.duration();
    const y = trigger.start + (trigger.end - trigger.start) * p;
    trigger.disable(false);
    gsap.to(stageEl, { autoAlpha: 0, duration: 0.15, onComplete() {
      tl.progress(p);
      stage.render();
      gsap.to(stageEl, { autoAlpha: 1, duration: 0.25 });
      window.scrollTo({ top: y, behavior: "smooth" });
      const t0 = performance.now();
      const settle = () => {
        if (Math.abs(window.scrollY - y) > 2 && performance.now() - t0 < 2500) return requestAnimationFrame(settle);
        trigger.enable(false, false);
        trigger.update();
        skipping = false;
      };
      requestAnimationFrame(settle);
    } });
  });

  const caps = [...host.querySelectorAll(".story__cap")];
  const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, paused: true });
  const capIn = (i, at) => {
    tl.to(caps.filter((_, j) => j !== i), { autoAlpha: 0, y: -16, duration: 0.3 }, at);
    tl.fromTo(caps[i], { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4 }, at + 0.1);
  };
  gsap.set(caps.slice(1), { autoAlpha: 0 });

  tl.fromTo(box.rotation, { y: -0.85 }, { y: -0.42, duration: 1 }, 0);
  tl.fromTo(camera.position, { y: L.cam[1] + 0.4, z: L.cam[2] + 1 }, { y: L.cam[1], z: L.cam[2], duration: 1 }, 0);
  // Lid lifts, tips back, and leaves the frame.
  capIn(1, 1);
  tl.to(lid.position, { y: H + 1.6, duration: 0.7, ease: "power3.out" }, 1);
  tl.to(lid.rotation, { x: -0.45, z: 0.08, duration: 0.7 }, 1.1);
  tl.to(lid.position, { y: H + 5.5, z: -5, duration: 0.7, ease: "power2.in" }, 1.6);
  tl.to(target, { y: L.upTarget, duration: 1 }, 1.2);
  tl.to(camera.position, { y: L.upCam[1], z: L.upCam[2], duration: 1 }, 1.2);
  // Items rise one after another and turn to face the camera.
  capIn(2, 2);
  items.forEach((it, i) => {
    const at = 2 + i * 0.18;
    tl.to(it.obj.position, { x: it.up[0], y: it.up[1], z: it.up[2], duration: 0.9, ease: "power3.out" }, at);
    tl.to(it.obj.rotation, { x: it.rx, y: it.ry + 0.42, duration: 0.9, ease: "power3.out" }, at);
    tl.to(it.show, { v: 1, duration: 0.3 }, at + 0.5);
  });
  tl.to({}, { duration: 0.6 });
  // Back in the box, lid back on.
  capIn(3, 4.4);
  items.forEach((it, i) => {
    const at = 4.4 + (5 - i) * 0.08;
    tl.to(it.show, { v: 0, duration: 0.2 }, at);
    tl.to(it.obj.position, { x: it.rest[0], y: it.rest[1], z: it.rest[2], duration: 0.6 }, at);
    tl.to(it.obj.rotation, { x: 0, y: 0, duration: 0.6 }, at);
  });
  tl.to(lid.position, { y: LID_REST, z: 0, duration: 0.7, ease: "power3.inOut" }, 4.9);
  tl.to(lid.rotation, { x: 0, z: 0, duration: 0.6 }, 4.9);
  tl.to(target, { y: L.target, duration: 0.8 }, 4.9);
  tl.to(camera.position, { y: L.cam[1], z: L.cam[2], duration: 0.8 }, 4.9);
  // The box shrinks away into the map (onto the truck); the map arrives and the truck drives.
  capIn(4, 5.6);
  tl.to(rig.position, { x: L.endRig[0], y: L.endRig[1], z: L.endRig[2], duration: 0.9 }, 5.6);
  tl.to(rig.scale, { x: L.endScale, y: L.endScale, z: L.endScale, duration: 0.9 }, 5.6);
  if (!phone) gsap.set(mapEl, { yPercent: -50 });
  tl.fromTo(mapEl, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 5.8);
  // The globe falls from space to the route, then follows the box. The drawn map underneath runs the same trip
  // until the globe has loaded, and stays if it can't.
  const view = { dive: 0, trip: 0 };
  let globe = null;
  const drawGlobe = () => { if (globe && tl.time() > 5.7) globe.draw(view.trip > 0 ? globe.trip(view.trip) : { dive: view.dive }); };
  tl.to(view, { dive: 1, duration: 1.2, ease: "power2.inOut" }, 5.9);
  tl.to(view, { trip: 1, duration: 2.8, ease: "none" }, 7.2);
  const mp = (end) => ({ path: done, align: done, alignOrigin: [0.5, 0.5], start: 0, end });
  tl.fromTo(truck, { motionPath: mp(0) }, { motionPath: mp(1), duration: 2.4, ease: "power1.inOut", onUpdate() { done.style.strokeDasharray = `${this.progress()} 1`; } }, 7.4);
  tl.to({}, { duration: 0.4 });
  tl.eventCallback("onUpdate", drawGlobe);
  const loadGlobe = () => {
    createGlobe(mapEl, stops).then((g) => {
      globe = g;
      mapEl.classList.add("globe");
      mapEl.style.setProperty("--map-r", "1.1");
      if (reduced) g.draw({ dive: 1, at: stops.length - 1 }); else drawGlobe();
    }).catch((e) => console.warn("Marlowby globe could not start:", e));
  };
  // After the page itself has loaded, so the globe never slows the first screen.
  if (document.readyState === "complete") loadGlobe(); else window.addEventListener("load", loadGlobe);

  // Labels follow their items on screen, kept inside the stage.
  const v = new Vector3();
  const placeTags = (t = 0) => {
    const w = stageEl.clientWidth, h = stageEl.clientHeight;
    items.forEach((it, i) => {
      const s = it.show.v;
      if (s > 0 && t) it.obj.position.y += Math.sin(t * 1.4 + i) * 0.0009 * s;
      it.obj.getWorldPosition(v); v.y -= 0.15; v.project(camera);
      const x = Math.min(w - 70, Math.max(70, (v.x * 0.5 + 0.5) * w)), y = (-v.y * 0.5 + 0.5) * h;
      it.tag.style.transform = `translate(${x.toFixed(0)}px, ${y.toFixed(0)}px) translate(-50%, 0)`;
      it.tag.style.opacity = s;
    });
  };

  if (reduced) {
    // One still frame with the box open, then plain captions below it.
    host.classList.add("is-still");
    tl.progress(0.47);
    printed.then(() => { stage.resize(); placeTags(); stage.render(); host.classList.add("is-live"); });
    return;
  }

  // Gentle mouse tilt.
  const pointer = { x: 0, y: 0 }, tilt = { x: 0, y: 0 };
  window.addEventListener("pointermove", (e) => { pointer.x = e.clientX / innerWidth - 0.5; pointer.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  stage.onFrame = (t) => {
    tilt.x += (pointer.y * 0.12 - tilt.x) * 0.06;
    tilt.y += (pointer.x * 0.22 - tilt.y) * 0.06;
    rig.rotation.x = tilt.x; rig.rotation.y = tilt.y;
    placeTags(t);
  };
  trigger = ScrollTrigger.create({ trigger: host, start: "top top", end: "bottom bottom", scrub: 0.8, animation: tl });
  printed.then(() => { stage.render(); stage.start(); host.classList.add("is-live"); });
}
