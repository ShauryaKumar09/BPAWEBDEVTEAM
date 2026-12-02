# Spec Delta

## Purpose

Defines the Marlowby homepage, which explains the subscription, features this month's city and leads visitors to subscribe.

## ADDED Requirements

### Requirement: Section order
The Home page SHALL present these sections in order: announcement bar, hero, trust strip, How it works, this month's city, what's inside, maker spotlight, plans, mission, FAQ, and newsletter.

#### Scenario: Scroll through Home
- **WHEN** a visitor scrolls Home from top to bottom
- **THEN** the sections appear in the order listed

### Requirement: Hero states the offer
The hero SHALL fill the first screen at 1440x900 on its own. It SHALL contain a full-bleed photograph, a headline saying what Marlowby is, one hard fact (the starting price), a primary action to get the current box, and a secondary action to How it works.

#### Scenario: First screen at desktop
- **WHEN** Home loads at 1440x900
- **THEN** only the hero is visible below the header, and it shows the headline, the starting price, and both actions

#### Scenario: Headline is readable over the photo
- **WHEN** the hero renders at any supported width
- **THEN** its text meets 4.5:1 contrast against the photograph behind it

### Requirement: Announcement bar
A thin bar above the header SHALL name the current month's city and the order cutoff date, and SHALL link to that city's box.

#### Scenario: Bar links to the box
- **WHEN** a visitor activates the announcement link
- **THEN** the current city's page opens

### Requirement: How it works
Home SHALL explain the subscription in three ordered steps (choose a plan, we go local, unbox the place), reachable at the anchor `#how-it-works`.

#### Scenario: Secondary hero action
- **WHEN** a visitor activates "How it works" in the hero
- **THEN** the page scrolls to the three steps

### Requirement: Featured city and contents
Home SHALL feature the current city with a photograph, a short story, and a link to its city page. It SHALL show four of the box's products, each with a photo, product name, maker name and category, linking to that maker or product.

#### Scenario: Product card links
- **WHEN** a visitor activates a product card
- **THEN** the related maker profile opens

### Requirement: Maker spotlight
Home SHALL feature one maker with a portrait, a quote, their name and business, and a link to the makers directory.

#### Scenario: Spotlight link
- **WHEN** a visitor activates the spotlight link
- **THEN** the Makers page opens

### Requirement: FAQ accordion
Home SHALL answer at least four common questions in an accordion that is operable by keyboard, with the first item open by default.

#### Scenario: Keyboard toggling
- **WHEN** a keyboard user focuses a closed question and presses Enter or Space
- **THEN** its answer expands and the control's expanded state updates

### Requirement: Newsletter sign-up validates
The newsletter form SHALL require a valid email. It SHALL show an inline error under the field when the email is invalid, and an inline confirmation on success, without leaving the page.

#### Scenario: Invalid email
- **WHEN** a visitor submits "abc"
- **THEN** an error naming the problem appears under the field, the field is marked invalid for assistive technology, and nothing is submitted

#### Scenario: Valid email
- **WHEN** a visitor submits "pat@example.com"
- **THEN** a confirmation message replaces the form, stating that this demo saves nothing
