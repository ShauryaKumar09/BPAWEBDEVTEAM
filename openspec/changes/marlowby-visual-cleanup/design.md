# Design

## Context

- `openspec/specs/` is empty. The capabilities named in the specs are introduced by three changes that are complete but not archived: `build-marlowby-website`, `add-box-journey-dashboard` and `add-3d-box-story`. This change only adds requirements, so it merges cleanly whatever order they are archived in. Archive those three first.
- `.media img` uses `object-fit: cover` with the default center position. Most source photos are 3:2 landscape (`sauce`, `store`, `tucson`, `duluth`). Cropped to 4:5 portrait, they keep only about 53% of their width, so the center crop cuts through bottle labels and window lettering.
- `picture()` in `js/src/util.js` renders every JS card. The homepage, cities and Savannah pages also have hand-written `<picture>` markup.
- The story caption label is written at runtime by `js/src/three/story.js` (`[data-story-step]`). Removing it from the HTML alone is not enough.
- The dashboard grid is `5fr 7fr` with the default `align-items: stretch`. The box panel stretches to the height of the delivery panel beside it (globe plus timeline, about 900px).
- The town field rule in `js/src/signup.js` only checks that it is not empty.

## Goals / Non-Goals

**Goals:** make the spec scenarios pass at 1440px and 390px without new dependencies, and keep the existing reduced-motion, focus and offline behavior.

**Non-Goals:**
- Replacing reused photos (candle ×2, coffee ×3, sauce on cards and in the maker story). This needs new licensed images, credits in `data.photos`, and new 800/1600 WebP and JPG exports. It is worth doing as its own change.
- Restyling the globe or SVG route map itself.
- Changing the footer. The footer screenshot was context, and it has no labels above its headings.

## Decisions

1. **Square crop plus a focal point, not only a focal point.** A 4:5 frame on a 3:2 photo is too narrow for the four Mule Sauce bottles (about 470 of 800px). No `object-position` value fixes that. A 1:1 frame keeps 67% of the width, and a focal point per photo then places the subject. *Alternative:* keep 4:5 and pick new portrait photos. That is rejected for now (see Non-Goals).
2. **Focal point stored on the photo.** Add `focus: "42% 50%"` to each entry in `data.photos`. `picture(name, …)` looks the value up and writes `style="object-position:…"` on the `<img>`. Static HTML copies the same value by hand, and `scripts/check-data.mjs` checks that every photo has a `focus`. The starting values are measured from the source images and then adjusted from screenshots:
   - `sauce`: about `42% 60%`
   - `store`: about `50% 45%`
   - All others: `50% 50%`

   *Alternative:* a CSS class per photo. That is rejected because it splits photo data between two files.
3. **Remove the labels, don't restyle them.** Delete each `story__step` element and stop `story.js` from writing one. Where a caption loses context, the heading or paragraph already carries it: "From Savannah to your door" and the "Hot sauce, candles…" paragraph both name the city. On the Savannah hero, the box number and month move into the paragraph under the title as plain text. The `.tag` on cities.html is deleted.
4. **Card meta goes below the name.** In card markup, `<h3>` comes first and `.card__meta` follows as a muted line. On city pages, the city is dropped from the meta (the page is the city). The makers directory keeps "Pantry · Savannah, GA" because visitors there browse across cities. Past-box cards show "December 2026 · Box 13" under the city name.
5. **Dashboard: two explicit columns on tablet and wider.** Use `align-items: start`. The box panel goes in column 1, row 1. The delivery panel goes in column 2 and spans rows 1–2. The Next month panel goes in column 1, row 2. Ratings and gifts stay full width. The source order stays box → delivery → next month, so phones stack in that order, and the reading order for assistive technology matches it. The guest view (box plus "Start with Savannah") also uses `align-items: start`, with the start panel's content at the top, not vertically centered.
   *Alternative:* `align-self: start` on the box panel only. That leaves a large blank page area under a short card.
6. **Timeline is a dot list.** A 1px `$line` rule connects the stops, and each stop has an 8px dot. The current stop has a filled `$forest` dot and weight 600. Passed stops have a filled `$ink-3` dot. Upcoming stops have a hollow dot and muted text. The row tint and rust borders are removed. Visually hidden text "(current stop)" is added to the current row, so the spec's "not by colour alone" requirement holds.
7. **Town rule.** The value must match `/\p{L}.*\p{L}/u` (at least two letters, any order); digits alone never match. The new message is "Enter the name of your city or town." For accounts already saved with a bad town, `places.js` falls back to the state's full name for the last stop.
8. **Facts line.** Remove the `.facts` rule and fold the sentence into the lede: "…a coffee roaster and more: nine full-size items worth over $90."

## Risks / Trade-offs

- [Square cards make the makers grid shorter and denser] → Check the 390px two-column layout (`.grid-3--pairs`). Titles may need `hyphens: auto` or a smaller size.
- [Hand-written `<picture>` blocks drift from `data.photos`] → `check-data` warns when an HTML `<img>` for a photo has no `object-position` matching its data entry.
- [Removing story labels changes the box-story spec text "step label"] → The `box-story` requirement "Content comes from site data" covers the item list and makers. Only the step label goes. Note this when archiving.
- [Old accounts with bad towns] → handled by the fallback in Decision 7. No data migration is needed, because the state lives only in localStorage.

## Migration Plan

Work on branch `claude/marlowby-visual-cleanup`. Run `npm run build` and `npm run check`, take before and after screenshots at 1440 and 390, then merge. To roll back, revert the branch.
