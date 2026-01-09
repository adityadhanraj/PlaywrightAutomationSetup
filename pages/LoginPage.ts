import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Login Page Object Model
 * Example implementation of a page object
 */
export class LoginPage extends BasePage {
  // Locators using object repository pattern
  readonly selectors = {
    usernameInput: '[data-testid="username"]',
    passwordInput: '[data-testid="password"]',
    loginButton: '[data-testid="login-button"]',
    errorMessage: '[data-testid="error-message"]',
    forgotPasswordLink: 'a[href*="forgot-password"]',
    rememberMeCheckbox: '[data-testid="remember-me"]',
  };

  // Locator getters
  get usernameInput(): Locator {
    return this.page.locator(this.selectors.usernameInput);
  }

  get passwordInput(): Locator {
    return this.page.locator(this.selectors.passwordInput);
  }

  get loginButton(): Locator {
    return this.page.locator(this.selectors.loginButton);
  }

  get errorMessage(): Locator {
    return this.page.locator(this.selectors.errorMessage);
  }

  get forgotPasswordLink(): Locator {
    return this.page.locator(this.selectors.forgotPasswordLink);
  }

  get rememberMeCheckbox(): Locator {
    return this.page.locator(this.selectors.rememberMeCheckbox);
  }

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to login page
   */
  async goto(): Promise<void> {
    await super.goto('/login');
    await this.waitForPageLoad();
  }

  /**
   * Perform login action
   */
  async login(username: string, password: string, rememberMe: boolean = false): Promise<void> {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    
    if (rememberMe) {
      await this.check(this.rememberMeCheckbox);
    }
    
    await this.click(this.loginButton);
    await this.waitForNavigation();
  }

  /**
   * Check if error message is displayed
   */
  async isErrorMessageVisible(): Promise<boolean> {
    return await this.isVisible(this.errorMessage);
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    return await this.getText(this.errorMessage);
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword(): Promise<void> {
    await this.click(this.forgotPasswordLink);
    await this.waitForNavigation();
  }

  /**
   * Verify login page is loaded
   */
  async verifyPageLoaded(): Promise<void> {
    await this.waitForVisible(this.usernameInput);
    await this.waitForVisible(this.passwordInput);
    await this.waitForVisible(this.loginButton);
  }
}

