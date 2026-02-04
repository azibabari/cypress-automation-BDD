# Plural Health QA Assessment - Project Summary

## 📌 Project Information

**Project Name**: Cypress BDD Automation Framework  
**Target Application**: https://www.saucedemo.com/  
**Framework**: Cypress with Cucumber BDD  
**Design Pattern**: Page Object Model (POM)  
**Language**: JavaScript (ES6+)

---

## ✅ Requirements Fulfilled

### ✔️ Framework: Cypress with BDD
- ✅ Cypress v15.9.0 installed and configured
- ✅ @badeball/cypress-cucumber-preprocessor integrated
- ✅ Gherkin syntax used for all test scenarios
- ✅ Feature files organized by user type

### ✔️ Target Application
- ✅ All tests target https://www.saucedemo.com/
- ✅ Base URL configured in cypress.config.js
- ✅ All user credentials properly configured

### ✔️ User Types Covered
- ✅ **standard_user** - 8 comprehensive test scenarios
- ✅ **locked_out_user** - 4 negative test scenarios
- ✅ **problem_user** - 9 test scenarios with known issues

### ✔️ Technical Implementation
- ✅ BDD with Cucumber/Gherkin syntax
- ✅ Custom Cypress commands created
- ✅ Code is modular and reusable
- ✅ Page Object Model implemented
- ✅ Best practices and design patterns followed

---

## 📁 Project Structure

```
cypress-automation-BDD/
├── .github/
│   └── workflows/
│       └── cypress-tests.yml          # CI/CD pipeline
├── cypress/
│   ├── e2e/
│   │   ├── features/                  # BDD Feature files
│   │   │   ├── standard_user.feature
│   │   │   ├── locked_out_user.feature
│   │   │   └── problem_user.feature
│   │   └── step_definitions/          # Step implementations
│   │       ├── standard_user_steps.js
│   │       ├── locked_out_user_steps.js
│   │       └── problem_user_steps.js
│   ├── fixtures/                      # Test data
│   │   ├── users.json
│   │   └── products.json
│   ├── support/
│   │   ├── pages/                     # Page Object Model
│   │   │   ├── BasePage.js
│   │   │   ├── LoginPage.js
│   │   │   ├── ProductsPage.js
│   │   │   └── CartPage.js
│   │   ├── commands.js                # Custom commands
│   │   ├── e2e.js                     # Support file
│   │   └── index.d.ts                 # TypeScript definitions
│   ├── screenshots/                   # Auto-generated
│   └── videos/                        # Auto-generated
├── cypress.config.js                  # Cypress configuration
├── package.json                       # Dependencies & scripts
├── .gitignore                         # Git ignore rules
├── README.md                          # Main documentation
├── QUICK_START.md                     # Quick start guide
├── TROUBLESHOOTING.md                 # Troubleshooting guide
├── TEST_SCENARIOS.md                  # Detailed test scenarios
└── PROJECT_SUMMARY.md                 # This file
```

---

## 🎯 Test Coverage

### Standard User (8 Scenarios)
1. ✅ Login successfully
2. ✅ View all products
3. ✅ Add products to cart
4. ✅ Remove products from cart
5. ✅ Add multiple products and checkout
6. ✅ Sort products by price
7. ✅ Logout successfully
8. ✅ Complete shopping flow (E2E)

### Locked Out User (4 Scenarios)
1. ✅ Cannot login (error validation)
2. ✅ Appropriate error message displayed
3. ✅ Error persists on multiple attempts
4. ✅ Cannot bypass with direct URL

### Problem User (9 Scenarios)
1. ✅ Login successfully
2. ✅ Image display issues documented
3. ✅ Add products despite issues
4. ✅ Remove items issues documented
5. ✅ Sorting issues documented
6. ✅ View product details
7. ✅ Add multiple products
8. ✅ Logout successfully
9. ✅ Complete flow with known issues

**Total Scenarios**: 21

---

## 🛠️ Technologies & Tools

| Technology | Version | Purpose |
|------------|---------|---------|
| Cypress | 15.9.0 | Test automation framework |
| @badeball/cypress-cucumber-preprocessor | 23.2.1 | BDD/Cucumber support |
| @bahmutov/cypress-esbuild-preprocessor | 2.2.8 | Fast bundling |
| Node.js | 20.x | Runtime environment |
| JavaScript | ES6+ | Programming language |
| Gherkin | - | BDD syntax |

---

## 🎨 Design Patterns & Best Practices

