// 3D bundle (js/box3d.js), loaded only by pages that show the box: index.html and account.html.
// Needs js/data.js first. Without WebGL, hosts get .no-webgl and their CSS fallbacks show instead.
import { hasWebGL } from "./stage.js";
import { initStory } from "./story.js";
import { initViewer } from "./viewer.js";
import { initRouteGlobe } from "./route-globe.js";

function start() {
  const hosts = [...document.querySelectorAll("[data-story], [data-box3d], [data-route]")];
  if (!hosts.length) return;
  if (!hasWebGL()) { hosts.forEach((h) => h.classList.add("no-webgl")); return; }
  hosts.forEach((h) => {
    try {
      if (h.hasAttribute("data-story")) initStory(h);
      else if (h.hasAttribute("data-route")) initRouteGlobe(h);
      else initViewer(h);
    } catch (e) {
      h.classList.add("no-webgl");
      console.warn("Marlowby 3D box could not start:", e);
    }
  });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();
