import BasePage from './BasePage';

class LoginPage extends BasePage {
  // Locators
  selectors = {
    usernameInput: '[data-test="username"]',
    passwordInput: '[data-test="password"]',
    loginButton: '[data-test="login-button"]',
    errorMessage: '[data-test="error"]',
    errorButton: '.error-button',
    loginLogo: '.login_logo',
    botImage: '.bot_column'
  };

  
  visitLoginPage() {
    this.visit('/');
    this.waitForElement(this.selectors.loginLogo);
  }

  /**
   * @param {string} username 
   */
  enterUsername(username) {
    this.type(this.selectors.usernameInput, username);
  }

  /**
   * @param {string} password 
   */
  enterPassword(password) {
    this.type(this.selectors.passwordInput, password);
  }


  clickLoginButton() {
    this.click(this.selectors.loginButton);
  }

  /**
   * @param {string} username 
   * @param {string} password
   */
  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLoginButton();
  }

  /**
   * @param {string} expectedMessage 
   */
  verifyErrorMessage(expectedMessage) {
    cy.get(this.selectors.errorMessage)
      .should('be.visible')
      .and('contain', expectedMessage);
  }

  /**
   * @param {string} text 
   */
  verifyErrorMessageContains(text) {
    cy.get(this.selectors.errorMessage)
      .should('be.visible')
      .and('include.text', text);
  }


  verifyLoginPageDisplayed() {
    this.shouldBeVisible(this.selectors.loginLogo);
    this.shouldBeVisible(this.selectors.usernameInput);
    this.shouldBeVisible(this.selectors.passwordInput);
    this.shouldBeVisible(this.selectors.loginButton);
  }

  
  clearErrorMessage() {
    cy.get(this.selectors.errorButton).click();
  }

  
  verifyStillOnLoginPage() {
    this.verifyUrl('/');
    this.shouldBeVisible(this.selectors.loginLogo);
  }

  /**
   * @returns {Cypress.Chainable}
   */
  getErrorMessageText() {
    return cy.get(this.selectors.errorMessage).invoke('text');
  }
}

export default new LoginPage();

