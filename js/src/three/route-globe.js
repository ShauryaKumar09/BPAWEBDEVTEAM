// Account page: swaps the drawn route map (js/src/route.js) for the satellite globe once it has loaded.
// If it can't load, the drawn map stays.
import { createGlobe } from "./globe.js";

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function initRouteGlobe(host) {
  const route = host.route; // set by route.js when there is a member
  if (!route) return;
  const map = host.querySelector(".route__map");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const start = async () => {
    map.classList.add("globe");
    let globe;
    try { globe = await createGlobe(map, route.stops); } catch (e) {
      map.classList.remove("globe");
      console.warn("Marlowby globe could not start:", e);
      return;
    }
    const rest = { dive: 1, at: route.at };
    route.view = {
      duration: 9000,
      still: (at) => globe.draw({ ...rest, at }),
      begin: () => { diving = false; globe.hold(); },
      // Returns how many stops the box has passed, for the timeline.
      play: (t, elapsed) => { const now = globe.trip(t); globe.draw({ ...now, blend: ease(Math.min(1, elapsed / 1200)) }); return now.at; },
    };
    let diving = !reduced;
    if (reduced) return globe.draw(rest);
    // Fall from space to the route the first time.
    let t0 = 0;
    const dive = (now) => {
      if (!diving) return;
      t0 = t0 || now;
      const t = Math.min(1, (now - t0) / 3200);
      globe.draw({ ...rest, dive: ease(t) });
      if (t < 1) requestAnimationFrame(dive); else diving = false;
    };
    requestAnimationFrame(dive);
  };

  const near = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { near.disconnect(); start(); }
  }, { threshold: 0.2 });
  near.observe(map);
}
