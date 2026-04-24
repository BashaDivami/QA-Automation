# SauceDemo Playwright Automation

## Prerequisites
- Node.js (v16 or later)
- npm

## Setup
1. Install dependencies:
   ```sh
   npm install
   ```
2. Install Playwright browsers:
   ```sh
   npx playwright install
   ```

## Running Tests
To run all test scripts:
```sh
npx playwright test AUTOMATION/test-scripts/
```

## Folder Structure
- `AUTOMATION/pages/` - Page objects for each UI page
- `AUTOMATION/elements/` - Atomic UI elements
- `AUTOMATION/components/` - Reusable UI components
- `AUTOMATION/test-scripts/` - Test cases (tc-XXX.spec.ts)
- `AUTOMATION/utils/` - Common functions, environment, and test data

## Environment
- The base URL is set in `AUTOMATION/.env` and loaded via `AUTOMATION/utils/env.ts`.

## Notes
- All selectors and flows are based on https://www.saucedemo.com/
- If you add new test scripts, place them in `AUTOMATION/test-scripts/`.
- For any issues, ensure dependencies and browsers are installed as above.
