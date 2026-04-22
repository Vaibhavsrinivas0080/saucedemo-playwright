const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { USERS, ERROR_MESSAGES } = require('../utils/testData');

test.describe('Login Page Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('TC_LOGIN_01 - Should display the login page correctly', async ({ page }) => {
    await expect(page).toHaveTitle(/Swag Labs/);
    await expect(loginPage.loginLogo).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('TC_LOGIN_02 - Standard user can login successfully', async ({ page }) => {
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory/);
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  test('TC_LOGIN_03 - Locked out user receives appropriate error', async () => {
    await loginPage.login(USERS.locked.username, USERS.locked.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(ERROR_MESSAGES.lockedUser);
  });

  test('TC_LOGIN_04 - Login fails with invalid credentials', async () => {
    await loginPage.login('invalid_user', 'wrong_password');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(ERROR_MESSAGES.invalidCredentials);
  });

  test('TC_LOGIN_05 - Login fails with empty username', async () => {
    await loginPage.fillPassword(USERS.standard.password);
    await loginPage.clickLogin();
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(ERROR_MESSAGES.missingUsername);
  });

  test('TC_LOGIN_06 - Login fails with empty password', async () => {
    await loginPage.fillUsername(USERS.standard.username);
    await loginPage.clickLogin();
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(ERROR_MESSAGES.missingPassword);
  });

  test('TC_LOGIN_07 - Login fails with both fields empty', async () => {
    await loginPage.clickLogin();
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(ERROR_MESSAGES.missingUsername);
  });

  test('TC_LOGIN_08 - Error message can be dismissed', async () => {
    await loginPage.login('', '');
    await expect(loginPage.errorMessage).toBeVisible();
    await loginPage.dismissError();
    await expect(loginPage.errorMessage).not.toBeVisible();
  });

  test('TC_LOGIN_09 - Performance glitch user can login (with delay)', async ({ page }) => {
    await loginPage.login(USERS.performance.username, USERS.performance.password);
    await expect(page).toHaveURL(/inventory/, { timeout: 15000 });
  });

  test('TC_LOGIN_10 - User is redirected to login page after logout', async ({ page }) => {
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory/);
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.logout();
    await expect(page).toHaveURL(/saucedemo.com\/$/);
  });
});
