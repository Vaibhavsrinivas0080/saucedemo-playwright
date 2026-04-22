/**
 * Page Object Model for the Product Detail Page
 * URL: https://www.saucedemo.com/inventory-item.html
 */
class ProductDetailPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.productName = page.locator('[data-test="inventory-item-name"]');
    this.productDescription = page.locator('[data-test="inventory-item-desc"]');
    this.productPrice = page.locator('[data-test="inventory-item-price"]');
    this.productImage = page.locator('.inventory_details_img');
    this.addToCartButton = page.locator('[data-test^="add-to-cart"]');
    this.removeButton = page.locator('[data-test^="remove"]');
    this.backButton = page.locator('[data-test="back-to-products"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  /**
   * Get the product name
   * @returns {Promise<string>}
   */
  async getProductName() {
    return await this.productName.innerText();
  }

  /**
   * Get the product description
   * @returns {Promise<string>}
   */
  async getProductDescription() {
    return await this.productDescription.innerText();
  }

  /**
   * Get the product price
   * @returns {Promise<string>}
   */
  async getProductPrice() {
    return await this.productPrice.innerText();
  }

  /**
   * Add the product to cart
   */
  async addToCart() {
    await this.addToCartButton.click();
  }

  /**
   * Remove the product from cart
   */
  async removeFromCart() {
    await this.removeButton.click();
  }

  /**
   * Go back to the products list
   */
  async goBack() {
    await this.backButton.click();
  }

  /**
   * Check if product image is visible
   * @returns {Promise<boolean>}
   */
  async isImageVisible() {
    return await this.productImage.isVisible();
  }

  /**
   * Check if remove button is visible (product is in cart)
   * @returns {Promise<boolean>}
   */
  async isInCart() {
    return await this.removeButton.isVisible();
  }

  /**
   * Get cart count from badge
   * @returns {Promise<string>}
   */
  async getCartCount() {
    return await this.cartBadge.innerText();
  }
}

module.exports = { ProductDetailPage };
