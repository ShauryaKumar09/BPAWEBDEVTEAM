# Proposal

## Why

Teammates want more features and more interactivity: a dashboard, 3D boxes, and a roadmap that shows the box traveling by truck. Today the site has no member view, and nothing shows the box itself or how it reaches a subscriber. The judging rubric rewards JavaScript and interactivity, and the live demo needs a short "follow your box" story. Everything has to keep working offline from disk and stay WCAG A/AA clean.

## What Changes

- Add a 3D Marlowby box, built with CSS 3D transforms, that turns and opens. When it opens, the current city's items fan out of it.
- Add a US route map, drawn as original SVG, with a truck that drives from the box's city to the subscriber's city. Beside it, a text timeline gives the same information.
- Add a demo member dashboard page, `account.html`. It shows this month's box, its route, a "passport" of cities received, and these actions: skip next month, gift a box, and rate items. The demo state is saved only in the browser (localStorage).
- Homepage: the hero shows a slowly turning box that can't be dragged. "How it works" gains a route map where the truck drives once when the section scrolls into view, plus a "See your box" link to the dashboard.
- Every animation has a static version for visitors who prefer reduced motion.
- Out of scope: real accounts or a backend, live tracking, Three.js or WebGL, and drag-and-drop packing.

## Capabilities

### New Capabilities
- `box-viewer`: the 3D box. It turns, opens and reveals items, can be operated from the keyboard and by screen readers, and has a reduced-motion version.
- `shipment-route`: the route map with the truck animation and an equivalent text timeline.
- `member-dashboard`: the demo account page, its locally saved state, and its actions (skip, gift, rate, passport).

### Modified Capabilities
- None. The homepage requirements live in the unarchived `build-marlowby-website` change, not in `openspec/specs/`. The homepage teasers are specified here under `box-viewer` and `shipment-route`.

## Impact

- New: `account.html`, `js/src/box3d.js`, `js/src/route.js`, `js/src/dashboard.js`, `scss/components/_box3d.scss`, `_route.scss`, `_dashboard.scss`, and an SVG map asset.
- Changed: `index.html` (hero and How it works), `js/data.js` (city coordinates and a demo member), `partials/header.html` (an "Account" link), `main.js`, and `main.scss`.
- No new runtime dependencies. The esbuild IIFE bundle and `file://` support stay as they are.
