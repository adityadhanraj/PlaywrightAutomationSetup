# Playwright Automation Framework

A scalable, configurable, and maintainable Playwright automation framework following best practices.

## Features

- ✅ **Scalable Architecture**: Organized folder structure for easy maintenance and expansion
- ✅ **Page Object Model**: Object repository pattern for better code reusability
- ✅ **Custom Fixtures**: Reusable test fixtures for common scenarios
- ✅ **Configuration Management**: Environment-based configuration system
- ✅ **TypeScript Support**: Full TypeScript support for type safety
- ✅ **Multiple Browsers**: Pre-configured for Chromium, Firefox, and WebKit
- ✅ **Mobile Testing**: Support for mobile viewports
- ✅ **API Testing**: Built-in API testing utilities
- ✅ **Reporting**: HTML, JSON, and list reporters
- ✅ **Screenshots & Videos**: Automatic capture on test failures

## Project Structure

```
PlaywrightAutomationSetup/
├── config/
│   └── environment.config.ts    # Environment configuration
├── fixtures/
│   ├── base.fixture.ts          # Custom fixtures
│   └── index.ts                 # Fixtures exports
├── pages/
│   ├── BasePage.ts              # Base page object class
│   ├── LoginPage.ts             # Example page object
│   ├── DashboardPage.ts         # Example page object
│   └── index.ts                 # Pages exports
├── tests/
│   ├── example.spec.ts          # Example UI tests
│   └── api-example.spec.ts      # Example API tests
├── utils/
│   ├── helpers.ts               # Helper utilities
│   ├── api-helpers.ts           # API helper utilities
│   └── index.ts                 # Utils exports
├── playwright.config.ts          # Playwright configuration
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Dependencies
└── README.md                    # This file
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Configuration

### Environment Configuration

Edit `config/environment.config.ts` to configure different environments:

```typescript
const environments = {
  dev: {
    baseUrl: 'https://dev.example.com',
    // ... other config
  },
  staging: {
    baseUrl: 'https://staging.example.com',
    // ... other config
  },
  prod: {
    baseUrl: 'https://prod.example.com',
    // ... other config
  },
};
```

Set environment using:
```bash
NODE_ENV=staging npm test
```

### Environment Variables

Create a `.env` file (optional):
```
BASE_URL=https://example.com
API_URL=https://api.example.com
USERNAME=testuser
PASSWORD=testpass
```

## Usage

### Running Tests

```bash
# Run all tests
npm test

# Run tests in headed mode
npm run test:headed

# Run tests in UI mode
npm run test:ui

# Run tests in debug mode
npm run test:debug

# Run tests for specific browser
npm run test:chrome
npm run test:firefox
npm run test:webkit

# Run tagged tests
npm run test:smoke
npm run test:regression
```

### Creating Page Objects

Extend `BasePage` class to create new page objects:

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from '../pages/BasePage';

export class MyPage extends BasePage {
  readonly selectors = {
    myButton: '[data-testid="my-button"]',
    myInput: '[data-testid="my-input"]',
  };

  get myButton(): Locator {
    return this.page.locator(this.selectors.myButton);
  }

  constructor(page: Page) {
    super(page);
  }

  async clickMyButton(): Promise<void> {
    await this.click(this.myButton);
  }
}
```

### Using Fixtures

Use custom fixtures in your tests:

```typescript
import { test, expect } from '../fixtures';

test('test with authenticated page', async ({ authenticatedPage }) => {
  // authenticatedPage is already logged in
  const dashboardPage = new DashboardPage(authenticatedPage);
  await dashboardPage.verifyPageLoaded();
});
```

### Writing Tests

```typescript
import { test, expect } from '../fixtures';
import { LoginPage } from '../pages';

test('should login successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await loginPage.goto();
  await loginPage.login('username', 'password');
  
  // Assertions
  expect(page.url()).toContain('/dashboard');
});
```

### API Testing

```typescript
import { test, expect } from '../fixtures';
import { ApiHelpers } from '../utils';

test('should get users', async ({ request }) => {
  const apiHelpers = new ApiHelpers(request);
  const response = await apiHelpers.get('/api/users');
  
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body).toBeDefined();
});
```

## Best Practices

1. **Page Object Model**: Always use page objects for UI interactions
2. **Object Repository**: Store all locators in the `selectors` object
3. **Fixtures**: Use fixtures for common setup/teardown logic
4. **Test Organization**: Group related tests using `test.describe()`
5. **Test Tags**: Use tags like `@smoke`, `@regression` for test categorization
6. **Assertions**: Use Playwright's `expect` for assertions
7. **Wait Strategies**: Use explicit waits via page object methods
8. **Error Handling**: Handle errors gracefully in page objects

## Test Reports

After running tests, view the HTML report:
```bash
npm run test:report
```

Reports are generated in the `playwright-report/` directory.

## Code Generation

Use Playwright's codegen to generate test code:
```bash
npm run codegen
```

## Continuous Integration

The framework is CI-ready with:
- Retry logic for flaky tests
- Parallel execution support
- HTML and JSON reporting
- Screenshot and video capture on failures

## Extending the Framework

### Adding New Fixtures

Edit `fixtures/base.fixture.ts`:

```typescript
export const test = base.extend<CustomFixtures>({
  myCustomFixture: async ({ page }, use) => {
    // Setup
    await page.goto('/setup');
    await use(page);
    // Teardown
  },
});
```

### Adding Utilities

Add new utility functions in `utils/helpers.ts` or create new utility files.

### Adding Page Objects

Create new page objects in `pages/` directory following the existing pattern.

## Troubleshooting

- **Tests timing out**: Increase timeout in `playwright.config.ts`
- **Element not found**: Check locators and add explicit waits
- **Browser not launching**: Run `npx playwright install`
- **TypeScript errors**: Ensure all types are properly imported

## License

ISC

