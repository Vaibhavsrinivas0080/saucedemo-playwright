require('dotenv').config();

const USERS = {
  standard: {
    username: process.env.STANDARD_USER || 'standard_user',
    password: process.env.PASSWORD || 'secret_sauce',
  },
  locked: {
    username: process.env.LOCKED_USER || 'locked_out_user',
    password: process.env.PASSWORD || 'secret_sauce',
  },
  problem: {
    username: process.env.PROBLEM_USER || 'problem_user',
    password: process.env.PASSWORD || 'secret_sauce',
  },
  performance: {
    username: process.env.PERFORMANCE_USER || 'performance_glitch_user',
    password: process.env.PASSWORD || 'secret_sauce',
  },
};

const CHECKOUT_INFO = {
  valid: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '10001',
  },
  invalid: {
    firstName: '',
    lastName: '',
    postalCode: '',
  },
};

const PRODUCTS = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltShirt: 'Sauce Labs Bolt T-Shirt',
  fleeceJacket: 'Sauce Labs Fleece Jacket',
  onesie: 'Sauce Labs Onesie',
  redShirt: 'Test.allTheThings() T-Shirt (Red)',
};

const SORT_OPTIONS = {
  nameAZ: 'az',
  nameZA: 'za',
  priceLowHigh: 'lohi',
  priceHighLow: 'hilo',
};

const ERROR_MESSAGES = {
  lockedUser: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
  missingUsername: 'Epic sadface: Username is required',
  missingPassword: 'Epic sadface: Password is required',
  checkoutFirstName: 'Error: First Name is required',
  checkoutLastName: 'Error: Last Name is required',
  checkoutPostalCode: 'Error: Postal Code is required',
};

module.exports = {
  USERS,
  CHECKOUT_INFO,
  PRODUCTS,
  SORT_OPTIONS,
  ERROR_MESSAGES,
};
