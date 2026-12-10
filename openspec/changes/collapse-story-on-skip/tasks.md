# Tasks

## 1. Collapse on skip

- [x] 1.1 In `js/src/three/story.js`, change the "Skip the intro" handler to kill the ScrollTrigger, set the timeline to the open-box frame, add `.is-still`, re-center the camera, render one frame and stop the render loop; verify in the browser that clicking Skip at the top of the homepage shows the still open box with no scene animation
- [x] 1.2 After the layout change, scroll instantly so the story section sits under the sticky header, move focus to it, and hide the skip link; verify that `document.activeElement` is the story section, the skip link is hidden, and the page is at least three screen heights shorter
- [x] 1.3 Adjust `scss/components/_story.scss` only if `.is-still` doesn't look right when applied mid-scroll; verify at 1440x900, 1280x800 and 390x844 that the still frame and captions lay out like `?still=1`

## 2. Verification

- [x] 2.1 Scroll back to the top after skipping; verify the story stays collapsed and doesn't replay, and that a reload brings the full story back
- [x] 2.2 Run `npm run build && npm run check`, run axe on `index.html` after skipping, and check the console; verify there are no WCAG A/AA violations and no console errors

## Workflow follow-up

- Archive this change after `add-3d-box-story`, since it adds to that change's `box-story` spec.
