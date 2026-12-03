# Spec Delta

## Purpose
A 3D Marlowby box that visitors can turn and open to see what's inside this month's city box, on the homepage and the member dashboard.

## ADDED Requirements

### Requirement: Homepage box
The homepage SHALL show the 3D Marlowby box as part of the scroll-driven box story (see the box-story capability in add-3d-box-story). The box SHALL NOT hide the headline or the call-to-action buttons at any width from 320px to 1440px.

#### Scenario: Small screen
- **WHEN** the homepage loads at 390px wide
- **THEN** the box does not overlap the headline and the page has no horizontal scroll

### Requirement: Interactive box on the dashboard
On the dashboard, the box SHALL turn when the visitor drags it with a mouse or touch, or presses the Left and Right arrow keys while it has focus. An "Open box" button SHALL open the lid and fan out the current city's items, each with its name and maker. Pressing the button again SHALL close the box.

#### Scenario: Open with keyboard
- **WHEN** a keyboard user tabs to "Open box" and presses Enter
- **THEN** the lid opens, the items appear, the button reads "Close box" with `aria-expanded="true"`, and the item names are available to screen readers as a list

#### Scenario: Rotate with arrows
- **WHEN** the box has focus and the visitor presses ArrowRight
- **THEN** the box turns to the next side

### Requirement: Reduced motion
When the visitor prefers reduced motion, the box SHALL appear still, with no scroll-driven or automatic animation. Opening SHALL show the items without the fly-out animation.

#### Scenario: Reduced motion
- **WHEN** reduced motion is emulated and the homepage loads
- **THEN** the box doesn't move, and on the dashboard "Open box" shows the item list immediately

### Requirement: Works offline
The box SHALL render and work when the site is opened from disk with no network connection.

#### Scenario: Offline
- **WHEN** `index.html` is opened from `file://` with Wi-Fi off
- **THEN** the box renders with its artwork and there are no console errors
