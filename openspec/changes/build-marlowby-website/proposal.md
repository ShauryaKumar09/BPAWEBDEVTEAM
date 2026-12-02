# Proposal

## Why

The team needs a complete, working website for Marlowby, a fictional monthly subscription box with goods from a different U.S. city each month, for the BPA 365 Website Design and Development Team event. Submission is due April 1, 2027. The site is judged on layout, original graphics, content, technical quality and navigation, and is presented live in 10 minutes on one laptop with no internet. The repo has no site yet. The visual direction is settled: "Homepage v3" on the team's Design canvas.

## What Changes

- Build a static, multi-page site in HTML, SASS (compiled to CSS) and vanilla JavaScript, with no framework and no server.
- Pages: Home, How it works (a homepage section plus an anchor), Plans, Sign up (multi-step), Cities index, one page per city (Savannah featured, plus at least three past cities), Makers directory, About/mission, Works Cited, AI usage, and a custom 404 page.
- One shared header, footer and navigation on every page. Every link resolves to a real page or anchor.
- Site-wide search over cities, makers and products, using local data.
- A plan picked on Plans or Home carries into Sign up (`?plan=`). Sign up validates each step and confirms locally; nothing is sent anywhere.
- Visual system from Homepage v3: Newsreader display face, Manrope body text, forest/off-white/rust palette, photo-led sections, pill buttons and hairline dividers, one hero entrance animation, and respect for reduced motion.
- Accessibility to WCAG 2.1 AA and responsive layouts at 1440, 1024, 768 and 390px. Works fully offline: fonts, images and data all ship locally.
- Photographs start as credited Unsplash stand-ins. The team replaces them with its own shots over time. Every source is listed on Works Cited, and AI assistance is documented at BPA AI Level 2.

## Capabilities

### New Capabilities
- `site-navigation`: shared header/footer, primary navigation, current-page state, mobile menu, skip link, and the 404 page
- `homepage`: the homepage sections and their order, from hero to newsletter
- `subscription-signup`: plan cards with the monthly/prepay toggle, plan preselection, and the multi-step sign-up flow with validation
- `city-catalog`: the cities index and per-city pages (box contents, makers, stories), with the current month's city featured
- `maker-directory`: the searchable, filterable makers directory and the maker profiles it links to
- `site-search`: site-wide search over cities, makers and products from local data
- `project-documentation`: the About/mission, Works Cited and AI usage pages required by the event
- `site-foundation`: visual tokens, accessibility, responsive behavior, motion rules and offline operation that every page must meet

### Modified Capabilities
<!-- none: no existing specs -->

## Impact

- New source tree in the repo root: `index.html` and the other pages, `scss/`, `css/` (compiled), `js/`, `data/`, `assets/` (images and self-hosted fonts).
- One dev dependency: the `sass` CLI (npm), used only to compile SCSS. Compiled CSS is committed so the site runs from a double-click with no build step.
- The Unsplash stand-in photos and placeholder business/price content are fictional and get labeled as such.
- Mockups on the Design canvas (https://claude.ai/artifact/AhTM4ZMDBQn55etW6FVUg3) are reference only. They are not shipped code.
