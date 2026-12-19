# Proposal

## Why

A screenshot review found several things that make the site look templated or broken. Photos are cropped through their subjects. Most headings have a small label above them. One orange label repeats the date for no reason. The account page has a half-empty card. The delivery timeline uses an orange highlight that looks off-brand. These issues cost points under the judges' page-layout and graphics criteria, so they should be fixed before the presentation.

## What Changes

- **Photo framing.** Maker and product cards are cropped through their subjects. For example, the hot-sauce bottles are cut mid-label and "Thank you for supporting local" loses its last word. Each photo gets a focal point in `js/data.js` and in the static HTML. Maker and product cards change from a 4:5 portrait crop to a square, which suits the mostly landscape source photos.
- **Labels above headings removed.** These are the small labels in bold or rust that sit above a larger heading:
  - The homepage story steps: "January · Box 14", "Inside", "Six makers, one city", "Packed" and "Five days".
  - The Savannah page hero line: "Box 14 · January 2027 · this month's box".
  - The cities page "This month's box · January 2027" tag, the orange one, which is deleted outright.
  - The maker and product card meta lines above names, such as "Pantry · Savannah, GA". Where the information is useful (city, category, box number), it moves below the name as a quiet secondary line. Where it repeats the page context (the city on a city page), it is dropped.
- **Homepage facts line.** "Six makers, nine full-size items, over $90 in retail value." loses its divider rule and joins the lede paragraph above it.
- **Account page layout.** When signed in, the box card no longer stretches to match the taller delivery card. The left column now holds the box card with the Next month card under it, and the delivery card sits on the right. Each card is only as tall as its content, and the box card grows only when the box is opened.
- **Delivery timeline restyle.** The rust left bars and the tinted "current stop" row are removed. The timeline becomes a plain list with a thin connecting line and small dots. The current stop is still marked, with a filled dot and bold text, as the shipment-route spec already requires.
- **Town validation in sign-up.** The "City or town" field accepts "180", which then shows on the account map as "180, GA". The field must contain at least two letters and cannot be only digits.

Out of scope: replacing reused photos. The same candle photo is used for two makers and the coffee photo for three. This is noted in the design as a follow-up, because it needs new licensed photos and credits.

## Capabilities

### New Capabilities
None. Nothing is archived to `openspec/specs/` yet. These capabilities are introduced by the unarchived changes `build-marlowby-website` and `add-box-journey-dashboard`. This change only ADDS requirements to them, so it merges regardless of archive order.

### Modified Capabilities
- `site-foundation`: photo focal points and square card crops. Headings carry no label above them; supporting info goes below.
- `member-dashboard`: the signed-in layout pairs the box and Next month cards in one column, and cards size to their content.
- `shipment-route`: the timeline drops the rust bars and the tinted row. The current stop is marked by a filled dot and weight.
- `subscription-signup`: the town field rejects values that are only digits or contain fewer than two letters.

## Impact

- **HTML:** `index.html`, `cities.html`, `cities/savannah.html`, `account.html`. `makers.html` and `maker.html` need no change because their cards are rendered by JS.
- **JS:** `js/src/makers.js` (card markup), `js/src/util.js` (`picture()` focal point), `js/src/three/story.js` (stops writing the step label), `js/src/route.js` (timeline markup), `js/src/signup.js` (town rule), `js/data.js` (`focus` per photo).
- **SCSS:** `_sections.scss` (`.media`, `.facts`), `_card.scss` (`.card__meta` placement, `.tag`), `_story.scss` (`.story__step`), `_route.scss` (timeline), `_dashboard.scss` (grid).
- **Build:** rebuild `css/main.css`, `js/site.js` and `js/box3d.js` with `npm run build`. Then run `npm run check`.
- No new dependencies.
