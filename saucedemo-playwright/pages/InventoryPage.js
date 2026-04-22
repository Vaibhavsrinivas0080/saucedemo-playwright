/**
 * Page Object Model for the Inventory/Products Page
 * URL: https://www.saucedemo.com/inventory.html
 */
class InventoryPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.pageTitle = page.locator('.title');
    this.inventoryList = page.locator('.inventory_list');
    this.inventoryItems = page.locator('.inventory_item');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.burgerMenu = page.locator('.bm-menu-wrap');
    this.closeMenuButton = page.locator('#react-burger-cross-btn');
    this.resetAppLink = page.locator('#reset_sidebar_link');
  }

  /**
   * Navigate to inventory page
   */
  async goto() {
    await this.page.goto('/inventory.html');
  }

  /**
   * Get all product names on the page
   * @returns {Promise<string[]>}
   */
  async getProductNames() {
    return await this.page.locator('.inventory_item_name').allInnerTexts();
  }

  /**
   * Get all product prices on the page
   * @returns {Promise<string[]>}
   */
  async getProductPrices() {
    return await this.page.locator('.inventory_item_price').allInnerTexts();
  }

  /**
   * Get the count of inventory items displayed
   * @returns {Promise<number>}
   */
  async getItemCount() {
    return await this.inventoryItems.count();
  }

  /**
   * Sort products using the dropdown
   * @param {string} sortOption - 'az' | 'za' | 'lohi' | 'hilo'
   */
  async sortProducts(sortOption) {
    await this.sortDropdown.selectOption(sortOption);
  }

  /**
   * Add a product to cart by product name
   * @param {string} productName
   */
  async addProductToCart(productName) {
    const item = this.page.locator('.inventory_item').filter({ hasText: productName });
    await item.locator('button').click();
  }

  /**
   * Remove a product from cart by product name
   * @param {string} productName
   */
  async removeProductFromCart(productName) {
    const item = this.page.locator('.inventory_item').filter({ hasText: productName });
    await item.locator('button').click();
  }

  /**
   * Get the cart badge count
   * @returns {Promise<string>}
   */
  async getCartCount() {
    return await this.cartBadge.innerText();
  }

  /**
   * Check if cart badge is visible
   * @returns {Promise<boolean>}
   */
  async isCartBadgeVisible() {
    return await this.cartBadge.isVisible();
  }

  /**
   * Navigate to the cart
   */
  async goToCart() {
    await this.cartLink.click();
  }

  /**
   * Click on a product name to open product detail
   * @param {string} productName
   */
  async openProduct(productName) {
    await this.page.locator('.inventory_item_name', { hasText: productName }).click();
  }

  /**
   * Open the hamburger menu
   */
  async openMenu() {
    await this.menuButton.click();
    await this.burgerMenu.waitFor({ state: 'visible' });
  }

  /**
   * Logout via hamburger menu
   */
  async logout() {
    await this.openMenu();
    await this.logoutLink.click();
  }

  /**
   * Reset app state via hamburger menu
   */
  async resetAppState() {
    await this.openMenu();
    await this.resetAppLink.click();
    await this.closeMenuButton.click();
  }

  /**
   * Get the page title text
   * @returns {Promise<string>}
   */
  async getTitle() {
    return await this.pageTitle.innerText();
  }
}

module.exports = { InventoryPage };
