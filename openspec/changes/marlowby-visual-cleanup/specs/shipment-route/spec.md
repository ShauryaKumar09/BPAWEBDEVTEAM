# Spec Delta

## Purpose

The delivery map and text timeline that show a member's box moving from the featured city to their town.

## ADDED Requirements

### Requirement: Quiet delivery timeline
The delivery timeline SHALL be a plain list joined by a thin neutral line, with a small dot per stop. The current stop SHALL be marked by a filled dot and bold text only: no coloured side bar and no tinted row background.

#### Scenario: Box still in the city
- **WHEN** the timeline shows a box at its first stop
- **THEN** the first stop has a filled dot and bold name, later stops have hollow dots in a muted colour, and no row has a background tint or a rust side bar

#### Scenario: After playing the trip
- **WHEN** the member presses "Play the trip" and the box reaches the last stop
- **THEN** the last stop is marked as current the same way, and passed stops show a filled neutral dot

#### Scenario: Screen reader
- **WHEN** the timeline is read by a screen reader
- **THEN** the current stop is announced as current in text, not by colour alone
