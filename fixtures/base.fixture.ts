import { test as base, expect, Page, BrowserContext } from '@playwright/test';
import { config } from '../config/environment.config';

/**
 * Base fixture that extends Playwright's test with custom fixtures
 * This provides a foundation for all tests with common setup/teardown
 */

// Define custom fixture types
export type CustomFixtures = {
  authenticatedPage: Page;
  apiContext: BrowserContext;
};

// Extend base test with custom fixtures
export const test = base.extend<CustomFixtures>({
  /**
   * Authenticated page fixture
   * Provides a page that is already logged in
   */
  authenticatedPage: async ({ page, browser }, use) => {
    // Navigate to login page
    await page.goto('/login');
    
    // Perform login (customize based on your app)
    // This is a placeholder - update with your actual login logic
    await page.fill('[data-testid="username"]', config.username || '');
    await page.fill('[data-testid="password"]', config.password || '');
    await page.click('[data-testid="login-button"]');
    
    // Wait for navigation after login
    await page.waitForURL('**/dashboard', { timeout: 10000 }).catch(() => {
      // If dashboard URL doesn't match, wait for any navigation
      page.waitForLoadState('networkidle');
    });
    
    // Use the authenticated page
    await use(page);
    
    // Cleanup: logout if needed
    // await page.click('[data-testid="logout"]');
  },

  /**
   * API context fixture
   * Provides a separate browser context for API testing
   */
  apiContext: async ({ browser }, use) => {
    const context = await browser.newContext({
      baseURL: config.apiUrl || config.baseUrl,
    });
    
    await use(context);
    
    await context.close();
  },
});

// Export expect with custom matchers
export { expect };

