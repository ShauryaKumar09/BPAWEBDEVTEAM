# Spec Delta

## Purpose

Presents every Marlowby city box, current and past, so visitors can see what each month brings and who made it.

## ADDED Requirements

### Requirement: Cities index
The Cities page SHALL list the current city first, marked as this month's box, followed by at least three past cities. Each entry SHALL have a photograph, the city and state, the box month, and a link to its city page.

#### Scenario: Open Cities
- **WHEN** a visitor opens the Cities page
- **THEN** Savannah, GA appears first as this month's box, and at least three past cities follow, each linking to its page

### Requirement: City page contents
Each city page SHALL show a hero photograph with the city name and box month, a short story about the city, every product in that box (with maker name), the makers featured, and at least one maker story.

#### Scenario: Savannah page
- **WHEN** a visitor opens the Savannah page
- **THEN** it shows the story, all box products with maker names, and the six featured makers

### Requirement: City-to-maker links
Each maker named on a city page SHALL link to that maker's profile in the directory, and each maker profile SHALL link back to its city.

#### Scenario: Round trip
- **WHEN** a visitor follows a maker link on a city page and then the city link on the profile
- **THEN** they return to the same city page

### Requirement: Subscribe from a city
The current city's page SHALL offer an action to get that box, linking to Plans. Past city pages SHALL say the box has shipped and link to the current box.

#### Scenario: Past city
- **WHEN** a visitor opens a past city page
- **THEN** it says that box has shipped and links to the current city's box
