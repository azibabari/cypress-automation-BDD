import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor';
import CartPage from '../../support/pages/CartPage';
import LoginPage from '../../support/pages/LoginPage';
import ProductsPage from '../../support/pages/ProductsPage';



Given('I am on the SauceDemo login page', () => {
  LoginPage.visitLoginPage();
});


When('I login with username {string} and password {string}', (username, password) => {
  LoginPage.login(username, password);
});

When('I login as {string}', (userType) => {
  cy.fixture('users').then((users) => {
    const user = users[userType];
    LoginPage.login(user.username, user.password);
  });
});

Then('I should be redirected to the products page', () => {
  ProductsPage.verifyProductsPageDisplayed();
});

Then('I should see the page title {string}', (title) => {
  ProductsPage.verifyPageTitle(title);
});

Then('I should be redirected to the login page', () => {
  LoginPage.verifyUrl('/');
  LoginPage.verifyLoginPageDisplayed();
});


When('I am on the products page', () => {
  ProductsPage.verifyProductsPageDisplayed();
});


When('I add {string} to the cart', (productName) => {
  ProductsPage.addProductToCart(productName);
});

When('I add the following products to cart:', (dataTable) => {
  dataTable.raw().forEach((row) => {
    ProductsPage.addProductToCart(row[0]);
  });
});

When('I click on the shopping cart', () => {
  ProductsPage.clickShoppingCart();
});

Then('I should see {string} in the cart', (productName) => {
  CartPage.verifyProductInCart(productName);
});

When('I continue shopping', () => {
  CartPage.clickContinueShopping();
});


When('I logout from the application', () => {
  ProductsPage.logout();
});

