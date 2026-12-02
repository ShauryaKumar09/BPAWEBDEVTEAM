# Spec Delta

## Purpose

Lets a visitor find any city, maker or product on the Marlowby site from the header on any page, without a server or network.

## ADDED Requirements

### Requirement: Search from any page
The header's search control SHALL open a search dialog on every page. The dialog SHALL have a labeled input that receives focus when it opens. Escape or the close button SHALL close it and return focus to the search control.

#### Scenario: Open and close
- **WHEN** a visitor activates the search control and then presses Escape
- **THEN** the dialog opens with focus in the input, then closes with focus back on the search control

### Requirement: Grouped results
As the visitor types two or more characters, results SHALL appear grouped as Cities, Makers and Products. Each result SHALL link to its page, and matching SHALL ignore case.

#### Scenario: Search "savannah"
- **WHEN** a visitor types "savannah"
- **THEN** the Savannah city appears under Cities, and Savannah makers appear under Makers

### Requirement: Keyboard result navigation
Arrow keys SHALL move through results, and Enter SHALL open the highlighted result.

#### Scenario: Arrow and Enter
- **WHEN** a visitor types "coffee", presses Down, then Enter
- **THEN** the first result opens

### Requirement: No-results message
When nothing matches, the dialog SHALL say so, show the query, and link to the Cities and Makers pages.

#### Scenario: No match
- **WHEN** a visitor types "atlantis"
- **THEN** a message says there are no results for "atlantis" and links to Cities and Makers

### Requirement: Search works offline
Search SHALL return results with no network connection, including when the site is opened from the file system.

#### Scenario: Offline search
- **WHEN** the site runs from disk with Wi-Fi off and a visitor searches "candle"
- **THEN** matching results appear
