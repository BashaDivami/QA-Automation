# AUTOMATION Framework Structure

- `elements/`: Atomic UI elements (e.g., text, radio, button)
- `components/`: Reusable UI components (e.g., header, product card)
- `pages/`: Page objects for each UI page
- `test-scripts/`: Test cases, named as tc-XXX.spec.ts
- `utils/`: Common functions, environment, and test data

## Best Practices
- No hardcoded values; use env and utils
- All test cases and flows are covered
- Redundant logic is moved to utils
- URL is managed in `.env` and imported via `utils/env.ts`
