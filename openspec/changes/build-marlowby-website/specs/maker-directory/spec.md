# Spec Delta

## Purpose

Lets visitors browse, filter and search the local businesses Marlowby features, and read about each one.

## ADDED Requirements

### Requirement: Directory listing
The Makers page SHALL list every maker from the site's data. Each card SHALL have a photo, the business name, its city, a category (Pantry, Home, Craft or Experience) and a one-line description, linking to the maker's profile.

#### Scenario: All makers shown
- **WHEN** a visitor opens Makers with no filters
- **THEN** every maker in the data appears exactly once

### Requirement: Text filter
A labeled search field SHALL filter the listing as the visitor types, matching business name, city, category and product names without regard to case.

#### Scenario: Type "candle"
- **WHEN** a visitor types "candle"
- **THEN** only makers whose name, category or products match "candle" remain

### Requirement: City and category filters
The listing SHALL offer city and category filters that combine with the text filter.

#### Scenario: City plus category
- **WHEN** a visitor picks city "Savannah" and category "Pantry"
- **THEN** only Savannah pantry makers remain

### Requirement: Result count and empty state
The page SHALL announce the number of results through a polite live region. When nothing matches, it SHALL show an empty state with a button that clears all filters.

#### Scenario: No match
- **WHEN** a visitor types "zzzz"
- **THEN** "0 makers" is announced, an empty-state message shows, and activating Clear filters restores the full list

### Requirement: Maker profile
Each maker SHALL have a profile with a photo, the business name, city, neighborhood, the story of the business, the products it supplied, and a link to its city page.

#### Scenario: Open a profile
- **WHEN** a visitor activates a maker card
- **THEN** that maker's profile opens with its story, products and city link

### Requirement: Works offline
The directory, filters and profiles SHALL work with no network connection, including when the site is opened straight from the file system.

#### Scenario: Offline demo
- **WHEN** the site is opened from the laptop's disk with Wi-Fi off
- **THEN** the directory lists all makers, and filtering works
