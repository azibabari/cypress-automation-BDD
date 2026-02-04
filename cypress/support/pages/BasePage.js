
class BasePage {
  /**
   * @param {string} url 
   */
  visit(url = '/') {
    cy.visit(url);
  }

  /**
   * @param {string} selector 
   * @returns {Cypress.Chainable}
   */
  getElement(selector) {
    return cy.get(selector);
  }

  /**
   * @param {string} dataTest 
   * @returns {Cypress.Chainable}
   */
  getByDataTest(dataTest) {
    return cy.get(`[data-test="${dataTest}"]`);
  }

  /**
   * @param {string} selector 
   */
  click(selector) {
    cy.get(selector).click();
  }

  /**
   * @param {string} selector 
   * @param {string} text
   */
  type(selector, text) {
    cy.get(selector).clear().type(text);
  }

  /**
   * @param {string} selector 
   */
  shouldBeVisible(selector) {
    cy.get(selector).should('be.visible');
  }

  /**
   * @param {string} selector 
   * @param {string} text 
   */
  shouldContainText(selector, text) {
    cy.get(selector).should('contain', text);
  }

  /**
   * @param {string} url
   */
  verifyUrl(url) {
    cy.url().should('include', url);
  }

  /**
   * @param {string} selector 
   * @param {number} timeout
   */
  waitForElement(selector, timeout = 10000) {
    cy.get(selector, { timeout }).should('be.visible');
  }

  /**
   * @returns {Cypress.Chainable}
   */
  getPageTitle() {
    return cy.title();
  }

  /**
   * @param {string} name 
   */
  takeScreenshot(name) {
    cy.screenshot(name);
  }
}

export default BasePage;

