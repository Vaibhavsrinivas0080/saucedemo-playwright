const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { USERS, PRODUCTS, CHECKOUT_INFO, ERROR_MESSAGES } = require('../utils/testData');

test.describe('End-to-End Checkout Tests', () => {
  let loginPage;
  let inventoryPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
  });

  test('TC_E2E_01 - Complete purchase with a single product', async ({ page }) => {
    // Add product
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.goToCart();

    // Verify cart
    const cartItems = await cartPage.getCartItemNames();
    expect(cartItems).toContain(PRODUCTS.backpack);

    // Proceed to checkout step 1
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/checkout-step-one/);

    // Fill info and continue
    await checkoutPage.completeStepOne(CHECKOUT_INFO.valid);
    await expect(page).toHaveURL(/checkout-step-two/);

    // Verify order summary
    const summaryCount = await checkoutPage.getSummaryItemCount();
    expect(summaryCount).toBe(1);

    // Finish order
    await checkoutPage.clickFinish();
    await expect(page).toHaveURL(/checkout-complete/);

    // Verify completion
    const header = await checkoutPage.getCompleteHeader();
    expect(header).toContain('Thank you for your order');
    const isImageVisible = await checkoutPage.isCompletionImageVisible();
    expect(isImageVisible).toBe(true);
  });

  test('TC_E2E_02 - Complete purchase with multiple products', async ({ page }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.addProductToCart(PRODUCTS.bikeLight);
    await inventoryPage.addProductToCart(PRODUCTS.boltShirt);
    await inventoryPage.goToCart();

    expect(await cartPage.getCartItemCount()).toBe(3);

    await cartPage.proceedToCheckout();
    await checkoutPage.completeStepOne(CHECKOUT_INFO.valid);

    const summaryCount = await checkoutPage.getSummaryItemCount();
    expect(summaryCount).toBe(3);

    await checkoutPage.clickFinish();
    const header = await checkoutPage.getCompleteHeader();
    expect(header).toContain('Thank you for your order');
  });

  test('TC_E2E_03 - Checkout blocked without first name', async ({ page }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCheckoutInfo('', CHECKOUT_INFO.valid.lastName, CHECKOUT_INFO.valid.postalCode);
    await checkoutPage.clickContinue();

    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain(ERROR_MESSAGES.checkoutFirstName);
  });

  test('TC_E2E_04 - Checkout blocked without last name', async ({ page }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCheckoutInfo(CHECKOUT_INFO.valid.firstName, '', CHECKOUT_INFO.valid.postalCode);
    await checkoutPage.clickContinue();

    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain(ERROR_MESSAGES.checkoutLastName);
  });

  test('TC_E2E_05 - Checkout blocked without postal code', async ({ page }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCheckoutInfo(CHECKOUT_INFO.valid.firstName, CHECKOUT_INFO.valid.lastName, '');
    await checkoutPage.clickContinue();

    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain(ERROR_MESSAGES.checkoutPostalCode);
  });

  test('TC_E2E_06 - Order summary shows correct total calculation', async ({ page }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.completeStepOne(CHECKOUT_INFO.valid);

    const itemTotalText = await checkoutPage.getItemTotal();
    const taxText = await checkoutPage.getTax();
    const totalText = await checkoutPage.getTotal();

    const itemTotal = parseFloat(itemTotalText.replace('Item total: $', ''));
    const tax = parseFloat(taxText.replace('Tax: $', ''));
    const total = parseFloat(totalText.replace('Total: $', ''));

    expect(total).toBeCloseTo(itemTotal + tax, 2);
  });

  test('TC_E2E_07 - Cancel checkout returns to cart', async ({ page }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.clickCancel();
    await expect(page).toHaveURL(/cart/);
  });

  test('TC_E2E_08 - Back home button returns to inventory after order', async ({ page }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.completeStepOne(CHECKOUT_INFO.valid);
    await checkoutPage.clickFinish();
    await checkoutPage.clickBackHome();
    await expect(page).toHaveURL(/inventory/);
  });

  test('TC_E2E_09 - Cart resets after completing an order', async ({ page }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.completeStepOne(CHECKOUT_INFO.valid);
    await checkoutPage.clickFinish();
    await checkoutPage.clickBackHome();

    const isCartBadgeVisible = await inventoryPage.isCartBadgeVisible();
    expect(isCartBadgeVisible).toBe(false);
  });
});
