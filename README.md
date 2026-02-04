# Cypress BDD Automation Framework - Plural Health QA Assessment

This project is a comprehensive test automation framework built with **Cypress** and **BDD (Behavior-Driven Development)** using Cucumber for testing the SauceDemo application.

## 🎯 Project Overview

This framework tests the SauceDemo application (https://www.saucedemo.com/) for three different user types:
- **standard_user** - Full access user
- **locked_out_user** - User that cannot access the application
- **problem_user** - User that experiences various application issues

## 🏗️ Framework Architecture

### Design Patterns Used
- **Page Object Model (POM)** - Organized page interactions into reusable classes
- **BDD with Cucumber** - Gherkin syntax for readable test scenarios
- **Custom Commands** - Reusable Cypress commands for common actions
- **Fixtures** - Test data management with JSON files

### Project Structure
```
cypress-automation-BDD/
├── cypress/
│   ├── e2e/
│   │   ├── features/              # BDD Feature files (Gherkin)
│   │   │   ├── standard_user.feature
│   │   │   ├── locked_out_user.feature
│   │   │   └── problem_user.feature
│   │   └── step_definitions/      # Step definition implementations
│   │       ├── standard_user_steps.js
│   │       ├── locked_out_user_steps.js
│   │       └── problem_user_steps.js
│   ├── fixtures/                  # Test data
│   │   ├── users.json
│   │   └── products.json
│   ├── support/
│   │   ├── pages/                 # Page Object Model classes
│   │   │   ├── BasePage.js
│   │   │   ├── LoginPage.js
│   │   │   ├── ProductsPage.js
│   │   │   └── CartPage.js
│   │   ├── commands.js            # Custom Cypress commands
│   │   └── e2e.js                 # Support file
│   ├── screenshots/               # Test screenshots (auto-generated)
│   └── videos/                    # Test videos (auto-generated)
├── cypress.config.js              # Cypress configuration
├── package.json                   # Dependencies and scripts
└── README.md                      # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cypress-automation-BDD
```

2. Install dependencies:
```bash
npm install
```

## 📝 Test Scenarios

### Standard User Tests
- ✅ Login successfully
- ✅ View all products
- ✅ Add products to cart
- ✅ Remove products from cart
- ✅ Sort products
- ✅ Complete shopping flow
- ✅ Logout

### Locked Out User Tests
- ✅ Cannot login (error message validation)
- ✅ Error persists on multiple attempts
- ✅ Cannot bypass with direct URL access

### Problem User Tests
- ✅ Login successfully
- ✅ Image display issues
- ✅ Cart functionality with known issues
- ✅ Sorting issues
- ✅ Product details issues
- ✅ Complete flow with known issues

## 🎮 Running Tests

### Open Cypress Test Runner (Interactive Mode)
```bash
npm run cy:open
```

### Run All Tests (Headless Mode)
```bash
npm test
# or
npm run cy:run
```

### Run Tests by Browser
```bash
# Chrome
npm run test:chrome

# Firefox
npm run test:firefox
```

### Run Tests in Headed Mode
```bash
npm run test:headed
```

### Run Tests by User Type (Using Tags)
```bash
# Standard user tests only
npm run test:standard

# Locked out user tests only
npm run test:locked

# Problem user tests only
npm run test:problem
```

### Run Specific Feature File
```bash
npx cypress run --spec "cypress/e2e/features/standard_user.feature"
```

## 🔧 Custom Commands

The framework includes several custom Cypress commands for reusability:

```javascript
// Login
cy.login('username', 'password')

// Logout
cy.logout()

// Add to cart
cy.addToCart('Product Name')

// Remove from cart
cy.removeFromCart('Product Name')

// Verify cart count
cy.verifyCartCount(2)

// Navigate to cart
cy.goToCart()

// Verify error message
cy.verifyErrorMessage('Error text')

// Clear session
cy.clearSession()
```

## 📄 Page Object Model

### BasePage
Base class with common methods used across all pages:
- `visit(url)` - Navigate to URL
- `getElement(selector)` - Get element by selector
- `click(selector)` - Click element
- `type(selector, text)` - Type text
- `verifyUrl(url)` - Verify current URL

### LoginPage
Methods for login page interactions:
- `visitLoginPage()` - Navigate to login
- `login(username, password)` - Perform login
- `verifyErrorMessage(message)` - Verify error

### ProductsPage
Methods for products page interactions:
- `addProductToCart(name)` - Add product
- `removeProductFromCart(name)` - Remove product
- `verifyCartBadgeCount(count)` - Verify cart count
- `sortProducts(option)` - Sort products
- `logout()` - Logout from app

### CartPage
Methods for cart page interactions:
- `verifyProductInCart(name)` - Verify product
- `removeProductFromCart(name)` - Remove product
- `clickCheckout()` - Proceed to checkout
- `verifyCartItemCount(count)` - Verify item count

## 📊 Test Reports

After test execution:
- **Screenshots** are saved in `cypress/screenshots/`
- **Videos** are saved in `cypress/videos/`
- Console output shows pass/fail status for each scenario

## 🔍 Best Practices Implemented

1. **Separation of Concerns** - Page objects, step definitions, and test data are separated
2. **Reusability** - Custom commands and base page for common functionality
3. **Maintainability** - Clear naming conventions and organized structure
4. **Readability** - BDD scenarios in plain English (Gherkin)
5. **Data-Driven** - Test data stored in fixtures
6. **Error Handling** - Proper assertions and error validations
7. **Documentation** - Comprehensive comments and README

## 🐛 Known Issues (Problem User)

The `problem_user` account has known issues documented in the test scenarios:
- Incorrect product images
- Cart inconsistencies
- Sorting functionality issues
- Product information display issues

These are intentional bugs in the SauceDemo application for testing purposes.

## 📚 Technologies Used

- **Cypress** (v15.9.0) - Test automation framework
- **@badeball/cypress-cucumber-preprocessor** - BDD support
- **@bahmutov/cypress-esbuild-preprocessor** - Fast bundling
- **JavaScript (ES6+)** - Programming language
- **Gherkin** - BDD syntax

## 👤 Author

Plural Health QA Assessment Submission

## 📄 License

ISC

