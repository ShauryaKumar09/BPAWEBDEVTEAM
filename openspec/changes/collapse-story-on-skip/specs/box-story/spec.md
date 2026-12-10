# Spec Delta

## ADDED Requirements

### Requirement: Skip collapses the story
When the visitor activates "Skip the intro", the story SHALL change to its still layout: one rendered frame of the open box with the items raised, followed by every caption as plain text, with no pinned scrolling. The page SHALL bring the top of that still frame into view without playing the scroll animation, and keyboard focus SHALL move to it. The story SHALL stay collapsed for the rest of that page visit, and the skip control SHALL no longer be shown. Reloading the page SHALL restore the full story.

#### Scenario: Skip from the first screen
- **WHEN** a visitor at the top of the homepage activates "Skip the intro"
- **THEN** the still frame of the open box is in view, the captions follow it as text, and no scene animation plays on the way

#### Scenario: Scroll back up after skipping
- **WHEN** a visitor who skipped scrolls back to the top of the page
- **THEN** the story is still collapsed, and the animation does not replay

#### Scenario: Page gets shorter
- **WHEN** the story collapses
- **THEN** the page is at least three screen heights shorter than before, and How it works follows directly after the captions and the route map

#### Scenario: Keyboard user
- **WHEN** a keyboard user activates "Skip the intro" with Enter
- **THEN** focus moves to the still story section, and the next Tab reaches the first link after it

#### Scenario: Reload
- **WHEN** a visitor who skipped reloads the page
- **THEN** the full scroll-driven story plays again
