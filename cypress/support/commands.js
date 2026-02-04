// ***********************************************
// Custom Commands for Cypress
// ***********************************************

/**
 * Custom command to login to SauceDemo
 * @param {string} username - Username for login
 * @param {string} password - Password for login
 * @example cy.login('standard_user', 'secret_sauce')
 */
Cypress.Commands.add('login', (username, password) => {
  cy.get('[data-test="username"]').clear().type(username);
  cy.get('[data-test="password"]').clear().type(password);
  cy.get('[data-test="login-button"]').click();
});

/**
 * @example cy.logout()
 */
Cypress.Commands.add('logout', () => {
  cy.get('#react-burger-menu-btn').click();
  cy.get('#logout_sidebar_link').click();
});

/**
 * Custom command to add item to cart by product name
 * @param {string} productName - Name of the product to add
 * @example cy.addToCart('Sauce Labs Backpack')
 */
Cypress.Commands.add('addToCart', (productName) => {
  cy.contains('.inventory_item', productName)
    .find('button')
    .click();
});

/**
 * Custom command to remove item from cart by product name
 * @param {string} productName - Name of the product to remove
 * @example cy.removeFromCart('Sauce Labs Backpack')
 */
Cypress.Commands.add('removeFromCart', (productName) => {
  cy.contains('.inventory_item', productName)
    .find('button')
    .click();
});

/**
 * Custom command to verify cart badge count
 * @param {number} count - Expected count in cart badge
 * @example cy.verifyCartCount(2)
 */
Cypress.Commands.add('verifyCartCount', (count) => {
  if (count > 0) {
    cy.get('.shopping_cart_badge').should('have.text', count.toString());
  } else {
    cy.get('.shopping_cart_badge').should('not.exist');
  }
});

/**
 * Custom command to navigate to cart
 * @example cy.goToCart()
 */
Cypress.Commands.add('goToCart', () => {
  cy.get('.shopping_cart_link').click();
});

/**
 * Custom command to verify error message
 * @param {string} errorMessage - Expected error message
 * @example cy.verifyErrorMessage('Epic sadface: Username and password do not match')
 */
Cypress.Commands.add('verifyErrorMessage', (errorMessage) => {
  cy.get('[data-test="error"]').should('be.visible').and('contain', errorMessage);
});

/**
 * Custom command to clear session storage and cookies
 * @example cy.clearSession()
 */
Cypress.Commands.add('clearSession', () => {
  cy.clearCookies();
  cy.clearLocalStorage();
  cy.window().then((win) => {
    win.sessionStorage.clear();
  });
});

