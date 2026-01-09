import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Dashboard Page Object Model
 * Example implementation of a page object
 */
export class DashboardPage extends BasePage {
  // Locators using object repository pattern
  readonly selectors = {
    welcomeMessage: '[data-testid="welcome-message"]',
    userMenu: '[data-testid="user-menu"]',
    logoutButton: '[data-testid="logout-button"]',
    navigationMenu: '[data-testid="navigation-menu"]',
    searchInput: '[data-testid="search-input"]',
    notificationsIcon: '[data-testid="notifications-icon"]',
  };

  // Locator getters
  get welcomeMessage(): Locator {
    return this.page.locator(this.selectors.welcomeMessage);
  }

  get userMenu(): Locator {
    return this.page.locator(this.selectors.userMenu);
  }

  get logoutButton(): Locator {
    return this.page.locator(this.selectors.logoutButton);
  }

  get navigationMenu(): Locator {
    return this.page.locator(this.selectors.navigationMenu);
  }

  get searchInput(): Locator {
    return this.page.locator(this.selectors.searchInput);
  }

  get notificationsIcon(): Locator {
    return this.page.locator(this.selectors.notificationsIcon);
  }

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to dashboard
   */
  async goto(): Promise<void> {
    await super.goto('/dashboard');
    await this.waitForPageLoad();
  }

  /**
   * Perform logout
   */
  async logout(): Promise<void> {
    await this.click(this.userMenu);
    await this.click(this.logoutButton);
    await this.waitForNavigation();
  }

  /**
   * Search for content
   */
  async search(query: string): Promise<void> {
    await this.fill(this.searchInput, query);
    await this.pressKey(this.searchInput, 'Enter');
    await this.waitForPageLoad();
  }

  /**
   * Get welcome message text
   */
  async getWelcomeMessage(): Promise<string> {
    return await this.getText(this.welcomeMessage);
  }

  /**
   * Verify dashboard is loaded
   */
  async verifyPageLoaded(): Promise<void> {
    await this.waitForVisible(this.welcomeMessage);
    await this.waitForVisible(this.navigationMenu);
  }

  /**
   * Click on navigation menu item
   */
  async clickNavigationItem(itemName: string): Promise<void> {
    const item = this.navigationMenu.locator(`text=${itemName}`);
    await this.click(item);
    await this.waitForNavigation();
  }
}

