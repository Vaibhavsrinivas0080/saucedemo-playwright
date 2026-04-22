/**
 * Page Object Model for the Shopping Cart Page
 * URL: https://www.saucedemo.com/cart.html
 */
class CartPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.cartList = page.locator('.cart_list');
  }

  /**
   * Navigate directly to cart page
   */
  async goto() {
    await this.page.goto('/cart.html');
  }

  /**
   * Get all item names in the cart
   * @returns {Promise<string[]>}
   */
  async getCartItemNames() {
    return await this.page.locator('.inventory_item_name').allInnerTexts();
  }

  /**
   * Get all item prices in the cart
   * @returns {Promise<string[]>}
   */
  async getCartItemPrices() {
    return await this.page.locator('.inventory_item_price').allInnerTexts();
  }

  /**
   * Get the count of items in the cart
   * @returns {Promise<number>}
   */
  async getCartItemCount() {
    return await this.cartItems.count();
  }

  /**
   * Remove an item from the cart by name
   * @param {string} productName
   */
  async removeItem(productName) {
    const item = this.page.locator('.cart_item').filter({ hasText: productName });
    await item.locator('button').click();
  }

  /**
   * Proceed to checkout
   */
  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  /**
   * Continue shopping (go back to inventory)
   */
  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  /**
   * Check if the cart is empty
   * @returns {Promise<boolean>}
   */
  async isCartEmpty() {
    const count = await this.cartItems.count();
    return count === 0;
  }

  /**
   * Get the quantity of a specific cart item
   * @param {string} productName
   * @returns {Promise<string>}
   */
  async getItemQuantity(productName) {
    const item = this.page.locator('.cart_item').filter({ hasText: productName });
    return await item.locator('.cart_quantity').innerText();
  }

  /**
   * Get the page title
   * @returns {Promise<string>}
   */
  async getTitle() {
    return await this.pageTitle.innerText();
  }
}

module.exports = { CartPage };
