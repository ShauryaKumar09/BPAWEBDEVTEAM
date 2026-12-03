import { $$, data, esc, cityById, makerById, root } from "./util.js";

// The 3D Marlowby box, built from six CSS faces (scss/components/_box3d.scss).
//   <div data-box="ambient">       turns slowly on its own (homepage hero), decorative only.
//   <div data-box="interactive">   drag or arrow keys to turn, plus an "Open box" button
//                                  that lifts the lid and lists the city's items.
// Optional data-city="tucson" picks the city; the default is this month's city.

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function faces(city) {
  const stamp = `<span class="box3d__stamp">${esc(city.name)}<small>Box ${city.boxNo} · ${esc(city.month)}</small></span>`;
  const brand = `<span class="box3d__brand">Marlowby</span>`;
  return (
    `<div class="box3d__face box3d__face--front">${brand}<span class="box3d__line">Local goods from ${esc(city.name)}, ${esc(city.state)}</span></div>` +
    `<div class="box3d__face box3d__face--back">${brand}</div>` +
    `<div class="box3d__face box3d__face--right">${stamp}</div>` +
    `<div class="box3d__face box3d__face--left"><span class="box3d__line">Handle with care · This side up</span></div>` +
    `<div class="box3d__face box3d__face--bottom"></div>` +
    `<div class="box3d__face box3d__face--inside"></div>` +
    `<div class="box3d__lid"><div class="box3d__face box3d__face--top">${brand}</div></div>`
  );
}

export function initBoxes() {
  $$("[data-box]").forEach((host) => {
    const d = data();
    const city = cityById(host.dataset.city || d.currentCity);
    if (!city) return;
    const mode = host.dataset.box;
    host.classList.add("box3d", `box3d--${mode}`);
    if (reduced()) host.classList.add("box3d--still");

    const scene = document.createElement("div");
    scene.className = "box3d__scene";
    scene.innerHTML = `<div class="box3d__body">${faces(city)}</div>`;
    host.prepend(scene);

    if (mode === "ambient") {
      scene.setAttribute("aria-hidden", "true");
      return;
    }
    interactive(host, scene, city);
  });
}

function interactive(host, scene, city) {
  const id = host.id || "box";
  const items = data().products.filter((p) => p.city === city.id);
  scene.tabIndex = 0;
  scene.setAttribute("role", "img");
  scene.setAttribute("aria-label", `The ${city.name} Marlowby box. Use the left and right arrow keys to turn it.`);

  const controls = document.createElement("div");
  controls.className = "box3d__controls";
  controls.innerHTML =
    `<button class="btn btn--dark" type="button" aria-expanded="false" aria-controls="${id}-items">Open box</button>` +
    `<p class="box3d__hint">Drag the box or use the arrow keys to turn it.</p>`;
  const list = document.createElement("ul");
  list.className = "box3d__items";
  list.id = `${id}-items`;
  list.setAttribute("aria-label", `Inside the ${city.name} box`);
  list.hidden = true;
  list.innerHTML = items
    .map((p, i) => {
      const m = makerById(p.maker);
      return `<li style="--i:${i}"><a href="${root()}maker.html?id=${esc(p.maker)}"><strong>${esc(p.name)}</strong><span>${esc(m ? m.name : "")}</span></a></li>`;
    })
    .join("");
  host.append(controls, list);

  // Rotation: --ry spins around the vertical axis, --rx tilts.
  let ry = -32, rx = -14;
  const apply = () => { scene.style.setProperty("--ry", `${ry}deg`); scene.style.setProperty("--rx", `${rx}deg`); };
  apply();

  scene.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") ry += 90;
    else if (e.key === "ArrowLeft") ry -= 90;
    else return;
    e.preventDefault();
    apply();
  });

  let drag = null;
  scene.addEventListener("pointerdown", (e) => {
    drag = { x: e.clientX, y: e.clientY, ry, rx };
    scene.setPointerCapture(e.pointerId);
    host.classList.add("is-dragging");
  });
  scene.addEventListener("pointermove", (e) => {
    if (!drag) return;
    ry = drag.ry + (e.clientX - drag.x) * 0.5;
    rx = Math.max(-40, Math.min(10, drag.rx - (e.clientY - drag.y) * 0.3));
    apply();
  });
  const end = () => { drag = null; host.classList.remove("is-dragging"); };
  scene.addEventListener("pointerup", end);
  scene.addEventListener("pointercancel", end);

  const btn = controls.querySelector("button");
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Close box" : "Open box";
    host.classList.toggle("is-open", open);
    list.hidden = !open;
    if (open) { ry = -32; rx = -22; apply(); }
  });
}
