# Spec Delta

## Purpose

Shared presentation rules every page follows: how photos are framed and how headings are introduced, so the site reads as one designed brand rather than a template.

## ADDED Requirements

### Requirement: Photos keep their subject in frame
Every cropped photo SHALL be positioned so its main subject stays fully visible: product labels, signs and faces are not cut through at the crop edge. Each photo SHALL have a focal point stored with its data, used wherever that photo is cropped.

#### Scenario: Hot sauce card
- **WHEN** the Tybee Tide Hot Sauce card is shown on the makers page, the Savannah page or the homepage at 1440px or 390px wide
- **THEN** at least two complete bottle labels are visible and no label is cut in half at either side edge

#### Scenario: Shop-window card
- **WHEN** the Riverside Pralines card ("Thank you for supporting local") is shown at 1440px or 390px wide
- **THEN** the whole phrase "FOR SUPPORTING LOCAL" is inside the frame

#### Scenario: Photo fills its frame
- **WHEN** any card photo is shown
- **THEN** the photo covers its frame edge to edge with no visible background strip

### Requirement: Maker and product cards use a square photo
Maker and product cards SHALL show their photo in a 1:1 frame.

#### Scenario: Makers grid
- **WHEN** the makers page lists its makers
- **THEN** every card photo is square and all cards in a row share the same photo height

### Requirement: No label above headings
Headings SHALL NOT carry a small label or eyebrow line above them. Supporting details (category, city, box number, date) SHALL appear below the heading, or be left out when they repeat the page's own context.

#### Scenario: Homepage story
- **WHEN** a visitor scrolls the homepage box story
- **THEN** no caption shows a label such as "January · Box 14", "Inside", "Six makers, one city", "Packed" or "Five days" above its heading

#### Scenario: Cities page current box
- **WHEN** a visitor opens the cities page
- **THEN** "Savannah, Georgia" has no "This month's box · January 2027" label above it

#### Scenario: Maker card on a city page
- **WHEN** maker cards are shown on the Savannah page
- **THEN** each card shows the maker's name first and does not repeat "Savannah, GA"

#### Scenario: Maker card in the directory
- **WHEN** maker cards are shown on the makers page
- **THEN** each card shows the maker's name first, with category and city on a quieter line below it

#### Scenario: Past box card
- **WHEN** past boxes are listed on the cities page
- **THEN** the month and box number appear below the city name, not above it
