# Spec Delta

## Purpose

Plans, pricing and the multi-step sign-up that creates a demo membership.

## ADDED Requirements

### Requirement: Town must be a place name
The "City or town" field SHALL contain at least two letters and SHALL NOT be only digits, spaces and punctuation. An invalid value SHALL show the error "Enter the name of your city or town." and stop the step from advancing.

#### Scenario: Number entered
- **WHEN** a visitor enters "180" as the town and continues
- **THEN** the field shows "Enter the name of your city or town." and the step does not advance

#### Scenario: Valid names
- **WHEN** a visitor enters "Atlanta", "St. Paul" or "Winston-Salem"
- **THEN** the field is accepted

#### Scenario: Saved bad value from before
- **WHEN** an account saved before this change has a town with no letters
- **THEN** the account page labels the last stop with the state name alone instead of showing the number
