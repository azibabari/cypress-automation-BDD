import BasePage from './BasePage';


class CartPage extends BasePage {
  // Locators
  selectors = {
    pageTitle: '.title',
    cartItem: '.cart_item',
    cartItemName: '.inventory_item_name',
    cartItemPrice: '.inventory_item_price',
    cartItemQuantity: '.cart_quantity',
    removeButton: 'button[id^="remove"]',
    continueShoppingButton: '[data-test="continue-shopping"]',
    checkoutButton: '[data-test="checkout"]',
    cartList: '.cart_list',
    cartQuantityLabel: '.cart_quantity_label'
  };

  
  verifyCartPageDisplayed() {
    this.verifyUrl('/cart.html');
    this.shouldBeVisible(this.selectors.pageTitle);
    this.shouldContainText(this.selectors.pageTitle, 'Your Cart');
  }

  /**
   * @param {string} productName 
   */
  verifyProductInCart(productName) {
    cy.contains(this.selectors.cartItem, productName)
      .should('be.visible');
  }

  /**
   * @param {string} productName
   */
  verifyProductNotInCart(productName) {
    cy.contains(this.selectors.cartItem, productName)
      .should('not.exist');
  }

  /**
   * @param {string} productName 
   */
  removeProductFromCart(productName) {
    cy.contains(this.selectors.cartItem, productName)
      .find(this.selectors.removeButton)
      .click();
  }

  
  clickContinueShopping() {
    this.click(this.selectors.continueShoppingButton);
  }

  
  clickCheckout() {
    this.click(this.selectors.checkoutButton);
  }

  /**
   * @returns {Cypress.Chainable}
   */
  getCartItemCount() {
    return cy.get(this.selectors.cartItem).its('length');
  }

  
  verifyCartIsEmpty() {
    cy.get(this.selectors.cartItem).should('not.exist');
  }

  /**
   * @param {number} expectedCount 
   */
  verifyCartItemCount(expectedCount) {
    if (expectedCount > 0) {
      cy.get(this.selectors.cartItem)
        .should('have.length', expectedCount);
    } else {
      this.verifyCartIsEmpty();
    }
  }

  /**
   * @returns {Cypress.Chainable}
   */
  getAllProductNamesInCart() {
    return cy.get(this.selectors.cartItemName).then($elements => {
      return [...$elements].map(el => el.innerText);
    });
  }

  /**
   * @param {string} productName 
   * @param {number} quantity 
   */
  verifyProductQuantity(productName, quantity) {
    cy.contains(this.selectors.cartItem, productName)
      .find(this.selectors.cartQuantity)
      .should('have.text', quantity.toString());
  }

  /**t
   * @param {string} productName 
   * @returns {Cypress.Chainable}
   */
  getProductPrice(productName) {
    return cy.contains(this.selectors.cartItem, productName)
      .find(this.selectors.cartItemPrice)
      .invoke('text');
  }

  /**
   * @param {string} productName 
   */
  clickProductName(productName) {
    cy.contains(this.selectors.cartItemName, productName).click();
  }
}

export default new CartPage();

