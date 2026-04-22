const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { ProductDetailPage } = require('../pages/ProductDetailPage');
const { USERS, PRODUCTS, SORT_OPTIONS } = require('../utils/testData');
const { parsePriceToFloat, isSortedAscending, isSortedDescending } = require('../utils/helpers');

test.describe('Inventory Page Tests', () => {
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    inventoryPage = new InventoryPage(page);
  });

  test('TC_INV_01 - Inventory page displays 6 products', async () => {
    const count = await inventoryPage.getItemCount();
    expect(count).toBe(6);
  });

  test('TC_INV_02 - All product names are displayed', async () => {
    const names = await inventoryPage.getProductNames();
    expect(names).toContain(PRODUCTS.backpack);
    expect(names).toContain(PRODUCTS.bikeLight);
    expect(names.length).toBe(6);
  });

  test('TC_INV_03 - All products have prices', async () => {
    const prices = await inventoryPage.getProductPrices();
    expect(prices.length).toBe(6);
    prices.forEach((price) => {
      expect(price).toMatch(/^\$\d+\.\d{2}$/);
    });
  });

  test('TC_INV_04 - Sort products by Name (A to Z)', async () => {
    await inventoryPage.sortProducts(SORT_OPTIONS.nameAZ);
    const names = await inventoryPage.getProductNames();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  test('TC_INV_05 - Sort products by Name (Z to A)', async () => {
    await inventoryPage.sortProducts(SORT_OPTIONS.nameZA);
    const names = await inventoryPage.getProductNames();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  });

  test('TC_INV_06 - Sort products by Price (Low to High)', async () => {
    await inventoryPage.sortProducts(SORT_OPTIONS.priceLowHigh);
    const prices = await inventoryPage.getProductPrices();
    const numericPrices = prices.map(parsePriceToFloat);
    expect(isSortedAscending(numericPrices)).toBe(true);
  });

  test('TC_INV_07 - Sort products by Price (High to Low)', async () => {
    await inventoryPage.sortProducts(SORT_OPTIONS.priceHighLow);
    const prices = await inventoryPage.getProductPrices();
    const numericPrices = prices.map(parsePriceToFloat);
    expect(isSortedDescending(numericPrices)).toBe(true);
  });

  test('TC_INV_08 - Add a single product to cart updates badge', async () => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    const count = await inventoryPage.getCartCount();
    expect(count).toBe('1');
  });

  test('TC_INV_09 - Add multiple products updates cart badge correctly', async () => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.addProductToCart(PRODUCTS.bikeLight);
    await inventoryPage.addProductToCart(PRODUCTS.boltShirt);
    const count = await inventoryPage.getCartCount();
    expect(count).toBe('3');
  });

  test('TC_INV_10 - Remove product from cart updates badge', async () => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.addProductToCart(PRODUCTS.bikeLight);
    await inventoryPage.removeProductFromCart(PRODUCTS.backpack);
    const count = await inventoryPage.getCartCount();
    expect(count).toBe('1');
  });

  test('TC_INV_11 - Cart badge disappears when all items removed', async () => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.removeProductFromCart(PRODUCTS.backpack);
    const isVisible = await inventoryPage.isCartBadgeVisible();
    expect(isVisible).toBe(false);
  });

  test('TC_INV_12 - Clicking product name navigates to product detail', async ({ page }) => {
    await inventoryPage.openProduct(PRODUCTS.backpack);
    const productDetailPage = new ProductDetailPage(page);
    const name = await productDetailPage.getProductName();
    expect(name).toBe(PRODUCTS.backpack);
  });

  test('TC_INV_13 - Cart icon navigates to cart page', async ({ page }) => {
    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/cart/);
  });
});
