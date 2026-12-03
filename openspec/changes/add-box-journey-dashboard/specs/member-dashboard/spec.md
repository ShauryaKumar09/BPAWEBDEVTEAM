# Spec Delta

## Purpose
A demo member account page that shows a subscriber's current box, its journey, their city history and simple account actions, with no server.

## ADDED Requirements

### Requirement: Dashboard page
The site SHALL have an `account.html` page that every page's header can reach, and that the homepage's "See your box" link opens. It SHALL show a greeting for the demo member, their plan, the interactive box, the shipment route and a passport of past cities. A visible notice SHALL say it is a demo account.

#### Scenario: Open from home
- **WHEN** a visitor selects "See your box" on the homepage
- **THEN** `account.html` opens with the member's name, plan, box, route and passport

### Requirement: Demo state stays in the browser
The dashboard's state (skipped months, ratings, gifts) SHALL be saved only in the browser's local storage, SHALL survive a reload, and SHALL NOT be sent anywhere. A "Reset demo" control SHALL restore the starting state. If storage is unavailable, the page SHALL still work for the current visit.

#### Scenario: Persist and reset
- **WHEN** the visitor skips January, reloads, then selects "Reset demo"
- **THEN** January still shows as skipped after the reload, and after the reset it shows as active

### Requirement: Account actions
The dashboard SHALL offer these actions:
- **Skip:** skip or un-skip the next month's box.
- **Rate:** rate each item in the current box from 1 to 5 stars, using radio buttons.
- **Gift:** start a gift that opens `signup.html` with gifting chosen.

Each action SHALL confirm itself in a polite live region.

#### Scenario: Rate an item
- **WHEN** the visitor gives the hot sauce 4 stars
- **THEN** 4 stars appear selected, the live region announces the rating, and the rating is still there after a reload

### Requirement: Passport
The passport SHALL show one stamp for each city the demo member has received, and an empty slot for the current city until its delivery day. Each stamp SHALL link to that city's page.

#### Scenario: Stamp links
- **WHEN** the visitor selects the Tucson stamp
- **THEN** `cities/tucson.html` opens
