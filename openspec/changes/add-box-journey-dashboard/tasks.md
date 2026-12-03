# Tasks

## 1. Data and assets

- [x] 1.1 Add `x`/`y` map coordinates to each city and a `member` object (name, plan, home city, cities received, shipment day 3 of 5) to `js/data.js`, and extend `check-data.mjs` to check that they exist; verify `npm run check` passes
- [x] 1.2 Create `assets/img/us-map.svg`, a simplified, original outline of the lower 48 states under 15KB; verify that the file size is under 15KB and that it renders when opened directly

## 2. 3D box (box-viewer)

- [x] 2.1 Build `scss/components/_box3d.scss` and `js/src/box3d.js` with six kraft faces, a hinged lid, the city stamp from data, and ambient and interactive modes; verify on `styleguide.html` that both modes render in Chrome and Safari without visible seams
- [x] 2.2 Add drag rotation, ArrowLeft/ArrowRight rotation, and the "Open box" button (`aria-expanded`, items fan out as a list with names and makers); verify the keyboard-open scenario in the box-viewer spec
- [x] 2.3 Add the reduced-motion branch; verify with emulated reduced motion that the box doesn't move and opening shows the list immediately

## 3. Route map (shipment-route)

- [x] 3.1 Build `js/src/route.js` and `_route.scss` (SVG map, city markers, quadratic route, truck that moves with `getPointAtLength`, and a stop-by-stop text timeline with a live summary); verify that the truck stops at day 3 in dashboard mode
- [x] 3.2 Add a play-once mode triggered by `IntersectionObserver`, and the reduced-motion branch; verify that the truck drives once on scroll and is already in place under reduced motion

## 4. Homepage

- [x] 4.1 Add the ambient box to the hero and the route map plus a "See your box" link to How it works in `index.html`; verify at 1440x900 and 390 that the headline and CTAs stay readable and nothing scrolls horizontally

## 5. Dashboard (member-dashboard)

- [x] 5.1 Build `account.html` (greeting, plan, demo notice, interactive box, route, passport) and add an "Account" link to `partials/header.html`, then run `npm run build`; verify that `npm run check` passes for chrome and links
- [x] 5.2 Build `js/src/dashboard.js` (skip and un-skip, 1–5 star ratings with radios, a Gift link to `signup.html?who=gift`, a polite live region, localStorage with an in-memory fallback, and Reset demo); verify the persist-and-reset and rate scenarios
- [x] 5.3 Make `signup.js` preselect "It's a gift" when `?who=gift` is in the URL; verify by opening `signup.html?who=gift`
- [x] 5.4 Build the passport stamps that link to city pages; verify that the Tucson stamp opens `cities/tucson.html`

## 6. Integration

- [x] 6.1 Run `npm run build && npm run check` and axe on `index.html`, `account.html` and `styleguide.html`; verify there are zero failures and no WCAG A/AA violations
- [x] 6.2 Open `index.html` and `account.html` from `file://` with the network off, at 1440, 768, 390 and 320; verify that the box, route and dashboard work with no console errors and no horizontal scroll
- [x] 6.3 Add the new code and the AI assistance to `ai-usage.html`, and add the map as original work on `works-cited.html`; verify that both pages mention the change

## Workflow follow-up

- Archive with `/opsx:archive` after review.
