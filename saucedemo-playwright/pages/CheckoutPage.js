/**
 * Page Object Model for the Checkout Pages
 * Step 1: /checkout-step-one.html
 * Step 2: /checkout-step-two.html
 * Complete: /checkout-complete.html
 */
class CheckoutPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Step 1 - Locators
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');

    // Step 2 - Locators
    this.summaryItems = page.locator('.cart_item');
    this.itemTotal = page.locator('.summary_subtotal_label');
    this.taxLabel = page.locator('.summary_tax_label');
    this.totalLabel = page.locator('.summary_total_label');
    this.finishButton = page.locator('[data-test="finish"]');
    this.backButton = page.locator('[data-test="back"]');

    // Complete - Locators
    this.completeHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
    this.ponyExpressImage = page.locator('.pony_express');
  }

  /**
   * Fill checkout form with personal info
   * @param {string} firstName
   * @param {string} lastName
   * @param {string} postalCode
   */
  async fillCheckoutInfo(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  /**
   * Click continue button on step 1
   */
  async clickContinue() {
    await this.continueButton.click();
  }

  /**
   * Click cancel button
   */
  async clickCancel() {
    await this.cancelButton.click();
  }

  /**
   * Get error message text
   * @returns {Promise<string>}
   */
  async getErrorMessage() {
    return await this.errorMessage.innerText();
  }

  /**
   * Complete checkout step 1 - fills info and clicks continue
   * @param {Object} info
   * @param {string} info.firstName
   * @param {string} info.lastName
   * @param {string} info.postalCode
   */
  async completeStepOne({ firstName, lastName, postalCode }) {
    await this.fillCheckoutInfo(firstName, lastName, postalCode);
    await this.clickContinue();
  }

  /**
   * Get the item total from the summary
   * @returns {Promise<string>}
   */
  async getItemTotal() {
    return await this.itemTotal.innerText();
  }

  /**
   * Get the tax amount from the summary
   * @returns {Promise<string>}
   */
  async getTax() {
    return await this.taxLabel.innerText();
  }

  /**
   * Get the grand total from the summary
   * @returns {Promise<string>}
   */
  async getTotal() {
    return await this.totalLabel.innerText();
  }

  /**
   * Finish the checkout (step 2)
   */
  async clickFinish() {
    await this.finishButton.click();
  }

  /**
   * Get the order completion header message
   * @returns {Promise<string>}
   */
  async getCompleteHeader() {
    return await this.completeHeader.innerText();
  }

  /**
   * Get the order completion body text
   * @returns {Promise<string>}
   */
  async getCompleteText() {
    return await this.completeText.innerText();
  }

  /**
   * Click Back Home on completion page
   */
  async clickBackHome() {
    await this.backHomeButton.click();
  }

  /**
   * Check if the completion image is visible
   * @returns {Promise<boolean>}
   */
  async isCompletionImageVisible() {
    return await this.ponyExpressImage.isVisible();
  }

  /**
   * Get the number of items in the order summary
   * @returns {Promise<number>}
   */
  async getSummaryItemCount() {
    return await this.summaryItems.count();
  }
}

module.exports = { CheckoutPage };
