# Spec Delta

## Purpose

Sets the quality bar every Marlowby page must meet: the shared visual system, accessibility, responsive layout, motion, browser support and offline operation.

## ADDED Requirements

### Requirement: Shared visual system
Every page SHALL use the Homepage v3 system: Newsreader for display text, Manrope for body text, forest #1E2A23, off-white #FAF7F2, sand #EFE9DF and rust #B4471F as the only accent. Primary actions SHALL be pill buttons, and sections SHALL be divided by hairlines.

#### Scenario: Consistent buttons
- **WHEN** any two pages are compared
- **THEN** their primary and secondary buttons share the same shape, colors, hover and focus states

### Requirement: Accessibility to WCAG 2.1 AA
Every page SHALL meet WCAG 2.1 AA. This includes 4.5:1 text contrast (3:1 for large text), one h1 and ordered headings, alt text on meaningful images, visible labels on form fields, a visible focus ring on every interactive element, and full keyboard operation.

#### Scenario: Automated audit
- **WHEN** an accessibility checker (axe or Lighthouse) runs on every page
- **THEN** it reports no WCAG A or AA violations

#### Scenario: Keyboard only
- **WHEN** a visitor uses only the keyboard
- **THEN** every link, button, toggle, accordion, form, dialog and filter can be reached and operated, with a visible focus ring

### Requirement: Responsive layout
Every page SHALL lay out without horizontal scrolling or overlap at 1440, 1024, 768, 390 and 320px wide. On phones, multi-column sections stack in reading order, and touch targets are at least 44px.

#### Scenario: Phone width
- **WHEN** any page is viewed at 390px wide
- **THEN** content is one column, nothing overflows horizontally, and every control is at least 44px tall

### Requirement: Motion is restrained and optional
The only load animation SHALL be the hero entrance on each page. Hover feedback SHALL use only color, opacity or a small transform. When the visitor prefers reduced motion, all animation and transitions SHALL be off, with all content still visible.

#### Scenario: Reduced motion
- **WHEN** the OS reduced-motion setting is on
- **THEN** pages load with no animation and every element is visible

### Requirement: Works offline from disk
The whole site SHALL work from the laptop's file system with no network. Fonts, images, styles, scripts and data SHALL ship in the project, and no feature SHALL depend on a server or remote URL.

#### Scenario: Wi-Fi off demo
- **WHEN** `index.html` is opened from disk with Wi-Fi off
- **THEN** every page renders with its fonts and photos, and search, filters, toggles and forms work

### Requirement: Cross-browser support
The site SHALL look and work the same in current Chrome, Edge, Safari and Firefox.

#### Scenario: Browser check
- **WHEN** each page is opened in Chrome, Edge, Safari and Firefox
- **THEN** layout, fonts and interactive features match, with no console errors

### Requirement: Page metadata
Every page SHALL set `lang="en"`, a unique title, a meta description, a favicon and a theme color.

#### Scenario: Tab titles
- **WHEN** two pages are open in tabs
- **THEN** each tab shows a different title that names the page and Marlowby
