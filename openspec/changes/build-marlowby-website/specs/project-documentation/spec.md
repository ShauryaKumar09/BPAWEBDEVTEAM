# Spec Delta

## Purpose

Covers the pages that explain Marlowby's mission and the BPA submission requirements: the About/mission page, Works Cited, and the AI usage statement.

## ADDED Requirements

### Requirement: About and mission page
The About page SHALL explain Marlowby's mission of supporting local small businesses: how makers are chosen, how they are paid, and how each box links back to its makers. It SHALL include at least one photograph and a link to Plans.

#### Scenario: Read the mission
- **WHEN** a visitor opens About
- **THEN** it explains the mission, maker selection and maker payment, and links to Plans

### Requirement: Fictional content disclosure
The About page and the site footer SHALL state that Marlowby and its businesses, people, prices and reviews are fictional, created for a BPA competition.

#### Scenario: Footer disclosure
- **WHEN** a visitor reads any page's footer
- **THEN** it states that the businesses and prices are fictional

### Requirement: Works Cited lists every outside source
The Works Cited page SHALL list every image, font, icon set, library and written source not made by the team. Each entry SHALL give the creator, title or description, source site, URL, license and date accessed, in one consistent citation style.

#### Scenario: Every photograph credited
- **WHEN** a judge compares the site's photographs with Works Cited
- **THEN** every photograph not taken by the team has an entry naming its photographer and Unsplash URL

### Requirement: Credited photos are labeled stand-ins
Works Cited SHALL mark which images are stand-ins for team photography, and SHALL list the team's own photographs as original work once they replace stand-ins.

#### Scenario: Team photo added
- **WHEN** a stand-in photo is replaced by a team photo
- **THEN** its Works Cited entry changes to the team's original work, and the Unsplash entry is removed

### Requirement: AI usage statement
The AI usage page SHALL state the BPA AI level (Level 2) and name each AI tool used. For each use it SHALL say what the tool did (for example planning, mockups or code assistance), which parts of the site it affected, and how the team reviewed and changed the output.

#### Scenario: Judge reviews AI use
- **WHEN** a judge opens the AI usage page
- **THEN** it shows "AI Level 2", lists each tool with its purpose and the affected parts, and describes the team's review
