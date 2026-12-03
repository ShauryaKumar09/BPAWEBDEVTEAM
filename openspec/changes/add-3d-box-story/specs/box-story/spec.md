# Spec Delta

## Purpose
The homepage's opening section: a rendered 3D Marlowby box that the visitor opens by scrolling, which shows what is in this month's box and how it reaches them.

## ADDED Requirements

### Requirement: Scroll-driven box story
The homepage SHALL open with a section in which scrolling moves through five scenes, in order:
1. The closed box.
2. The lid lifting away.
3. The current city's featured items rising out of the box, each with a label showing its name and maker.
4. The items returning and the lid closing.
5. The box moving aside while a route map appears and a truck travels from the box's city to the sample destination.

Each scene SHALL show a caption with a heading. Scrolling back up SHALL play the sequence in reverse.

#### Scenario: Scroll forward
- **WHEN** a visitor at 1440x900 scrolls from the top of the homepage to the end of the story section
- **THEN** they see the five scenes and captions in order, and the truck ends at Columbus

#### Scenario: Scroll back
- **WHEN** the visitor scrolls back up to the top
- **THEN** the items return, the lid closes and the first caption shows again

### Requirement: Content comes from site data
The box print (city name, box number, month) and the item names and makers SHALL come from `js/data.js`, so changing the current city updates the story without code changes.

#### Scenario: Data-driven labels
- **WHEN** the items are raised
- **THEN** every label matches a product and maker of the current city in `js/data.js`

### Requirement: Accessible text
All story content SHALL be available as real text in reading order: the captions, a list of the featured items, and the route summary. The 3D canvas SHALL be hidden from assistive technology. A skip link or a visible "Skip the intro" control SHALL move focus past the story section.

#### Scenario: Screen reader
- **WHEN** a screen reader user reaches the story section
- **THEN** they hear the five captions, the item list and the route summary without needing to scroll the animation

### Requirement: Fallbacks
When the visitor prefers reduced motion, the story SHALL show one still rendered frame (box open, items raised) followed by the captions as normal text, with no pinned scrolling. When WebGL is unavailable, the section SHALL show the kraft-box hero photo with the same captions. The page SHALL have no console errors in either case.

#### Scenario: Reduced motion
- **WHEN** reduced motion is emulated and the homepage loads
- **THEN** the section is not pinned, the still frame shows, and every caption is visible

#### Scenario: No WebGL
- **WHEN** WebGL is disabled
- **THEN** the hero photo and the captions show, and there are no errors

### Requirement: Works on phones and offline
The story SHALL fit the screen without horizontal scrolling at 390 and 320 wide, and the raised items and labels SHALL stay inside the viewport. It SHALL work when the site is opened from disk with no network connection.

#### Scenario: Phone
- **WHEN** the homepage is viewed at 390x844 and scrolled to the raised-items scene
- **THEN** all six items and their labels are visible on screen, and the page doesn't scroll sideways

#### Scenario: Offline
- **WHEN** `index.html` is opened from `file://` with Wi-Fi off
- **THEN** the story renders and plays with no console errors

### Requirement: Account page uses the same box
The account page's interactive box SHALL use the same rendered 3D box. It SHALL keep keyboard rotation (Left and Right arrows while focused), drag rotation, and an "Open box" button with `aria-expanded` that raises the items and shows their list.

#### Scenario: Open on account page
- **WHEN** a keyboard user activates "Open box"
- **THEN** the lid lifts, the items rise, the button reads "Close box" with `aria-expanded="true"`, and the item list is shown
