# Proposal

## Why

"Skip the intro" now jumps straight past the homepage box story, but people who skip never see the box. The section also leaves about five screens of empty scroll behind them, so scrolling back up replays the whole animation. Skipping should show the box once as a still picture and make the page short.

## What Changes

- Pressing "Skip the intro" switches the story into its still layout: one rendered frame of the open box with the six items raised, then every caption as plain text. This is the layout reduced-motion visitors and `?still=1` already get.
- The page scrolls to the top of that still frame and moves focus there, so nobody loses their place when the page gets shorter.
- The story stays collapsed for the rest of that page visit, including when the visitor scrolls back up. Reloading the page plays the full story again.
- The skip control is hidden once the story is collapsed, since there is nothing left to skip.
- This refines the `box-story` capability from the unarchived change `add-3d-box-story`. It replaces the instant jump to How it works pushed in commit 5d7d4f5.

## Capabilities

### New Capabilities
<!-- none -->

### Modified Capabilities
- `box-story`: adds a requirement for what "Skip the intro" does. The capability is still in `add-3d-box-story` and has no main spec yet, so this delta adds a requirement rather than modifying one.

## Impact

- `js/src/three/story.js`: the skip handler switches to the still layout and stops the scroll-driven timeline.
- `scss/components/_story.scss`: reuses the existing `.is-still` rules. It may need a small tweak so the collapse works mid-scroll.
- `index.html`: the skip control's wording may change.
- No new dependencies. The bundle size stays about the same.
