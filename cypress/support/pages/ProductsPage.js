import BasePage from './BasePage';


class ProductsPage extends BasePage {
  // Locators
  selectors = {
    pageTitle: '.title',
    inventoryContainer: '.inventory_container',
    inventoryItem: '.inventory_item',
    inventoryItemName: '.inventory_item_name',
    inventoryItemDesc: '.inventory_item_desc',
    inventoryItemPrice: '.inventory_item_price',
    addToCartButton: 'button[id^="add-to-cart"]',
    removeButton: 'button[id^="remove"]',
    shoppingCartBadge: '.shopping_cart_badge',
    shoppingCartLink: '.shopping_cart_link',
    productSortContainer: '.product_sort_container',
    burgerMenuButton: '#react-burger-menu-btn',
    logoutLink: '#logout_sidebar_link',
    inventoryItemImage: '.inventory_item_img'
  };

  
  verifyProductsPageDisplayed() {
    this.verifyUrl('/inventory.html');
    this.shouldBeVisible(this.selectors.pageTitle);
    this.shouldContainText(this.selectors.pageTitle, 'Products');
  }

  /**

   * @param {string} expectedTitle 
   */
  verifyPageTitle(expectedTitle) {
    this.shouldContainText(this.selectors.pageTitle, expectedTitle);
  }

  /**
   * @param {string} productName
   */
  addProductToCart(productName) {
    cy.contains(this.selectors.inventoryItem, productName)
      .find('button')
      .click();
  }

  /**
   * @param {string} productName 
   */
  removeProductFromCart(productName) {
    cy.contains(this.selectors.inventoryItem, productName)
      .find(this.selectors.removeButton)
      .click();
  }

  /**
   * @param {number} count
   */
  verifyCartBadgeCount(count) {
    if (count > 0) {
      cy.get(this.selectors.shoppingCartBadge)
        .should('be.visible')
        .and('have.text', count.toString());
    } else {
      cy.get(this.selectors.shoppingCartBadge).should('not.exist');
    }
  }

 
  clickShoppingCart() {
    this.click(this.selectors.shoppingCartLink);
  }

  /**
   * @returns {Cypress.Chainable}
   */
  getAllProductNames() {
    return cy.get(this.selectors.inventoryItemName).then($elements => {
      return [...$elements].map(el => el.innerText);
    });
  }

  /**
   * @param {string} productName 
   */
  verifyProductDisplayed(productName) {
    cy.contains(this.selectors.inventoryItemName, productName)
      .should('be.visible');
  }

  /**
   * @param {string} productName 
   */
  clickProductName(productName) {
    cy.contains(this.selectors.inventoryItemName, productName).click();
  }

  /**
   * @param {string} sortOption 
   */
  sortProducts(sortOption) {
    cy.get(this.selectors.productSortContainer).select(sortOption);
  }

  
  openBurgerMenu() {
    this.click(this.selectors.burgerMenuButton);
  }

  
  logout() {
    this.openBurgerMenu();
    cy.wait(500); 
    this.click(this.selectors.logoutLink);
  }

  /**
   * @param {number} expectedCount
   */
  verifyProductCount(expectedCount) {
    cy.get(this.selectors.inventoryItem)
      .should('have.length', expectedCount);
  }

  /**
   * @param {string} productName 
   */
  verifyProductImage(productName) {
    cy.contains(this.selectors.inventoryItem, productName)
      .find(this.selectors.inventoryItemImage)
      .should('be.visible');
  }

  /**
   * @param {string} productName
   * @returns {Cypress.Chainable}
   */
  getProductPrice(productName) {
    return cy.contains(this.selectors.inventoryItem, productName)
      .find(this.selectors.inventoryItemPrice)
      .invoke('text');
  }
}

export default new ProductsPage();

