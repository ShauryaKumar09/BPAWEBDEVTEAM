# Tasks

## 1. Baseline

- [ ] 1.1 Take before screenshots of index, cities, cities/savannah, makers, maker?id=tybee-tide, account (guest), account (member: set `marlowby-account` in localStorage) at 1440×900 and 390×844 into `docs/screens/before/` (or the scratchpad if that folder is not wanted). Verify: 12 PNGs exist.

## 2. Photo framing

- [ ] 2.1 Add `focus` to every entry in `data.photos` (`js/data.js`); start with sauce `42% 60%`, store `50% 45%`, others `50% 50%`. Verify: `node scripts/check-data.mjs` passes after 2.3.
- [ ] 2.2 Make `picture()` in `js/src/util.js` write `style="object-position:<focus>"` on the `<img>`; copy the same value onto every hand-written `<img>` in `index.html`, `cities.html` and `cities/*.html`. Verify: `grep -c object-position` matches the number of `<picture>` blocks on each page.
- [ ] 2.3 Extend `scripts/check-data.mjs` to fail when a photo has no `focus`. Verify: delete one `focus` and the check fails, restore and it passes.
- [ ] 2.4 Switch maker and product cards from `media--45` to a new `media--11` (1:1) in `js/src/makers.js` and the homepage product grid; add `.media--11 { aspect-ratio: 1; }` in `_sections.scss`. Verify: at 1440 and 390, the Tybee Tide card shows two whole labels and the Riverside Pralines card shows all of "FOR SUPPORTING LOCAL"; tune `focus` values until both hold.

## 3. Labels above headings

- [ ] 3.1 Remove every `.story__step` from `index.html` and the line in `js/src/three/story.js` that writes `[data-story-step]`; drop the `.story__step` rules in `_story.scss`. Verify: scroll the story at 1440 and 390; no caption has a line above its heading; `npm run build:3d` succeeds.
- [ ] 3.2 Delete `<p class="tag">This month's box…</p>` from `cities.html`. Verify: screenshot shows "Savannah, Georgia" with nothing above it.
- [ ] 3.3 Replace the Savannah hero line "Box 14 · … · this month's box" (`cities/savannah.html`) with a sentence under the title, e.g. "Box 14, shipping {monthYear}." using the existing `data-date` hook. Verify: hero shows title first, date line below.
- [ ] 3.4 In `js/src/makers.js`, put `<h3>` before `.card__meta` in both card templates; on city pages omit the city from the meta. Do the same in the static product cards on `index.html` and past-box cards on `cities.html`. Verify: makers page cards read name → "Pantry · Savannah, GA"; Savannah page cards read name → "Pantry"; past boxes read "Tucson, Arizona" → "December 2026 · Box 13".
- [ ] 3.5 Restyle `.card__meta` for its new position (small top margin, `$ink-3`) in `_card.scss`. Verify: visual check at 390 in the two-column grid; no overlap with the description line.
- [ ] 3.6 Remove the `.facts` paragraph on `index.html`; fold "nine full-size items worth over $90" into the lede above it; delete the `.facts` rule if unused (`grep -rn facts *.html cities js/src`). Verify: no divider line above that sentence.

## 4. Account page

- [ ] 4.1 In `_dashboard.scss`, set `.dash-grid { align-items: start; }` and, from tablet up, place the box panel at col 1/row 1, the delivery panel at col 2/rows 1–2, Next month at col 1/row 2; keep wide panels full width. Remove any vertical centering on `.dash-start`. Verify: member view at 1440 — box card ends ≤48px under the hint and Next month sits under it; guest view has no blank area; 390 stacks box → delivery → next month → ratings.
- [ ] 4.2 Open the box in member view. Verify: card grows with the item grid, nothing overlaps, and closing it shrinks the card back.

## 5. Delivery timeline

- [ ] 5.1 Rewrite `.route__timeline` in `_route.scss` as a dot list (1px `$line` connector, 8px dots; current = filled `$forest` + weight 600, passed = filled `$ink-3`, next = hollow + muted). Remove the rust borders and `.is-now` background. Keep the `.hiw-route` five-column variant working. Verify: account screenshot before and after "Play the trip"; homepage how-it-works route still lays out in five columns on tablet+.
- [ ] 5.2 In `js/src/route.js`, add visually hidden " (current stop)" text to the current row and move it as the truck advances. Verify: read the DOM after "Play the trip" — only the last row contains the text.

## 6. Sign-up town rule

- [ ] 6.1 In `js/src/signup.js`, make the town rule require `/\p{L}.*\p{L}/u` and show "Enter the name of your city or town." Verify: "180" blocks the step; "Atlanta", "St. Paul", "Winston-Salem" pass.
- [ ] 6.2 In `js/src/places.js`, when the saved town has fewer than two letters, label the last stop with the state's full name. Verify: set `town: "180", state: "GA"` in localStorage; account timeline shows "Georgia", not "180, GA".

## 7. Build and check

- [ ] 7.1 Run `npm run build` and `npm run check`. Verify: both exit 0.
- [ ] 7.2 Run axe-core on every changed page at 1440 and 390. Verify: no new violations compared with the baseline.
- [ ] 7.3 Take after screenshots matching 1.1 and compare each spec scenario. Verify: every scenario in `specs/` is met; note any that are not.

## Workflow follow-up

- Archive `build-marlowby-website`, `add-box-journey-dashboard` and `add-3d-box-story` before archiving this change.
- Separate change: replace reused photos (candle, coffee, sauce) with distinct licensed images and credits.
