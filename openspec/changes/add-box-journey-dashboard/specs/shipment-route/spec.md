# Spec Delta

## Purpose
A map of the United States that shows a Marlowby box traveling by truck from the month's city to the subscriber, with a text timeline that gives the same information.

## ADDED Requirements

### Requirement: Route map
The route map SHALL draw the continental United States, a marker for the origin city, a marker for the destination, and a route between them. A truck icon SHALL move along the route. The map SHALL be original artwork that ships with the site.

#### Scenario: Homepage story
- **WHEN** the visitor scrolls to the last scene of the homepage box story
- **THEN** the truck drives from Savannah to the sample destination as they scroll, and stops there

#### Scenario: Dashboard
- **WHEN** the dashboard loads
- **THEN** the truck sits at the point on the route that matches the demo shipment's current day

### Requirement: Text equivalent
Every route map SHALL include a text timeline that lists each stop and day, such as "Day 3 of 5: Nashville, Tennessee", and marks the current stop. The SVG map SHALL be hidden from assistive technology or labeled with a one-line summary.

#### Scenario: Screen reader
- **WHEN** a screen reader user reaches the route
- **THEN** they hear a summary such as "Your box is in Nashville, day 3 of 5, arriving Thursday", followed by the timeline list

### Requirement: Reduced motion for the route
When reduced motion is preferred, the truck SHALL appear at its final or current position with no movement.

#### Scenario: Reduced motion
- **WHEN** reduced motion is emulated and How it works scrolls into view
- **THEN** the truck is already at its position and nothing moves
