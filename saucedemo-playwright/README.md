# 🎭 SauceDemo Playwright Automation Framework

A professional end-to-end test automation framework built with **Playwright** and **JavaScript** using the **Page Object Model (POM)** design pattern, targeting [SauceDemo](https://www.saucedemo.com).

![CI](https://github.com/YOUR_USERNAME/saucedemo-playwright/actions/workflows/playwright.yml/badge.svg)
![Playwright](https://img.shields.io/badge/Playwright-1.44.0-green)
![Node.js](https://img.shields.io/badge/Node.js-20.x-blue)

---

## 📁 Project Structure

```
saucedemo-playwright/
├── .github/
│   └── workflows/
│       └── playwright.yml       # CI/CD pipeline (GitHub Actions)
├── pages/                       # Page Object Models
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── ProductDetailPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/                       # Test suites
│   ├── login.spec.js            # Login page tests (10 cases)
│   ├── inventory.spec.js        # Product/inventory tests (13 cases)
│   ├── cart.spec.js             # Shopping cart tests (10 cases)
│   └── e2e.spec.js              # End-to-end checkout tests (9 cases)
├── utils/
│   ├── testData.js              # Centralized test data & constants
│   └── helpers.js               # Reusable helper functions
├── .env.example                 # Environment variable template
├── .gitignore
├── playwright.config.js         # Playwright configuration
├── package.json
└── README.md
```

---

## ✅ Test Coverage

| Suite | File | Test Cases |
|-------|------|-----------|
| Login | `login.spec.js` | 10 |
| Inventory | `inventory.spec.js` | 13 |
| Cart | `cart.spec.js` | 10 |
| E2E Checkout | `e2e.spec.js` | 9 |
| **Total** | | **42** |

### Key Test Scenarios

**Login Tests**
- Valid login (standard user)
- Locked out user error
- Invalid credentials error
- Empty username / password / both
- Error dismissal
- Logout flow

**Inventory Tests**
- Product count validation
- Sorting: A-Z, Z-A, Price Low→High, Price High→Low
- Add/remove single and multiple products
- Cart badge count updates
- Navigation to product detail

**Cart Tests**
- Empty cart state
- Add/remove items
- Price consistency between pages
- Cart persistence
- Navigation buttons

**E2E Tests**
- Full purchase flow (single & multiple products)
- Checkout form validation (missing fields)
- Order total calculation verification
- Cancel/Back button flows
- Cart reset after order completion

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/saucedemo-playwright.git
cd saucedemo-playwright

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install

# 4. Set up environment variables
cp .env.example .env
```

---

## ▶️ Running Tests

```bash
# Run all tests (headless)
npm test

# Run tests with browser UI visible
npm run test:headed

# Run with Playwright's interactive UI mode
npm run test:ui

# Run specific test suites
npm run test:login
npm run test:inventory
npm run test:cart
npm run test:e2e

# Debug a specific test
npm run test:debug

# View HTML report
npm run test:report
```

---

## 🌐 Cross-Browser Testing

Tests are configured to run across multiple browsers and devices:

| Browser | Device |
|---------|--------|
| Chromium | Desktop Chrome |
| Firefox | Desktop Firefox |
| WebKit | Desktop Safari |
| Chromium | Pixel 5 (Mobile) |

Run tests on all browsers:
```bash
npx playwright test
```

Run on a specific browser:
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

---

## 📊 Reports

After running tests, an HTML report is auto-generated:

```bash
npm run test:report
```

Reports include:
- ✅ Pass/Fail status per test
- 📸 Screenshots on failure
- 🎥 Videos on first retry
- 🔍 Trace viewer for debugging

---

## ⚙️ Configuration Highlights (`playwright.config.js`)

| Setting | Value |
|---------|-------|
| `fullyParallel` | `true` |
| `retries` (CI) | `2` |
| `screenshot` | `only-on-failure` |
| `video` | `on-first-retry` |
| `trace` | `on-first-retry` |
| `actionTimeout` | `10s` |
| `navigationTimeout` | `30s` |

---

## 🔁 CI/CD Pipeline

This project includes a **GitHub Actions** workflow (`.github/workflows/playwright.yml`) that:

1. Triggers on `push` and `pull_request` to `main`/`master`
2. Installs Node.js and project dependencies
3. Installs Playwright browsers
4. Runs all tests on Chromium
5. Uploads HTML report and test results as artifacts

---

## 🏗️ Design Patterns & Best Practices

- **Page Object Model (POM)** — Encapsulated page interactions, separate from test logic
- **Data-driven testing** — Centralized test data in `utils/testData.js`
- **Environment variables** — `.env` file for credentials and base URL
- **Descriptive test IDs** — TC_LOGIN_01, TC_INV_01, etc.
- **BeforeEach hooks** — Clean state before every test
- **Cross-browser support** — Chromium, Firefox, WebKit, Mobile
- **CI-ready** — GitHub Actions with artifact uploads
- **Rich reporting** — HTML reports, JUnit XML, screenshots, videos

---

## 🧪 Test Users

| User Type | Username | Password |
|-----------|----------|----------|
| Standard | `standard_user` | `secret_sauce` |
| Locked Out | `locked_out_user` | `secret_sauce` |
| Problem | `problem_user` | `secret_sauce` |
| Performance Glitch | `performance_glitch_user` | `secret_sauce` |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
