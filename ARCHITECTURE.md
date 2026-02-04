# Framework Architecture

## Overview
This document describes the architecture and design of the Cypress BDD automation framework.

---

## 🏗️ Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    Cypress BDD Framework                     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ├── Feature Files (Gherkin)
                              │   ├── standard_user.feature
                              │   ├── locked_out_user.feature
                              │   └── problem_user.feature
                              │
                              ├── Step Definitions (Glue Code)
                              │   ├── standard_user_steps.js
                              │   ├── locked_out_user_steps.js
                              │   └── problem_user_steps.js
                              │
                              ├── Page Objects (POM)
                              │   ├── BasePage.js
                              │   ├── LoginPage.js
                              │   ├── ProductsPage.js
                              │   └── CartPage.js
                              │
                              ├── Custom Commands
                              │   └── commands.js
                              │
                              └── Test Data (Fixtures)
                                  ├── users.json
                                  └── products.json
```

---

## 📊 Layer Architecture

### Layer 1: Feature Files (BDD Layer)
**Location**: `cypress/e2e/features/`  
**Purpose**: Define test scenarios in business-readable language  
**Technology**: Gherkin syntax  

```gherkin
Feature: Standard User Functionality
  Scenario: Login successfully
    Given I am on the SauceDemo login page
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be redirected to the products page
```

**Characteristics**:
- Written in plain English
- Business stakeholder readable
- No technical implementation details
- Tagged for selective execution

---

### Layer 2: Step Definitions (Glue Layer)
**Location**: `cypress/e2e/step_definitions/`  
**Purpose**: Connect Gherkin steps to actual code implementation  
**Technology**: JavaScript with Cucumber preprocessor  

**File Organization**:
```
step_definitions/
├── standard_user_steps.js      # 140 lines - Standard user scenarios
├── locked_out_user_steps.js    # 60 lines - Locked user scenarios
└── problem_user_steps.js       # 140 lines - Problem user scenarios
```

**Example**:
```javascript
When('I login with username {string} and password {string}', (username, password) => {
  LoginPage.login(username, password);
});
```

**Characteristics**:
- One file per user type
- Imports Page Objects
- Minimal logic (delegates to Page Objects)
- Reusable step definitions

---

### Layer 3: Page Objects (Abstraction Layer)
**Location**: `cypress/support/pages/`  
**Purpose**: Encapsulate page interactions and element locators  
**Technology**: JavaScript ES6 Classes  

**Class Hierarchy**:
```
BasePage (Parent)
├── LoginPage
├── ProductsPage
└── CartPage
```

**Example**:
```javascript
class LoginPage extends BasePage {
  selectors = {
    usernameInput: '[data-test="username"]',
    passwordInput: '[data-test="password"]',
    loginButton: '[data-test="login-button"]'
  };
  
  login(username, password) {
    this.type(this.selectors.usernameInput, username);
    this.type(this.selectors.passwordInput, password);
    this.click(this.selectors.loginButton);
  }
}
```

**Characteristics**:
- Inheritance from BasePage
- Encapsulated selectors
- Reusable methods
- Single responsibility per class

---

### Layer 4: Custom Commands (Utility Layer)
**Location**: `cypress/support/commands.js`  
**Purpose**: Provide reusable Cypress commands  
**Technology**: Cypress custom commands API  

**Available Commands**:
```javascript
cy.login(username, password)
cy.logout()
cy.addToCart(productName)
cy.removeFromCart(productName)
cy.verifyCartCount(count)
cy.goToCart()
cy.verifyErrorMessage(message)
cy.clearSession()
```

**Characteristics**:
- Chainable commands
- Reusable across tests
- Simplify common operations
- Improve test readability

---

### Layer 5: Test Data (Data Layer)
**Location**: `cypress/fixtures/`  
**Purpose**: Store test data separately from test logic  
**Technology**: JSON files  

**Files**:
- `users.json` - User credentials and metadata
- `products.json` - Product information

**Example**:
```json
{
  "standard_user": {
    "username": "standard_user",
    "password": "secret_sauce",
    "description": "Standard user with full access"
  }
}
```

**Characteristics**:
- Centralized test data
- Easy to maintain
- Environment-independent
- Supports data-driven testing

---

## 🔄 Test Execution Flow

```
1. Feature File
   └─> Gherkin scenario is read
       │
