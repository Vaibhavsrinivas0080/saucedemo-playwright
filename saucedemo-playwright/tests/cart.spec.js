const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { USERS, PRODUCTS } = require('../utils/testData');

test.describe('Shopping Cart Tests', () => {
  let inventoryPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
  });

  test('TC_CART_01 - Cart is empty by default', async () => {
    await inventoryPage.goToCart();
    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBe(true);
  });

  test('TC_CART_02 - Added product appears in cart', async () => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.goToCart();
    const itemNames = await cartPage.getCartItemNames();
    expect(itemNames).toContain(PRODUCTS.backpack);
  });

  test('TC_CART_03 - Multiple products appear in cart', async () => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.addProductToCart(PRODUCTS.bikeLight);
    await inventoryPage.goToCart();
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(2);
  });

  test('TC_CART_04 - Product price matches in cart', async ({ page }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    const inventoryPrices = await inventoryPage.getProductPrices();
    const backpackPriceInInventory = inventoryPrices[0];
    await inventoryPage.goToCart();
    const cartPrices = await cartPage.getCartItemPrices();
    expect(cartPrices[0]).toBe(backpackPriceInInventory);
  });

  test('TC_CART_05 - Item can be removed from cart', async () => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.goToCart();
    await cartPage.removeItem(PRODUCTS.backpack);
    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBe(true);
  });

  test('TC_CART_06 - Cart quantity shows 1 per item', async () => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.goToCart();
    const quantity = await cartPage.getItemQuantity(PRODUCTS.backpack);
    expect(quantity).toBe('1');
  });

  test('TC_CART_07 - Continue shopping button returns to inventory', async ({ page }) => {
    await inventoryPage.goToCart();
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory/);
  });

  test('TC_CART_08 - Checkout button navigates to checkout step 1', async ({ page }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/checkout-step-one/);
  });

  test('TC_CART_09 - Cart page title is "Your Cart"', async () => {
    await inventoryPage.goToCart();
    const title = await cartPage.getTitle();
    expect(title).toBe('Your Cart');
  });

  test('TC_CART_10 - Cart persists after navigating away', async ({ page }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.addProductToCart(PRODUCTS.bikeLight);
    // Navigate away and back
    await inventoryPage.goToCart();
    await cartPage.continueShopping();
    await inventoryPage.goToCart();
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(2);
  });
});
