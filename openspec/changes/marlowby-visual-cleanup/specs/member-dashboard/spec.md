# Spec Delta

## Purpose

The signed-in account page: this month's box, where it is, next month's status and ratings.

## ADDED Requirements

### Requirement: Dashboard cards size to their content
Dashboard cards SHALL be only as tall as their content. No card SHALL stretch to match a taller neighbour and leave an empty area.

#### Scenario: Box closed while signed in
- **WHEN** a member opens the account page at 1440px wide and does not open the box
- **THEN** the box card ends within 48px below the "Drag the box…" hint, and the Next month card sits directly under it in the same column

#### Scenario: Box opened
- **WHEN** the member presses "Open box"
- **THEN** the box card grows to show the item list, and the cards below it move down without overlapping

#### Scenario: Guest view
- **WHEN** a visitor with no subscription opens the account page
- **THEN** the box card and the "Start with Savannah" card show no empty area larger than the card padding below their content

#### Scenario: Phone
- **WHEN** the account page is shown at 390px wide
- **THEN** all cards stack in one column in the order box, delivery, next month, ratings
