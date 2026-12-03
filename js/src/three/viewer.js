// Account page: the same 3D box, turned by dragging or the arrow keys, with an "Open box" button
// that lifts the lid, raises the items and shows them as a list.
import { gsap } from "gsap";
import { createStage } from "./stage.js";
import { buildBox, H, LID_REST } from "./box.js";
import { buildItems } from "./items.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export function initViewer(host) {
  const data = window.MARLOWBY;
  const city = data.cities.find((c) => c.id === (host.dataset.city || data.currentCity));
  const makerName = (id) => (data.makers.find((m) => m.id === id) || { name: "" }).name;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const id = host.id || "box";
  const products = data.products.filter((p) => p.city === city.id);

  host.classList.add("viewer");
  host.innerHTML =
    `<div class="viewer__stage" tabindex="0" role="img" aria-label="The ${esc(city.name)} Marlowby box. Use the left and right arrow keys to turn it."><canvas aria-hidden="true"></canvas></div>` +
    `<div class="viewer__controls"><button class="btn btn--dark" type="button" aria-expanded="false" aria-controls="${id}-items">Open box</button>` +
    `<p class="viewer__hint">Drag the box or use the arrow keys to turn it.</p></div>` +
    `<ul class="viewer__items" id="${id}-items" aria-label="Inside the ${esc(city.name)} box" hidden>` +
    products.map((p) => `<li><a href="maker.html?id=${esc(p.maker)}"><strong>${esc(p.name)}</strong><span>${esc(makerName(p.maker))}</span></a></li>`).join("") +
    `</ul>`;

  const stageEl = host.querySelector(".viewer__stage");
  const stage = createStage(host.querySelector("canvas"), stageEl, { fov: 30, small: true });
  const { camera, target, rig } = stage;
  camera.position.set(0, 5.6, 11.5);
  target.y = 1.6;
  const { box, lid, printed } = buildBox(city);
  rig.add(box);
  // Raised items sit in a tight ring above the box.
  const items = buildItems(products, makerName);
  items.forEach((it, i) => {
    const a = (i / items.length) * Math.PI * 2;
    it.up = [Math.cos(a) * 1.7, 2.6 + (i % 2) * 0.35, Math.sin(a) * 1.2];
    box.add(it.obj);
  });

  let turn = -0.6;
  box.rotation.y = turn;
  const dur = reduced ? 0 : 0.7;
  const spin = () => gsap.to(box.rotation, { y: turn, duration: dur, ease: "power3.out", onUpdate: stage.render });

  stageEl.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    turn += e.key === "ArrowRight" ? Math.PI / 2 : -Math.PI / 2;
    spin();
  });
  let drag = null;
  stageEl.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, turn }; stageEl.setPointerCapture(e.pointerId); stageEl.classList.add("is-dragging"); });
  stageEl.addEventListener("pointermove", (e) => {
    if (!drag) return;
    turn = drag.turn + (e.clientX - drag.x) * 0.012;
    box.rotation.y = turn; stage.render();
  });
  const end = () => { drag = null; stageEl.classList.remove("is-dragging"); };
  stageEl.addEventListener("pointerup", end);
  stageEl.addEventListener("pointercancel", end);

  const btn = host.querySelector("button"), list = host.querySelector(".viewer__items");
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Close box" : "Open box";
    list.hidden = !open;
    const tl = gsap.timeline({ defaults: { duration: dur, ease: "power3.out" }, onUpdate: stage.render });
    if (open) {
      tl.to(lid.position, { y: H + 2.2, z: -1.8 }, 0).to(lid.rotation, { x: -0.6 }, 0);
      items.forEach((it, i) => tl.to(it.obj.position, { x: it.up[0], y: it.up[1], z: it.up[2] }, reduced ? 0 : 0.15 + i * 0.07));
      tl.to(target, { y: 2.4 }, 0);
    } else {
      items.forEach((it) => tl.to(it.obj.position, { x: it.rest[0], y: it.rest[1], z: it.rest[2] }, 0));
      tl.to(lid.position, { y: LID_REST, z: 0 }, reduced ? 0 : 0.35).to(lid.rotation, { x: 0 }, reduced ? 0 : 0.35);
      tl.to(target, { y: 1.6 }, 0);
    }
    if (reduced) stage.render();
  });

  // Renders on demand: after printing, on resize, and while animating.
  printed.then(() => { stage.resize(); stage.render(); });
}
