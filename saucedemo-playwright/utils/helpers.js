/**
 * Helper utilities for the Playwright test framework
 */

/**
 * Generates a random integer between min and max (inclusive)
 */
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Waits for a given number of milliseconds
 */
async function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Formats currency value to string with $ prefix
 */
function formatCurrency(value) {
  return `$${parseFloat(value).toFixed(2)}`;
}

/**
 * Strips the currency symbol from a price string and returns a float
 */
function parsePriceToFloat(priceStr) {
  return parseFloat(priceStr.replace('$', ''));
}

/**
 * Checks if an array is sorted in ascending order
 */
function isSortedAscending(arr) {
  return arr.every((val, i) => i === 0 || arr[i - 1] <= val);
}

/**
 * Checks if an array is sorted in descending order
 */
function isSortedDescending(arr) {
  return arr.every((val, i) => i === 0 || arr[i - 1] >= val);
}

module.exports = {
  getRandomInt,
  wait,
  formatCurrency,
  parsePriceToFloat,
  isSortedAscending,
  isSortedDescending,
};
