# Proposal

## Why

The CSS-panel box and its spin animation from `add-box-journey-dashboard` look cheap next to the reference sites. The team reviewed a Three.js + GSAP prototype (`prototypes/box-story/`) and approved it: a real 3D cardboard box that opens on scroll, shows the six Savannah items, and hands off to the truck route. This change moves that prototype onto the real site, makes it work on phones and offline, and replaces the CSS box everywhere so the site has one 3D system.

## What Changes

- **Homepage, new opening section:** a scroll-driven 3D "box story" with five captions: the closed box, the lid lifting off, the six items rising with labels, everything going back in, then the box stepping aside while the route map appears and the truck drives Savannah → Columbus.
- **The hero photo moves down:** the kraft-box photo leaves the first screen, and the trust strip and "How it works" follow the story. The photo stays in the story as the fallback when 3D cannot run.
- **Replaced:** the CSS ambient hero box and the separate "How it works" route map. The story's last scene covers the route on the homepage.
- **Account page:** the CSS interactive box becomes the same Three.js box. You can drag it or turn it with the arrow keys, and "Open box" lifts the lid and raises the items. The SVG route on the account page stays as it is.
- **Reduced motion, no WebGL and very slow devices:** one still rendered frame (box open, items out), with the captions as plain text, or the hero photo if WebGL is unavailable.
- **Build:** Three.js and GSAP are bundled into a separate `js/box3d.js` that loads only on the homepage and the account page, so other pages stay light.
- Out of scope: Blender or glTF models, sound, and a 3D map.

## Capabilities

### New Capabilities
- `box-story`: the homepage's scroll-driven 3D box sequence, its captions and item labels, the route hand-off, and its fallbacks.

### Modified Capabilities
- None in `openspec/specs/`. The requirements this replaces (`box-viewer`'s ambient hero box and its CSS implementation, and the homepage route in `shipment-route`) live in the unarchived `add-box-journey-dashboard` change. Task 6.2 updates those spec files so the two changes agree before either is archived.

## Impact

- **New:** `js/src/three/` (scene, box, items, story timeline, viewer), `js/box3d.js` (separate bundle), and `scss/components/_story.scss`.
- **Removed:** `scss/components/_box3d.scss` and the CSS box in `js/src/box3d.js`. The account page keeps its controls but renders with WebGL.
- **Changed:** `index.html` (new first section; the hero photo moves), `account.html`, `package.json` (`three` and `gsap` move to dependencies; a `build:3d` script), `ai-usage.html` and `works-cited.html` (Three.js MIT, GSAP standard license).
- **Size:** about 690KB unminified in the prototype, with a target under 750KB minified (about 200KB gzipped; three.js alone is ~550KB) for `js/box3d.js` using named imports. It loads only where it's used.
- `prototypes/box-story/` is deleted once the homepage version matches it.
