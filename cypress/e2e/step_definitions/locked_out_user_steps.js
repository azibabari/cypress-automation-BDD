import { Then, When } from '@badeball/cypress-cucumber-preprocessor';
import LoginPage from '../../support/pages/LoginPage';


When('I attempt to login with username {string} and password {string}', (username, password) => {
  LoginPage.login(username, password);
});

When('I enter username {string}', (username) => {
  LoginPage.enterUsername(username);
});

When('I enter password {string}', (password) => {
  LoginPage.enterPassword(password);
});

When('I click the login button', () => {
  LoginPage.clickLoginButton();
  cy.get('[data-test="error"]').should('be.visible');
});

When('I clear the login form', () => {
  cy.get('[data-test="error"]').should('be.visible');
  cy.get('[data-test="username"]').clear();
  cy.get('[data-test="password"]').clear();
});

Then('I should see an error message {string}', (errorMessage) => {
  LoginPage.verifyErrorMessage(errorMessage);
});

Then('I should see an error message containing {string}', (text) => {
  LoginPage.verifyErrorMessageContains(text);
});

Then('the error message should be displayed prominently', () => {
  cy.get('[data-test="error"]').should('be.visible');
});


Then('I should remain on the login page', () => {
  LoginPage.verifyStillOnLoginPage();
});

Then('I should not be able to access the products page', () => {
  LoginPage.verifyStillOnLoginPage();
});


When('I try to access the products page directly', () => {
  cy.visit('/inventory.html', { failOnStatusCode: false });
});

