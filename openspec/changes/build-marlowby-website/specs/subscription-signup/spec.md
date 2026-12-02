# Spec Delta

## Purpose

Lets visitors compare Marlowby's plans and complete a demo sign-up with the chosen plan carried through, without any real payment or data storage.

## ADDED Requirements

### Requirement: Three plans with prices
The Plans page and the Home plans section SHALL show three plans: The Postcard ($34/month), The Weekender ($55/month, marked "Most popular") and The Local ($85/month). Each plan SHALL show its contents and a select action.

#### Scenario: Plans visible
- **WHEN** a visitor opens the Plans page
- **THEN** all three plans show their name, monthly price, contents and a select action, and the Weekender is marked as most popular

### Requirement: Billing toggle
A two-option toggle SHALL switch the prices between paying monthly and prepaying 12 months (15% off: $29, $47, $72). The selected option SHALL be exposed to assistive technology.

#### Scenario: Switch to prepay
- **WHEN** a visitor selects "Prepay 12 months"
- **THEN** the three prices change to $29, $47 and $72, and the prepay option reports itself as pressed

### Requirement: Plan comparison table
The Plans page SHALL include a comparison table with a row per feature, a column per plan, and an accessible label for each check or cross mark.

#### Scenario: Screen reader reads a cell
- **WHEN** a screen reader reaches a check mark in the table
- **THEN** it announces "Included" or "Not included"

### Requirement: Plan preselection
Selecting a plan SHALL open Sign up with that plan and billing choice in the URL (`signup.html?plan=weekender&billing=annual`), and Sign up SHALL preselect them.

#### Scenario: Weekender chosen
- **WHEN** a visitor selects the Weekender while prepay is on
- **THEN** Sign up opens with Weekender and prepay already selected

#### Scenario: Unknown plan in URL
- **WHEN** Sign up opens with `?plan=xyz`
- **THEN** no plan is preselected and the plan step asks the visitor to choose

### Requirement: Multi-step sign-up
Sign up SHALL go through four steps in order: plan, delivery details, gift or self, and review. A progress indicator SHALL name the current step, and a running order summary SHALL show the plan and price.

#### Scenario: Progress through steps
- **WHEN** a visitor completes the plan step and continues
- **THEN** the delivery step shows, the progress indicator marks step 2 of 4, and the summary keeps the chosen plan and price

### Requirement: Step validation
A step SHALL NOT advance while a required field is empty or invalid. Each error SHALL appear under its own field, name the problem, and receive focus on the first invalid field.

#### Scenario: Missing ZIP code
- **WHEN** a visitor continues from delivery with the ZIP field empty
- **THEN** the step stays, an error appears under ZIP, and focus moves to the ZIP field

### Requirement: Demo confirmation
Submitting the review step SHALL show a confirmation page with the plan, billing and first box city. It SHALL state that this is a demo and that no payment was taken or data stored. The form SHALL NOT ask for card numbers.

#### Scenario: Submit review
- **WHEN** a visitor submits the review step
- **THEN** a confirmation shows the plan and first city and says nothing was charged or saved
