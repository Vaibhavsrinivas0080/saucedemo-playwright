/**
 * Page Object Model for the Login Page
 * URL: https://www.saucedemo.com/
 */
class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.errorButton = page.locator('.error-button');
    this.loginLogo = page.locator('.login_logo');
  }

  /**
   * Navigate to the login page
   */
  async goto() {
    await this.page.goto('/');
  }

  /**
   * Perform login with given credentials
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Get the error message text
   * @returns {Promise<string>}
   */
  async getErrorMessage() {
    return await this.errorMessage.innerText();
  }

  /**
   * Dismiss the error message
   */
  async dismissError() {
    await this.errorButton.click();
  }

  /**
   * Check if the login page is displayed
   * @returns {Promise<boolean>}
   */
  async isDisplayed() {
    return await this.loginLogo.isVisible();
  }

  /**
   * Fill only the username field
   * @param {string} username
   */
  async fillUsername(username) {
    await this.usernameInput.fill(username);
  }

  /**
   * Fill only the password field
   * @param {string} password
   */
  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  /**
   * Click the login button
   */
  async clickLogin() {
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
