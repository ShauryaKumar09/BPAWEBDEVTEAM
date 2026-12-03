# Design

## Context

The approved prototype is `prototypes/box-story/src.js`, a single file that builds the scene, the box, the items, the timeline and the 2D map. It is bundled to a 690KB IIFE. The site's main bundle (`js/site.js`, 20KB) loads on every page. The site must run from `file://`, so there are no ES module imports at runtime and no fetched model files. The old CSS box (`js/src/box3d.js`, `_box3d.scss`) and the homepage route (`data-route="once"`) come from `add-box-journey-dashboard`.

## Goals / Non-Goals

**Goals:**
- Split the prototype into reusable modules so the homepage story and the account viewer share one box.
- Load the 3D code only on the pages that need it.
- Make the phone layout and fallbacks work.

**Non-Goals:**
- Better item models (a later Blender pass by the team), a 3D map, or post-processing effects.

## Decisions

- **Two bundles.** `js/site.js` stays as it is for every page. `js/box3d.js` (Three.js, GSAP with ScrollTrigger and MotionPath, plus our 3D modules) is an esbuild IIFE included only by `index.html` and `account.html`, after `site.js`. The rejected alternative was one bundle, which would add about 400KB to every page. Dynamic `import()` was also rejected because it doesn't work from `file://`.
- **Module split** under `js/src/three/`:
  - `stage.js`: renderer, camera, lights, environment, shadow ground, resize, and the render loop
  - `textures.js`: kraft, twine and label canvases
  - `box.js`: walls, lid and printed artwork, driven by city data
  - `items.js`: the six item builders plus a map from product id to builder, with a generic jar or packet for unknown products
  - `story.js`: the homepage GSAP timeline, captions and labels
  - `viewer.js`: account-page controls
  - `entry.js`: picks the mode from `[data-story]` or `[data-box3d]`
- **Item mapping.** Each product in `data.js` gets an optional `model` key (`bottle`, `candle`, `bag`, `cards`, `tin` or `jar`). The story shows the first six products that have a model. This keeps the story driven by data without hand-placing items for each city.
- **Story layout.** The section is 600vh with a sticky stage, as in the prototype. Its first frame is the first screen. Captions are real `<h2>`/`<p>` elements in DOM order, and an `<ul class="visually-hidden">` lists the items. "Skip the intro" is a link to `#how-it-works`, visible on focus and on hover near the top.
- **Phones (under 900px).** Use a wider field of view (already in the prototype), place the box centered (no right offset), and put captions in a band at the bottom with a paper-colored backdrop. The raised items use a tighter arc. There is a separate `up` position per breakpoint, computed from the viewport aspect ratio. Labels are clamped inside the stage.
- **Fallbacks.**
  - **Reduced motion:** call `tl.progress(0.47)` once, unpin the stage, render one frame, then stop the loop.
  - **No WebGL** (renderer constructor throws): add `.no-webgl`, and the CSS shows `<picture>` with the hero photo inside the stage.
  - **Weak GPU:** cap the pixel ratio at 1.5 and drop the shadow map size to 1024 under 900px.
- **Performance.** Render only while the stage is in view (an IntersectionObserver pauses the loop). Use named Three.js imports for tree-shaking, and `three/examples/jsm` only for RoundedBoxGeometry and RoomEnvironment.
- **Removing the old box.** Delete `_box3d.scss` and the CSS-face code. `account.html`'s `data-box="interactive"` becomes `data-box3d`, and `dashboard.js` stays as it is.

## Risks / Trade-offs

- [The presentation laptop has a weak GPU] → Test it there (task 7.3). The fallback is the still frame, which can be forced with `?still=1`.
- [Pinned scroll is annoying for judges who want to skip ahead] → Keep it to 600vh, add the "Skip the intro" link, and remember the anchor jump works.
- [Bundle size] → It loads only on 2 pages. Check it in task 7.1 against the 750KB minified target.
- [Two unarchived changes disagree] → Task 6.2 rewrites the superseded requirements in `add-box-journey-dashboard`.

## Open Questions

- Where the hero photo goes after it leaves the first screen. Decided during apply: it stays inside the story as the no-WebGL fallback, and teammates can also reuse it lower on the page.
