# Design

## Context

`js/src/three/story.js` drives a GSAP timeline from a ScrollTrigger on the 600vh `.story` section. Reduced motion and `?still=1` already add `.is-still` to the section and set the timeline to `progress(0.47)`, the open-box frame. `_story.scss` then removes the pinning and shows the captions as text. Today the skip control is an instant jump to `#how-it-works` (commit 5d7d4f5). See proposal.md for why that falls short.

## Goals / Non-Goals

**Goals:**
- Reuse the existing still layout, not a second fallback.
- No visible jump or flash when the page height shrinks mid-scroll.

**Non-Goals:**
- Remembering the skip between visits (no localStorage).
- A control that brings the animation back without reloading.

## Decisions

### 1. Collapse by switching to `.is-still` at runtime
On click: kill the ScrollTrigger, set the timeline to the open-box frame, add `.is-still`, render one frame, and stop the render loop.
*Alternative:* hide the section and jump past it. Rejected because skippers would never see the box.

### 2. Scroll to the still frame after the layout changes
Wait one animation frame after adding `.is-still` so the shorter layout is measured. Then scroll instantly so the section top sits just under the sticky header, and focus the section (`tabindex="-1"`).
*Alternative:* scroll first, then collapse. Rejected because the page height changes after the scroll and the visitor ends up somewhere random.

### 3. Hide the skip link after use
The skip link gets `hidden` once the story collapses. Focus has already moved to the section, so no keyboard user is left on a hidden control.

### 4. Account for the box offset
The wide-screen box offset is computed from the caption column at load. In the still layout the captions move below the canvas, so the camera is reset to center the box once, at collapse.

## Risks / Trade-offs

- [ScrollTrigger refresh moves other triggers after the height change] → call `ScrollTrigger.refresh()` after collapsing. No other triggers exist on the homepage today, so the risk is low.
- [The still frame is rendered with the timeline in a mid-scene state] → set the timeline progress explicitly and render once, as the reduced-motion path already does.
- [`behavior: "instant"` is unsupported in older Safari] → fall back to `window.scrollTo(0, y)`, which is instant by default once smooth scrolling is overridden on `html` for that one call.
