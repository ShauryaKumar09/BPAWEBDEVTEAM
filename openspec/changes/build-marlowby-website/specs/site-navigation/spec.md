# Spec Delta

## Purpose

Gives every Marlowby page the same header, footer and navigation, so visitors and judges can reach any page from any page and always know where they are.

## ADDED Requirements

### Requirement: Shared header on every page
Every page SHALL show the same header: the Marlowby wordmark linking to Home, primary links to Plans, Cities, Makers and About, a search control, and a Subscribe action linking to Plans.

#### Scenario: Header is identical across pages
- **WHEN** a visitor opens any page of the site
- **THEN** the header shows the same links, in the same order and style, as on every other page

#### Scenario: Wordmark returns home
- **WHEN** a visitor activates the Marlowby wordmark
- **THEN** the Home page opens

### Requirement: Current page is indicated
The primary navigation SHALL mark the link for the current section visually and with `aria-current="page"`.

#### Scenario: Visitor on a city page
- **WHEN** a visitor views any city page
- **THEN** the Cities link is marked as current

### Requirement: Sticky header with persistent Subscribe
The header SHALL stay visible at the top of the viewport while scrolling, so the Subscribe action stays reachable.

#### Scenario: Scrolled to the FAQ
- **WHEN** a visitor scrolls to the bottom of the Home page
- **THEN** the header and its Subscribe action remain visible

### Requirement: Mobile menu
Below 768px wide, the primary links SHALL collapse into a menu button that opens a full-screen menu. The button SHALL report its expanded state, and Escape SHALL close the menu.

#### Scenario: Open and close on a phone
- **WHEN** a visitor at 390px wide activates the menu button
- **THEN** the menu opens, the button reports `aria-expanded="true"`, and pressing Escape closes the menu and returns focus to the button

### Requirement: Shared footer on every page
Every page SHALL end with the same footer: Shop, Company and Project link groups (the Project group includes Works Cited and AI usage), a newsletter sign-up, and one photo-credit line.

#### Scenario: Works Cited reachable from anywhere
- **WHEN** a visitor is on any page
- **THEN** the footer links to Works Cited and AI usage

### Requirement: Every link resolves
Every internal link SHALL point to an existing page or an existing anchor on a page. No link SHALL use `href="#"` alone.

#### Scenario: Link audit
- **WHEN** every internal link on every page is followed
- **THEN** each one opens an existing page or scrolls to an existing element id

### Requirement: Skip link
Each page SHALL offer a "Skip to content" link as its first focusable element. The link SHALL become visible on keyboard focus.

#### Scenario: Keyboard user arrives
- **WHEN** a keyboard user presses Tab once on any page
- **THEN** a visible "Skip to content" link receives focus, and activating it moves focus to the main content

### Requirement: Custom not-found page
The site SHALL include a 404 page in the site's style with the shared header and footer, a short message saying the city isn't on the map yet, and links to Home and Cities.

#### Scenario: Visitor opens the 404 page
- **WHEN** a visitor opens the not-found page
- **THEN** it shows the shared header and footer, the message, and working links to Home and Cities
