# Tasks

## 1. Build setup

- [x] 1.1 Move `three` and `gsap` to dependencies, and add a `build:3d` script (esbuild IIFE `js/src/three/entry.js` → `js/box3d.js`) to `npm run build`; verify that `npm run build` produces both `js/site.js` and `js/box3d.js`

## 2. 3D modules

- [x] 2.1 Split the prototype into `js/src/three/` (`stage.js`, `textures.js`, `box.js`, `items.js`, `story.js`, `viewer.js`, `entry.js`), with the box print read from the current city in `data.js`; verify that changing `currentCity` to `tucson` in a scratch copy changes the box stamp
- [x] 2.2 Add `model` keys to the products in `data.js` and extend `check-data.mjs` to accept only the known model names; verify that `npm run check` passes and fails on a bad model name

## 3. Homepage story (box-story)

- [x] 3.1 Replace the hero in `index.html` with the story section (sticky stage, five real captions, a hidden item list, route summary text, and a "Skip the intro" link to `#how-it-works`), and keep the hero photo inside the story as the no-WebGL fallback; verify the scroll-forward and scroll-back scenarios at 1440x900
- [x] 3.2 Remove the homepage `data-route="once"` map and the CSS ambient box; verify that `npm run check` passes and the homepage has a single map, inside the story
- [x] 3.3 Add the phone layout (centered box, caption band, tighter item arc, clamped labels); verify the phone scenario at 390x844 and 320x640 with no horizontal scroll

## 4. Fallbacks and performance

- [x] 4.1 Add the reduced-motion still frame, the no-WebGL photo fallback and `?still=1`; verify with headless Chrome `--force-prefers-reduced-motion` and with `--disable-webgl` that captions show and there are no console errors
- [x] 4.2 Pause rendering when off screen (IntersectionObserver), cap the pixel ratio, and size shadows by viewport; verify in DevTools Performance that no frames render while the stage is scrolled out of view

## 5. Account page

- [x] 5.1 Switch `account.html` to `data-box3d` with the WebGL viewer (drag, arrow keys, Open box with `aria-expanded`, item list), and delete `_box3d.scss` and the CSS-face code; verify the open-on-account-page scenario and that `dashboard.js` actions still work

## 6. Documentation and spec alignment

- [x] 6.1 Add Three.js (MIT) and GSAP (Standard "no charge" license) to `works-cited.html`, and update `ai-usage.html` with the prototype and review step; verify that both pages list them
- [x] 6.2 Update `add-box-journey-dashboard/specs/box-viewer` and `shipment-route` so they no longer require the CSS ambient hero box or the homepage route map; verify that `openspec validate add-box-journey-dashboard` passes

## 7. Integration

- [x] 7.1 Run `npm run build && npm run check`, and check that `js/box3d.js` is under 750KB minified (about 200KB gzipped; three.js alone is ~550KB); verify the size in the build output
- [x] 7.2 Run axe on `index.html` and `account.html` and open both from `file://` offline at 1440, 768, 390 and 320; verify there are no WCAG A/AA violations, no console errors and no horizontal scroll
- [x] 7.3 Delete `prototypes/box-story/`, then build and push; verify the live GitHub Pages homepage plays the story

## Workflow follow-up

- On the presentation laptop, run the story with Wi-Fi off and check that it stays smooth, and use `?still=1` if it's not.
- Archive `add-box-journey-dashboard` and then this change with `/opsx:archive` after the team's review.
