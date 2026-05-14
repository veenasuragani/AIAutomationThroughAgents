# Playwright Automation Project

A comprehensive Playwright framework for browser automation and end-to-end testing.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Project Structure

```
├── tests/                 # Test files
│   └── example.spec.ts   # Example test suite
├── playwright.config.ts   # Playwright configuration
├── tsconfig.json         # TypeScript configuration
├── package.json          # Project dependencies
└── README.md             # This file
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in UI mode (interactive)
```bash
npm run test:ui
```

### Run tests in headed mode (visible browser)
```bash
npm run test:headed
```

### Debug tests
```bash
npm run test:debug
```

### View test report
```bash
npm run test:report
```

## Configuration

The Playwright configuration is defined in `playwright.config.ts`. Key settings:

- **testDir**: Directory containing test files
- **projects**: Browser configurations (Chromium, Firefox, WebKit, mobile)
- **use**: Browser context options
- **reporter**: HTML report generation
- **retries**: Number of retries for failed tests

## Writing Tests

Create test files in the `tests/` directory with the `.spec.ts` extension:

```typescript
import { test, expect } from '@playwright/test';

test('my test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle('Example Domain');
});
```

## Tips

- Use `page.goto()` to navigate to URLs
- Use `page.locator()` to find elements
- Use `expect()` for assertions
- Tests run in parallel by default
- Check `playwright-report/index.html` for detailed test results

## Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)
