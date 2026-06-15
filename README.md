# Myntra UI & API Automation Testing Framework

## Project Overview

This project is an end-to-end automation framework built using **Playwright** to validate both the **UI workflows** and **backend APIs** of the Myntra e-commerce platform.

The project focuses on understanding how user interactions on the front end translate into network requests on the backend and how those APIs can be validated through automation.

The framework covers:

* UI automation scenarios
* API validation and state verification
* Cart management workflows
* Negative testing and malformed payload handling
* Concurrent request testing
* Exploratory testing and behavioral analysis

---

## Project Objectives

* Validate critical e-commerce workflows through automation.
* Map front-end actions to backend API calls.
* Verify cart state synchronization.
* Analyze API behavior in the absence of formal specifications.
* Build resilient automation capable of handling real-world application behavior.

---

## Tech Stack

| Technology | Purpose               |
| ---------- | --------------------- |
| Playwright | UI and API Automation |
| JavaScript | Test Development      |
| Node.js    | Runtime Environment   |
| npm        | Dependency Management |

---

## Features

### UI Testing

* Add item to cart validation
* Cart persistence after page refresh
* Delete item from cart validation
* Multi-tab handling
* Dynamic page navigation

### API Testing

* Search auto-suggestion validation
* Add to cart validation
* Remove from cart validation
* Cart summary verification
* Response auditing

### Negative Testing

* Invalid Product ID
* Empty Payload
* Empty Quantity
* Missing Quantity Key

### Advanced Testing

* Concurrent add-to-cart requests
* Exploratory API testing
* State synchronization validation
* Behavioral observation testing

---

## Project Structure

```text
project-root
│
├── tests
│   ├── ui
│   └── api
│
├── helpers
│   ├── uiHelpers
│   └── apiHelpers
│
├── data
│
├── reports
│
├── playwright.config.js
│
├── package.json
│
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate into the project:

```bash
cd <repository-name>
```

Install dependencies:

```bash
npm install
```

---

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run UI tests:

```bash
npx playwright test tests/ui
```

Run API tests:

```bash
npx playwright test tests/api
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

---

## Generate Reports

```bash
npx playwright show-report
```

---

## Testing Approach

The framework intentionally uses multiple product categories and application pages instead of relying on a single static product dataset. This reduces data dependency and increases confidence that the observed behavior represents the platform's overall functionality.

For several negative scenarios, formal API contracts were unavailable. Therefore, an exploratory testing approach was adopted. Initial executions focused on observing actual server behavior and establishing baseline expectations for future regression testing.

---

## Key Learnings

* Session sharing between UI and API contexts.
* Handling dynamic query parameters.
* Working with asynchronous browser contexts.
* Understanding Playwright Page objects.
* Building resilient assertions for non-deterministic systems.
* Analyzing backend behavior under malformed inputs and concurrent requests.

---

## Future Enhancements

* Card schema validation testing.
* Dedicated idempotency test suite.
* Data-driven testing.
* CI/CD integration.
* JSON schema contract testing.
* Cross-browser execution pipeline.

---

## Project Highlights

* Combined UI and API automation in a single framework.
* Implemented exploratory testing methodologies.
* Performed concurrent request analysis.
* Documented observations and behavioral baselines.
* Validated real-world e-commerce workflows.

---

## Author

**Shivani**

Built as a practical exploration of e-commerce automation, API behavior, and Playwright-based testing.