2. Step Definition
   └─> Matching step is found
       │
3. Page Object
   └─> Page method is called
       │
4. Custom Command 
   └─> Reusable command executed
       │
5. Cypress
   └─> Browser action performed
       │
6. Assertion
   └─> Result verified
```

---

## 🎯 Design Patterns

### 1. Page Object Model (POM)
**Purpose**: Separate page structure from test logic  
**Benefits**:
- Maintainability
- Reusability
- Reduced code duplication
- Easy updates when UI changes

### 2. Inheritance Pattern
**Purpose**: Share common functionality across page objects  
**Implementation**: BasePage as parent class  
**Benefits**:
- DRY principle
- Consistent methods
- Centralized common logic

### 3. Command Pattern
**Purpose**: Encapsulate requests as objects  
**Implementation**: Cypress custom commands  
**Benefits**:
- Reusability
- Abstraction
- Simplified test code

### 4. Data-Driven Testing
**Purpose**: Separate test data from test logic  
**Implementation**: JSON fixtures  
**Benefits**:
- Easy data updates
- Multiple test scenarios
- Environment flexibility

---

## 📁 File Mapping

### Feature to Step Definition Mapping

| Feature File | Step Definition File | Purpose |
|--------------|---------------------|---------|
| `standard_user.feature` | `standard_user_steps.js` | Standard user tests |
| `locked_out_user.feature` | `locked_out_user_steps.js` | Locked user tests |
| `problem_user.feature` | `problem_user_steps.js` | Problem user tests |

### Step Definition to Page Object Mapping

| Step Definition | Page Objects Used | Purpose |
|----------------|-------------------|---------|
| `standard_user_steps.js` | LoginPage, ProductsPage, CartPage | Full user flow |
| `locked_out_user_steps.js` | LoginPage | Login validation only |
| `problem_user_steps.js` | LoginPage, ProductsPage, CartPage | Full flow with issues |

---

## 🔧 Configuration

### Cypress Configuration
**File**: `cypress.config.js`  
**Key Settings**:
- Base URL: https://www.saucedemo.com
- Spec pattern: `cypress/e2e/features/**/*.feature`
- Preprocessor: Cucumber with esbuild
- Video: Enabled
- Screenshots: On failure

### Cucumber Configuration
**Location**: `package.json`  
**Key Settings**:
```json
"cypress-cucumber-preprocessor": {
  "stepDefinitions": "cypress/e2e/step_definitions/**/*.js",
  "filterSpecs": true,
  "omitFiltered": true
}
```

---

## 🚀 Scalability

### Adding New User Types
1. Create new feature file: `cypress/e2e/features/new_user.feature`
2. Create step definitions: `cypress/e2e/step_definitions/new_user_steps.js`
3. Reuse existing Page Objects or create new ones
4. Add user data to `cypress/fixtures/users.json`

### Adding New Pages
1. Create new Page Object: `cypress/support/pages/NewPage.js`
2. Extend BasePage
3. Define selectors and methods
4. Import in step definitions

### Adding New Commands
1. Add to `cypress/support/commands.js`
2. Document with JSDoc comments
3. Add TypeScript definition to `index.d.ts`

---

## 📊 Metrics

- **Total Lines of Code**: ~1,500
- **Page Objects**: 4 classes
- **Custom Commands**: 8 commands
- **Step Definitions**: 3 files
- **Feature Files**: 3 files
- **Test Scenarios**: 21 scenarios
- **Code Reusability**: ~70%
- **Test Coverage**: 100%

---

## 🎓 Best Practices Implemented

1. ✅ Separation of Concerns
2. ✅ DRY (Don't Repeat Yourself)
3. ✅ Single Responsibility Principle
4. ✅ Encapsulation
5. ✅ Abstraction
6. ✅ Modularity
7. ✅ Maintainability
8. ✅ Scalability

---

*This architecture ensures the framework is maintainable, scalable, and follows industry best practices.*

