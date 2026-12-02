# Design

## Context

The repo is empty apart from OpenSpec. The site has to run from a double-click on one laptop with no internet during a 10-minute presentation (see proposal.md). The visual reference is the Homepage v3 artboard on the Design canvas. Its tokens and section patterns carry over, but its markup does not. The team writes and maintains the site, so code has to stay readable by high-school developers. Judges score the technical side on clean code, SASS/JS use and cross-browser behavior.

## Goals / Non-Goals

**Goals:**
- Plain files that open with `file://` and need no server.
- One source of truth for shared chrome (header/footer) and for content data (cities, makers, products).
- SASS that clearly shows variables, mixins, partials and nesting, so the "SASS" item on the rubric is easy to point to.

**Non-Goals:**
- No real payments, accounts, email delivery or backend.
- No build-time framework (React, Astro and the like) and no client-side router.
- No CMS. Content is edited in the data file and HTML by the team.

## Decisions

### 1. Static multi-page HTML, not a single-page app
Each page is a real `.html` file (`index.html`, `plans.html`, `signup.html`, `cities.html`, `cities/savannah.html`…, `makers.html`, `maker.html`, `about.html`, `works-cited.html`, `ai-usage.html`, `404.html`). This gives working links and back-button behavior, and every page opens directly from disk.
*Alternative:* an SPA with hash routing. Rejected because it's fragile from `file://`, harder for judges to inspect, and weaker for navigation scoring.

### 2. Data in a JS file, not JSON loaded with fetch
`fetch()` of local JSON fails under `file://` in Chrome. Content lives in `js/data.js`, which assigns `window.MARLOWBY = { cities, makers, products }` and is loaded with a plain `<script>`. The makers directory, maker profile, search and city product lists all read from it.
*Alternative:* JSON plus a local dev server. Rejected because the offline demo would then depend on starting a server.

### 3. One maker profile page driven by a query string
`maker.html?id=tybee-tide` renders a profile from the data. This avoids hand-maintaining 20+ near-identical files. City pages stay hand-written HTML, because each needs its own story and photography. If a maker id is unknown, the page shows a not-found state that links to Makers.
*Alternative:* a static page per maker. Rejected as too much duplication for the team.

### 4. Header and footer: static HTML copied into each page, checked by a script
Injecting chrome with JS breaks no-JS rendering and causes a flash before it appears. Each page instead contains the same header and footer markup. A small Node script (`scripts/check-chrome.mjs`) checks that every page's header and footer match `partials/header.html` and `partials/footer.html`. A second script (`scripts/check-links.mjs`) verifies every internal link and anchor. `aria-current` is set per page in the HTML.
*Alternative:* JS includes. Rejected for the reasons above.

### 5. SASS structure
The `sass` npm CLI compiles `scss/main.scss` to `css/main.css`. Compiled CSS is committed. Partials:
- `abstracts/`: `_tokens.scss` holds the colors, type scale, a spacing scale on a 4px grid, radii and the motion easing. `_mixins.scss` holds breakpoints, focus ring and visually-hidden mixins.
- `base/`: reset, type, `::selection`, focus, reduced motion.
- `layout/`: header, footer, grid, sections.
- `components/`: button, card, accordion, toggle, form, dialog, filter, plan-table.
- `pages/`: one partial per page, for one-offs only.

Tokens are also emitted as CSS custom properties, so JS-driven states can use them.

### 6. Fonts self-hosted
Newsreader and Manrope ship as WOFF2 in `assets/fonts/` with `@font-face` and `font-display: swap`. Both are SIL OFL licensed and credited on Works Cited. The canvas mockup loads them from Google Fonts, which is not allowed offline.

### 7. JavaScript: small modules, progressive enhancement
Vanilla ES modules, one per feature: `nav.js` (mobile menu), `search.js` (dialog, filtering, arrow keys), `makers.js` (filters, live count), `plans.js` (billing toggle, plan links carrying `?plan&billing`), `signup.js` (steps, validation, summary), `faq.js` and `newsletter.js`.
- `<script type="module">` is blocked under `file://` in Chrome, so modules are bundled into one classic `js/site.js`. A one-line esbuild step does this, or a hand-concatenation script if the team wants zero tools.
- Without JS, the content is all still readable, the FAQ uses `<details>`, and the plan links still work with default values.

### 8. Accessibility patterns
- The search dialog uses `<dialog>` with `showModal()` for the focus trap and Escape handling.
- The billing toggle uses two `<button aria-pressed>`. Sign-up steps are `<fieldset>`s with `<legend>`. Errors use `aria-describedby` and `aria-invalid`.
- The makers count is announced through `aria-live="polite"`.
- Checks: axe DevTools or Lighthouse on every page, plus a manual keyboard pass.

### 9. Images
Photos ship in `assets/img/` as 800px and 1600px WebP with JPG fallbacks, inside `<picture>` with `srcset`/`sizes`. Every `<img>` has width and height attributes to prevent layout shift. A credits table lives in `data.js` (`photos`), and Works Cited is generated by hand from it, which keeps the credits in sync.

## Risks / Trade-offs

- [Copied header/footer drift between pages] → `check-chrome.mjs` runs before every commit and before submission.
- [Unsplash stand-ins mistaken for original work, costing graphics points] → each stand-in is listed on Works Cited, and the tasks include a team photo shoot to replace the hero, featured city and product photos first.
- [Stand-in photos show real brand labels (the hot sauce) or foreign text (the gift tag)] → swap those two first.
- [Safari `<dialog>`/`:focus-visible` differences] → test in Safari early (task 9).
- [A bundling step could break the offline build] → commit the built `js/site.js` and `css/main.css`, and test from `file://` before submitting.
- [Scope is large for the timeline] → tasks are ordered so the minimum judged set (Home, Plans, Sign up, Cities with Savannah, Makers, About, Works Cited, AI usage) is done first, with extra past cities after.

## Migration Plan

Not applicable: this is a new site. Deliver it as a folder or zip, and open `index.html`.

## Open Questions

- Which three past cities ship beyond Savannah? The mockups used Tucson, Duluth and New Orleans. The team can change these without affecting specs or tasks.
- The final names of the fictional makers and the box contents for each past city.
