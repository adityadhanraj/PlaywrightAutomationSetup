import { test, expect } from '../fixtures';
import { LoginPage, DashboardPage } from '../pages';

/**
 * Example test file demonstrating framework usage
 * This shows how to use fixtures, page objects, and best practices
 */

test.describe('Example Test Suite', () => {

  test('should navigate to google.com', async ({ page }) => {
    // Navigate to Google
    await page.goto('https://www.google.com');
    
    // Verify page loaded correctly
    await expect(page).toHaveTitle(/Google/i);
    
    // Verify search box is visible
    const searchBox = page.locator('textarea[name="q"], input[name="q"]');
    await expect(searchBox).toBeVisible();
    
    // Verify URL contains google.com
    expect(page.url()).toContain('google.com');
  });
});