### 1. Page Object Model (POM)
- **BasePage**: Common methods for all pages
- **LoginPage**: Login-specific methods
- **ProductsPage**: Product browsing and cart operations
- **CartPage**: Shopping cart operations

### 2. Custom Commands
- `cy.login()` - Simplified login
- `cy.logout()` - Simplified logout
- `cy.addToCart()` - Add product to cart
- `cy.removeFromCart()` - Remove product from cart
- `cy.verifyCartCount()` - Verify cart badge
- `cy.goToCart()` - Navigate to cart
- `cy.verifyErrorMessage()` - Verify error messages
- `cy.clearSession()` - Clear session data

### 3. BDD with Cucumber
- Feature files in Gherkin syntax
- Reusable step definitions
- Tagged scenarios for selective execution
- Data-driven testing with fixtures

### 4. Code Organization
- Separation of concerns
- DRY (Don't Repeat Yourself) principle
- Single Responsibility Principle
- Modular and maintainable code

---

## 🚀 Quick Commands

```bash
# Open Cypress Test Runner
npm run cy:open

# Run all tests
npm test

# Run by user type
npm run test:standard
npm run test:locked
npm run test:problem

# Run by browser
npm run test:chrome
npm run test:firefox
```

---

## 📊 Test Execution Options

### Interactive Mode (Development)
```bash
npm run cy:open
```
- Visual test runner
- Step-by-step execution
- Real-time debugging
- Browser DevTools access

### Headless Mode (CI/CD)
```bash
npm run cy:run
```
- Fast execution
- Video recording
- Screenshot on failure
- Suitable for automation

---

## 📈 Reporting & Artifacts

### Automatic Artifacts
- **Screenshots**: Captured on test failures
- **Videos**: Recorded for all test runs
- **Console Logs**: Detailed execution logs

### Locations
- Screenshots: `cypress/screenshots/`
- Videos: `cypress/videos/`

---

## 🔄 CI/CD Integration

GitHub Actions workflow included:
- Runs on push/PR to main branches
- Tests across multiple browsers (Chrome, Firefox)
- Parallel execution by user type
- Automatic artifact upload
- Configurable retention period

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| README.md | Main documentation and overview |
| QUICK_START.md | Getting started guide |
| TROUBLESHOOTING.md | Common issues and solutions |
| TEST_SCENARIOS.md | Detailed test scenario documentation |
| PROJECT_SUMMARY.md | This summary document |

---

## 🎓 Key Features

1. **Comprehensive Test Coverage** - 21 scenarios covering all user types
2. **Maintainable Code** - POM pattern for easy updates
3. **Reusable Components** - Custom commands and base classes
4. **Clear Documentation** - Multiple guides for different needs
5. **CI/CD Ready** - GitHub Actions workflow included
6. **Best Practices** - Industry-standard patterns and practices
7. **Flexible Execution** - Multiple ways to run tests
8. **Detailed Reporting** - Screenshots, videos, and logs

---

## 🏆 Assessment Criteria Met

✅ **Framework**: Cypress with BDD (Cucumber/Gherkin)  
✅ **Target Application**: https://www.saucedemo.com/  
✅ **User Types**: standard_user, locked_out_user, problem_user  
✅ **Custom Commands**: Multiple reusable commands created  
✅ **Modular Code**: POM pattern with organized structure  
✅ **Best Practices**: Industry-standard patterns followed  
✅ **Design Patterns**: POM, Command Pattern, DRY principle  

---

## 📞 Next Steps

1. **Fix Cypress Permissions** (if needed):
   ```bash
   sudo chown -R $(whoami) ~/Library/Caches/Cypress
   npx cypress verify
   ```

2. **Run Tests**:
   ```bash
   npm run cy:open  # Interactive mode
   # or
   npm test         # Headless mode
   ```

3. **Review Results**:
   - Check console output
   - Review screenshots/videos
   - Analyze test reports

4. **Customize** (optional):
   - Add more scenarios
   - Extend page objects
   - Create additional custom commands

---

## ✨ Highlights

- **21 comprehensive test scenarios**
- **4 Page Object classes** with inheritance
- **8 custom Cypress commands**
- **3 feature files** organized by user type
- **3 step definition files** (one per user type)
- **100% BDD coverage** with Gherkin syntax
- **CI/CD ready** with GitHub Actions
- **Extensive documentation** for easy onboarding

---

**Project Status**: ✅ Complete and Ready for Execution

**Estimated Setup Time**: 5 minutes  
**Estimated Test Execution Time**: 3-5 minutes (all scenarios)

---

*Built with ❤️ for Plural Health QA Assessment*

