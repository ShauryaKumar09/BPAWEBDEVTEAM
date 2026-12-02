# Tasks

## 1. Project setup

- [x] 1.1 Create the folder layout (`scss/`, `css/`, `js/`, `assets/fonts/`, `assets/img/`, `partials/`, `scripts/`, `cities/`) and a `package.json` with `sass` and `esbuild` dev dependencies, plus `build`/`watch`/`check` scripts; verify `npm install` succeeds and `npm run build` creates `css/main.css` and `js/site.js`
- [x] 1.2 Download Newsreader and Manrope WOFF2 files (OFL) into `assets/fonts/`; verify they load with Wi-Fi off in the browser's Network panel
- [x] 1.3 Move the 8 Unsplash stand-in photos into `assets/img/` as 800px and 1600px WebP plus JPG, and record photographer, URL, license and access date for each in a `photos` table in `js/data.js`; verify every file has a credit row

## 2. Foundation (site-foundation)

- [x] 2.1 Write `abstracts/_tokens.scss` (colors, type scale, 4px spacing, radii, easing) and `_mixins.scss` (breakpoints, focus ring, visually-hidden), and emit the tokens as CSS custom properties; verify the compiled CSS contains `--color-forest: #1E2A23`
- [x] 2.2 Write the `base/` partials (reset, typography, `::selection`, `:focus-visible` ring, reduced-motion overrides); verify on a test page that focus rings show and that animations stop with reduced motion emulated in DevTools
- [x] 2.3 Build the `components/` partials: button (pill, dark/light/line, hover and press), card, accordion, toggle, form fields with error state, dialog, filter, and plan table; verify each on a `styleguide.html` page at 1440 and 390
- [ ] 2.4 Create the page template (head metadata, skip link, `<main id="content">`, script include); verify Lighthouse SEO and best-practices reach at least 90 on the template

## 3. Navigation and chrome (site-navigation)

- [x] 3.1 Build `partials/header.html` (wordmark, primary links, search button, Subscribe) with a sticky style and the mobile full-screen menu in `nav.js` (`aria-expanded`, Escape closes); verify the menu by keyboard at 390px
- [x] 3.2 Build `partials/footer.html` (Shop/Company/Project groups, newsletter, fictional-content note, photo-credit line); verify the Works Cited and AI usage links are present
- [x] 3.3 Write `scripts/check-chrome.mjs` (each page's header and footer match the partials) and `scripts/check-links.mjs` (every internal href and #anchor exists, no bare `#`), wired into `npm run check`; verify both fail on a deliberately broken page, then pass once it's fixed
- [x] 3.4 Build `404.html` with the "this city isn't on the map yet" message and links to Home and Cities; verify it passes `npm run check`

## 4. Content data

- [x] 4.1 Write `js/data.js` with Savannah (current) plus Tucson, Duluth and New Orleans (past). Each city gets a story, box month and products, and each maker gets an id, name, city, neighborhood, category, story and products, all fictional; verify in a quick Node check that every product's maker id and every maker's city id exists

## 5. Home page (homepage)

- [x] 5.1 Build the `index.html` sections in spec order (announcement, hero with entrance animation, trust strip, `#how-it-works`, featured city, what's inside, maker spotlight, plans, mission, FAQ with `<details>`, newsletter) from the Homepage v3 artboard; verify at 1440x900 that only the hero shows on the first screen and the hero text passes a contrast check
- [x] 5.2 Add `newsletter.js` validation (inline error with `aria-invalid`/`aria-describedby`, inline demo confirmation); verify that "abc" shows the error and that "pat@example.com" shows the confirmation

## 6. Plans and sign-up (subscription-signup)

- [x] 6.1 Build `plans.html` with the three plan cards, the billing toggle (`plans.js`, `aria-pressed`, prices $34/$55/$85 ↔ $29/$47/$72) and the comparison table with labeled marks; verify that the toggle updates prices on both Plans and Home
- [x] 6.2 Make each plan's select link carry `?plan=<id>&billing=<monthly|annual>`; verify that the Weekender with prepay opens `signup.html?plan=weekender&billing=annual`
- [x] 6.3 Build `signup.html` with four `<fieldset>` steps, a progress indicator, a running summary and preselection from the URL (unknown plan → nothing selected); verify that the URL preselection works and that `?plan=xyz` asks the visitor to choose
- [x] 6.4 Add per-step validation in `signup.js` (errors under fields, focus on the first invalid field, no card fields) and the demo confirmation; verify that an empty ZIP blocks step 2, and that submitting shows the plan, the first city and the "nothing charged or saved" note

## 7. Cities (city-catalog)

- [x] 7.1 Build `cities.html` with Savannah first, marked as this month's box, and the three past cities; verify that each card links to an existing city page
- [x] 7.2 Build `cities/savannah.html` (hero, story, every box product with its maker, six makers, a maker story, "Get this box" → Plans); verify that every maker link opens a working profile
- [x] 7.3 Build the Tucson, Duluth and New Orleans pages with the "this box has shipped" state linking to the current box; verify with `npm run check`

## 8. Makers and search (maker-directory, site-search)

- [x] 8.1 Build `makers.html` with cards rendered from `data.js`, a labeled text filter, city/category selects, a live result count and an empty state with Clear filters (`makers.js`); verify that "candle", Savannah + Pantry and "zzzz" give the results the spec describes
- [x] 8.2 Build `maker.html?id=` (photo, story, products, city link, and an unknown-id state); verify that a city → maker → city round trip returns to the same page
- [x] 8.3 Build the search `<dialog>` in `search.js` (opens from the header on every page, focus in the input, grouped Cities/Makers/Products results, arrow and Enter navigation, no-results message, Escape returns focus); verify that "savannah", "coffee" + Down + Enter and "atlantis" behave as the spec describes

## 9. Documentation pages (project-documentation)

- [x] 9.1 Build `about.html` (mission, maker selection and payment, a photo, a Plans link, and the fictional-content disclosure); verify the copy against the spec
- [x] 9.2 Build `works-cited.html` in one citation style (MLA 9) covering every photo, both fonts, any icons and esbuild/sass, with stand-ins marked; verify that every image in `assets/img/` has an entry
- [ ] 9.3 Build `ai-usage.html` stating AI Level 2, each tool (Claude, Claude Design canvas), what it did, the affected parts and how the team reviewed it; have a teammate confirm it matches what actually happened

## 10. Original photography

- [ ] 10.1 Shoot team photos to replace the stand-ins in priority order (hero box with a Marlowby tag, hot sauce without real brands, featured products, maker portrait) and update `assets/img/`, `data.js` credits and Works Cited; verify that no replaced Unsplash entry remains

## 11. Integration checks

- [x] 11.1 Run `npm run build && npm run check` and an axe/Lighthouse accessibility audit on every page; verify there are zero link/chrome failures and no WCAG A/AA violations
- [ ] 11.2 Test every page at 1440, 1024, 768, 390 and 320 in Chrome, Edge, Safari and Firefox; verify there's no horizontal scroll, no overlap and no console errors
- [ ] 11.3 Do the offline rehearsal: copy the folder to the presentation laptop, turn off Wi-Fi and open `index.html` from disk; verify that fonts, photos, search, filters, toggle and forms all work, and time a 10-minute run-through

## Workflow follow-up

- Archive the change with `/opsx:archive` after submission (April 1, 2027) and the team's review.
