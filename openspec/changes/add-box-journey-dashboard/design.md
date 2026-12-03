# Design

## Context

The site is static HTML with SCSS and an esbuild IIFE bundle (`js/site.js`). Data is a plain script (`js/data.js` → `window.MARLOWBY`) so it works from `file://`. Header and footer are synced from `partials/` by `scripts/sync-chrome.mjs`. There is no server, so a fetch call won't work offline from disk. See proposal.md for the reasons behind the change.

## Goals / Non-Goals

**Goals:**
- Build one box component and one route component. Each has a simple mode for the homepage and an interactive mode for the dashboard.
- Keep the zero axe violations, offline use and the 320px layout.

**Non-Goals:**
- WebGL, physics, live tracking or real authentication.

## Decisions

- **CSS 3D instead of Three.js.** The box is six `div` faces in a `preserve-3d` wrapper, and the lid is a separate face that pivots on its back edge. CSS 3D gives a crisp kraft-paper look that matches the brand and adds about 0KB of library code. Three.js was considered and rejected: it adds about 600KB, a second rendering system, and is harder to make accessible.
- **Box faces as artwork.** Each face uses an SVG or CSS kraft texture with the Marlowby wordmark and a city stamp, all original work. The stamp is filled in from data, so the box reads "Savannah" this month.
- **Mode by attribute.** `data-box="ambient"` turns automatically with a CSS animation. `data-box="interactive"` adds pointer and arrow-key rotation through a `--rx`/`--ry` custom property, and the open/close button toggles `aria-expanded` and a class.
- **Route map as inline SVG.** A simplified outline of the lower 48 states is stored in `assets/img/us-map.svg` and inlined at build time by sync-chrome, or written directly into the two pages. City positions come from new `x`/`y` fields in `data.js`, in map coordinates. The route is a quadratic `path`. The truck moves along it with `getPointAtLength`, driven by `requestAnimationFrame`, and starts from an `IntersectionObserver` on the homepage. Each stop is a fraction along the path. The rejected option was CSS `offset-path`, because older Safari supports it unevenly.
- **Demo member data.** `MARLOWBY.member` holds the name, plan, home city coordinates, the cities received and the shipment day. `dashboard.js` merges in `localStorage['marlowby-demo']` and wraps every call in try/catch, which falls back to in-memory state.
- **Navigation.** The header gets an "Account" link (an icon plus visible text in the mobile menu). It goes into `partials/header.html` so the chrome check keeps passing.
- **Reduced motion.** Everything branches on `matchMedia('(prefers-reduced-motion: reduce)')` in JS, plus the existing SCSS reduce mixin.

## Risks / Trade-offs

- [CSS 3D seams or flicker in Safari] → Use `backface-visibility: hidden` and whole-pixel face sizes, and test in Safari in task 11.2 of the earlier change.
- [The hero box competes with the photo and looks gimmicky] → Keep the box small (about 260px), place it beside the headline on desktop and below the CTA on mobile, and turn one full rotation every 20 seconds. If it still looks busy after review, fall back to a still box.
- [Inline SVG bloats pages] → Keep the simplified map path under 15KB.
- [localStorage throws on `file://` in some browsers] → Fall back to in-memory state.

## Open Questions

- The demo member's name and home city. The default is Pat Rivera, Columbus, Ohio, which teammates can change later in `data.js`.
